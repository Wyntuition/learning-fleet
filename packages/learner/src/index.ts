import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { parse as parseYaml, stringify as stringifyYaml } from "yaml";
import {
  LearnerStateSchema,
  TopicStatusSchema,
  type Goal,
  type LearnerState,
  type Node,
  type TopicStatus,
} from "@learning-fleet/contract";
import { buildPath, loadGoals, loadNodes, repoRoot } from "@learning-fleet/substrate";
import { emptyTopic, localToday, scheduleFirstReview } from "./retention";
import { isTopicOn } from "./visibility";

export * from "./retention";
export * from "./plan";
export * from "./primers";
export * from "./cards";
export * from "./teachback";
export * from "./teachback-grade";
export * from "./visibility";
export * from "./briefings";

export function learnerDir(learnerId: string, root = repoRoot()): string {
  return join(root, "learners", learnerId);
}

export function statePath(learnerId: string, root = repoRoot()): string {
  return join(learnerDir(learnerId, root), "state.yaml");
}

export function loadOrCreateState(
  learnerId: string,
  root = repoRoot(),
): LearnerState {
  const path = statePath(learnerId, root);
  if (!existsSync(path)) {
    return LearnerStateSchema.parse({
      id: learnerId,
      updated_at: new Date().toISOString(),
      current_goal_id: null,
      topics: {},
    });
  }
  return LearnerStateSchema.parse(parseYaml(readFileSync(path, "utf8")));
}

export function saveState(state: LearnerState, root = repoRoot()): void {
  const path = statePath(state.id, root);
  mkdirSync(dirname(path), { recursive: true });
  state.updated_at = new Date().toISOString();
  writeFileSync(path, stringifyYaml(state));
}

export function topicStatus(state: LearnerState, nodeId: string): TopicStatus {
  return state.topics[nodeId]?.status ?? "unread";
}

export function isComplete(status: TopicStatus): boolean {
  return status === "read" || status === "practiced";
}

export function pathForGoal(
  goal: Goal,
  nodes: Node[] = loadNodes(),
): Node[] {
  return buildPath(nodes, goal.target_node_ids);
}

export function nextNode(
  state: LearnerState,
  nodes: Node[] = loadNodes(),
  goals: Goal[] = loadGoals(),
): Node | null {
  if (!state.current_goal_id) return null;
  const goal = goals.find((g) => g.id === state.current_goal_id);
  if (!goal) throw new Error(`Unknown goal: ${state.current_goal_id}`);
  const path = pathForGoal(goal, nodes);
  return path.find((n) => isTopicOn(state, n) && !isComplete(topicStatus(state, n.id))) ?? null;
}

export function setGoal(
  state: LearnerState,
  goalId: string,
  goals: Goal[] = loadGoals(),
): LearnerState {
  const goal = goals.find((g) => g.id === goalId);
  if (!goal) throw new Error(`Unknown goal: ${goalId}. Run: learn goal list`);
  state.current_goal_id = goalId;
  return state;
}

export function markTopic(
  state: LearnerState,
  nodeId: string,
  status: TopicStatus,
  nodes: Node[] = loadNodes(),
): LearnerState {
  TopicStatusSchema.parse(status);
  if (!nodes.some((n) => n.id === nodeId)) {
    throw new Error(`Unknown node: ${nodeId}`);
  }
  const now = localToday();
  const prev = state.topics[nodeId] ?? emptyTopic();
  const next = {
    ...prev,
    status,
    last_read:
      status === "read" || status === "practiced" || status === "reading"
        ? now
        : prev.last_read,
    last_practiced: status === "practiced" ? now : prev.last_practiced,
  };
  if (isComplete(status)) scheduleFirstReview(next, now, state.review_plan);
  state.topics[nodeId] = next;
  return state;
}

export function markCurrent(
  state: LearnerState,
  status: TopicStatus,
  nodes: Node[] = loadNodes(),
  goals: Goal[] = loadGoals(),
): { state: LearnerState; node: Node } {
  const node = nextNode(state, nodes, goals);
  if (!node) throw new Error("No current next topic — set a goal or path is complete");
  markTopic(state, node.id, status, nodes);
  return { state, node };
}
export * from "./knowledge";
