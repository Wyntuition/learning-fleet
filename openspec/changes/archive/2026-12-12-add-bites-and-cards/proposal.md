# Proposal: read in bites, keep what you read as cards

## Why

A primer is one long page (the chemistry primer is about 400 lines and 14 sections). On a phone this is hard to read in short moments, and it is hard to stop and start. The app schedules reviews for a **whole topic** and checks it with only about 5 questions, so most facts in a primer are never practiced again after the first read.

The owner wants the content fed in small bits while reading, and wants each bit to be kept so it can be remembered, repeated and relearned later, for example as flash cards.

## Who it is for

Both the owner and invited learners. Admins also review the cards that come with library docs.

## What Changes

- **Bites.** The app splits each primer into bites of one cohesive idea each: the section intro and each `###` subsection, usually one to three minutes. Only a very long subsection (over about 450 words) is split. Bites come from the Markdown at read time. Authors do not have to change the primers.
- **Bite reader.** A new reading mode shows one bite per screen with Next and Back (buttons and swipe), a progress bar, and resume where you stopped. The full-page reader stays.
- **Cards from what you read.** Each bite can have flash cards (front, back). A card joins your deck only when you have read its bite, so the deck grows as you read. After each bite you get its cards at once, for a first recall.
- **Where cards come from:**
  1. Glossary terms, made automatically (term on one side, definition on the other).
  2. The existing "Check Your Understanding" questions, linked to the bite they test.
  3. Authored cards in a file next to the primer (`<primer>.cards.yaml`), written with Claude and reviewed by the owner in the pull request.
  4. Your own cards: select text in the reader and choose **Make a card**.
- **Daily card review.** A **Cards** screen shows the cards that are due today, one at a time: think, show the answer, then tap **Again**, **Good** or **Easy**. Gaps grow after good recall and reset after a miss. A missed card links back to its bite, so you can relearn it.
- **Today** shows how many cards are due, next to the topic reviews.
- **Edits are noticed.** When a bite's text changes, its cards are marked "updated" and are shown again soon.

## Out of scope

- Feeding in outside material (articles, books, notes you paste) as new bites. This change covers library primers only.
- Anki or CSV export and import, images on cards, cloze (fill-the-gap) cards, typed answers graded by AI.
- Offline review without a network connection.
- Sharing decks or progress between users.
- Replacing the topic self-check. Topic quizzes and their schedule stay as they are.

## Capabilities

### New Capabilities

- `bite-reader`: splitting primers into bites, reading one bite at a time, bite progress and resume.
- `card-review`: cards from glossary, self-check, authored files and the learner's own selections; a deck that grows with reading; spaced review; links back to bites; handling of edited bites.

### Modified Capabilities

- None. `openspec/specs/` has no specs for reading or reviews yet.

## Impact

- `packages/doc-check`: new `bites.ts` (split sections into bites with ids and hashes) and `cards.ts` (glossary and self-check cards, parse and check `*.cards.yaml`). `bun run learn check` reports bad card files.
- `packages/contract`: `CardState`, `LearnerCard` and `bites_read` schemas.
- `packages/learner`: card scheduling in `retention.ts` (reuses `nextStability`).
- `packages/web/src/server.ts`: `/api/bites`, `/api/bite/read`, `/api/cards/due`, `/api/cards/grade`, `/api/cards` (make your own).
- `packages/web/src/app.html`: bite reader, Cards screen, "Make a card" on selection, count on Today.
- Data: `learners/<id>/cards.yaml` on the Railway volume. Authored cards in `library/` in git.
