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
  /** Missing for users who sign in with Google only. */
  passwordHash?: string;
  /** Google sign-in matches this (verified, case-insensitive). */
  email?: string;
  /** Google's stable account id, saved on first Google sign-in. */
  googleSub?: string;
  /** Raised on every password change or reset; sessions carry it, so old ones stop working. */
  sessionVersion: number;
  createdAt: string;
}

/** What the app may show about a user. */
export type PublicUser = Pick<User, "id" | "name" | "role" | "createdAt" | "email"> & { hasPassword: boolean };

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

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function emailProblem(email: string): string | null {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? null : "That does not look like an email address.";
}

export function passwordProblem(password: string): string | null {
  return password.length < MIN_PASSWORD ? `Password must be at least ${MIN_PASSWORD} characters.` : null;
}

export function toPublic(u: User): PublicUser {
  return { id: u.id, name: u.name, role: u.role, createdAt: u.createdAt, email: u.email, hasPassword: !!u.passwordHash };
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

  findByEmail(email: string): User | undefined {
    const e = normalizeEmail(email);
    return this.all().find((u) => u.email === e);
  }

  findByGoogleSub(sub: string): User | undefined {
    return this.all().find((u) => u.googleSub === sub);
  }

  private checkEmail(users: User[], email: string, exceptId?: string): string {
    const problem = emailProblem(email);
    if (problem) throw new UserError(problem);
    const e = normalizeEmail(email);
    if (users.some((u) => u.email === e && u.id !== exceptId)) throw new UserError(`The email ${e} is taken.`);
    return e;
  }

  /** A user needs a password, an email (for Google sign-in), or both. */
  async add(
    name: string,
    password: string | undefined,
    role: Role = "learner",
    learnerId?: string,
    email?: string,
  ): Promise<User> {
    const clean = name.trim();
    const id = slug(clean);
    if (!id) throw new UserError("Name must have letters or numbers.");
    if (RESERVED.has(id)) throw new UserError(`"${clean}" is reserved. Pick another name.`);
    if (!password && !email) throw new UserError("Give a password, an email for Google sign-in, or both.");
    if (password) {
      const problem = passwordProblem(password);
      if (problem) throw new UserError(problem);
    }
    const users = this.all();
    if (users.some((u) => u.id === id || u.name.toLowerCase() === clean.toLowerCase())) {
      throw new UserError(`The name "${clean}" is taken.`);
    }
    const user: User = {
      id,
      name: clean,
      role,
      learnerId: learnerId ?? id,
      ...(password ? { passwordHash: await Bun.password.hash(password) } : {}),
      ...(email ? { email: this.checkEmail(users, email) } : {}),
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
    return u?.passwordHash && ok ? u : null;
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

  /** Set or clear (empty string) a user's email. */
  setEmail(id: string, email: string): User {
    const users = this.all();
    const u = users.find((x) => x.id === id);
    if (!u) throw new UserError("No such user.");
    if (!email.trim()) {
      if (!u.passwordHash) throw new UserError("This user has no password, so they need an email to sign in.");
      delete u.email;
    } else u.email = this.checkEmail(users, email, id);
    delete u.googleSub; // a new email means a new Google account may sign in
    this.save(users);
    return u;
  }

  /** Remember the Google account on first sign-in, so a later email change at Google keeps working. */
  linkGoogle(id: string, sub: string): void {
    const users = this.all();
    const u = users.find((x) => x.id === id);
    if (!u || u.googleSub === sub) return;
    u.googleSub = sub;
    this.save(users);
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
