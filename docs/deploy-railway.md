# Deploy to Railway and use it on your phone

The web app (`bun run web`) runs as one Railway service, built from the `Dockerfile`.
On your phone, open the URL and add it to your home screen. It then opens full screen like an app (PWA).

## How it deploys

| Way | When | What runs |
|---|---|---|
| **Agent, after merge** | An agent merges a PR into `main` | The agent deploys `main` through the Railway API. See [Deploy after a merge (agents)](#deploy-after-a-merge-agents). This is the way in use now: the service has no GitHub trigger, so a push to `main` does not deploy by itself. |
| **CI/CD** (not set up) | You merge to `main` | GitHub Actions (`.github/workflows/ci.yml`) runs `scripts/check.sh` (typecheck, tests, user guide) and a Docker build. Railway would build and deploy `main` only after the Railway GitHub app has access to the repo and the service has a deploy trigger. |
| **Local** | Any time, without CI | `scripts/deploy.sh up` runs `scripts/check.sh` (typecheck, tests, user guide), then `railway up` uploads this folder. Railway builds it with the same `Dockerfile` and `railway.json`. |
| **Local, no Railway** | To try the production image | `scripts/deploy.sh docker` builds the image and runs it on http://localhost:8788 with `./learners` as the volume. |

This is the same model as the stocks repo: Dockerfile builder, `railway.json` in the repo and a health check path.

## Deploy after a merge (agents)

Rule: when an agent merges a PR into `main`, it deploys `main` to production right after, then checks that the deploy is healthy. No extra approval is needed for this deploy. Any other production change still needs the owner's go-ahead.

First run `scripts/check.sh` on the merged `main` (`git fetch origin main && git checkout --detach origin/main`). The API deploy does not run any checks, so this is the only check of the merged result. Deploy only if it passes.

From a cloud session, the Railway token is added by the network proxy, so `Authorization` can hold any dummy value:

```bash
SHA=$(git rev-parse origin/main)   # after git fetch origin main
curl -s https://backboard.railway.com/graphql/v2 -H "Content-Type: application/json" -H "Authorization: Bearer dummy" \
  -d '{"query":"mutation { serviceInstanceDeployV2(serviceId: \"5f5706e7-ebb9-41ff-bdf9-35e802db66cb\", environmentId: \"47b8098f-dc97-4634-913c-0278a77e674a\", commitSha: \"'$SHA'\") }"}'
# returns a deployment id; poll until SUCCESS (or FAILED / CRASHED):
curl -s https://backboard.railway.com/graphql/v2 -H "Content-Type: application/json" -H "Authorization: Bearer dummy" \
  -d '{"query":"{ deployment(id: \"<id>\") { status } }"}'
curl -s -o /dev/null -w '%{http_code}\n' https://learning-fleet-production.up.railway.app/healthz   # expect 200
```

From a computer with the Railway CLI signed in: check out `main`, then `scripts/deploy.sh up`.

If the deploy fails, report it and redeploy the previous commit of `main` the same way.

## One-time setup

All the install steps are in [`scripts/deploy.sh`](../scripts/README.md). On a new computer you need only bash and curl.

1. Run `scripts/deploy.sh setup`. It does these steps, and skips each one that is already done:
   - installs Bun if it is missing (it asks first),
   - installs the Railway CLI (Homebrew, else npm, else Bun) and runs `bun install`,
   - signs you in to Railway (`railway login`),
   - links this folder to a Railway project (pick an existing one or create one),
   - creates the service `learning-fleet` (use `--service NAME` to change it),
   - adds a volume at `/app/learners`, so your progress survives deploys,
   - asks for a password and sets `LEARNING_FLEET_PASSWORD` (12+ characters). The password goes in on stdin, not on the command line.
2. Give the service a public URL: Railway dashboard > the service > Settings > Networking > Generate Domain (or `railway domain`).
3. Deploy once with `scripts/deploy.sh up`.
4. For CI/CD: in the service's Settings > Source, connect the GitHub repo `learning-fleet`, branch `main`. Turn on **Wait for CI**, so a red build does not deploy.

To only install the tools (for example on a second computer), run `scripts/deploy.sh install`.

## Day to day

```bash
scripts/deploy.sh up                 # checks, then deploy what is in this folder (also uncommitted changes)
scripts/deploy.sh up --skip-checks   # deploy without scripts/check.sh
scripts/deploy.sh logs               # follow the logs
scripts/deploy.sh open               # open the Railway dashboard
scripts/deploy.sh docker             # run the production image locally
```

Each command also has a `bun run` alias (`deploy`, `deploy:logs`, `docker`, ...). See [scripts/README.md](../scripts/README.md).

## PR previews

Each pull request can run in its own Railway environment, `pr-<N>`, at `https://learning-fleet-pr-<N>.up.railway.app`.

- It is a copy of production's settings, so you sign in as `admin` with the production `LEARNING_FLEET_PASSWORD`.
- It has **no volume**: it starts with no progress, and its data is lost on each deploy. Production data is never touched.
- Google sign-in does not work there (the Google client only allows the production URL).
- **Only on request.** No PR gets a preview unless wyn asks for one. Agents: do not create a preview on your own.
- **With a label:** add the label `preview` to a PR. `.github/workflows/preview.yml` then deploys it, redeploys on each push, and deletes the environment when the label is removed or the PR closes. It needs the repo secret `RAILWAY_API_TOKEN` (Railway > Account Settings > Tokens). Without the secret it does nothing.
- **Time limit:** a preview is deleted on its own when it has had no new deploy for 24 hours. Change it with `PREVIEW_TTL_HOURS` (env var for the script, repo variable for GitHub). `scripts/preview.sh up` prunes old previews first, and `.github/workflows/preview-prune.yml` runs `scripts/preview.sh prune` once a day (08:17 UTC) (it needs the `RAILWAY_API_TOKEN` secret). `scripts/preview.sh list` shows when each one expires.
- **Cost:** an idle preview uses about 50 MB of memory and almost no CPU, so it costs about 2 cents a day (about $0.50 a month) at Railway's prices ($10 per GB of memory per month, $20 per vCPU per month). Measured on 2026-12-13 from Railway usage for production and earlier previews. A busy preview costs more.
- **By hand:** `scripts/preview.sh up 6` (deploy PR 6's latest commit), `scripts/preview.sh down 6`, `scripts/preview.sh list`. Set `RAILWAY_API_TOKEN` first.

## Put it on your phone (PWA)

The app is a Progressive Web App: once added to the home screen it opens full screen, with its own icon, like an installed app.

**iPhone (Safari):**
1. Open the app's URL in **Safari** (other iPhone browsers may not offer it).
2. Tap the **Share** button (square with an arrow), then **Add to Home Screen**, then **Add**.
3. Open **Learning** from the home screen and sign in. The home-screen app keeps its own sign-in, separate from Safari, so you sign in once more here.

**Android (Chrome):**
1. Open the URL in **Chrome** and sign in.
2. Tap **Install app** in the banner, or the menu (three dots) > **Install app** / **Add to Home screen**.

You stay signed in for a year on each device. Updates arrive by themselves: after a deploy, the next time you open the app it loads the new version.

## Accounts (you and your friends)

- Each person signs in with their **own name and password** and has their own progress in `learners/<name>/`.
- **First start:** if there are no users yet, the server creates one admin from `LEARNING_FLEET_PASSWORD`. The name is `LEARNING_FLEET_ADMIN` (default `admin`). This admin keeps the progress from before accounts (`learners/default`).
- **Invite a friend:** sign in as an admin, open **More > Users**, type their name and press **Add user**. Send them the URL, their name and the password shown (it is shown only once). They can change it under **More > Account**.
- **Admins vs learners:** only admins see Sign off, Build and Users. The server refuses those actions for learners.
- **Google sign-in (optional):** see below. Invite a friend by their Google email; a password is then optional.
- **Locked out?** Open a shell in the container with `railway ssh`, then run `scripts/users.sh reset admin`. It prints a new password. See [scripts/README.md](../scripts/README.md).
- Users and progress are both on the volume. Back up `learners/` to keep them.

## Google sign-in (optional, about 10 minutes)

1. Open [Google Cloud Console](https://console.cloud.google.com/), create a project (for example "learning-fleet").
2. **Google Auth Platform > Branding:** app name "Learning Fleet", your email as support email. **Audience:** External, then **Publish app** (the scopes below need no review). If you keep it in Testing, add each friend under Test users.
3. **Data access:** scopes `openid`, `.../auth/userinfo.email`, `.../auth/userinfo.profile` only.
4. **Clients > Create client > Web application.** Authorized redirect URIs:
   `https://learning-fleet-production.up.railway.app/auth/google/callback` (and `http://localhost:8788/auth/google/callback` for local tests). Copy the client ID and secret.
5. In Railway, service > Variables: set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`. The app redeploys and the sign-in page shows **Continue with Google**.
6. In the app, **More > Users:** add each friend with their Google email (password optional), or add your own email to your user.

How it works and a reusable checklist: [docs/reference/google-sign-in.md](reference/google-sign-in.md).

## Online voices for Listen

1. In Google Cloud Console, open the project that has the Google sign-in client (or any project with billing).
2. **APIs & Services > Library**: enable **Cloud Text-to-Speech API**.
3. **APIs & Services > Credentials > Create credentials > API key**. Edit it: **API restrictions > Restrict key > Cloud Text-to-Speech API**. Save.
4. In Railway, service > Variables: set `GOOGLE_TTS_API_KEY` to that key. The app redeploys.
5. On the phone, More > Listen voice shows **Online voices**. With no voice chosen yet, Listen uses the first online voice.

## Settings

| Variable | Default | Notes |
|---|---|---|
| `LEARNING_FLEET_PASSWORD` | none | Password of the first admin, used only when no users exist yet. On a public `HOST` with no users, the server does not start without it. |
| `LEARNING_FLEET_ADMIN` | `admin` | Name of that first admin. |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | none | Turn on Continue with Google when both are set. |
| `GOOGLE_REDIRECT_URI` | `<origin>/auth/google/callback` | Set it only if the URL Google returns to differs from the app's own URL. |
| `SESSION_SECRET` | random, saved in `learners/.session-secret` | Signs session cookies. Changing it signs everyone out. |
| `HOST` | `127.0.0.1` (`0.0.0.0` in the image) | Address to listen on. |
| `PORT` | Railway sets it | Falls back to `WEB_PORT`, then `8788`. |
| `ANTHROPIC_API_KEY` | none | Turns on **Check with AI** in Teach it back. Without it, learners grade themselves. Each check is one request (about 5 to 10 US cents with the default model). |
| `GOOGLE_TTS_API_KEY` | none | Turns on Google online voices (Chirp 3 HD) for Listen. They play with the phone screen off. A Google Cloud API key with the Cloud Text-to-Speech API on, restricted to that API. First 1M characters a month free, then US$30 per 1M. Audio is cached in `learners/.tts-cache/`, so each paragraph is paid for once. See "Online voices for Listen" below. |
| `LEARNING_FLEET_GRADER_MODEL` | `claude-opus-5-5` | Model for Check with AI. |
| `LEARNING_FLEET_GRADER` | on when a key is set | Set to `off` to hide Check with AI even when a key is set. |
| `LEARNER_ID` | `default` | Learner used when accounts are off (local use with no users). |

`/healthz` answers `ok` without sign-in. Railway uses it to know the deploy is healthy.

## What is kept, and what is not

- **Kept:** users, and everyone's progress, notes and reviews in `learners/` (on the volume).
- **Not kept across deploys:** changes the app writes into `library/`, `reports/` or `proposals/` on the server, for example a sign-off from the **Sign off** screen or a draft from **Build**. Each deploy starts again from the repo. Do sign-offs and authoring locally and commit them, or accept that server edits are temporary.
- Back up your progress with `railway volume` or by downloading `learners/default/state.yaml` from a shell (`railway ssh`).
