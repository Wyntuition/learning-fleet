# Proposal: show the knowledge map in the app

## Why

The knowledge map (`library/map/`, 340 topics) exists only as data, a CLI command and a static page. The owner wants to see it in the app: how far they are across all fields, and what to learn a little about next.

## Who it is for

The owner and invited learners. Each learner has their own progress and their own chosen profile.

## What Changes

- **Knowledge screen** (`#knowledge`, under More on phones, in the top nav on desktop): pick a profile, see progress across it, and see each domain with its topics.
- **Progress:** each written topic shows the learner's state (unread, reading, read, solid and so on), with the same colours as the rest of the app. Planned topics show as planned.
- **Learn a little next:** up to 5 written topics from the profile that the learner has not read yet. Foundations first, then intro, and topics whose prerequisites are read come first.
- **Profile choice is saved** per learner (`map_profile` in the learner state; default `foundations`).
- **Today** gets one line: "Foundations: N of 50 read", with a link to the screen.
- API: `GET /api/knowledge?profile=ID`, `POST /api/knowledge/profile`.

## Out of scope

- Writing primers for planned topics (separate change).
- Prerequisites between map topics.
- Turning a profile into a goal path.
- Changing the existing prerequisite graph at `/map`.

## Capabilities

### New Capabilities

- `knowledge-screen`: the in-app map, per-learner profile, progress and next topics.

### Modified Capabilities

- None.

## Impact

- `packages/contract`: optional `map_profile` on the learner state.
- `packages/learner/src/knowledge.ts` (new): builds the screen data from the map, profiles, nodes and learner state.
- `packages/web`: two API routes, the Knowledge screen, a Today line.
