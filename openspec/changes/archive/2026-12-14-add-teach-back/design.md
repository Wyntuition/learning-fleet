# Design: teach it back

## Parts and ideas

`teachPlan(node)` in `packages/learner/src/teachback.ts` reads the primer and its outline.

- With an outline: ideas whose `level` is at or below the topic's `level` (the same rule the completeness check uses for "required" ideas), grouped by the outline `group`. Part id = slug of the group name. An idea with no group goes to "Main ideas".
- Without an outline (7 older agent-systems primers and the CLI primer): one part per `##` body section, with one idea that is the section title.
- Reread link for each idea: the outline's `bite` hint when it has one; otherwise the bite that names the idea's terms most often (bite title counts extra). The coverage check takes the first bite that names all terms, which is often an overview or a misconceptions list, so it is a poor reread target.

## Storage

`TopicState.teachbacks: Teachback[]` (default `[]`, so old `state.yaml` files load):

```yaml
teachbacks:
  - date: 2026-12-14
    part: models          # null = whole topic
    text: "Models are …"
    ratings: { models: 1, scale: 2 }   # outline idea id → 0 | 1 | 2
    score: 0.75
    graded_by: model      # or self
    feedback: "Good start … (errors on later lines)"
    model: claude-opus-5-5
```

Score = points ÷ (2 × ideas in the part). Unrated ideas count as 0. A part's status uses the latest rating of each of its ideas from any attempt, so a whole-topic attempt also updates every part.

Teach-backs are kept apart from `checks`, so they cannot move `due` or `stability_days`, and the review schedule work (PR 21) is not affected.

## Model grading

- `packages/learner/src/teachback-grade.ts`, with the official `@anthropic-ai/sdk`.
- On when `ANTHROPIC_API_KEY` (or `ANTHROPIC_AUTH_TOKEN`) is set and `LEARNING_FLEET_GRADER` is not `off`. Model from `LEARNING_FLEET_GRADER_MODEL`, default `claude-opus-5-5`.
- One `beta.messages.parse` call with a JSON schema output format (`ideas[{id, rating, note}]`, `errors[]`, `feedback`), effort `medium`, and the server-side refusal fallback (`fallbacks: "default"`).
- The answer is checked again with zod. Ideas the model left out rate 0; ids it made up are dropped.
- Errors (refusal, cut-off answer, auth, rate limit, network) become a plain message, and the learner can grade alone.
- The server limits an explanation to 20,000 characters. Only the explanation and the idea list go to the model, with no learner name or id.
- The learner sees the model's ratings as pre-selected buttons and saves them, changed or not. `graded_by: model` records that the model set them.

## API

- `GET /api/teachback?node=` → parts with score and last date, suggested part, `grader` (on or off), last 5 attempts.
- `POST /api/teachback/grade {nodeId, part, text}` → `{ratings, notes, errors, feedback, model}`. 400 when grading is off, 502 when the model call fails.
- `POST /api/teachback {nodeId, part, text, ratings, graded_by?, feedback?, model?}` → `{score, part, missed[], view}`.

## Screen

`#teach=<node-id>`: pick (parts with score pills, the suggested part highlighted, whole topic last) → write (textarea, word count, kept in localStorage until saved) → rate (AI feedback and errors first, then one row of Missed / Partly / Got it per idea) → saved (score, ideas to review with reread links, next part). Works at 390 px with touch.

## Trade-offs

- Rating per idea, not per part: more taps for the whole topic (about 30 for How Science Works), but it says exactly what to reread. Parts keep a normal session short.
- The model default follows the project's rule for Claude code (Opus 5.5). A cheaper model can be set with `LEARNING_FLEET_GRADER_MODEL`.
