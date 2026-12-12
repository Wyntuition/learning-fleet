import { parse as parseYaml } from "yaml";
import { docBites, findBite, type Bite } from "./bites";
import type { Finding } from "./check";
import { parseMarkdown, sectionRange, splitFrontMatter } from "./parse";
import { findSelfCheck } from "./self-check";
import { slugify } from "./sections";

/**
 * Flash cards tied to bites. Library cards come from a primer's glossary and
 * self-check, and from an authored `<primer>.cards.yaml` next to it:
 *
 *   cards:
 *     - id: nucleus-size
 *       bite: Isotopes          # a ### heading, a section title, or a bite id
 *       front: How much of an atom's mass is in the nucleus?
 *       back: More than 99.9%, in a space ~100,000 times smaller across than the atom.
 */
export type CardSource = "glossary" | "check" | "authored" | "mine";

export interface Card {
  /** Unique within the primer: `g:<term>`, `q:<qid>`, `a:<id>`; own cards `m:<id>`. */
  id: string;
  bite: string;
  front: string;
  back: string;
  source: CardSource;
}

export interface GlossaryRow {
  term: string;
  definition: string;
}

const plain = (s: string) => s.replace(/<\/?[^>]+>/g, "").replace(/\*\*|__|`/g, "").replace(/\s+/g, " ").trim();

export function glossaryRows(text: string): GlossaryRow[] {
  const split = splitFrontMatter(text);
  const md = parseMarkdown(split.body, split.bodyLine);
  const h = md.headings.find((x) => x.level === 2 && /^glossary$/i.test(x.bare));
  if (!h) return [];
  const [start, end] = sectionRange(md, h);
  const out: GlossaryRow[] = [];
  for (const raw of md.lines.slice(start, end)) {
    const m = raw.match(/^\s*\|\s*([^|]+?)\s*\|\s*(.+?)\s*\|?\s*$/);
    if (!m) continue;
    const term = plain(m[1]);
    const definition = plain(m[2]);
    if (!term || /^[-:\s]+$/.test(term) || /^term$/i.test(term)) continue;
    out.push({ term, definition });
  }
  return out;
}

function escapeRe(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** First bite that puts the term in bold (plurals allowed), else the first that names it. */
export function biteForTerm(term: string, bites: Bite[]): Bite | null {
  const find = (x: string) => {
    const t = escapeRe(x.toLowerCase());
    const bold = new RegExp(`\\*\\*${t}(?:e?s)?\\*\\*`, "i");
    const named = new RegExp(`\\b${t}(?:e?s)?\\b`, "i");
    return bites.find((b) => bold.test(b.text)) ?? bites.find((b) => named.test(b.text)) ?? null;
  };
  // "Acid / base" → "Acid"; "Metallic bond" → "Metallic" in bold, as in a table of bond types.
  const first = term.split(/\s*\/\s*/)[0];
  const word = first.split(/\s+/)[0];
  const boldWord = new RegExp(`\\*\\*${escapeRe(word)}\\*\\*`, "i");
  return find(term) ?? (first !== term ? find(first) : null) ?? (word !== first ? (bites.find((b) => boldWord.test(b.text)) ?? null) : null);
}

const STOP = new Set(
  "about above after again against because been before being between both could does doing down during each from further have having here into itself just more most much must only other over same should some such than that their them then there these they this those through under until very what when where which while whom will with would your yours also like many make made does even every first".split(" "),
);
const terms = (text: string) => (text.toLowerCase().match(/[a-z][a-z-]{3,}/g) ?? []).filter((t) => !STOP.has(t));

/** Bite that best covers a question and its answer, by idf-weighted term overlap. */
export function bestBite(query: string, bites: Bite[]): Bite | null {
  if (bites.length === 0) return null;
  const sets = bites.map((b) => new Set(terms(`${b.title} ${b.text}`)));
  const df = new Map<string, number>();
  for (const s of sets) for (const t of s) df.set(t, (df.get(t) ?? 0) + 1);
  const q = new Set(terms(query));
  let best: { b: Bite; score: number } | null = null;
  bites.forEach((b, i) => {
    let score = 0;
    for (const t of q) if (sets[i].has(t)) score += Math.log(1 + bites.length / (df.get(t) ?? 1));
    if (!best || score > best.score) best = { b, score };
  });
  const top = best as { b: Bite; score: number } | null;
  return top && top.score >= 2 ? top.b : null;
}

export interface AuthoredCard {
  id: string;
  bite: string;
  front: string;
  back: string;
}

export interface CardFile {
  cards: AuthoredCard[];
  /** Problems found while reading the file. */
  findings: Finding[];
}

/** Read and check an authored cards file against the primer's bites. */
export function parseCardFile(yamlText: string, bites: Bite[]): CardFile {
  const findings: Finding[] = [];
  const err = (rule: string, message: string) => findings.push({ rule, severity: "error", message });
  let data: unknown;
  try {
    data = parseYaml(yamlText);
  } catch (e) {
    err("cards.yaml", `Cards file is not valid YAML: ${String(e).split("\n")[0]}`);
    return { cards: [], findings };
  }
  const list = (data as { cards?: unknown })?.cards;
  if (!Array.isArray(list)) {
    err("cards.shape", "Cards file needs a top-level `cards:` list.");
    return { cards: [], findings };
  }
  const seen = new Set<string>();
  const cards: AuthoredCard[] = [];
  list.forEach((raw, i) => {
    const c = (raw ?? {}) as Record<string, unknown>;
    const id = String(c.id ?? "").trim();
    const where = id ? `card "${id}"` : `card #${i + 1}`;
    const front = String(c.front ?? "").trim();
    const back = String(c.back ?? "").trim();
    const ref = String(c.bite ?? "").trim();
    if (!id) return err("cards.id", `${where} has no id.`);
    if (seen.has(id)) return err("cards.duplicate", `${where}: id is used twice.`);
    seen.add(id);
    if (!front || !back) return err("cards.empty", `${where}: front and back must both have text.`);
    const bite = ref ? findBite(bites, ref) : null;
    if (!bite) return err("cards.bite", `${where}: bite "${ref}" is not a heading or bite in the primer.`);
    cards.push({ id, bite: bite.id, front, back });
  });
  return { cards, findings };
}

/** Path of the authored cards file for a primer (`x.md` → `x.cards.yaml`). */
export const cardFilePath = (primerPath: string) => primerPath.replace(/\.md$/, ".cards.yaml");

/** All library cards of a primer, in reading order of their bites. */
export function primerCards(text: string, cardYaml?: string | null, bites = docBites(text)): Card[] {
  const cards: Card[] = [];
  const seen = new Set<string>();
  const push = (c: Card) => {
    if (seen.has(c.id)) return;
    seen.add(c.id);
    cards.push(c);
  };
  for (const row of glossaryRows(text)) {
    const b = biteForTerm(row.term, bites);
    // Hide the term if the definition gives it away.
    const front = row.definition.replace(new RegExp(`\\b${escapeRe(row.term)}(?:e?s)?\\b`, "gi"), "___");
    if (b) push({ id: `g:${slugify(row.term)}`, bite: b.id, front, back: row.term, source: "glossary" });
  }
  const split = splitFrontMatter(text);
  for (const q of findSelfCheck(parseMarkdown(split.body, split.bodyLine))?.questions ?? []) {
    if (!q.answer) continue;
    const b = bestBite(`${q.prompt} ${q.answer}`, bites);
    if (b) push({ id: `q:${q.id}`, bite: b.id, front: q.prompt, back: plain(q.answer), source: "check" });
  }
  if (cardYaml) for (const a of parseCardFile(cardYaml, bites).cards) push({ ...a, id: `a:${a.id}`, source: "authored" });
  const order = new Map(bites.map((b, i) => [b.id, i]));
  return cards.sort((x, y) => (order.get(x.bite) ?? 0) - (order.get(y.bite) ?? 0));
}
