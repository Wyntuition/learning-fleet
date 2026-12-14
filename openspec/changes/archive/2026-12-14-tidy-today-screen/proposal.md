## Why

wyn looked at Today with a goal set and found three problems:

- **Start cards** opened science cards, not cards from the goal. Today counted and opened every due card in the deck, so cards from topics read before (science) came first.
- **Foundations** showed on Today. It was the Knowledge map card ("Your map of knowledge: Foundations"), a map profile. It looks like a second goal, so it confused what Today is for.
- **Review schedule** showed on Today. It is a setting, not a thing to do today.

## What Changes

- Today counts cards due for the goal on their own. **Start cards** opens only the goal's cards (`#cards=goal`). Cards due from other topics show as a link ("N more from other topics"), or as their own card when the goal has none due. The Cards tab still opens every due card.
- The Knowledge map card leaves Today. The Knowledge screen (More > Knowledge) is unchanged.
- The Review schedule line leaves Today. The setting stays at More > Review schedule.

## Out of scope

- Merging map profiles into goals (one concept for "what I work on"). That is a bigger change for wyn to decide.

## Impact

- packages/learner `dueCards` takes an optional set of topics (`only`).
- packages/web: `/api/cards/due?scope=goal`, `goal_cards_due` in state, Today and Cards screens.
- Guide: getting-started, flash-cards, review-schedule pages.
