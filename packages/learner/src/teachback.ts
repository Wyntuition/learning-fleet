import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { LearnerState, Node, Teachback } from "@learning-fleet/contract";
import { docBites, docSections, levelRank, outlineFilePath, slugify, topicCoverage, type Bite, type Level } from "@learning-fleet/doc-check";
import { repoRoot } from "@learning-fleet/substrate";
import { emptyTopic, localToday } from "./retention";

/**
 * "Teach it back": explain a topic, or one part of it, from memory, then rate
 * the explanation idea by idea against the topic's reference outline
 * (`<primer>.outline.yaml`). Parts are the outline's groups, so a learner can
 * teach back a few ideas at a time instead of the whole topic at once.
 *
 * Primers with no outline fall back to their `##` body sections: one part and
 * one "idea" per section.
 */

export interface TeachIdea {
  id: string;
  idea: string;
  /** Bite that teaches the idea, for a reread link after a miss. */
  bite: { id: string; title: string } | null;
}

export interface TeachPart {
  id: string;
  title: string;
  ideas: TeachIdea[];
}

export interface TeachPlan {
  nodeId: string;
  title: string;
  primer_path: string;
  /** "outline" when the parts come from the outline, "sections" for the fallback. */
  source: "outline" | "sections";
  parts: TeachPart[];
}

const escapeRe = (x: string) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const termHits = (text: string, term: string) =>
  (text.match(new RegExp(`(^|[^\\p{L}\\p{N}])${escapeRe(term.toLowerCase())}`, "gu")) ?? []).length;

/**
 * Best bite to reread for an idea: the coverage check's pick when the outline
 * names a bite, otherwise the bite that names the idea's terms most often (the
 * coverage check takes the first bite that names them all, which is often an
 * overview or a misconceptions list).
 */
function rereadBite(terms: string[], coverageBite: { id: string; title: string } | null, hinted: boolean, bites: Bite[]) {
  if (hinted || !coverageBite) return coverageBite;
  let best: Bite | null = null;
  let bestScore = 0;
  for (const b of bites) {
    const text = (b.title + " " + b.text).replace(/[*_`]/g, "").toLowerCase();
    const hits = terms.map((t) => termHits(text, t));
    if (hits.some((h) => h === 0)) continue;
    const score = hits.reduce((a, h) => a + h, 0) + (terms.some((t) => termHits(b.title.toLowerCase(), t) > 0) ? 5 : 0);
    if (score > bestScore) [best, bestScore] = [b, score];
  }
  return best ? { id: best.id, title: best.title } : coverageBite;
}

/** Parts and ideas from primer text and its outline. Only ideas at or below the topic's level count. */
export function teachPlanFrom(
  node: Pick<Node, "id" | "title" | "primer_path">,
  primer: string,
  outline: string | null,
  level: Level = "intro",
): TeachPlan {
  const base = { nodeId: node.id, title: node.title, primer_path: node.primer_path ?? "" };
  const cov = outline ? topicCoverage(primer, { outline, target: level }).outline : null;
  const ideas = cov?.ideas.filter((r) => levelRank(r.idea.level) <= levelRank(level)) ?? [];
  if (ideas.length > 0) {
    const parts = new Map<string, TeachPart>();
    const bites = docBites(primer);
    for (const r of ideas) {
      const title = r.idea.group ?? "Main ideas";
      const id = slugify(title);
      if (!parts.has(id)) parts.set(id, { id, title, ideas: [] });
      parts.get(id)!.ideas.push({ id: r.idea.id, idea: r.idea.idea, bite: rereadBite(r.idea.terms, r.bite, !!r.idea.bite, bites) });
    }
    return { ...base, source: "outline", parts: [...parts.values()] };
  }
  const parts = docSections(primer)
    .filter((s) => s.body)
    .map((s) => ({ id: s.slug, title: s.title, ideas: [{ id: `section:${s.slug}`, idea: s.title, bite: null }] }));
  return { ...base, source: "sections", parts };
}

export function teachPlan(node: Node, root = repoRoot()): TeachPlan | null {
  if (!node.primer_path) return null;
  const abs = join(root, node.primer_path);
  if (!existsSync(abs)) return null;
  const outlinePath = outlineFilePath(abs);
  const outline = existsSync(outlinePath) ? readFileSync(outlinePath, "utf8") : null;
  return teachPlanFrom(node, readFileSync(abs, "utf8"), outline, node.level);
}

/** Ideas an attempt is rated on: one part, or the whole topic when part is null. */
export function partIdeas(plan: TeachPlan, part: string | null): TeachIdea[] {
  if (part === null) return plan.parts.flatMap((p) => p.ideas);
  const p = plan.parts.find((x) => x.id === part);
  if (!p) throw new Error(`Unknown part "${part}" for ${plan.nodeId}. Parts: ${plan.parts.map((x) => x.id).join(", ")}`);
  return p.ideas;
}

export function teachScore(ideas: TeachIdea[], ratings: Record<string, number>): number {
  if (ideas.length === 0) return 0;
  const points = ideas.reduce((sum, i) => sum + (ratings[i.id] ?? 0), 0);
  return Math.round((points / (2 * ideas.length)) * 100) / 100;
}

export interface TeachbackInput {
  part: string | null;
  text: string;
  ratings: Record<string, number>;
  graded_by?: "self" | "model";
  feedback?: string;
  model?: string;
}

export interface TeachbackResult {
  attempt: Teachback;
  /** Ideas rated below "got it", with where to reread. */
  missed: Array<TeachIdea & { rating: number }>;
}

/** Save an attempt on the learner's topic state. Ratings for ideas outside the part are dropped. */
export function recordTeachback(state: LearnerState, plan: TeachPlan, input: TeachbackInput, today = localToday()): TeachbackResult {
  const ideas = partIdeas(plan, input.part);
  const ratings: Record<string, number> = {};
  for (const i of ideas) {
    const r = input.ratings[i.id];
    if (r === undefined) continue;
    if (![0, 1, 2].includes(r)) throw new Error(`Rating for "${i.id}" must be 0, 1 or 2.`);
    ratings[i.id] = r;
  }
  const attempt: Teachback = {
    date: today,
    part: input.part,
    text: input.text.trim(),
    ratings,
    score: teachScore(ideas, ratings),
    graded_by: input.graded_by ?? "self",
    ...(input.feedback ? { feedback: input.feedback } : {}),
    ...(input.model ? { model: input.model } : {}),
  };
  const ts = (state.topics[plan.nodeId] ??= emptyTopic());
  ts.teachbacks.push(attempt);
  return { attempt, missed: ideas.filter((i) => (ratings[i.id] ?? 0) < 2).map((i) => ({ ...i, rating: ratings[i.id] ?? 0 })) };
}

export interface PartStatus {
  id: string;
  title: string;
  ideas: number;
  /** Latest rating per idea from any attempt that covered it, as a 0-1 score; null if never taught back. */
  score: number | null;
  last: string | null;
}

/** Where each part stands, from the latest rating of each idea across all attempts. */
export function partStatus(plan: TeachPlan, attempts: Teachback[]): PartStatus[] {
  const latest = new Map<string, { rating: number; date: string }>();
  for (const a of attempts) for (const [id, rating] of Object.entries(a.ratings)) latest.set(id, { rating, date: a.date });
  return plan.parts.map((p) => {
    const seen = p.ideas.map((i) => latest.get(i.id)).filter((x): x is { rating: number; date: string } => !!x);
    if (seen.length === 0) return { id: p.id, title: p.title, ideas: p.ideas.length, score: null, last: null };
    const points = p.ideas.reduce((s, i) => s + (latest.get(i.id)?.rating ?? 0), 0);
    return {
      id: p.id,
      title: p.title,
      ideas: p.ideas.length,
      score: Math.round((points / (2 * p.ideas.length)) * 100) / 100,
      last: seen.map((x) => x.date).sort().at(-1)!,
    };
  });
}

/** The part to teach back next: never tried first, then the weakest, then the one tried longest ago. */
export function suggestPart(status: PartStatus[]): string | null {
  if (status.length === 0) return null;
  const fresh = status.find((s) => s.score === null);
  if (fresh) return fresh.id;
  const sorted = [...status].sort((a, b) => a.score! - b.score! || (a.last ?? "").localeCompare(b.last ?? ""));
  return sorted[0].id;
}
