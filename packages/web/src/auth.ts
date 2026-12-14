import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { MIN_PASSWORD, type User } from "./users";

/** Paths anyone can load: the health check, the sign-in page, and the PWA files the browser fetches before sign-in. */
const PUBLIC = new Set(["/healthz", "/login", "/manifest.webmanifest", "/sw.js"]);
export const COOKIE = "lf_session";
const YEAR = 60 * 60 * 24 * 365;

export function isLoopback(host: string): boolean {
  return host === "127.0.0.1" || host === "localhost" || host === "::1";
}

/**
 * Why the server must not start, or null.
 * On a public address there must be a way to sign in: users already exist, or a bootstrap password makes the first admin.
 */
export function startupProblem(host: string, bootstrapPassword: string | undefined, hasUsers: boolean): string | null {
  if (bootstrapPassword !== undefined && bootstrapPassword.length < MIN_PASSWORD) {
    return `LEARNING_FLEET_PASSWORD must be at least ${MIN_PASSWORD} characters.`;
  }
  if (!isLoopback(host) && !hasUsers && !bootstrapPassword) {
    return `HOST=${host} is not loopback and there are no users. Set LEARNING_FLEET_PASSWORD (${MIN_PASSWORD}+ characters) to create the first admin.`;
  }
  return null;
}

export function isPublicPath(path: string): boolean {
  return PUBLIC.has(path) || path.startsWith("/icons/");
}

/** SESSION_SECRET if set, else a random secret kept on the volume so deploys do not sign everyone out. */
export function loadSecret(dir: string, fromEnv = process.env.SESSION_SECRET): string {
  if (fromEnv) return fromEnv;
  const file = join(dir, ".session-secret");
  if (existsSync(file)) return readFileSync(file, "utf8").trim();
  mkdirSync(dir, { recursive: true });
  const secret = randomBytes(32).toString("hex");
  writeFileSync(file, secret, { mode: 0o600 });
  return secret;
}

function sign(secret: string, data: string): string {
  return createHmac("sha256", secret).update(data).digest("base64url");
}

function same(a: string, b: string): boolean {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/** Cookie value: id.version.expiry.signature. */
export function sessionValue(secret: string, user: Pick<User, "id" | "sessionVersion">, now = Date.now()): string {
  const data = `${user.id}.${user.sessionVersion}.${Math.floor(now / 1000) + YEAR}`;
  return `${data}.${sign(secret, data)}`;
}

/** The user a cookie value belongs to, or null if it is forged, expired, from an old password, or the user is gone. */
export function readSession(
  secret: string,
  value: string | null,
  lookup: (id: string) => Pick<User, "id" | "sessionVersion"> | undefined,
  now = Date.now(),
): string | null {
  if (!value) return null;
  const parts = value.split(".");
  if (parts.length !== 4) return null;
  const [id, version, expiry, sig] = parts as [string, string, string, string];
  if (!same(sig, sign(secret, `${id}.${version}.${expiry}`))) return null;
  if (Number(expiry) * 1000 < now) return null;
  const user = lookup(id);
  if (!user || user.sessionVersion !== Number(version)) return null;
  return user.id;
}

export function readCookie(req: Request, name: string): string | null {
  for (const part of (req.headers.get("cookie") ?? "").split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return v.join("=");
  }
  return null;
}

function isHttps(req: Request): boolean {
  return req.headers.get("x-forwarded-proto") === "https" || new URL(req.url).protocol === "https:";
}

export function sessionCookie(req: Request, value: string): string {
  return `${COOKIE}=${value}; Path=/; Max-Age=${YEAR}; HttpOnly; SameSite=Lax${isHttps(req) ? "; Secure" : ""}`;
}

export function clearCookie(): string {
  return `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax`;
}

/** Only same-site paths, so the sign-in form cannot be used to send people to another site. */
export function safeNext(next: string | null): string {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : "/";
}

const GOOGLE_G = `<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17.1z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-2.9-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.7l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.6-4.1-13.5-9.9l-7.9 6.1C6.6 42.6 14.6 48 24 48z"/></svg>`;

export function loginPage(error: string | null, next: string, name = "", google = false): string {
  const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#2f5bea">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Learning">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
<title>Sign in · Learning Fleet</title>
<style>
  :root { color-scheme: light dark; --bg:#f7f7f4; --card:#fff; --ink:#1d2330; --muted:#667085; --line:#e3e3dc; --accent:#2f5bea; --bad:#c0392b; }
  @media (prefers-color-scheme: dark) { :root { --bg:#14161b; --card:#1d2027; --ink:#e8eaf0; --muted:#98a2b3; --line:#2c303a; --accent:#7b9bff; --bad:#ff7b6b; } }
  * { box-sizing: border-box; }
  body { margin:0; min-height:100dvh; display:grid; place-items:center; background:var(--bg); color:var(--ink);
         font:16px/1.5 system-ui,sans-serif; padding:1rem; }
  form { width:min(22rem,100%); background:var(--card); border:1px solid var(--line); border-radius:12px; padding:1.4rem; }
  h1 { font-size:1.2rem; margin:0 0 1rem; }
  label { display:block; font-size:.85rem; color:var(--muted); margin-bottom:.25rem; }
  input, button { font:inherit; width:100%; min-height:44px; border-radius:8px; padding:.5rem .75rem; }
  input { border:1px solid var(--line); background:var(--bg); color:var(--ink); margin-bottom:.8rem; font-size:16px; }
  button { border:0; background:var(--accent); color:#fff; font-weight:600; }
  .err { color:var(--bad); margin:0 0 .8rem; }
  .hint { color:var(--muted); font-size:.8rem; margin:.9rem 0 0; }
  a.google { display:flex; align-items:center; justify-content:center; gap:.6rem; min-height:44px; border-radius:8px;
             border:1px solid var(--line); background:var(--card); color:var(--ink); text-decoration:none; font-weight:600; }
  .or { display:flex; align-items:center; gap:.6rem; color:var(--muted); font-size:.8rem; margin:1rem 0; }
  .or::before, .or::after { content:""; flex:1; border-top:1px solid var(--line); }
</style></head>
<body><form method="post" action="/login">
  <h1>Learning Fleet</h1>
  ${error ? `<p class="err">${esc(error)}</p>` : ""}
  ${google ? `<a class="google" href="/auth/google?next=${encodeURIComponent(next)}">${GOOGLE_G}Continue with Google</a><div class="or">or</div>` : ""}
  <input type="hidden" name="next" value="${esc(next)}">
  <label for="name">Name</label>
  <input id="name" name="name" value="${esc(name)}" autocomplete="username" autocapitalize="none" spellcheck="false" ${name ? "" : "autofocus"} required>
  <label for="password">Password</label>
  <input id="password" type="password" name="password" autocomplete="current-password" ${name ? "autofocus" : ""} required>
  <button type="submit">Sign in</button>
  <p class="hint">No account? Ask the person who invited you.</p>
</form></body></html>`;
}
