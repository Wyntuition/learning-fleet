# Testing

## Automated

- `bun run typecheck && bun test` (learner/src/teachback.test.ts covers the plan, scores, saving, suggestion and model-answer parsing with a fake client).
- `bun run learn -- check library/science --errors`: 0 errors after the new apply questions.

## Manual walk (phone, 390 px)

1. Topics → How Science Works → ⋯ → Teach it back. Eight parts and "Whole topic" show. "Nature of science" is suggested.
2. Start → write three sentences → Grade myself. Four ideas show with Missed / Partly / Got it. Save is off until all four are rated.
3. Save → score, ideas to review with "reread" links that open the bite reader at the right bite, "Next: Models".
4. With `ANTHROPIC_API_KEY` set on the server: Next: Models → write → Check with AI → feedback, errors and pre-set ratings. Change one rating → Save → the Recent list says "AI checked".
5. Without the key: only "Grade myself" shows.
6. Check that the topic's next review date did not change.
7. Leave the write screen and come back: the text is still there until you save.

## Acceptance

- No horizontal scroll at 390 px; no console errors.
- Old learner state files load with no teach-backs.
- A model error shows a message, and self-grading still works.
