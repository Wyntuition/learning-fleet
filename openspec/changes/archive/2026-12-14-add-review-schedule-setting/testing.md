# Testing: choose your review schedule

## Manual walk (5 minutes, on a phone)

1. On Today, the Review schedule line says Growing gaps. Tap Change.
2. Tap Fixed plan. Two fields show 5 and 14, with example dates. Tap Save.
3. Tap + Add a review, type 60: a third date appears. Type 0: an error shows and Save is disabled. Remove review 3.
4. Read a bite with cards. On Cards, the new cards are not due today (they are due in 5 days).
5. Self-check a topic and pass: the result says "Review 2 of 2 is next."
6. Reload: the setting is still Fixed plan.

## Acceptance cases

| # | Case | Expect |
|---|---|---|
| 1 | No setting saved | growing gaps, as before |
| 2 | Fixed 5, 14: read, pass, pass | due +5, then +14, then done (no due date, durable) |
| 3 | Fixed: miss on review 2 | back to review 1, due +5 |
| 4 | Fixed: 60–84% | same review again, due +5 |
| 5 | Fixed: placement passed | counts as review 1, due +14 |
| 6 | Fixed card: Good, Good | done, not in the due list |
| 7 | Fixed card: Again | step 0, due +5, lapses +1 |
| 8 | Done card, bite edited | due once more, done again after Good |
| 9 | Gaps "0" or empty | error, plan unchanged |
| 10 | Self-check right after reading | not a plan review: first review still in 5 days |
| 11 | Fixed → growing with done items | done items come back, due 2.5 × last gap after done |
