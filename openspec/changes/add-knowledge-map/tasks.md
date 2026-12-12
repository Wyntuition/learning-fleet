# Tasks: map all fields of knowledge

## 1. Schema and code

- [x] 1.1 Map and profile schemas in `packages/contract` (strict, so a typo in a key fails). Verify: `bun run typecheck`.
- [x] 1.2 `packages/substrate/src/map.ts`: `loadMap`, `loadProfiles`, `selectTopics`, `checkMap`. Verify: `map.test.ts`.
- [x] 1.3 `bun run learn map [--profile ID] [--json]`. Verify: run with each profile.

## 2. Data

- [x] 2.1 11 domains and 84 disciplines from ISCED-F 2013, 2 augmented for AI. Verify: `checkMap` clean.
- [x] 2.2 340 topics with levels; link all 36 topic nodes. Verify: `learn map` says 36 written.
- [x] 2.3 50 foundation topics, at least one per domain. Verify: test.
- [x] 2.4 Profiles: foundations, ai-builder, well-rounded, everything. Verify: test.
- [ ] 2.5 Owner reviews the topic lists and the foundations set.

## 3. Docs

- [x] 3.1 `docs/substrate/knowledge-map.md`; link from `taxonomy.md`.

## 4. Wrap up

- [x] 4.1 `bun run typecheck && bun test`.
