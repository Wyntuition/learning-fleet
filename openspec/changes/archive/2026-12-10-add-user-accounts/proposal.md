# Proposal: add user accounts

## Why

The deployed app has one shared password and one learner (`default`). The owner wants to invite friends, and each person needs their own progress, notes and reviews. Edits to the shared library (sign-off, authoring) must stay with the owner.

## Who it is for

- **The owner (admin):** invites friends, resets their passwords, keeps their own existing progress.
- **Invited learners:** sign in with their own name and password and see only their own progress.

## What Changes

- Sign-in with **user name and password** instead of one shared password. **BREAKING** for the deployed app: the shared password becomes the admin's first password (see design).
- Each user has their own learner folder (`learners/<user>/`). The admin keeps the existing `default` progress.
- Two roles: `admin` and `learner`. Only admins can sign off docs, author or run maintenance (Build), and manage users.
- Admins add, reset and remove users from a **Users** screen in the app, and from `scripts/users.sh` (for example over `railway ssh`). No open sign-up.
- Every user can change their own password from an **Account** screen.
- Changing or resetting a password signs that user out on all devices.
- Local use (`bun run web` on 127.0.0.1 with no users) stays as it is: no sign-in, learner from `LEARNER_ID`.

## Out of scope

- Open self sign-up, email, password-reset emails, OAuth or other external identity providers.
- Sharing progress between users, leaderboards, groups.
- Per-user copies of the library. The library stays shared and read-only for learners.
- Rate limiting beyond a fixed delay on a wrong password.

## Capabilities

### New Capabilities

- `user-accounts`: users, roles, sign-in and sign-out, sessions, password change and reset, user management by admins, and the bootstrap of the first admin.

### Modified Capabilities

- None. There are no specs yet (`openspec/specs/` is empty).

## Impact

- `packages/web/src/server.ts`: per-request learner instead of one global `LEARNER`; admin checks on library-writing routes; new `/api/me`, `/api/account/password`, `/api/users*` routes.
- `packages/web/src/auth.ts`: user-based sessions replace the shared-password cookie.
- New `packages/web/src/users.ts` (store) and `packages/web/src/users-cli.ts`, plus `scripts/users.sh`.
- `packages/web/src/app.html`: sign-in with a name, Account and Users screens, admin-only nav items.
- Data: `learners/users.json` and `learners/.session-secret` on the Railway volume.
- Docs: `docs/deploy-railway.md`, `scripts/README.md`.
