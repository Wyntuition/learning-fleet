import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse as parseYaml } from "yaml";
import {
  MapDomainSchema,
  ProfileSchema,
  type Depth,
  type Level,
  type MapDiscipline,
  type MapDomain,
  type MapTopic,
  type Node,
  type Profile,
} from "@learning-fleet/contract";

/**
 * The knowledge map: every field of knowledge, as domains (ISCED-F broad fields)
 * > disciplines (ISCED-F detailed fields) > topics. Data is in library/map/.
 * See docs/substrate/knowledge-map.md.
 */

export interface MapEntry {
  domain: MapDomain;
  discipline: MapDiscipline;
  topic: MapTopic;
}

function readYamlDir<T>(dir: string, parse: (raw: unknown) => T): T[] {
  return readdirSync(dir)
    .filter((f) => f.endsWith(".yaml"))
    .sort()
    .map((f) => {
      try {
        return parse(parseYaml(readFileSync(join(dir, f), "utf8")));
      } catch (e) {
        throw new Error(`${join(dir, f)}: ${(e as Error).message}`);
      }
    });
}

export function loadMap(root: string): MapDomain[] {
  return readYamlDir(join(root, "library/map/domains"), (raw) => MapDomainSchema.parse(raw));
}

export function loadProfiles(root: string): Profile[] {
  return readYamlDir(join(root, "library/map/profiles"), (raw) => ProfileSchema.parse(raw));
}

/** Every topic on the map, with its domain and discipline, in map order. */
export function mapEntries(map: MapDomain[]): MapEntry[] {
  return map.flatMap((domain) =>
    domain.disciplines.flatMap((discipline) => discipline.topics.map((topic) => ({ domain, discipline, topic }))),
  );
}

const LEVEL_RANK: Record<Level, number> = { intro: 1, intermediate: 2, advanced: 3 };
const DEPTH_RANK: Record<Depth, number> = { none: -1, foundations: 0, intro: 1, intermediate: 2, advanced: 3 };

/** The depth a profile asks for in one discipline: discipline beats domain beats default. */
export function depthFor(profile: Profile, domain: MapDomain, discipline: MapDiscipline): Depth {
  return profile.disciplines[discipline.id] ?? profile.domains[domain.id] ?? profile.default;
}

/** True when a topic is in scope at a depth. Foundation topics are in scope at every depth except "none". */
export function inDepth(topic: MapTopic, depth: Depth): boolean {
  if (depth === "none") return false;
  if (topic.foundation) return true;
  return LEVEL_RANK[topic.level] <= DEPTH_RANK[depth];
}

/** The topics a profile selects, in map order. */
export function selectTopics(map: MapDomain[], profile: Profile): MapEntry[] {
  return mapEntries(map).filter((e) => inDepth(e.topic, depthFor(profile, e.domain, e.discipline)));
}

/** Map topic for each node id that the map links. */
export function topicsByNode(map: MapDomain[]): Map<string, MapEntry> {
  const out = new Map<string, MapEntry>();
  for (const e of mapEntries(map)) if (e.topic.node) out.set(e.topic.node, e);
  return out;
}

/**
 * Problems with the map, as plain sentences. Empty when the map is sound.
 * Rules: ids are unique; topic ids start with their discipline id; foundations are intro;
 * every domain has a foundation; every node is on the map exactly once, at its own level;
 * profiles name only known domains and disciplines.
 */
export function checkMap(map: MapDomain[], nodes: Node[], profiles: Profile[] = []): string[] {
  const problems: string[] = [];
  const seen = new Set<string>();
  const once = (kind: string, id: string) => {
    if (seen.has(`${kind}:${id}`)) problems.push(`Duplicate ${kind} id: ${id}`);
    seen.add(`${kind}:${id}`);
  };
  const nodeIds = new Map(nodes.map((n) => [n.id, n]));
  const linked = new Map<string, string>();

  for (const domain of map) {
    once("domain", domain.id);
    if (!domain.disciplines.some((d) => d.topics.some((t) => t.foundation))) {
      problems.push(`Domain ${domain.id} has no foundation topic`);
    }
    for (const discipline of domain.disciplines) {
      once("discipline", discipline.id);
      const codeOk = discipline.augmented
        ? discipline.code.length === 3 && discipline.code.startsWith(domain.code)
        : discipline.code.length === 4 && discipline.code.startsWith(domain.code);
      if (!codeOk) problems.push(`Discipline ${discipline.id} has code ${discipline.code}, which is not in domain ${domain.code}`);
      for (const topic of discipline.topics) {
        once("topic", topic.id);
        if (!topic.id.startsWith(`${discipline.id}.`)) {
          problems.push(`Topic ${topic.id} must start with "${discipline.id}."`);
        }
        if (topic.foundation && topic.level !== "intro") {
          problems.push(`Foundation topic ${topic.id} must be intro, not ${topic.level}`);
        }
        if (topic.node) {
          const node = nodeIds.get(topic.node);
          if (!node) problems.push(`Topic ${topic.id} links unknown node ${topic.node}`);
          else if (node.level !== topic.level) {
            problems.push(`Topic ${topic.id} is ${topic.level} but node ${node.id} is ${node.level}`);
          }
          const other = linked.get(topic.node);
          if (other) problems.push(`Node ${topic.node} is on the map twice: ${other} and ${topic.id}`);
          linked.set(topic.node, topic.id);
        }
      }
    }
  }
  for (const node of nodes) {
    if (!linked.has(node.id)) problems.push(`Node ${node.id} is not on the map`);
  }

  const domainIds = new Set(map.map((d) => d.id));
  const disciplineIds = new Set(map.flatMap((d) => d.disciplines.map((x) => x.id)));
  for (const profile of profiles) {
    once("profile", profile.id);
    for (const id of Object.keys(profile.domains)) {
      if (!domainIds.has(id)) problems.push(`Profile ${profile.id} names unknown domain ${id}`);
    }
    for (const id of Object.keys(profile.disciplines)) {
      if (!disciplineIds.has(id)) problems.push(`Profile ${profile.id} names unknown discipline ${id}`);
    }
  }
  return problems;
}

/** Ids of topic nodes that have a primer. A map topic is written only when its node is in this set. */
export function writtenNodeIds(nodes: Node[]): Set<string> {
  return new Set(nodes.filter((n) => n.primer_path).map((n) => n.id));
}

/** True when the topic links a node that has a primer. A linked node can still be planned. */
export function isWritten(e: MapEntry, written: Set<string>): boolean {
  return !!e.topic.node && written.has(e.topic.node);
}

/** Counts for a set of map entries: total, written (node with a primer), and by level. */
export function mapCounts(entries: MapEntry[], written: Set<string>) {
  return {
    topics: entries.length,
    linked: entries.filter((e) => e.topic.node).length,
    written: entries.filter((e) => isWritten(e, written)).length,
    foundations: entries.filter((e) => e.topic.foundation).length,
    intro: entries.filter((e) => e.topic.level === "intro").length,
    intermediate: entries.filter((e) => e.topic.level === "intermediate").length,
    advanced: entries.filter((e) => e.topic.level === "advanced").length,
  };
}
