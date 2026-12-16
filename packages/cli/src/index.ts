#!/usr/bin/env bun
import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import {
  DocStatusSchema,
  DocTypeSchema,
  ReviewPlanSchema,
  ReviewScopeSchema,
  type TopicStatus,
} from "@learning-fleet/contract";
import {
  checkLibrary,
  collectGlossary,
  describeSchema,
  recordReview,
  searchLibrary,
  todayIso,
  type LibraryReport,
  libraryCoverage,
  type TopicCoverageRow,
} from "@learning-fleet/doc-check";
import {
  addNote,
  changedTopics,
  docInfo,
  dueTopics,
  isComplete,
  isOverconfident,
  lastQuiz,
  learnerFindings,
  loadOrCreateState,
  localToday,
  markCurrent,
  markSectionRead,
  markTopic,
  mastery,
  nextNode,
  pathForGoal,
  placementCandidates,
  placementQuestions,
  planSession,
  primerInfo,
  questionPrompt,
  resolveNote,
  saveState,
  selectQuestions,
  setGoal,
  topicStatus,
  troubleQuestions,
  changeReviewPlan,
  DEFAULT_PLAN,
  FIXED_PRESET_DAYS,
  loadCards,
  saveCards,
} from "@learning-fleet/learner";
import { authorTopic, runMaintainScan } from "@learning-fleet/library-builder";
import {
  checkMap,
  loadGoals,
  loadMap,
  loadNodes,
  loadProfiles,
  mapCounts,
  writtenNodeIds,
  mapEntries,
  repoRoot,
  selectTopics,
  type MapEntry,
} from "@learning-fleet/substrate";
import { writeMap } from "@learning-fleet/viz";
import { MAP_PAGE, renderMapPage } from "./map-page";
import { interleave, questionsFor, recordSession, runSession } from "./quiz";
import { teachbackCommand } from "./teachback";
import { briefCommand } from "./brief";
import { checkBeats, loadBeats } from "@learning-fleet/learner";

const LEARNER = process.env.LEARNER_ID ?? "default";

function usage(): never {
  console.log(`Learn Path CLI (learning-fleet)

Usage:
  bun run learn -- goal list
  bun run learn -- goal set <goal-id>
  bun run learn -- next
  bun run learn -- mark <unread|reading|read|practiced> [node-id]
  bun run learn -- quiz [node-id] [--pretest] [--max N]
  bun run learn -- review [--start] [--per-topic N] [--max-topics N]
  bun run learn -- teachback [node-id] [--list] [--part ID | --all] [--file PATH] [--ai]   explain from memory, then rate idea by idea
  bun run learn -- review-plan [growing | fixed [5,14]]   show or set how reviews are spaced
  bun run learn -- placement [--per-topic N]     test out of topics on your goal path
  bun run learn -- session [--minutes N]         plan a session that fits your time
  bun run learn -- read [node-id] ["<section>"] [--undo]   list or tick off sections
  bun run learn -- notes [--all] | notes add <path> --note TEXT [--section S] [--quote Q] | notes resolve <id>
  bun run learn -- status
  bun run learn -- open [node-id]
  bun run learn -- viz

Knowledge docs:
  bun run learn -- search <words...> [--limit N]
  bun run learn -- glossary [term] [--deep]
  bun run learn -- schema [primer|lab|decision|design-note|index]
  bun run learn -- check [path...] [--errors] [--strict] [--online] [--citations] [--json]
  bun run learn -- coverage [primer...] [--all] [--json]   is each topic complete? (shape + reference outline)
  bun run learn -- map [--profile ID] [--json] [--html [PATH]]   map of all knowledge; --html writes the review page
  bun run learn -- brief [--beat ID] [--show] [--list]   run this week's industry briefing (needs ANTHROPIC_API_KEY); --show prints the latest
  bun run learn -- verify <path> --scope <facts|sources|full> [--by NAME] [--notes TEXT] [--status STATUS]

Library Builder (v1.1+):
  bun run learn -- author <topic> [--url <url>]...
  bun run learn -- maintain [--stale-days N]

Env: LEARNER_ID (default: default)
`);
  process.exit(1);
}

function flag(args: string[], name: string): string | undefined {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
}

const VALUE_FLAGS = new Set(["--limit", "--minutes", "--per-topic", "--max-topics", "--max", "--note", "--section", "--quote", "--by", "--notes", "--status", "--scope", "--url", "--stale-days", "--profile", "--html"]);

/** Arguments after the subcommand, minus flags and their values. */
function positional(args: string[], from = 1): string[] {
  const out: string[] = [];
  for (let i = from; i < args.length; i++) {
    if (VALUE_FLAGS.has(args[i])) i++;
    else if (!args[i].startsWith("--")) out.push(args[i]);
  }
  return out;
}

function printReport(report: LibraryReport, errorsOnly: boolean) {
  for (const file of report.files) {
    const findings = file.findings.filter((f) => !errorsOnly || f.severity === "error");
    if (findings.length === 0) continue;
    const meta = [file.type, file.status, file.review?.state].filter(Boolean).join(" · ");
    console.log(`\n${file.path}${meta ? `  (${meta})` : ""}`);
    for (const f of findings) {
      const loc = f.line ? `:${f.line}` : "";
      console.log(`  ${f.severity === "error" ? "error" : "warn "}  ${f.rule.padEnd(28)} ${f.message}${loc ? `  [${loc.slice(1)}]` : ""}`);
    }
  }
  const t = report.totals;
  const clean = report.files.filter((f) => !f.findings.some((x) => x.severity === "error")).length;
  console.log(
    `\n${t.files} files · ${t.errors} errors · ${t.warnings} warnings · ${clean} without errors` +
      `\nFact checks: ${t.verified} verified · ${t.overdue} overdue · ${t.unverified} never checked`,
  );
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
  const nodes = loadNodes();
  const status = topicStatus(state, node.id);
  console.log(`Next: ${node.title}`);
  console.log(`  id:     ${node.id}`);
  console.log(`  primer: ${node.primer_path ?? "(planned — not written yet)"}`);
  if (node.lab_path) console.log(`  lab:    ${node.lab_path}`);
  console.log(`  status: ${status}`);
  const weak = node.prerequisites.filter((p) => mastery(state.topics[p]) === "gap");
  for (const p of weak) {
    const title = nodes.find((n) => n.id === p)?.title ?? p;
    console.log(`  first:  prerequisite "${title}" scored low on its last self-check; review it before building on it (quiz ${p})`);
  }
  if (node.primer_path) {
    const pretested = state.topics[node.id]?.checks.some((c) => c.kind === "pretest");
    if (status === "unread" && !pretested && !questionsFor(node).fallback) {
      console.log(`  before: bun run learn -- quiz ${node.id} --pretest   (guess first; it sharpens what you notice while reading)`);
    }
    console.log(`  after:  bun run learn -- quiz ${node.id}   (self-check; marks it read and schedules reviews)`);
  }
  const due = dueTopics(state, nodes);
  if (due.length > 0) console.log(`\nReviews due: ${due.length}. Run: bun run learn -- review`);
}

function mapEntryJson(e: MapEntry, written: Set<string>) {
  return { domain: e.domain.id, discipline: e.discipline.id, ...e.topic, planned: !(e.topic.node && written.has(e.topic.node)) };
}

/** Without a profile: one line per domain. With a profile: every selected topic. */
function printMap(entries: MapEntry[], written: Set<string>, heading: string | null, profileIds: string[], problems: string[]) {
  const c = mapCounts(entries, written);
  console.log(heading ?? "Map of knowledge (ISCED-F 2013 fields)");
  console.log(`${c.topics} topics: ${c.written} written, ${c.topics - c.written} planned · ${c.foundations} foundations · intro ${c.intro}, intermediate ${c.intermediate}, advanced ${c.advanced}\n`);
  const domains = [...new Set(entries.map((e) => e.domain))];
  for (const domain of domains) {
    const inDomain = entries.filter((e) => e.domain === domain);
    const d = mapCounts(inDomain, written);
    const disciplines = new Set(inDomain.map((e) => e.discipline.id)).size;
    console.log(`${domain.code} ${domain.title}  (${disciplines} disciplines, ${d.topics} topics, ${d.written} written)`);
    if (!heading) continue;
    for (const discipline of [...new Set(inDomain.map((e) => e.discipline))]) {
      console.log(`   ${discipline.title}`);
      for (const { topic } of inDomain.filter((e) => e.discipline === discipline)) {
        const mark = topic.node && written.has(topic.node) ? "✓" : "·";
        console.log(`     ${mark} ${topic.title}  [${topic.level}${topic.foundation ? ", foundation" : ""}]`);
      }
    }
  }
  if (!heading) console.log(`\nPick a depth: --profile ${profileIds.join(" | ")}`);
  else console.log("\n✓ written · planned");
  for (const p of problems) console.log(`problem: ${p}`);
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

  if (cmd === "review-plan") {
    const state = loadOrCreateState(LEARNER);
    const mode = args[1];
    if (mode) {
      if (mode !== "growing" && mode !== "fixed") usage();
      const gaps = args[2] ? args[2].split(/[,\s]+/).filter(Boolean).map(Number) : FIXED_PRESET_DAYS;
      const plan = ReviewPlanSchema.safeParse({ mode, gaps_days: gaps });
      if (!plan.success) {
        console.error("Each gap must be a whole number of days from 1 to 365, with 1 to 10 gaps. Example: fixed 5,14");
        process.exit(1);
      }
      const cards = loadCards(LEARNER);
      const resumed = changeReviewPlan(state, cards, plan.data);
      saveState(state);
      saveCards(LEARNER, cards);
      if (resumed) console.log(`${resumed} done topic(s) and card(s) came back on growing gaps.`);
    }
    const rp = state.review_plan ?? DEFAULT_PLAN;
    console.log(
      rp.mode === "fixed"
        ? `Review schedule: fixed plan. Reviews after ${rp.gaps_days.join(", then ")} days, then done.`
        : "Review schedule: growing gaps (each pass makes the next gap longer, with no end).",
    );
    return;
  }

  if (cmd === "next") {
    printNext();
    return;
  }

  if (cmd === "mark") {
    const status = args[1] as TopicStatus;
    const nodeId = args[2];
    let state = loadOrCreateState(LEARNER);
    let marked: string;
    if (nodeId) {
      state = markTopic(state, nodeId, status);
      saveState(state);
      marked = nodeId;
    } else {
      const result = markCurrent(state, status);
      saveState(result.state);
      marked = result.node.id;
    }
    console.log(`Marked ${marked} → ${status}`);
    if (isComplete(status) && !lastQuiz(state.topics[marked])) {
      console.log(`Read is not the same as understood. Self-check now: bun run learn -- quiz ${marked}\n`);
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
    const today = localToday();
    let done = 0;
    let understood = 0;
    const gaps: string[] = [];
    const shaky: string[] = [];
    const overconfident: string[] = [];
    const unchecked: string[] = [];
    for (const n of path) {
      const st = topicStatus(state, n.id);
      const ts = state.topics[n.id];
      const m = mastery(ts);
      if (isComplete(st)) done++;
      if (m === "solid" || m === "durable") understood++;
      if (m === "gap") gaps.push(n.title);
      if (m === "shaky") shaky.push(n.title);
      if (m === "unchecked") unchecked.push(n.id);
      if (isOverconfident(lastQuiz(ts))) overconfident.push(n.title);
      const parts: string[] = [st];
      if (m !== "unread") parts.push(m);
      if (ts?.due) parts.push(ts.due <= today ? "review due" : `review ${ts.due}`);
      if (!n.primer_path) parts.push("planned");
      const mark = isComplete(st) ? "x" : st === "reading" ? "~" : " ";
      console.log(`  [${mark}] ${n.title} (${parts.join(" · ")})`);
    }
    console.log(`\nRead:       ${done}/${path.length}`);
    console.log(`Understood: ${understood}/${path.length}  (scored ≥85% on the last self-check)`);
    const due = dueTopics(state, nodes, today);
    if (due.length > 0) console.log(`Due now:    ${due.map((d) => d.node.title).join(", ")}  → bun run learn -- review`);
    if (gaps.length > 0) console.log(`Gaps:       ${gaps.join(", ")}  (below 60%: reread, then quiz)`);
    if (shaky.length > 0) console.log(`Shaky:      ${shaky.join(", ")}`);
    if (overconfident.length > 0) console.log(`Overconfident: ${overconfident.join(", ")}  (you felt surer than you scored)`);
    if (unchecked.length > 0) console.log(`Never self-checked: ${unchecked.join(", ")}  → bun run learn -- quiz <id>`);
    for (const c of changedTopics(state, path)) {
      console.log(`Changed since learned: ${c.node.title}: ${c.sections.map((s) => `"${s.title}"`).join(", ")}  (skim these, then quiz)`);
    }
    const trouble = troubleQuestions(state).filter((t) => path.some((n) => n.id === t.nodeId));
    for (const t of trouble) {
      console.log(`Keeps tripping you: ${questionPrompt(nodes, t.nodeId, t.qid) ?? t.qid}  (missed ${t.misses}/${t.attempts})`);
    }
    const open = state.notes.filter((n) => !n.resolved).length;
    if (open > 0) console.log(`Open confusion notes: ${open}  → bun run learn -- notes`);
    return;
  }

  if (cmd === "placement") {
    const state = loadOrCreateState(LEARNER);
    const nodes = loadNodes();
    const goal = loadGoals().find((g) => g.id === state.current_goal_id);
    if (!goal) throw new Error("No goal set. Run: bun run learn -- goal set <goal-id>");
    const perTopic = Number(flag(args, "--per-topic") ?? 2);
    const candidates = placementCandidates(state, pathForGoal(goal, nodes)).filter((n) => !questionsFor(n).fallback);
    if (candidates.length === 0) {
      console.log("Nothing to place: every written topic on this path has been self-checked already.");
      return;
    }
    const groups = candidates.map((node) =>
      placementQuestions(questionsFor(node).questions, perTopic).map((question) => ({ node, question })),
    );
    const items = interleave(groups);
    console.log(
      `Placement: ${candidates.length} topic(s), ${items.length} question(s). Answer honestly; ` +
        "topics you pass (≥85%) are marked read and scheduled for review, so you can skip them.",
    );
    const answers = runSession(items);
    recordSession(state, nodes, answers, "placement", new Map(items.map((i) => [i.question.id, i.question])));
    saveState(state);
    writeMap(state);
    printNext();
    return;
  }

  if (cmd === "session") {
    const state = loadOrCreateState(LEARNER);
    const nodes = loadNodes();
    const minutes = Number(flag(args, "--minutes") ?? positional(args)[0] ?? 30);
    const plan = planSession(state, nodes, nextNode(state, nodes), minutes, docInfo);
    if (plan.steps.length === 0) {
      console.log(
        state.current_goal_id
          ? "Nothing to plan: no reviews due and the next topic's primer is not written yet."
          : "Nothing to plan: no reviews due and no goal set. Run: bun run learn -- goal list",
      );
      return;
    }
    console.log(`Session plan for ${minutes} min (about ${plan.planned} min planned):\n`);
    plan.steps.forEach((s, i) => {
      const head = `${i + 1}. [${String(s.minutes).padStart(2)} min]`;
      if (s.kind === "review") console.log(`${head} Review ${s.title}: ${s.questions} question(s)  → learn review --start`);
      if (s.kind === "quiz") console.log(`${head} Self-check ${s.title}: ${s.questions} question(s)  → learn quiz ${s.nodeId}`);
      if (s.kind === "read") {
        console.log(`${head} ${s.resume ? "Resume" : "Read"} ${s.title}:`);
        for (const sec of s.sections) console.log(`      ${sec.title} (${sec.minutes} min)`);
        console.log(`      When done with a section: learn read ${s.nodeId} "<section title>"`);
      }
    });
    return;
  }

  if (cmd === "read") {
    const state = loadOrCreateState(LEARNER);
    const nodes = loadNodes();
    const id = args[1] ?? nextNode(state, nodes)?.id;
    const node = nodes.find((n) => n.id === id);
    const info = node && primerInfo(node);
    if (!node || !info) throw new Error(`No written primer for ${id ?? "(next topic)"}`);
    const done = new Set(state.topics[node.id]?.sections_read ?? []);
    const name = positional(args, 2).join(" ").toLowerCase();
    if (!name) {
      for (const s of info.bodySections) console.log(`  [${done.has(s.slug) ? "x" : " "}] ${s.title} (${s.minutes} min)`);
      return;
    }
    const sec = info.bodySections.find((s) => s.slug === name || s.title.toLowerCase().includes(name));
    if (!sec) throw new Error(`No section matching "${name}" in ${node.primer_path}`);
    markSectionRead(state, node.id, sec.slug, !args.includes("--undo"));
    saveState(state);
    const left = info.bodySections.filter((s) => !state.topics[node.id].sections_read.includes(s.slug));
    console.log(`${args.includes("--undo") ? "Unmarked" : "Read"}: ${sec.title}. ${left.length} section(s) left.`);
    if (left.length === 0) console.log(`All sections read. Self-check: bun run learn -- quiz ${node.id}`);
    return;
  }

  if (cmd === "notes") {
    const state = loadOrCreateState(LEARNER);
    if (args[1] === "add") {
      const path = args[2];
      const note = flag(args, "--note");
      if (!path || !note) usage();
      const n = addNote(state, { path, note, section: flag(args, "--section"), quote: flag(args, "--quote") });
      saveState(state);
      console.log(`Noted ${n.id}.`);
      return;
    }
    if (args[1] === "resolve") {
      const n = resolveNote(state, args[2] ?? "");
      saveState(state);
      console.log(`Resolved ${n.id}.`);
      return;
    }
    const list = state.notes.filter((n) => args.includes("--all") || !n.resolved);
    if (list.length === 0) console.log("No open confusion notes.");
    for (const n of list) {
      const where = [n.path, n.section].filter(Boolean).join(" § ");
      console.log(`${n.id}  ${n.date}${n.resolved ? ` (resolved ${n.resolved})` : ""}  ${where}`);
      if (n.quote) console.log(`    "${n.quote}"`);
      console.log(`    ${n.note}`);
    }
    return;
  }

  if (cmd === "search") {
    const q = positional(args).join(" ");
    if (!q) usage();
    const hits = searchLibrary(repoRoot(), q, Number(flag(args, "--limit") ?? 20));
    if (hits.length === 0) console.log(`No matches for "${q}".`);
    for (const h of hits) {
      console.log(`${h.path}:${h.line}  ${h.title}${h.section ? ` § ${h.section}` : ""}`);
      console.log(`    ${h.snippet}`);
    }
    return;
  }

  if (cmd === "glossary") {
    const q = positional(args).join(" ").toLowerCase();
    const entries = collectGlossary(repoRoot()).filter(
      (e) => !q || e.term.toLowerCase().includes(q) || (args.includes("--deep") && e.definition.toLowerCase().includes(q)),
    );
    if (entries.length === 0) console.log(`No glossary terms matching "${q}".`);
    for (const e of entries) console.log(`${e.term}  (${e.docTitle})\n    ${e.definition}`);
    return;
  }

  if (cmd === "teachback") {
    const state = loadOrCreateState(LEARNER);
    const nodes = loadNodes();
    const id = args[1] && !args[1].startsWith("--") ? args[1] : nextNode(state, nodes)?.id;
    if (!id) {
      console.log("No topic given and no next topic. Usage: bun run learn -- teachback <node-id>");
      return;
    }
    const node = nodes.find((n) => n.id === id);
    if (!node) throw new Error(`Unknown node ${id}`);
    await teachbackCommand(LEARNER, node, {
      part: flag(args, "--part"),
      all: args.includes("--all"),
      file: flag(args, "--file"),
      ai: args.includes("--ai"),
      list: args.includes("--list"),
    });
    return;
  }

  if (cmd === "quiz") {
    const state = loadOrCreateState(LEARNER);
    const nodes = loadNodes();
    const id = args[1] && !args[1].startsWith("--") ? args[1] : nextNode(state, nodes)?.id;
    if (!id) {
      console.log("No topic given and no next topic. Usage: bun run learn -- quiz <node-id>");
      return;
    }
    const node = nodes.find((n) => n.id === id);
    if (!node) throw new Error(`Unknown node ${id}`);
    if (!node.primer_path) throw new Error(`${id} is planned; its primer is not written yet.`);
    const pretest = args.includes("--pretest");
    const { questions, fallback } = questionsFor(node);
    if (pretest && fallback) throw new Error(`${node.title} has no self-check questions to pretest with.`);
    const max = Number(flag(args, "--max") ?? questions.length);
    const picked = pretest ? questions : selectQuestions(questions, state.topics[id], max);
    if (fallback) console.log("This primer has no self-check questions yet, so this is a free-recall check.");
    console.log(`${pretest ? "Pretest" : "Self-check"}: ${node.title}, ${picked.length} question(s). Answer before you look.`);
    const answers = runSession(picked.map((question) => ({ node, question })), { pretest });
    recordSession(state, nodes, answers, pretest ? "pretest" : "quiz", new Map(picked.map((q) => [q.id, q])));
    saveState(state);
    writeMap(state);
    return;
  }

  if (cmd === "review") {
    const state = loadOrCreateState(LEARNER);
    const nodes = loadNodes();
    const today = localToday();
    const due = dueTopics(state, nodes, today);
    if (due.length === 0) {
      const upcoming = nodes
        .flatMap((n) => (state.topics[n.id]?.due ? [{ n, due: state.topics[n.id].due! }] : []))
        .sort((a, b) => a.due.localeCompare(b.due))[0];
      console.log(
        upcoming
          ? `Nothing due. Next review: ${upcoming.n.title} on ${upcoming.due}.`
          : "No reviews scheduled yet. Finish a topic with: bun run learn -- quiz <node-id>",
      );
      return;
    }
    if (!args.includes("--start")) {
      console.log(`${due.length} topic(s) due for review:`);
      for (const d of due) {
        const late = d.overdueDays > 0 ? `, ${d.overdueDays}d overdue` : "";
        const free = questionsFor(d.node).fallback ? " · free recall" : "";
        console.log(`  ${d.node.title.padEnd(40)} ${mastery(d.topic)} · due ${d.topic.due}${late}${free}`);
      }
      for (const c of changedTopics(state, due.map((d) => d.node))) {
        console.log(`  note: ${c.node.title} was edited since you learned it: ${c.sections.map((s) => `"${s.title}"`).join(", ")}`);
      }
      console.log("\nStart: bun run learn -- review --start [--per-topic 4] [--max-topics 5]");
      return;
    }
    const perTopic = Number(flag(args, "--per-topic") ?? 4);
    const chosen = due.slice(0, Number(flag(args, "--max-topics") ?? 5));
    const groups = chosen.map((d) =>
      selectQuestions(questionsFor(d.node).questions, d.topic, perTopic).map((question) => ({ node: d.node, question })),
    );
    const items = interleave(groups);
    console.log(`Review: ${chosen.length} topic(s), ${items.length} question(s), mixed together.`);
    const answers = runSession(items);
    recordSession(state, nodes, answers, "quiz", new Map(items.map((i) => [i.question.id, i.question])));
    saveState(state);
    writeMap(state);
    const left = due.length - chosen.length;
    console.log(left > 0 ? `\n${left} more topic(s) due. Run review --start again when ready.` : "\nAll caught up for today.");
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
    if (!node.primer_path) throw new Error(`${id} is planned; its primer is not written yet.`);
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

  if (cmd === "schema") {
    const type = args[1] ? DocTypeSchema.parse(args[1]) : undefined;
    console.log(describeSchema(type));
    return;
  }

  if (cmd === "check") {
    const paths = args.slice(1).filter((a) => !a.startsWith("--"));
    const report = await checkLibrary(repoRoot(), {
      only: paths.length > 0 ? paths.map((p) => resolve(p)) : undefined,
      online: args.includes("--online"),
      citations: args.includes("--citations"),
    });
    const state = loadOrCreateState(LEARNER);
    const nodes = loadNodes();
    const feedback = learnerFindings(state, nodes, (id, qid) => questionPrompt(nodes, id, qid)).filter(
      (f) => paths.length === 0 || paths.some((p) => resolve(p) === resolve(repoRoot(), f.path)),
    );
    if (args.includes("--json")) console.log(JSON.stringify({ ...report, learner: feedback }, null, 2));
    else {
      printReport(report, args.includes("--errors"));
      if (feedback.length > 0 && !args.includes("--errors")) {
        console.log(`\nLearner feedback (${LEARNER}): signs a doc may be unclear`);
        for (const f of feedback) console.log(`  warn   ${f.rule.padEnd(28)} ${f.path}\n         ${f.message}`);
      }
    }
    const beatProblems = paths.length === 0 ? checkBeats(loadBeats(repoRoot()), loadMap(repoRoot())) : [];
    for (const p of beatProblems) console.log(`  error  beats                        library/briefings/beats.yaml\n         ${p}`);
    const failed = report.totals.errors > 0 || beatProblems.length > 0 || (args.includes("--strict") && report.totals.warnings > 0);
    process.exit(failed ? 1 : 0);
  }

  if (cmd === "coverage") {
    const paths = args.slice(1).filter((a) => !a.startsWith("--"));
    const root = repoRoot();
    const rows = libraryCoverage(root, paths.length ? paths.map((p) => relative(root, resolve(p))) : undefined);
    if (args.includes("--json")) console.log(JSON.stringify(rows, null, 2));
    else printCoverage(rows, paths.length > 0 || args.includes("--all"));
    process.exit(0);
  }

  if (cmd === "brief") process.exit(await briefCommand(args.slice(1)));

  if (cmd === "map") {
    const root = repoRoot();
    const map = loadMap(root);
    const profiles = loadProfiles(root);
    const nodes = loadNodes(root);
    const written = writtenNodeIds(nodes);
    const problems = checkMap(map, nodes, profiles);
    const profileId = flag(args, "--profile");
    const profile = profileId ? profiles.find((p) => p.id === profileId) : undefined;
    if (profileId && !profile) {
      console.error(`Unknown profile: ${profileId}. Profiles: ${profiles.map((p) => p.id).join(", ")}`);
      process.exit(1);
    }
    if (args.includes("--html")) {
      const given = flag(args, "--html");
      const out = resolve(given && !given.startsWith("--") ? given : join(root, MAP_PAGE));
      writeFileSync(out, renderMapPage(map, profiles, nodes));
      console.log(`Wrote ${relative(process.cwd(), out)}`);
    }
    const entries = profile ? selectTopics(map, profile) : mapEntries(map);
    if (args.includes("--json")) console.log(JSON.stringify({ profile: profile?.id ?? null, topics: entries.map((e) => mapEntryJson(e, written)), problems }, null, 2));
    else printMap(entries, written, profile ? `${profile.title}: ${profile.description ?? ""}` : null, profiles.map((p) => p.id), problems);
    process.exit(problems.length ? 1 : 0);
  }

  if (cmd === "verify") {
    const path = args[1];
    const scope = flag(args, "--scope");
    if (!path || !scope) usage();
    const status = flag(args, "--status");
    const result = recordReview(
      resolve(path),
      {
        date: todayIso(),
        by: flag(args, "--by") ?? process.env.USER ?? "unknown",
        scope: ReviewScopeSchema.parse(scope),
        notes: flag(args, "--notes"),
      },
      { status: status ? DocStatusSchema.parse(status) : undefined },
    );
    console.log(`Recorded ${scope} review on ${path} (status: ${result.frontMatter?.status}).`);
    const left = result.findings.filter((f) => !f.rule.startsWith("review."));
    if (left.length > 0) console.log(`${left.length} open finding(s); run: bun run learn -- check ${path}`);
    return;
  }

  if (cmd === "maintain") {
    let staleDays: number | undefined;
    for (let i = 1; i < args.length; i++) {
      if (args[i] === "--stale-days" && args[i + 1]) {
        staleDays = Number(args[++i]);
      }
    }
    console.log(
      staleDays === undefined
        ? "Maintain scan (fact-check windows from doc schema)…"
        : `Maintain scan (staleDays=${staleDays})…`,
    );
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

function printCoverage(rows: TopicCoverageRow[], detail: boolean): void {
  const pct = (a: number, b: number) => (b ? `${a}/${b}` : "-");
  for (const { nodeId, title, path, coverage: c } of rows) {
    const o = c.outline;
    const state = c.complete ? "complete" : !o ? "no outline" : "gaps";
    console.log(`${state.padEnd(11)} ${nodeId}  ${title}`);
    if (!detail) continue;
    console.log(`  ${path}`);
    console.log(`  shape    ${c.bites} bites, ${c.bitesWithCards} with cards · glossary ${pct(c.glossary.inBites, c.glossary.total)} in bites · questions touch ${pct(c.questions.covered, c.questions.sections)} sections · ${c.diagrams} diagrams`);
    for (const b of c.bitesWithoutCards) console.log(`    no card: ${b.title} (${b.id})`);
    for (const t of c.glossary.missing) console.log(`    glossary term not taught in any bite: ${t}`);
    if (!o) { console.log(`  outline  none yet: write ${path.replace(/\.md$/, ".outline.yaml")}`); continue; }
    for (const f of o.findings) console.log(`    ${f.severity} ${f.rule} ${f.message}`);
    const lv = (l: "intro" | "intermediate" | "advanced") => `${l} ${pct(o.byLevel[l].covered, o.byLevel[l].total)}`;
    console.log(`  outline  target ${o.target}: ${pct(o.required.covered, o.required.total)} required ideas covered · ${lv("intro")} · ${lv("intermediate")} · ${lv("advanced")} · diagrams ${pct(o.diagrams.present, o.diagrams.expected)}`);
    const required = (l: string) => ["intro", "intermediate", "advanced"].indexOf(l) <= ["intro", "intermediate", "advanced"].indexOf(o.target);
    for (const r of o.ideas.filter((x) => !x.bite && required(x.idea.level))) console.log(`    missing  [${r.idea.group ?? ""}] ${r.idea.idea}`);
    for (const r of o.ideas.filter((x) => x.bite && x.diagramMissing && required(x.idea.level))) console.log(`    diagram  ${r.idea.diagram} for "${r.idea.idea}" in ${r.bite!.title}`);
    const deeper = o.ideas.filter((x) => !x.bite && !required(x.idea.level));
    if (deeper.length) console.log(`  to go deeper (${deeper.length} ideas above ${o.target}): ${deeper.map((x) => x.idea.id).join(", ")}`);
  }
  const done = rows.filter((r) => r.coverage.complete).length;
  console.log(`\n${rows.length} topics · ${done} complete · ${rows.filter((r) => r.coverage.outline && !r.coverage.complete).length} with gaps · ${rows.filter((r) => !r.coverage.outline).length} without an outline`);
}
