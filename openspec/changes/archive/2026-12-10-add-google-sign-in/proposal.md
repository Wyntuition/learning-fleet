# Proposal: add Google sign-in

## Why

Friends forget passwords, and sending passwords around is awkward. With "Continue with Google", the owner invites a friend by their Google email, and the friend signs in with one tap on their phone. It builds on `add-user-accounts`.

## Who it is for

- **Invited learners:** sign in with Google instead of a password.
- **The owner (admin):** invites by email; can still use a password, and has a password fallback if Google is down or not set up.

## What Changes

- A **Continue with Google** button on the sign-in page, shown only when Google is configured.
- Users get an optional **email**. Google sign-in works only for a user whose email matches the Google account's **verified** email. No account is created by Google sign-in (invite-only stays).
- An admin can add a user with an email and **no password** (Google only), or with both.
- Users screen: email field when adding a user, and the email shown in the list; an admin can set or change a user's email.
- `scripts/users.sh add <name> --email <address>` and `scripts/users.sh email <name> <address>`.
- A reference architecture doc for Google sign-in, for reuse in other projects.

## Out of scope

- Open sign-up with Google, other providers (Apple, GitHub), Google API access (Gmail, Drive), refresh tokens.
- Changing the stocks repo. Findings about it go in the reference doc only.

## Capabilities

### New Capabilities

- `google-sign-in`: sign-in with Google for invited emails, the email on each user, and users who have no password.

### Modified Capabilities

- None. It builds on `user-accounts` (from `add-user-accounts`, not archived yet) without changing its requirements.

## Impact

- New `packages/web/src/google.ts` (OAuth 2.0 / OpenID Connect with PKCE, no new dependency).
- `server.ts`: `/auth/google` and `/auth/google/callback`; `users.ts`: `email` field and password-less users; `auth.ts`: sign-in page button; `app.html`: Users screen email.
- Config: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, optional `GOOGLE_REDIRECT_URI`. Network: the server calls `oauth2.googleapis.com`.
- Docs: `docs/deploy-railway.md` (Google setup), new `docs/reference/google-sign-in.md`.
