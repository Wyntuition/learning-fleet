import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parse as parseYaml, stringify as stringifyYaml } from "yaml";
import {
  defaultTracePath,
  runAgentLoop,
  type Tool,
} from "@learning-fleet/agent-runtime";
import {
  RefreshProposalSchema,
  ResearchBriefSchema,
  ReviewVerdictSchema,
  type ResearchBrief,
  type ReviewVerdict,
} from "@learning-fleet/contract";
import { loadNodes, repoRoot } from "@learning-fleet/substrate";

function slugify(topic: string): string {
  return topic
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 64);
}

function proposalDir(root = repoRoot()): string {
  return join(root, "proposals");
}

/** Deterministic research agent: list library, optional URL fetches, emit typed brief. */
export async function runResearchAgent(opts: {
  topic: string;
  urls?: string[];
  root?: string;
}): Promise<{ brief: ResearchBrief; briefPath: string }> {
  const root = opts.root ?? repoRoot();
  const runId = `research-${slugify(opts.topic)}-${Date.now()}`;
  const urls = [...(opts.urls ?? [])];
  const fetched: Array<{ url: string; title: string; excerpt: string }> = [];

  const tools: Tool[] = [
    {
      name: "list_library",
      description: "List existing primer paths in the seed library",
      async run() {
        const dir = join(root, "library/agent-systems");
        const files = readdirSync(dir).filter((f) => f.endsWith(".md") && f !== "README.md");
        return { ok: true, data: { files } };
      },
    },
    {
      name: "fetch_url",
      description: "Fetch a URL and return a text excerpt",
      async run(args) {
        const url = String(args.url ?? "");
        if (!url) return { ok: false, error: "url required" };
        try {
          const res = await fetch(url, {
            headers: { "User-Agent": "learning-fleet-library-builder/0.1" },
          });
          if (!res.ok) return { ok: false, error: `HTTP ${res.status}` };
          const text = await res.text();
          const titleMatch = text.match(/<title[^>]*>([^<]*)<\/title>/i);
          const title = titleMatch?.[1]?.trim() ?? url;
          const excerpt = text
            .replace(/<script[\s\S]*?<\/script>/gi, " ")
            .replace(/<style[\s\S]*?<\/style>/gi, " ")
            .replace(/<[^>]+>/g, " ")
            .replace(/\s+/g, " ")
            .trim()
            .slice(0, 1200);
          fetched.push({ url, title, excerpt });
          return { ok: true, data: { url, title, excerpt } };
        } catch (e) {
          return { ok: false, error: String(e) };
        }
      },
    },
    {
      name: "queue_url",
      description: "Add a URL to the research queue",
      async run(args) {
        const url = String(args.url ?? "");
        if (!url) return { ok: false, error: "url required" };
        urls.push(url);
        return { ok: true, data: { queued: url, size: urls.length } };
      },
    },
  ];

  let listed: string[] = [];
  let urlIndex = 0;

  const { data } = await runAgentLoop({
    tools,
    maxSteps: 16,
    tracePath: defaultTracePath(root, runId),
    async decide({ history }) {
      const called = new Set(
        history.filter((h) => h.type === "tool_call").map((h) => h.name),
      );

      if (!called.has("list_library")) {
        return { kind: "tool", name: "list_library", args: {} };
      }

      if (listed.length === 0) {
        const result = history.find(
          (h) => h.type === "tool_result" && h.name === "list_library",
        );
        if (result?.type === "tool_result" && result.result.ok) {
          listed = (result.result.data as { files: string[] }).files;
        }
      }

      if (urlIndex < urls.length) {
        const url = urls[urlIndex++];
        return { kind: "tool", name: "fetch_url", args: { url } };
      }

      const related = listed.slice(0, 5);
      const brief = ResearchBriefSchema.parse({
        topic: opts.topic,
        sources: [
          ...fetched.map((f) => ({
            url: f.url,
            title: f.title,
            type: "other" as const,
            key_points: [f.excerpt.slice(0, 240)],
            relevance: "high" as const,
          })),
          ...related.map((f) => ({
            url: `file://library/agent-systems/${f}`,
            title: f.replace(/\.md$/, ""),
            type: "docs" as const,
            key_points: [`Existing library primer: ${f}`],
            relevance: "medium" as const,
          })),
        ],
        frameworks: [
          {
            name: "Primer structure (LEARNING-STRATEGY)",
            description:
              "Opinionated sections, anti-patterns, key references, glossary",
          },
        ],
        anti_patterns: [
          "Survey without decisions",
          "Undated references",
          "No cross-links to sister primers",
        ],
        conflicts: [],
        notes:
          fetched.length === 0
            ? "No external URLs fetched; brief seeded from local library. Pass --url to deepen research."
            : `Fetched ${fetched.length} external source(s).`,
      });

      return { kind: "final", data: brief };
    },
  });

  const brief = ResearchBriefSchema.parse(data);
  const dir = join(proposalDir(root), slugify(opts.topic));
  mkdirSync(dir, { recursive: true });
  const briefPath = join(dir, "research-brief.yaml");
  writeFileSync(briefPath, stringifyYaml(brief));
  return { brief, briefPath };
}

/** Writer: single-shot draft from research brief (no LLM required for skeleton). */
export function writePrimerDraft(opts: {
  brief: ResearchBrief;
  root?: string;
}): { draftPath: string; draft: string } {
  const root = opts.root ?? repoRoot();
  const slug = slugify(opts.brief.topic);
  const dir = join(proposalDir(root), slug);
  mkdirSync(dir, { recursive: true });

  const sources = opts.brief.sources
    .map((s) => `- [${s.title}](${s.url}) — ${s.key_points[0] ?? ""}`)
    .join("\n");

  const frameworks = opts.brief.frameworks
    .map((f) => `### ${f.name}\n\n${f.description}`)
    .join("\n\n");

  const anti = opts.brief.anti_patterns.map((a) => `- ${a}`).join("\n");

  const draft = `# ${opts.brief.topic}

Draft generated by Library Builder Writer stage. Human review required before merge into \`library/\`.

Sister primers: (add relative links after review)

---

## I. Why this matters now

${opts.brief.notes ?? "TODO: punchy framing from research."}

## II. Core frameworks

${frameworks || "TODO: frameworks from research brief."}

## III. Landscape and decisions

TODO: comparison tables and opinionated guidance.

## X. Anti-Patterns

${anti || "- TODO"}

## XI. Practical starting point

1. Read the highest-relevance sources below.
2. Cross-link to existing library primers.
3. Pass Reviewer checks before promoting to \`library/\`.

---

## Key References

${sources || "- TODO"}

## Glossary

| Term | Definition |
|------|------------|
| TODO | Fill from draft |
`;

  const draftPath = join(dir, "primer-draft.md");
  writeFileSync(draftPath, draft);
  return { draftPath, draft };
}

/** Reviewer: deterministic structure checks + verdict. */
export function reviewDraft(draft: string): ReviewVerdict {
  const feedback: ReviewVerdict["feedback"] = [];
  const hasAnti = /## X\. Anti-Patterns/i.test(draft) || /Anti-Patterns/i.test(draft);
  const hasRefs = /## Key References/i.test(draft);
  const hasStart = /Practical starting point/i.test(draft);
  const hasTodo = /TODO/.test(draft);

  if (!hasAnti) {
    feedback.push({
      issue: "Missing Anti-Patterns section",
      severity: "must_fix",
    });
  }
  if (!hasRefs) {
    feedback.push({
      issue: "Missing Key References section",
      severity: "must_fix",
    });
  }
  if (!hasStart) {
    feedback.push({
      issue: "Missing practical starting point",
      severity: "suggestion",
    });
  }
  if (hasTodo) {
    feedback.push({
      issue: "Draft still contains TODO placeholders",
      severity: "must_fix",
    });
  }

  const structural =
    hasAnti && hasRefs ? ("pass" as const) : ("fail" as const);
  const citation = hasRefs ? ("pass" as const) : ("fail" as const);
  const verdict =
    feedback.some((f) => f.severity === "must_fix")
      ? ("revise" as const)
      : ("pass" as const);

  return ReviewVerdictSchema.parse({
    verdict,
    structural_compliance: structural,
    citation_coverage: citation,
    feedback,
  });
}

export async function authorTopic(opts: {
  topic: string;
  urls?: string[];
  root?: string;
}): Promise<{
  briefPath: string;
  draftPath: string;
  reviewPath: string;
  review: ReviewVerdict;
}> {
  const root = opts.root ?? repoRoot();
  const { brief, briefPath } = await runResearchAgent(opts);
  const { draftPath, draft } = writePrimerDraft({ brief, root });
  const review = reviewDraft(draft);
  const reviewPath = join(proposalDir(root), slugify(opts.topic), "review.yaml");
  writeFileSync(reviewPath, stringifyYaml(review));
  return { briefPath, draftPath, reviewPath, review };
}

/** Maintain agent: flag stale nodes and write refresh proposals. */
export async function runMaintainScan(opts: {
  staleDays?: number;
  root?: string;
}): Promise<{ proposals: string[] }> {
  const root = opts.root ?? repoRoot();
  const staleDays = opts.staleDays ?? 90;
  const runId = `maintain-${Date.now()}`;
  const nodes = loadNodes(root);
  const cutoff = Date.now() - staleDays * 24 * 60 * 60 * 1000;
  const proposalPaths: string[] = [];

  const tools: Tool[] = [
    {
      name: "list_nodes",
      description: "List substrate nodes with primer mtimes",
      async run() {
        const rows = nodes.map((n) => {
          const abs = join(root, n.primer_path);
          const stats = existsSync(abs) ? Bun.file(abs).lastModified : 0;
          return {
            id: n.id,
            primer_path: n.primer_path,
            last_modified: stats,
          };
        });
        return { ok: true, data: { nodes: rows, cutoff } };
      },
    },
    {
      name: "write_proposal",
      description: "Write a refresh proposal markdown+yaml",
      async run(args) {
        const nodeId = String(args.node_id ?? "");
        const reason = String(args.reason ?? "stale");
        const id = `refresh-${slugify(nodeId)}-${Date.now()}`;
        const proposal = RefreshProposalSchema.parse({
          id,
          node_id: nodeId,
          created_at: new Date().toISOString(),
          reason,
          sources: [],
          proposed_changes: `Review ${nodeId} against sources newer than ${staleDays} days. Update tool versions, dead links, and superseded practices.`,
          status: "pending",
        });
        const dir = join(proposalDir(root), "maintain");
        mkdirSync(dir, { recursive: true });
        const path = join(dir, `${id}.yaml`);
        writeFileSync(path, stringifyYaml(proposal));
        const md = join(dir, `${id}.md`);
        writeFileSync(
          md,
          `# Refresh proposal: ${nodeId}\n\n${proposal.reason}\n\n${proposal.proposed_changes}\n\nStatus: pending — human approve before applying.\n`,
        );
        proposalPaths.push(path);
        return { ok: true, data: { path } };
      },
    },
  ];

  await runAgentLoop({
    tools,
    maxSteps: 40,
    tracePath: defaultTracePath(root, runId),
    async decide({ history }) {
      const listResult = history.find(
        (h) => h.type === "tool_result" && h.name === "list_nodes",
      );
      if (!listResult) {
        return { kind: "tool", name: "list_nodes", args: {} };
      }

      if (listResult.type !== "tool_result" || !listResult.result.ok) {
        return { kind: "final", data: { proposals: proposalPaths } };
      }

      const rows = (
        listResult.result.data as {
          nodes: Array<{ id: string; last_modified: number }>;
        }
      ).nodes;

      const written = new Set(
        history
          .filter((h) => h.type === "tool_call" && h.name === "write_proposal")
          .map((h) => String((h as { args: { node_id: string } }).args.node_id)),
      );

      const stale = rows.filter(
        (r) => r.last_modified > 0 && r.last_modified < cutoff && !written.has(r.id),
      );

      if (stale.length > 0) {
        const next = stale[0];
        return {
          kind: "tool",
          name: "write_proposal",
          args: {
            node_id: next.id,
            reason: `Primer mtime older than ${staleDays} days`,
          },
        };
      }

      // If nothing stale by mtime, still emit a health proposal for the oldest tier-1 node as smoke
      if (written.size === 0 && rows.length > 0) {
        return {
          kind: "tool",
          name: "write_proposal",
          args: {
            node_id: rows[0].id,
            reason: `Scheduled health check (no files older than ${staleDays}d; sample proposal)`,
          },
        };
      }

      return { kind: "final", data: { proposals: proposalPaths } };
    },
  });

  return { proposals: proposalPaths };
}

export function loadBrief(path: string): ResearchBrief {
  return ResearchBriefSchema.parse(parseYaml(readFileSync(path, "utf8")));
}
