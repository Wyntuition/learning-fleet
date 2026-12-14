## Data

Two lists in `learners/<id>/state.yaml` (contract `LearnerStateSchema`), both default `[]`, so old state files still load:

- `hidden_disciplines`: discipline ids (shelves) that are off.
- `hidden_topics`: node ids that are off.

A topic is off when its shelf is off or its id is in `hidden_topics`. When a shelf is turned on again, the single-topic choices on it come back as they were.

## Where it applies

One rule in `packages/learner/src/visibility.ts` (`isTopicOn`, `hiddenTopicIds`, `setTopicOn`), used by:

- `nextNode`: skips topics that are off.
- `dueTopics`: skips them (so reviews, the session plan, Today's "due", and the CLI follow).
- `placementCandidates`: skips them.
- `dueCards`: takes an optional set of hidden node ids.
- `knowledgeView`: marks map topics whose node is off (`off: true`) and leaves them out of `next`. Counts do not change: the map shows all knowledge.

The web server adds `on` to each topic, `on` to each shelf, `off_topics` and `path_off_left` to `/api/overview`. `POST /api/topics/on {kind: "discipline"|"topic", id, on}` saves the choice and returns the overview. Unknown ids give 400.

## Trade-offs

- Path keeps showing topics that are off (with a label) so the goal stays complete and readable; only "next" skips them.
- Turning a topic back on is one tap; nothing is deleted, so there is no confirm step.
