# Tasks: check that topics are complete

## 1. Checks

- [x] 1.1 `packages/doc-check/src/coverage.ts`: shape check, outline parsing, term matching, levels, diagram needs, `libraryCoverage`. Verify: `coverage.test.ts`.
- [x] 1.2 Glossary terms like "Acid / base" and "Metallic bond" find their bite. Verify: chemistry glossary 25/25 in bites.
- [x] 1.3 `learn check` reports malformed outlines. Verify: unit test of `parseOutline`.
- [x] 1.4 `level` on nodes (contract, default intro); `level: intro` on the chemistry node. Verify: `bun run typecheck`.

## 2. Report

- [x] 2.1 `bun run learn coverage [primer...] [--all] [--json]`. Verify: run on chemistry.
- [x] 2.2 `/api/coverage` and the Topic completeness table on Library health.

## 3. Diagrams

- [x] 3.1 Serve Mermaid from the web package at `/vendor/mermaid.min.js`; draw diagrams in the full reader, bite reader and sign-off. Verify: Playwright, 5 diagrams drawn in the harness ops primer, none left as code.

## 4. Phone layout

- [x] 4.1 Check Library health and a wide diagram at 390px with touch and at desktop width. Verify: Playwright screenshots; page `scrollWidth` 390.

## 5. Content

- [x] 5.1 `library/science/chemistry.outline.yaml` from AP Chemistry units 1–9 and OpenStax Chemistry 2e. Verify: `learn check` clean; owner reviews.
- [x] 5.2 `docs/learner/content-principles.md` and `docs/learner/topic-completeness.md`.

## 6. Wrap up

- [x] 6.1 `bun run typecheck && bun test`; `openspec validate add-topic-completeness --strict`.
