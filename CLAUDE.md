# Learning Fleet

- Bun + TypeScript monorepo. Checks: `bun run typecheck && bun test`.
- Web app: `bun run web` (packages/web). It is used on phones as a PWA: keep every screen working at 390px with touch.
- Deploy: Railway from `main`, or `scripts/deploy.sh up`. See docs/deploy-railway.md and scripts/README.md.
- Planning: bigger changes go through OpenSpec in `openspec/changes/`. See docs/openspec.md and openspec/config.yaml.
- Adding content (a discipline, a topic, or content in a topic): follow docs/add-content.md. It lists the steps, the self-checks (`learn check`, `learn coverage`, `learn verify`) and a final checklist.
