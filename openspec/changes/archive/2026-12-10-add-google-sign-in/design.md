# Design: add Google sign-in

## Context

- `add-user-accounts` gives us users in `learners/users.json`, signed session cookies, and a server-rendered sign-in page. Sessions do not care how a user signed in.
- The stocks repo signs in with Google through `google-auth-library` on Express + Prisma (`backend/src/services/googleAuthService.ts`, `backend/src/routes/auth.ts`). Its code is tied to Express, Prisma and its invite tables, so we reuse the **flow and settings names**, not the code.
- Stocks sends `state` only to carry an invite code. It does not bind `state` to the browser, and it uses no PKCE and no nonce. We fix those here and record them in the reference doc.

## Goals / Non-Goals

**Goals:** one-tap sign-in on phones; no new dependency; invite-only; safe against login CSRF and code injection.
**Non-Goals:** Google API scopes, refresh tokens, account creation through Google.

## Decisions

### Authorization code flow with PKCE, state and nonce; no library
`GET /auth/google` makes `state`, `nonce` and a PKCE `code_verifier`, keeps them in a short-lived (10 min), HttpOnly, signed cookie `lf_oauth`, and redirects to `https://accounts.google.com/o/oauth2/v2/auth` with `scope=openid email profile`, `code_challenge_method=S256`, `prompt=select_account`.
`GET /auth/google/callback` checks `state` against the cookie, then POSTs the code, `code_verifier` and client secret to `https://oauth2.googleapis.com/token`.
*Alternative:* `google-auth-library` (as in stocks) or `arctic`. Both work; the flow is about 120 lines with `fetch` and `crypto`, and we avoid a dependency and its updates.

### Trust the ID token from the token endpoint, and check its claims
The ID token comes straight from Google's token endpoint over TLS, authenticated with our client secret. OpenID Connect Core 3.1.3.7 allows TLS to stand in for signature checks in this case, so we do not fetch Google's keys. We still check `iss` (`https://accounts.google.com` or `accounts.google.com`), `aud` = our client id, `exp` in the future, `nonce` = the cookie's nonce, and `email_verified` = true.
*Alternative:* verify the JWT signature against Google's JWKS. More code and a key cache for no gain in this flow. The reference doc notes when it is required (ID tokens that arrive from the browser, as with Google Identity Services one-tap).

### Match users by verified email; never create users
A user may have an `email`. On callback we find the user whose email equals the Google email (case-insensitive). If none, the sign-in page says "No invite for <email>. Ask the person who invited you." We also store the Google `sub` on first match and prefer it afterwards, so a later email change at Google keeps working.
*Alternative:* open sign-up with Google plus an allow-list. Rejected: the owner wants invite-only.

### Users can be password-less
`passwordHash` becomes optional. Password sign-in fails for such users with the same "Wrong name or password" message. Account screen: a password-less user can set a password (no current password needed), so they have a fallback.

### Redirect URI
`GOOGLE_REDIRECT_URI` if set, else `<origin>/auth/google/callback`, where origin comes from `x-forwarded-proto` and `host` (Railway sets both). The URI must match one registered on the Google OAuth client exactly.

### Google is optional
If `GOOGLE_CLIENT_ID` or `GOOGLE_CLIENT_SECRET` is missing, the button is hidden and `/auth/google*` answers 404. Password sign-in always remains for admins.

## Risks / Trade-offs

- [Google OAuth app in "Testing" mode only allows listed test users] → The setup guide says to publish the app (scopes `openid email profile` need no Google review) or to add each friend as a test user.
- [In an iPhone home-screen app, Google opens in the same window] → The flow is plain redirects, so it returns to the app. Tested as far as possible in desktop Chromium; real-device check is on the manual walk.
- [Someone controls a Google account with an invited email] → Same trust as email-based invites; only verified emails count.

## Migration Plan

Deploy with no Google settings: nothing changes. Then create the OAuth client, set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in Railway, and add emails to users. Rollback: unset the two variables.
