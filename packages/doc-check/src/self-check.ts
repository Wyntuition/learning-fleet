import { createHash } from "node:crypto";
import { QuestionKindSchema, SELF_CHECK_HEADING, type QuestionKind } from "@learning-fleet/contract";
import { parseMarkdown, sectionRange, splitFrontMatter, type Heading, type ParsedMarkdown } from "./parse";
import { bestSection, sectionsOf } from "./sections";

/**
 * Self-check format (inside `## Check Your Understanding`):
 *
 *   1. [explain] Why does …?
 *      <details><summary>Answer</summary>
 *
 *      Because …
 *      </details>
 *
 * The kind tag is optional for parsing but the checker warns when it is missing.
 */
export interface SelfCheckQuestion {
  /** Stable id from the question text; survives reordering, changes when the wording does. */
  id: string;
  n: number;
  kind: QuestionKind | null;
  /** Raw tag when it is not a known kind. */
  unknownKind?: string;
  prompt: string;
  answer: string | null;
  line: number;
  /** Body section that best covers the answer: where to reread after a miss. */
  section?: { title: string; slug: string } | null;
}

export interface SelfCheck {
  heading: Heading;
  questions: SelfCheckQuestion[];
}

const ITEM = /^(\d+)\.\s+(.*)$/;
const TAG = /^\[([\w-]+)\]\s+(.*)$/;

export function questionId(prompt: string): string {
  const normalized = prompt.toLowerCase().replace(/\s+/g, " ").trim();
  return createHash("sha1").update(normalized).digest("hex").slice(0, 8);
}

function dedent(text: string): string {
  const lines = text.split("\n");
  const indents = lines.filter((l) => l.trim()).map((l) => l.match(/^\s*/)![0].length);
  const min = indents.length ? Math.min(...indents) : 0;
  return lines.map((l) => l.slice(min)).join("\n").trim();
}

export function findSelfCheck(md: ParsedMarkdown): SelfCheck | null {
  const heading = md.headings.find((h) => h.level === 2 && SELF_CHECK_HEADING.test(h.bare));
  if (!heading) return null;
  const [start, end] = sectionRange(md, heading);
  const sections = sectionsOf(md);

  const items: Array<{ n: number; first: string; rest: string[]; line: number }> = [];
  for (let i = start; i < end; i++) {
    const text = md.lines[i];
    const m = md.inFence[i] ? null : text.match(ITEM);
    if (m) items.push({ n: Number(m[1]), first: m[2], rest: [], line: md.bodyLine + i });
    else if (items.length) items.at(-1)!.rest.push(text);
  }

  const questions = items.map((item): SelfCheckQuestion => {
    const raw = [item.first, ...item.rest].join("\n");
    const details = raw.match(/<details>([\s\S]*?)<\/details>/i);
    const promptRaw = details ? raw.slice(0, details.index) : raw;
    const answerRaw = details ? details[1].replace(/<summary>[\s\S]*?<\/summary>/i, "") : null;

    let prompt = dedent(promptRaw).replace(/\s*\n\s*/g, " ");
    let kind: QuestionKind | null = null;
    let unknownKind: string | undefined;
    const tag = prompt.match(TAG);
    if (tag) {
      prompt = tag[2];
      const parsed = QuestionKindSchema.safeParse(tag[1].toLowerCase());
      if (parsed.success) kind = parsed.data;
      else unknownKind = tag[1];
    }
    const answer = answerRaw === null ? null : dedent(answerRaw) || null;
    const where = bestSection(`${prompt} ${answer ?? ""}`, sections);
    return {
      id: questionId(prompt),
      n: item.n,
      kind,
      unknownKind,
      prompt,
      answer,
      line: item.line,
      section: where ? { title: where.title, slug: where.slug } : null,
    };
  });

  return { heading, questions };
}

/** Self-check questions from a full doc (front matter allowed). Empty when the doc has none. */
export function parseSelfCheck(text: string): SelfCheckQuestion[] {
  const split = splitFrontMatter(text);
  const md = parseMarkdown(split.body, split.bodyLine);
  return findSelfCheck(md)?.questions ?? [];
}
