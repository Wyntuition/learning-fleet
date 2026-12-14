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

A topic self-check that is not a plan review (the check right after reading, or one before the review is due) does not move the topic along: it starts the plan if none is running, and only a miss restarts it. Without this, the check right after reading would count as the 5-day review.

## Where the plan is read

- Topics: `recordCheck` reads `state.review_plan`; `markTopic` passes it to `scheduleFirstReview` (first review after the first gap instead of tomorrow). A done topic is not rescheduled when marked read again.
- Cards: `addBiteCards`, `addOwnCard` and `gradeCard` take the plan (default growing). `dueCards` skips done cards. `refreshDeck` brings a done card back once when its bite text changes.
- Passing placement counts as the first review.

## Trade-offs

- `done` reuses the `durable` mastery (label "durable / done"), so maps and shelves need no new colour.
- Switching modes changes only future reviews. Existing due dates stay; fixed-plan progress restarts. `changeReviewPlan` brings done items back when the learner switches to growing gaps: next review = done date + 2.5 × last gap (what a pass at that gap earns on growing gaps). Changing only the gaps keeps progress; an item past the new last step is done at its next pass.
- Cards on the fixed plan wait the first gap (5 days) after Again rather than one day. The learner has just seen the answer, which counts as relearning.

## UI

A Review schedule screen (`#schedule`, under More on phones): a two-button switch; on the fixed plan one number field per review (numeric keypad on phones), add and remove buttons, a "5 days, 2 weeks" preset, example dates for something learned today, and the rules. Save is enabled only when something changed and every gap is valid. Today has one line with the current schedule and a Change link. Checked at 390px with touch and on desktop.
