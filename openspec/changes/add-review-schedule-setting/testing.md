# Testing: choose your review schedule

## Manual walk (5 minutes, on a phone)

1. Open Today and scroll to Review schedule. Growing gaps is chosen.
2. Tap Fixed plan. The text says "reviewed 5 days, then 2 weeks, then done" and the gaps field shows "5, 14".
3. Type "2, 7, 30" and tap Save. The text updates. Tap "5 days, 2 weeks" to go back to the preset.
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
