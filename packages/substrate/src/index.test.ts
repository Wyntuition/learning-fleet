import { describe, expect, test } from "bun:test";
import { buildPath, loadDisciplines, loadGoals, loadNodes, repoRoot, shelves } from "./index";

describe("substrate", () => {
  test("loads seeded nodes, goals, and disciplines", () => {
    const root = repoRoot();
    const nodes = loadNodes(root);
    const disciplines = loadDisciplines(root);
    expect(nodes.filter((n) => n.discipline === "ai-engineering").length).toBe(12);
    expect(nodes.filter((n) => n.discipline === "science").length).toBe(16);
    expect(nodes.filter((n) => n.discipline === "ai-foundations").length).toBe(9);
    const goals = loadGoals(root);
    expect(goals.length).toBe(11);
    // Every shelf has at least one goal, so it shows in the goal picker.
    const shelvesWithGoal = new Set(goals.flatMap((g) => g.target_node_ids.map((id) => nodes.find((n) => n.id === id)?.discipline)));
    expect(disciplines.filter((d) => !shelvesWithGoal.has(d.id)).map((d) => d.id)).toEqual([]);
    const ids = new Set(disciplines.map((d) => d.id));
    expect(nodes.every((n) => ids.has(n.discipline))).toBe(true);
  });

  test("shelves group nodes by discipline and tier", () => {
    const root = repoRoot();
    const grouped = shelves(loadNodes(root), loadDisciplines(root));
    const science = grouped.find((s) => s.discipline.id === "science")!;
    expect(science.tiers[0].label).toBe("Foundations");
    expect(science.tiers[0].nodes.map((n) => n.id)).toContain("science.how-science-works");
  });

  test("science path starts with how science works and covers every science topic", () => {
    const nodes = loadNodes(repoRoot());
    const goal = loadGoals(repoRoot()).find((g) => g.id === "understand-the-world")!;
    const ids = buildPath(nodes, goal.target_node_ids).map((n) => n.id);
    expect(ids[0]).toBe("science.how-science-works");
    expect(ids.length).toBe(16);
  });

  test("buildPath respects prerequisites", () => {
    const nodes = loadNodes(repoRoot());
    const path = buildPath(nodes, ["ai-engineering.rag-and-retrieval"]);
    const ids = path.map((n) => n.id);
    expect(ids.indexOf("ai-engineering.embeddings-engineering")).toBeLessThan(
      ids.indexOf("ai-engineering.rag-and-retrieval"),
    );
    expect(ids[0]).toBe("ai-engineering.agentic-harness-engineering");
  });
});
