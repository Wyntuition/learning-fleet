import type { LearnerState, Node } from "@learning-fleet/contract";

/**
 * A learner can turn off a whole shelf (discipline) or single topics.
 * A topic that is off leaves Today, the next topic, reviews, cards and the
 * topic lists. Progress on it is kept, and it can still be opened and read.
 */
export function isTopicOn(state: LearnerState, node: Pick<Node, "id" | "discipline">): boolean {
  if (node.discipline && state.hidden_disciplines.includes(node.discipline)) return false;
  return !state.hidden_topics.includes(node.id);
}

/** Ids of every topic that is off for this learner. */
export function hiddenTopicIds(state: LearnerState, nodes: Node[]): Set<string> {
  return new Set(nodes.filter((n) => !isTopicOn(state, n)).map((n) => n.id));
}

/** Turn a shelf or one topic on or off. Unknown ids throw. */
export function setTopicOn(
  state: LearnerState,
  nodes: Node[],
  disciplineIds: string[],
  target: { kind: "discipline" | "topic"; id: string; on: boolean },
): LearnerState {
  const known = target.kind === "discipline" ? disciplineIds.includes(target.id) : nodes.some((n) => n.id === target.id);
  if (!known) throw new Error(`Unknown ${target.kind === "discipline" ? "shelf" : "topic"}: ${target.id}`);
  const key = target.kind === "discipline" ? "hidden_disciplines" : "hidden_topics";
  const rest = state[key].filter((x) => x !== target.id);
  state[key] = target.on ? rest : [...rest, target.id].sort();
  return state;
}
