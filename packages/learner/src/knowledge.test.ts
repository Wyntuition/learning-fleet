import { describe, expect, test } from "bun:test";
import { LearnerStateSchema, TopicStateSchema } from "@learning-fleet/contract";
import { loadMap, loadNodes, loadProfiles, repoRoot } from "@learning-fleet/substrate";
import { knowledgeView } from "./index";

const root = repoRoot();
const map = loadMap(root);
const profiles = loadProfiles(root);
const nodes = loadNodes(root);
const fresh = () => LearnerStateSchema.parse({ id: "t", updated_at: "2026-12-12" });

describe("knowledgeView", () => {
  test("defaults to foundations and counts written and read topics", () => {
    const v = knowledgeView(fresh(), map, profiles, nodes);
    expect(v.profile.id).toBe("foundations");
    expect(v.summary.topics).toBe(v.summary.foundations.topics);
    const written = new Set(nodes.filter((n) => n.primer_path).map((n) => n.id));
    const foundationsWritten = map.flatMap((d) => d.disciplines.flatMap((x) => x.topics)).filter((t) => t.foundation && t.node && written.has(t.node)).length;
    expect(v.summary.written).toBe(foundationsWritten);
    expect(v.summary.read).toBe(0);
    expect(v.profiles[0].id).toBe("foundations");
  });

  test("an unknown saved profile falls back to foundations", () => {
    const state = { ...fresh(), map_profile: "gone" };
    expect(knowledgeView(state, map, profiles, nodes).profile.id).toBe("foundations");
  });

  test("next lists unread written foundations, and drops a topic once read", () => {
    const state = fresh();
    const before = knowledgeView(state, map, profiles, nodes).next;
    expect(before.length).toBe(Math.min(5, knowledgeView(state, map, profiles, nodes).summary.written));
    expect(before.every((t) => t.foundation && t.primer_path)).toBe(true);
    const first = before[0];
    state.topics[first.node_id!] = TopicStateSchema.parse({ status: "read" });
    const v = knowledgeView(state, map, profiles, nodes);
    expect(v.next.map((t) => t.id)).not.toContain(first.id);
    expect(v.summary.read).toBe(1);
  });

  test("a profile changes which topics are selected", () => {
    const v = knowledgeView(fresh(), map, profiles, nodes, "ai-builder");
    const ai = v.domains.find((d) => d.id === "ict")!.disciplines.find((d) => d.id === "artificial-intelligence")!;
    expect(ai.topics.every((t) => t.selected)).toBe(true);
    const law = v.domains.find((d) => d.id === "business-and-law")!.disciplines.find((d) => d.id === "law")!;
    expect(law.topics.filter((t) => t.selected).map((t) => t.id)).toEqual(["law.how-law-works"]);
  });
});
