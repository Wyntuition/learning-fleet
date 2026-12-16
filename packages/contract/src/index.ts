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
  /** Subject area within the discipline (the discipline names its four tiers). Not a difficulty. */
  tier: z.number().int().min(1).max(4),
  /** Deepest level the primer aims to teach; ideas up to it are required by the completeness check. */
  level: z.enum(["intro", "intermediate", "advanced"]).default("intro"),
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

/** Topic level: how far into a subject the topic sits. Shared by nodes and the knowledge map. */
export const LevelSchema = z.enum(["intro", "intermediate", "advanced"]);
export type Level = z.infer<typeof LevelSchema>;

/** One topic on the knowledge map. Planned until it links a written topic node. */
export const MapTopicSchema = z.strictObject({
  id: z.string().min(1),
  title: z.string().min(1),
  level: LevelSchema,
  /** Part of the small core set that a "foundations" profile selects. Intro topics only. */
  foundation: z.boolean().default(false),
  /** Id of the topic node with the primer. Absent while the topic is planned. */
  node: z.string().min(1).optional(),
});
export type MapTopic = z.infer<typeof MapTopicSchema>;

/** A discipline on the map: an ISCED-F 2013 detailed field, or an augmented one. */
export const MapDisciplineSchema = z.strictObject({
  /** ISCED-F code (4 digits). An augmented discipline carries its 3-digit narrow-field parent. */
  code: z.string().regex(/^\d{3,4}$/),
  augmented: z.boolean().default(false),
  id: z.string().min(1),
  title: z.string().min(1),
  topics: z.array(MapTopicSchema).min(1),
});
export type MapDiscipline = z.infer<typeof MapDisciplineSchema>;

/** A domain on the map: an ISCED-F 2013 broad field. */
export const MapDomainSchema = z.strictObject({
  code: z.string().regex(/^\d{2}$/),
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().optional(),
  disciplines: z.array(MapDisciplineSchema).min(1),
});
export type MapDomain = z.infer<typeof MapDomainSchema>;

/** How deep a profile goes in a domain or discipline. "foundations" = only foundation topics. */
export const DepthSchema = z.enum(["none", "foundations", "intro", "intermediate", "advanced"]);
export type Depth = z.infer<typeof DepthSchema>;

/** A learning profile: picks a depth per domain and discipline. Discipline beats domain beats default. */
export const ProfileSchema = z.strictObject({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().optional(),
  default: DepthSchema,
  domains: z.record(z.string(), DepthSchema).default({}),
  disciplines: z.record(z.string(), DepthSchema).default({}),
});
export type Profile = z.infer<typeof ProfileSchema>;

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

/** 0 missed · 1 partly · 2 got it: how well a teach-back covered one outline idea. */
export const IdeaRatingSchema = z.number().int().min(0).max(2);

/**
 * One "teach it back" attempt: the learner explains a topic (or one part of it)
 * from memory, then the explanation is rated idea by idea against the topic's
 * reference outline, by the learner or by a model. It does not move the review
 * schedule.
 */
export const TeachbackSchema = z.object({
  date: z.string(),
  /** Outline group slug the attempt covered, or null for the whole topic. */
  part: z.string().nullable().default(null),
  /** What the learner wrote. */
  text: z.string(),
  /** Outline idea id → rating. Ideas left out were not rated. */
  ratings: z.record(IdeaRatingSchema).default({}),
  /** Share of available points earned, 0-1. */
  score: z.number().min(0).max(1),
  graded_by: z.enum(["self", "model"]).default("self"),
  /** Model only: what was wrong or unclear in the explanation. */
  feedback: z.string().optional(),
  /** Model only: the model id that graded. */
  model: z.string().optional(),
});
export type Teachback = z.infer<typeof TeachbackSchema>;

export const TopicStateSchema = z.object({
  status: TopicStatusSchema.default("unread"),
  last_read: z.string().nullable().default(null),
  last_practiced: z.string().nullable().default(null),
  checks: z.array(TopicCheckSchema).default([]),
  /** Days the topic is expected to stay recallable; grows with each successful review. */
  stability_days: z.number().positive().nullable().default(null),
  /** Next spaced review date (YYYY-MM-DD). Null when none is planned, also once the topic is done. */
  due: z.string().nullable().default(null),
  /** Fixed plan only: reviews of the plan passed in a row. */
  review_step: z.number().int().min(0).default(0),
  /** Fixed plan only: date the last review of the plan was passed; no more reviews come. */
  done: z.string().nullable().default(null),
  /** Section slug → content hash of the primer when last recalled well; used to spot later edits. */
  fingerprint: z.record(z.string()).nullable().default(null),
  /** Section slugs finished in the reader, for resuming long primers. */
  sections_read: z.array(z.string()).default([]),
  /** Bite ids (`<section-slug>/<n>`) read in the bite reader. */
  bites_read: z.array(z.string()).default([]),
  /** "Teach it back" attempts, oldest first. */
  teachbacks: z.array(TeachbackSchema).default([]),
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

/** Grade given to a flash card: missed it, recalled it, recalled it with no effort. */
export const CardGradeSchema = z.enum(["again", "good", "easy"]);
export type CardGrade = z.infer<typeof CardGradeSchema>;

/** One card in a learner's deck. Keyed in the deck by `<nodeId>:<cardId>`. */
export const CardStateSchema = z.object({
  /** Date the card joined the deck (its bite was read). */
  added: z.string(),
  due: z.string(),
  stability_days: z.number().positive().default(1),
  /** Scheduled reviews done (the recall right after reading does not count). */
  reps: z.number().int().min(0).default(0),
  lapses: z.number().int().min(0).default(0),
  /** Date of the last recall, in the reader or in a review. */
  last: z.string().nullable().default(null),
  /** Date of the first scheduled review; used for the new-cards-a-day cap. */
  first_review: z.string().nullable().default(null),
  /** Hash of the bite text when the card was added or last graded. */
  bite_hash: z.string().default(""),
  /** The bite changed since the card was last graded. */
  updated: z.boolean().default(false),
  /** Set aside with "Not useful": never shown again. */
  suspended: z.boolean().default(false),
  /** Fixed plan only: reviews of the plan passed in a row. */
  review_step: z.number().int().min(0).default(0),
  /** Fixed plan only: date the last review of the plan was passed; the card is not shown again. */
  done: z.string().nullable().default(null),
  log: z.array(z.object({ date: z.string(), grade: CardGradeSchema, in_reader: z.boolean().optional() })).default([]),
});
export type CardState = z.infer<typeof CardStateSchema>;

/** A card the learner made from a selection in the reader. */
export const OwnCardSchema = z.object({
  id: z.string(),
  node: z.string(),
  bite: z.string(),
  front: z.string().min(1),
  back: z.string().min(1),
  created: z.string(),
});
export type OwnCard = z.infer<typeof OwnCardSchema>;

/** learners/<id>/cards.yaml */
export const LearnerCardsSchema = z.object({
  deck: z.record(CardStateSchema).default({}),
  own: z.array(OwnCardSchema).default([]),
});
export type LearnerCards = z.infer<typeof LearnerCardsSchema>;

/**
 * How reviews of topics and cards are spaced.
 * - growing (default): Anki/SuperMemo style; each success makes the next gap longer, with no end.
 * - fixed: review after each gap in `gaps_days` in turn (default 5 days, then 14); pass the last one and it is done.
 */
export const ReviewPlanSchema = z.object({
  mode: z.enum(["growing", "fixed"]).default("growing"),
  gaps_days: z.array(z.number().int().min(1).max(365)).min(1).max(10).default([5, 14]),
});
export type ReviewPlan = z.infer<typeof ReviewPlanSchema>;

export const LearnerStateSchema = z.object({
  id: z.string().min(1),
  updated_at: z.string(),
  current_goal_id: z.string().nullable().default(null),
  /** Knowledge-map profile the learner chose (library/map/profiles). Missing = foundations. */
  map_profile: z.string().optional(),
  /** Shelves (discipline ids) the learner turned off. Their topics leave Today, Path, Topics, reviews and cards. */
  hidden_disciplines: z.array(z.string()).default([]),
  /** Single topics (node ids) the learner turned off. */
  hidden_topics: z.array(z.string()).default([]),
  /** Review schedule for this learner's topics and cards. Missing = growing gaps. */
  review_plan: ReviewPlanSchema.optional(),
  /** Industry briefings: beat id -> the last week (2026-W51) the learner opened that beat's briefing. */
  briefings_seen: z.record(z.string()).optional(),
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
