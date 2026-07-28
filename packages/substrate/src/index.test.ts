import { describe, expect, test } from "bun:test";
import { buildPath, loadGoals, loadNodes, repoRoot } from "./index";

describe("substrate", () => {
  test("loads seeded nodes and goals", () => {
    const root = repoRoot();
    const nodes = loadNodes(root);
    const goals = loadGoals(root);
    expect(nodes.length).toBe(12);
    expect(goals.length).toBe(3);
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
