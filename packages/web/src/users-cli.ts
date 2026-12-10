#!/usr/bin/env bun
// Manage app users on the machine that runs the app. Wrapped by scripts/users.sh.
import { randomBytes } from "node:crypto";
import { join } from "node:path";
import { repoRoot } from "@learning-fleet/substrate";
import { UserError, UserStore } from "./users";

const store = new UserStore(process.env.LEARNERS_DIR ?? join(repoRoot(), "learners"));
const [cmd, name, ...rest] = process.argv.slice(2);
const flags = new Set(rest);

/** Password from stdin with --stdin, else a new random one that is printed once. */
async function password(): Promise<{ value: string; generated: boolean }> {
  if (flags.has("--stdin")) {
    const text = (await Bun.stdin.text()).trim();
    if (!text) throw new UserError("--stdin given but no password was read.");
    return { value: text, generated: false };
  }
  return { value: randomBytes(12).toString("base64url"), generated: true };
}

function usage(): never {
  console.log(`Usage: scripts/users.sh <command>
  list                             list users
  add <name> [--admin] [--stdin]   add a user; password generated and printed once, or read from stdin
  reset <name> [--stdin]           set a new password the same way; signs them out everywhere
  remove <name>                    remove the account (progress files are kept)
Env: LEARNERS_DIR (default: <repo>/learners)`);
  process.exit(cmd ? 2 : 0);
}

function find(n: string | undefined) {
  if (!n) usage();
  const u = store.findByName(n);
  if (!u) throw new UserError(`No user named "${n}".`);
  return u;
}

try {
  if (cmd === "list") {
    const all = store.all();
    if (!all.length) console.log("No users yet.");
    for (const u of all) console.log(`${u.name.padEnd(20)} ${u.role.padEnd(8)} learners/${u.learnerId}  added ${u.createdAt.slice(0, 10)}`);
  } else if (cmd === "add") {
    if (!name) usage();
    const pw = await password();
    const u = await store.add(name, pw.value, flags.has("--admin") ? "admin" : "learner");
    console.log(`Added ${u.name} (${u.role}).${pw.generated ? ` Password: ${pw.value}` : ""}`);
  } else if (cmd === "reset") {
    const u = find(name);
    const pw = await password();
    await store.setPassword(u.id, pw.value);
    console.log(`New password for ${u.name}.${pw.generated ? ` Password: ${pw.value}` : ""} Their sessions are signed out.`);
  } else if (cmd === "remove") {
    const u = find(name);
    store.remove(u.id);
    console.log(`Removed ${u.name}. Progress kept in learners/${u.learnerId}/.`);
  } else usage();
} catch (e) {
  if (e instanceof UserError) {
    console.error(e.message);
    process.exit(1);
  }
  throw e;
}
