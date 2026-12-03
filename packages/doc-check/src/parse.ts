import { parse as parseYaml, stringify as stringifyYaml } from "yaml";
import type { DocFrontMatter } from "@learning-fleet/contract";

export interface SplitDoc {
  /** Parsed YAML, or undefined when the file has no front matter block. */
  data: unknown;
  yamlError?: string;
  body: string;
  /** 1-based file line where `body` starts. */
  bodyLine: number;
}

export function splitFrontMatter(text: string): SplitDoc {
  if (!text.startsWith("---\n")) return { data: undefined, body: text, bodyLine: 1 };
  const end = text.indexOf("\n---\n", 3);
  if (end === -1) return { data: undefined, body: text, bodyLine: 1 };
  const raw = text.slice(4, end + 1);
  const body = text.slice(end + 5);
  const bodyLine = raw.split("\n").length + 2;
  try {
    return { data: parseYaml(raw) ?? {}, body, bodyLine };
  } catch (e) {
    return { data: {}, yamlError: String(e), body, bodyLine };
  }
}

const FM_KEY_ORDER: Array<keyof DocFrontMatter> = [
  "type",
  "title",
  "status",
  "node",
  "written",
  "review_interval_months",
  "decision_status",
  "reviews",
];

export function serializeDoc(fm: DocFrontMatter, body: string): string {
  const ordered: Record<string, unknown> = {};
  for (const key of FM_KEY_ORDER) {
    if (fm[key] !== undefined) ordered[key] = fm[key];
  }
  return `---\n${stringifyYaml(ordered)}---\n${body}`;
}

export interface Heading {
  level: number;
  text: string;
  /** Heading text with a leading "IX. " / "3. " numeral removed. */
  bare: string;
  roman: number | null;
  line: number;
}

export interface Link {
  text: string;
  target: string;
  line: number;
}

export interface ParsedMarkdown {
  lines: string[];
  /** Parallel to `lines`: true for lines inside fenced code blocks (fences included). */
  inFence: boolean[];
  headings: Heading[];
  links: Link[];
  bodyLine: number;
}

const ROMAN: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100 };

export function romanToInt(s: string): number | null {
  if (!/^[IVXLC]+$/.test(s)) return null;
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const cur = ROMAN[s[i]];
    const next = ROMAN[s[i + 1]] ?? 0;
    total += cur < next ? -cur : cur;
  }
  return total;
}

const LINK_RE = /\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;

export function parseMarkdown(body: string, bodyLine = 1): ParsedMarkdown {
  const lines = body.split("\n");
  const inFence: boolean[] = [];
  const headings: Heading[] = [];
  const links: Link[] = [];
  let fence: string | null = null;

  lines.forEach((line, i) => {
    const fileLine = bodyLine + i;
    const fenceMatch = line.match(/^\s*(```|~~~)/);
    if (fenceMatch) {
      if (fence === null) fence = fenceMatch[1];
      else if (fenceMatch[1] === fence) fence = null;
      inFence.push(true);
      return;
    }
    if (fence !== null) {
      inFence.push(true);
      return;
    }
    inFence.push(false);

    const h = line.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/);
    if (h) {
      const text = h[2].replace(/[*_`]/g, "").trim();
      const num = text.match(/^([IVXLC]+|\d+)\.\s+(.*)$/);
      headings.push({
        level: h[1].length,
        text,
        bare: num ? num[2] : text,
        roman: num ? romanToInt(num[1]) : null,
        line: fileLine,
      });
    }
    const stripped = line.replace(/`[^`]*`/g, "");
    for (const m of stripped.matchAll(LINK_RE)) {
      links.push({ text: m[1], target: m[2], line: fileLine });
    }
  });

  return { lines, inFence, headings, links, bodyLine };
}

/** Body lines (0-based indices into `md.lines`) belonging to an H2 section, excluding the heading. */
export function sectionRange(md: ParsedMarkdown, heading: Heading): [number, number] {
  const start = heading.line - md.bodyLine + 1;
  const next = md.headings.find((h) => h.line > heading.line && h.level <= heading.level);
  const end = next ? next.line - md.bodyLine : md.lines.length;
  return [start, end];
}

export function isExternal(target: string): boolean {
  return /^[a-z][a-z0-9+.-]*:/i.test(target);
}
