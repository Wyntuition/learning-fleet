#!/usr/bin/env bun
/**
 * Check that merged OpenSpec changes are archived. Run by scripts/check.sh, so by CI, deploy.sh and agents.
 *
 *   bun scripts/check-openspec.ts              compare with origin/main (if it exists)
 *   bun scripts/check-openspec.ts --base REF   compare with another base (CI passes the PR's base, or HEAD on main)
 *
 * Rule: an OpenSpec change is archived in the same PR that builds it, just before merge
 * (docs/openspec.md). So a change folder in openspec/changes/ that is already on the base
 * branch belongs to merged work that was not archived: it fails. On main (base HEAD), every
 * change folder fails. A change folder with the same name as an archived change also fails
 * (a leftover copy).
 */
import { $ } from "bun";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname.replace(/\/$/, "");
const args = process.argv.slice(2);
const at = args.indexOf("--base");
const base = at >= 0 ? args[at + 1] : "origin/main";
const changesDir = join(root, "openspec/changes");

function dirs(path: string): string[] {
  if (!existsSync(path)) return [];
  return readdirSync(path, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
}

const open = dirs(changesDir).filter((n) => n !== "archive");
const archived = new Set(dirs(join(changesDir, "archive")).map((n) => n.replace(/^\d{4}-\d{2}-\d{2}-/, "")));
const problems: string[] = [];

for (const n of open) {
  if (archived.has(n)) problems.push(`${n}: an archived change has the same name. Delete this leftover folder.`);
}

let onBase: string[] | undefined;
const ok = await $`git rev-parse --verify --quiet ${base}`.cwd(root).quiet().nothrow();
if (ok.exitCode === 0) {
  const mb = (await $`git merge-base ${base} HEAD`.cwd(root).quiet().text()).trim();
  const tree = await $`git ls-tree -d --name-only ${mb}:openspec/changes`.cwd(root).quiet().nothrow();
  onBase = tree.exitCode === 0 ? tree.text().split("\n").map((s) => s.trim()).filter((s) => s && s !== "archive") : [];
  for (const n of open) {
    if (onBase.includes(n) && !archived.has(n)) {
      problems.push(`${n}: this change is already merged into ${base} but not archived. Archive it: /openspec-archive-change ${n} (or openspec archive ${n} -y).`);
    }
  }
} else {
  console.log(`openspec: base ${base} not found, so only the leftover-copy rule runs.`);
}

if (problems.length) {
  console.error(`openspec: ${problems.length} problem(s). Archive a change in the same PR, just before merge (docs/openspec.md).`);
  for (const p of problems) console.error(`  openspec/changes/${p}`);
  process.exit(1);
}
console.log(`openspec: OK (${open.length} open change(s)${onBase ? `, none merged into ${base} unarchived` : ""})`);
