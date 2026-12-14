import { describe, expect, test } from "bun:test";
import { LearnerStateSchema, type Node } from "@learning-fleet/contract";
import { loadMap, loadNodes, loadProfiles, repoRoot } from "@learning-fleet/substrate";
import { dueCards, dueTopics, hiddenTopicIds, isTopicOn, knowledgeView, nextNode, placementCandidates, setTopicOn } from "./index";

const node = (id: string, discipline: string, prerequisites: string[] = []): Node =>
  ({ id, title: id, one_liner: "", tier: 1, level: "intro", prerequisites, related: [], primer_path: `library/${id}.md`, discipline }) as Node;
const NODES = [node("ai.a", "ai"), node("ai.b", "ai", ["ai.a"]), node("sci.a", "science")];
const GOALS = [{ id: "g", title: "G", description: "", target_node_ids: ["ai.b", "sci.a"] }];
const fresh = () => LearnerStateSchema.parse({ id: "t", updated_at: "2026-12-13", current_goal_id: "g" });
const due = (state: ReturnType<typeof fresh>, id: string) => {
  state.topics[id] = { status: "read", sections_read: [], bites_read: [], checks: [], due: "2026-12-01" } as never;
};

describe("turning topics off", () => {
  test("all topics are on by default", () => {
    const s = fresh();
    expect(NODES.every((n) => isTopicOn(s, n))).toBe(true);
    expect(hiddenTopicIds(s, NODES).size).toBe(0);
  });

  test("a shelf that is off turns off every topic on it", () => {
    const s = setTopicOn(fresh(), NODES, ["ai", "science"], { kind: "discipline", id: "ai", on: false });
    expect([...hiddenTopicIds(s, NODES)].sort()).toEqual(["ai.a", "ai.b"]);
    setTopicOn(s, NODES, ["ai", "science"], { kind: "discipline", id: "ai", on: true });
    expect(hiddenTopicIds(s, NODES).size).toBe(0);
  });

  test("one topic can be off; turning it off twice keeps one entry", () => {
    const s = fresh();
    setTopicOn(s, NODES, [], { kind: "topic", id: "sci.a", on: false });
    setTopicOn(s, NODES, [], { kind: "topic", id: "sci.a", on: false });
    expect(s.hidden_topics).toEqual(["sci.a"]);
  });

  test("unknown ids are refused", () => {
    expect(() => setTopicOn(fresh(), NODES, ["ai"], { kind: "discipline", id: "nope", on: false })).toThrow("Unknown shelf");
    expect(() => setTopicOn(fresh(), NODES, ["ai"], { kind: "topic", id: "nope", on: false })).toThrow("Unknown topic");
  });

  test("next topic skips topics that are off", () => {
    const s = fresh();
    expect(nextNode(s, NODES, GOALS)?.id).toBe("ai.a");
    setTopicOn(s, NODES, ["ai", "science"], { kind: "discipline", id: "ai", on: false });
    expect(nextNode(s, NODES, GOALS)?.id).toBe("sci.a");
    setTopicOn(s, NODES, [], { kind: "topic", id: "sci.a", on: false });
    expect(nextNode(s, NODES, GOALS)).toBeNull();
  });

  test("reviews, placement and cards leave out topics that are off; progress is kept", () => {
    const s = fresh();
    due(s, "ai.a");
    due(s, "sci.a");
    setTopicOn(s, NODES, ["ai", "science"], { kind: "discipline", id: "ai", on: false });
    expect(dueTopics(s, NODES, "2026-12-13").map((d) => d.node.id)).toEqual(["sci.a"]);
    expect(placementCandidates(s, NODES).map((n) => n.id)).toEqual(["sci.a"]);
    expect(s.topics["ai.a"].status).toBe("read");
    const card = { due: "2026-12-01", reps: 1, added: "2026-12-01", suspended: false } as never;
    const cards = { deck: { "ai.a:c1": card, "sci.a:c1": card }, own: [] };
    expect(dueCards(cards, "2026-12-13", 30, hiddenTopicIds(s, NODES)).keys).toEqual(["sci.a:c1"]);
  });

  test("knowledge map: a topic that is off is marked and left out of next", () => {
    const root = repoRoot();
    const nodes = loadNodes(root);
    const map = loadMap(root);
    const profiles = loadProfiles(root);
    const s = LearnerStateSchema.parse({ id: "t", updated_at: "2026-12-13" });
    const first = knowledgeView(s, map, profiles, nodes).next[0];
    s.hidden_topics = [first.node_id!];
    const v = knowledgeView(s, map, profiles, nodes);
    expect(v.next.some((t) => t.id === first.id)).toBe(false);
    const again = v.domains.flatMap((d) => d.disciplines.flatMap((x) => x.topics)).find((t) => t.id === first.id);
    expect(again?.off).toBe(true);
  });
});
