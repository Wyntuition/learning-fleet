import { describe, expect, test } from "bun:test";
import { NodeSchema, GoalSchema, LearnerStateSchema } from "./index";

describe("contract schemas", () => {
  test("parses a minimal node", () => {
    const node = NodeSchema.parse({
      id: "ai-engineering.rag-and-retrieval",
      title: "RAG and Retrieval",
      tier: 2,
      prerequisites: ["ai-engineering.embeddings-engineering"],
      primer_path: "library/agent-systems/rag-and-retrieval.md",
    });
    expect(node.discipline).toBe("ai-engineering");
  });

  test("parses a goal", () => {
    const goal = GoalSchema.parse({
      id: "ship-production-agent",
      title: "Ship a production agent",
      description: "Core runtime + quality path",
      target_node_ids: ["ai-engineering.agentic-harness-engineering"],
    });
    expect(goal.target_node_ids).toHaveLength(1);
  });

  test("parses learner state", () => {
    const state = LearnerStateSchema.parse({
      id: "default",
      updated_at: "2026-07-28T00:00:00.000Z",
      current_goal_id: null,
      topics: {},
    });
    expect(state.topics).toEqual({});
  });
});
