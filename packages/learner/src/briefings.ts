import Anthropic from "@anthropic-ai/sdk";
import { betaJSONSchemaOutputFormat } from "@anthropic-ai/sdk/helpers/beta/json-schema";
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parse as parseYaml, stringify as stringifyYaml } from "yaml";
import { z } from "zod";
import type { MapDomain } from "@learning-fleet/contract";

/**
 * Weekly industry briefings. A beat is one industry area to watch
 * (library/briefings/beats.yaml). Once a week, one model request per beat
 * searches the web (web search + web fetch server tools) and writes what
 * changed; a second, small request turns that into JSON. Briefings are shared
 * by all learners and stored on the volume in learners/_briefings/.
 * See openspec/changes/add-industry-briefings/.
 */

export const DEFAULT_BRIEF_MODEL = "claude-opus-5-5";
export const BEATS_PATH = "library/briefings/beats.yaml";
export const MAX_ITEMS = 7;
export const MAX_TRIES = 3;
/** Runs start at this hour on Monday, in the briefing time zone. */
export const RUN_HOUR = 6;
export const DEFAULT_TZ = "America/New_York";

export function briefModel(): string {
  return process.env.LEARNING_FLEET_BRIEF_MODEL?.trim() || DEFAULT_BRIEF_MODEL;
}

export function briefTimeZone(): string {
  return process.env.LEARNING_FLEET_TZ?.trim() || DEFAULT_TZ;
}

/** Why briefings cannot run, or null when they can. */
export function briefingsOffReason(): string | null {
  if (process.env.LEARNING_FLEET_BRIEFINGS === "off") return "Briefings are turned off on this server (LEARNING_FLEET_BRIEFINGS=off).";
  if (!(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN)) return "Briefings need an Anthropic API key on the server (ANTHROPIC_API_KEY).";
  return null;
}

// ---------- Beats ----------

export const BeatSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  scope: z.string().min(1),
  map: z.object({
    disciplines: z.array(z.string()).default([]),
    topics: z.array(z.string()).default([]),
  }),
  sources: z.array(z.string()).default([]),
});
export type Beat = z.infer<typeof BeatSchema>;

export function loadBeats(root: string): Beat[] {
  const path = join(root, BEATS_PATH);
  if (!existsSync(path)) return [];
  const raw = parseYaml(readFileSync(path, "utf8")) as { beats?: unknown };
  return z.array(BeatSchema).parse(raw?.beats ?? []);
}

/** Problems with the beats: duplicate ids, no map link, or map links that do not exist. */
export function checkBeats(beats: Beat[], map: MapDomain[]): string[] {
  const disciplines = new Set(map.flatMap((d) => d.disciplines.map((x) => x.id)));
  const topics = new Set(map.flatMap((d) => d.disciplines.flatMap((x) => x.topics.map((t) => t.id))));
  const out: string[] = [];
  const seen = new Set<string>();
  for (const b of beats) {
    if (seen.has(b.id)) out.push(`beat ${b.id}: duplicate id`);
    seen.add(b.id);
    if (b.map.disciplines.length + b.map.topics.length === 0) out.push(`beat ${b.id}: links no map discipline or topic`);
    for (const d of b.map.disciplines) if (!disciplines.has(d)) out.push(`beat ${b.id}: map discipline "${d}" is not on the map`);
    for (const t of b.map.topics) if (!topics.has(t)) out.push(`beat ${b.id}: map topic "${t}" is not on the map`);
  }
  return out;
}

export interface BeatTopic {
  id: string;
  title: string;
  node: string | null;
}

/** The map topics a beat covers: every topic of its disciplines, plus its single topics. */
export function beatTopics(beat: Beat, map: MapDomain[]): BeatTopic[] {
  const out: BeatTopic[] = [];
  for (const domain of map)
    for (const d of domain.disciplines)
      for (const t of d.topics)
        if (beat.map.disciplines.includes(d.id) || beat.map.topics.includes(t.id)) out.push({ id: t.id, title: t.title, node: t.node ?? null });
  return out;
}

// ---------- Time ----------

export interface LocalTime {
  date: string;
  /** ISO weekday: 1 = Monday ... 7 = Sunday. */
  weekday: number;
  hour: number;
  /** ISO week id, for example 2026-W51. */
  week: string;
}

export function isoWeek(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  const t = new Date(Date.UTC(y, m - 1, d));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day); // Thursday of this week decides the year
  const year = t.getUTCFullYear();
  const week = Math.ceil(((t.getTime() - Date.UTC(year, 0, 1)) / 86_400_000 + 1) / 7);
  return `${year}-W${String(week).padStart(2, "0")}`;
}

export function localTime(now: Date, tz = briefTimeZone()): LocalTime {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23", weekday: "short" })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  const date = `${parts.year}-${parts.month}-${parts.day}`;
  const weekday = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(parts.weekday) + 1;
  return { date, weekday, hour: Number(parts.hour), week: isoWeek(date) };
}

/** True once this week's run time (Monday, RUN_HOUR) has passed. */
export function pastRunTime(t: LocalTime): boolean {
  return t.weekday > 1 || t.hour >= RUN_HOUR;
}

// ---------- Storage (learners/_briefings) ----------

export const BriefingSourceSchema = z.object({ url: z.string(), title: z.string(), published: z.string() });
export const BriefingItemSchema = z.object({
  title: z.string(),
  what_happened: z.string(),
  why_it_matters: z.string(),
  action: z.enum(["read", "skim", "know"]),
  confidence: z.enum(["confirmed", "early"]),
  sources: z.array(BriefingSourceSchema),
  map_topics: z.array(z.string()),
});
export const BriefingSchema = z.object({
  beat: z.string(),
  week: z.string(),
  generated_at: z.string(),
  model: z.string(),
  usage: z.object({ input_tokens: z.number(), output_tokens: z.number(), web_searches: z.number(), web_fetches: z.number() }),
  summary: z.string(),
  items: z.array(BriefingItemSchema),
  keep_up_on: z.array(z.object({ title: z.string(), why: z.string() })),
  /** Items the source check dropped, so a tuning pass can see them. */
  dropped: z.number().default(0),
});
export type Briefing = z.infer<typeof BriefingSchema>;
export type BriefingItem = z.infer<typeof BriefingItemSchema>;

export interface RunStatus {
  week: string;
  tries: number;
  last_try: string | null;
  last_error: string | null;
}

export const briefingsDir = (root: string) => join(root, "learners", "_briefings");
const beatDir = (root: string, beat: string) => join(briefingsDir(root), beat);

function writeAtomic(path: string, text: string) {
  mkdirSync(join(path, ".."), { recursive: true });
  const tmp = `${path}.tmp`;
  writeFileSync(tmp, text);
  renameSync(tmp, path);
}

export function readBriefing(root: string, beat: string, week: string): Briefing | null {
  const path = join(beatDir(root, beat), `${week}.json`);
  if (!existsSync(path)) return null;
  try {
    return BriefingSchema.parse(JSON.parse(readFileSync(path, "utf8")));
  } catch {
    return null;
  }
}

export function writeBriefing(root: string, b: Briefing) {
  writeAtomic(join(beatDir(root, b.beat), `${b.week}.json`), JSON.stringify(b, null, 2) + "\n");
}

/** Weeks with a briefing for a beat, newest first. */
export function briefingWeeks(root: string, beat: string): string[] {
  const dir = beatDir(root, beat);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => /^\d{4}-W\d{2}\.json$/.test(f))
    .map((f) => f.slice(0, -5))
    .sort()
    .reverse();
}

export function readStatus(root: string, beat: string, week: string): RunStatus {
  const path = join(beatDir(root, beat), "status.json");
  const empty: RunStatus = { week, tries: 0, last_try: null, last_error: null };
  if (!existsSync(path)) return empty;
  try {
    const s = JSON.parse(readFileSync(path, "utf8")) as RunStatus;
    return s.week === week ? s : empty;
  } catch {
    return empty;
  }
}

export function writeStatus(root: string, beat: string, s: RunStatus) {
  writeAtomic(join(beatDir(root, beat), "status.json"), JSON.stringify(s, null, 2) + "\n");
}

export interface BriefingSettings {
  /** Beat ids the admin turned off. */
  off: string[];
}

export function readSettings(root: string): BriefingSettings {
  const path = join(briefingsDir(root), "settings.yaml");
  if (!existsSync(path)) return { off: [] };
  const raw = parseYaml(readFileSync(path, "utf8")) as Partial<BriefingSettings> | null;
  return { off: Array.isArray(raw?.off) ? raw.off.map(String) : [] };
}

export function writeSettings(root: string, s: BriefingSettings) {
  writeAtomic(join(briefingsDir(root), "settings.yaml"), stringifyYaml({ off: [...new Set(s.off)].sort() }));
}

/** Beats that should run now: on, past this week's run time, no briefing yet, and fewer than MAX_TRIES tries. */
export function beatsDue(root: string, beats: Beat[], now: Date, tz = briefTimeZone()): Beat[] {
  const t = localTime(now, tz);
  if (!pastRunTime(t)) return [];
  const off = new Set(readSettings(root).off);
  return beats.filter((b) => !off.has(b.id) && !readBriefing(root, b.id, t.week) && readStatus(root, b.id, t.week).tries < MAX_TRIES);
}

// ---------- Sources ----------

/** A URL in a form two links to the same page share: no hash, no tracking params, no trailing slash, lower-case host. */
export function normalizeUrl(raw: string): string | null {
  try {
    const u = new URL(raw.trim());
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    u.hash = "";
    for (const k of [...u.searchParams.keys()]) if (/^utm_|^ref$|^fbclid$|^gclid$/.test(k)) u.searchParams.delete(k);
    const path = u.pathname.replace(/\/+$/, "");
    return `${u.host.toLowerCase().replace(/^www\./, "")}${path}${u.search}`;
  } catch {
    return null;
  }
}

export interface SeenSource {
  url: string;
  title: string;
  page_age: string | null;
}

/** Every page that came back in a web search or web fetch result in these content blocks. */
export function collectSources(blocks: Anthropic.Beta.BetaContentBlock[]): Map<string, SeenSource> {
  const out = new Map<string, SeenSource>();
  const add = (s: SeenSource) => {
    const key = normalizeUrl(s.url);
    if (key && !out.has(key)) out.set(key, s);
  };
  for (const b of blocks) {
    if (b.type === "web_search_tool_result" && Array.isArray(b.content)) {
      for (const r of b.content) add({ url: r.url, title: r.title, page_age: r.page_age ?? null });
    } else if (b.type === "web_fetch_tool_result" && b.content.type === "web_fetch_result") {
      add({ url: b.content.url, title: b.content.content.title ?? b.content.url, page_age: null });
    }
  }
  return out;
}

/**
 * Keep only what we can stand behind: sources that came back in a search or
 * fetch result, items with at least one such source, and map topics that are
 * on the beat's part of the map. At most MAX_ITEMS items.
 */
export function cleanItems(items: BriefingItem[], seen: Map<string, SeenSource>, topicIds: Set<string>): { items: BriefingItem[]; dropped: number } {
  const kept: BriefingItem[] = [];
  let dropped = 0;
  for (const item of items) {
    const sources = item.sources.filter((s) => {
      const key = normalizeUrl(s.url);
      return key !== null && seen.has(key);
    });
    if (sources.length === 0) {
      dropped++;
      continue;
    }
    kept.push({ ...item, action: lower(item.action), confidence: lower(item.confidence), sources, map_topics: [...new Set(item.map_topics.filter((t) => topicIds.has(t)))] });
  }
  return { items: kept.slice(0, MAX_ITEMS), dropped: dropped + Math.max(0, kept.length - MAX_ITEMS) };
}

const lower = <T extends string>(s: T) => s.toLowerCase() as T;

// ---------- Prompts ----------

export const RESEARCH_SYSTEM = `You are a senior industry analyst. Once a week you brief a busy, experienced software engineer on one industry area ("beat"), so they keep up without reading everything.

Use web search and web fetch to find what changed in this beat in the last 7 days. Search several times with different queries. Open the most important pages to check what they say.

Rules:
- Prefer primary sources: release notes, changelogs, official blogs of labs and vendors, papers, standards, advisories, postmortems. Use news and commentary to find things, then link the primary source when there is one.
- Rank by how much it changes what a practitioner does or should know, not by how loud it is.
- Say plainly when something is hype, a rumor, or not confirmed yet.
- Skip anything without a source published in the last 14 days. Do not include items you only know from memory.
- Do not repeat items from last week unless there is real news about them.
- Write in plain, short sentences.

Write your findings as notes, not as a polished essay. For each item (at most ${MAX_ITEMS}, ranked, most important first) give: a title; what happened (one or two sentences); why it matters to the reader (one or two sentences); whether to read it, skim it, or just know it exists; whether it is confirmed or early; and the exact URLs of its sources with their publish dates. Then list up to 3 things to keep up on in the coming weeks, each with one sentence on why. Start with a 2-3 sentence summary of the week in this beat.`;

export function researchPrompt(beat: Beat, topics: BeatTopic[], today: string, lastWeek: string[]): string {
  return `Beat: ${beat.title}
Scope: ${beat.scope.trim()}

Today is ${today}. Cover the 7 days up to today.

Good places to look (hints, not limits):
${beat.sources.map((s) => `- ${s}`).join("\n") || "- (none given)"}

Topics in the reader's library for this beat (for context):
${topics.map((t) => `- ${t.title}`).join("\n")}

Items in last week's briefing (do not repeat them without real news):
${lastWeek.map((t) => `- ${t}`).join("\n") || "- (no briefing last week)"}`;
}

export const FORMAT_SYSTEM = `You turn an analyst's weekly research notes into a JSON briefing. Use only what the notes say. Do not add items, facts, or links.

- "summary": the 2-3 sentence summary of the week.
- "items": the notes' items in the same order, at most ${MAX_ITEMS}. "action" is "read", "skim" or "know". "confidence" is "confirmed" or "early".
- "sources": only URLs from the list of checked pages, copied exactly. Use the date from the notes or the list for "published" (YYYY-MM-DD when known, else ""). Leave out an item's link if it is not in the checked list.
- "map_topics": the ids of the reader's library topics (from the given list) that the item is about. Use [] when none fits. Use ids exactly as given.
- "keep_up_on": up to 3 entries.`;

export function formatPrompt(notes: string, seen: Map<string, SeenSource>, topics: BeatTopic[]): string {
  const pages = [...seen.values()].map((s) => `- ${s.url}${s.page_age ? ` (${s.page_age})` : ""}: ${s.title}`).join("\n");
  return `<notes>
${notes}
</notes>

Checked pages (url (age): title):
${pages || "- (none)"}

Library topics (id: title):
${topics.map((t) => `- ${t.id}: ${t.title}`).join("\n")}`;
}

const SOURCE_JSON = {
  type: "object",
  properties: { url: { type: "string" }, title: { type: "string" }, published: { type: "string" } },
  required: ["url", "title", "published"],
  additionalProperties: false,
} as const;

export const BRIEFING_JSON_SCHEMA = {
  type: "object",
  properties: {
    summary: { type: "string" },
    items: {
      type: "array",
      items: {
        type: "object",
        properties: {
          title: { type: "string" },
          what_happened: { type: "string" },
          why_it_matters: { type: "string" },
          action: { type: "string", enum: ["read", "skim", "know"] },
          confidence: { type: "string", enum: ["confirmed", "early"] },
          sources: { type: "array", items: SOURCE_JSON },
          map_topics: { type: "array", items: { type: "string" } },
        },
        required: ["title", "what_happened", "why_it_matters", "action", "confidence", "sources", "map_topics"],
        additionalProperties: false,
      },
    },
    keep_up_on: {
      type: "array",
      items: { type: "object", properties: { title: { type: "string" }, why: { type: "string" } }, required: ["title", "why"], additionalProperties: false },
    },
  },
  required: ["summary", "items", "keep_up_on"],
  additionalProperties: false,
} as const;

const FormatSchema = z.object({
  summary: z.string(),
  items: z.array(
    BriefingItemSchema.extend({
      action: z.string().transform((s) => s.toLowerCase()).pipe(z.enum(["read", "skim", "know"])),
      confidence: z.string().transform((s) => s.toLowerCase()).pipe(z.enum(["confirmed", "early"])),
    }),
  ),
  keep_up_on: z.array(z.object({ title: z.string(), why: z.string() })),
});

// ---------- Run ----------

export class BriefingError extends Error {}

const FALLBACK = { betas: ["server-side-fallback-2026-07-01"] as Anthropic.Beta.AnthropicBeta[], fallbacks: "default" as const };

function apiError(e: unknown): never {
  if (e instanceof Anthropic.AuthenticationError) throw new BriefingError("The API key was refused.");
  if (e instanceof Anthropic.RateLimitError) throw new BriefingError("Rate limited by the API. It will try again later.");
  if (e instanceof Anthropic.APIError) throw new BriefingError(`API error ${e.status ?? "(network)"}: ${e.message}`);
  throw e;
}

function addUsage(total: Briefing["usage"], u: Anthropic.Beta.BetaUsage | null | undefined) {
  if (!u) return;
  total.input_tokens += (u.input_tokens ?? 0) + (u.cache_read_input_tokens ?? 0) + (u.cache_creation_input_tokens ?? 0);
  total.output_tokens += u.output_tokens ?? 0;
  total.web_searches += u.server_tool_use?.web_search_requests ?? 0;
  total.web_fetches += u.server_tool_use?.web_fetch_requests ?? 0;
}

export async function runBeat(
  opts: { root: string; beat: Beat; map: MapDomain[]; now?: Date; tz?: string },
  client: Anthropic = new Anthropic(),
): Promise<Briefing> {
  const now = opts.now ?? new Date();
  const t = localTime(now, opts.tz);
  const topics = beatTopics(opts.beat, opts.map);
  const lastWeekId = briefingWeeks(opts.root, opts.beat.id).find((w) => w < t.week);
  const lastWeek = lastWeekId ? (readBriefing(opts.root, opts.beat.id, lastWeekId)?.items.map((i) => i.title) ?? []) : [];
  const model = briefModel();
  const usage = { input_tokens: 0, output_tokens: 0, web_searches: 0, web_fetches: 0 };

  // 1. Research: the model searches and reads, and writes notes.
  const messages: Anthropic.Beta.BetaMessageParam[] = [{ role: "user", content: researchPrompt(opts.beat, topics, t.date, lastWeek) }];
  const blocks: Anthropic.Beta.BetaContentBlock[] = [];
  let research: Anthropic.Beta.BetaMessage | null = null;
  for (let turn = 0; turn < 4; turn++) {
    try {
      research = await client.beta.messages
        .stream({
          model,
          max_tokens: 32000,
          ...FALLBACK,
          output_config: { effort: "medium" },
          system: RESEARCH_SYSTEM,
          // "direct" callers keep every search and fetch result in the response, so we can check each link.
          tools: [
            { type: "web_search_20260318", name: "web_search", max_uses: 12, allowed_callers: ["direct"] },
            { type: "web_fetch_20260318", name: "web_fetch", max_uses: 8, allowed_callers: ["direct"] },
          ],
          messages,
        })
        .finalMessage();
    } catch (e) {
      apiError(e);
    }
    addUsage(usage, research.usage);
    blocks.push(...research.content);
    if (research.stop_reason !== "pause_turn") break;
    messages.push({ role: "assistant", content: research.content });
  }
  if (!research) throw new BriefingError("No answer from the model.");
  if (research.stop_reason === "refusal") throw new BriefingError("The model declined this beat.");
  if (research.stop_reason === "pause_turn") throw new BriefingError("The search did not finish.");
  const notes = research.content
    .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
    .map((b) => b.text)
    .join("")
    .trim();
  if (!notes) throw new BriefingError("The model wrote no notes.");
  const seen = collectSources(blocks);

  // 2. Format: a small request turns the notes into JSON. (Web search answers carry citations, which cannot be combined with JSON output in one request.)
  let formatted;
  try {
    formatted = await client.beta.messages.parse({
      model,
      max_tokens: 16000,
      ...FALLBACK,
      output_config: { effort: "low", format: betaJSONSchemaOutputFormat(BRIEFING_JSON_SCHEMA) },
      system: FORMAT_SYSTEM,
      messages: [{ role: "user", content: formatPrompt(notes, seen, topics) }],
    });
  } catch (e) {
    apiError(e);
  }
  addUsage(usage, formatted.usage);
  if (formatted.stop_reason === "refusal") throw new BriefingError("The model declined to format the briefing.");
  if (formatted.stop_reason === "max_tokens" || !formatted.parsed_output) throw new BriefingError("The briefing was cut off.");
  const parsed = FormatSchema.parse(formatted.parsed_output);
  const { items, dropped } = cleanItems(parsed.items, seen, new Set(topics.map((x) => x.id)));
  return {
    beat: opts.beat.id,
    week: t.week,
    generated_at: now.toISOString(),
    model: research.model ?? model,
    usage,
    summary: parsed.summary,
    items,
    keep_up_on: parsed.keep_up_on.slice(0, 3),
    dropped,
  };
}

/** Run a beat, store the briefing or the error, and count the try. */
export async function runAndStore(
  opts: { root: string; beat: Beat; map: MapDomain[]; now?: Date; tz?: string },
  client?: Anthropic,
): Promise<{ ok: true; briefing: Briefing } | { ok: false; error: string }> {
  const now = opts.now ?? new Date();
  const week = localTime(now, opts.tz).week;
  const status = readStatus(opts.root, opts.beat.id, week);
  writeStatus(opts.root, opts.beat.id, { week, tries: status.tries + 1, last_try: now.toISOString(), last_error: null });
  try {
    const briefing = await runBeat({ ...opts, now }, client);
    writeBriefing(opts.root, briefing);
    return { ok: true, briefing };
  } catch (e) {
    const error = e instanceof Error ? e.message : String(e);
    writeStatus(opts.root, opts.beat.id, { week, tries: status.tries + 1, last_try: now.toISOString(), last_error: error });
    return { ok: false, error };
  }
}
