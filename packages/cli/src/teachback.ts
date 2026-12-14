import { readFileSync } from "node:fs";
import type { Node } from "@learning-fleet/contract";
import {
  GraderError,
  gradeTeachback,
  graderAvailable,
  loadOrCreateState,
  partIdeas,
  partStatus,
  recordTeachback,
  saveState,
  suggestPart,
  teachPlan,
  type GradeResult,
} from "@learning-fleet/learner";
import { ask, QuizAborted, readLine } from "./quiz";

const pct = (x: number) => `${Math.round(x * 100)}%`;

/** Read lines until a line with only "." or the end of input. */
function readExplanation(): string {
  console.log('Write your explanation. End with a line that has only "." (or press Ctrl-D).');
  const lines: string[] = [];
  for (;;) {
    const l = readLine("");
    if (l === null || l.trim() === ".") break;
    lines.push(l);
  }
  return lines.join("\n").trim();
}

export async function teachbackCommand(learnerId: string, node: Node, opts: { part?: string; all?: boolean; file?: string; ai?: boolean; list?: boolean }): Promise<void> {
  const plan = teachPlan(node);
  if (!plan || plan.parts.length === 0) throw new Error(`${node.title} has no primer to teach back yet.`);
  const state = loadOrCreateState(learnerId);
  const status = partStatus(plan, state.topics[node.id]?.teachbacks ?? []);
  const suggested = suggestPart(status);

  if (opts.list) {
    console.log(`Teach it back: ${node.title} (parts from the ${plan.source === "outline" ? "reference outline" : "primer sections"})`);
    for (const s of status) console.log(`  ${s.id.padEnd(32)} ${String(s.ideas).padStart(2)} idea${s.ideas === 1 ? " " : "s"} ${s.score === null ? "new" : `${pct(s.score)} (${s.last})`}${s.id === suggested ? "  ← suggested" : ""}`);
    console.log(`\nStart: bun run learn -- teachback ${node.id} [--part <id> | --all] [--ai]`);
    return;
  }

  const part = opts.all ? null : opts.part ?? suggested;
  const ideas = partIdeas(plan, part);
  const title = part ? plan.parts.find((p) => p.id === part)!.title : "the whole topic";
  console.log(`Teach it back: ${node.title}, ${title} (${ideas.length} ideas).`);
  console.log("Explain it from memory, as if to a friend. Main ideas, why they hold, how they connect. No notes.\n");

  const text = opts.file ? readFileSync(opts.file, "utf8").trim() : readExplanation();
  if (!text) throw new QuizAborted("No explanation written; nothing was saved.");

  let grade: GradeResult | null = null;
  if (opts.ai) {
    if (!graderAvailable()) console.log("Model grading is off (set ANTHROPIC_API_KEY). Grade yourself.\n");
    else {
      try {
        console.log("Checking with the model…");
        grade = await gradeTeachback({ topic: plan.title, part: part ? title : null, ideas, text });
        console.log(`\n${grade.feedback}`);
        if (grade.errors.length) console.log(`To fix:\n${grade.errors.map((e) => `  - ${e}`).join("\n")}`);
        console.log("");
      } catch (e) {
        if (!(e instanceof GraderError)) throw e;
        console.log(`${e.message}\n`);
      }
    }
  }

  const ratings: Record<string, number> = {};
  console.log(grade ? "Ratings from the model. Press Enter to keep each one, or type 0, 1 or 2 to change it." : "For each idea: did you say it? 0 missed · 1 partly · 2 got it");
  for (const i of ideas) {
    const def = grade ? String(grade.ratings[i.id]) : undefined;
    const note = grade?.notes[i.id] ? `\n    ${grade.notes[i.id]}` : "";
    const v = ask(`  ${i.idea}${note}\n  ${def !== undefined ? `[${def}] ` : ""}> `, (s) => ["0", "1", "2"].includes(s) || (s === "" && def !== undefined));
    ratings[i.id] = Number(v === "" ? def : v);
  }
  const changed = grade ? ideas.some((i) => ratings[i.id] !== grade!.ratings[i.id]) : false;
  const r = recordTeachback(state, plan, {
    part,
    text,
    ratings,
    graded_by: grade ? "model" : "self",
    feedback: grade ? [grade.feedback, ...grade.errors].join("\n") + (changed ? "\n(Learner changed some ratings.)" : "") : undefined,
    model: grade?.model,
  });
  saveState(state);
  console.log(`\nSaved: ${pct(r.attempt.score)}.${r.missed.length ? " To review:" : " You covered every idea."}`);
  for (const m of r.missed) console.log(`  - ${m.rating === 1 ? "partly: " : ""}${m.idea}${m.bite ? `  (reread "${m.bite.title}")` : ""}`);
  console.log("Teach-backs do not change review dates.");
}
