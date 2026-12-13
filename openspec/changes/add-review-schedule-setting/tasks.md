# Tasks: choose your review schedule

## 1. Data and logic

- [x] 1.1 `ReviewPlanSchema` and optional `review_plan` on the learner state; `review_step` and `done` on topics and cards. Verify: old files load (`bun test`).
- [x] 1.2 `fixedStep`, `firstGap`; `recordCheck` and `scheduleFirstReview` follow the plan. Verify: `retention.test.ts`.
- [x] 1.3 Cards: `addBiteCards`, `addOwnCard`, `gradeCard` take the plan; `dueCards` skips done cards; `refreshDeck` brings back an edited done card. Verify: `cards.test.ts`.

## 2. Web and CLI

- [x] 2.1 `POST /api/review-plan`; `review_plan` in the overview; card grading and bite reading use the learner's plan. Verify: Playwright.
- [x] 2.2 Review schedule card on Today; quiz results say which review is next or "Done". CLI quiz says "Done".

## 3. Phone layout

- [x] 3.1 Review schedule card at 390px with touch: switch, gaps field, Save and preset buttons. Verify: screenshots.

## 4. Docs

- [x] 4.1 docs/learner/learning-science.md: "Fixed review plan" section; docs/learner/bites-and-cards.md: Again on the fixed plan.
