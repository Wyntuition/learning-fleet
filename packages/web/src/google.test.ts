import { describe, expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { checkIdToken, decodeFlow, finishFlow, GoogleError, googleConfig, startFlow, type GoogleConfig } from "./google";

const SECRET = "test-secret";
const cfg = googleConfig({ GOOGLE_CLIENT_ID: "client-1.apps.googleusercontent.com", GOOGLE_CLIENT_SECRET: "s3cret" })!;
const req = new Request("http://app.test/auth/google", { headers: { "x-forwarded-proto": "https", host: "app.test" } });

const b64 = (o: object) => Buffer.from(JSON.stringify(o)).toString("base64url");
const idToken = (claims: Record<string, unknown>) => `${b64({ alg: "RS256" })}.${b64(claims)}.sig`;
const good = (nonce: string, extra: Record<string, unknown> = {}) => ({
  iss: "https://accounts.google.com",
  aud: cfg.clientId,
  exp: Math.floor(Date.now() / 1000) + 300,
  nonce,
  sub: "google-sub-1",
  email: "Sam@Example.com",
  email_verified: true,
  ...extra,
});

/** Starts a flow and returns what the browser would send back to the callback. */
function begin() {
  const { location, cookie } = startFlow(cfg, req, SECRET, "/#today");
  const auth = new URL(location);
  const flowValue = cookie.split(";")[0]!.split("=").slice(1).join("=");
  const flow = decodeFlow(SECRET, flowValue)!;
  return { auth, flowValue, flow };
}

describe("config", () => {
  test("off without both settings (G1)", () => {
    expect(googleConfig({})).toBeNull();
    expect(googleConfig({ GOOGLE_CLIENT_ID: "x" })).toBeNull();
  });
});

describe("startFlow", () => {
  test("sends PKCE, state, nonce and the derived redirect URI", () => {
    const { auth, flow } = begin();
    expect(auth.origin + auth.pathname).toBe("https://accounts.google.com/o/oauth2/v2/auth");
    expect(auth.searchParams.get("redirect_uri")).toBe("https://app.test/auth/google/callback");
    expect(auth.searchParams.get("scope")).toBe("openid email profile");
    expect(auth.searchParams.get("state")).toBe(flow.state);
    expect(auth.searchParams.get("nonce")).toBe(flow.nonce);
    expect(auth.searchParams.get("code_challenge")).toBe(createHash("sha256").update(flow.verifier).digest("base64url"));
    expect(auth.searchParams.get("code_challenge_method")).toBe("S256");
    expect(flow.next).toBe("/#today");
  });
  test("flow cookie is signed and expires", () => {
    const { flowValue } = begin();
    expect(decodeFlow("other-secret", flowValue)).toBeNull();
    expect(decodeFlow(SECRET, flowValue, Date.now() + 11 * 60 * 1000)).toBeNull();
    expect(decodeFlow(SECRET, flowValue.replace(/^./, "x"))).toBeNull();
  });
});

describe("finishFlow", () => {
  const callback = (state: string, code = "code-123") =>
    new Request(`http://app.test/auth/google/callback?state=${state}&code=${code}`, { headers: { "x-forwarded-proto": "https", host: "app.test" } });

  test("valid callback returns the identity and sends the verifier (G5)", async () => {
    const { flow, flowValue } = begin();
    const seen: { body?: URLSearchParams } = {};
    const f = (async (_u: unknown, init?: RequestInit) => {
      seen.body = new URLSearchParams(String(init?.body));
      return Response.json({ id_token: idToken(good(flow.nonce)) });
    }) as unknown as typeof fetch;
    const r = await finishFlow(cfg, callback(flow.state), SECRET, flowValue, f);
    expect(r.identity).toEqual({ sub: "google-sub-1", email: "Sam@Example.com", name: undefined });
    expect(r.next).toBe("/#today");
    expect(seen.body?.get("code_verifier")).toBe(flow.verifier);
    expect(seen.body?.get("redirect_uri")).toBe("https://app.test/auth/google/callback");
  });
  test("wrong or missing state is refused (G2)", async () => {
    const { flow, flowValue } = begin();
    const never = (async () => { throw new Error("must not call Google"); }) as unknown as typeof fetch;
    await expect(finishFlow(cfg, callback("forged"), SECRET, flowValue, never)).rejects.toBeInstanceOf(GoogleError);
    await expect(finishFlow(cfg, callback(flow.state), SECRET, null, never)).rejects.toBeInstanceOf(GoogleError);
  });
  test("Google refusing the code is refused", async () => {
    const { flow, flowValue } = begin();
    const bad = (async () => new Response("no", { status: 400 })) as unknown as typeof fetch;
    await expect(finishFlow(cfg, callback(flow.state), SECRET, flowValue, bad)).rejects.toThrow("refused");
  });
});

describe("checkIdToken", () => {
  const n = "nonce-1";
  test("accepts a good token", () => expect(checkIdToken(idToken(good(n)), cfg, n).sub).toBe("google-sub-1"));
  test("refuses wrong aud, iss, nonce, expired (G3)", () => {
    expect(() => checkIdToken(idToken(good(n, { aud: "other" })), cfg, n)).toThrow("another app");
    expect(() => checkIdToken(idToken(good(n, { iss: "https://evil.test" })), cfg, n)).toThrow("not from Google");
    expect(() => checkIdToken(idToken(good("other")), cfg, n)).toThrow("did not match");
    expect(() => checkIdToken(idToken(good(n, { exp: 1 })), cfg, n)).toThrow("too long");
  });
  test("refuses unverified email (G4)", () =>
    expect(() => checkIdToken(idToken(good(n, { email_verified: false })), cfg, n)).toThrow("verified"));
  test("refuses garbage", () => expect(() => checkIdToken("nope", cfg as GoogleConfig, n)).toThrow(GoogleError));
});
