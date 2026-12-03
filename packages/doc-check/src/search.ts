import { readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { checkDoc } from "./check";
import { walkMarkdown } from "./library";
import { sectionsOf } from "./sections";

export interface SearchHit {
  path: string;
  title: string;
  section: string | null;
  slug: string | null;
  line: number;
  snippet: string;
  score: number;
}

export interface GlossaryEntry {
  term: string;
  definition: string;
  path: string;
  docTitle: string;
}

interface IndexedDoc {
  path: string;
  title: string;
  lines: string[];
  bodyLine: number;
  fenced: boolean[];
  sections: Array<{ title: string; slug: string; line: number }>;
}

function loadDocs(root: string): IndexedDoc[] {
  return walkMarkdown(join(root, "library")).map((abs) => {
    const doc = checkDoc(readFileSync(abs, "utf8"));
    return {
      path: relative(root, abs),
      title: doc.frontMatter?.title ?? doc.md.headings.find((h) => h.level === 1)?.text ?? relative(root, abs),
      lines: doc.md.lines,
      bodyLine: doc.md.bodyLine,
      fenced: doc.md.inFence,
      sections: sectionsOf(doc.md).map((s) => ({ title: s.title, slug: s.slug, line: s.line })),
    };
  });
}

const clean = (s: string) => s.replace(/<\/?[^>]+>/g, "").replace(/[*_`#|]/g, " ").replace(/\s+/g, " ").trim();

/** Line-level full-text search; every query word must appear in the line or its doc title. */
export function searchLibrary(root: string, query: string, limit = 40): SearchHit[] {
  const words = query.toLowerCase().split(/\s+/).filter((w) => w.length > 1);
  if (words.length === 0) return [];
  const hits: SearchHit[] = [];
  for (const doc of loadDocs(root)) {
    const titleLc = doc.title.toLowerCase();
    doc.lines.forEach((raw, i) => {
      const text = clean(raw);
      if (!text || doc.fenced[i]) return;
      const lc = text.toLowerCase();
      if (!words.every((w) => lc.includes(w) || titleLc.includes(w))) return;
      const inLine = words.filter((w) => lc.includes(w)).length;
      if (inLine === 0) return;
      const line = doc.bodyLine + i;
      const section = [...doc.sections].reverse().find((s) => s.line <= line) ?? null;
      const heading = /^#{1,6}\s/.test(raw);
      const phrase = lc.includes(query.toLowerCase());
      const score = inLine * 2 + (phrase ? 4 : 0) + (heading ? 5 : 0) + words.filter((w) => titleLc.includes(w)).length * 3;
      const at = Math.max(0, lc.indexOf(words[0]) - 80);
      hits.push({
        path: doc.path,
        title: doc.title,
        section: section?.title ?? null,
        slug: section?.slug ?? null,
        line,
        snippet: (at > 0 ? "…" : "") + text.slice(at, at + 220) + (text.length > at + 220 ? "…" : ""),
        score,
      });
    });
  }
  return hits.sort((a, b) => b.score - a.score || a.path.localeCompare(b.path) || a.line - b.line).slice(0, limit);
}

/** Every glossary term in the library (table rows or **Term** bullets), sorted by term. */
export function collectGlossary(root: string): GlossaryEntry[] {
  const out: GlossaryEntry[] = [];
  for (const doc of loadDocs(root)) {
    const g = doc.sections.find((s) => /(^|\s)glossary$/i.test(s.title));
    if (!g) continue;
    const startIdx = g.line - doc.bodyLine + 1;
    const next = doc.sections.find((s) => s.line > g.line);
    const endIdx = next ? next.line - doc.bodyLine : doc.lines.length;
    for (const raw of doc.lines.slice(startIdx, endIdx)) {
      const row = raw.match(/^\s*\|\s*([^|]+?)\s*\|\s*(.+?)\s*\|?\s*$/);
      const bullet = raw.match(/^\s*(?:[-*]\s+)?\*\*([^*]+)\*\*\s*[:—–-]?\s*(.+)$/);
      const m = row ?? bullet;
      if (!m) continue;
      const term = clean(m[1]);
      const definition = clean(m[2]);
      if (!term || /^-+$/.test(term) || /^term$/i.test(term)) continue;
      out.push({ term, definition, path: doc.path, docTitle: doc.title });
    }
  }
  return out.sort((a, b) => a.term.localeCompare(b.term, undefined, { sensitivity: "base" }));
}
