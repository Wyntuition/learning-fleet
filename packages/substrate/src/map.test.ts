import { describe, expect, test } from "bun:test";
import type { MapDomain, Node, Profile } from "@learning-fleet/contract";
import { checkMap, writtenNodeIds, loadMap, loadNodes, loadProfiles, mapCounts, mapEntries, repoRoot, selectTopics } from "./index";

const root = repoRoot();

describe("knowledge map", () => {
  const map = loadMap(root);
  const nodes = loadNodes(root);
  const profiles = loadProfiles(root);

  test("map, nodes and profiles have no problems", () => {
    expect(checkMap(map, nodes, profiles)).toEqual([]);
  });

  test("has all 11 ISCED-F broad fields and links every written topic", () => {
    expect(map.map((d) => d.code)).toEqual(["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "10"]);
    const counts = mapCounts(mapEntries(map), writtenNodeIds(nodes));
    expect(counts.linked).toBe(nodes.length);
    expect(counts.written).toBe(nodes.filter((n) => n.primer_path).length);
    expect(counts.topics).toBeGreaterThan(300);
  });

  test("foundations profile is a small set from every domain", () => {
    const picked = selectTopics(map, profiles.find((p) => p.id === "foundations")!);
    expect(picked.every((e) => e.topic.foundation)).toBe(true);
    expect(new Set(picked.map((e) => e.domain.id)).size).toBe(11);
    expect(picked.length).toBeGreaterThanOrEqual(30);
    expect(picked.length).toBeLessThanOrEqual(60);
  });

  test("everything profile selects the whole map", () => {
    const picked = selectTopics(map, profiles.find((p) => p.id === "everything")!);
    expect(picked.length).toBe(mapEntries(map).length);
  });

  test("discipline depth beats domain depth beats default", () => {
    const builder = profiles.find((p) => p.id === "ai-builder")!;
    const picked = selectTopics(map, builder);
    const levels = (discipline: string) => new Set(picked.filter((e) => e.discipline.id === discipline).map((e) => e.topic.level));
    expect(levels("artificial-intelligence").has("advanced")).toBe(true);
    expect(levels("databases-and-networks").has("advanced")).toBe(false);
    expect(levels("databases-and-networks").has("intermediate")).toBe(true);
    expect(levels("law")).toEqual(new Set(["intro"]));
  });
});

describe("checkMap", () => {
  const node: Node = { id: "s.a", title: "A", tier: 1, level: "intro", prerequisites: [], related: [], discipline: "s" };
  const domain = (topics: MapDomain["disciplines"][number]["topics"]): MapDomain => ({
    code: "05",
    id: "natural-sciences",
    title: "N",
    disciplines: [{ code: "0533", augmented: false, id: "physics", title: "Physics", topics }],
  });

  test("reports unlinked nodes, level mismatch, bad foundations and bad ids", () => {
    const problems = checkMap(
      [
        domain([
          { id: "physics.x", title: "X", level: "intermediate", foundation: true },
          { id: "other.y", title: "Y", level: "advanced", foundation: false, node: "s.a" },
        ]),
      ],
      [node, { ...node, id: "s.b" }],
    );
    expect(problems).toContain("Foundation topic physics.x must be intro, not intermediate");
    expect(problems).toContain('Topic other.y must start with "physics."');
    expect(problems).toContain("Topic other.y is advanced but node s.a is intro");
    expect(problems).toContain("Node s.b is not on the map");
  });

  test("reports a profile that names an unknown discipline", () => {
    const profile: Profile = { id: "p", title: "P", default: "intro", domains: {}, disciplines: { nope: "advanced" } };
    const problems = checkMap([domain([{ id: "physics.x", title: "X", level: "intro", foundation: true }])], [], [profile]);
    expect(problems).toEqual(["Profile p names unknown discipline nope"]);
  });
});
