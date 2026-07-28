import { describe, expect, test } from "bun:test";
import { reviewDraft, writePrimerDraft } from "./index";
import type { ResearchBrief } from "@learning-fleet/contract";

describe("library-builder", () => {
  test("reviewer flags TODOs", () => {
    const brief: ResearchBrief = {
      topic: "Test Topic",
      sources: [],
      frameworks: [],
      anti_patterns: ["x"],
      conflicts: [],
    };
    const { draft } = writePrimerDraft({ brief });
    const review = reviewDraft(draft);
    expect(review.verdict).toBe("revise");
    expect(review.feedback.some((f) => f.issue.includes("TODO"))).toBe(true);
  });
});
