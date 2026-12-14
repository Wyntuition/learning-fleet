import Anthropic from "@anthropic-ai/sdk";
import { betaJSONSchemaOutputFormat } from "@anthropic-ai/sdk/helpers/beta/json-schema";
import { z } from "zod";
import type { TeachIdea } from "./teachback";

/**
 * Optional model grading of a teach-back. Off unless ANTHROPIC_API_KEY is set
 * (or another credential the Anthropic SDK reads, see `graderAvailable`).
 * The model rates each outline idea 0/1/2 and names errors; the learner can
 * change any rating before saving.
 */

export const DEFAULT_GRADER_MODEL = "claude-opus-5-5";

export function graderModel(): string {
  return process.env.LEARNING_FLEET_GRADER_MODEL?.trim() || DEFAULT_GRADER_MODEL;
}

/** Grading is on when a credential is set and it is not turned off with LEARNING_FLEET_GRADER=off. */
export function graderAvailable(): boolean {
  if (process.env.LEARNING_FLEET_GRADER === "off") return false;
  return !!(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN);
}

export interface GradeResult {
  ratings: Record<string, number>;
  /** Per idea: one short sentence on what was said or missing. */
  notes: Record<string, string>;
  /** Wrong or confused statements in the explanation, one per entry. */
  errors: string[];
  /** Two or three sentences for the learner. */
  feedback: string;
  model: string;
}

const RESULT_SCHEMA = {
  type: "object",
  properties: {
    ideas: {
      type: "array",
      items: {
        type: "object",
        properties: {
          id: { type: "string" },
          rating: { type: "integer", enum: [0, 1, 2] },
          note: { type: "string" },
        },
        required: ["id", "rating", "note"],
        additionalProperties: false,
      },
    },
    errors: { type: "array", items: { type: "string" } },
    feedback: { type: "string" },
  },
  required: ["ideas", "errors", "feedback"],
  additionalProperties: false,
} as const;

const ResultSchema = z.object({
  ideas: z.array(z.object({ id: z.string(), rating: z.number().int().min(0).max(2), note: z.string() })),
  errors: z.array(z.string()),
  feedback: z.string(),
});

const SYSTEM = `You grade a learner's "teach it back" explanation. The learner explained a topic from memory, without notes, as if teaching a friend. You get the list of key ideas the explanation should cover.

For each idea, give a rating:
- 2: the explanation states the idea correctly in the learner's own words. Exact terms are not needed.
- 1: the idea is there but incomplete, vague, or partly wrong.
- 0: the idea is missing, or stated wrongly.

Grade only what is written. Do not give credit for ideas the learner might know but did not write. Be fair to plain language and to short answers that are correct.

List each factual error or confusion in the explanation as its own short entry in "errors", with the correct version. If there are none, return an empty list.

Write "feedback" for the learner: two or three short sentences, in simple English. Say what was strong, then the most important thing to review.

Each "note" is one short sentence for that idea.`;

export function gradePrompt(topic: string, part: string | null, ideas: TeachIdea[], text: string): string {
  const list = ideas.map((i) => `- ${i.id}: ${i.idea}`).join("\n");
  return `Topic: ${topic}${part ? `\nPart: ${part}` : ""}

Key ideas (id: idea):
${list}

<explanation>
${text}
</explanation>

Rate every idea id in the list above.`;
}

/** Turn the model's answer into ratings for the given ideas. Unknown ids are dropped; missing ids rate 0. */
export function readGrade(raw: unknown, ideas: TeachIdea[], model: string): GradeResult {
  const parsed = ResultSchema.parse(raw);
  const byId = new Map(parsed.ideas.map((x) => [x.id, x]));
  const ratings: Record<string, number> = {};
  const notes: Record<string, string> = {};
  for (const i of ideas) {
    const r = byId.get(i.id);
    ratings[i.id] = r?.rating ?? 0;
    notes[i.id] = r?.note ?? "Not covered.";
  }
  return { ratings, notes, errors: parsed.errors, feedback: parsed.feedback, model };
}

export class GraderError extends Error {}

export async function gradeTeachback(
  opts: { topic: string; part: string | null; ideas: TeachIdea[]; text: string },
  client: Anthropic = new Anthropic(),
): Promise<GradeResult> {
  if (!opts.text.trim()) throw new GraderError("Write your explanation first.");
  const model = graderModel();
  let response;
  try {
    response = await client.beta.messages.parse({
      model,
      max_tokens: 16000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "medium", format: betaJSONSchemaOutputFormat(RESULT_SCHEMA) },
      system: SYSTEM,
      messages: [{ role: "user", content: gradePrompt(opts.topic, opts.part, opts.ideas, opts.text) }],
    });
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError) throw new GraderError("Model grading is not set up: the API key was refused.");
    if (e instanceof Anthropic.RateLimitError) throw new GraderError("Model grading is busy. Try again in a minute, or grade yourself.");
    if (e instanceof Anthropic.APIError) throw new GraderError(`Model grading failed (${e.status ?? "network"}). Grade yourself this time.`);
    throw e;
  }
  if (response.stop_reason === "refusal") throw new GraderError("The model declined to grade this. Grade yourself this time.");
  if (response.stop_reason === "max_tokens" || !response.parsed_output) throw new GraderError("The model's answer was incomplete. Try again, or grade yourself.");
  return readGrade(response.parsed_output, opts.ideas, response.model ?? model);
}
