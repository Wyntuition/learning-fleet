import type { LearnerState, Level, MapDomain, Node, Profile } from "@learning-fleet/contract";
import { depthFor, inDepth } from "@learning-fleet/substrate";
import { isComplete, topicStatus } from "./index";
import { masteryView, type MasteryView } from "./retention";
import { isTopicOn } from "./visibility";

/** Profile used when the learner has not chosen one, or chose one that no longer exists. */
export const DEFAULT_PROFILE = "foundations";

export interface KnowledgeTopic {
  id: string;
  title: string;
  level: Level;
  foundation: boolean;
  /** In the chosen profile. */
  selected: boolean;
  /** Written topics only. */
  node_id: string | null;
  primer_path: string | null;
  status: string | null;
  mastery: MasteryView | null;
  /** The learner turned this topic (or its shelf) off. It is left out of "next". */
  off: boolean;
}

export interface KnowledgeCounts {
  topics: number;
  written: number;
  read: number;
}

export interface KnowledgeView {
  profile: { id: string; title: string; description: string };
  profiles: Array<{ id: string; title: string; description: string; topics: number }>;
  /** Counts over the selected topics. */
  summary: KnowledgeCounts & { foundations: KnowledgeCounts };
  domains: Array<{
    code: string;
    id: string;
    title: string;
    summary: KnowledgeCounts;
    disciplines: Array<{ id: string; title: string; topics: KnowledgeTopic[] }>;
  }>;
  /** Written, unread topics to start next. */
  next: KnowledgeTopic[];
}

const LEVEL_RANK: Record<Level, number> = { intro: 1, intermediate: 2, advanced: 3 };

function count(topics: KnowledgeTopic[]): KnowledgeCounts {
  return {
    topics: topics.length,
    written: topics.filter((t) => t.node_id).length,
    read: topics.filter((t) => t.status && isComplete(t.status as never)).length,
  };
}

export function chosenProfile(profiles: Profile[], id: string | undefined): Profile {
  const found = profiles.find((p) => p.id === id) ?? profiles.find((p) => p.id === DEFAULT_PROFILE) ?? profiles[0];
  if (!found) throw new Error("No knowledge-map profiles in library/map/profiles");
  return found;
}

/** The knowledge map as one learner sees it: chosen profile, progress, and what to read next. */
export function knowledgeView(
  state: LearnerState,
  map: MapDomain[],
  profiles: Profile[],
  nodes: Node[],
  profileId: string | undefined = state.map_profile,
  /** How many "next" topics to list (Today's foundations reminder asks for all). */
  nextCount = 5,
): KnowledgeView {
  const profile = chosenProfile(profiles, profileId);
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const order: KnowledgeTopic[] = [];

  const domains = map.map((domain) => {
    const disciplines = domain.disciplines.map((discipline) => {
      const depth = depthFor(profile, domain, discipline);
      const topics = discipline.topics.map((t): KnowledgeTopic => {
        const node = t.node ? byId.get(t.node) : undefined;
        const written = !!node?.primer_path;
        const topic: KnowledgeTopic = {
          id: t.id,
          title: t.title,
          level: t.level,
          foundation: t.foundation,
          selected: inDepth(t, depth),
          node_id: written ? node!.id : null,
          primer_path: written ? node!.primer_path! : null,
          status: written ? topicStatus(state, node!.id) : null,
          mastery: written ? masteryView(state.topics[node!.id]) : null,
          off: !!node && !isTopicOn(state, node),
        };
        order.push(topic);
        return topic;
      });
      return { id: discipline.id, title: discipline.title, topics };
    });
    const selected = disciplines.flatMap((d) => d.topics).filter((t) => t.selected);
    return { code: domain.code, id: domain.id, title: domain.title, summary: count(selected), disciplines };
  });

  const selected = order.filter((t) => t.selected);
  const prereqsRead = (t: KnowledgeTopic) =>
    (byId.get(t.node_id!)?.prerequisites ?? []).every((p) => isComplete(topicStatus(state, p)));
  const next = selected
    .map((t, i) => ({ t, i }))
    .filter(({ t }) => t.node_id && !t.off && !isComplete(t.status as never))
    .sort(
      (a, b) =>
        Number(b.t.foundation) - Number(a.t.foundation) ||
        LEVEL_RANK[a.t.level] - LEVEL_RANK[b.t.level] ||
        Number(prereqsRead(b.t)) - Number(prereqsRead(a.t)) ||
        a.i - b.i,
    )
    .slice(0, nextCount)
    .map(({ t }) => t);

  return {
    profile: { id: profile.id, title: profile.title, description: profile.description ?? "" },
    profiles: profiles
      .map((p) => ({
      id: p.id,
      title: p.title,
      description: p.description ?? "",
      topics: map.reduce(
        (n, d) => n + d.disciplines.reduce((m, x) => m + x.topics.filter((t) => inDepth(t, depthFor(p, d, x))).length, 0),
        0,
      ),
    }))
      .sort((a, b) => a.topics - b.topics),
    summary: { ...count(selected), foundations: count(order.filter((t) => t.foundation)) },
    domains,
    next,
  };
}
