# Tasks: add Google sign-in

## 1. Users

- [x] 1.1 `users.ts`: optional `email` (unique, case-insensitive) and `googleSub`; optional `passwordHash`; `add` with email and/or password; `setEmail`; `findByEmail`; password sign-in fails for password-less users. Verify: `users.test.ts`.

## 2. Google flow

- [x] 2.1 `google.ts`: config from env, auth URL with state, nonce and PKCE; signed `lf_oauth` cookie (10 min); token exchange; ID token claim checks (iss, aud, exp, nonce, email_verified). Verify: `google.test.ts` with a fake token endpoint.
- [x] 2.2 `server.ts`: `/auth/google`, `/auth/google/callback`; match by `googleSub` then email; errors on the sign-in page; 404 when not configured. Verify: test with a fake Google server in `google.test.ts` or a manual run.

## 3. Screens (desktop and phone)

- [x] 3.1 Sign-in page: "Continue with Google" button when configured. Users screen: email on add, shown in the list, change email; password optional when email given. Account: set a password without a current one when you have none. Verify: screenshots at 390px.

## 4. Command line and docs

- [x] 4.1 `scripts/users.sh add <name> --email <addr> [--no-password]`, `scripts/users.sh email <name> <addr>`. Verify: run locally.
- [x] 4.2 `docs/deploy-railway.md`: Google Cloud setup (OAuth client, redirect URI, publish app), Railway variables. `docs/reference/google-sign-in.md`: reference architecture, checklist, findings on stocks. Verify: read through.

## 5. Check

- [x] 5.1 `bun run typecheck && bun test` pass. Verify: output.
- [x] 5.2 Walk `testing.md` cases that can run without real Google; real-device cases after deploy. Verify: results in the PR.

## Workflow follow-up

- After merge: set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in Railway, add emails to users, sign in on a phone.
- Archive after `add-user-accounts` is archived: `/openspec-archive-change add-google-sign-in`.
