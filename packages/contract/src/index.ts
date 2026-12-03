import { z } from "zod";

export * from "./docs";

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
  /** Absent while the topic is planned but its primer is not written yet. */
  primer_path: z.string().min(1).optional(),
  lab_path: z.string().optional(),
  discipline: z.string().default("ai-engineering"),
});
export type Node = z.infer<typeof NodeSchema>;

/** One shelf in the library: names the discipline and what its tiers mean. */
export const DisciplineSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().optional(),
  library_dir: z.string().min(1),
  tiers: z.object({ 1: z.string(), 2: z.string(), 3: z.string(), 4: z.string() }),
});
export type Discipline = z.infer<typeof DisciplineSchema>;

export const GoalSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string(),
  target_node_ids: z.array(z.string()).min(1),
});
export type Goal = z.infer<typeof GoalSchema>;

/** One self-check answer: self-graded after seeing the answer, confidence given before. */
export const CheckAnswerSchema = z.object({
  qid: z.string(),
  /** 0 missed · 1 partly · 2 got it */
  grade: z.number().int().min(0).max(2),
  /** 1 guessing · 2 unsure · 3 sure */
  confidence: z.number().int().min(1).max(3),
  /** What the learner typed, kept for later explain-back grading. */
  response: z.string().optional(),
});
export type CheckAnswer = z.infer<typeof CheckAnswerSchema>;

/**
 * A self-check session on one topic. `pretest` runs before reading and never
 * moves the schedule; `quiz` is retrieval practice after reading; `placement`
 * is a short diagnostic across a goal that lets known topics be skipped.
 */
export const TopicCheckSchema = z.object({
  date: z.string(),
  kind: z.enum(["pretest", "quiz", "placement"]),
  /** Share of available points earned, 0-1. */
  score: z.number().min(0).max(1),
  /** Mean confidence rescaled to 0-1, comparable with score. */
  confidence: z.number().min(0).max(1),
  answers: z.array(CheckAnswerSchema).default([]),
});
export type TopicCheck = z.infer<typeof TopicCheckSchema>;

export const TopicStateSchema = z.object({
  status: TopicStatusSchema.default("unread"),
  last_read: z.string().nullable().default(null),
  last_practiced: z.string().nullable().default(null),
  checks: z.array(TopicCheckSchema).default([]),
  /** Days the topic is expected to stay recallable; grows with each successful review. */
  stability_days: z.number().positive().nullable().default(null),
  /** Next spaced review date (YYYY-MM-DD). */
  due: z.string().nullable().default(null),
  /** Section slug → content hash of the primer when last recalled well; used to spot later edits. */
  fingerprint: z.record(z.string()).nullable().default(null),
  /** Section slugs finished in the reader, for resuming long primers. */
  sections_read: z.array(z.string()).default([]),
});

/** "I don't get this" note left on a library doc; open notes surface as doc findings. */
export const ConfusionNoteSchema = z.object({
  id: z.string(),
  date: z.string(),
  path: z.string(),
  section: z.string().nullable().default(null),
  quote: z.string().default(""),
  note: z.string(),
  resolved: z.string().nullable().default(null),
});
export type ConfusionNote = z.infer<typeof ConfusionNoteSchema>;
export type TopicState = z.infer<typeof TopicStateSchema>;

export const LearnerStateSchema = z.object({
  id: z.string().min(1),
  updated_at: z.string(),
  current_goal_id: z.string().nullable().default(null),
  topics: z.record(TopicStateSchema).default({}),
  notes: z.array(ConfusionNoteSchema).default([]),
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
