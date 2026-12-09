# scripts/

Shell scripts for tasks outside the app itself. Run them from anywhere; each one moves to the repo root first.

## deploy.sh

Deploys the web app to Railway from your computer (no CI needed), or runs the production image locally.
Full guide: [docs/deploy-railway.md](../docs/deploy-railway.md).

| Command | `bun run` alias | What it does |
|---|---|---|
| `scripts/deploy.sh install` | `deploy:install` | Installs Bun if it is missing (asks first), installs the Railway CLI (Homebrew, else npm, else Bun), runs `bun install`, and signs you in to Railway. Skips each step that is already done. |
| `scripts/deploy.sh setup` | `deploy:setup` | One time. Runs `install`, links this folder to a Railway project, creates the service, adds a volume at `/app/learners`, and sets `LEARNING_FLEET_PASSWORD`. |
| `scripts/deploy.sh up` | `deploy` | Runs typecheck and tests, then uploads this folder with `railway up`. Railway builds it with the `Dockerfile`. |
| `scripts/deploy.sh logs` | `deploy:logs` | Follows the Railway logs. |
| `scripts/deploy.sh open` | none | Opens the Railway dashboard for the project. |
| `scripts/deploy.sh docker` | `docker` | Builds the production image and runs it on http://localhost:8788, with `./learners` as the volume. |
| `scripts/deploy.sh help` | none | Shows the commands. |

Options:

- `--skip-checks` (with `up`): deploy without typecheck and tests.
- `--service NAME`: use another Railway service. Default `learning-fleet`, or `$RAILWAY_SERVICE`.

Environment:

- `LEARNING_FLEET_PASSWORD`: used by `setup` (else it asks) and by `docker` (else `local-docker-pass`).
- `RAILWAY_SERVICE`: default service name.

The `bun run` aliases need Bun. On a new computer, run `scripts/deploy.sh install` first; it needs only bash and curl.
