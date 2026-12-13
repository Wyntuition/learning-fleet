# Design: choose your review schedule

## Data

- `review_plan: { mode: growing | fixed, gaps_days: number[] }` on the learner state (`learners/<id>/state.yaml`). Optional: missing means growing gaps, so old state files load as before.
- Topics and cards get `review_step` (fixed-plan reviews passed in a row, default 0) and `done` (date the last review was passed, default null). Old files load with the defaults.
- All of this is on the `learners/` volume, so it is kept across deploys.

## One step function

`fixedStep(item, gaps, recall, today)` in `packages/learner/src/retention.ts` moves a topic or a card along the plan:

| Recall | Next |
|---|---|
| pass | next gap; after the last gap: done, nothing due |
| partial (topics, 60–84%) | same step, due after the first gap |
| miss (<60%, or Again) | step 0, due after the first gap |

A done item that is checked again and passes stays done; if not passed it goes back into the plan.

## Where the plan is read

- Topics: `recordCheck` reads `state.review_plan`; `markTopic` passes it to `scheduleFirstReview` (first review after the first gap instead of tomorrow). A done topic is not rescheduled when marked read again.
- Cards: `addBiteCards`, `addOwnCard` and `gradeCard` take the plan (default growing). `dueCards` skips done cards. `refreshDeck` brings a done card back once when its bite text changes.
- Passing placement counts as the first review.

## Trade-offs

- `done` reuses the `durable` mastery (label "durable / done"), so maps and shelves need no new colour.
- Switching modes changes only future reviews. Existing due dates stay. Done items stay done after a switch back to growing gaps (simple, and the learner chose "done").
- Cards on the fixed plan wait the first gap (5 days) after Again rather than one day. The learner has just seen the answer, which counts as relearning.

## UI

A "Review schedule" card at the end of Today: a two-button switch, a sentence that says what the plan does, and on the fixed plan a gaps field with Save and a "5 days, 2 weeks" preset button. Checked at 390px with touch.
