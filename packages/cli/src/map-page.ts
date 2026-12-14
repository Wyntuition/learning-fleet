import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { MapDomain, Node, Profile } from "@learning-fleet/contract";
import { mapCounts, mapEntries, selectTopics, writtenNodeIds } from "@learning-fleet/substrate";

/** Where `learn map --html` writes the review page, relative to the repo root. */
export const MAP_PAGE = "docs/substrate/knowledge-map.html";

const LEVEL = { intro: "i", intermediate: "m", advanced: "a" } as const;

/** One self-contained HTML page that draws the knowledge map, with profile buttons and search. */
export function renderMapPage(map: MapDomain[], profiles: Profile[], nodes: Node[]): string {
  const written = writtenNodeIds(nodes);
  const D = map.map((d) => ({
    id: d.id,
    c: d.code,
    t: d.title,
    s: d.description ?? "",
    x: d.disciplines.map((x) => ({
      c: x.code,
      a: x.augmented || undefined,
      t: x.title,
      id: x.id,
      p: x.topics.map((t) => [t.id, t.title, LEVEL[t.level], t.foundation ? 1 : 0, t.node && written.has(t.node) ? 1 : 0]),
    })),
  }));
  const P = profiles.map((p) => ({
    id: p.id,
    t: p.title,
    s: p.description ?? "",
    d: p.default,
    dm: p.domains,
    ds: p.disciplines,
    n: selectTopics(map, p).length,
  }));
  const c = mapCounts(mapEntries(map), written);
  // "<" escaped so no title can close the script tag.
  const data = JSON.stringify({ D, P }).replace(/</g, "\\u003c");
  const vars: Record<string, string> = {
    TOPICS: String(c.topics),
    WRITTEN: String(c.written),
    DOMAINS: String(map.length),
    DISCIPLINES: String(map.reduce((n, d) => n + d.disciplines.length, 0)),
  };
  return readFileSync(join(import.meta.dir, "map-page.html"), "utf8")
    .replace("/*DATA*/", () => data)
    .replace(/\{\{(\w+)\}\}/g, (_, k: string) => vars[k] ?? "");
}
