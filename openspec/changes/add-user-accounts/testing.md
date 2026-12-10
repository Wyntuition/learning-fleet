# Testing: add user accounts

## Manual walk (about 10 minutes)

Start: `HOST=0.0.0.0 LEARNING_FLEET_PASSWORD=correct-horse-battery WEB_PORT=8790 bun run web` with an empty `learners/` (or a copy). Use a phone-sized window (390px) and a desktop window.

1. Open the app. You see the sign-in page with Name and Password.
2. Sign in as `admin` / `correct-horse-battery`. Today opens with the earlier `default` progress.
3. More > Users. Add `Sam` (learner) with a 12+ character password. Sam is listed.
4. In a private window, sign in as `sam`. The goal is empty. The menu has no Sign off, Build or Users.
5. As Sam, set a goal and mark a topic read. As admin, reload: admin's progress did not change.
6. As Sam, More > Account > change password. Sign in again elsewhere with the new one.
7. As admin, reset Sam's password. Sam's window goes to sign-in on the next action.
8. As admin, remove Sam. `learners/sam/` still exists.

## Acceptance cases

| # | Case | Expect |
|---|---|---|
| A1 | Wrong password, or unknown name | "Wrong name or password", after a delay |
| A2 | `SAM` instead of `sam` | Signs in |
| A3 | Learner POSTs `/api/verify`, `/api/author`, `/api/users` | 403, nothing changes |
| A4 | Not signed in: `/api/overview` | 401; `/` redirects to `/login` |
| A5 | Not signed in: `/healthz`, `/manifest.webmanifest`, `/sw.js`, `/icons/icon-192.png` | 200 |
| A6 | Restart the server | Still signed in |
| A7 | Add a user with an 11-character password | Refused with the minimum length |
| A8 | Add `sam` when `Sam` exists | Refused: name taken |
| A9 | Remove the only admin | Refused |
| A10 | Public host, no users file, no bootstrap password | Server exits with a message |
| A11 | `bun run web` on 127.0.0.1 with no users file | Opens without sign-in |
| A12 | `scripts/users.sh reset admin` | New password works; old sessions end |
