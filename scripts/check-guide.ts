#!/usr/bin/env bun
/**
 * Check the user guide (docs/guide/). Run by scripts/check.sh, so by CI, deploy.sh and agents.
 *
 *   bun scripts/check-guide.ts                 compare with origin/main (if it exists)
 *   bun scripts/check-guide.ts --base REF      compare with another base
 *   bun scripts/check-guide.ts --no-guide      skip only the "changed the UI, so change the guide" rule
 *
 * The screen rule (every app screen has a guide page) always runs.
 */
import { $ } from "bun";
import { checkGuide } from "../packages/web/src/guide";

const root = new URL("..", import.meta.url).pathname.replace(/\/$/, "");
const args = process.argv.slice(2);
const at = args.indexOf("--base");
const base = at >= 0 ? args[at + 1] : "origin/main";
const skip = args.includes("--no-guide") || process.env.GUIDE_SKIP === "1";

async function changedFiles(): Promise<string[] | undefined> {
  const ok = await $`git rev-parse --verify --quiet ${base}`.cwd(root).quiet().nothrow();
  if (ok.exitCode !== 0) {
    console.log(`guide: base ${base} not found, so only the screen rule runs.`);
    return undefined;
  }
  const mb = (await $`git merge-base ${base} HEAD`.cwd(root).quiet().text()).trim();
  const committed = await $`git diff --name-only ${mb} HEAD`.cwd(root).quiet().text();
  const local = await $`git diff --name-only HEAD`.cwd(root).quiet().text();
  const untracked = await $`git ls-files --others --exclude-standard`.cwd(root).quiet().text();
  return [...new Set(`${committed}\n${local}\n${untracked}`.split("\n").map((s) => s.trim()).filter(Boolean))];
}

const changed = await changedFiles();
const r = checkGuide(root, { changed, skipChangeRule: skip });
if (r.problems.length) {
  console.error(`guide: ${r.problems.length} problem(s)`);
  for (const p of r.problems) console.error(`  ${p.file}: ${p.message}`);
  process.exit(1);
}
console.log(`guide: OK (${r.pages.length} pages cover ${r.screens.length} screens${changed ? `, ${changed.length} changed file(s) vs ${base}` : ""}${skip ? ", change rule skipped" : ""})`);
