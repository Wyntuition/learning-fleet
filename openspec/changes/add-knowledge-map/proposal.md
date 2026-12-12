# Proposal: map all fields of knowledge

## Why

The owner wants one map of all fields of knowledge, with levels, so that a learner can choose a small foundations set first and then go deeper only where they want. Today the library has 3 shelves and 36 topics. `docs/substrate/taxonomy.md` plans domains and disciplines from ISCED-F, but nothing is built.

## Who it is for

The owner (reviews the map, chooses what to write next). Later, invited learners, when the app shows the map and lets them pick a profile.

## What Changes

- **Map data** in `library/map/domains/`: all 11 ISCED-F 2013 broad fields (domains), their detailed fields (84 disciplines, 2 of them augmented for AI), and 334 topics.
- **Levels:** every map topic has `level` (intro, intermediate, advanced), the same field that topic nodes have.
- **Foundations:** 41 intro topics marked `foundation: true`, at least one in every domain.
- **Planned and written:** the 36 existing topic nodes are linked from the map (`node:`). The other 298 topics are planned, with no primer.
- **Profiles** in `library/map/profiles/`: choose a depth (none, foundations, intro, intermediate, advanced) per domain and per discipline. Four profiles: foundations, ai-builder, well-rounded, everything.
- **`bun run learn map [--profile ID] [--json]`**, and `checkMap` in `bun test`.
- **Doc:** `docs/substrate/knowledge-map.md`.

## Out of scope

- Writing primers for planned topics.
- Showing the map or picking a profile in the web app (a later change).
- Prerequisites between map topics, and turning a profile into goals and a reading path.
- Importing OpenAlex concepts (depth 2 and below).
- Changes to shelves, topic nodes or goals.

## Capabilities

### New Capabilities

- `knowledge-map`: domains, disciplines, topics with levels and foundations, profiles, the map check and the `map` command.

### Modified Capabilities

- None.

## Impact

- `packages/contract`: `LevelSchema`, `MapTopicSchema`, `MapDisciplineSchema`, `MapDomainSchema`, `DepthSchema`, `ProfileSchema`.
- `packages/substrate/src/map.ts` (new): load, select by profile, check.
- `packages/cli`: `map` command.
- Data: `library/map/` (new). Docs: `docs/substrate/knowledge-map.md` (new), one link in `taxonomy.md`.
- Depends on the open change `add-topic-completeness` (PR 6) for `level` on topic nodes.
