import type { ConfusionNote, LearnerState, Node } from "@learning-fleet/contract";
import { dueTopics, lastQuiz, localToday, troubleQuestions } from "./retention";
import { isTopicOn } from "./visibility";

/** Minutes per self-check question: answer, rate, read the key, grade. */
export const MINUTES_PER_QUESTION = 1.5;
export const REVIEW_QUESTIONS_PER_TOPIC = 4;

export interface SectionInfo {
  slug: string;
  title: string;
  minutes: number;
}

export interface TopicDocInfo {
  sections: SectionInfo[];
  questions: number;
}

export type SessionStep =
  | { kind: "review"; nodeId: string; title: string; minutes: number; questions: number }
  | { kind: "read"; nodeId: string; title: string; minutes: number; sections: SectionInfo[]; resume: boolean }
  | { kind: "quiz"; nodeId: string; title: string; minutes: number; questions: number };

export interface SessionPlan {
  minutes: number;
  planned: number;
  steps: SessionStep[];
}

/**
 * Fit a session into a time budget: due reviews first (they decay if skipped),
 * then the next unread sections of the next topic, then its self-check once
 * every section has been read. Always schedules at least one step.
 */
export function planSession(
  state: LearnerState,
  nodes: Node[],
  next: Node | null,
  minutes: number,
  info: (node: Node) => TopicDocInfo,
  today = localToday(),
): SessionPlan {
  const steps: SessionStep[] = [];
  let left = minutes;
  const fits = (m: number) => steps.length === 0 || m <= left;

  for (const d of dueTopics(state, nodes, today)) {
    const q = Math.max(1, Math.min(REVIEW_QUESTIONS_PER_TOPIC, info(d.node).questions));
    const m = Math.ceil(q * MINUTES_PER_QUESTION);
    if (!fits(m)) break;
    steps.push({ kind: "review", nodeId: d.node.id, title: d.node.title, minutes: m, questions: q });
    left -= m;
  }

  if (next?.primer_path) {
    const ts = state.topics[next.id];
    const doc = info(next);
    const done = new Set(ts?.sections_read ?? []);
    const unread = doc.sections.filter((s) => !done.has(s.slug));
    const take: SectionInfo[] = [];
    for (const s of unread) {
      if (!(steps.length === 0 && take.length === 0) && s.minutes > left) break;
      take.push(s);
      left -= s.minutes;
    }
    if (take.length > 0) {
      steps.push({
        kind: "read",
        nodeId: next.id,
        title: next.title,
        minutes: take.reduce((a, s) => a + s.minutes, 0),
        sections: take,
        resume: done.size > 0,
      });
    }
    const allRead = take.length === unread.length;
    const quizMinutes = Math.ceil(Math.max(1, doc.questions) * MINUTES_PER_QUESTION);
    if (allRead && !lastQuiz(ts) && fits(quizMinutes)) {
      steps.push({ kind: "quiz", nodeId: next.id, title: next.title, minutes: quizMinutes, questions: doc.questions });
      left -= quizMinutes;
    }
  }
  return { minutes, planned: minutes - left, steps };
}

const PLACEMENT_ORDER = ["apply", "explain", "misconception", "recall"];

/** Placement favors questions that need understanding; recall alone is easy to fake. */
export function placementQuestions<Q extends { kind: string | null }>(questions: Q[], perTopic: number): Q[] {
  const rank = (q: Q) => (q.kind ? PLACEMENT_ORDER.indexOf(q.kind) : PLACEMENT_ORDER.length);
  return questions
    .map((q, i) => ({ q, i }))
    .sort((a, b) => rank(a.q) - rank(b.q) || a.i - b.i)
    .slice(0, perTopic)
    .map((x) => x.q);
}

/** Topics on a path worth placing: written, with questions, never checked after reading. */
export function placementCandidates(state: LearnerState, path: Node[]): Node[] {
  return path.filter((n) => n.primer_path && isTopicOn(state, n) && !lastQuiz(state.topics[n.id]));
}

export function markSectionRead(state: LearnerState, nodeId: string, slug: string, read = true): void {
  const ts = state.topics[nodeId];
  if (!ts) {
    state.topics[nodeId] = {
      status: "reading",
      last_read: localToday(),
      last_practiced: null,
      checks: [],
      stability_days: null,
      due: null,
      review_step: 0,
      done: null,
      fingerprint: null,
      sections_read: read ? [slug] : [],
      bites_read: [],
      teachbacks: [],
    };
    return;
  }
  const set = new Set(ts.sections_read);
  if (read) set.add(slug);
  else set.delete(slug);
  ts.sections_read = [...set];
  if (ts.status === "unread") ts.status = "reading";
}

export function addNote(
  state: LearnerState,
  note: Pick<ConfusionNote, "path" | "note"> & Partial<Pick<ConfusionNote, "section" | "quote">>,
  today = localToday(),
): ConfusionNote {
  const n: ConfusionNote = {
    id: Math.random().toString(36).slice(2, 8),
    date: today,
    path: note.path,
    section: note.section ?? null,
    quote: note.quote ?? "",
    note: note.note,
    resolved: null,
  };
  state.notes.push(n);
  return n;
}

export function resolveNote(state: LearnerState, id: string, today = localToday()): ConfusionNote {
  const n = state.notes.find((x) => x.id === id);
  if (!n) throw new Error(`No note ${id}`);
  n.resolved = today;
  return n;
}

export interface LearnerFinding {
  path: string;
  rule: "learner.confusion" | "learner.trouble-question";
  severity: "warn";
  message: string;
}

/**
 * Learner signals that point at doc problems: open confusion notes and
 * questions missed repeatedly. Shown alongside `learn check` findings.
 */
export function learnerFindings(
  state: LearnerState,
  nodes: Node[],
  promptFor: (nodeId: string, qid: string) => string | undefined,
): LearnerFinding[] {
  const out: LearnerFinding[] = [];
  for (const n of state.notes.filter((x) => !x.resolved)) {
    const where = n.section ? ` in "${n.section}"` : "";
    const quote = n.quote ? ` ("${n.quote.slice(0, 60)}${n.quote.length > 60 ? "…" : ""}")` : "";
    out.push({ path: n.path, rule: "learner.confusion", severity: "warn", message: `Reader confused${where}${quote}: ${n.note} [note ${n.id}]` });
  }
  for (const t of troubleQuestions(state)) {
    const node = nodes.find((x) => x.id === t.nodeId);
    if (!node?.primer_path) continue;
    const prompt = promptFor(t.nodeId, t.qid) ?? t.qid;
    out.push({
      path: node.primer_path,
      rule: "learner.trouble-question",
      severity: "warn",
      message: `Missed ${t.misses} of ${t.attempts} times; clarify the question or the section that answers it: ${prompt}`,
    });
  }
  return out;
}
