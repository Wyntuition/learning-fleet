import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse as parseYaml } from "yaml";
import {
  DisciplineSchema,
  GoalSchema,
  NodeSchema,
  type Discipline,
  type Goal,
  type Node,
} from "@learning-fleet/contract";

export function repoRoot(from = import.meta.dir): string {
  // packages/substrate/src → repo root
  return join(from, "../../..");
}

export function loadNodes(root = repoRoot()): Node[] {
  const dir = join(root, "library/substrate/nodes");
  const files = readdirSync(dir).filter((f) => f.endsWith(".yaml"));
  return files.map((f) => {
    const raw = parseYaml(readFileSync(join(dir, f), "utf8"));
    return NodeSchema.parse(raw);
  });
}

export function loadGoals(root = repoRoot()): Goal[] {
  const dir = join(root, "library/goals");
  const files = readdirSync(dir).filter((f) => f.endsWith(".yaml"));
  return files.map((f) => {
    const raw = parseYaml(readFileSync(join(dir, f), "utf8"));
    return GoalSchema.parse(raw);
  });
}

export function loadDisciplines(root = repoRoot()): Discipline[] {
  const dir = join(root, "library/substrate/disciplines");
  const files = readdirSync(dir).filter((f) => f.endsWith(".yaml"));
  return files.map((f) => DisciplineSchema.parse(parseYaml(readFileSync(join(dir, f), "utf8"))));
}

/** Nodes grouped by discipline, in discipline-file order, then tier. */
export function shelves(
  nodes: Node[],
  disciplines: Discipline[],
): Array<{ discipline: Discipline; tiers: Array<{ tier: 1 | 2 | 3 | 4; label: string; nodes: Node[] }> }> {
  return disciplines
    .map((discipline) => ({
      discipline,
      tiers: ([1, 2, 3, 4] as const).map((tier) => ({
        tier,
        label: discipline.tiers[tier],
        nodes: nodes
          .filter((n) => n.discipline === discipline.id && n.tier === tier)
          .sort((a, b) => a.title.localeCompare(b.title)),
      })),
    }))
    .filter((s) => s.tiers.some((t) => t.nodes.length > 0));
}

export function nodeById(nodes: Node[]): Map<string, Node> {
  return new Map(nodes.map((n) => [n.id, n]));
}

/** Topological order of nodes needed for target ids (includes transitive prereqs). */
export function buildPath(nodes: Node[], targetIds: string[]): Node[] {
  const byId = nodeById(nodes);
  const needed = new Set<string>();

  function visit(id: string) {
    if (needed.has(id)) return;
    const node = byId.get(id);
    if (!node) throw new Error(`Unknown node id: ${id}`);
    for (const pre of node.prerequisites) visit(pre);
    needed.add(id);
  }

  for (const id of targetIds) visit(id);

  const selected = nodes.filter((n) => needed.has(n.id));
  const remaining = new Set(selected.map((n) => n.id));
  const result: Node[] = [];

  while (remaining.size > 0) {
    const ready = selected.filter(
      (n) =>
        remaining.has(n.id) &&
        n.prerequisites.every((p) => !needed.has(p) || !remaining.has(p)),
    );
    // Prefer lower tier, then title
    ready.sort((a, b) => a.tier - b.tier || a.title.localeCompare(b.title));
    if (ready.length === 0) {
      throw new Error("Cycle detected in prerequisites");
    }
    for (const n of ready) {
      remaining.delete(n.id);
      result.push(n);
    }
  }

  return result;
}
export * from "./map";
