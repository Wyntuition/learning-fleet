import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse as parseYaml } from "yaml";
import { loadNodes } from "@learning-fleet/substrate";
import { docBites, findBite, type Bite } from "./bites";
import { glossaryRows, biteForTerm, primerCards } from "./cards";
import type { Finding } from "./check";
import { parseMarkdown, splitFrontMatter } from "./parse";
import { findSelfCheck } from "./self-check";
import { sectionsOf } from "./sections";

/**
 * Is a topic complete? Two checks:
 *
 * - Shape (automatic): every bite has a card, every glossary term is taught in
 *   a bite, the self-check touches every section.
 * - Outline (judgment, written once per topic): a reference list of the key
 *   ideas a full treatment needs, in `<primer>.outline.yaml`. Each idea is
 *   covered when one bite names all of its terms; an idea that asks for a
 *   diagram also needs a diagram in that bite.
 *
 *   sources:
 *     - title: AP Chemistry Course and Exam Description (College Board, 2024)
 *       url: https://apcentral.collegeboard.org/courses/ap-chemistry/course
 *   ideas:
 *     - id: periodic-trends
 *       group: Atomic structure
 *       idea: Atom size and electron hold change across a row and down a column
 *       terms: [across a row, down a column]
 *       diagram: comparison
 *       level: intro           # intro (default), intermediate or advanced
 *       bite: Why the Table Has Its Shape   # optional: where it should be
 */

/** The diagram kinds an outline can ask for. A table counts as a comparison. */
/** Depth of an idea, and the depth a topic aims for (`level` on its substrate node). */
export const LEVELS = ["intro", "intermediate", "advanced"] as const;
export type Level = (typeof LEVELS)[number];
export const levelRank = (l: Level) => LEVELS.indexOf(l);

export const DIAGRAM_KINDS = ["process", "cycle", "hierarchy", "timeline", "comparison", "cause-effect", "concept-map", "structure", "graph"] as const;
export type DiagramKind = (typeof DIAGRAM_KINDS)[number];

export interface OutlineIdea {
  id: string;
  idea: string;
  group: string | null;
  terms: string[];
  level: Level;
  diagram: DiagramKind | null;
  bite: string | null;
}

export interface Outline {
  sources: Array<{ title: string; url?: string }>;
  ideas: OutlineIdea[];
  findings: Finding[];
}

export const outlineFilePath = (primerPath: string) => primerPath.replace(/\.md$/, ".outline.yaml");

export function parseOutline(yamlText: string): Outline {
  const findings: Finding[] = [];
  const err = (rule: string, message: string) => findings.push({ rule, severity: "error", message });
  let data: Record<string, unknown>;
  try {
    data = (parseYaml(yamlText) ?? {}) as Record<string, unknown>;
  } catch (e) {
    err("outline.yaml", `Outline file is not valid YAML: ${String(e).split("\n")[0]}`);
    return { sources: [], ideas: [], findings };
  }
  const sources = Array.isArray(data.sources)
    ? data.sources.map((s) => ({ title: String((s as Record<string, unknown>)?.title ?? s), url: (s as Record<string, unknown>)?.url as string | undefined }))
    : [];
  if (sources.length === 0) err("outline.sources", "Outline needs at least one source (a syllabus, textbook or standard it follows).");
  if (!Array.isArray(data.ideas)) {
    err("outline.shape", "Outline needs a top-level `ideas:` list.");
    return { sources, ideas: [], findings };
  }
  const seen = new Set<string>();
  const ideas: OutlineIdea[] = [];
  data.ideas.forEach((raw, i) => {
    const r = (raw ?? {}) as Record<string, unknown>;
    const id = String(r.id ?? "").trim();
    const where = id ? `idea "${id}"` : `idea #${i + 1}`;
    if (!id) return err("outline.id", `${where} has no id.`);
    if (seen.has(id)) return err("outline.duplicate", `${where}: id is used twice.`);
    seen.add(id);
    const terms = Array.isArray(r.terms) ? r.terms.map((t) => String(t).trim()).filter(Boolean) : [];
    if (!String(r.idea ?? "").trim()) return err("outline.idea", `${where} has no idea text.`);
    if (terms.length === 0) return err("outline.terms", `${where} needs terms: words a bite must name to cover it.`);
    const diagram = r.diagram ? String(r.diagram) : null;
    const level = r.level ? String(r.level) : "intro";
    if (!LEVELS.includes(level as Level)) return err("outline.level", `${where}: level "${level}" is not one of ${LEVELS.join(", ")}.`);
    if (diagram && !DIAGRAM_KINDS.includes(diagram as DiagramKind)) return err("outline.diagram", `${where}: diagram "${diagram}" is not one of ${DIAGRAM_KINDS.join(", ")}.`);
    ideas.push({
      id,
      idea: String(r.idea).trim(),
      group: r.group ? String(r.group) : null,
      terms,
      level: level as Level,
      diagram: diagram as DiagramKind | null,
      bite: r.bite ? String(r.bite) : null,
    });
  });
  return { sources, ideas, findings };
}

const plain = (s: string) => s.replace(/[*_`]/g, "").toLowerCase();
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** A term matches at a word start, so "electron" also matches "electrons" and "electronegativity" does not need its own entry. */
function names(text: string, term: string): boolean {
  return new RegExp(`(^|[^\\p{L}\\p{N}])${escapeRe(term.toLowerCase())}`, "u").test(text);
}

/** Diagrams in a bite: Mermaid blocks, images and inline SVG; tables count only as comparisons. */
export function biteDiagrams(b: Bite): { diagrams: number; tables: number } {
  return {
    diagrams: (b.text.match(/```mermaid|!\[[^\]]*\]\(|<svg[\s>]/g) ?? []).length,
    tables: (b.text.match(/^\|[\s:|-]+\|\s*$/gm) ?? []).length,
  };
}

export interface IdeaResult {
  idea: OutlineIdea;
  /** Bite that names every term, or null. */
  bite: { id: string; title: string } | null;
  /** The idea asks for a diagram and its bite has none. */
  diagramMissing: boolean;
}

export interface TopicCoverage {
  bites: number;
  bitesWithCards: number;
  bitesWithoutCards: Array<{ id: string; title: string }>;
  glossary: { total: number; inBites: number; missing: string[] };
  questions: { sections: number; covered: number; uncovered: string[] };
  diagrams: number;
  outline: null | {
    sources: Outline["sources"];
    findings: Finding[];
    ideas: IdeaResult[];
    /** The topic's target level; ideas at or below it are required. */
    target: Level;
    required: { total: number; covered: number };
    /** Covered / total ideas at each level. */
    byLevel: Record<Level, { total: number; covered: number }>;
    diagrams: { expected: number; present: number };
  };
  /** Shape passes: every bite has a card and every glossary term is in a bite. */
  shapeOk: boolean;
  /** Shape passes, an outline exists, every required idea is covered and has its diagram. */
  complete: boolean;
}

export function topicCoverage(text: string, opts: { cards?: string | null; outline?: string | null; target?: Level } = {}): TopicCoverage {
  const bites = docBites(text);
  const cards = primerCards(text, opts.cards ?? null, bites);
  const withCards = new Set(cards.map((c) => c.bite));
  const glossary = glossaryRows(text);
  const missingTerms = glossary.filter((g) => !biteForTerm(g.term, bites)).map((g) => g.term);

  const split = splitFrontMatter(text);
  const md = parseMarkdown(split.body, split.bodyLine);
  const body = sectionsOf(md).filter((s) => s.body);
  const asked = new Set((findSelfCheck(md)?.questions ?? []).map((q) => q.section?.slug).filter(Boolean));
  for (const c of cards) if (c.source === "authored") asked.add(bites.find((b) => b.id === c.bite)?.section.slug);
  const uncovered = body.filter((s) => !asked.has(s.slug)).map((s) => s.title);

  const shapeOk = bites.length > 0 && withCards.size === bites.length && missingTerms.length === 0;
  const result: TopicCoverage = {
    bites: bites.length,
    bitesWithCards: bites.filter((b) => withCards.has(b.id)).length,
    bitesWithoutCards: bites.filter((b) => !withCards.has(b.id)).map((b) => ({ id: b.id, title: b.title })),
    glossary: { total: glossary.length, inBites: glossary.length - missingTerms.length, missing: missingTerms },
    questions: { sections: body.length, covered: body.length - uncovered.length, uncovered },
    diagrams: bites.reduce((a, b) => a + biteDiagrams(b).diagrams, 0),
    outline: null,
    shapeOk,
    complete: false,
  };
  if (!opts.outline) return result;

  const o = parseOutline(opts.outline);
  const lower = new Map(bites.map((b) => [b.id, plain(b.text + " " + b.title)]));
  const ideas = o.ideas.map((idea): IdeaResult => {
    const hint = idea.bite ? findBite(bites, idea.bite) : null;
    const covers = (b: Bite) => idea.terms.every((t) => names(lower.get(b.id)!, t));
    const bite = (hint && covers(hint) ? hint : null) ?? bites.find(covers) ?? null;
    let diagramMissing = false;
    if (idea.diagram && bite) {
      const d = biteDiagrams(bite);
      diagramMissing = !(d.diagrams > 0 || (idea.diagram === "comparison" && d.tables > 0));
    } else if (idea.diagram) diagramMissing = true;
    return { idea, bite: bite && { id: bite.id, title: bite.title }, diagramMissing };
  });
  const target = opts.target ?? "intro";
  const isRequired = (r: IdeaResult) => levelRank(r.idea.level) <= levelRank(target);
  const tally = (xs: IdeaResult[]) => ({ total: xs.length, covered: xs.filter((r) => r.bite).length });
  const required = ideas.filter(isRequired);
  const expected = required.filter((r) => r.idea.diagram);
  result.outline = {
    sources: o.sources,
    findings: o.findings,
    ideas,
    target,
    required: tally(required),
    byLevel: Object.fromEntries(LEVELS.map((l) => [l, tally(ideas.filter((r) => r.idea.level === l))])) as Record<Level, { total: number; covered: number }>,
    diagrams: { expected: expected.length, present: expected.filter((r) => !r.diagramMissing).length },
  };
  result.complete =
    shapeOk &&
    o.findings.length === 0 &&
    required.every((r) => r.bite && !r.diagramMissing);
  return result;
}


export interface TopicCoverageRow {
  nodeId: string;
  title: string;
  path: string;
  coverage: TopicCoverage;
}

/** Coverage of every written topic primer (or of the given primer paths, repo-relative). */
export function libraryCoverage(root: string, only?: string[]): TopicCoverageRow[] {
  const rows: TopicCoverageRow[] = [];
  for (const node of loadNodes(root)) {
    if (!node.primer_path || (only && !only.includes(node.primer_path))) continue;
    const abs = join(root, node.primer_path);
    if (!existsSync(abs)) continue;
    const read = (p: string) => (existsSync(p) ? readFileSync(p, "utf8") : null);
    rows.push({
      nodeId: node.id,
      title: node.title,
      path: node.primer_path,
      coverage: topicCoverage(readFileSync(abs, "utf8"), {
        cards: read(abs.replace(/\.md$/, ".cards.yaml")),
        outline: read(outlineFilePath(abs)),
        target: node.level,
      }),
    });
  }
  return rows;
}
