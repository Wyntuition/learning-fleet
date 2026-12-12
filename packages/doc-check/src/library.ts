import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import {
  PRIMER_TYPES,
  DocFrontMatterSchema,
  type DocFrontMatter,
  type DocReview,
  type DocStatus,
  type DocType,
} from "@learning-fleet/contract";
import { loadNodes } from "@learning-fleet/substrate";
import { checkDoc, sisterTargets, todayIso, type DocCheck, type Finding, type ReviewState } from "./check";
import { checkCitations, citationCachePath } from "./citations";
import { isExternal, serializeDoc, splitFrontMatter } from "./parse";
import { docBites } from "./bites";
import { cardFilePath, parseCardFile } from "./cards";
import { outlineFilePath, parseOutline } from "./coverage";

export interface FileReport {
  path: string;
  type: DocType | null;
  status: DocStatus | null;
  review: ReviewState | null;
  findings: Finding[];
}

export interface LibraryReport {
  today: string;
  files: FileReport[];
  totals: { files: number; errors: number; warnings: number; verified: number; overdue: number; unverified: number };
}

export interface CheckLibraryOptions {
  today?: string;
  /** Repo-relative or absolute paths (files or directories) to report on. Cross-doc checks still use the whole library. */
  only?: string[];
  online?: boolean;
  /** Resolve Key References against Crossref/DataCite (network; cached in .cache/). */
  citations?: boolean;
}

export function walkMarkdown(dir: string): string[] {
  if (!existsSync(dir)) return [];
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const abs = join(dir, entry);
    if (statSync(abs).isDirectory()) out.push(...walkMarkdown(abs));
    else if (entry.endsWith(".md")) out.push(abs);
  }
  return out.sort();
}

function resolveLink(fromAbs: string, target: string): string | null {
  if (isExternal(target) || target.startsWith("#")) return null;
  const path = target.split("#")[0].split("?")[0];
  if (!path) return null;
  return resolve(dirname(fromAbs), decodeURIComponent(path));
}

export async function checkLibrary(root: string, opts: CheckLibraryOptions = {}): Promise<LibraryReport> {
  const today = opts.today ?? todayIso();
  const files = walkMarkdown(join(root, "library"));
  const docs = new Map<string, DocCheck>();
  for (const abs of files) docs.set(abs, checkDoc(readFileSync(abs, "utf8"), { today }));

  const extra = new Map<string, Finding[]>();
  const add = (abs: string, f: Finding) => {
    if (!extra.has(abs)) extra.set(abs, []);
    extra.get(abs)!.push(f);
  };

  const outgoing = new Map<string, Set<string>>();
  for (const [abs, doc] of docs) {
    const targets = new Set<string>();
    for (const link of doc.md.links) {
      const resolved = resolveLink(abs, link.target);
      if (!resolved) continue;
      targets.add(resolved);
      if (!existsSync(resolved)) {
        add(abs, { rule: "links.broken", severity: "error", message: `Broken link → ${link.target}`, line: link.line });
      }
    }
    outgoing.set(abs, targets);
  }

  // Authored flash cards next to a primer must point at real bites.
  for (const abs of files) {
    const cardsAbs = cardFilePath(abs);
    if (!existsSync(cardsAbs)) continue;
    const { findings } = parseCardFile(readFileSync(cardsAbs, "utf8"), docBites(readFileSync(abs, "utf8")));
    for (const f of findings) add(abs, { ...f, message: `${relative(dirname(abs), cardsAbs)}: ${f.message}` });
  }
  // A reference outline must be well formed (whether the primer covers it is `learn coverage`).
  for (const abs of files) {
    const outlineAbs = outlineFilePath(abs);
    if (!existsSync(outlineAbs)) continue;
    for (const f of parseOutline(readFileSync(outlineAbs, "utf8")).findings) add(abs, { ...f, message: `${relative(dirname(abs), outlineAbs)}: ${f.message}` });
  }

  const unreciprocated = new Map<string, string[]>();
  for (const [abs, doc] of docs) {
    const fm = doc.frontMatter;
    if (!fm) continue;

    if (fm.status === "draft") {
      add(abs, { rule: "status.draft", severity: "warn", message: "Draft doc in library/; promote to review or move back to proposals/." });
    }

    if (fm.type === "index") {
      const dir = dirname(abs);
      const linked = outgoing.get(abs)!;
      const unlisted = files.filter((f) => f !== abs && f.startsWith(dir + "/") && !linked.has(f));
      if (unlisted.length > 0) {
        add(abs, {
          rule: "index.unlisted",
          severity: "warn",
          message: `Index does not link: ${unlisted.map((f) => relative(dir, f)).join(", ")}`,
        });
      }
    }

    if (PRIMER_TYPES.has(fm.type)) {
      for (const target of sisterTargets(doc.md)) {
        const sister = resolveLink(abs, target);
        if (!sister || !docs.has(sister) || outgoing.get(sister)!.has(abs)) continue;
        unreciprocated.set(sister, [...(unreciprocated.get(sister) ?? []), abs]);
      }
    }
  }
  for (const [sister, listers] of unreciprocated) {
    add(sister, {
      rule: "primer.sister-reciprocal",
      severity: "warn",
      message: `Never links back to primers that list it as a sister: ${listers.map((l) => relative(dirname(sister), l)).join(", ")}`,
    });
  }

  const nodeFindings: FileReport[] = [];
  const nodes = loadNodes(root);
  const nodeIds = new Set(nodes.map((n) => n.id));
  const docsByNode = new Map<string, string[]>();
  for (const [abs, doc] of docs) {
    const node = doc.frontMatter?.node;
    if (!node) continue;
    if (!nodeIds.has(node)) {
      add(abs, { rule: "node.unknown", severity: "error", message: `front matter node "${node}" is not a substrate node.`, line: 1 });
    }
    docsByNode.set(node, [...(docsByNode.get(node) ?? []), abs]);
  }
  for (const node of nodes) {
    const nodeFile = join(root, "library/substrate/nodes", `${node.id}.yaml`);
    const problems: Finding[] = [];
    const expect = (path: string | undefined, field: "primer" | "lab", types: ReadonlySet<DocType>) => {
      if (!path) return;
      const abs = join(root, path);
      const doc = docs.get(abs);
      if (!doc) {
        problems.push({ rule: "node.doc-missing", severity: "error", message: `${field}_path ${path} does not exist.` });
        return;
      }
      if (doc.frontMatter && !types.has(doc.frontMatter.type)) {
        problems.push({
          rule: "node.doc-type",
          severity: "error",
          message: `${path} is type ${doc.frontMatter.type}, expected ${[...types].join(" or ")}.`,
        });
      }
      if (doc.frontMatter && doc.frontMatter.node !== node.id) {
        add(abs, { rule: "node.mismatch", severity: "error", message: `Substrate node ${node.id} points here; set front matter node: ${node.id}.`, line: 1 });
      }
    };
    if (!node.primer_path) {
      problems.push({ rule: "node.planned", severity: "warn", message: "Planned topic: no primer written yet." });
    }
    expect(node.primer_path, "primer", PRIMER_TYPES);
    expect(node.lab_path, "lab", new Set<DocType>(["lab"]));
    if (node.lab_path && node.primer_path) {
      const primerAbs = join(root, node.primer_path);
      if (docs.has(primerAbs) && !outgoing.get(primerAbs)!.has(join(root, node.lab_path))) {
        add(primerAbs, { rule: "primer.lab-link", severity: "warn", message: `Does not link its lab (${node.lab_path}).` });
      }
    }
    if (problems.length > 0) {
      nodeFindings.push({ path: relative(root, nodeFile), type: null, status: null, review: null, findings: problems });
    }
  }
  for (const [abs, doc] of docs) {
    if (doc.frontMatter && PRIMER_TYPES.has(doc.frontMatter.type) && !doc.frontMatter.node) {
      add(abs, { rule: "primer.no-node", severity: "warn", message: "Not attached to a substrate node, so no learning path reaches it." });
    }
  }

  const only = opts.only?.map((p) => resolve(root, p));
  const selected = [...docs.keys()].filter(
    (abs) => !only || only.some((p) => abs === p || abs.startsWith(p.endsWith("/") ? p : p + "/")),
  );

  if (opts.online) {
    for (const [abs, f] of await checkExternalLinks(selected.map((abs) => [abs, docs.get(abs)!] as const))) add(abs, f);
  }
  if (opts.citations) {
    const result = await checkCitations(
      selected.map((abs) => [abs, docs.get(abs)!] as const),
      { cachePath: citationCachePath(root), today },
    );
    for (const [abs, f] of result.findings) add(abs, f);
  }

  const reports: FileReport[] = selected.map((abs) => {
    const doc = docs.get(abs)!;
    const findings = [...doc.findings, ...(extra.get(abs) ?? [])].sort(
      (a, b) => Number(a.severity === "warn") - Number(b.severity === "warn"),
    );
    return {
      path: relative(root, abs),
      type: doc.frontMatter?.type ?? null,
      status: doc.frontMatter?.status ?? null,
      review: doc.review,
      findings,
    };
  });
  if (!only) reports.push(...nodeFindings);

  const all = reports.flatMap((r) => r.findings);
  const docReports = reports.filter((r) => r.review);
  return {
    today,
    files: reports,
    totals: {
      files: reports.length,
      errors: all.filter((f) => f.severity === "error").length,
      warnings: all.filter((f) => f.severity === "warn").length,
      verified: docReports.filter((r) => r.review!.state === "verified").length,
      overdue: docReports.filter((r) => r.review!.state === "overdue").length,
      unverified: docReports.filter((r) => r.review!.state === "unverified").length,
    },
  };
}

async function checkExternalLinks(docs: ReadonlyArray<readonly [string, DocCheck]>): Promise<Array<[string, Finding]>> {
  const uses = new Map<string, Array<{ abs: string; line: number }>>();
  for (const [abs, doc] of docs) {
    for (const link of doc.md.links) {
      if (!/^https?:\/\//.test(link.target)) continue;
      uses.set(link.target, [...(uses.get(link.target) ?? []), { abs, line: link.line }]);
    }
  }
  const results: Array<[string, Finding]> = [];
  const queue = [...uses.keys()];
  // Sites that block bots (401/403/429) are inconclusive, not dead.
  const inconclusive = new Set([401, 403, 429]);
  async function probe(url: string): Promise<string | null> {
    const attempt = async (method: string) =>
      fetch(url, {
        method,
        redirect: "follow",
        signal: AbortSignal.timeout(10_000),
        headers: { "User-Agent": "learning-fleet-doc-check/0.1" },
      });
    try {
      let res = await attempt("HEAD");
      if (res.status >= 400 && !inconclusive.has(res.status)) res = await attempt("GET");
      if (res.status >= 400 && !inconclusive.has(res.status)) return `HTTP ${res.status}`;
      return null;
    } catch (e) {
      return e instanceof Error ? e.name : String(e);
    }
  }
  await Promise.all(
    Array.from({ length: 8 }, async () => {
      for (let url = queue.shift(); url; url = queue.shift()) {
        const problem = await probe(url);
        if (!problem) continue;
        for (const use of uses.get(url)!) {
          results.push([use.abs, { rule: "links.external", severity: "warn", message: `${problem} → ${url}`, line: use.line }]);
        }
      }
    }),
  );
  return results;
}

export function readDoc(abs: string): { frontMatter: DocFrontMatter; body: string } {
  const split = splitFrontMatter(readFileSync(abs, "utf8"));
  if (split.data === undefined) throw new Error(`${abs} has no front matter`);
  return { frontMatter: DocFrontMatterSchema.parse(split.data), body: split.body };
}

/**
 * Append a review to a doc's front matter. Refuses to mark a doc stable while
 * it still has per-doc errors, so "stable" always means structurally complete
 * and fact-checked.
 */
export function recordReview(abs: string, review: DocReview, opts: { status?: DocStatus; today?: string } = {}): DocCheck {
  const { frontMatter, body } = readDoc(abs);
  const next: DocFrontMatter = {
    ...frontMatter,
    status: opts.status ?? frontMatter.status,
    reviews: [...frontMatter.reviews, review],
  };
  const text = serializeDoc(next, body);
  const result = checkDoc(text, { today: opts.today });
  const errors = result.findings.filter((f) => f.severity === "error");
  if (next.status === "stable" && errors.length > 0) {
    throw new Error(
      `Refusing to mark stable with ${errors.length} error(s):\n` +
        errors.map((f) => `  ${f.rule}: ${f.message}`).join("\n"),
    );
  }
  writeFileSync(abs, text);
  return result;
}
