// Google sign-in: OAuth 2.0 authorization code flow with PKCE, state and nonce (OpenID Connect). No library.
// Reference and checklist: docs/reference/google-sign-in.md
import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

export const FLOW_COOKIE = "lf_oauth";
const FLOW_SECONDS = 10 * 60;
const ISSUERS = new Set(["https://accounts.google.com", "accounts.google.com"]);

export interface GoogleConfig {
  clientId: string;
  clientSecret: string;
  /** Fixed redirect URI, or null to build it from the request's origin. */
  redirectUri: string | null;
  authEndpoint: string;
  tokenEndpoint: string;
}

/** Google sign-in is on only when both id and secret are set. */
export function googleConfig(env: Record<string, string | undefined> = process.env): GoogleConfig | null {
  const clientId = env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = env.GOOGLE_CLIENT_SECRET?.trim();
  if (!clientId || !clientSecret) return null;
  return {
    clientId,
    clientSecret,
    redirectUri: env.GOOGLE_REDIRECT_URI?.trim() || null,
    authEndpoint: env.GOOGLE_AUTH_ENDPOINT ?? "https://accounts.google.com/o/oauth2/v2/auth",
    tokenEndpoint: env.GOOGLE_TOKEN_ENDPOINT ?? "https://oauth2.googleapis.com/token",
  };
}

/** Origin as the browser sees it. Railway terminates TLS and sets x-forwarded-proto. */
export function publicOrigin(req: Request): string {
  const url = new URL(req.url);
  const proto = req.headers.get("x-forwarded-proto") ?? url.protocol.replace(":", "");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? url.host;
  return `${proto}://${host}`;
}

export function redirectUri(cfg: GoogleConfig, req: Request): string {
  return cfg.redirectUri ?? `${publicOrigin(req)}/auth/google/callback`;
}

const b64url = (b: Buffer) => b.toString("base64url");
const random = () => b64url(randomBytes(32));

interface Flow {
  state: string;
  nonce: string;
  verifier: string;
  next: string;
  exp: number;
}

function sign(secret: string, data: string): string {
  return createHmac("sha256", secret).update(`oauth:${data}`).digest("base64url");
}

function same(a: string, b: string): boolean {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

function encodeFlow(secret: string, flow: Flow): string {
  const data = b64url(Buffer.from(JSON.stringify(flow)));
  return `${data}.${sign(secret, data)}`;
}

export function decodeFlow(secret: string, value: string | null, now = Date.now()): Flow | null {
  if (!value) return null;
  const [data, sig] = value.split(".");
  if (!data || !sig || !same(sig, sign(secret, data))) return null;
  try {
    const flow = JSON.parse(Buffer.from(data, "base64url").toString()) as Flow;
    return flow.exp * 1000 >= now ? flow : null;
  } catch {
    return null;
  }
}

/** Where to send the browser, and the cookie that ties the callback to this browser. */
export function startFlow(
  cfg: GoogleConfig,
  req: Request,
  secret: string,
  next: string,
  now = Date.now(),
): { location: string; cookie: string } {
  const flow: Flow = { state: random(), nonce: random(), verifier: random(), next, exp: Math.floor(now / 1000) + FLOW_SECONDS };
  const challenge = b64url(createHash("sha256").update(flow.verifier).digest());
  const params = new URLSearchParams({
    client_id: cfg.clientId,
    redirect_uri: redirectUri(cfg, req),
    response_type: "code",
    scope: "openid email profile",
    state: flow.state,
    nonce: flow.nonce,
    code_challenge: challenge,
    code_challenge_method: "S256",
    prompt: "select_account",
  });
  const secure = publicOrigin(req).startsWith("https:") ? "; Secure" : "";
  // SameSite=Lax: the callback is a top-level GET from Google, so the cookie is sent.
  const cookie = `${FLOW_COOKIE}=${encodeFlow(secret, flow)}; Path=/auth/google; Max-Age=${FLOW_SECONDS}; HttpOnly; SameSite=Lax${secure}`;
  return { location: `${cfg.authEndpoint}?${params}`, cookie };
}

export function clearFlowCookie(): string {
  return `${FLOW_COOKIE}=; Path=/auth/google; Max-Age=0; HttpOnly; SameSite=Lax`;
}

export interface GoogleIdentity {
  sub: string;
  email: string;
  name?: string;
}

export class GoogleError extends Error {}

/** Claims of an ID token received straight from Google's token endpoint (TLS stands in for the signature, OIDC Core 3.1.3.7). */
export function checkIdToken(idToken: string, cfg: GoogleConfig, nonce: string, now = Date.now()): GoogleIdentity {
  const part = idToken.split(".")[1];
  if (!part) throw new GoogleError("Google sent an unreadable answer.");
  let c: Record<string, unknown>;
  try {
    c = JSON.parse(Buffer.from(part, "base64url").toString());
  } catch {
    throw new GoogleError("Google sent an unreadable answer.");
  }
  if (!ISSUERS.has(String(c.iss))) throw new GoogleError("The answer is not from Google.");
  const aud = Array.isArray(c.aud) ? c.aud : [c.aud];
  if (!aud.includes(cfg.clientId)) throw new GoogleError("The answer is for another app.");
  if (typeof c.exp !== "number" || c.exp * 1000 < now) throw new GoogleError("The sign-in took too long. Try again.");
  if (c.nonce !== nonce) throw new GoogleError("The sign-in did not match. Try again.");
  if (c.email_verified !== true || typeof c.email !== "string") {
    throw new GoogleError("Google has not verified this account's email.");
  }
  if (typeof c.sub !== "string") throw new GoogleError("Google sent an unreadable answer.");
  return { sub: c.sub, email: c.email, name: typeof c.name === "string" ? c.name : undefined };
}

/** Check the callback against the flow cookie, swap the code for tokens, and return the verified identity. */
export async function finishFlow(
  cfg: GoogleConfig,
  req: Request,
  secret: string,
  flowCookie: string | null,
  fetchImpl: typeof fetch = fetch,
): Promise<{ identity: GoogleIdentity; next: string }> {
  const url = new URL(req.url);
  if (url.searchParams.get("error")) throw new GoogleError("Google sign-in was cancelled.");
  const flow = decodeFlow(secret, flowCookie);
  const state = url.searchParams.get("state");
  if (!flow || !state || !same(state, flow.state)) throw new GoogleError("The sign-in expired or did not start here. Try again.");
  const code = url.searchParams.get("code");
  if (!code) throw new GoogleError("Google did not send a sign-in code. Try again.");
  const res = await fetchImpl(cfg.tokenEndpoint, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: cfg.clientId,
      client_secret: cfg.clientSecret,
      redirect_uri: redirectUri(cfg, req),
      grant_type: "authorization_code",
      code_verifier: flow.verifier,
    }),
  });
  if (!res.ok) throw new GoogleError("Google refused the sign-in. Try again.");
  const tokens = (await res.json()) as { id_token?: string };
  if (!tokens.id_token) throw new GoogleError("Google sent an unreadable answer.");
  return { identity: checkIdToken(tokens.id_token, cfg, flow.nonce), next: flow.next };
}
