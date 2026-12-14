# Testing: add weekly industry briefings

## Manual walk

1. With `ANTHROPIC_API_KEY` set, run `bun run learn brief --beat ai-engineering`. A file shows in `learners/_briefings/ai-engineering/`. It has 3 to 7 items, each with a dated source from the last 14 days.
2. Open the app on a phone (390px). Today shows "New this week" for the beat. Tap it. The Briefing screen shows the items. Links open. Topic links open the primer.
3. Open Today again. The line is gone for that beat.
4. As admin, turn a beat off. It does not run next week. As a learner who is not admin, the on/off and Run now controls do not show.
5. Unset the key and restart. The screen says briefings are off.

## Acceptance cases

| Case | How | Expected |
|---|---|---|
| Beats valid | `bun run learn -- check` | no beat errors |
| Made-up link | test with a recorded response that has a link not in any result | item dropped |
| Bad map id | recorded response with an unknown topic id | id dropped, item kept |
| Schedule | test the check with a fake clock: Sunday, Monday 05:59, Monday 06:00 | runs only at Monday 06:00 |
| Retry cap | 4 failures in one week | only 3 tries |
| Code | `bun run typecheck && bun test` | all pass |
