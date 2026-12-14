# Learning Fleet

- Bun + TypeScript monorepo. Checks: `scripts/check.sh` (or `bun run check`): typecheck, tests and the user guide check. CI runs the same script. Run it before you say work is done, and before any deploy that skips CI.
- User guide: `docs/guide/` (shown in the app under More > Help). A PR that changes what a learner sees or does (a screen, a button, a rule such as when reviews come back, a CLI command) must update its guide page in the same PR. A new screen needs a page that lists it in `screens`. Rules and page format: docs/guide/README.md. Only if learners cannot see the change, use the PR label `no-guide` (locally: `scripts/check.sh --no-guide`).
- Web app: `bun run web` (packages/web). It is used on phones as a PWA: keep every screen working at 390px with touch.
- Deploy: Railway does not deploy on push. After you merge a PR into `main`, deploy `main` to production right away (Railway API from a cloud session, or `scripts/deploy.sh up`) and check `/healthz`. Steps: docs/deploy-railway.md, "Deploy after a merge (agents)".
- Planning: bigger changes go through OpenSpec in `openspec/changes/`. See docs/openspec.md and openspec/config.yaml.
- Adding content (a discipline, a topic, or content in a topic) or fact-checking content: follow docs/add-content.md (job D for fact checks). It lists the steps, the self-checks (`learn check`, `learn coverage`, `learn verify`) and a final checklist.
- PR previews: create one (`scripts/preview.sh up <PR>` or the `preview` label) only when wyn asks for it. Never on your own, and not as part of a merge or deploy. Remove it with `scripts/preview.sh down <PR>` when the PR merges.
