# Tasks: read in bites, keep what you read as cards

## 1. Bites

- [x] 1.1 Add `packages/doc-check/src/bites.ts`: split body sections into bites (rules in design.md), ids `<section-slug>/<n>`, text hash, words, minutes. Verify: unit tests for intro + subsections, long split, table kept whole, tiny bite joined; chemistry primer gives 20–35 bites, none split.
- [x] 1.2 Contract: `bites_read` on `TopicState` (default `[]`). Mark a section read when all its bites are read. Verify: `bun run typecheck`; old `state.yaml` files still load.

## 2. Cards

- [x] 2.1 Add `packages/doc-check/src/cards.ts`: glossary cards, self-check cards linked to bites, parse `<primer>.cards.yaml`. Verify: unit tests.
- [x] 2.2 `bun run learn check`: errors for an authored card with an unknown bite, a duplicate id, or an empty side. Verify: test fixture.
- [x] 2.3 Contract: `CardState` and `LearnerCards` (deck + own cards) schemas; load and save `learners/<id>/cards.yaml` atomically. Verify: unit test round trip.

## 3. Scheduling

- [x] 3.1 In `packages/learner/src/retention.ts`: `gradeCard` (Again / Good / Easy, reuse `nextStability`), `dueCards` (new-card cap 20, session cap 30), `refreshEdited` (hash change → due by tomorrow, removed library card leaves the deck). Verify: tests for the scenarios in `specs/card-review/spec.md`.

## 4. API

- [x] 4.1 `GET /api/bites?path=` (bites with read flags and card counts), `POST /api/bite/read` (adds the bite's cards to the deck). Verify: manual run with curl.
- [x] 4.2 `GET /api/cards/due`, `POST /api/cards/grade`, `POST /api/cards` (make your own), `POST /api/cards/suspend`, `POST /api/cards/backfill` (topics read before this change). Verify: manual run; two users keep separate decks.

## 5. Screens (phone and desktop)

- [x] 5.1 Bite reader: one bite per screen, progress bar, Back / Next buttons and swipe, cards after each bite, Full page link, resume. Default on phones.
- [x] 5.2 Cards screen: due count and minutes, think → Show → Again / Good / Easy, Updated badge, Reread link on Again, done summary, Not useful action.
- [x] 5.3 Make a card from text selection; Cards due line on Today.
- [x] 5.4 Phone layout: check every new screen at 390px with touch (tap targets at least 44px, buttons in thumb reach, swipe does not fight page scroll), and in the desktop layout. Verify: Playwright screenshots at 390px and 1280px.

## 6. Authored cards (first primer)

- [x] 6.1 Write `library/science/chemistry.cards.yaml` with Claude: 1–2 cards per bite, answers only from the bite. Verify: `bun run learn check` clean; owner reviews in the PR.

## 7. Wrap up

- [x] 7.1 Docs: how bites and cards work, and how to write a `.cards.yaml` (in `docs/`). Verify: links work.
- [x] 7.2 `bun run typecheck && bun test`; `openspec validate add-bites-and-cards --strict`.
