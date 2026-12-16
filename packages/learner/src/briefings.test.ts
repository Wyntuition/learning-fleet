import { describe, expect, test } from "bun:test";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type Anthropic from "@anthropic-ai/sdk";
import { loadMap, repoRoot } from "@learning-fleet/substrate";
import {
  beatsDue,
  beatTopics,
  checkBeats,
  cleanItems,
  collectSources,
  isoWeek,
  loadBeats,
  localTime,
  MAX_TRIES,
  normalizeUrl,
  pastRunTime,
  readBriefing,
  readStatus,
  runAndStore,
  writeBriefing,
  writeSettings,
  writeStatus,
  type Beat,
  type Briefing,
  type BriefingItem,
} from "./briefings";

const root = repoRoot();
const map = loadMap(root);
const TZ = "America/New_York";

function tmpRoot() {
  return mkdtempSync(join(tmpdir(), "briefings-"));
}

const beat: Beat = {
  id: "ai-engineering",
  title: "AI engineering",
  scope: "Agents and tools.",
  map: { disciplines: ["ai-engineering"], topics: [] },
  sources: ["Some blog"],
};

function briefing(week: string, beatId = beat.id): Briefing {
  return {
    beat: beatId,
    week,
    generated_at: "2026-12-14T11:00:00Z",
    model: "m",
    usage: { input_tokens: 0, output_tokens: 0, web_searches: 0, web_fetches: 0 },
    summary: "s",
    items: [],
    keep_up_on: [],
    dropped: 0,
  };
}

describe("beats", () => {
  test("the beats in the library are valid and on the map", () => {
    const beats = loadBeats(root);
    expect(beats.length).toBeGreaterThanOrEqual(4);
    expect(checkBeats(beats, map)).toEqual([]);
  });

  test("a beat with a link that is not on the map is a problem", () => {
    const bad = { ...beat, id: "x", map: { disciplines: ["no-such-discipline"], topics: ["no.such-topic"] } };
    const empty = { ...beat, id: "y", map: { disciplines: [], topics: [] } };
    const problems = checkBeats([bad, empty], map);
    expect(problems.some((p) => p.includes("no-such-discipline"))).toBe(true);
    expect(problems.some((p) => p.includes("no.such-topic"))).toBe(true);
    expect(problems.some((p) => p.includes("beat y: links no map"))).toBe(true);
  });

  test("beat topics are the topics of its disciplines", () => {
    const topics = beatTopics(beat, map);
    expect(topics.length).toBeGreaterThan(5);
    expect(topics.every((t) => t.id.startsWith("ai-engineering."))).toBe(true);
  });
});

describe("time", () => {
  test("ISO weeks", () => {
    expect(isoWeek("2026-12-14")).toBe("2026-W51");
    expect(isoWeek("2026-12-20")).toBe("2026-W51");
    expect(isoWeek("2027-01-01")).toBe("2026-W53");
    expect(isoWeek("2027-01-04")).toBe("2027-W01");
    expect(isoWeek("2024-12-30")).toBe("2025-W01");
  });

  test("run time is Monday 06:00 in the briefing time zone", () => {
    // Sunday 2026-12-13 23:00 in New York
    expect(pastRunTime(localTime(new Date("2026-12-14T04:00:00Z"), TZ))).toBe(true); // still last week: Sunday is past last Monday
    const sunday = localTime(new Date("2026-12-14T04:00:00Z"), TZ);
    expect(sunday.weekday).toBe(7);
    expect(sunday.week).toBe("2026-W50");
    const early = localTime(new Date("2026-12-14T10:59:00Z"), TZ); // Monday 05:59
    expect(early).toMatchObject({ weekday: 1, hour: 5, week: "2026-W51" });
    expect(pastRunTime(early)).toBe(false);
    const six = localTime(new Date("2026-12-14T11:00:00Z"), TZ); // Monday 06:00
    expect(pastRunTime(six)).toBe(true);
  });
});

describe("which beats are due", () => {
  test("only on beats past run time with no briefing and fewer than 3 tries", () => {
    const r = tmpRoot();
    try {
      const other = { ...beat, id: "other" };
      const off = { ...beat, id: "off" };
      writeSettings(r, { off: ["off"] });
      const monday559 = new Date("2026-12-14T10:59:00Z");
      const monday6 = new Date("2026-12-14T11:00:00Z");
      expect(beatsDue(r, [beat, other, off], monday559, TZ)).toEqual([]);
      expect(beatsDue(r, [beat, other, off], monday6, TZ).map((b) => b.id)).toEqual(["ai-engineering", "other"]);
      writeBriefing(r, briefing("2026-W51"));
      writeStatus(r, "other", { week: "2026-W51", tries: MAX_TRIES, last_try: null, last_error: "boom" });
      expect(beatsDue(r, [beat, other, off], monday6, TZ)).toEqual([]);
      // Next week: tries start again; last week's briefing does not count.
      expect(beatsDue(r, [beat, other], new Date("2026-12-21T12:00:00Z"), TZ).map((b) => b.id)).toEqual(["ai-engineering", "other"]);
    } finally {
      rmSync(r, { recursive: true, force: true });
    }
  });
});

describe("sources", () => {
  test("normalizeUrl ignores hash, tracking params, www and trailing slash", () => {
    expect(normalizeUrl("https://www.Example.com/a/?utm_source=x#top")).toBe("example.com/a");
    expect(normalizeUrl("https://example.com/a?id=2")).toBe("example.com/a?id=2");
    expect(normalizeUrl("javascript:alert(1)")).toBeNull();
    expect(normalizeUrl("not a url")).toBeNull();
  });

  test("collectSources reads search and fetch results, not errors", () => {
    const blocks = [
      {
        type: "web_search_tool_result",
        tool_use_id: "a",
        content: [
          { type: "web_search_result", url: "https://a.com/x", title: "A", page_age: "2 days ago", encrypted_content: "" },
          { type: "web_search_result", url: "https://b.com/y/", title: "B", page_age: null, encrypted_content: "" },
        ],
      },
      { type: "web_search_tool_result", tool_use_id: "b", content: { type: "web_search_tool_result_error", error_code: "max_uses_exceeded" } },
      {
        type: "web_fetch_tool_result",
        tool_use_id: "c",
        content: { type: "web_fetch_result", url: "https://c.com/z", retrieved_at: null, content: { type: "document", title: "C", citations: null, source: { type: "text", media_type: "text/plain", data: "" } } },
      },
    ] as unknown as Anthropic.Beta.BetaContentBlock[];
    const seen = collectSources(blocks);
    expect([...seen.keys()].sort()).toEqual(["a.com/x", "b.com/y", "c.com/z"]);
    expect(seen.get("c.com/z")?.title).toBe("C");
  });

  test("cleanItems drops unchecked links, items without a checked link, and unknown topics", () => {
    const seen = new Map([["a.com/x", { url: "https://a.com/x", title: "A", page_age: null }]]);
    const item = (title: string, urls: string[], topics: string[]): BriefingItem => ({
      title,
      what_happened: "w",
      why_it_matters: "y",
      action: "read",
      confidence: "confirmed",
      sources: urls.map((url) => ({ url, title: url, published: "" })),
      map_topics: topics,
    });
    const { items, dropped } = cleanItems(
      [item("ok", ["https://a.com/x/", "https://made-up.com/1"], ["t.one", "t.unknown"]), item("made up", ["https://made-up.com/2"], [])],
      seen,
      new Set(["t.one"]),
    );
    expect(dropped).toBe(1);
    expect(items).toHaveLength(1);
    expect(items[0].sources.map((s) => s.url)).toEqual(["https://a.com/x/"]);
    expect(items[0].map_topics).toEqual(["t.one"]);
  });
});

/** A client that answers like the API: research with search results, then the JSON. */
function fakeClient(opts: { pause?: boolean; fail?: boolean } = {}) {
  const calls: { stream: unknown[]; parse: unknown[] } = { stream: [], parse: [] };
  const search = {
    type: "web_search_tool_result",
    tool_use_id: "s1",
    content: [{ type: "web_search_result", url: "https://real.example/news", title: "Real news", page_age: "1 day ago", encrypted_content: "" }],
  };
  const usage = { input_tokens: 100, output_tokens: 50, cache_read_input_tokens: 0, cache_creation_input_tokens: 0, server_tool_use: { web_search_requests: 2, web_fetch_requests: 1 } };
  let streamCalls = 0;
  const client = {
    beta: {
      messages: {
        stream(params: unknown) {
          calls.stream.push(JSON.parse(JSON.stringify(params)));
          streamCalls++;
          return {
            finalMessage: async () => {
              if (opts.fail) throw new Error("network down");
              if (opts.pause && streamCalls === 1) return { model: "claude-opus-5-5", stop_reason: "pause_turn", content: [search], usage };
              return { model: "claude-opus-5-5", stop_reason: "end_turn", content: [search, { type: "text", text: "Notes: Real news happened." }], usage };
            },
          };
        },
        async parse(params: unknown) {
          calls.parse.push(params);
          return {
            stop_reason: "end_turn",
            usage,
            parsed_output: {
              summary: "A week.",
              items: [
                {
                  title: "Real news",
                  what_happened: "It happened.",
                  why_it_matters: "It matters.",
                  action: "Read",
                  confidence: "confirmed",
                  sources: [{ url: "https://real.example/news", title: "Real news", published: "2026-12-13" }],
                  map_topics: ["ai-engineering.evaluation-and-testing", "made.up"],
                },
                {
                  title: "Invented",
                  what_happened: "x",
                  why_it_matters: "y",
                  action: "know",
                  confidence: "early",
                  sources: [{ url: "https://invented.example/", title: "No", published: "" }],
                  map_topics: [],
                },
              ],
              keep_up_on: [{ title: "Evals", why: "They change." }],
            },
          };
        },
      },
    },
  };
  return { client: client as unknown as Anthropic, calls };
}

describe("runAndStore", () => {
  const now = new Date("2026-12-14T12:00:00Z");

  test("stores a checked briefing with usage", async () => {
    const r = tmpRoot();
    try {
      writeBriefing(r, { ...briefing("2026-W50"), items: [{ title: "Last week thing", what_happened: "", why_it_matters: "", action: "know", confidence: "early", sources: [], map_topics: [] }] });
      const { client, calls } = fakeClient({ pause: true });
      const out = await runAndStore({ root: r, beat, map, now, tz: TZ }, client);
      expect(out.ok).toBe(true);
      const b = readBriefing(r, beat.id, "2026-W51")!;
      expect(b.items.map((i) => i.title)).toEqual(["Real news"]);
      expect(b.items[0].action).toBe("read");
      expect(b.items[0].map_topics).toEqual(["ai-engineering.evaluation-and-testing"]);
      expect(b.dropped).toBe(1);
      // pause_turn: the research request is sent again with the paused content
      expect(calls.stream).toHaveLength(2);
      expect(b.usage).toEqual({ input_tokens: 300, output_tokens: 150, web_searches: 6, web_fetches: 3 });
      const first = calls.stream[0] as { messages: { content: string }[]; tools: { type: string }[] };
      expect(first.messages[0].content).toContain("Last week thing");
      expect(first.messages[0].content).toContain("Today is 2026-12-14");
      expect(first.tools.map((t) => t.type)).toEqual(["web_search_20260318", "web_fetch_20260318"]);
      expect(readStatus(r, beat.id, "2026-W51")).toMatchObject({ tries: 1, last_error: null });
    } finally {
      rmSync(r, { recursive: true, force: true });
    }
  });

  test("a failure is stored and counts as a try", async () => {
    const r = tmpRoot();
    try {
      const { client } = fakeClient({ fail: true });
      const out = await runAndStore({ root: r, beat, map, now, tz: TZ }, client);
      expect(out.ok).toBe(false);
      expect(readBriefing(r, beat.id, "2026-W51")).toBeNull();
      expect(readStatus(r, beat.id, "2026-W51")).toMatchObject({ tries: 1, last_error: "network down" });
    } finally {
      rmSync(r, { recursive: true, force: true });
    }
  });
});
