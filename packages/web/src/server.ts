#!/usr/bin/env bun
import { existsSync, readFileSync } from "node:fs";
import { join, resolve, sep } from "node:path";
import { marked } from "marked";
import { TtsError, TtsRegistry, ttsProvidersFromEnv } from "./tts";
import {
  DocStatusSchema,
  DocTypeSchema,
  ReviewScopeSchema,
  TopicStatusSchema,
  CardGradeSchema,
  ReviewPlanSchema,
  type CardState,
  type CheckAnswer,
  type LearnerCards,
  type Node,
} from "@learning-fleet/contract";
import {
  agentReports,
  checkDoc,
  checkLibrary,
  collectGlossary,
  describeSchema,
  docSections,
  isHumanFactCheck,
  parseSelfCheck,
  recordReview,
  referenceLinks,
  searchLibrary,
  signoffChecks,
  signoffFlags,
  signoffNotes,
  signoffProblem,
  signoffQueue,
  slugify,
  splitFrontMatter,
  libraryCoverage,
  todayIso,
  type SelfCheckQuestion,
} from "@learning-fleet/doc-check";
import {
  addNote,
  DEFAULT_PLAN,
  FIXED_PRESET_DAYS,
  CALIBRATION_TOLERANCE,
  calibration,
  changedTopics,
  confidentMisses,
  daysBetween,
  docInfo,
  dueTopics,
  isComplete,
  isOverconfident,
  lastQuiz,
  learnerFindings,
  loadOrCreateState,
  localToday,
  markSectionRead,
  markTopic,
  mastery,
  nextNode,
  PARTIAL,
  PASS,
  pathForGoal,
  placementCandidates,
  placementQuestions,
  planSession,
  primerInfo,
  questionPrompt,
  recordCheck,
  resolveNote,
  saveState,
  selectQuestions,
  setGoal,
  topicStatus,
  troubleQuestions,
  addBiteCards,
  addOwnCard,
  changeReviewPlan,
  backfill,
  deckKey,
  dueCards,
  gradeCard,
  loadCards,
  markBiteRead,
  ownCards,
  primerDeck,
  recallInReader,
  refreshDeck,
  saveCards,
  sectionBites,
  SECONDS_PER_CARD,
  splitKey,
  knowledgeView,
  GraderError,
  gradeTeachback,
  graderAvailable,
  partIdeas,
  partStatus,
  recordTeachback,
  suggestPart,
  teachPlan,
  hiddenTopicIds,
  isTopicOn,
  setTopicOn,
  beatsDue,
  beatTopics,
  briefingsOffReason,
  briefingWeeks,
  briefTimeZone,
  loadBeats,
  localTime,
  readBriefing,
  readSettings,
  readStatus,
  runAndStore,
  writeSettings,
  type Beat,
} from "@learning-fleet/learner";
import { authorTopic, runMaintainScan } from "@learning-fleet/library-builder";
import { loadDisciplines, loadGoals, loadMap, loadNodes, loadProfiles, mapEntries, repoRoot } from "@learning-fleet/substrate";
import { renderMapHtml, writeMap } from "@learning-fleet/viz";
import { AsyncLocalStorage } from "node:async_hooks";
import {
  clearCookie,
  COOKIE,
  isLoopback,
  isPublicPath,
  loadSecret,
  loginPage,
  readCookie,
  readSession,
  safeNext,
  sessionCookie,
  sessionValue,
  startupProblem,
} from "./auth";
import { loadGuide, screenPages } from "./guide";
import { clearFlowCookie, FLOW_COOKIE, finishFlow, GoogleError, googleConfig, startFlow } from "./google";
import { toPublic, UserError, UserStore, type Role, type User } from "./users";

// Learner used when accounts are off (local use). With accounts, each request uses the signed-in user's folder.
const LOCAL_LEARNER = process.env.LEARNER_ID ?? "default";
// Railway (and most hosts) set PORT; WEB_PORT keeps working for local use.
const PORT = Number(process.env.PORT ?? process.env.WEB_PORT ?? 8788);
const HOST = process.env.HOST ?? "127.0.0.1";
const BOOTSTRAP_PASSWORD = process.env.LEARNING_FLEET_PASSWORD || undefined;
const root = repoRoot();
const LEARNERS_DIR = join(root, "learners");
const users = new UserStore(LEARNERS_DIR);
const PAGE = join(import.meta.dir, "app.html");
const PUBLIC_DIR = join(import.meta.dir, "public");
const MERMAID = Bun.resolveSync("mermaid/dist/mermaid.min.js", import.meta.dir);
const STATIC: Record<string, string> = {
  "/manifest.webmanifest": "application/manifest+json",
  "/sw.js": "text/javascript; charset=utf-8",
};

const problem = startupProblem(HOST, BOOTSTRAP_PASSWORD, users.exists());
if (problem) {
  console.error(problem);
  process.exit(1);
}
const bootstrapped = await users.bootstrap(process.env.LEARNING_FLEET_ADMIN ?? "admin", BOOTSTRAP_PASSWORD);
if (bootstrapped) console.log(`Created the first admin "${bootstrapped.name}" (progress: learners/default). Sign in with LEARNING_FLEET_PASSWORD.`);
// Accounts are on whenever users exist, or when the app is reachable from outside this machine.
const ACCOUNTS = users.exists() || !isLoopback(HOST);
/** Online ("cloud") Listen voices. Empty unless a provider is configured, see tts.ts. */
const tts = new TtsRegistry(ttsProvidersFromEnv(process.env));
const SECRET = ACCOUNTS ? loadSecret(LEARNERS_DIR) : "";
// Google sign-in is on when accounts are on and GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET are set.
const GOOGLE = ACCOUNTS ? googleConfig() : null;

type Ctx = { user: User | null; learnerId: string };
const context = new AsyncLocalStorage<Ctx>();
const learner = () => context.getStore()?.learnerId ?? LOCAL_LEARNER;
const currentUser = () => context.getStore()?.user ?? null;
/** Without accounts (local use) the person at the keyboard can do everything. */
const isAdmin = () => !ACCOUNTS || currentUser()?.role === "admin";
function requireAdmin() {
  if (!isAdmin()) throw new HttpError(403, "Only an admin can do this.");
}

class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

function libraryPath(rel: string | null): string {
  if (!rel) throw new HttpError(400, "path required");
  const abs = resolve(root, rel);
  const lib = join(root, "library") + sep;
  if (!abs.startsWith(lib) || !abs.endsWith(".md")) throw new HttpError(400, "path must be a .md under library/");
  if (!existsSync(abs)) throw new HttpError(404, "not found");
  return abs;
}

function questionsFor(node: Node): { questions: SelfCheckQuestion[]; fallback: boolean } {
  if (!node.primer_path) return { questions: [], fallback: false };
  const questions = primerInfo(node, root)?.selfCheck ?? [];
  if (questions.length > 0) return { questions, fallback: false };
  return {
    fallback: true,
    questions: [
      {
        id: "free-recall",
        n: 1,
        kind: "recall",
        line: 0,
        prompt: `Without looking, write or say everything you remember about ${node.title}: the main ideas, why they hold, and how they connect.`,
        answer:
          "Now skim the primer's headings and opening summary. Grade 2 if you recalled the main ideas and why, 1 if some, 0 if little.",
      },
    ],
  };
}

type State = ReturnType<typeof loadOrCreateState>;

function nodeView(node: Node, state: State, nodes: Node[]) {
  const ts = state.topics[node.id];
  const q = lastQuiz(ts);
  const info = primerInfo(node, root);
  const changed = changedTopics(state, [node])[0]?.sections ?? [];
  return {
    id: node.id,
    title: node.title,
    one_liner: node.one_liner ?? null,
    tier: node.tier,
    discipline: node.discipline,
    on: isTopicOn(state, node),
    primer_path: node.primer_path ?? null,
    lab_path: node.lab_path ?? null,
    planned: !node.primer_path,
    status: topicStatus(state, node.id),
    mastery: mastery(ts),
    due: ts?.due ?? null,
    done: ts?.done ?? null,
    stability_days: ts?.stability_days ?? null,
    last_score: q?.score ?? null,
    last_confidence: q?.confidence ?? null,
    overconfident: isOverconfident(q),
    pretested: ts?.checks.some((c) => c.kind === "pretest") ?? false,
    checks: ts?.checks.length ?? 0,
    has_questions: (info?.questions ?? 0) > 0,
    weak_prereqs: node.prerequisites
      .filter((p) => mastery(state.topics[p]) === "gap")
      .map((p) => nodes.find((n) => n.id === p)?.title ?? p),
    sections_total: info?.sections.length ?? 0,
    sections_read: ts?.sections_read.length ?? 0,
    changed,
  };
}

function sectionRef(node: Node, q: SelfCheckQuestion) {
  return q.section && node.primer_path ? { ...q.section, path: node.primer_path } : null;
}

function knowledge(profileId?: string) {
  const state = loadOrCreateState(learner(), root);
  return knowledgeView(state, loadMap(root), loadProfiles(root), loadNodes(root), profileId ?? state.map_profile);
}

function teachPlanFor(nodeId: string) {
  const node = loadNodes(root).find((n) => n.id === nodeId);
  if (!node) throw new HttpError(404, `Unknown topic: ${nodeId}`);
  const plan = teachPlan(node, root);
  if (!plan || plan.parts.length === 0) throw new HttpError(400, `${node.title} has no primer to teach back yet.`);
  return plan;
}

/** Teach-back screen data: parts with where each stands, the suggested part, and recent attempts. */
function teachbackView(nodeId: string) {
  const plan = teachPlanFor(nodeId);
  const attempts = loadOrCreateState(learner(), root).topics[nodeId]?.teachbacks ?? [];
  const status = new Map(partStatus(plan, attempts).map((s) => [s.id, s]));
  return {
    nodeId: plan.nodeId,
    title: plan.title,
    primer_path: plan.primer_path,
    source: plan.source,
    parts: plan.parts.map((p) => ({ ...p, score: status.get(p.id)?.score ?? null, last: status.get(p.id)?.last ?? null })),
    suggested: suggestPart([...status.values()]),
    grader: graderAvailable(),
    history: attempts.slice(-5).reverse().map((a) => ({
      date: a.date,
      part: a.part,
      part_title: a.part ? plan.parts.find((p) => p.id === a.part)?.title ?? a.part : "Whole topic",
      score: a.score,
      graded_by: a.graded_by,
    })),
  };
}

/**
 * A goal's path starts with the topics it builds on, which can sit on other
 * shelves (the electrician goal starts with How Science Works). Say so, so the
 * next topic does not look like the wrong goal.
 */
function groundwork(next: Node, goal: { target_node_ids: string[] }, path: Node[], state: State, disciplines: { id: string; title: string }[]) {
  const shelves = new Set(goal.target_node_ids.map((id) => path.find((n) => n.id === id)?.discipline));
  if (shelves.has(next.discipline)) return null;
  const left = path.filter((n) => !shelves.has(n.discipline) && !isComplete(topicStatus(state, n.id))).length;
  const goalShelf = disciplines.find((d) => shelves.has(d.id))?.title ?? null;
  return { shelf: disciplines.find((d) => d.id === next.discipline)?.title ?? next.discipline, left, goal_shelf: goalShelf };
}

function overview() {
  const state = loadOrCreateState(learner(), root);
  const nodes = loadNodes(root);
  const goals = loadGoals(root);
  const disciplines = loadDisciplines(root);
  const goal = goals.find((g) => g.id === state.current_goal_id) ?? null;
  const path = goal ? pathForGoal(goal, nodes) : [];
  const next = goal ? nextNode(state, nodes, goals) : null;
  const today = localToday();
  const allViews = path.map((n) => nodeView(n, state, nodes));
  // Topics the learner turned off stay on the Path screen but leave the counts.
  const views = allViews.filter((v) => v.on);
  return {
    learner: state.id,
    auth: ACCOUNTS,
    user: currentUser()?.name ?? null,
    has_password: !!currentUser()?.passwordHash,
    google: !!GOOGLE,
    admin: isAdmin(),
    today,
    goals: goals.map((g) => ({ id: g.id, title: g.title, description: g.description })),
    goal: goal && { id: goal.id, title: goal.title },
    path: allViews,
    path_off_left: allViews.filter((v) => !v.on && !isComplete(v.status)).length,
    next: next ? nodeView(next, state, nodes) : null,
    groundwork: next && goal ? groundwork(next, goal, path, state, disciplines) : null,
    due: dueTopics(state, nodes, today).map((d) => ({
      id: d.node.id,
      title: d.node.title,
      due: d.topic.due,
      overdue_days: d.overdueDays,
      mastery: mastery(d.topic),
    })),
    all: nodes.map((n) => nodeView(n, state, nodes)),
    disciplines: disciplines.map((d) => ({ id: d.id, title: d.title, description: d.description ?? "", tiers: d.tiers, on: !state.hidden_disciplines.includes(d.id) })),
    off_topics: hiddenTopicIds(state, nodes).size,
    summary: {
      total: path.length,
      read: views.filter((v) => isComplete(v.status)).length,
      understood: views.filter((v) => v.mastery === "solid" || v.mastery === "durable").length,
      gaps: views.filter((v) => v.mastery === "gap").map((v) => v.title),
      shaky: views.filter((v) => v.mastery === "shaky").map((v) => v.title),
      overconfident: views.filter((v) => v.overconfident).map((v) => v.title),
      unchecked: views.filter((v) => v.mastery === "unchecked").map((v) => v.title),
    },
    changed: views.filter((v) => v.changed.length > 0).map((v) => ({ id: v.id, title: v.title, path: v.primer_path, sections: v.changed })),
    trouble: troubleQuestions(state).map((t) => {
      const node = nodes.find((n) => n.id === t.nodeId);
      const q = node && questionsFor(node).questions.find((x) => x.id === t.qid);
      return { ...t, title: node?.title ?? t.nodeId, prompt: q?.prompt ?? t.qid, section: node && q ? sectionRef(node, q) : null };
    }),
    notes_open: state.notes.filter((n) => !n.resolved).length,
    cards_due: dueCards(loadCards(learner(), root), today, undefined, hiddenTopicIds(state, nodes)).total,
    goal_cards_due: goal ? dueCards(loadCards(learner(), root), today, undefined, hiddenTopicIds(state, nodes), new Set(path.map((n) => n.id))).total : 0,
    foundations: goal?.id === FOUNDATIONS_GOAL ? null : foundationsNudge(state, nodes, new Set(path.map((n) => n.id))),
    cards_by_shelf: cardsByShelf(dueCards(loadCards(learner(), root), today, Infinity, hiddenTopicIds(state, nodes)).keys, nodes, disciplines),
    review_plan: state.review_plan ?? DEFAULT_PLAN,
    briefings_new: newBriefings(state),
    placement: goal ? placementCandidates(state, path).filter((n) => questionsFor(n).questions.length > 0 && !questionsFor(n).fallback).length : 0,
  };
}

// ---------- Industry briefings ----------

/** Beats running now (one process, so memory is enough). */
const runningBeats = new Set<string>();
let briefingQueue: Promise<void> = Promise.resolve();

/** Run beats one at a time, in the background. */
function queueBeats(beats: Beat[]) {
  for (const beat of beats) {
    if (runningBeats.has(beat.id)) continue;
    runningBeats.add(beat.id);
    briefingQueue = briefingQueue.then(async () => {
      try {
        const r = await runAndStore({ root, beat, map: loadMap(root) });
        console.log(r.ok ? `Briefing ${beat.id} ${r.briefing.week}: ${r.briefing.items.length} items (${r.briefing.usage.web_searches} searches)` : `Briefing ${beat.id} failed: ${r.error}`);
      } catch (e) {
        console.error(`Briefing ${beat.id} failed:`, e);
      } finally {
        runningBeats.delete(beat.id);
      }
    });
  }
}

/** Hourly: start the beats that are due this week. */
function briefingTick() {
  if (briefingsOffReason()) return;
  try {
    queueBeats(beatsDue(root, loadBeats(root), new Date()));
  } catch (e) {
    console.error("Briefing check failed:", e);
  }
}

function beatOrThrow(id: unknown): Beat {
  const beat = loadBeats(root).find((b) => b.id === id);
  if (!beat) throw new HttpError(404, `Unknown beat: ${String(id)}`);
  return beat;
}

/** Briefing screen data. With `week`, that week's briefings; else this week's, or the latest. */
function briefingsView(week: string | null) {
  const state = loadOrCreateState(learner(), root);
  const map = loadMap(root);
  const nodes = new Map(loadNodes(root).map((n) => [n.id, n]));
  const topicInfo = new Map(
    mapEntries(map).map((e) => {
      const node = e.topic.node ? nodes.get(e.topic.node) : undefined;
      return [e.topic.id, { id: e.topic.id, title: e.topic.title, node: node?.id ?? null, primer_path: node?.primer_path ?? null }];
    }),
  );
  const off = new Set(readSettings(root).off);
  const now = localTime(new Date());
  return {
    off_reason: briefingsOffReason(),
    admin: isAdmin(),
    tz: briefTimeZone(),
    current_week: now.week,
    beats: loadBeats(root).map((beat) => {
      const weeks = briefingWeeks(root, beat.id);
      const shown = week && weeks.includes(week) ? week : weeks[0] ?? null;
      const b = shown ? readBriefing(root, beat.id, shown) : null;
      const status = readStatus(root, beat.id, now.week);
      return {
        id: beat.id,
        title: beat.title,
        scope: beat.scope.trim(),
        on: !off.has(beat.id),
        running: runningBeats.has(beat.id),
        weeks,
        status: { tries: status.tries, last_try: status.last_try, last_error: status.last_error },
        seen: state.briefings_seen?.[beat.id] ?? null,
        topics: beatTopics(beat, map).length,
        briefing: b && {
          ...b,
          items: b.items.map((i) => ({ ...i, map_topics: i.map_topics.map((t) => topicInfo.get(t)).filter((t) => !!t) })),
        },
      };
    }),
  };
}

/** Beats with a briefing this week that the learner has not opened. */
function newBriefings(state: State) {
  const week = localTime(new Date()).week;
  const off = new Set(readSettings(root).off);
  return loadBeats(root)
    .filter((b) => !off.has(b.id) && state.briefings_seen?.[b.id] !== week)
    .map((b) => ({ beat: b.id, title: b.title, week, count: readBriefing(root, b.id, week)?.items.length ?? 0 }))
    .filter((x) => x.count > 0);
}

function toItems(node: Node, questions: SelfCheckQuestion[]) {
  return questions.map((q) => ({
    nodeId: node.id,
    nodeTitle: node.title,
    qid: q.id,
    kind: q.kind,
    prompt: q.prompt,
    answer: q.answer,
    section: sectionRef(node, q),
  }));
}

function placementItems(perTopic: number) {
  const nodes = loadNodes(root);
  const state = loadOrCreateState(learner(), root);
  const goal = loadGoals(root).find((g) => g.id === state.current_goal_id);
  if (!goal) throw new HttpError(400, "Set a goal first.");
  const candidates = placementCandidates(state, pathForGoal(goal, nodes)).filter((n) => !questionsFor(n).fallback);
  const groups = candidates.map((n) => toItems(n, placementQuestions(questionsFor(n).questions, perTopic)));
  const items: ReturnType<typeof toItems> = [];
  const longest = Math.max(0, ...groups.map((g) => g.length));
  for (let i = 0; i < longest; i++) for (const g of groups) if (g[i]) items.push(g[i]);
  return { mode: "placement", fallback: false, items, topics: candidates.length };
}

function sessionView(minutes: number) {
  const state = loadOrCreateState(learner(), root);
  const nodes = loadNodes(root);
  const next = nextNode(state, nodes, loadGoals(root));
  return { ...planSession(state, nodes, next, minutes, docInfo), path: next?.primer_path ?? null };
}

/** Heading ids matching `slugify`, so section links and "reread" jumps land. */
function anchorHeadings(html: string): string {
  const decode = (s: string) =>
    s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  return html.replace(/<h([1-4])>([\s\S]*?)<\/h\1>/g, (_m, level: string, inner: string) => `<h${level} id="${slugify(decode(inner))}">${inner}</h${level}>`);
}

function quizItems(nodeId: string, mode: string, max?: number) {
  const nodes = loadNodes(root);
  const node = nodes.find((n) => n.id === nodeId);
  if (!node) throw new HttpError(404, `Unknown node ${nodeId}`);
  if (!node.primer_path) throw new HttpError(400, `${node.title} is planned; its primer is not written yet.`);
  const state = loadOrCreateState(learner(), root);
  const { questions, fallback } = questionsFor(node);
  if (mode === "pretest" && fallback) throw new HttpError(400, `${node.title} has no self-check questions to pretest with.`);
  const picked = mode === "pretest" ? questions : selectQuestions(questions, state.topics[nodeId], max ?? questions.length);
  return { mode, fallback, items: toItems(node, picked) };
}

/** Questions for the due topics, mixed. With `topic`, only that topic (one tap from Today's list). */
function reviewItems(perTopic: number, maxTopics: number, topic: string | null = null) {
  const nodes = loadNodes(root);
  const state = loadOrCreateState(learner(), root);
  const chosen = dueTopics(state, nodes).filter((d) => !topic || d.node.id === topic).slice(0, maxTopics);
  const groups = chosen.map((d) => toItems(d.node, selectQuestions(questionsFor(d.node).questions, d.topic, perTopic)));
  const items: ReturnType<typeof toItems> = [];
  const longest = Math.max(0, ...groups.map((g) => g.length));
  for (let i = 0; i < longest; i++) for (const g of groups) if (g[i]) items.push(g[i]);
  return { mode: "quiz", fallback: false, items, topics: chosen.length, remaining: dueTopics(state, nodes).length - chosen.length };
}

type Submission = { nodeId: string; qid: string; prompt?: string; grade: number; confidence: number; response?: string };

function submit(mode: "pretest" | "quiz" | "placement", submissions: Submission[]) {
  const nodes = loadNodes(root);
  const state = loadOrCreateState(learner(), root);
  const today = localToday();
  const byNode = new Map<string, Submission[]>();
  for (const s of submissions) byNode.set(s.nodeId, [...(byNode.get(s.nodeId) ?? []), s]);
  const results = [];
  for (const [nodeId, list] of byNode) {
    const node = nodes.find((n) => n.id === nodeId);
    if (!node) throw new HttpError(404, `Unknown node ${nodeId}`);
    const answers: CheckAnswer[] = list.map((s) => ({
      qid: s.qid,
      grade: s.grade,
      confidence: s.confidence,
      ...(s.response ? { response: s.response } : {}),
    }));
    const info = primerInfo(node, root);
    const { check, topic } = recordCheck(state, nodeId, mode, answers, today, { fingerprint: info?.fingerprint });
    const gap = calibration(check);
    const sure = new Set(confidentMisses(check).map((a) => a.qid));
    results.push({
      nodeId,
      title: node.title,
      path: node.primer_path ?? null,
      score: check.score,
      confidence: check.confidence,
      calibration: gap > CALIBRATION_TOLERANCE ? "over" : gap < -CALIBRATION_TOLERANCE ? "under" : "matched",
      sure_but_wrong: [...sure].map((qid) => list.find((s) => s.qid === qid)?.prompt ?? qid),
      missed: list
        .filter((s) => s.grade < 2)
        .map((s) => {
          const q = info?.selfCheck.find((x) => x.id === s.qid);
          return { prompt: q?.prompt ?? s.prompt ?? s.qid, grade: s.grade, sure: sure.has(s.qid), section: q ? sectionRef(node, q) : null };
        }),
      placement: mode === "placement" ? (check.score >= PASS ? "pass" : check.score >= PARTIAL ? "skim" : "read") : null,
      mastery: mastery(topic),
      due: topic.due,
      due_in_days: topic.due ? daysBetween(today, topic.due) : null,
      done: !!topic.done,
      plan: state.review_plan?.mode === "fixed" ? { step: topic.review_step, reviews: state.review_plan.gaps_days.length } : null,
    });
  }
  saveState(state, root);
  writeMap(state, root);
  return { results };
}

// ---------- Bites and flash cards ----------

function nodeById(nodeId: string): Node {
  const node = loadNodes(root).find((n) => n.id === nodeId);
  if (!node) throw new HttpError(404, `Unknown node ${nodeId}`);
  return node;
}

function deckFor(node: Node) {
  const deck = primerDeck(node, root);
  if (!deck) throw new HttpError(400, `${node.title} has no primer yet.`);
  return deck;
}

function cardView(key: string, cs: CardState | undefined, cards: LearnerCards, nodes: Node[]) {
  const { nodeId, cardId } = splitKey(key);
  const node = nodes.find((n) => n.id === nodeId);
  const deck = node ? primerDeck(node, root) : null;
  if (!node || !deck) return null;
  const card = deck.cards.find((c) => c.id === cardId) ?? ownCards(cards, nodeId).find((c) => c.id === cardId);
  if (!card) return null;
  const bite = deck.bites.find((b) => b.id === card.bite);
  return {
    key,
    front: card.front,
    back: card.back,
    source: card.source,
    node: nodeId,
    topic: node.title,
    bite: bite ? { id: bite.id, title: bite.title, path: node.primer_path } : null,
    in_deck: !!cs,
    updated: cs?.updated ?? false,
    due: cs?.due ?? null,
  };
}

async function bitesView(abs: string) {
  const rel = abs.slice(root.length + 1);
  const nodes = loadNodes(root);
  const node = nodes.find((n) => n.primer_path === rel);
  if (!node) throw new HttpError(400, "Only topic primers can be read in bites.");
  const deck = deckFor(node);
  const state = loadOrCreateState(learner(), root);
  const cards = loadCards(learner(), root);
  const read = new Set(state.topics[node.id]?.bites_read ?? []);
  const sectionsRead = new Set(state.topics[node.id]?.sections_read ?? []);
  const all = [...deck.cards, ...ownCards(cards, node.id)];
  const bites = await Promise.all(
    deck.bites.map(async (b) => ({
      id: b.id,
      title: b.title,
      section: b.section,
      minutes: b.minutes,
      html: await renderDoc(b.text, abs),
      read: read.has(b.id) || sectionsRead.has(b.section.slug),
      cards: all
        .filter((c) => c.bite === b.id)
        .map((c) => cardView(deckKey(node.id, c.id), cards.deck[deckKey(node.id, c.id)], cards, nodes))
        .filter((c) => c !== null && !cards.deck[c.key]?.suspended),
    })),
  );
  const firstUnread = bites.findIndex((b) => !b.read);
  return { path: rel, nodeId: node.id, title: node.title, bites, start: firstUnread === -1 ? 0 : firstUnread };
}

function biteRead(nodeId: string, biteId: string) {
  const node = nodeById(nodeId);
  const deck = deckFor(node);
  if (!deck.bites.some((b) => b.id === biteId)) throw new HttpError(404, `Unknown bite ${biteId}`);
  const state = loadOrCreateState(learner(), root);
  const cards = loadCards(learner(), root);
  const section = markBiteRead(state, nodeId, deck.bites, biteId);
  const added = addBiteCards(cards, nodeId, deck, [biteId], localToday(), state.review_plan);
  saveState(state, root);
  saveCards(learner(), cards, root);
  return { added, section_done: section, bites_read: state.topics[nodeId].bites_read.length, bites_total: deck.bites.length };
}

const FOUNDATIONS_GOAL = "learn-the-foundations";
/** A small reminder on Today to keep building the foundations: progress and the next unread foundation topic off the goal's path. */
function foundationsNudge(state: State, nodes: Node[], onGoal: Set<string>) {
  const kv = knowledgeView(state, loadMap(root), loadProfiles(root), nodes, "foundations", Infinity);
  const open = kv.next.filter((t) => t.foundation && t.primer_path && !onGoal.has(t.node_id!));
  // A foundation topic already started comes first, so the reminder continues it.
  const next = open.find((t) => t.status === "reading") ?? open[0];
  if (!next) return null;
  const f = kv.summary.foundations;
  return { read: f.read, topics: f.topics, next: { id: next.node_id, title: next.title, primer_path: next.primer_path, reading: next.status === "reading" } };
}

/** Due cards counted per shelf, most first, so Today can open one shelf's cards. */
function cardsByShelf(keys: string[], nodes: Node[], disciplines: { id: string; title: string }[]) {
  const counts = new Map<string, number>();
  for (const k of keys) {
    const shelf = nodes.find((n) => n.id === splitKey(k).nodeId)?.discipline;
    if (shelf) counts.set(shelf, (counts.get(shelf) ?? 0) + 1);
  }
  return [...counts].map(([id, due]) => ({ id, title: disciplines.find((d) => d.id === id)?.title ?? id, due })).sort((a, b) => b.due - a.due);
}

/** Cards due now. scope "goal" keeps only the cards of topics on the learner's goal path; "shelf:<id>" only one shelf's cards. */
function cardsDue(scope: string | null = null) {
  const nodes = loadNodes(root);
  const cards = loadCards(learner(), root);
  const lookup = (nodeId: string) => {
    const node = nodes.find((n) => n.id === nodeId);
    const deck = node ? primerDeck(node, root) : null;
    return deck ? { deck, own: ownCards(cards, nodeId) } : null;
  };
  if (refreshDeck(cards, lookup)) saveCards(learner(), cards, root);
  const state = loadOrCreateState(learner(), root);
  const goal = scope === "goal" ? loadGoals(root).find((g) => g.id === state.current_goal_id) : undefined;
  const shelfId = scope?.startsWith("shelf:") ? scope.slice(6) : null;
  const shelf = shelfId ? loadDisciplines(root).find((d) => d.id === shelfId) : undefined;
  const only = goal ? new Set(pathForGoal(goal, nodes).map((n) => n.id)) : shelfId ? new Set(nodes.filter((n) => n.discipline === shelfId).map((n) => n.id)) : undefined;
  const due = dueCards(cards, undefined, undefined, hiddenTopicIds(state, nodes), only);
  const items = due.keys.map((k) => cardView(k, cards.deck[k], cards, nodes)).filter((x) => x !== null);
  return {
    items,
    total: due.total,
    goal: goal ? { id: goal.id, title: goal.title } : null,
    shelf: shelfId ? { id: shelfId, title: shelf?.title ?? shelfId } : null,
    minutes: Math.max(1, Math.round((items.length * SECONDS_PER_CARD) / 60)),
    deck: Object.values(cards.deck).filter((c) => !c.suspended).length,
    done: Object.values(cards.deck).filter((c) => !c.suspended && c.done).length,
    can_backfill: canBackfill(cards),
  };
}

/** Topics read before bites existed, with no cards in the deck yet. */
function canBackfill(cards: LearnerCards): boolean {
  const state = loadOrCreateState(learner(), root);
  const inDeck = new Set(Object.keys(cards.deck).map((k) => splitKey(k).nodeId));
  return Object.entries(state.topics).some(([id, ts]) => ts.sections_read.length > 0 && !inDeck.has(id));
}

/** The learner's review schedule (growing gaps unless they chose a fixed plan). */
function reviewPlan() {
  return loadOrCreateState(learner(), root).review_plan ?? DEFAULT_PLAN;
}

function withCard<T>(key: string, fn: (cs: CardState, cards: LearnerCards) => T): T {
  const cards = loadCards(learner(), root);
  const cs = cards.deck[key];
  if (!cs) throw new HttpError(404, "That card is not in your deck.");
  const out = fn(cs, cards);
  saveCards(learner(), cards, root);
  return out;
}

async function route(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const p = url.pathname;

  if (p === "/healthz") return new Response("ok", { headers: { "cache-control": "no-store" } });
  if (STATIC[p] || p.startsWith("/icons/")) return staticFile(p);

  let user: User | null = null;
  if (ACCOUNTS) {
    if (p === "/login" && req.method === "POST") {
      const form = await req.formData();
      const next = safeNext(String(form.get("next") ?? "/"));
      const name = String(form.get("name") ?? "");
      const u = await users.verify(name, String(form.get("password") ?? ""));
      if (!u) {
        await Bun.sleep(750); // slow down guessing
        return html(loginPage("Wrong name or password.", next, name, !!GOOGLE), 401);
      }
      return new Response(null, { status: 303, headers: { location: next, "set-cookie": sessionCookie(req, sessionValue(SECRET, u)) } });
    }
    if (p === "/login") return html(loginPage(null, safeNext(url.searchParams.get("next")), "", !!GOOGLE));
    if (p === "/auth/google" || p === "/auth/google/callback") {
      if (!GOOGLE) throw new HttpError(404, "Google sign-in is not set up.");
      if (p === "/auth/google") {
        const { location, cookie } = startFlow(GOOGLE, req, SECRET, safeNext(url.searchParams.get("next")));
        return new Response(null, { status: 303, headers: { location, "set-cookie": cookie } });
      }
      return googleCallback(req);
    }
    if (p === "/logout") return new Response(null, { status: 303, headers: { location: "/login", "set-cookie": clearCookie() } });
    const id = readSession(SECRET, readCookie(req, COOKIE), (x) => users.get(x));
    user = id ? (users.get(id) ?? null) : null;
    if (!user && !isPublicPath(p)) {
      if (p.startsWith("/api/")) throw new HttpError(401, "Sign in again.");
      return new Response(null, { status: 303, headers: { location: `/login?next=${encodeURIComponent(p + url.search)}` } });
    }
  } else if (p === "/login" || p === "/logout") {
    return new Response(null, { status: 303, headers: { location: "/" } });
  }
  return context.run({ user, learnerId: user?.learnerId ?? LOCAL_LEARNER }, () => app(req, url, user));
}

async function app(req: Request, url: URL, user: User | null): Promise<Response> {
  const p = url.pathname;
  const body = async <T>() => (await req.json()) as T;

  if (p === "/api/me") {
    return Response.json({ accounts: ACCOUNTS, user: user && toPublic(user), admin: isAdmin(), learner: learner() });
  }
  if (p === "/api/account/password" && req.method === "POST") {
    if (!user) throw new HttpError(400, "Accounts are off.");
    const b = await body<{ current: string; next: string }>();
    // A Google-only user has no current password to give.
    if (user.passwordHash && !(await users.verify(user.name, b.current ?? ""))) {
      await Bun.sleep(750);
      throw new HttpError(400, "Your current password is wrong.");
    }
    const u = await userAction(() => users.setPassword(user.id, b.next ?? ""));
    // Keep this device signed in with the new session version; other devices are signed out.
    return Response.json({ ok: true }, { headers: { "set-cookie": sessionCookie(req, sessionValue(SECRET, u)) } });
  }
  if (p === "/api/tts/voices") return Response.json({ voices: await tts.voices() });
  if (p === "/api/tts" && req.method === "POST") {
    const b = await body<{ text?: string; voice?: string }>();
    try {
      const out = await tts.synthesize(String(b.text ?? ""), String(b.voice ?? ""));
      return new Response(out.audio, { headers: { "content-type": out.mime, "cache-control": "private, max-age=86400" } });
    } catch (e) {
      if (e instanceof TtsError) throw new HttpError(e.status, e.message);
      throw new HttpError(502, `The voice service failed: ${e instanceof Error ? e.message : String(e)}`);
    }
  }
  if (p.startsWith("/api/users")) {
    requireAdmin();
    if (!ACCOUNTS) throw new HttpError(400, "Accounts are off. Set LEARNING_FLEET_PASSWORD or add a user with scripts/users.sh.");
    if (p === "/api/users" && req.method === "GET") return Response.json({ users: users.all().map(toPublic) });
    if (p === "/api/users" && req.method === "POST") {
      const b = await body<{ name: string; password?: string; email?: string; role?: Role }>();
      const role: Role = b.role === "admin" ? "admin" : "learner";
      return Response.json(
        toPublic(await userAction(() => users.add(b.name ?? "", b.password || undefined, role, undefined, b.email?.trim() || undefined))),
      );
    }
    if (p === "/api/users/email" && req.method === "POST") {
      const b = await body<{ id: string; email: string }>();
      return Response.json(toPublic(await userAction(async () => users.setEmail(b.id, b.email ?? ""))));
    }
    if (p === "/api/users/reset" && req.method === "POST") {
      const b = await body<{ id: string; password: string }>();
      return Response.json(toPublic(await userAction(() => users.setPassword(b.id, b.password ?? ""))));
    }
    if (p === "/api/users/remove" && req.method === "POST") {
      const b = await body<{ id: string }>();
      await userAction(async () => users.remove(b.id, user?.id));
      return Response.json({ ok: true });
    }
    throw new HttpError(404, "Not found");
  }

  if (p === "/vendor/mermaid.min.js") {
    // Diagrams in primers (```mermaid blocks) are drawn in the browser; served from our own dependency, no CDN.
    return new Response(Bun.file(MERMAID), { headers: { "content-type": "text/javascript; charset=utf-8", "cache-control": "public, max-age=604800" } });
  }
  if (p === "/" ) {
    return html(readFileSync(PAGE, "utf8"));
  }
  if (p === "/map") {
    return new Response(
      renderMapHtml(loadOrCreateState(learner(), root), loadNodes(root), loadGoals(root), loadDisciplines(root)),
      { headers: { "content-type": "text/html; charset=utf-8" } },
    );
  }
  if (p === "/api/overview") return Response.json(overview());
  if (p === "/api/briefings" && req.method === "GET") return Response.json(briefingsView(url.searchParams.get("week")));
  if (p === "/api/briefings/seen" && req.method === "POST") {
    const b = await body<{ beat: string; week: string }>();
    beatOrThrow(b.beat);
    if (!/^\d{4}-W\d{2}$/.test(String(b.week))) throw new HttpError(400, "bad week");
    const state = loadOrCreateState(learner(), root);
    state.briefings_seen = { ...(state.briefings_seen ?? {}), [b.beat]: b.week };
    saveState(state, root);
    return Response.json({ ok: true });
  }
  if (p === "/api/briefings/beat" && req.method === "POST") {
    requireAdmin();
    const b = await body<{ beat: string; on: boolean }>();
    beatOrThrow(b.beat);
    const off = new Set(readSettings(root).off);
    if (b.on) off.delete(b.beat);
    else off.add(b.beat);
    writeSettings(root, { off: [...off] });
    return Response.json(briefingsView(null));
  }
  if (p === "/api/briefings/run" && req.method === "POST") {
    requireAdmin();
    const reason = briefingsOffReason();
    if (reason) throw new HttpError(400, reason);
    const b = await body<{ beat: string }>();
    queueBeats([beatOrThrow(b.beat)]);
    return Response.json(briefingsView(null));
  }

  if (p === "/api/goal" && req.method === "POST") {
    const { id } = await body<{ id: string }>();
    const state = setGoal(loadOrCreateState(learner(), root), id, loadGoals(root));
    saveState(state, root);
    return Response.json(overview());
  }
  if (p === "/api/knowledge") return Response.json(knowledge(url.searchParams.get("profile") ?? undefined));
  if (p === "/api/knowledge/profile" && req.method === "POST") {
    const { id } = await body<{ id: string }>();
    const state = loadOrCreateState(learner(), root);
    const profile = loadProfiles(root).find((x) => x.id === id);
    if (!profile) throw new HttpError(400, `Unknown profile: ${id}`);
    state.map_profile = profile.id;
    saveState(state, root);
    return Response.json(knowledge());
  }
  if (p === "/api/topics/on" && req.method === "POST") {
    const b = await body<{ kind: string; id: string; on: boolean }>();
    if ((b.kind !== "discipline" && b.kind !== "topic") || typeof b.id !== "string" || typeof b.on !== "boolean") {
      throw new HttpError(400, "kind (discipline or topic), id and on are required");
    }
    const state = loadOrCreateState(learner(), root);
    try {
      setTopicOn(state, loadNodes(root), loadDisciplines(root).map((d) => d.id), { kind: b.kind, id: b.id, on: b.on });
    } catch (e) {
      throw new HttpError(400, (e as Error).message);
    }
    saveState(state, root);
    return Response.json(overview());
  }
  if (p === "/api/review-plan" && req.method === "POST") {
    const b = await body<{ mode?: string; gaps_days?: unknown }>();
    if (b.mode !== "growing" && b.mode !== "fixed") throw new HttpError(400, "mode must be growing or fixed");
    const plan = ReviewPlanSchema.safeParse({ mode: b.mode, gaps_days: b.gaps_days ?? FIXED_PRESET_DAYS });
    if (!plan.success) throw new HttpError(400, "Each gap must be a whole number of days from 1 to 365, with 1 to 10 gaps.");
    const state = loadOrCreateState(learner(), root);
    const cards = loadCards(learner(), root);
    const resumed = changeReviewPlan(state, cards, plan.data);
    saveState(state, root);
    saveCards(learner(), cards, root);
    return Response.json({ ...overview(), resumed });
  }
  if (p === "/api/mark" && req.method === "POST") {
    const { nodeId, status } = await body<{ nodeId: string; status: string }>();
    const state = markTopic(loadOrCreateState(learner(), root), nodeId, TopicStatusSchema.parse(status), loadNodes(root));
    saveState(state, root);
    return Response.json(overview());
  }
  if (p === "/api/quiz") {
    const node = url.searchParams.get("node");
    if (!node) throw new HttpError(400, "node required");
    const max = url.searchParams.get("max");
    return Response.json(quizItems(node, url.searchParams.get("mode") ?? "quiz", max ? Number(max) : undefined));
  }
  if (p === "/api/review") {
    return Response.json(
      reviewItems(Number(url.searchParams.get("perTopic") ?? 4), Number(url.searchParams.get("maxTopics") ?? 5), url.searchParams.get("topic")),
    );
  }
  if (p === "/api/placement") {
    return Response.json(placementItems(Number(url.searchParams.get("perTopic") ?? 2)));
  }
  if (p === "/api/session") {
    return Response.json(sessionView(Number(url.searchParams.get("minutes") ?? 30)));
  }
  if (p === "/api/submit" && req.method === "POST") {
    const b = await body<{ mode: string; answers: Submission[] }>();
    if (!Array.isArray(b.answers) || b.answers.length === 0) throw new HttpError(400, "answers required");
    for (const a of b.answers) {
      if (![0, 1, 2].includes(a.grade) || ![1, 2, 3].includes(a.confidence)) throw new HttpError(400, "bad grade or confidence");
    }
    const mode = b.mode === "pretest" || b.mode === "placement" ? b.mode : "quiz";
    return Response.json(submit(mode, b.answers));
  }
  if (p === "/api/teachback" && req.method === "GET") {
    const node = url.searchParams.get("node");
    if (!node) throw new HttpError(400, "node required");
    return Response.json(teachbackView(node));
  }
  if (p === "/api/teachback/grade" && req.method === "POST") {
    const b = await body<{ nodeId: string; part: string | null; text: string }>();
    if (!graderAvailable()) throw new HttpError(400, "Model grading is not set up on this server. Grade yourself.");
    const plan = teachPlanFor(b.nodeId);
    let ideas;
    try {
      ideas = partIdeas(plan, b.part ?? null);
    } catch (e) {
      throw new HttpError(400, (e as Error).message);
    }
    if (typeof b.text !== "string" || !b.text.trim()) throw new HttpError(400, "Write your explanation first.");
    if (b.text.length > 20000) throw new HttpError(400, "That explanation is too long to grade (over 20,000 characters).");
    try {
      const part = b.part ? plan.parts.find((x) => x.id === b.part)?.title ?? null : null;
      return Response.json(await gradeTeachback({ topic: plan.title, part, ideas, text: b.text }));
    } catch (e) {
      if (e instanceof GraderError) throw new HttpError(502, e.message);
      throw e;
    }
  }
  if (p === "/api/teachback" && req.method === "POST") {
    const b = await body<{ nodeId: string; part: string | null; text: string; ratings: Record<string, number>; graded_by?: string; feedback?: string; model?: string }>();
    if (typeof b.text !== "string" || !b.text.trim()) throw new HttpError(400, "Write your explanation first.");
    if (!b.ratings || typeof b.ratings !== "object") throw new HttpError(400, "ratings required");
    const plan = teachPlanFor(b.nodeId);
    const state = loadOrCreateState(learner(), root);
    let r;
    try {
      r = recordTeachback(state, plan, {
        part: b.part ?? null,
        text: b.text.slice(0, 20000),
        ratings: b.ratings,
        graded_by: b.graded_by === "model" ? "model" : "self",
        feedback: b.graded_by === "model" ? b.feedback?.slice(0, 4000) : undefined,
        model: b.graded_by === "model" ? b.model?.slice(0, 100) : undefined,
      });
    } catch (e) {
      throw new HttpError(400, (e as Error).message);
    }
    saveState(state, root);
    return Response.json({ score: r.attempt.score, part: r.attempt.part, missed: r.missed, view: teachbackView(b.nodeId) });
  }
  if (p === "/api/section" && req.method === "POST") {
    const b = await body<{ nodeId: string; slug: string; read: boolean }>();
    if (!loadNodes(root).some((n) => n.id === b.nodeId)) throw new HttpError(404, `Unknown node ${b.nodeId}`);
    const state = loadOrCreateState(learner(), root);
    markSectionRead(state, b.nodeId, String(b.slug), b.read !== false);
    // Ticking a whole section read counts as reading its bites: their cards join the deck.
    const node = loadNodes(root).find((n) => n.id === b.nodeId)!;
    const deck = primerDeck(node, root);
    if (deck && b.read !== false) {
      const ids = sectionBites(deck.bites, String(b.slug));
      const ts = state.topics[b.nodeId];
      ts.bites_read = [...new Set([...ts.bites_read, ...ids])];
      const cards = loadCards(learner(), root);
      if (addBiteCards(cards, b.nodeId, deck, ids, localToday(), state.review_plan)) saveCards(learner(), cards, root);
    }
    saveState(state, root);
    return Response.json({ sections_read: state.topics[b.nodeId].sections_read });
  }
  if (p === "/api/bites") return Response.json(await bitesView(libraryPath(url.searchParams.get("path"))));
  if (p === "/api/bite/read" && req.method === "POST") {
    const b = await body<{ nodeId: string; bite: string }>();
    return Response.json(biteRead(String(b.nodeId), String(b.bite)));
  }
  if (p === "/api/cards/due") return Response.json(cardsDue(url.searchParams.get("scope")));
  if ((p === "/api/cards/grade" || p === "/api/cards/recall") && req.method === "POST") {
    const b = await body<{ key: string; grade: string }>();
    const grade = CardGradeSchema.safeParse(b.grade);
    if (!grade.success) throw new HttpError(400, "grade must be again, good or easy");
    return Response.json(
      withCard(String(b.key), (cs) => {
        if (p === "/api/cards/recall") recallInReader(cs, grade.data);
        else gradeCard(cs, grade.data, localToday(), reviewPlan());
        return { due: cs.done ? null : cs.due, done: !!cs.done, stability_days: cs.stability_days, due_in_days: cs.done ? null : daysBetween(localToday(), cs.due) };
      }),
    );
  }
  if (p === "/api/cards/suspend" && req.method === "POST") {
    const b = await body<{ key: string }>();
    return Response.json(withCard(String(b.key), (cs) => ((cs.suspended = true), { ok: true })));
  }
  if (p === "/api/cards/backfill" && req.method === "POST") {
    const cards = loadCards(learner(), root);
    const added = backfill(cards, loadOrCreateState(learner(), root), loadNodes(root), root);
    saveCards(learner(), cards, root);
    return Response.json({ added });
  }
  if (p === "/api/cards" && req.method === "POST") {
    const b = await body<{ nodeId: string; bite?: string; section?: string; quote?: string; front: string; back: string }>();
    const deck = deckFor(nodeById(String(b.nodeId)));
    // From the full-page reader: the bite in that section that holds the selected text.
    const squash = (x: string) => x.replace(/[*_`#|>\[\]()-]/g, "").replace(/\s+/g, " ").toLowerCase().trim();
    const inSection = b.section ? deck.bites.filter((x) => x.section.slug === slugify(b.section!) || x.section.title === b.section) : [];
    const q = squash(b.quote ?? "").slice(0, 60);
    const bite =
      deck.bites.find((x) => x.id === b.bite) ?? (q ? inSection.find((x) => squash(x.text).includes(q)) : undefined) ?? inSection[0];
    if (!bite) throw new HttpError(404, "Couldn't tell which bite this card belongs to.");
    const cards = loadCards(learner(), root);
    let card;
    try {
      card = addOwnCard(cards, { node: String(b.nodeId), bite: bite.id, front: String(b.front ?? "").slice(0, 1000), back: String(b.back ?? "").slice(0, 2000) }, bite.hash, localToday(), reviewPlan());
    } catch (e) {
      throw new HttpError(400, (e as Error).message);
    }
    saveCards(learner(), cards, root);
    return Response.json(card);
  }
  if (p === "/api/notes" && req.method === "GET") {
    const state = loadOrCreateState(learner(), root);
    const path = url.searchParams.get("path");
    const all = url.searchParams.get("all") === "1";
    return Response.json({ notes: state.notes.filter((n) => (!path || n.path === path) && (all || !n.resolved)) });
  }
  if (p === "/api/notes" && req.method === "POST") {
    const b = await body<{ path: string; note: string; section?: string; quote?: string }>();
    libraryPath(b.path);
    if (!b.note?.trim()) throw new HttpError(400, "note required");
    const state = loadOrCreateState(learner(), root);
    const n = addNote(state, {
      path: b.path,
      note: b.note.trim(),
      section: b.section?.trim() || null,
      quote: (b.quote ?? "").trim().slice(0, 500),
    });
    saveState(state, root);
    return Response.json(n);
  }
  if (p === "/api/notes/resolve" && req.method === "POST") {
    const { id } = await body<{ id: string }>();
    const state = loadOrCreateState(learner(), root);
    let n;
    try {
      n = resolveNote(state, id);
    } catch (e) {
      throw new HttpError(404, (e as Error).message);
    }
    saveState(state, root);
    return Response.json(n);
  }
  if (p === "/api/coverage") return Response.json({ topics: libraryCoverage(root) });
  if (p === "/api/search") {
    return Response.json({ hits: searchLibrary(root, url.searchParams.get("q") ?? "", 60) });
  }
  if (p === "/api/glossary") {
    return Response.json({ entries: collectGlossary(root) });
  }

  if (p === "/api/doc") return Response.json(await docView(libraryPath(url.searchParams.get("path"))));
  // Library writes and sign-off are for admins; learners read only.
  if (p.startsWith("/api/signoff") || p === "/api/verify" || p === "/api/maintain" || p === "/api/author") requireAdmin();
  if (p === "/api/signoff") {
    const queue = signoffQueue(root, await checkLibrary(root));
    return Response.json({ reviewer: currentUser()?.name ?? process.env.USER ?? "", queue });
  }
  if (p === "/api/signoff/doc") {
    const abs = libraryPath(url.searchParams.get("path"));
    const doc = await docView(abs);
    const text = readFileSync(abs, "utf8");
    const reports = agentReports(root, doc.path);
    const flags = signoffFlags(reports);
    const references = referenceLinks(text);
    const questions = parseSelfCheck(text).length;
    return Response.json({
      ...doc,
      reviewer: currentUser()?.name ?? process.env.USER ?? "",
      reports,
      flags,
      references,
      checks: signoffChecks({ flags: flags.length > 0, questions: questions > 0, references: references.length > 0 }),
      humanSignoffs: (doc.frontMatter?.reviews ?? []).filter(isHumanFactCheck).length,
    });
  }
  if (p === "/api/check") {
    if (url.searchParams.get("online") === "1" || url.searchParams.get("citations") === "1") requireAdmin();
    const report = await checkLibrary(root, {
      online: url.searchParams.get("online") === "1",
      citations: url.searchParams.get("citations") === "1",
    });
    const nodes = loadNodes(root);
    const findings = learnerFindings(loadOrCreateState(learner(), root), nodes, (id, qid) => questionPrompt(nodes, id, qid));
    return Response.json({ ...report, learner: findings });
  }
  if (p === "/api/guide") {
    const { pages } = loadGuide(root);
    const slug = url.searchParams.get("page");
    if (!slug) {
      return Response.json({
        pages: pages.map(({ slug, title, summary }) => ({ slug, title, summary })),
        screens: screenPages(pages),
      });
    }
    const page = pages.find((x) => x.slug === slug);
    if (!page) throw new HttpError(404, "No such help page");
    return Response.json({ slug: page.slug, title: page.title, html: await renderGuide(page.body) });
  }
  if (p === "/api/schema") {
    const t = url.searchParams.get("type");
    return Response.json({ text: describeSchema(t ? DocTypeSchema.parse(t) : undefined), types: DocTypeSchema.options });
  }
  if (p === "/api/verify" && req.method === "POST") {
    const b = await body<{
      path: string;
      scope: string;
      by?: string;
      notes?: string;
      status?: string;
      signoff?: { checks: string[]; applicable: string[]; references: string[]; flagsChecked: number; flagsTotal: number };
    }>();
    const abs = libraryPath(b.path);
    const status = b.status ? DocStatusSchema.parse(b.status) : undefined;
    let notes = b.notes?.trim();
    let by = b.by?.trim() || currentUser()?.name || process.env.USER || "unknown";
    if (b.signoff) {
      const input = { ...b.signoff, by: b.by ?? "", notes, status };
      const problem = signoffProblem(input);
      if (problem) throw new HttpError(400, problem);
      by = input.by.trim();
      notes = signoffNotes(input);
    }
    let result;
    try {
      result = recordReview(
        abs,
        { date: todayIso(), by, scope: ReviewScopeSchema.parse(b.scope), ...(notes ? { notes } : {}) },
        { status },
      );
    } catch (e) {
      throw new HttpError(400, (e as Error).message);
    }
    return Response.json({ status: result.frontMatter?.status, review: result.review, findings: result.findings });
  }
  if (p === "/api/maintain" && req.method === "POST") {
    const { staleDays } = await body<{ staleDays?: number }>();
    return Response.json(await runMaintainScan({ staleDays }));
  }
  if (p === "/api/author" && req.method === "POST") {
    const { topic, urls } = await body<{ topic: string; urls?: string[] }>();
    if (!topic?.trim()) throw new HttpError(400, "topic required");
    const r = await authorTopic({ topic: topic.trim(), urls: urls ?? [] });
    return Response.json({ briefPath: r.briefPath, draftPath: r.draftPath, reviewPath: r.reviewPath, review: r.review });
  }
  throw new HttpError(404, "Not found");
}

/** Google sends the browser back here. Only an invited, verified email signs in; nobody is created. */
async function googleCallback(req: Request): Promise<Response> {
  const fail = (msg: string) =>
    new Response(loginPage(msg, "/", "", true), {
      status: 401,
      headers: { "content-type": "text/html; charset=utf-8", "set-cookie": clearFlowCookie() },
    });
  try {
    const { identity, next } = await finishFlow(GOOGLE!, req, SECRET, readCookie(req, FLOW_COOKIE));
    const u = users.findByGoogleSub(identity.sub) ?? users.findByEmail(identity.email);
    if (!u) return fail(`No invite for ${identity.email}. Ask the person who invited you to add this email.`);
    users.linkGoogle(u.id, identity.sub);
    const headers = new Headers({ location: next });
    headers.append("set-cookie", sessionCookie(req, sessionValue(SECRET, users.get(u.id)!)));
    headers.append("set-cookie", clearFlowCookie());
    return new Response(null, { status: 303, headers });
  } catch (e) {
    if (e instanceof GoogleError) return fail(e.message);
    console.error("Google sign-in failed:", e);
    return fail("Google sign-in failed. Try again, or use your name and password.");
  }
}

async function userAction<T>(fn: () => Promise<T>): Promise<T> {
  try {
    return await fn();
  } catch (e) {
    if (e instanceof UserError) throw new HttpError(400, e.message);
    throw e;
  }
}

function html(body: string, status = 200): Response {
  return new Response(body, { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache" } });
}

function staticFile(p: string): Response {
  const abs = resolve(PUBLIC_DIR, "." + p);
  if (!abs.startsWith(PUBLIC_DIR + sep) || !existsSync(abs)) throw new HttpError(404, "Not found");
  const type = STATIC[p] ?? (abs.endsWith(".png") ? "image/png" : abs.endsWith(".svg") ? "image/svg+xml" : "application/octet-stream");
  // The service worker must be re-checked on every load so updates reach the phone.
  const cache = p === "/sw.js" || p === "/manifest.webmanifest" ? "no-cache" : "public, max-age=604800";
  return new Response(Bun.file(abs), { headers: { "content-type": type, "cache-control": cache } });
}

/** Markdown to reader HTML: heading ids, and relative .md links that open inside the app. */
async function renderDoc(markdown: string, abs: string): Promise<string> {
  const dir = abs.slice(0, abs.lastIndexOf(sep));
  return anchorHeadings(await marked.parse(markdown)).replace(
    /href="([^"#:]+\.md)(#[^"]*)?"/g,
    (_m, target: string, hash?: string) => {
      const rel = resolve(dir, target).slice(root.length + 1);
      return `href="#doc=${encodeURIComponent(rel)}${hash ? `&at=${hash.slice(1)}` : ""}" data-doc="${rel}"`;
    },
  );
}

/** Guide page markdown to HTML: links to other guide pages open in Help (the guide check allows no other relative links). */
async function renderGuide(markdown: string): Promise<string> {
  return anchorHeadings(await marked.parse(markdown)).replace(/href="([^"#:/]+)\.md(#[^"]*)?"/g, (_m, slug: string) => `href="#help=${encodeURIComponent(slug)}"`);
}

async function docView(abs: string) {
  const text = readFileSync(abs, "utf8");
  const split = splitFrontMatter(text);
  const html = await renderDoc(split.body, abs);
  const check = checkDoc(text);
  const rel = abs.slice(root.length + 1);
  const nodes = loadNodes(root);
  const node = nodes.find((n) => n.primer_path === rel) ?? null;
  const state = loadOrCreateState(learner(), root);
  const read = new Set(node ? (state.topics[node.id]?.sections_read ?? []) : []);
  const changed = new Set(node ? (changedTopics(state, [node])[0]?.sections.map((s) => s.slug) ?? []) : []);
  return {
    path: rel,
    html,
    frontMatter: check.frontMatter,
    review: check.review,
    findings: check.findings,
    nodeId: node?.id ?? null,
    sections: docSections(text)
      .filter((s) => s.body)
      .map((s) => ({ slug: s.slug, title: s.title, minutes: s.minutes, read: read.has(s.slug), changed: changed.has(s.slug) })),
    notes: state.notes.filter((n) => n.path === rel && !n.resolved),
  };
}

const server = Bun.serve({
  port: PORT,
  hostname: HOST,
  async fetch(req) {
    try {
      return await route(req);
    } catch (e) {
      const status = e instanceof HttpError ? e.status : 500;
      return Response.json({ error: e instanceof Error ? e.message : String(e) }, { status });
    }
  },
});

// Weekly briefings: check each hour, and once a minute after start (a deploy can land after Monday 6 AM).
if (!briefingsOffReason()) {
  setTimeout(briefingTick, 60_000);
  setInterval(briefingTick, 60 * 60_000);
}

const shown = HOST === "0.0.0.0" || HOST === "::" ? "localhost" : HOST;
console.log(
  `Learning Fleet at http://${shown}:${server.port}/  (${ACCOUNTS ? `accounts on, ${users.all().length} user(s)${GOOGLE ? ", Google sign-in on" : ""}` : `learner: ${LOCAL_LEARNER}`})`,
);
