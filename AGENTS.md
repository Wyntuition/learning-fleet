# Learning Fleet: notes for agents

- Read CLAUDE.md for the project rules: checks, web app, planning and deploy.
- Deploy: Railway does not deploy on push. After you merge a PR into `main`, deploy `main` to production and check `/healthz`. Steps: [docs/deploy-railway.md](docs/deploy-railway.md), "Deploy after a merge (agents)".
- To add content (a new discipline, a new topic, or new content in a topic), follow [docs/add-content.md](docs/add-content.md). Do the final checklist before you say the work is done.
- PR previews: create one (`scripts/preview.sh up <PR>` or the `preview` label) only when wyn asks for it. Never on your own, and not as part of a merge or deploy. Remove it with `scripts/preview.sh down <PR>` when the PR merges.
