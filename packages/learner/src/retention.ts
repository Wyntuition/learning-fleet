import type { CheckAnswer, LearnerState, Node, ReviewPlan, TopicCheck, TopicState } from "@learning-fleet/contract";
import { isTopicOn } from "./visibility";

/**
 * Spaced retrieval for whole topics. Each topic has a stability (days it should
 * stay recallable) that multiplies after a successful self-check and resets after
 * a failed one, so review gaps expand: 1 → ~3 → ~7 → ~18 → ~45 days …
 * Successful recall after a long gap earns more growth than recall after a short
 * one (the gap, not the old stability, becomes the base). See
 * docs/learner/learning-science.md for the evidence behind the numbers.
 *
 * That is the default ("growing") plan. A learner can choose a "fixed" plan
 * instead: review after each gap in a list (default 5 days, then 14), and once
 * the last review is passed the topic or card is done. See `fixedStep`.
 */

/** Score at or above which a topic counts as recalled. */
export const PASS = 0.85;
/** Below this the topic is a gap: relearn, then review again tomorrow. */
export const PARTIAL = 0.6;
export const GROWTH_PASS = 2.5;
export const GROWTH_PARTIAL = 1.2;
export const MAX_STABILITY_DAYS = 365;
/** Recalled well with stability this long: retained, not just recently read. */
export const DURABLE_DAYS = 30;
/** The fixed plan's preset: 5 days after you learn it, then 2 weeks after that, then done. */
export const FIXED_PRESET_DAYS = [5, 14];
export const DEFAULT_PLAN: ReviewPlan = { mode: "growing", gaps_days: FIXED_PRESET_DAYS };
/** Confidence minus score above this is flagged as overconfidence. */
export const CALIBRATION_TOLERANCE = 0.2;

export type Mastery = "unread" | "unchecked" | "gap" | "shaky" | "solid" | "durable";

export function localToday(d = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function addDays(iso: string, days: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

export function daysBetween(from: string, to: string): number {
  const ms = Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`);
  return Math.round(ms / 86_400_000);
}

export function emptyTopic(): TopicState {
  return {
    status: "unread",
    last_read: null,
    last_practiced: null,
    checks: [],
    stability_days: null,
    due: null,
    review_step: 0,
    done: null,
    fingerprint: null,
    sections_read: [],
    bites_read: [],
    teachbacks: [],
  };
}

/** Latest check that measures retention (quiz or placement; pretests don't). */
export function lastQuiz(ts: TopicState | undefined): TopicCheck | undefined {
  return ts?.checks.filter((c) => c.kind !== "pretest").at(-1);
}

export function nextStability(prev: number | null, elapsedDays: number, score: number): number {
  const s = prev ?? 1;
  let next: number;
  if (score >= PASS) next = Math.max(s, elapsedDays, 1) * GROWTH_PASS;
  else if (score >= PARTIAL) next = s * GROWTH_PARTIAL;
  else next = 1;
  return Math.round(Math.min(next, MAX_STABILITY_DAYS) * 10) / 10;
}

export function scoreAnswers(answers: CheckAnswer[]): { score: number; confidence: number } {
  if (answers.length === 0) return { score: 0, confidence: 0 };
  const points = answers.reduce((sum, a) => sum + a.grade, 0);
  const conf = answers.reduce((sum, a) => sum + (a.confidence - 1) / 2, 0);
  const round = (x: number) => Math.round(x * 100) / 100;
  return { score: round(points / (2 * answers.length)), confidence: round(conf / answers.length) };
}

export type Recall = "pass" | "partial" | "miss";

export interface PlanItem {
  due: string | null;
  stability_days: number | null;
  review_step: number;
  done: string | null;
}

/**
 * One review on a fixed plan. Pass: on to the next gap, or done after the last
 * one. Partial: this review again after the first gap. Miss: back to the start
 * (relearn it; the next review is after the first gap). A done item that is
 * checked again and not passed goes back into the plan.
 */
export function fixedStep(item: PlanItem, gaps: number[], recall: Recall, today: string): void {
  const last = gaps.length - 1;
  const step = Math.min(item.review_step ?? 0, last);
  if (recall === "pass") {
    if (item.done || step >= last) {
      item.review_step = gaps.length;
      item.done ??= today;
      item.due = null;
      return;
    }
    item.review_step = step + 1;
  } else {
    item.review_step = recall === "partial" ? step : 0;
  }
  item.done = null;
  const gap = recall === "pass" ? gaps[item.review_step] : gaps[0];
  item.stability_days = gap;
  item.due = addDays(today, gap);
}

/** Days to the first review after learning something: tomorrow, or the first gap of a fixed plan. */
export function firstGap(plan: ReviewPlan = DEFAULT_PLAN): number {
  return plan.mode === "fixed" ? plan.gaps_days[0] : 1;
}

/** First review after reading. Does nothing when a review is already planned or the topic is done. */
export function scheduleFirstReview(ts: TopicState, today: string, plan: ReviewPlan = DEFAULT_PLAN): void {
  if (ts.due !== null || ts.done) return;
  ts.stability_days = firstGap(plan);
  ts.review_step = 0;
  ts.due = addDays(today, firstGap(plan));
}

/**
 * Record a self-check. Quizzes reschedule the topic and count as having read it.
 * A placement check does the same only when passed (you tested out); otherwise
 * it is just evidence about what to read. Pretests are stored for calibration only.
 * `fingerprint` (the primer's section hashes now) is kept when recall was good,
 * so later edits to the primer can be detected.
 */
export function recordCheck(
  state: LearnerState,
  nodeId: string,
  kind: TopicCheck["kind"],
  answers: CheckAnswer[],
  today = localToday(),
  opts: { fingerprint?: Record<string, string> } = {},
): { check: TopicCheck; topic: TopicState } {
  const ts = { ...emptyTopic(), ...state.topics[nodeId] };
  const { score, confidence } = scoreAnswers(answers);
  const check: TopicCheck = { date: today, kind, score, confidence, answers };

  if (kind === "quiz" || (kind === "placement" && score >= PASS)) {
    const plan = state.review_plan ?? DEFAULT_PLAN;
    if (plan.mode === "fixed") {
      const recall: Recall = score >= PASS ? "pass" : score >= PARTIAL ? "partial" : "miss";
      if (kind === "placement") fixedStep(ts, plan.gaps_days, "pass", today); // tested out: counts as review 1
      else if (!ts.done && (ts.due === null || today < ts.due)) {
        // Not a plan review: the check right after reading, or an early one. It
        // starts the plan if none is running; only a miss restarts it.
        if (ts.due === null || recall === "miss") {
          ts.review_step = 0;
          ts.stability_days = plan.gaps_days[0];
          ts.due = addDays(today, plan.gaps_days[0]);
        }
      } else fixedStep(ts, plan.gaps_days, recall, today);
    } else {
      const since = lastQuiz(ts)?.date ?? ts.last_read ?? today;
      ts.stability_days = nextStability(ts.stability_days, daysBetween(since, today), score);
      ts.due = addDays(today, Math.max(1, Math.round(ts.stability_days)));
      ts.done = null;
    }
    if (ts.status === "unread" || ts.status === "reading") {
      ts.status = "read";
      ts.last_read = today;
    }
    if (score >= PASS && opts.fingerprint) ts.fingerprint = opts.fingerprint;
  }
  ts.checks.push(check);
  state.topics[nodeId] = ts;
  return { check, topic: ts };
}

/**
 * Sections of a primer edited (or added) since you last recalled the topic well.
 * Empty when there is no stored fingerprint.
 */
export function changedSections(ts: TopicState | undefined, current: Record<string, string>): string[] {
  if (!ts?.fingerprint) return [];
  return Object.entries(current)
    .filter(([slug, hash]) => ts.fingerprint![slug] !== hash)
    .map(([slug]) => slug);
}

export interface TroubleQuestion {
  nodeId: string;
  qid: string;
  misses: number;
  attempts: number;
}

/**
 * Questions missed repeatedly after reading (pretest misses don't count). Either
 * the question is unclear or the primer explains the idea poorly; both are doc
 * problems worth fixing, not just learner problems.
 */
export function troubleQuestions(state: LearnerState, minMisses = 3): TroubleQuestion[] {
  const out: TroubleQuestion[] = [];
  for (const [nodeId, ts] of Object.entries(state.topics)) {
    const tally = new Map<string, { misses: number; attempts: number }>();
    for (const check of ts.checks) {
      if (check.kind === "pretest") continue;
      for (const a of check.answers) {
        const t = tally.get(a.qid) ?? { misses: 0, attempts: 0 };
        t.attempts++;
        if (a.grade === 0) t.misses++;
        tally.set(a.qid, t);
      }
    }
    for (const [qid, t] of tally) {
      if (t.misses >= minMisses && t.misses / t.attempts >= 0.5) out.push({ nodeId, qid, ...t });
    }
  }
  return out.sort((a, b) => b.misses - a.misses);
}

export function mastery(ts: TopicState | undefined): Mastery {
  const q = lastQuiz(ts);
  // A failed placement only says "read this"; it isn't a lapse.
  if (!q || (q.kind === "placement" && q.score < PASS)) return ts && (ts.status === "read" || ts.status === "practiced") ? "unchecked" : "unread";
  if (q.score < PARTIAL) return "gap";
  if (q.score < PASS) return "shaky";
  return ts!.done || (ts!.stability_days ?? 0) >= DURABLE_DAYS ? "durable" : "solid";
}

/** What maps and shelves colour by: mastery, plus "reading" for a topic in progress. */
export type MasteryView = Mastery | "reading";

export const MASTERY_STYLE: Record<MasteryView, { color: string; glyph: string; label: string }> = {
  unread: { color: "#9ca3af", glyph: "○", label: "unread" },
  reading: { color: "#60a5fa", glyph: "◔", label: "reading" },
  unchecked: { color: "#2563eb", glyph: "◐", label: "read, not self-checked" },
  gap: { color: "#dc2626", glyph: "✕", label: "gap (<60%)" },
  shaky: { color: "#d97706", glyph: "◑", label: "shaky (60–85%)" },
  solid: { color: "#16a34a", glyph: "●", label: "solid (≥85%)" },
  durable: { color: "#166534", glyph: "◆", label: "durable (30+ day gap, or review plan done)" },
};

export function masteryView(ts: TopicState | undefined): MasteryView {
  const m = mastery(ts);
  return m === "unread" && ts?.status === "reading" ? "reading" : m;
}

/** Positive when the learner felt surer than they scored. */
export function calibration(check: TopicCheck): number {
  return Math.round((check.confidence - check.score) * 100) / 100;
}

export function isOverconfident(check: TopicCheck | undefined): boolean {
  return !!check && calibration(check) > CALIBRATION_TOLERANCE;
}

/** Answers given with full confidence and graded as missed: the most correctable errors. */
export function confidentMisses(check: TopicCheck): CheckAnswer[] {
  return check.answers.filter((a) => a.grade === 0 && a.confidence === 3);
}

export interface DueTopic {
  node: Node;
  topic: TopicState;
  overdueDays: number;
}

export function dueTopics(state: LearnerState, nodes: Node[], today = localToday()): DueTopic[] {
  return nodes
    .flatMap((node) => {
      if (!isTopicOn(state, node)) return [];
      const topic = state.topics[node.id];
      if (!topic?.due || topic.due > today) return [];
      return [{ node, topic, overdueDays: daysBetween(topic.due, today) }];
    })
    .sort((a, b) => b.overdueDays - a.overdueDays || a.node.title.localeCompare(b.node.title));
}

/**
 * Pick questions for a review: last-missed first, then never-asked, then partly
 * right, then known; older before recent within each band.
 */
export function selectQuestions<Q extends { id: string }>(questions: Q[], ts: TopicState | undefined, max: number): Q[] {
  const history = new Map<string, { grade: number; date: string }>();
  for (const check of ts?.checks ?? []) {
    for (const a of check.answers) history.set(a.qid, { grade: a.grade, date: check.date });
  }
  const band = (q: Q) => {
    const h = history.get(q.id);
    if (!h) return 1;
    return h.grade === 0 ? 0 : h.grade === 1 ? 2 : 3;
  };
  return questions
    .map((q, i) => ({ q, i, band: band(q), date: history.get(q.id)?.date ?? "" }))
    .sort((a, b) => a.band - b.band || a.date.localeCompare(b.date) || a.i - b.i)
    .slice(0, max)
    .map((x) => x.q);
}
