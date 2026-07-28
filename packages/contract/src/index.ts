import { z } from "zod";

export const TopicStatusSchema = z.enum([
  "unread",
  "reading",
  "read",
  "practiced",
]);
export type TopicStatus = z.infer<typeof TopicStatusSchema>;

/** Minimal Learn Path v1 node — pedagogical spine over a primer. */
export const NodeSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  one_liner: z.string().optional(),
  tier: z.number().int().min(1).max(4),
  prerequisites: z.array(z.string()).default([]),
  related: z.array(z.string()).default([]),
  primer_path: z.string().min(1),
  lab_path: z.string().optional(),
  discipline: z.string().default("ai-engineering"),
});
export type Node = z.infer<typeof NodeSchema>;

export const GoalSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string(),
  target_node_ids: z.array(z.string()).min(1),
});
export type Goal = z.infer<typeof GoalSchema>;

export const TopicStateSchema = z.object({
  status: TopicStatusSchema.default("unread"),
  last_read: z.string().nullable().default(null),
  last_practiced: z.string().nullable().default(null),
});
export type TopicState = z.infer<typeof TopicStateSchema>;

export const LearnerStateSchema = z.object({
  id: z.string().min(1),
  updated_at: z.string(),
  current_goal_id: z.string().nullable().default(null),
  topics: z.record(TopicStateSchema).default({}),
});
export type LearnerState = z.infer<typeof LearnerStateSchema>;

/** Research brief — contract between Research agent and Writer (v1.1). */
export const ResearchBriefSchema = z.object({
  topic: z.string(),
  sources: z.array(
    z.object({
      url: z.string(),
      title: z.string(),
      date: z.string().optional(),
      type: z.enum(["paper", "docs", "blog", "report", "other"]).default("other"),
      key_points: z.array(z.string()).default([]),
      relevance: z.enum(["high", "medium", "low"]).default("medium"),
    }),
  ),
  frameworks: z
    .array(z.object({ name: z.string(), description: z.string() }))
    .default([]),
  anti_patterns: z.array(z.string()).default([]),
  conflicts: z
    .array(
      z.object({
        claim_a: z.string(),
        claim_b: z.string(),
        sources: z.array(z.string()).default([]),
      }),
    )
    .default([]),
  notes: z.string().optional(),
});
export type ResearchBrief = z.infer<typeof ResearchBriefSchema>;

export const ReviewVerdictSchema = z.object({
  verdict: z.enum(["pass", "revise"]),
  structural_compliance: z.enum(["pass", "fail"]),
  citation_coverage: z.enum(["pass", "fail"]),
  feedback: z.array(
    z.object({
      section: z.string().optional(),
      issue: z.string(),
      severity: z.enum(["must_fix", "suggestion"]),
    }),
  ),
});
export type ReviewVerdict = z.infer<typeof ReviewVerdictSchema>;

export const RefreshProposalSchema = z.object({
  id: z.string(),
  node_id: z.string(),
  created_at: z.string(),
  reason: z.string(),
  sources: z.array(z.string()).default([]),
  proposed_changes: z.string(),
  status: z.enum(["pending", "approved", "rejected"]).default("pending"),
});
export type RefreshProposal = z.infer<typeof RefreshProposalSchema>;
