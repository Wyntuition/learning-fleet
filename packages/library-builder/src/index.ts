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
import { checkDoc, readDoc, reviewState, serializeDoc, todayIso } from "@learning-fleet/doc-check";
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

  const body = `# ${opts.brief.topic}

Draft generated by Library Builder Writer stage. Human review required before merge into \`library/\`.

Sister primers: (add relative links after review)

---

## I. Why this matters now

${opts.brief.notes ?? "TODO: punchy framing from research."}

## II. Core frameworks

${frameworks || "TODO: frameworks from research brief."}

## III. Landscape and decisions

TODO: comparison tables and opinionated guidance.

## IV. Anti-Patterns

${anti || "- TODO"}

## V. Practical starting point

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
  const draft = serializeDoc(
    { type: "primer", title: opts.brief.topic, status: "draft", written: todayIso(), reviews: [] },
    body,
  );

  const draftPath = join(dir, "primer-draft.md");
  writeFileSync(draftPath, draft);
  return { draftPath, draft };
}

/** Reviewer: deterministic doc-schema checks (same rules as `learn check`) + verdict. */
export function reviewDraft(draft: string): ReviewVerdict {
  const findings = checkDoc(draft, { typeHint: "primer" }).findings.filter(
    (f) => !f.rule.startsWith("review."),
  );
  const feedback: ReviewVerdict["feedback"] = findings.map((f) => ({
    section: f.line ? `line ${f.line}` : undefined,
    issue: `${f.rule}: ${f.message}`,
    severity: f.severity === "error" ? ("must_fix" as const) : ("suggestion" as const),
  }));
  const failed = (re: RegExp) => findings.some((f) => f.severity === "error" && re.test(f.rule));

  return ReviewVerdictSchema.parse({
    verdict: feedback.some((f) => f.severity === "must_fix") ? "revise" : "pass",
    structural_compliance: failed(/^(section|h1|frontmatter)\./) ? "fail" : "pass",
    citation_coverage:
      failed(/^section\.key-references$/) || findings.some((f) => /^references\./.test(f.rule))
        ? "fail"
        : "pass",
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

/**
 * Maintain agent: flag primers whose fact check is missing or expired and write
 * refresh proposals. `staleDays` overrides each doc type's review interval.
 */
export async function runMaintainScan(opts: {
  staleDays?: number;
  root?: string;
}): Promise<{ proposals: string[] }> {
  const root = opts.root ?? repoRoot();
  const today = todayIso();
  const runId = `maintain-${Date.now()}`;
  const nodes = loadNodes(root);
  const proposalPaths: string[] = [];

  function staleness(primerPath: string | undefined): string | null {
    if (!primerPath) return null;
    const abs = join(root, primerPath);
    if (!existsSync(abs)) return `Primer ${primerPath} is missing`;
    const { frontMatter } = readDoc(abs);
    const review = reviewState(frontMatter, today);
    if (opts.staleDays !== undefined) {
      const since = review.lastVerified ?? frontMatter.written;
      const due = new Date(Date.parse(since) + opts.staleDays * 86_400_000).toISOString().slice(0, 10);
      return due < today ? `Not fact-checked in ${opts.staleDays} days (since ${since})` : null;
    }
    if (review.state === "unverified") return `Never fact-checked (written ${frontMatter.written})`;
    if (review.state === "overdue") return `Fact check expired ${review.dueOn} (last ${review.lastVerified})`;
    return null;
  }

  const tools: Tool[] = [
    {
      name: "list_nodes",
      description: "List substrate nodes with primer fact-check staleness",
      async run() {
        const rows = nodes.map((n) => ({
          id: n.id,
          primer_path: n.primer_path,
          stale_reason: staleness(n.primer_path),
        }));
        return { ok: true, data: { nodes: rows } };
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
          proposed_changes: `Fact-check ${nodeId} against current sources: update tool versions, dead links, and superseded practices, then record it with \`learn verify\`.`,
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
          nodes: Array<{ id: string; stale_reason: string | null }>;
        }
      ).nodes;

      const written = new Set(
        history.flatMap((h) =>
          h.type === "tool_call" && h.name === "write_proposal" ? [String(h.args.node_id)] : [],
        ),
      );

      const next = rows.find((r) => r.stale_reason && !written.has(r.id));
      if (next) {
        return {
          kind: "tool",
          name: "write_proposal",
          args: { node_id: next.id, reason: next.stale_reason },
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
