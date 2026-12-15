import { existsSync, mkdirSync, readFileSync, renameSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { parse as parseYaml, stringify as stringifyYaml } from "yaml";
import {
  LearnerCardsSchema,
  type CardGrade,
  type CardState,
  type LearnerCards,
  type LearnerState,
  type Node,
  type OwnCard,
  type ReviewPlan,
} from "@learning-fleet/contract";
import { cardFilePath, docBites, primerCards, type Bite, type Card } from "@learning-fleet/doc-check";
import { repoRoot } from "@learning-fleet/substrate";
import {
  addDays,
  daysBetween,
  DEFAULT_PLAN,
  emptyTopic,
  firstGap,
  fixedStep,
  GROWTH_PASS,
  localToday,
  MAX_STABILITY_DAYS,
  nextStability,
  PASS,
  type PlanItem,
} from "./retention";

/** New cards that may start scheduled review on one day. */
export const NEW_CARDS_PER_DAY = 20;
/** Cards in one review session. */
export const SESSION_CARDS = 30;
/** Easy grows the gap this much more than Good. */
export const EASY_BONUS = 1.3;
/** Rough time per card, for "about N min". */
export const SECONDS_PER_CARD = 8;

export interface PrimerDeck {
  bites: Bite[];
  cards: Card[];
}

const cache = new Map<string, { key: string; deck: PrimerDeck }>();
const mtime = (abs: string) => {
  try {
    return statSync(abs).mtimeMs;
  } catch {
    return -1;
  }
};

/** Bites and library cards of a node's primer; cached by the mtimes of the primer and its cards file. */
export function primerDeck(node: Node, root = repoRoot()): PrimerDeck | null {
  if (!node.primer_path) return null;
  const abs = join(root, node.primer_path);
  const cardsAbs = cardFilePath(abs);
  const key = `${mtime(abs)}:${mtime(cardsAbs)}`;
  if (key.startsWith("-1:")) return null;
  const hit = cache.get(abs);
  if (hit?.key === key) return hit.deck;
  const text = readFileSync(abs, "utf8");
  const bites = docBites(text);
  const cards = primerCards(text, existsSync(cardsAbs) ? readFileSync(cardsAbs, "utf8") : null, bites);
  const deck = { bites, cards };
  cache.set(abs, { key, deck });
  return deck;
}

export const deckKey = (nodeId: string, cardId: string) => `${nodeId}:${cardId}`;
export function splitKey(key: string): { nodeId: string; cardId: string } {
  const i = key.indexOf(":");
  return { nodeId: key.slice(0, i), cardId: key.slice(i + 1) };
}

export function cardsPath(learnerId: string, root = repoRoot()): string {
  return join(root, "learners", learnerId, "cards.yaml");
}

export function loadCards(learnerId: string, root = repoRoot()): LearnerCards {
  const path = cardsPath(learnerId, root);
  if (!existsSync(path)) return { deck: {}, own: [] };
  return LearnerCardsSchema.parse(parseYaml(readFileSync(path, "utf8")) ?? {});
}

export function saveCards(learnerId: string, cards: LearnerCards, root = repoRoot()): void {
  const path = cardsPath(learnerId, root);
  mkdirSync(dirname(path), { recursive: true });
  const tmp = `${path}.tmp`;
  writeFileSync(tmp, stringifyYaml(cards));
  renameSync(tmp, path);
}

/** A learner's own cards for a node, in the same shape as library cards. */
export function ownCards(cards: LearnerCards, nodeId: string): Card[] {
  return cards.own.filter((c) => c.node === nodeId).map((c) => ({ id: c.id, bite: c.bite, front: c.front, back: c.back, source: "mine" as const }));
}

function newCard(today: string, biteHash: string, plan: ReviewPlan = DEFAULT_PLAN): CardState {
  return {
    added: today,
    due: addDays(today, firstGap(plan)),
    stability_days: firstGap(plan),
    reps: 0,
    lapses: 0,
    last: today,
    first_review: null,
    bite_hash: biteHash,
    updated: false,
    suspended: false,
    review_step: 0,
    done: null,
    log: [],
  };
}

/** Add the cards of these bites to the deck (first review tomorrow, or after the fixed plan's first gap). Returns how many were new. */
export function addBiteCards(
  cards: LearnerCards,
  nodeId: string,
  deck: PrimerDeck,
  biteIds: string[],
  today = localToday(),
  plan: ReviewPlan = DEFAULT_PLAN,
): number {
  const wanted = new Set(biteIds);
  const hash = new Map(deck.bites.map((b) => [b.id, b.hash]));
  let added = 0;
  for (const c of deck.cards) {
    if (!wanted.has(c.bite)) continue;
    const key = deckKey(nodeId, c.id);
    if (cards.deck[key]) continue;
    cards.deck[key] = newCard(today, hash.get(c.bite) ?? "", plan);
    added++;
  }
  return added;
}

/**
 * Mark a bite read. A section counts as read once all its bites are. Returns the
 * section slug when this bite finished it.
 */
export function markBiteRead(state: LearnerState, nodeId: string, bites: Bite[], biteId: string, today = localToday()): string | null {
  const bite = bites.find((b) => b.id === biteId);
  if (!bite) throw new Error(`Unknown bite ${biteId}`);
  const ts = (state.topics[nodeId] ??= { ...emptyTopic() });
  if (ts.status === "unread") {
    ts.status = "reading";
    ts.last_read = today;
  }
  if (!ts.bites_read.includes(biteId)) ts.bites_read.push(biteId);
  const read = new Set(ts.bites_read);
  const sectionDone = bites.filter((b) => b.section.slug === bite.section.slug).every((b) => read.has(b.id));
  if (sectionDone && !ts.sections_read.includes(bite.section.slug)) {
    ts.sections_read.push(bite.section.slug);
    return bite.section.slug;
  }
  return null;
}

/** Bites of a section, for when the whole section is ticked read in the full-page reader. */
export const sectionBites = (bites: Bite[], slug: string) => bites.filter((b) => b.section.slug === slug).map((b) => b.id);

/** The recall right after reading: logged, does not move the schedule (first review is tomorrow either way). */
export function recallInReader(cs: CardState, grade: CardGrade, today = localToday()): void {
  cs.log.push({ date: today, grade, in_reader: true });
  cs.last = today;
}

/**
 * A scheduled review. Growing plan: Good and Easy grow the gap; Again resets it
 * to one day. Fixed plan: Good and Easy move to the next gap (or done after the
 * last); Again starts the plan again.
 */
export function gradeCard(cs: CardState, grade: CardGrade, today = localToday(), plan: ReviewPlan = DEFAULT_PLAN): CardState {
  const elapsed = cs.last ? Math.max(0, daysBetween(cs.last, today)) : 0;
  if (plan.mode === "fixed") {
    if (grade === "again") cs.lapses++;
    const item = { ...cs, due: cs.due as string | null };
    fixedStep(item, plan.gaps_days, grade === "again" ? "miss" : "pass", today);
    cs.review_step = item.review_step;
    cs.done = item.done;
    cs.stability_days = item.stability_days ?? cs.stability_days;
    // A done card keeps its last due date; `done` keeps it out of reviews.
    if (item.due) cs.due = item.due;
  } else if (grade === "again") {
    cs.stability_days = 1;
    cs.lapses++;
  } else {
    const s = nextStability(cs.stability_days, elapsed, PASS);
    cs.stability_days = Math.round((grade === "easy" ? s * EASY_BONUS : s) * 10) / 10;
  }
  if (plan.mode !== "fixed") {
    cs.due = addDays(today, Math.max(1, Math.round(cs.stability_days)));
    cs.done = null;
  }
  if (cs.reps === 0) cs.first_review = today;
  cs.reps++;
  cs.last = today;
  cs.updated = false;
  cs.log.push({ date: today, grade });
  return cs;
}

/** Look up any card in the deck: library cards by node, own cards by id. */
export type CardLookup = (nodeId: string) => { deck: PrimerDeck; own: Card[] } | null;

/**
 * Bring the deck in line with the library: a card whose bite text changed is
 * marked updated and made due by tomorrow; a library card that was removed
 * leaves the deck. Returns true when anything changed.
 */
export function refreshDeck(cards: LearnerCards, lookup: CardLookup, today = localToday()): boolean {
  let changed = false;
  const byNode = new Map<string, ReturnType<CardLookup>>();
  for (const [key, cs] of Object.entries(cards.deck)) {
    const { nodeId, cardId } = splitKey(key);
    if (!byNode.has(nodeId)) byNode.set(nodeId, lookup(nodeId));
    const found = byNode.get(nodeId);
    if (!found) continue; // primer missing for now; keep the card
    const card = found.deck.cards.find((c) => c.id === cardId) ?? found.own.find((c) => c.id === cardId);
    if (!card) {
      if (!cardId.startsWith("m:")) {
        delete cards.deck[key];
        changed = true;
      }
      continue;
    }
    const bite = found.deck.bites.find((b) => b.id === card.bite);
    if (!bite || !cs.bite_hash || bite.hash === cs.bite_hash) continue;
    cs.bite_hash = bite.hash;
    cs.updated = true;
    cs.done = null; // the text changed: worth one more look, even if the plan was done
    const tomorrow = addDays(today, 1);
    if (cs.due > tomorrow) cs.due = tomorrow;
    changed = true;
  }
  return changed;
}

export interface DueList {
  keys: string[];
  /** All due today, before the caps. */
  total: number;
  /** New cards still allowed today. */
  newLeft: number;
}

/** Cards to review today: due reviews first (most overdue first), then new cards up to the daily cap. */
/**
 * Cards due today. `hidden` topics are left out. With `only`, just the due cards of those topics (such as the goal's
 * path or one shelf), picked from the same due list, so the counts add up to the total and the new-card cap stays shared.
 */
export function dueCards(cards: LearnerCards, today = localToday(), max = SESSION_CARDS, hidden: Set<string> = new Set(), only?: Set<string>): DueList {
  const entries = Object.entries(cards.deck).filter(([k, cs]) => !cs.suspended && !cs.done && cs.due <= today && !hidden.has(splitKey(k).nodeId));
  const startedToday = Object.values(cards.deck).filter((cs) => cs.first_review === today).length;
  const newLeft = Math.max(0, NEW_CARDS_PER_DAY - startedToday);
  const keep = ([k]: [string, unknown]) => !only || only.has(splitKey(k).nodeId);
  const reviews = entries.filter(([, cs]) => cs.reps > 0).sort((a, b) => a[1].due.localeCompare(b[1].due)).filter(keep);
  const fresh = entries.filter(([, cs]) => cs.reps === 0).sort((a, b) => a[1].added.localeCompare(b[1].added)).slice(0, newLeft).filter(keep);
  return { keys: [...reviews, ...fresh].slice(0, max).map(([k]) => k), total: reviews.length + fresh.length, newLeft };
}

export function addOwnCard(
  cards: LearnerCards,
  input: { node: string; bite: string; front: string; back: string },
  biteHash: string,
  today = localToday(),
  plan: ReviewPlan = DEFAULT_PLAN,
): OwnCard {
  const front = input.front.trim();
  const back = input.back.trim();
  if (!front || !back) throw new Error("A card needs a front and a back.");
  const card: OwnCard = { id: `m:${crypto.randomUUID().slice(0, 8)}`, node: input.node, bite: input.bite, front, back, created: today };
  cards.own.push(card);
  cards.deck[deckKey(input.node, card.id)] = newCard(today, biteHash, plan);
  return card;
}

/** Cards for sections read before bites existed. The daily cap spreads them out. */
export function backfill(cards: LearnerCards, state: LearnerState, nodes: Node[], root = repoRoot(), today = localToday()): number {
  let added = 0;
  for (const node of nodes) {
    const ts = state.topics[node.id];
    if (!ts || (ts.sections_read.length === 0 && ts.bites_read.length === 0)) continue;
    const deck = primerDeck(node, root);
    if (!deck) continue;
    const ids = new Set(ts.bites_read);
    for (const slug of ts.sections_read) for (const id of sectionBites(deck.bites, slug)) ids.add(id);
    added += addBiteCards(cards, node.id, deck, [...ids], today, state.review_plan);
  }
  return added;
}

/**
 * Switch a learner's review schedule. Only future reviews change; due dates
 * stay. Fixed-plan progress (`review_step`) restarts under the new plan. When
 * leaving the fixed plan, done topics and cards rejoin growing gaps: the next
 * review is the gap a pass at their last gap would have earned, counted from the
 * day they were done. Returns how many done items came back.
 */
export function changeReviewPlan(state: LearnerState, cards: LearnerCards, next: ReviewPlan): number {
  const prev = state.review_plan ?? DEFAULT_PLAN;
  state.review_plan = next;
  if (prev.mode === next.mode) return 0;
  let resumed = 0;
  const visit = (item: PlanItem) => {
    if (next.mode === "growing" && item.done) {
      const s = Math.min((item.stability_days ?? prev.gaps_days.at(-1)!) * GROWTH_PASS, MAX_STABILITY_DAYS);
      item.stability_days = Math.round(s * 10) / 10;
      item.due = addDays(item.done, Math.round(s));
      item.done = null;
      resumed++;
    }
    if (!item.done) item.review_step = 0;
  };
  for (const ts of Object.values(state.topics)) visit(ts);
  for (const cs of Object.values(cards.deck)) {
    const item = { ...cs, due: cs.due as string | null };
    visit(item);
    Object.assign(cs, { ...item, due: item.due ?? cs.due });
  }
  return resumed;
}
