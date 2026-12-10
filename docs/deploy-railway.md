# Deploy to Railway and use it on your phone

The web app (`bun run web`) runs as one Railway service, built from the `Dockerfile`.
On your phone, open the URL and add it to your home screen. It then opens full screen like an app (PWA).

## How it deploys

| Way | When | What runs |
|---|---|---|
| **CI/CD** | You merge to `main` | GitHub Actions (`.github/workflows/ci.yml`) runs typecheck, tests and a Docker build. Railway's GitHub integration builds `main` and deploys it. |
| **Local** | Any time, without CI | `scripts/deploy.sh up` runs typecheck and tests, then `railway up` uploads this folder. Railway builds it with the same `Dockerfile` and `railway.json`. |
| **Local, no Railway** | To try the production image | `scripts/deploy.sh docker` builds the image and runs it on http://localhost:8788 with `./learners` as the volume. |

This is the same model as the stocks repo: Dockerfile builder, `railway.json` in the repo, a health check path, and Railway deploys `main`.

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
scripts/deploy.sh up --skip-checks   # deploy without typecheck and tests
scripts/deploy.sh logs               # follow the logs
scripts/deploy.sh open               # open the Railway dashboard
scripts/deploy.sh docker             # run the production image locally
```

Each command also has a `bun run` alias (`deploy`, `deploy:logs`, `docker`, ...). See [scripts/README.md](../scripts/README.md).

## Put it on your phone

1. Open the Railway URL in Safari (iPhone) or Chrome (Android) and sign in.
2. iPhone: Share > **Add to Home Screen**. Android: menu > **Install app** (or **Add to Home screen**).
3. Open it from the home screen. It stays signed in for a year on that device. Change the password to sign every device out.

## Settings

| Variable | Default | Notes |
|---|---|---|
| `LEARNING_FLEET_PASSWORD` | none | Required when `HOST` is not loopback. The server does not start without it. |
| `HOST` | `127.0.0.1` (`0.0.0.0` in the image) | Address to listen on. |
| `PORT` | Railway sets it | Falls back to `WEB_PORT`, then `8788`. |
| `LEARNER_ID` | `default` | Which learner's progress to use. |

`/healthz` answers `ok` without sign-in. Railway uses it to know the deploy is healthy.

## What is kept, and what is not

- **Kept:** your progress, notes and reviews in `learners/` (on the volume).
- **Not kept across deploys:** changes the app writes into `library/`, `reports/` or `proposals/` on the server, for example a sign-off from the **Sign off** screen or a draft from **Build**. Each deploy starts again from the repo. Do sign-offs and authoring locally and commit them, or accept that server edits are temporary.
- Back up your progress with `railway volume` or by downloading `learners/default/state.yaml` from a shell (`railway ssh`).
