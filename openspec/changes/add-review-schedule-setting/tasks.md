# Tasks: choose your review schedule

## 1. Data and logic

- [x] 1.1 `ReviewPlanSchema` and optional `review_plan` on the learner state; `review_step` and `done` on topics and cards. Verify: old files load (`bun test`).
- [x] 1.2 `fixedStep`, `firstGap`; `recordCheck` and `scheduleFirstReview` follow the plan. Verify: `retention.test.ts`.
- [x] 1.3 Cards: `addBiteCards`, `addOwnCard`, `gradeCard` take the plan; `dueCards` skips done cards; `refreshDeck` brings back an edited done card. Verify: `cards.test.ts`.

## 2. Web and CLI

- [x] 2.1 `POST /api/review-plan`; `review_plan` in the overview; card grading and bite reading use the learner's plan. Verify: Playwright.
- [x] 2.2 Quiz results say which review is next or "Done". CLI quiz says "Done".
- [x] 2.3 Review schedule screen with a gap editor and example dates; Today line; texts name the first gap; `learn review-plan`. Verify: e2e walk over simulated days (Playwright, 390px).
- [x] 2.4 `changeReviewPlan`: done items come back on growing gaps. Verify: `cards.test.ts`.
- [x] 2.5 A self-check before the due date is not a plan review. Verify: `retention.test.ts`.

## 3. Phone layout

- [x] 3.1 Review schedule screen at 390px with touch: switch, number fields (numeric keypad), 44px buttons, Save. Verify: screenshots, also desktop.

## 4. Docs

- [x] 4.1 docs/learner/learning-science.md: "Fixed review plan" section; docs/learner/bites-and-cards.md: Again on the fixed plan.
