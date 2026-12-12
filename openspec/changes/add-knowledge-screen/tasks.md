# Tasks: show the knowledge map in the app

## 1. Data and logic

- [x] 1.1 Optional `map_profile` on the learner state. Verify: old state files load (`bun test`).
- [x] 1.2 `packages/learner/src/knowledge.ts`: `knowledgeView` (profile, counts, domains, next). Verify: `knowledge.test.ts`.
- [x] 1.3 Count a map topic as written only when its node has a primer (8 science nodes are linked but planned). Verify: `learn map` says 28 written; map page rebuilt.

## 2. Web

- [x] 2.1 `GET /api/knowledge?profile=ID`, `POST /api/knowledge/profile`. Verify: curl.
- [x] 2.2 Knowledge screen: profile picker, progress, "Learn a little next", domains with topic chips; a "show topics outside this profile" switch. Verify: Playwright.
- [x] 2.3 Today line with a link to the screen. Rename the old "Map" link to "Topic graph".

## 3. Phone layout

- [x] 3.1 Check at 390px with touch and at desktop width: no sideways scroll, tap targets at least 44px, profile choice kept after reload. Verify: Playwright (page width 390, 0 small targets on touch).

## 4. Wrap up

- [x] 4.1 `bun run typecheck && bun test`; `openspec validate add-knowledge-screen --strict`.
