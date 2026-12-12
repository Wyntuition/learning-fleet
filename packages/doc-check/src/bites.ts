import { createHash } from "node:crypto";
import { parseMarkdown, sectionRange, splitFrontMatter, type ParsedMarkdown } from "./parse";
import { sectionsOf, slugify } from "./sections";

/**
 * Bites: one cohesive idea each, read in one sitting (usually 1-3 minutes).
 * A section's intro and each `###` subsection are bites, because headings are
 * where the author broke the ideas. Only a very long one (over ~450 words) is
 * split, at paragraph breaks; a tiny one (a one-line intro) joins the next bite
 * in the same section. A table, code block or list item is never split;
 * a long list may break between its top-level items.
 */
export const BITE_MAX_WORDS = 450;
export const BITE_MIN_WORDS = 40;
const WORDS_PER_MINUTE = 150;

export interface Bite {
  /** `<section-slug>/<n>`, n counted from 1 within the section. */
  id: string;
  section: { slug: string; title: string };
  /** `###` heading this bite belongs to, or null for the section intro. */
  heading: string | null;
  /** e.g. "Isotopes", "I. Atoms", or "Long topic (2/2)" for a split one. */
  title: string;
  /** Markdown of the bite, its `###` heading line included. */
  text: string;
  words: number;
  minutes: number;
  hash: string;
  /** 1-based file line of the bite's first line. */
  line: number;
}

const countWords = (s: string) => s.split(/\s+/).filter(Boolean).length;

interface Block {
  lines: string[];
  line: number;
  words: number;
  /** Header and separator rows, for a row of a table that was split into rows. */
  table?: string[];
}

/** Runs of non-blank lines; a fenced code block stays one block, blank lines and all. */
function blocks(md: ParsedMarkdown, start: number, end: number): Block[] {
  const out: Block[] = [];
  let cur: Block | null = null;
  for (let i = start; i < end; i++) {
    const line = md.lines[i];
    const blank = !md.inFence[i] && (line.trim() === "" || /^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line));
    if (blank) {
      cur = null;
      continue;
    }
    if (!cur) {
      cur = { lines: [], line: md.bodyLine + i, words: 0 };
      out.push(cur);
    }
    cur.lines.push(line);
  }
  // A long list may break between its top-level items, never inside one.
  const split: Block[] = [];
  for (const b of out) {
    if (md.inFence[b.line - md.bodyLine]) {
      split.push(b);
      continue;
    }
    const isTable = b.lines.length > 2 && b.lines[0].startsWith("|") && /^\|?[\s:|-]+$/.test(b.lines[1]);
    if (isTable && countWords(b.lines.join(" ")) > BITE_MAX_WORDS) {
      const table = b.lines.slice(0, 2);
      b.lines.slice(2).forEach((row, i) => split.push({ lines: [row], line: b.line + 2 + i, words: 0, table }));
      continue;
    }
    let cur: Block | null = null;
    b.lines.forEach((line, i) => {
      if (!cur || (i > 0 && LIST_ITEM.test(line))) {
        cur = { lines: [], line: b.line + i, words: 0 };
        split.push(cur);
      }
      cur.lines.push(line);
    });
  }
  for (const b of split) b.words = countWords(b.lines.join(" "));
  return split;
}

const LIST_ITEM = /^(?:[-*+]|\d+[.)])\s+/;

/** Split a run of blocks into parts of about equal size, each at most ~BITE_MAX_WORDS, cutting only between blocks. */
function splitBlocks(bs: Block[]): Block[][] {
  const total = bs.reduce((a, b) => a + b.words, 0);
  if (total <= BITE_MAX_WORDS || bs.length < 2) return [bs];
  const parts = Math.ceil(total / BITE_MAX_WORDS);
  const target = total / parts;
  const out: Block[][] = [];
  let cur: Block[] = [];
  let words = 0;
  bs.forEach((b, i) => {
    const left = bs.slice(i).reduce((a, x) => a + x.words, 0);
    // Cut before this block when the part is big enough, or would grow too big, and enough is left for a real part.
    // A lead-in that ends with ":" stays with what it introduces.
    const leadIn = /:\s*$/.test(cur.at(-1)?.lines.at(-1) ?? "");
    if (cur.length && !leadIn && (words >= target || words + b.words > BITE_MAX_WORDS) && left >= BITE_MIN_WORDS) {
      out.push(cur);
      cur = [];
      words = 0;
    }
    cur.push(b);
    words += b.words;
  });
  if (cur.length) out.push(cur);
  return out;
}

/** Markdown for a run of blocks; split table rows get their header back, once per run. */
function joinBlocks(bs: Block[]): string {
  let out = "";
  bs.forEach((b, i) => {
    const prev = bs[i - 1];
    if (b.table && prev?.table === b.table) out += "\n" + b.lines.join("\n");
    else out += (i ? "\n\n" : "") + [...(b.table ?? []), ...b.lines].join("\n");
  });
  return out;
}

export function bitesOf(md: ParsedMarkdown): Bite[] {
  const out: Bite[] = [];
  for (const section of sectionsOf(md).filter((s) => s.body)) {
    const h2 = md.headings.find((h) => h.line === section.line)!;
    const [start, end] = sectionRange(md, h2);
    const subs = md.headings.filter((h) => h.level === 3 && h.line > h2.line && h.line - md.bodyLine < end);
    // Groups: the intro (before the first ###), then each ### with its text.
    const bounds = [start, ...subs.map((h) => h.line - md.bodyLine), end];
    const groups: Array<{ heading: string | null; parts: Block[][] }> = [];
    for (let g = 0; g < bounds.length - 1; g++) {
      const bs = blocks(md, bounds[g], bounds[g + 1]);
      if (bs.length === 0) continue;
      const heading = g === 0 ? null : subs[g - 1].text;
      // A ### heading line alone has no words worth counting for the split.
      groups.push({ heading, parts: splitBlocks(bs) });
    }
    // Flatten, then join a tiny part with the next one in this section.
    const flat: Array<{ heading: string | null; blocks: Block[]; idx: number; of: number }> = [];
    for (const g of groups) g.parts.forEach((p, i) => flat.push({ heading: g.heading, blocks: p, idx: i + 1, of: g.parts.length }));
    const merged: typeof flat = [];
    for (let i = 0; i < flat.length; i++) {
      const cur = flat[i];
      const words = cur.blocks.reduce((a, b) => a + b.words, 0);
      if (words < BITE_MIN_WORDS && i + 1 < flat.length) {
        flat[i + 1] = { ...flat[i + 1], blocks: [...cur.blocks, ...flat[i + 1].blocks], heading: cur.heading };
        if (cur.heading !== flat[i + 1].heading) flat[i + 1] = { ...flat[i + 1], idx: 1, of: 1 };
        continue;
      }
      if (words < BITE_MIN_WORDS && merged.length) {
        merged[merged.length - 1].blocks.push(...cur.blocks);
        continue;
      }
      merged.push(cur);
    }
    merged.forEach((m, i) => {
      const text = joinBlocks(m.blocks);
      const words = countWords(text);
      const base = m.heading ?? section.title;
      out.push({
        id: `${section.slug}/${i + 1}`,
        section: { slug: section.slug, title: section.title },
        heading: m.heading,
        title: m.of > 1 ? `${base} (${m.idx}/${m.of})` : base,
        text,
        words,
        minutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
        hash: createHash("sha1").update(text.trim()).digest("hex").slice(0, 10),
        line: m.blocks[0].line,
      });
    });
  }
  return out;
}

export function docBites(text: string): Bite[] {
  const split = splitFrontMatter(text);
  return bitesOf(parseMarkdown(split.body, split.bodyLine));
}

/**
 * Bite a reference points at: a bite id (`isotopes-sec/2`), a `###` heading or
 * section title (its first bite), or their slugs. Null when nothing matches.
 */
export function findBite(bites: Bite[], ref: string): Bite | null {
  const exact = bites.find((b) => b.id === ref);
  if (exact) return exact;
  const slug = slugify(ref.replace(/^#+\s*/, ""));
  return (
    bites.find((b) => b.heading !== null && slugify(b.heading) === slug) ??
    bites.find((b) => b.section.slug === slug) ??
    null
  );
}
