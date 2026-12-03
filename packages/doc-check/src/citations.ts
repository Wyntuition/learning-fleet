import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { DOC_TYPE_SPECS } from "@learning-fleet/contract";
import type { DocCheck, Finding } from "./check";
import { sectionRange } from "./parse";

/**
 * Resolves Key References against Crossref (DOIs, title search) and DataCite
 * (arXiv and other DataCite DOIs). Catches the failure that matters most for
 * generated docs: citations that don't exist or point at a different work.
 */

export interface ReferenceEntry {
  text: string;
  line: number;
  doi: string | null;
  arxiv: string | null;
  title: string | null;
  years: number[];
  hasUrl: boolean;
}

interface Work {
  title: string;
  years: number[];
}

type CacheEntry = { at: string; work: Work | null; status: "found" | "missing" };

const DOI = /\b(10\.\d{4,9}\/[^\s"<>)\]]+)/i;
const ARXIV = /(?:arxiv\.org\/(?:abs|pdf)\/|arXiv[:\s]\s?)(\d{4}\.\d{4,5})/i;
const YEAR = /\b(1[5-9]\d{2}|20\d{2})\b/g;
const UA = { "User-Agent": "learning-fleet-doc-check/0.1" };
const CACHE_DAYS = 30;

export function referenceEntries(doc: DocCheck): ReferenceEntry[] {
  const type = doc.frontMatter?.type;
  const heading = type ? DOC_TYPE_SPECS[type].references?.heading : undefined;
  if (!heading) return [];
  const h = doc.md.headings.find((x) => x.level === 2 && heading.test(x.bare));
  if (!h) return [];
  const [start, end] = sectionRange(doc.md, h);
  const out: ReferenceEntry[] = [];
  for (let i = start; i < end; i++) {
    const text = doc.md.lines[i];
    if (doc.md.inFence[i] || !/^\s*([-*+]|\d+\.|\|)\s*\S/.test(text) || /^\s*\|?[\s:|-]+\|?\s*$/.test(text)) continue;
    const doi = text.match(DOI)?.[1].replace(/[.,;:]+$/, "") ?? null;
    const arxiv = text.match(ARXIV)?.[1] ?? null;
    const quoted = text.match(/["“]([^"”]{8,})["”]/)?.[1];
    const italic = text.match(/(?<!\*)\*([^*]{8,})\*(?!\*)/)?.[1];
    const title = (quoted ?? italic ?? null)?.replace(/[.,]+$/, "").trim() ?? null;
    out.push({
      text: text.trim(),
      line: doc.md.bodyLine + i,
      doi,
      arxiv,
      title,
      years: [...new Set((text.replace(/https?:\/\/\S+|\b10\.\d{4,9}\/\S+|arXiv[:\s]\s?\S+/gi, "").match(YEAR) ?? []).map(Number))],
      hasUrl: /https?:\/\//.test(text),
    });
  }
  return out;
}

function tokens(s: string): Set<string> {
  return new Set((s.toLowerCase().match(/[a-z0-9]{3,}/g) ?? []).filter((t) => !["the", "and", "for", "with"].includes(t)));
}

/** Overlap coefficient: shared tokens over the smaller set. */
export function titleSimilarity(a: string, b: string): number {
  const x = tokens(a);
  const y = tokens(b);
  if (x.size === 0 || y.size === 0) return 0;
  let shared = 0;
  for (const t of x) if (y.has(t)) shared++;
  return shared / Math.min(x.size, y.size);
}

function crossrefWork(m: Record<string, any>): Work {
  const years = ["issued", "published-print", "published-online", "created"]
    .map((k) => m[k]?.["date-parts"]?.[0]?.[0])
    .filter((y): y is number => typeof y === "number");
  return { title: [m.title?.[0], m.subtitle?.[0]].filter(Boolean).join(": "), years };
}

async function getJson(url: string): Promise<{ status: number; body: any }> {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(url, { headers: UA, signal: AbortSignal.timeout(15_000) });
    if ((res.status === 429 || res.status >= 500) && attempt < 4) {
      const wait = Number(res.headers.get("retry-after")) * 1000 || 1000 * 2 ** attempt;
      await new Promise((r) => setTimeout(r, wait));
      continue;
    }
    return { status: res.status, body: res.ok ? await res.json() : null };
  }
}

async function lookupDoi(doi: string): Promise<{ work: Work | null; status: "found" | "missing" }> {
  const cr = await getJson(`https://api.crossref.org/works/${encodeURIComponent(doi)}`);
  if (cr.status === 200) return { work: crossrefWork(cr.body.message), status: "found" };
  const dc = await getJson(`https://api.datacite.org/dois/${encodeURIComponent(doi)}`);
  if (dc.status === 200) {
    const a = dc.body.data.attributes;
    return { work: { title: a.titles?.[0]?.title ?? "", years: [a.publicationYear].filter(Boolean).map(Number) }, status: "found" };
  }
  if (cr.status === 404 && dc.status === 404) return { work: null, status: "missing" };
  throw new Error(`lookup failed (Crossref ${cr.status}, DataCite ${dc.status})`);
}

async function searchTitle(entry: ReferenceEntry): Promise<{ work: Work | null; status: "found" | "missing" }> {
  const q = encodeURIComponent(entry.text.replace(/[*_|"“”]/g, " ").slice(0, 300));
  const r = await getJson(`https://api.crossref.org/works?query.bibliographic=${q}&rows=5&select=title,subtitle,issued,created`);
  if (r.status !== 200) throw new Error(`search failed (Crossref ${r.status})`);
  const best = (r.body.message.items as Record<string, any>[])
    .map(crossrefWork)
    .map((w) => ({ w, sim: titleSimilarity(entry.title!, w.title) }))
    .sort((a, b) => b.sim - a.sim)[0];
  return best && best.sim >= 0.75 ? { work: best.w, status: "found" } : { work: null, status: "missing" };
}

function loadCache(path: string): Record<string, CacheEntry> {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch {
    return {};
  }
}

export interface CitationOptions {
  cachePath: string;
  today: string;
}

/** Findings per doc path. Network failures are skipped, not reported as problems. */
export async function checkCitations(
  docs: ReadonlyArray<readonly [string, DocCheck]>,
  opts: CitationOptions,
): Promise<{ findings: Array<[string, Finding]>; checked: number; skipped: number }> {
  const cache = existsSync(opts.cachePath) ? loadCache(opts.cachePath) : {};
  const fresh = (e?: CacheEntry) => !!e && (Date.parse(opts.today) - Date.parse(e.at)) / 86_400_000 < CACHE_DAYS;
  const jobs = docs.flatMap(([abs, doc]) =>
    referenceEntries(doc)
      .filter((e) => e.doi || e.arxiv || (e.title && !e.hasUrl && e.title.split(/\s+/).length >= 3))
      .map((entry) => ({ abs, entry })),
  );
  const findings: Array<[string, Finding]> = [];
  let checked = 0;
  let skipped = 0;

  async function run({ abs, entry }: (typeof jobs)[number]) {
    const doi = entry.doi ?? (entry.arxiv ? `10.48550/arxiv.${entry.arxiv}` : null);
    const key = doi ? `doi:${doi.toLowerCase()}` : `search:${entry.text}`;
    let hit = cache[key];
    if (!fresh(hit)) {
      try {
        const r = doi ? await lookupDoi(doi) : await searchTitle(entry);
        hit = { at: opts.today, ...r };
        cache[key] = hit;
      } catch {
        skipped++;
        return;
      }
    }
    checked++;
    const ref = entry.text.slice(0, 90);
    const push = (rule: string, severity: Finding["severity"], message: string) =>
      findings.push([abs, { rule, severity, message, line: entry.line }]);
    if (hit.status === "missing") {
      if (doi) push("citations.doi-unresolved", "error", `${doi} does not resolve in Crossref or DataCite: ${ref}`);
      else push("citations.not-found", "warn", `No matching record in Crossref; verify by hand (books and talks are often missing): ${ref}`);
      return;
    }
    const work = hit.work!;
    if (doi && entry.title && work.title && titleSimilarity(entry.title, work.title) < 0.5) {
      push("citations.title-mismatch", "warn", `${doi} is "${work.title}", not "${entry.title}"`);
    }
    if (doi && entry.years.length && work.years.length && !entry.years.some((y) => work.years.some((w) => Math.abs(w - y) <= 1))) {
      push("citations.year-mismatch", "warn", `Cited as ${entry.years.join("/")}, record says ${[...new Set(work.years)].join("/")}: ${ref}`);
    }
  }

  const queue = [...jobs];
  // Crossref's public pool rate-limits above ~3 concurrent requests.
  await Promise.all(Array.from({ length: 2 }, async () => {
    for (let job = queue.shift(); job; job = queue.shift()) await run(job);
  }));
  mkdirSync(dirname(opts.cachePath), { recursive: true });
  writeFileSync(opts.cachePath, JSON.stringify(cache, null, 1));
  return { findings, checked, skipped };
}

export const citationCachePath = (root: string) => join(root, ".cache", "citations.json");
