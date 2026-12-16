## Why

wyn looked at Today with a goal set and found three problems:

- **Start cards** opened science cards, not cards from the goal. Today counted and opened every due card in the deck, so cards from topics read before (science) came first.
- **Foundations** showed on Today. It was the Knowledge map card ("Your map of knowledge: Foundations"), a map profile. It looks like a second goal, so it confused what Today is for.
- **Review schedule** showed on Today. It is a setting, not a thing to do today.

## What Changes

- Today counts cards due, and how many are for the goal. **Start cards** opens only the goal's cards (`#cards=goal`), or all when the goal has none. Today lists due cards per shelf; a row opens only that shelf's cards (`#cards=shelf:<id>`). The Cards tab still opens every due card.
- When more than one topic review is due, Today lists the topics; a row starts a review of only that topic (`#review=<id>`). Start review still mixes them (wyn: due things from everything are fine, but each must be easy to open).
- The Knowledge map card (the chosen profile) leaves Today. In its place, when the goal is not Learn the foundations, a small **Build your foundations** reminder shows progress on the 50 foundation topics and the next one to read, with a Read button (wyn liked a regular nudge to build foundations). The Knowledge screen is unchanged.
- The Review schedule line leaves Today. The setting stays at More > Review schedule.

## Out of scope

- Merging map profiles into goals (one concept for "what I work on"). That is a bigger change for wyn to decide.

## Impact

- packages/learner `dueCards` takes an optional set of topics (`only`).
- packages/web: `/api/cards/due?scope=goal`, `goal_cards_due` in state, Today and Cards screens.
- Guide: getting-started, flash-cards, review-schedule pages.
