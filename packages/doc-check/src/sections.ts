import { createHash } from "node:crypto";
import { SELF_CHECK_HEADING } from "@learning-fleet/contract";
import { parseMarkdown, sectionRange, splitFrontMatter, type ParsedMarkdown } from "./parse";

/** Sections that hold no teaching content of their own. */
const NON_BODY = [SELF_CHECK_HEADING, /^key references$/i, /^glossary$/i];
/** Study pace for dense text, well below the ~240 wpm of casual reading. */
const WORDS_PER_MINUTE = 150;

export interface DocSection {
  /** H2 text as written, e.g. "IV. Testing Ideas". */
  title: string;
  slug: string;
  line: number;
  words: number;
  minutes: number;
  hash: string;
  text: string;
  /** False for self-check, references and glossary. */
  body: boolean;
}

/** GitHub-style anchor slug; the web reader uses the same function for heading ids. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_]/g, "")
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s/g, "-");
}

export function sectionsOf(md: ParsedMarkdown): DocSection[] {
  return md.headings
    .filter((h) => h.level === 2)
    .map((h) => {
      const [start, end] = sectionRange(md, h);
      const text = md.lines.slice(start, end).join("\n");
      const words = text.split(/\s+/).filter(Boolean).length;
      return {
        title: h.text,
        slug: slugify(h.text),
        line: h.line,
        words,
        minutes: Math.max(1, Math.ceil(words / WORDS_PER_MINUTE)),
        hash: createHash("sha1").update(text.trim()).digest("hex").slice(0, 10),
        text,
        body: !NON_BODY.some((re) => re.test(h.bare)),
      };
    });
}

export function docSections(text: string): DocSection[] {
  const split = splitFrontMatter(text);
  return sectionsOf(parseMarkdown(split.body, split.bodyLine));
}

/** Body-section slug → hash; compared later to tell which sections changed. */
export function fingerprint(sections: DocSection[]): Record<string, string> {
  return Object.fromEntries(sections.filter((s) => s.body).map((s) => [s.slug, s.hash]));
}

const STOP = new Set(
  "about above after again against because been before being between both could does doing down during each from further have having here into itself just more most much must only other over same should some such than that their them then there these they this those through under until very what when where which while whom will with would your yours also like many make made does doesn even every first".split(" "),
);

function terms(text: string): string[] {
  return (text.toLowerCase().match(/[a-z][a-z-]{3,}/g) ?? []).filter((t) => !STOP.has(t));
}

/**
 * The body section that best covers a question's answer, by idf-weighted term
 * overlap. Null when nothing overlaps meaningfully.
 */
export function bestSection(query: string, sections: DocSection[]): DocSection | null {
  const body = sections.filter((s) => s.body);
  if (body.length === 0) return null;
  const docTerms = body.map((s) => new Set(terms(`${s.title} ${s.text}`)));
  const df = new Map<string, number>();
  for (const set of docTerms) for (const t of set) df.set(t, (df.get(t) ?? 0) + 1);
  const q = new Set(terms(query));
  let best: { s: DocSection; score: number } | null = null;
  body.forEach((s, i) => {
    let score = 0;
    for (const t of q) if (docTerms[i].has(t)) score += Math.log(1 + body.length / (df.get(t) ?? 1));
    if (!best || score > best.score) best = { s, score };
  });
  const top = best as { s: DocSection; score: number } | null;
  return top && top.score >= 2 ? top.s : null;
}
