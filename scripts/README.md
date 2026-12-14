# scripts/

Shell scripts for tasks outside the app itself. Run them from anywhere; each one moves to the repo root first.

## check.sh

All checks before a merge or a deploy: typecheck, tests and the user guide check (`scripts/check-guide.ts`, rules in [docs/guide/README.md](../docs/guide/README.md)). CI runs this script, `scripts/deploy.sh up` runs it, and agents run it. Alias: `bun run check`.

| Option | What it does |
|---|---|
| `--base REF` | Compare the guide check with another branch. Default `origin/main`. |
| `--no-guide` | Skip only the rule "this change edits what learners see, so it must change `docs/guide/`". Same as the `no-guide` PR label in CI. The rule "every screen has a guide page" always runs. |

## deploy.sh

Deploys the web app to Railway from your computer (no CI needed), or runs the production image locally.
Full guide: [docs/deploy-railway.md](../docs/deploy-railway.md).

| Command | `bun run` alias | What it does |
|---|---|---|
| `scripts/deploy.sh install` | `deploy:install` | Installs Bun if it is missing (asks first), installs the Railway CLI (Homebrew, else npm, else Bun), runs `bun install`, and signs you in to Railway. Skips each step that is already done. |
| `scripts/deploy.sh setup` | `deploy:setup` | One time. Runs `install`, links this folder to a Railway project, creates the service, adds a volume at `/app/learners`, and sets `LEARNING_FLEET_PASSWORD`. |
| `scripts/deploy.sh up` | `deploy` | Runs `scripts/check.sh`, then uploads this folder with `railway up`. Railway builds it with the `Dockerfile`. |
| `scripts/deploy.sh logs` | `deploy:logs` | Follows the Railway logs. |
| `scripts/deploy.sh open` | none | Opens the Railway dashboard for the project. |
| `scripts/deploy.sh docker` | `docker` | Builds the production image and runs it on http://localhost:8788, with `./learners` as the volume. |
| `scripts/deploy.sh help` | none | Shows the commands. |

Options:

- `--skip-checks` (with `up`): deploy without `scripts/check.sh`.
- `--service NAME`: use another Railway service. Default `learning-fleet`, or `$RAILWAY_SERVICE`.

Environment:

- `LEARNING_FLEET_PASSWORD`: used by `setup` (else it asks) and by `docker` (else `local-docker-pass`).
- `RAILWAY_SERVICE`: default service name.

The `bun run` aliases need Bun. On a new computer, run `scripts/deploy.sh install` first; it needs only bash and curl.

## preview.sh

PR preview environments on Railway (see "PR previews" in [docs/deploy-railway.md](../docs/deploy-railway.md)). Needs `RAILWAY_API_TOKEN`.

| Command | `bun run` alias | What it does |
|---|---|---|
| `scripts/preview.sh up <PR>` | `preview` | Creates environment `pr-<PR>` (copy of production, no volume) if needed, deploys the PR's latest commit, prints the URL. |
| `scripts/preview.sh down <PR>` | `preview:down` | Deletes that environment. |
| `scripts/preview.sh list` | none | Lists preview environments and when each one expires. |
| `scripts/preview.sh prune [--dry-run]` | none | Deletes previews with no deploy for `PREVIEW_TTL_HOURS` (default 24). |

## users.sh

Manages the app's users on the machine that runs the app (your computer, or the Railway container through `railway ssh`). The app's **More > Users** screen does the same for signed-in admins.

| Command | What it does |
|---|---|
| `scripts/users.sh list` | Lists users, their role and progress folder. |
| `scripts/users.sh add <name> [--admin] [--email <addr>] [--no-password]` | Adds a user. Prints a new random password once. `--email` lets them use Continue with Google; `--no-password` makes a Google-only user. |
| `scripts/users.sh email <name> <addr>` | Sets the email used for Google sign-in (`""` removes it). |
| `scripts/users.sh reset <name>` | Sets a new password (printed once) and signs that user out everywhere. |
| `scripts/users.sh remove <name>` | Removes the account. Their progress folder stays. You cannot remove the last admin. |

Add `--stdin` to `add` or `reset` to give the password yourself, for example `printf '%s' "$PW" | scripts/users.sh reset admin --stdin`.
Env: `LEARNERS_DIR` (default `<repo>/learners`).
