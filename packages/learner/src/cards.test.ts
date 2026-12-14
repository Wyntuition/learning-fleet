import { describe, expect, test } from "bun:test";
import type { LearnerCards, LearnerState } from "@learning-fleet/contract";
import { docBites, primerCards } from "@learning-fleet/doc-check";
import {
  addBiteCards,
  addOwnCard,
  changeReviewPlan,
  deckKey,
  dueCards,
  gradeCard,
  markBiteRead,
  NEW_CARDS_PER_DAY,
  recallInReader,
  refreshDeck,
  type PrimerDeck,
} from "./index";

const words = (n: number) => Array.from({ length: n }, () => "word").join(" ");
const primer = (isotopeText: string) =>
  `# T\n\n## I. Atoms\n\n${words(60)}\n\n### Isotopes\n\n**Isotopes** ${isotopeText} ${words(50)}\n\n## Glossary\n\n| Term | Definition |\n|---|---|\n| **Isotope** | Same protons, different neutrons. |\n| **Atom** | Smallest unit of an element. |\n`;
const deckOf = (text: string): PrimerDeck => {
  const bites = docBites(text);
  return { bites, cards: primerCards(text, null, bites) };
};
const empty = (): LearnerCards => ({ deck: {}, own: [] });
const state = (): LearnerState => ({ id: "t", updated_at: "", current_goal_id: null, topics: {}, notes: [], hidden_disciplines: [], hidden_topics: [] });

describe("deck grows with reading", () => {
  test("cards join only when their bite is read; first review tomorrow", () => {
    const d = deckOf(primer("differ in neutrons."));
    const c = empty();
    expect(addBiteCards(c, "n", d, ["i-atoms/1"], "2026-12-01")).toBe(0);
    expect(addBiteCards(c, "n", d, ["i-atoms/2"], "2026-12-01")).toBe(1);
    expect(c.deck[deckKey("n", "g:isotope")]).toMatchObject({ due: "2026-12-02", stability_days: 1, reps: 0 });
    expect(addBiteCards(c, "n", d, ["i-atoms/2"], "2026-12-01")).toBe(0);
  });

  test("reading every bite of a section marks the section read", () => {
    const d = deckOf(primer("x."));
    const s = state();
    expect(markBiteRead(s, "n", d.bites, "i-atoms/1")).toBeNull();
    expect(s.topics.n.status).toBe("reading");
    expect(markBiteRead(s, "n", d.bites, "i-atoms/2")).toBe("i-atoms");
    expect(s.topics.n.sections_read).toEqual(["i-atoms"]);
  });

  test("recall in the reader does not move the schedule", () => {
    const c = empty();
    addBiteCards(c, "n", deckOf(primer("x.")), ["i-atoms/2"], "2026-12-01");
    const cs = c.deck[deckKey("n", "g:isotope")];
    recallInReader(cs, "again", "2026-12-01");
    expect(cs).toMatchObject({ due: "2026-12-02", lapses: 0, reps: 0 });
  });
});

describe("grading", () => {
  const card = (stability: number, last: string) => {
    const c = empty();
    addBiteCards(c, "n", deckOf(primer("x.")), ["i-atoms/2"], last);
    const cs = c.deck[deckKey("n", "g:isotope")];
    cs.stability_days = stability;
    cs.last = last;
    cs.reps = 1;
    return cs;
  };

  test("Good after 3 days on stability 3 gives about 7 days", () => {
    const cs = gradeCard(card(3, "2026-12-01"), "good", "2026-12-04");
    expect(cs.stability_days).toBe(7.5);
    expect(cs.due).toBe("2026-12-12");
  });

  test("Easy grows more than Good", () => {
    expect(gradeCard(card(3, "2026-12-01"), "easy", "2026-12-04").stability_days).toBeGreaterThan(7.5);
  });

  test("Again: due tomorrow, one more lapse", () => {
    const cs = gradeCard(card(10, "2026-12-01"), "again", "2026-12-11");
    expect(cs).toMatchObject({ stability_days: 1, due: "2026-12-12", lapses: 1 });
  });

  test("first review after reading: 1 day → about 3 days", () => {
    const c = empty();
    addBiteCards(c, "n", deckOf(primer("x.")), ["i-atoms/2"], "2026-12-01");
    const cs = gradeCard(c.deck[deckKey("n", "g:isotope")], "good", "2026-12-02");
    expect(cs.due).toBe("2026-12-05");
    expect(cs.first_review).toBe("2026-12-02");
  });
});

describe("fixed review plan for cards", () => {
  const plan = { mode: "fixed" as const, gaps_days: [5, 14] };

  test("new card due in 5 days; Good → 2 weeks; Good → done and never due again", () => {
    const c = empty();
    addBiteCards(c, "n", deckOf(primer("x.")), ["i-atoms/2"], "2026-12-01", plan);
    const key = deckKey("n", "g:isotope");
    expect(c.deck[key].due).toBe("2026-12-06");
    gradeCard(c.deck[key], "good", "2026-12-06", plan);
    expect(c.deck[key]).toMatchObject({ due: "2026-12-20", review_step: 1, done: null });
    gradeCard(c.deck[key], "easy", "2026-12-20", plan);
    expect(c.deck[key]).toMatchObject({ review_step: 2, done: "2026-12-20" });
    expect(dueCards(c, "2027-06-01").keys).toEqual([]);
  });

  test("Again starts the plan again: next review after the first gap", () => {
    const c = empty();
    addBiteCards(c, "n", deckOf(primer("x.")), ["i-atoms/2"], "2026-12-01", plan);
    const cs = c.deck[deckKey("n", "g:isotope")];
    gradeCard(cs, "good", "2026-12-06", plan);
    gradeCard(cs, "again", "2026-12-20", plan);
    expect(cs).toMatchObject({ review_step: 0, due: "2026-12-25", lapses: 1 });
  });

  test("an edited bite brings a done card back once", () => {
    const c = empty();
    addBiteCards(c, "n", deckOf(primer("old text.")), ["i-atoms/2"], "2026-12-01", plan);
    const cs = c.deck[deckKey("n", "g:isotope")];
    gradeCard(cs, "good", "2026-12-06", plan);
    gradeCard(cs, "good", "2026-12-20", plan);
    const d = deckOf(primer("new text."));
    expect(refreshDeck(c, () => ({ deck: d, own: [] }), "2027-01-10")).toBe(true);
    expect(cs.done).toBeNull();
    expect(dueCards(c, "2027-01-11").keys).toEqual([deckKey("n", "g:isotope")]);
    gradeCard(cs, "good", "2027-01-11", plan);
    expect(cs.done).toBe("2027-01-11");
  });
});

describe("due list", () => {
  test("at most NEW_CARDS_PER_DAY new cards a day, reviews first", () => {
    const c = empty();
    for (let i = 0; i < 50; i++) {
      c.deck[`n:x${i}`] = { added: "2026-12-01", due: "2026-12-02", stability_days: 1, reps: 0, lapses: 0, last: null, first_review: null, bite_hash: "", updated: false, suspended: false, review_step: 0, done: null, log: [] };
    }
    c.deck["n:old"] = { ...c.deck["n:x0"], reps: 3, due: "2026-11-30" };
    const due = dueCards(c, "2026-12-02", 100);
    expect(due.keys[0]).toBe("n:old");
    expect(due.keys).toHaveLength(NEW_CARDS_PER_DAY + 1);
    for (const k of due.keys.slice(1, 6)) gradeCard(c.deck[k], "good", "2026-12-02");
    expect(dueCards(c, "2026-12-02", 100).newLeft).toBe(NEW_CARDS_PER_DAY - 5);
    expect(dueCards(c, "2026-12-02").keys.length).toBeLessThanOrEqual(30);
  });

  test("suspended cards are not shown", () => {
    const c = empty();
    addBiteCards(c, "n", deckOf(primer("x.")), ["i-atoms/2"], "2026-12-01");
    c.deck[deckKey("n", "g:isotope")].suspended = true;
    expect(dueCards(c, "2026-12-05").keys).toEqual([]);
  });
});

describe("edited bites", () => {
  test("a changed bite marks its cards updated and due by tomorrow", () => {
    const c = empty();
    addBiteCards(c, "n", deckOf(primer("old text.")), ["i-atoms/2"], "2026-12-01");
    const cs = c.deck[deckKey("n", "g:isotope")];
    cs.due = "2026-12-30";
    const edited = deckOf(primer("new text."));
    expect(refreshDeck(c, () => ({ deck: edited, own: [] }), "2026-12-10")).toBe(true);
    expect(cs).toMatchObject({ updated: true, due: "2026-12-11" });
    gradeCard(cs, "good", "2026-12-11");
    expect(cs.updated).toBe(false);
  });

  test("a library card removed from the primer leaves the deck; own cards stay", () => {
    const c = empty();
    const d = deckOf(primer("x."));
    addBiteCards(c, "n", d, ["i-atoms/2"], "2026-12-01");
    c.deck["n:g:gone"] = { ...c.deck[deckKey("n", "g:isotope")] };
    const own = addOwnCard(c, { node: "n", bite: "i-atoms/2", front: "F", back: "B" }, d.bites[1].hash, "2026-12-01");
    refreshDeck(c, () => ({ deck: d, own: [{ id: own.id, bite: own.bite, front: "F", back: "B", source: "mine" }] }), "2026-12-02");
    expect(Object.keys(c.deck).sort()).toEqual([deckKey("n", "g:isotope"), deckKey("n", own.id)].sort());
  });

  test("an own card needs both sides", () => {
    expect(() => addOwnCard(empty(), { node: "n", bite: "i-atoms/2", front: " ", back: "B" }, "h")).toThrow();
  });
});

describe("changing the review plan", () => {
  const fixed = { mode: "fixed" as const, gaps_days: [5, 14] };
  const growing = { mode: "growing" as const, gaps_days: [5, 14] };

  test("leaving the fixed plan brings done items back on growing gaps", () => {
    const st: LearnerState = { ...state(), review_plan: fixed };
    const c = empty();
    addBiteCards(c, "n", deckOf(primer("x.")), ["i-atoms/2"], "2026-12-01", fixed);
    const cs = c.deck[deckKey("n", "g:isotope")];
    gradeCard(cs, "good", "2026-12-06", fixed);
    gradeCard(cs, "good", "2026-12-20", fixed);
    expect(cs.done).toBe("2026-12-20");
    expect(changeReviewPlan(st, c, growing)).toBe(1);
    // 14-day last gap × 2.5 = 35 days after it was done.
    expect(cs).toMatchObject({ done: null, review_step: 0, stability_days: 35, due: "2027-01-24" });
    expect(st.review_plan).toEqual(growing);
  });

  test("same mode with new gaps keeps progress", () => {
    const st: LearnerState = { ...state(), review_plan: fixed };
    const c = empty();
    addBiteCards(c, "n", deckOf(primer("x.")), ["i-atoms/2"], "2026-12-01", fixed);
    const cs = c.deck[deckKey("n", "g:isotope")];
    gradeCard(cs, "good", "2026-12-06", fixed);
    expect(changeReviewPlan(st, c, { mode: "fixed", gaps_days: [5, 14, 30] })).toBe(0);
    expect(cs.review_step).toBe(1);
  });

  test("shorter gap list: an item past the new last step is done at its next pass", () => {
    const c = empty();
    addBiteCards(c, "n", deckOf(primer("x.")), ["i-atoms/2"], "2026-12-01", fixed);
    const cs = c.deck[deckKey("n", "g:isotope")];
    gradeCard(cs, "good", "2026-12-06", fixed);
    gradeCard(cs, "good", "2026-12-20", { mode: "fixed", gaps_days: [5] });
    expect(cs.done).toBe("2026-12-20");
  });

  test("with only, just the cards of those topics are due (the goal's cards)", () => {
    const card = { due: "2026-12-01", reps: 1, added: "2026-12-01", suspended: false } as never;
    const cards = { deck: { "sci.a:c1": card, "hist.b:c1": card, "hist.c:c2": card }, own: [] };
    expect(dueCards(cards, "2026-12-13", 30, new Set(), new Set(["hist.b", "hist.c"])).keys).toEqual(["hist.b:c1", "hist.c:c2"]);
    expect(dueCards(cards, "2026-12-13", 30, new Set(["hist.c"]), new Set(["hist.b", "hist.c"])).total).toBe(1);
    expect(dueCards(cards, "2026-12-13", 30).total).toBe(3);
  });

  test("with only, new cards come from the same capped list, so the parts add up to the total", () => {
    const deck: Record<string, never> = {};
    for (let i = 0; i < NEW_CARDS_PER_DAY + 5; i++) deck[`${i < 10 ? "a.x" : "b.y"}:c${i}`] = { due: "2026-12-01", reps: 0, added: `2026-11-${String(10 + i).padStart(2, "0")}`, suspended: false } as never;
    const cards = { deck, own: [] };
    const all = dueCards(cards, "2026-12-13", 100).total;
    const a = dueCards(cards, "2026-12-13", 100, new Set(), new Set(["a.x"])).total;
    const b = dueCards(cards, "2026-12-13", 100, new Set(), new Set(["b.y"])).total;
    expect(all).toBe(NEW_CARDS_PER_DAY);
    expect(a + b).toBe(all);
  });
});
