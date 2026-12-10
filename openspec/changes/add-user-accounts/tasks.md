# Tasks: add user accounts

## 1. User store

- [x] 1.1 Add `packages/web/src/users.ts`: load and save `learners/users.json` (atomic write), id slugs, add, find by name (case-insensitive), reset, change password, remove (keeps files; refuses last admin), argon2 hashing with `Bun.password`, 12-character minimum. Verify: unit tests in `users.test.ts` pass.
- [x] 1.2 Bootstrap: create the first admin from `LEARNING_FLEET_PASSWORD` (name `LEARNING_FLEET_ADMIN`, default `admin`, learner `default`) when no users file exists. Verify: unit test.

## 2. Sessions and sign-in

- [x] 2.1 Rewrite `auth.ts` sessions: signed cookie `id.version.expiry.sig`, secret from `SESSION_SECRET` or `learners/.session-secret`; start-up rule for public hosts. Verify: `auth.test.ts` covers valid, tampered, expired, old version and removed user.
- [x] 2.2 Server: sign-in form with name and password, sign-out, 401 for API and redirect for pages, public PWA paths. Verify: manual run with `HOST=0.0.0.0`.
- [x] 2.3 Per-request learner with `AsyncLocalStorage`; replace the global `LEARNER`. Verify: `bun run typecheck`; two users in a manual run keep separate progress.

## 3. Roles and user management API

- [x] 3.1 Admin-only checks (403) on `/api/verify`, `/api/signoff*`, `/api/author`, `/api/maintain`, `/api/users*`, and online/citation checks. Verify: request as a learner returns 403.
- [x] 3.2 `/api/me`, `/api/account/password`, `/api/users` (list, add, reset, remove). Verify: manual run with curl.

## 4. App screens (desktop and phone)

- [x] 4.1 Sign-in page with name field. Account screen (who you are, change password, sign out). Users screen for admins. Hide Sign off, Build and Users for learners. Verify: screenshots at 390px and desktop.

## 5. Command line and docs

- [x] 5.1 `packages/web/src/users-cli.ts` and `scripts/users.sh` (list, add [--admin], reset, remove; password from stdin or generated). Verify: run each command locally.
- [x] 5.2 Update `docs/deploy-railway.md` (accounts, first admin, adding friends, `railway ssh` recovery) and `scripts/README.md`. Verify: read through.

## 6. Check

- [x] 6.1 `bun run typecheck && bun test` pass; Docker image builds and starts with a bootstrap password. Verify: command output.
- [x] 6.2 Walk `testing.md` against a local server. Verify: every case passes.

## Workflow follow-up

- After merge and a good deploy, archive with `/openspec-archive-change add-user-accounts`.
