import {
  briefingsOffReason,
  briefingWeeks,
  checkBeats,
  loadBeats,
  readBriefing,
  runAndStore,
  type Briefing,
} from "@learning-fleet/learner";
import { loadMap, repoRoot } from "@learning-fleet/substrate";

function printBriefing(title: string, b: Briefing) {
  console.log(`\n${title}, ${b.week}\n${b.summary}\n`);
  b.items.forEach((i, n) => {
    console.log(`${n + 1}. ${i.title}  [${i.action}${i.confidence === "early" ? ", early" : ""}]`);
    console.log(`   ${i.what_happened}`);
    console.log(`   Why: ${i.why_it_matters}`);
    for (const s of i.sources) console.log(`   - ${s.url}${s.published ? ` (${s.published})` : ""}`);
  });
  if (b.keep_up_on.length) {
    console.log("\nKeep up on:");
    for (const k of b.keep_up_on) console.log(`- ${k.title}: ${k.why}`);
  }
  const u = b.usage;
  console.log(`\n(${u.input_tokens} input / ${u.output_tokens} output tokens, ${u.web_searches} searches, ${u.web_fetches} fetches; ${b.dropped} item(s) dropped by the source check)`);
}

/**
 * bun run learn -- brief [--beat ID] [--show] [--list]
 * Runs this week's briefing for one beat (or all), or shows the latest.
 */
export async function briefCommand(args: string[]): Promise<number> {
  const root = repoRoot();
  const map = loadMap(root);
  const beats = loadBeats(root);
  const problems = checkBeats(beats, map);
  if (problems.length) {
    for (const p of problems) console.error(`error  ${p}`);
    return 1;
  }
  const i = args.indexOf("--beat");
  const beatId = i >= 0 ? args[i + 1] : undefined;
  const chosen = beatId ? beats.filter((b) => b.id === beatId) : beats;
  if (beatId && chosen.length === 0) {
    console.error(`Unknown beat: ${beatId}. Beats: ${beats.map((b) => b.id).join(", ")}`);
    return 1;
  }
  if (args.includes("--list")) {
    for (const b of beats) console.log(`${b.id.padEnd(24)} ${b.title}  (${briefingWeeks(root, b.id).length} briefing(s))`);
    return 0;
  }
  if (args.includes("--show")) {
    for (const b of chosen) {
      const week = briefingWeeks(root, b.id)[0];
      const brief = week ? readBriefing(root, b.id, week) : null;
      if (brief) printBriefing(b.title, brief);
      else console.log(`\n${b.title}: no briefing yet.`);
    }
    return 0;
  }
  const off = briefingsOffReason();
  if (off) {
    console.error(off);
    return 1;
  }
  let failed = 0;
  for (const beat of chosen) {
    console.log(`Running ${beat.title}... (this can take a few minutes)`);
    const r = await runAndStore({ root, beat, map });
    if (r.ok) printBriefing(beat.title, r.briefing);
    else {
      failed++;
      console.error(`${beat.title} failed: ${r.error}`);
    }
  }
  return failed ? 1 : 0;
}
