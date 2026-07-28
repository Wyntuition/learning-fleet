#!/usr/bin/env bun
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import type { TopicStatus } from "@learning-fleet/contract";
import {
  loadOrCreateState,
  markCurrent,
  markTopic,
  nextNode,
  pathForGoal,
  saveState,
  setGoal,
  topicStatus,
  isComplete,
} from "@learning-fleet/learner";
import { authorTopic, runMaintainScan } from "@learning-fleet/library-builder";
import { loadGoals, loadNodes, repoRoot } from "@learning-fleet/substrate";
import { writeMap } from "@learning-fleet/viz";

const LEARNER = process.env.LEARNER_ID ?? "default";

function usage(): never {
  console.log(`Learn Path CLI (learning-fleet)

Usage:
  bun run learn -- goal list
  bun run learn -- goal set <goal-id>
  bun run learn -- next
  bun run learn -- mark <unread|reading|read|practiced> [node-id]
  bun run learn -- status
  bun run learn -- open [node-id]
  bun run learn -- viz

Library Builder (v1.1+):
  bun run learn -- author <topic> [--url <url>]...
  bun run learn -- maintain [--stale-days N]

Env: LEARNER_ID (default: default)
`);
  process.exit(1);
}

function printNext() {
  const state = loadOrCreateState(LEARNER);
  const node = nextNode(state);
  if (!state.current_goal_id) {
    console.log("No goal set. Run: bun run learn -- goal list");
    return;
  }
  if (!node) {
    console.log(`Goal "${state.current_goal_id}" complete. Nice.`);
    return;
  }
  console.log(`Next: ${node.title}`);
  console.log(`  id:     ${node.id}`);
  console.log(`  primer: ${node.primer_path}`);
  if (node.lab_path) console.log(`  lab:    ${node.lab_path}`);
  console.log(`  status: ${topicStatus(state, node.id)}`);
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length === 0) usage();

  const cmd = args[0];

  if (cmd === "goal") {
    const sub = args[1];
    if (sub === "list") {
      for (const g of loadGoals()) {
        console.log(`${g.id}\n  ${g.title}\n  ${g.description}\n`);
      }
      return;
    }
    if (sub === "set") {
      const id = args[2];
      if (!id) usage();
      const state = setGoal(loadOrCreateState(LEARNER), id);
      saveState(state);
      writeMap(state);
      console.log(`Goal set: ${id}`);
      printNext();
      return;
    }
    usage();
  }

  if (cmd === "next") {
    printNext();
    return;
  }

  if (cmd === "mark") {
    const status = args[1] as TopicStatus;
    const nodeId = args[2];
    let state = loadOrCreateState(LEARNER);
    if (nodeId) {
      state = markTopic(state, nodeId, status);
      saveState(state);
      console.log(`Marked ${nodeId} → ${status}`);
    } else {
      const result = markCurrent(state, status);
      saveState(result.state);
      console.log(`Marked ${result.node.id} → ${status}`);
    }
    writeMap(loadOrCreateState(LEARNER));
    printNext();
    return;
  }

  if (cmd === "status") {
    const state = loadOrCreateState(LEARNER);
    const goals = loadGoals();
    const nodes = loadNodes();
    const goal = goals.find((g) => g.id === state.current_goal_id);
    console.log(`Learner: ${state.id}`);
    console.log(`Goal:    ${goal ? goal.title : "(none)"}`);
    if (!goal) return;
    const path = pathForGoal(goal, nodes);
    let done = 0;
    for (const n of path) {
      const st = topicStatus(state, n.id);
      if (isComplete(st)) done++;
      const mark = isComplete(st) ? "x" : st === "reading" ? "~" : " ";
      console.log(`  [${mark}] ${n.title} (${st})`);
    }
    console.log(`Progress: ${done}/${path.length}`);
    return;
  }

  if (cmd === "open") {
    const state = loadOrCreateState(LEARNER);
    const nodes = loadNodes();
    const id = args[1] ?? nextNode(state)?.id;
    if (!id) {
      console.log("Nothing to open.");
      return;
    }
    const node = nodes.find((n) => n.id === id);
    if (!node) throw new Error(`Unknown node ${id}`);
    const abs = join(repoRoot(), node.primer_path);
    console.log(abs);
    if (process.env.EDITOR) {
      spawnSync(process.env.EDITOR, [abs], { stdio: "inherit" });
    }
    return;
  }

  if (cmd === "viz") {
    const state = loadOrCreateState(LEARNER);
    const out = writeMap(state);
    console.log(`Wrote ${out}`);
    console.log("Open that file in a browser.");
    return;
  }

  if (cmd === "author") {
    const topic = args[1];
    if (!topic) usage();
    const urls: string[] = [];
    for (let i = 2; i < args.length; i++) {
      if (args[i] === "--url" && args[i + 1]) {
        urls.push(args[++i]);
      }
    }
    console.log(`Authoring topic: ${topic}`);
    const result = await authorTopic({ topic, urls });
    console.log(`Research brief: ${result.briefPath}`);
    console.log(`Draft:          ${result.draftPath}`);
    console.log(`Review:         ${result.reviewPath}`);
    console.log(`Verdict:        ${result.review.verdict}`);
    for (const f of result.review.feedback) {
      console.log(`  - [${f.severity}] ${f.issue}`);
    }
    return;
  }

  if (cmd === "maintain") {
    let staleDays = 90;
    for (let i = 1; i < args.length; i++) {
      if (args[i] === "--stale-days" && args[i + 1]) {
        staleDays = Number(args[++i]);
      }
    }
    console.log(`Maintain scan (staleDays=${staleDays})…`);
    const { proposals } = await runMaintainScan({ staleDays });
    console.log(`Wrote ${proposals.length} proposal(s):`);
    for (const p of proposals) console.log(`  ${p}`);
    return;
  }

  usage();
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
