# Design: add user accounts

## Context

- `packages/web/src/server.ts` reads one learner id (`LEARNER`, from `LEARNER_ID`) at start-up and uses it in about 17 places.
- `packages/web/src/auth.ts` signs people in with one shared password (`LEARNING_FLEET_PASSWORD`). The cookie is an HMAC of that password.
- Learner state is already one folder per learner: `learners/<id>/state.yaml`. On Railway, `learners/` is the persistent volume. Nothing else persists.
- There is no database, and the project prefers files and no new services (see `openspec/config.yaml`).

## Goals / Non-Goals

**Goals:** per-user progress with the smallest change to the learner code; no new dependency; survives deploys; safe on the public internet for a handful of invited users.

**Non-Goals:** many users or high write rates (a JSON file is fine for tens of users); audit logs.

## Decisions

### Store users in `learners/users.json`
One JSON file on the volume: `{ users: [{ id, name, role, learnerId, passwordHash, sessionVersion, createdAt }] }`. Writes go to a temp file and are renamed, so a crash cannot leave half a file.
*Alternatives:* SQLite (`bun:sqlite`) is built in, but it adds a second storage style for a handful of rows. A Railway Postgres adds a service. Both are easy to move to later because all access goes through `users.ts`.

### Hash passwords with `Bun.password` (argon2id)
Built into Bun, so no dependency. Minimum password length 12, the same as today.

### Sessions: signed cookie, no server-side session table
Cookie `lf_session` = `userId.sessionVersion.expiry.signature`, where the signature is HMAC-SHA256 with a server secret. Lifetime one year (phones stay signed in, as today). The secret is `SESSION_SECRET` if set, else a random value saved once in `learners/.session-secret` (on the volume, so deploys do not sign everyone out).
Changing or resetting a password increments `sessionVersion`, so old cookies stop working (sign out everywhere). Removing a user makes their cookie fail because the user is not found.
*Alternative:* a session table in the file. Rejected: more writes, and nothing needs listing sessions.

### Per-request learner with `AsyncLocalStorage`
`route()` runs inside `context.run({ user, learnerId }, ...)`. The 17 uses of `LEARNER` become `learner()`, which reads the store. The learner package does not change.
*Alternative:* thread a `learnerId` argument through every helper. More churn for the same result.

### Roles and what admins only can do
`admin`: everything. `learner`: Today, Path, Topics, Search, reading, quizzes, reviews, notes, map, schema, read-only library health.
Admin-only routes: `/api/verify`, `/api/signoff*`, `/api/author`, `/api/maintain`, `/api/users*`, and `/api/check` with `online` or `citations`. The UI hides Sign off and Build for learners, but the server check is the real control.

### Bootstrap the first admin
On start, if `learners/users.json` does not exist and `LEARNING_FLEET_PASSWORD` is set, create one admin: name from `LEARNING_FLEET_ADMIN` (default `admin`), that password, and `learnerId: "default"` so the existing progress stays with the owner. After that, `LEARNING_FLEET_PASSWORD` is not used for sign-in.
Start-up rule: on a public `HOST`, the server refuses to start unless users exist or `LEARNING_FLEET_PASSWORD` can bootstrap one.

### Local mode does not change
On a loopback `HOST` with no users file, there is no sign-in and the learner is `LEARNER_ID` (default `default`), as today. If a users file exists, sign-in is on, also locally.

### Users get a learner id from their name
User ids are lower-case `a-z0-9-` slugs of the name, unique, and never `default`, `users` or a name starting with a dot. The learner folder is `learners/<id>/`. Names are compared case-insensitively at sign-in.

### Command line: `scripts/users.sh`
Wraps `bun run packages/web/src/users-cli.ts` with `list`, `add <name> [--admin]`, `reset <name>`, `remove <name>`. Passwords are read from stdin or generated and printed once. On Railway: `railway ssh` then `scripts/users.sh ...`.

## Risks / Trade-offs

- [Two requests write `users.json` at the same moment] → Writes are rare (admin actions, password changes); Bun handles requests on one thread and each write is synchronous, so writes cannot interleave.
- [The volume is lost] → Users and progress are lost together. Mitigation: document backups (`railway ssh`, copy `learners/`).
- [Password guessing] → 750 ms delay on every failed sign-in, same as today; argon2 is slow by design.
- [A removed user's folder stays] → Kept on purpose so a mistake can be undone; the admin can delete it by hand.

## Migration Plan

1. Deploy. On first start the server creates the admin from `LEARNING_FLEET_PASSWORD` with the `default` learner folder.
2. Existing cookies are in the old format and fail, so each device signs in once with the admin name and the same password.
3. The admin adds friends from the Users screen.
Rollback: deploy the previous commit. `users.json` is ignored by the old code, and progress in `learners/default/` is untouched.
