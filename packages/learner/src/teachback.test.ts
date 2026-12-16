import { describe, expect, test } from "bun:test";
import { LearnerStateSchema } from "@learning-fleet/contract";
import {
  GraderError,
  gradeTeachback,
  partIdeas,
  partStatus,
  readGrade,
  recordTeachback,
  suggestPart,
  teachPlanFrom,
  teachScore,
} from "./index";

const primer = `# Tides

## I. What Pulls

### Gravity from the Moon

The Moon's gravity pulls the near side of the ocean more than the far side.

## II. Two Bulges

### Why two

Stretching makes two bulges, so most coasts get two high tides a day.

### Spring and neap

When the Sun and Moon line up, spring tides are larger.

## Check Your Understanding

1. [recall] What pulls the tides?
   <details><summary>Answer</summary>

   The Moon.
   </details>
`;

const outline = `sources:
  - title: Test source
ideas:
  - id: moon-gravity
    group: What pulls
    idea: The Moon's gravity pulls unevenly across Earth
    terms: [gravity]
  - id: two-bulges
    group: Bulges
    idea: Uneven pull makes two bulges
    terms: [bulge]
  - id: spring-neap
    group: Bulges
    idea: Sun and Moon together give spring tides
    terms: [spring]
  - id: amphidromic
    group: Bulges
    idea: Amphidromic points
    terms: [amphidromic]
    level: advanced
`;

const node = { id: "science.tides", title: "Tides", primer_path: "library/science/tides.md" };
const freshState = () => LearnerStateSchema.parse({ id: "t", updated_at: "x", topics: {} });

describe("teach plan", () => {
  test("parts are outline groups, with ideas above the topic level left out", () => {
    const plan = teachPlanFrom(node, primer, outline, "intro");
    expect(plan.source).toBe("outline");
    expect(plan.parts.map((p) => p.id)).toEqual(["what-pulls", "bulges"]);
    expect(plan.parts[1].ideas.map((i) => i.id)).toEqual(["two-bulges", "spring-neap"]);
    expect(plan.parts[0].ideas[0].bite?.title).toBe("Gravity from the Moon");
  });

  test("an advanced topic keeps the advanced idea", () => {
    expect(teachPlanFrom(node, primer, outline, "advanced").parts[1].ideas).toHaveLength(3);
  });

  test("with no outline, each body section is a part", () => {
    const plan = teachPlanFrom(node, primer, null);
    expect(plan.source).toBe("sections");
    expect(plan.parts.map((p) => p.title)).toEqual(["I. What Pulls", "II. Two Bulges"]);
    expect(partIdeas(plan, null)).toHaveLength(2);
  });

  test("an unknown part is an error", () => {
    expect(() => partIdeas(teachPlanFrom(node, primer, outline), "nope")).toThrow(/Unknown part/);
  });
});

describe("recording", () => {
  const plan = teachPlanFrom(node, primer, outline);

  test("score counts unrated ideas as missed", () => {
    expect(teachScore(partIdeas(plan, null), { "moon-gravity": 2, "two-bulges": 1 })).toBe(0.5);
  });

  test("saves on the topic, drops ratings outside the part, lists misses", () => {
    const state = freshState();
    const r = recordTeachback(state, plan, { part: "bulges", text: "  two bulges  ", ratings: { "two-bulges": 2, "spring-neap": 1, "moon-gravity": 2 } }, "2026-12-14");
    expect(r.attempt).toMatchObject({ date: "2026-12-14", part: "bulges", text: "two bulges", score: 0.75, graded_by: "self" });
    expect(r.attempt.ratings).toEqual({ "two-bulges": 2, "spring-neap": 1 });
    expect(r.missed.map((m) => m.id)).toEqual(["spring-neap"]);
    expect(state.topics["science.tides"].teachbacks).toHaveLength(1);
    expect(state.topics["science.tides"].status).toBe("unread");
    expect(state.topics["science.tides"].due).toBeNull();
  });

  test("rejects a rating outside 0-2", () => {
    expect(() => recordTeachback(freshState(), plan, { part: null, text: "x", ratings: { "two-bulges": 3 } })).toThrow();
  });

  test("old state files without teachbacks still load", () => {
    const s = LearnerStateSchema.parse({ id: "t", updated_at: "x", topics: { a: { status: "read" } } });
    expect(s.topics.a.teachbacks).toEqual([]);
  });
});

describe("part status and suggestion", () => {
  const plan = teachPlanFrom(node, primer, outline);

  test("never-tried part first, then weakest", () => {
    const state = freshState();
    expect(suggestPart(partStatus(plan, []))).toBe("what-pulls");
    recordTeachback(state, plan, { part: "what-pulls", text: "x", ratings: { "moon-gravity": 2 } }, "2026-12-01");
    const ts = state.topics[plan.nodeId].teachbacks;
    expect(suggestPart(partStatus(plan, ts))).toBe("bulges");
    recordTeachback(state, plan, { part: "bulges", text: "x", ratings: { "two-bulges": 2, "spring-neap": 2 } }, "2026-12-02");
    recordTeachback(state, plan, { part: "what-pulls", text: "x", ratings: { "moon-gravity": 1 } }, "2026-12-03");
    const st = partStatus(plan, state.topics[plan.nodeId].teachbacks);
    expect(st.map((s) => s.score)).toEqual([0.5, 1]);
    expect(suggestPart(st)).toBe("what-pulls");
  });
});

describe("model grading", () => {
  const plan = teachPlanFrom(node, primer, outline);
  const ideas = partIdeas(plan, null);

  test("readGrade keeps only known ids and fills missing ones with 0", () => {
    const g = readGrade(
      { ideas: [{ id: "moon-gravity", rating: 2, note: "Good." }, { id: "made-up", rating: 2, note: "x" }], errors: ["Tides are not caused by wind."], feedback: "Nice." },
      ideas,
      "m",
    );
    expect(g.ratings).toEqual({ "moon-gravity": 2, "two-bulges": 0, "spring-neap": 0 });
    expect(g.notes["two-bulges"]).toBe("Not covered.");
    expect(g.errors).toHaveLength(1);
  });

  test("readGrade rejects a bad shape", () => {
    expect(() => readGrade({ ideas: [{ id: "a", rating: 5, note: "" }], errors: [], feedback: "" }, ideas, "m")).toThrow();
  });

  const fake = (resp: Record<string, unknown>) =>
    ({ beta: { messages: { parse: async (params: Record<string, unknown>) => ({ model: params.model, ...resp }) } } }) as never;

  test("gradeTeachback reads parsed output", async () => {
    const g = await gradeTeachback(
      { topic: "Tides", part: null, ideas, text: "The Moon pulls." },
      fake({ stop_reason: "end_turn", parsed_output: { ideas: [{ id: "moon-gravity", rating: 1, note: "Partly." }], errors: [], feedback: "Add the bulges." } }),
    );
    expect(g.ratings["moon-gravity"]).toBe(1);
    expect(g.model).toBe("claude-opus-5-5");
  });

  test("gradeTeachback turns a refusal or empty text into a GraderError", async () => {
    await expect(gradeTeachback({ topic: "T", part: null, ideas, text: "x" }, fake({ stop_reason: "refusal", parsed_output: null }))).rejects.toBeInstanceOf(GraderError);
    await expect(gradeTeachback({ topic: "T", part: null, ideas, text: "  " }, fake({}))).rejects.toBeInstanceOf(GraderError);
  });
});
