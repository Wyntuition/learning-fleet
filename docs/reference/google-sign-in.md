# Reference architecture: "Continue with Google" for a small web app

Use this when you add Google sign-in to a server-rendered or single-page app that has its own backend. It is what `packages/web/src/google.ts` does in this repo (about 170 lines, no dependency), so you can copy that file and adapt the user lookup.

## The flow (OAuth 2.0 authorization code + PKCE, OpenID Connect)

```
Browser                         Your server                              Google
  | GET /auth/google ----------->|                                          |
  |                              | make state, nonce, PKCE verifier         |
  |                              | put them in a signed HttpOnly cookie     |
  |<-- 303 to accounts.google.com (client_id, redirect_uri, state, nonce,   |
  |        code_challenge=S256(verifier), scope=openid email profile)        |
  |---------------------------------------------------------------- sign in ->|
  |<---------------------------------- 302 /auth/google/callback?code&state --|
  | GET /auth/google/callback -->| check state == cookie.state              |
  |                              | POST oauth2.googleapis.com/token -------->|
  |                              |   code, client_secret, code_verifier     |
  |                              |<--------------------------- id_token -----|
  |                              | check iss, aud, exp, nonce, email_verified|
  |                              | find the invited user; create a session  |
  |<-- 303 to the app, session cookie set, flow cookie cleared               |
```

## Checklist

**Google Cloud (once per app):**
- [ ] Project > **Google Auth Platform** (APIs & Services > OAuth consent screen): app name, support email, scopes `openid`, `email`, `profile` only.
- [ ] Audience **External**. Then **Publish app** (these scopes need no Google review), or add every user under **Test users** (Testing mode allows only them).
- [ ] **Clients > Create client > Web application.** Authorized redirect URIs: every exact URL, e.g. `https://<app>.up.railway.app/auth/google/callback` and `http://localhost:8788/auth/google/callback`. No JavaScript origins are needed for this server flow.
- [ ] Use **one client per app** (not shared between apps), so each app's secret and redirect list stay separate.

**Server:**
- [ ] Settings: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` (secret store, never in git), optional `GOOGLE_REDIRECT_URI`. Feature off when either is missing.
- [ ] `state`: random, stored in a signed, HttpOnly, `SameSite=Lax`, short-lived (10 min) cookie scoped to `/auth/google`; compared in constant time on callback. This stops login CSRF.
- [ ] **PKCE** (`S256`): verifier in the same cookie, sent to the token endpoint. This stops a stolen code being used.
- [ ] `nonce`: in the auth request and checked in the ID token. This stops a replayed token.
- [ ] ID token checks: `iss` is `https://accounts.google.com` or `accounts.google.com`; `aud` is your client id; `exp` in the future; `email_verified` is `true`.
- [ ] Signature: not needed when the ID token comes straight from the token endpoint over TLS with your client secret (OpenID Connect Core 3.1.3.7). **Needed** when a token arrives from the browser (Google Identity Services one-tap / `g_id_onload`): verify against `https://www.googleapis.com/oauth2/v3/certs` or use `google-auth-library`'s `verifyIdToken`.
- [ ] Identify users by Google `sub` (stable). Use the email only to match an invite the first time, then store `sub`.
- [ ] Decide sign-up: invite-only (match an existing user by verified email; never create) or open (create on first sign-in). Do not create accounts by accident.
- [ ] Behind a proxy (Railway, Fly, Render): build the redirect URI from `x-forwarded-proto` and `host`, or set it explicitly.
- [ ] Ask for no scopes you do not use. No `access_type=offline` unless you call Google APIs later.
- [ ] Error pages: cancelled, not invited, expired flow, Google error. Show the email that was refused so the person knows which account they used.
- [ ] Tests: state mismatch, missing cookie, wrong aud/iss/nonce, expired, unverified email, not invited, invited (case-insensitive). A fake Google (auth + token endpoints) lets you run the whole flow locally; see `google.test.ts` and the change's `testing.md`.

**PWA / phones:**
- [ ] Plain redirects (not pop-ups) work in an installed iPhone home-screen app and return to it.
- [ ] Keep password sign-in (or another way in) for the admin, in case Google settings break.

## Library or not?

| Option | When |
|---|---|
| No library (`fetch` + `crypto`, like `google.ts`) | One provider, server flow, you want no dependency. |
| `arctic` (+ `oslo`) | Several providers with the same small API. |
| `google-auth-library` | You also call Google APIs, or verify browser-side ID tokens. |
| Auth.js / Better Auth / Lucia-style kits | Full auth with many providers and a database adapter. |

## Findings on the stocks repo (`backend/src/routes/auth.ts`, `services/googleAuthService.ts`)

Checked on 2026-12-10. Reusable: the settings names (`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REDIRECT_URI`), the invite gate, linking an existing user by email. Not reusable as code: it is tied to Express, Prisma and its invitation tables.

Gaps to fix there (not changed by this work):
1. **`state` is not tied to the browser.** It only carries `invite:<code>` and is not checked against a cookie, so a login CSRF is possible (an attacker can sign a victim into the attacker's account).
2. **No PKCE** in the auth request or token exchange.
3. **No `nonce`** in the auth request or ID token check.
4. It links a Google account to an existing user by email without requiring `email_verified` on that path. Check `emailVerified` before linking.
5. It asks for `access_type=offline` and `prompt=consent` although it does not need a refresh token for sign-in.

## A shared template later?

Two apps now use Google sign-in. If a third needs it, move `google.ts` and `users.ts` into a small shared package (or a template repo) with the checklist above as its README. Until then, copying the file and this doc is cheaper than keeping a package in step.
