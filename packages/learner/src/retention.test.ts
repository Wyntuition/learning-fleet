import { describe, expect, test } from "bun:test";
import type { CheckAnswer, LearnerState, Node } from "@learning-fleet/contract";
import {
  addDays,
  addNote,
  changedSections,
  confidentMisses,
  dueTopics,
  isOverconfident,
  learnerFindings,
  markSectionRead,
  markTopic,
  mastery,
  nextStability,
  placementQuestions,
  planSession,
  recordCheck,
  resolveNote,
  scoreAnswers,
  selectQuestions,
  troubleQuestions,
} from "./index";

const node = (id: string): Node => ({
  id,
  title: id,
  tier: 1,
  level: "intro",
  prerequisites: [],
  related: [],
  primer_path: `library/${id}.md`,
  discipline: "science",
});
const NODES = [node("a"), node("b")];
const fresh = (): LearnerState => ({ id: "t", updated_at: "", current_goal_id: null, topics: {}, notes: [], hidden_disciplines: [], hidden_topics: [] });
const answers = (grades: number[], confidence = 2): CheckAnswer[] =>
  grades.map((grade, i) => ({ qid: `q${i}`, grade, confidence }));

describe("scoring", () => {
  test("score and confidence are 0-1 and comparable", () => {
    expect(scoreAnswers(answers([2, 2, 1, 0], 3))).toEqual({ score: 0.63, confidence: 1 });
    expect(scoreAnswers([])).toEqual({ score: 0, confidence: 0 });
  });

  test("sure-but-wrong answers and overconfidence are flagged", () => {
    const state = fresh();
    const { check } = recordCheck(state, "a", "quiz", answers([0, 2, 0], 3), "2026-11-01");
    expect(confidentMisses(check)).toHaveLength(2);
    expect(isOverconfident(check)).toBe(true);
  });
});

describe("scheduling", () => {
  test("intervals expand on success, hold on partial, reset on a miss", () => {
    expect(nextStability(null, 0, 1)).toBe(2.5);
    expect(nextStability(2.5, 3, 1)).toBe(7.5);
    expect(nextStability(7.5, 7, 0.7)).toBe(9);
    expect(nextStability(30, 30, 0.3)).toBe(1);
  });

  test("late success grows from the elapsed gap, not the old stability", () => {
    expect(nextStability(3, 20, 0.9)).toBe(50);
  });

  test("a quiz series walks the topic from new to durable", () => {
    const state = fresh();
    let day = "2026-01-01";
    markTopic(state, "a", "read", NODES);
    expect(mastery(state.topics.a)).toBe("unchecked");
    expect(state.topics.a.due).not.toBeNull();

    for (let i = 0; i < 4; i++) {
      recordCheck(state, "a", "quiz", answers([2, 2, 2]), day);
      day = state.topics.a.due!;
    }
    expect(state.topics.a.stability_days).toBeGreaterThanOrEqual(30);
    expect(mastery(state.topics.a)).toBe("durable");

    recordCheck(state, "a", "quiz", answers([0, 0, 1]), day);
    expect(mastery(state.topics.a)).toBe("gap");
    expect(state.topics.a.stability_days).toBe(1);
  });

  test("pretests are recorded but do not schedule or count as reading", () => {
    const state = fresh();
    recordCheck(state, "a", "pretest", answers([0, 1]), "2026-01-01");
    expect(state.topics.a.due).toBeNull();
    expect(state.topics.a.status).toBe("unread");
    expect(mastery(state.topics.a)).toBe("unread");
  });

  test("a quiz marks an unread topic read", () => {
    const state = fresh();
    recordCheck(state, "a", "quiz", answers([2, 2]), "2026-01-01");
    expect(state.topics.a.status).toBe("read");
    expect(state.topics.a.due).toBe("2026-01-04");
  });

  test("due topics come back most-overdue first", () => {
    const state = fresh();
    recordCheck(state, "a", "quiz", answers([0]), "2026-01-01");
    recordCheck(state, "b", "quiz", answers([0]), "2026-01-03");
    expect(dueTopics(state, NODES, "2026-01-02").map((d) => d.node.id)).toEqual(["a"]);
    expect(dueTopics(state, NODES, "2026-01-10").map((d) => [d.node.id, d.overdueDays])).toEqual([
      ["a", 8],
      ["b", 6],
    ]);
  });
});

describe("selectQuestions", () => {
  test("missed first, then never asked, then partial, then known", () => {
    const state = fresh();
    const qs = ["q0", "q1", "q2", "q3"].map((id) => ({ id }));
    recordCheck(state, "a", "quiz", [
      { qid: "q0", grade: 2, confidence: 2 },
      { qid: "q1", grade: 1, confidence: 2 },
      { qid: "q2", grade: 0, confidence: 2 },
    ], "2026-01-01");
    expect(selectQuestions(qs, state.topics.a, 4).map((q) => q.id)).toEqual(["q2", "q3", "q1", "q0"]);
    expect(selectQuestions(qs, state.topics.a, 2).map((q) => q.id)).toEqual(["q2", "q3"]);
  });
});

describe("placement", () => {
  test("passing tests you out; failing leaves the topic unread, not a gap", () => {
    const state = fresh();
    recordCheck(state, "a", "placement", answers([2, 2]), "2026-01-01");
    expect(state.topics.a.status).toBe("read");
    expect(state.topics.a.due).toBe("2026-01-04");
    recordCheck(state, "b", "placement", answers([0, 1]), "2026-01-01");
    expect(state.topics.b.status).toBe("unread");
    expect(state.topics.b.due).toBeNull();
    expect(mastery(state.topics.b)).toBe("unread");
  });

  test("prefers apply and explain questions", () => {
    const qs = [{ kind: "recall" }, { kind: "explain" }, { kind: "misconception" }, { kind: "apply" }];
    expect(placementQuestions(qs, 2).map((q) => q.kind)).toEqual(["apply", "explain"]);
  });
});

describe("doc feedback", () => {
  test("fingerprint is kept on good recall and diffs against edits", () => {
    const state = fresh();
    recordCheck(state, "a", "quiz", answers([2, 2]), "2026-01-01", { fingerprint: { x: "1", y: "2" } });
    expect(changedSections(state.topics.a, { x: "1", y: "3", z: "4" })).toEqual(["y", "z"]);
    recordCheck(state, "b", "quiz", answers([0, 2]), "2026-01-01", { fingerprint: { x: "1" } });
    expect(state.topics.b.fingerprint).toBeNull();
  });

  test("questions missed repeatedly after reading become findings", () => {
    const state = fresh();
    recordCheck(state, "a", "pretest", answers([0]), "2026-01-01");
    for (const day of ["2026-01-02", "2026-01-03", "2026-01-05"]) recordCheck(state, "a", "quiz", answers([0, 2]), day);
    expect(troubleQuestions(state)).toEqual([{ nodeId: "a", qid: "q0", misses: 3, attempts: 3 }]);
    addNote(state, { path: "library/a.md", note: "why?", section: "II. Bits" });
    const findings = learnerFindings(state, NODES, () => "What is q0?");
    expect(findings.map((f) => f.rule)).toEqual(["learner.confusion", "learner.trouble-question"]);
    resolveNote(state, state.notes[0].id);
    expect(learnerFindings(state, NODES, () => undefined)).toHaveLength(1);
  });
});

describe("planSession", () => {
  const info = () => ({
    questions: 8,
    sections: [
      { slug: "s1", title: "I", minutes: 6 },
      { slug: "s2", title: "II", minutes: 6 },
      { slug: "s3", title: "III", minutes: 6 },
    ],
  });

  test("due reviews first, then the next unread sections", () => {
    const state = fresh();
    recordCheck(state, "a", "quiz", answers([0]), "2026-01-01");
    markSectionRead(state, "b", "s1");
    const plan = planSession(state, NODES, NODES[1], 15, info, "2026-01-05");
    expect(plan.steps.map((s) => s.kind)).toEqual(["review", "read"]);
    const read = plan.steps[1] as Extract<(typeof plan.steps)[number], { kind: "read" }>;
    expect(read.resume).toBe(true);
    expect(read.sections.map((s) => s.slug)).toEqual(["s2"]);
  });

  test("ends with the self-check once every section fits", () => {
    const plan = planSession(fresh(), NODES, NODES[1], 40, info, "2026-01-05");
    expect(plan.steps.map((s) => s.kind)).toEqual(["read", "quiz"]);
    expect(plan.planned).toBe(30);
  });
});

describe("fixed review plan (5 days, 2 weeks, done)", () => {
  const fixed = (gaps = [5, 14]): LearnerState => ({ ...fresh(), review_plan: { mode: "fixed", gaps_days: gaps } });
  const pass = answers([2, 2, 2]);

  test("marking a topic read schedules the first review in 5 days", () => {
    const state = fixed();
    markTopic(state, "a", "read", NODES);
    expect(state.topics.a.due).toBe(addDays(state.topics.a.last_read!, 5));
  });

  test("learn → review in 5 days → 2 weeks later → done, nothing more due", () => {
    const state = fixed();
    recordCheck(state, "a", "quiz", pass, "2026-01-01"); // the check right after reading
    expect(state.topics.a).toMatchObject({ review_step: 0, due: "2026-01-06" });

    recordCheck(state, "a", "quiz", pass, "2026-01-06");
    expect(state.topics.a).toMatchObject({ review_step: 1, due: "2026-01-20", done: null });
    expect(mastery(state.topics.a)).toBe("solid");

    recordCheck(state, "a", "quiz", pass, "2026-01-20");
    expect(state.topics.a).toMatchObject({ review_step: 2, due: null, done: "2026-01-20" });
    expect(mastery(state.topics.a)).toBe("durable");
    expect(dueTopics(state, NODES, "2027-01-01")).toEqual([]);

    // Marking it read again does not restart a done topic.
    markTopic(state, "a", "read", NODES);
    expect(state.topics.a.due).toBeNull();
  });

  test("an early pass does not count as a plan review; an early miss restarts the plan", () => {
    const state = fixed();
    recordCheck(state, "a", "quiz", pass, "2026-01-01");
    recordCheck(state, "a", "quiz", pass, "2026-01-03");
    expect(state.topics.a).toMatchObject({ review_step: 0, due: "2026-01-06" });
    recordCheck(state, "a", "quiz", pass, "2026-01-06");
    expect(state.topics.a).toMatchObject({ review_step: 1, due: "2026-01-20" });
    recordCheck(state, "a", "quiz", answers([0, 0]), "2026-01-10");
    expect(state.topics.a).toMatchObject({ review_step: 0, due: "2026-01-15" });
  });

  test("a miss starts the plan again; a partial repeats the same review after the first gap", () => {
    const state = fixed();
    recordCheck(state, "a", "quiz", pass, "2026-01-01");
    recordCheck(state, "a", "quiz", pass, "2026-01-06");
    expect(state.topics.a).toMatchObject({ review_step: 1, due: "2026-01-20" });
    recordCheck(state, "a", "quiz", answers([2, 1, 1]), "2026-01-20");
    expect(state.topics.a).toMatchObject({ review_step: 1, due: "2026-01-25" });
    recordCheck(state, "a", "quiz", answers([0, 0, 1]), "2026-01-25");
    expect(state.topics.a).toMatchObject({ review_step: 0, due: "2026-01-30" });
    expect(mastery(state.topics.a)).toBe("gap");
  });

  test("own gaps: 3 reviews before done", () => {
    const state = fixed([2, 7, 30]);
    recordCheck(state, "a", "quiz", pass, "2026-01-01");
    let day = state.topics.a.due!;
    expect(day).toBe("2026-01-03");
    for (const expected of ["2026-01-10", "2026-02-09", null]) {
      recordCheck(state, "a", "quiz", pass, day);
      expect(state.topics.a.due).toBe(expected);
      day = expected ?? day;
    }
    expect(state.topics.a.done).toBe("2026-02-09");
  });

  test("passing placement counts as the first review", () => {
    const state = fixed();
    recordCheck(state, "a", "placement", answers([2, 2]), "2026-01-01");
    expect(state.topics.a).toMatchObject({ status: "read", review_step: 1, due: "2026-01-15" });
  });

  test("a done topic that is checked again and missed goes back into the plan", () => {
    const state = fixed([5]);
    recordCheck(state, "a", "quiz", pass, "2026-01-01");
    recordCheck(state, "a", "quiz", pass, "2026-01-06");
    expect(state.topics.a.done).toBe("2026-01-06");
    recordCheck(state, "a", "quiz", answers([0, 0]), "2026-03-01");
    expect(state.topics.a).toMatchObject({ done: null, review_step: 0, due: "2026-03-06" });
  });
});
