import { readFileSync, readSync } from "node:fs";
import { join } from "node:path";
import type { CheckAnswer, LearnerState, Node, TopicCheck } from "@learning-fleet/contract";
import { parseSelfCheck, type SelfCheckQuestion } from "@learning-fleet/doc-check";
import {
  CALIBRATION_TOLERANCE,
  calibration,
  confidentMisses,
  daysBetween,
  localToday,
  mastery,
  PARTIAL,
  PASS,
  primerInfo,
  recordCheck,
} from "@learning-fleet/learner";
import { repoRoot } from "@learning-fleet/substrate";

export class QuizAborted extends Error {}

export function readLine(message: string): string | null {
  process.stdout.write(message);
  const buf = Buffer.alloc(1);
  const out: number[] = [];
  for (;;) {
    let n: number;
    try {
      n = readSync(0, buf, 0, 1, null);
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code === "EAGAIN") continue;
      throw e;
    }
    if (n === 0) return out.length ? Buffer.from(out).toString("utf8") : null;
    if (buf[0] === 10) break;
    out.push(buf[0]);
  }
  return Buffer.from(out).toString("utf8").replace(/\r$/, "");
}

export function ask(message: string, valid?: (s: string) => boolean): string {
  for (;;) {
    const raw = readLine(message);
    if (raw === null) throw new QuizAborted("Input ended; nothing was saved.");
    const v = raw.trim();
    if (!valid || valid(v)) return v;
  }
}

const oneOf = (...xs: string[]) => (s: string) => xs.includes(s);

/** Free-recall stand-in for primers without a self-check section. */
function freeRecall(node: Node): SelfCheckQuestion {
  return {
    id: "free-recall",
    n: 1,
    kind: "recall",
    prompt: `Without looking, write or say everything you remember about ${node.title}: the main ideas, why they hold, and how they connect.`,
    answer: "Now skim the primer's headings and opening summary. Grade 2 if you recalled the main ideas and why, 1 if some, 0 if little.",
    line: 0,
  };
}

export function questionsFor(node: Node): { questions: SelfCheckQuestion[]; fallback: boolean } {
  if (!node.primer_path) return { questions: [], fallback: false };
  const text = readFileSync(join(repoRoot(), node.primer_path), "utf8");
  const questions = parseSelfCheck(text).filter((q) => q.answer !== null);
  return questions.length > 0 ? { questions, fallback: false } : { questions: [freeRecall(node)], fallback: true };
}

export interface SessionItem {
  node: Node;
  question: SelfCheckQuestion;
}

/** Runs the questions in order; returns answers grouped by node id. Throws QuizAborted on EOF. */
export function runSession(items: SessionItem[], opts: { pretest?: boolean } = {}): Map<string, CheckAnswer[]> {
  const byNode = new Map<string, CheckAnswer[]>();
  items.forEach(({ node, question }, i) => {
    const kind = question.kind ? ` · ${question.kind}` : "";
    console.log(`\n── ${i + 1}/${items.length} · ${node.title}${kind} ──`);
    console.log(question.prompt);
    const response = ask(
      opts.pretest
        ? "\n  Your best guess (guessing wrong still helps; Enter when ready): "
        : "\n  Your answer (type it or think it through; Enter when ready): ",
    );
    const confidence = Number(ask("  How sure are you? 1 guessing · 2 unsure · 3 sure: ", oneOf("1", "2", "3")));
    console.log("\n  Answer:");
    for (const line of (question.answer ?? "").split("\n")) console.log(`    ${line}`);
    const grade = Number(ask("\n  Grade yourself: 0 missed · 1 partly · 2 got it: ", oneOf("0", "1", "2")));
    const answer: CheckAnswer = { qid: question.id, grade, confidence };
    if (response) answer.response = response;
    byNode.set(node.id, [...(byNode.get(node.id) ?? []), answer]);
  });
  return byNode;
}

const pct = (x: number) => `${Math.round(x * 100)}%`;

function calibrationNote(check: TopicCheck): string {
  const gap = calibration(check);
  if (gap > CALIBRATION_TOLERANCE) return `you felt surer than you scored (${pct(check.confidence)} confident); trust this topic less than it feels`;
  if (gap < -CALIBRATION_TOLERANCE) return `you knew more than you expected (${pct(check.confidence)} confident)`;
  return "your confidence matched your score";
}

const where = (q: SelfCheckQuestion | undefined) => (q?.section ? `  → reread "${q.section.title}"` : "");

/** Saves each topic's answers as a check and prints what to do next. */
export function recordSession(
  state: LearnerState,
  nodes: Node[],
  answers: Map<string, CheckAnswer[]>,
  kind: TopicCheck["kind"],
  questions: Map<string, SelfCheckQuestion>,
): void {
  const today = localToday();
  for (const [nodeId, list] of answers) {
    const node = nodes.find((n) => n.id === nodeId)!;
    const fp = primerInfo(node)?.fingerprint;
    const { check, topic } = recordCheck(state, nodeId, kind, list, today, { fingerprint: fp });
    const label = kind === "pretest" ? "pretest" : kind === "placement" ? "placement" : "self-check";
    console.log(`\n${node.title} — ${label}`);
    console.log(`  Score ${pct(check.score)} on ${list.length} question(s); ${calibrationNote(check)}.`);
    const sure = new Set(confidentMisses(check).map((a) => a.qid));
    const missed = list.filter((a) => a.grade < 2);
    if (missed.length > 0 && kind !== "pretest") {
      console.log(sure.size > 0 ? "  Missed (* = you were sure; fix these first, they stick best):" : "  Missed:");
      for (const a of missed) {
        const q = questions.get(a.qid);
        console.log(`    ${sure.has(a.qid) ? "*" : "-"} ${q?.prompt ?? a.qid}${where(q)}`);
      }
    }
    if (kind === "pretest") {
      console.log("  Now read the primer; the questions you missed are what to look for:");
      for (const a of list.filter((x) => x.grade < 2)) console.log(`    - ${questions.get(a.qid)?.prompt ?? a.qid}${where(questions.get(a.qid))}`);
      continue;
    }
    if (kind === "placement") {
      console.log(
        check.score >= PASS
          ? `  Tested out: marked read, first review ${topic.due}.`
          : check.score >= PARTIAL
            ? "  Partly known: skim the primer, focusing on the sections above, then quiz."
            : "  Read this one in full.",
      );
      continue;
    }
    const m = mastery(topic);
    if (topic.done) {
      console.log("  Done: you passed every review of your plan. This topic will not come back for review.");
      continue;
    }
    const inDays = topic.due ? daysBetween(today, topic.due) : null;
    const advice =
      m === "gap"
        ? "Reread the sections behind the missed questions, then review again."
        : m === "shaky"
          ? "Partly there. Skim what you missed; the next review comes soon."
          : "Recalled. The gap before the next review grows.";
    console.log(`  Mastery: ${m}. Next review ${topic.due} (in ${inDays} day${inDays === 1 ? "" : "s"}). ${advice}`);
  }
}

/** Round-robin across topics so consecutive questions come from different topics. */
export function interleave(groups: SessionItem[][]): SessionItem[] {
  const out: SessionItem[] = [];
  const longest = Math.max(0, ...groups.map((g) => g.length));
  for (let i = 0; i < longest; i++) for (const g of groups) if (g[i]) out.push(g[i]);
  return out;
}
