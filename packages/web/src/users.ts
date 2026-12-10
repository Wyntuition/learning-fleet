import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const MIN_PASSWORD = 12;
export type Role = "admin" | "learner";

export interface User {
  id: string;
  name: string;
  role: Role;
  /** Folder under learners/ that holds this user's progress. */
  learnerId: string;
  passwordHash: string;
  /** Raised on every password change or reset; sessions carry it, so old ones stop working. */
  sessionVersion: number;
  createdAt: string;
}

/** What the app may show about a user. */
export type PublicUser = Pick<User, "id" | "name" | "role" | "createdAt">;

export class UserError extends Error {}

const RESERVED = new Set(["default", "users"]);

export function slug(name: string): string {
  return name
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // é -> e
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}

export function passwordProblem(password: string): string | null {
  return password.length < MIN_PASSWORD ? `Password must be at least ${MIN_PASSWORD} characters.` : null;
}

export function toPublic(u: User): PublicUser {
  return { id: u.id, name: u.name, role: u.role, createdAt: u.createdAt };
}

/** Users live in one JSON file next to the learner folders (the persistent volume on Railway). */
export class UserStore {
  readonly file: string;
  constructor(readonly dir: string) {
    this.file = join(dir, "users.json");
  }

  exists(): boolean {
    return existsSync(this.file);
  }

  all(): User[] {
    if (!this.exists()) return [];
    return (JSON.parse(readFileSync(this.file, "utf8")) as { users: User[] }).users;
  }

  private save(users: User[]): void {
    mkdirSync(this.dir, { recursive: true });
    const tmp = `${this.file}.${process.pid}.tmp`;
    writeFileSync(tmp, JSON.stringify({ users }, null, 2) + "\n", { mode: 0o600 });
    renameSync(tmp, this.file); // atomic: a crash never leaves half a file
  }

  get(id: string): User | undefined {
    return this.all().find((u) => u.id === id);
  }

  findByName(name: string): User | undefined {
    const n = name.trim().toLowerCase();
    return this.all().find((u) => u.name.toLowerCase() === n || u.id === slug(name));
  }

  async add(name: string, password: string, role: Role = "learner", learnerId?: string): Promise<User> {
    const clean = name.trim();
    const id = slug(clean);
    if (!id) throw new UserError("Name must have letters or numbers.");
    if (RESERVED.has(id)) throw new UserError(`"${clean}" is reserved. Pick another name.`);
    const problem = passwordProblem(password);
    if (problem) throw new UserError(problem);
    const users = this.all();
    if (users.some((u) => u.id === id || u.name.toLowerCase() === clean.toLowerCase())) {
      throw new UserError(`The name "${clean}" is taken.`);
    }
    const user: User = {
      id,
      name: clean,
      role,
      learnerId: learnerId ?? id,
      passwordHash: await Bun.password.hash(password),
      sessionVersion: 1,
      createdAt: new Date().toISOString(),
    };
    this.save([...users, user]);
    return user;
  }

  /** The user for these credentials, or null. Always spends the hashing time, so timing does not reveal names. */
  async verify(name: string, password: string): Promise<User | null> {
    const u = this.findByName(name);
    const ok = await Bun.password.verify(password, u?.passwordHash ?? DUMMY_HASH).catch(() => false);
    return u && ok ? u : null;
  }

  async setPassword(id: string, password: string): Promise<User> {
    const problem = passwordProblem(password);
    if (problem) throw new UserError(problem);
    const users = this.all();
    const u = users.find((x) => x.id === id);
    if (!u) throw new UserError("No such user.");
    u.passwordHash = await Bun.password.hash(password);
    u.sessionVersion += 1;
    this.save(users);
    return u;
  }

  /** Removes the account only. The learner folder stays, so a mistake can be undone. */
  remove(id: string, by?: string): void {
    const users = this.all();
    const u = users.find((x) => x.id === id);
    if (!u) throw new UserError("No such user.");
    if (by === id) throw new UserError("You cannot remove yourself.");
    if (u.role === "admin" && users.filter((x) => x.role === "admin").length === 1) {
      throw new UserError("You cannot remove the last admin.");
    }
    this.save(users.filter((x) => x.id !== id));
  }

  /** First start with accounts: make one admin who owns the progress saved before accounts ("default"). */
  async bootstrap(adminName: string, password: string | undefined): Promise<User | null> {
    if (this.exists() || !password) return null;
    return this.add(adminName || "admin", password, "admin", "default");
  }
}

// A real argon2 hash of a random string, verified against when the name is unknown.
const DUMMY_HASH = await Bun.password.hash(crypto.randomUUID());
