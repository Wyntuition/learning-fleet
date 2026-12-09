import { createHmac, timingSafeEqual } from "node:crypto";

/** Paths anyone can load: the health check, the sign-in page, and the PWA files the browser fetches before sign-in. */
const PUBLIC = new Set(["/healthz", "/login", "/manifest.webmanifest", "/sw.js"]);
export const COOKIE = "lf_session";
export const MIN_PASSWORD = 12;
const YEAR = 60 * 60 * 24 * 365;

export function isLoopback(host: string): boolean {
  return host === "127.0.0.1" || host === "localhost" || host === "::1";
}

/** Why the server must not start, or null. A server on a public address must have a password. */
export function startupProblem(host: string, password: string | undefined): string | null {
  if (password !== undefined && password.length < MIN_PASSWORD) {
    return `LEARNING_FLEET_PASSWORD must be at least ${MIN_PASSWORD} characters.`;
  }
  if (!isLoopback(host) && !password) {
    return `HOST=${host} is not loopback. Set LEARNING_FLEET_PASSWORD (${MIN_PASSWORD}+ characters) before you expose the app.`;
  }
  return null;
}

export function isPublicPath(path: string): boolean {
  return PUBLIC.has(path) || path.startsWith("/icons/");
}

/** The cookie value is derived from the password, so changing the password signs every device out. */
export function sessionToken(password: string): string {
  return createHmac("sha256", password).update("learning-fleet-session-v1").digest("hex");
}

function same(a: string, b: string): boolean {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function readCookie(req: Request, name: string): string | null {
  for (const part of (req.headers.get("cookie") ?? "").split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return v.join("=");
  }
  return null;
}

export function isSignedIn(req: Request, password: string): boolean {
  const got = readCookie(req, COOKIE);
  return got !== null && same(got, sessionToken(password));
}

export function checkPassword(given: string, password: string): boolean {
  return same(sessionToken(given), sessionToken(password));
}

function isHttps(req: Request): boolean {
  return req.headers.get("x-forwarded-proto") === "https" || new URL(req.url).protocol === "https:";
}

export function sessionCookie(req: Request, password: string): string {
  return `${COOKIE}=${sessionToken(password)}; Path=/; Max-Age=${YEAR}; HttpOnly; SameSite=Lax${isHttps(req) ? "; Secure" : ""}`;
}

export function clearCookie(): string {
  return `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax`;
}

/** Only same-site paths, so the sign-in form cannot be used to send people to another site. */
export function safeNext(next: string | null): string {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : "/";
}

export function loginPage(error: string | null, next: string): string {
  const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#2f5bea">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
<title>Sign in · Learning Fleet</title>
<style>
  :root { color-scheme: light dark; --bg:#f7f7f4; --card:#fff; --ink:#1d2330; --line:#e3e3dc; --accent:#2f5bea; --bad:#c0392b; }
  @media (prefers-color-scheme: dark) { :root { --bg:#14161b; --card:#1d2027; --ink:#e8eaf0; --line:#2c303a; --accent:#7b9bff; --bad:#ff7b6b; } }
  * { box-sizing: border-box; }
  body { margin:0; min-height:100dvh; display:grid; place-items:center; background:var(--bg); color:var(--ink);
         font:16px/1.5 system-ui,sans-serif; padding:1rem; }
  form { width:min(22rem,100%); background:var(--card); border:1px solid var(--line); border-radius:12px; padding:1.4rem; }
  h1 { font-size:1.2rem; margin:0 0 1rem; }
  input, button { font:inherit; width:100%; min-height:44px; border-radius:8px; padding:.5rem .75rem; }
  input { border:1px solid var(--line); background:var(--bg); color:var(--ink); margin-bottom:.8rem; font-size:16px; }
  button { border:0; background:var(--accent); color:#fff; font-weight:600; }
  .err { color:var(--bad); margin:0 0 .8rem; }
</style></head>
<body><form method="post" action="/login">
  <h1>Learning Fleet</h1>
  ${error ? `<p class="err">${esc(error)}</p>` : ""}
  <input type="hidden" name="next" value="${esc(next)}">
  <input type="password" name="password" placeholder="Password" autocomplete="current-password" autofocus required>
  <button type="submit">Sign in</button>
</form></body></html>`;
}
