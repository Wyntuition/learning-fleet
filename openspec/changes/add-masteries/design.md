## Data

- **Library masteries** in git: `library/masteries/<id>.yaml` with `id`, `title`, `description`, `goals: [goal ids]` (ordered). Loaded by `loadMasteries()` in packages/substrate, validated with zod. A test fails if a goal id does not exist or a goal is listed twice in one mastery. They reset with each deploy, like all of `library/`.
- Library masteries also have `level` (default target: intro, intermediate or advanced).
- **Learner choices** in `learners/<id>/state.yaml` (persistent volume): `masteries: [{ id, level }]` (chosen, in the learner's order), `own_goals: [{ id: "own:<slug>", title, target_node_ids }]`, `own_masteries` (same shape as library ones, goals may be `own:` ids). Old state files load with empty lists.

## Rules

- **Goal done**: every topic on its path is read (as Today's "Goal complete" now) or off.
- **Mastery progress**: goals done of goals total, and topics read of unique topics on all its goal paths (goals share prerequisites, so topics are counted once).
- **Next goal suggestion** (shown on "Goal complete", and on the Masteries screen): for each chosen mastery in the learner's order, the first goal in its list that is not done. Show up to 3, one per mastery.
- **Breadth reminder**: candidate masteries = chosen ones whose next goal is not the current goal. Pick the mastery with the fewest topics read this week (ties: learner's order), then the next unread topic on that mastery's next goal path that is not on the current goal path; a started topic comes first. No masteries chosen: foundations, as built in PR 42.
- **Own goal**: picked topics become `target_node_ids`; `buildPath` adds prerequisites, as for library goals. Own goals show in the goal picker under "Your goals". Deleting one keeps topic progress.

## Trade-offs

- Masteries reference goals, not topics, so the library has one place that orders topics (goals). Cost: a mastery that needs a topic no goal has needs a new goal first.
- Keep map profiles: they answer a different question (how wide the map view is). Merging them into masteries would lose per-field depth. If wyn later finds them unused, a follow-up can remove them.
- One active goal, not several: switching often between topics hurts retention; reviews and cards already cover all topics.

- **Target level** reuses the topic levels that profiles use (`LEVEL_RANK`). It filters what a mastery counts and suggests; it does not change a goal's path, so a learner who wants the advanced topics of a goal still sees them on Path.
- **Name clash**: the app already says "mastery" for one topic's self-check state (gap, shaky, solid, durable). The build renames that label in the UI to "how well you know it" so "mastery" means only the new level.

## Presets based on a standard

- `based_on: [{ title, url, checked }]` on each library mastery, and `library/masteries/<id>.coverage.yaml`: one entry per section of the outline (`section`, `topics: [node ids]` or `gap: true`). A test checks that every listed topic exists.
- First mapping, done as content work (docs/add-content.md) after the code: Foundations = UNESCO ISCED-F; Investing = FINRA SIE and Series 7, NASAA Series 65, CFA body of knowledge for depth; Electrical = NEC (NFPA 70) and ABET EE criteria; AI builder = ACM/IEEE CS2023; History = a survey framework such as AP World History; Well-rounded = ISCED-F breadth. Each outline is opened and cited when mapped; gaps become planned topics or goals.
- Own masteries have no based_on.
