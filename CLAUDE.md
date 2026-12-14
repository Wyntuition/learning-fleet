# Learning Fleet

- Bun + TypeScript monorepo. Checks: `bun run typecheck && bun test`.
- Web app: `bun run web` (packages/web). It is used on phones as a PWA: keep every screen working at 390px with touch.
- Deploy: Railway does not deploy on push. After you merge a PR into `main`, deploy `main` to production right away (Railway API from a cloud session, or `scripts/deploy.sh up`) and check `/healthz`. Steps: docs/deploy-railway.md, "Deploy after a merge (agents)".
- Planning: bigger changes go through OpenSpec in `openspec/changes/`. See docs/openspec.md and openspec/config.yaml.
- Adding content (a discipline, a topic, or content in a topic) or fact-checking content: follow docs/add-content.md (job D for fact checks). It lists the steps, the self-checks (`learn check`, `learn coverage`, `learn verify`) and a final checklist.
- PR previews: create one (`scripts/preview.sh up <PR>` or the `preview` label) only when wyn asks for it. Never on your own, and not as part of a merge or deploy. Remove it with `scripts/preview.sh down <PR>` when the PR merges.
