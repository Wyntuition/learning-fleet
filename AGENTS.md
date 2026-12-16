# Learning Fleet: notes for agents

- Read CLAUDE.md for the project rules: checks, web app, user guide, planning and deploy.
- Checks: run `scripts/check.sh` (typecheck, tests, user guide, OpenSpec archive). CI runs the same script; run it yourself before any deploy that skips CI.
- User guide: a PR that changes what a learner sees or does must update its page in `docs/guide/` in the same PR. See [docs/guide/README.md](docs/guide/README.md). PR label `no-guide` only for changes learners cannot see.
- Deploy: Railway does not deploy on push. After you merge a PR into `main`, deploy `main` to production and check `/healthz`. Steps: [docs/deploy-railway.md](docs/deploy-railway.md), "Deploy after a merge (agents)".
- OpenSpec: only for bigger changes to how the app behaves, not for content-only work. Archive the change in the same PR, just before merge (`scripts/check.sh` fails on a merged change that is not archived). See [docs/openspec.md](docs/openspec.md).
- To add content (a new discipline, a new topic, or new content in a topic), follow [docs/add-content.md](docs/add-content.md). Do the final checklist before you say the work is done.
- PR previews: create one (`scripts/preview.sh up <PR>` or the `preview` label) only when wyn asks for it. Never on your own, and not as part of a merge or deploy. Remove it with `scripts/preview.sh down <PR>` when the PR merges.
