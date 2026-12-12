# Design: read in bites, keep what you read as cards

## Context

- Primers are Markdown in `library/<discipline>/`. `doc-check/sections.ts` already splits a primer into `##` sections with word counts, minutes and content hashes, and the reader tracks `sections_read` per topic.
- `learner/retention.ts` schedules whole topics with a stability value that grows after good recall (1 → ~3 → ~7 → ~18 days …).
- Learner state is `learners/<id>/state.yaml`, one folder per user. The library resets on each deploy; `learners/` is on the volume.
- The web app is one `app.html` with no framework and must work at 390px with touch.

## Goals / Non-Goals

**Goals:** short reading units for phones; every bite can turn into practice; one daily review that covers facts, not just topics; no rewrite of the primers.

**Non-Goals:** a general flash card app, outside material, export, offline.

## Decisions

### A bite is one whole idea: a `###` subsection

Rules, applied to the body sections only (not self-check, references or glossary):

1. Text from a `##` heading to its first `###` is one bite (the section intro). Each `###` subsection is one bite.
2. A bite over about 450 words (about three minutes) is split into parts of about equal size, cutting only between paragraphs, between the top-level items of a long list, or between the rows of a long table (each part repeats the table header). A code block and a list item are never split.
3. A paragraph that ends with ":" stays with what it introduces, so a split never separates a lead-in with its table or list.
4. A bite under 40 words joins the next bite in the same section.

The bite id is `<section-slug>/<n>`, plus a hash of its text. The chemistry primer gives 27 bites of 60–340 words, none split. An earlier version split at 200 words; the owner found the pieces too fragmentary (2026-12-12), so a bite is now always a whole idea, even when it takes more than one paragraph.

**Why:** headings are where authors already broke the ideas, so bites read naturally. Splitting at read time means every primer gets bites with no author work. Alternative: authors mark bites by hand. Rejected: 53 docs to edit, and new docs would drift.

### Cards: four sources, one shape

`{ id, bite, front, back, source }`, where `source` is `glossary`, `check`, `authored` or `mine`.

- **Glossary:** one card per glossary row. Its bite is the first bite where the term is in bold; if none, the first bite that names it. Front: the definition; back: the term (recall the word from the idea). Id: `g:<term-slug>`.
- **Check:** each existing self-check question, linked to the bite where its answer is (the section the reader already links for "reread"). Id: the existing `qid`.
- **Authored:** `library/<dir>/<primer>.cards.yaml` next to the primer, a list of `{ id, bite: <heading, section title or bite id>, front, back }`. Written with Claude for each primer, 1–2 cards per bite, and reviewed by the owner in the pull request, like primer edits. `bun run learn check` errors on a card whose bite is not found, a duplicate id, or an empty side. An in-app sign-off for card files is left for later.
- **Mine:** select text in a bite, choose **Make a card**, edit front and back. Stored in the learner's own file. Id: `m:<random>`.

**Why sidecar files, not cards inside the primer:** the primer stays a clean read, and cards can be added or fixed without touching the reviewed text.

### The deck grows as you read

A card enters your deck when you mark its bite read (Next in the bite reader counts) or tick its whole section read. Its first review is right after the bite, in the reader, then the next day. Your own cards enter at once. A topic you tested out of (placement pass) does not add cards unless you open its bites.

**Why:** cards for text you have not read are noise, and this keeps the daily load in step with what you read.

### Scheduling: reuse the topic model, per card

Each card in your deck keeps `{ due, stability_days, reps, lapses, last, bite_hash }`. Grades: **Again** (missed), **Good**, **Easy**.

- Good: `nextStability(prev, elapsed, 0.9)` (the existing pass growth, ×2.5 on the larger of the old stability and the real gap).
- Easy: the same, then ×1.3.
- Again: stability 1, due tomorrow, `lapses + 1`, and the review shows a **Reread this bite** link.
- New cards a day are capped at 20, and a review session at 30 cards, so a long read does not make a huge pile the next morning. Cards over the cap wait for the next day.

**Why:** one model in the app, already tested, and close to the proven SM-2 / FSRS family. Alternative: FSRS (for example the `ts-fsrs` package) is more accurate, and could replace this later with no data loss, because the card log keeps every grade and date. Not now: a new dependency and parameters to explain for a small gain at this size.

### Edited bites

On each review the server compares the card's `bite_hash` with the bite now. If it changed, the card shows an **Updated** badge and its due date moves to no later than tomorrow; stability is kept. An authored or glossary card that was removed from the library is dropped from the deck (your log keeps it). A bite id that no longer exists moves the card to the nearest bite with the same section slug, else it shows without a reread link.

### Where data is stored

- `learners/<id>/cards.yaml`: the learner's deck (state per card id) and their own cards. A separate file keeps `state.yaml` small and readable. On the Railway volume: kept across deploys.
- `learners/<id>/state.yaml`: adds `bites_read: string[]` per topic (bite ids). `sections_read` stays and is set when all bites of a section are read, so the session plan and progress bars keep working.
- `library/**/*.cards.yaml`: authored cards, in git. Reset on deploy to what is in `main`, which is the source of truth.
- Glossary and check cards are not stored; they are made from the primer when needed.

### Screens (390px first)

- **Bite reader:** opened from a topic with **Read in bites** (the default on phones; desktop keeps the full page as default). One bite fills the screen with the section name above, a thin progress bar, **Back** and **Next** at the bottom in thumb reach, and left/right swipe. After Next, if the bite has cards, they show one by one (think, **Show**, then Again / Good / Easy), then the next bite. **Full page** link to switch modes at the same place.
- **Cards screen** (new nav item): "12 due · about 4 min", one card at a time, same three buttons, large tap targets (at least 44px). Done screen with counts and missed cards with reread links.
- **Make a card:** the existing text-selection menu (used for "What's unclear?") gets a second action.
- **Today:** a "Cards due" line with a Start button.

## Risks / Trade-offs

- **Auto-split bites may cut an idea in two.** Mitigation: never split tables, lists or code; join tiny bites; authors can add a `###` heading to steer a split.
- **Glossary cards can be easy to guess from the wording.** Mitigation: definition-to-term direction; drop a glossary card from the deck with a **Not useful** action in the review menu (stored as `suspended`).
- **Authored cards are work for each primer.** Mitigation: glossary and check cards work with none; authored cards can come primer by primer.
- **Daily load.** Mitigation: caps above; the Cards screen shows the expected minutes.

## Migration Plan

No data migration. Existing `sections_read` stays valid. On first use, a learner with read sections gets no backlog: cards from sections read before this change are added only when you open those bites again, or when you choose **Add cards for topics I've read** on the Cards screen (spread over days by the new-card cap).
