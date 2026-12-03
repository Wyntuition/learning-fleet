import { z } from "zod";

/**
 * Knowledge doc contract: YAML front matter every library markdown file carries,
 * plus per-type structure specs the checker enforces. Prose style guide lives in
 * LEARNING-STRATEGY.md §III; these specs are its machine-checkable form.
 */

export const DocTypeSchema = z.enum([
  "primer",
  "concept-primer",
  "lab",
  "decision",
  "design-note",
  "index",
]);
export type DocType = z.infer<typeof DocTypeSchema>;

export const PRIMER_TYPES: ReadonlySet<DocType> = new Set(["primer", "concept-primer"]);

export const DocStatusSchema = z.enum(["draft", "review", "stable", "deprecated"]);
export type DocStatus = z.infer<typeof DocStatusSchema>;

const IsoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "expected YYYY-MM-DD");

/** facts: claims checked against sources. sources: references re-checked for currency. full: both. */
export const ReviewScopeSchema = z.enum(["facts", "sources", "full"]);
export type ReviewScope = z.infer<typeof ReviewScopeSchema>;

export const DocReviewSchema = z.object({
  date: IsoDate,
  by: z.string().min(1),
  scope: ReviewScopeSchema,
  notes: z.string().optional(),
});
export type DocReview = z.infer<typeof DocReviewSchema>;

export const DocFrontMatterSchema = z
  .object({
    type: DocTypeSchema,
    title: z.string().min(1),
    status: DocStatusSchema,
    written: IsoDate,
    node: z.string().optional(),
    review_interval_months: z.number().int().positive().nullable().optional(),
    decision_status: z.enum(["proposed", "accepted", "superseded", "rejected"]).optional(),
    reviews: z.array(DocReviewSchema).default([]),
  })
  .strict()
  .superRefine((fm, ctx) => {
    if (fm.type === "decision" && !fm.decision_status) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["decision_status"],
        message: "decision docs require decision_status",
      });
    }
  });
export type DocFrontMatter = z.infer<typeof DocFrontMatterSchema>;

export type Severity = "error" | "warn";

export interface SectionRule {
  id: string;
  label: string;
  /** Matched against H2 text with any leading Roman numeral ("IX. ") removed. */
  heading: RegExp;
  severity: Severity;
  /** Minimum H3 subsections under this heading (e.g. options considered). */
  minSubsections?: number;
}

/**
 * Self-check question kinds. Mixing kinds matters: recall alone builds fragile
 * knowledge; explain/apply/misconception questions build transferable understanding.
 */
export const QuestionKindSchema = z.enum(["recall", "explain", "apply", "misconception"]);
export type QuestionKind = z.infer<typeof QuestionKindSchema>;

export interface DocTypeSpec {
  type: DocType;
  description: string;
  h1: { pattern?: RegExp; label: string };
  lines?: [number, number];
  /** Months a fact check stays valid; null = permanent record. */
  reviewIntervalMonths: number | null;
  sections: SectionRule[];
  /** Body H2s must be numbered I., II., III. … (references/glossary exempt). */
  romanSections?: boolean;
  sisterLinks?: boolean;
  exercises?: { min: number; heading: RegExp };
  references?: {
    heading: RegExp;
    minEntries: number;
    /** Share of dated references that must fall within `months` of the last fact check. */
    recent?: { share: number; months: number };
  };
  glossary?: { heading: RegExp; min: number; max: number };
  /** Retrieval-practice questions parsed by `learn quiz`. */
  selfCheck?: { heading: RegExp; severity: Severity; min: number; max: number; minKinds: number };
  primerBacklink?: boolean;
}

export const SELF_CHECK_HEADING = /^check your understanding$/i;

const KEY_REFERENCES = /^key references$/i;
const GLOSSARY = /^glossary$/i;

export const DOC_TYPE_SPECS: Record<DocType, DocTypeSpec> = {
  primer: {
    type: "primer",
    description:
      "Decision-making reference for one topic. Takes a practitioner from 'heard of it' to 'can make engineering decisions' in one sitting.",
    h1: { label: "# <Title>" },
    lines: [400, 600],
    reviewIntervalMonths: 12,
    romanSections: true,
    sisterLinks: true,
    sections: [
      { id: "anti-patterns", label: "## <N>. Anti-Patterns", heading: /anti-?patterns/i, severity: "error" },
      {
        id: "starting-point",
        label: "## <N>. <Practical starting point> (what to do first)",
        heading: /(start|first|getting started|implementation sequence|checklist|building a)/i,
        severity: "warn",
      },
      { id: "key-references", label: "## Key References", heading: KEY_REFERENCES, severity: "error" },
      { id: "glossary", label: "## Glossary", heading: GLOSSARY, severity: "error" },
    ],
    references: { heading: KEY_REFERENCES, minEntries: 5, recent: { share: 0.6, months: 12 } },
    glossary: { heading: GLOSSARY, min: 15, max: 25 },
    selfCheck: { heading: SELF_CHECK_HEADING, severity: "warn", min: 5, max: 10, minKinds: 3 },
  },
  "concept-primer": {
    type: "concept-primer",
    description:
      "Understanding-first reference for one area of established knowledge: the core ideas, how we know them, and what people get wrong. For learning how the world works, not for engineering decisions.",
    h1: { label: "# <Title>" },
    lines: [250, 650],
    reviewIntervalMonths: 24,
    romanSections: true,
    sisterLinks: true,
    sections: [
      { id: "how-we-know", label: "## <N>. How We Know", heading: /^how we know/i, severity: "error" },
      {
        id: "misconceptions",
        label: "## <N>. Common Misconceptions",
        heading: /misconceptions/i,
        severity: "error",
      },
      { id: "open-questions", label: "## <N>. Open Questions", heading: /open questions|frontier/i, severity: "warn" },
      { id: "key-references", label: "## Key References", heading: KEY_REFERENCES, severity: "error" },
      { id: "glossary", label: "## Glossary", heading: GLOSSARY, severity: "error" },
    ],
    references: { heading: KEY_REFERENCES, minEntries: 5 },
    glossary: { heading: GLOSSARY, min: 15, max: 25 },
    selfCheck: { heading: SELF_CHECK_HEADING, severity: "error", min: 5, max: 10, minKinds: 3 },
  },
  lab: {
    type: "lab",
    description: "Hands-on supplement to a primer: runnable exercises that build intuition locally.",
    h1: { pattern: /^Lab:\s+\S/, label: "# Lab: <Topic>" },
    lines: [150, 450],
    reviewIntervalMonths: 12,
    primerBacklink: true,
    sections: [
      { id: "prerequisites", label: "## Prerequisites", heading: /^prerequisites$/i, severity: "error" },
      { id: "try-next", label: "## What to Try Next", heading: /^what to try next$/i, severity: "error" },
    ],
    exercises: { min: 3, heading: /^Exercise\s+(\d+)\b/i },
  },
  decision: {
    type: "decision",
    description: "A specific technical choice: context, options considered, decision, consequences.",
    h1: { pattern: /^Decision Record:\s+\S/, label: "# Decision Record: <Choice>" },
    lines: [30, 80],
    reviewIntervalMonths: null,
    sections: [
      { id: "context", label: "## Context", heading: /^context$/i, severity: "error" },
      { id: "evidence", label: "## Evidence", heading: /^evidence$/i, severity: "warn" },
      {
        id: "options",
        label: "## Options Considered (≥2 ### options)",
        heading: /^options considered$/i,
        severity: "error",
        minSubsections: 2,
      },
      { id: "decision", label: "## Decision", heading: /^decision$/i, severity: "error" },
      { id: "consequences", label: "## Consequences", heading: /^consequences$/i, severity: "error" },
    ],
  },
  "design-note": {
    type: "design-note",
    description: "Architecture walkthrough or design-session material; more concrete than a primer, less final than a decision.",
    h1: { label: "# <Title>" },
    reviewIntervalMonths: 6,
    sections: [],
  },
  index: {
    type: "index",
    description: "Directory README: table of contents that links every doc beneath it.",
    h1: { label: "# <Library name>" },
    reviewIntervalMonths: null,
    sections: [],
  },
};
