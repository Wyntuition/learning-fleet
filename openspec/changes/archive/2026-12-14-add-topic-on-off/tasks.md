## 1. Data and rules

- [x] 1.1 Add `hidden_disciplines` and `hidden_topics` to `LearnerStateSchema` (default empty)
- [x] 1.2 Add `isTopicOn`, `hiddenTopicIds`, `setTopicOn` in the learner package
- [x] 1.3 Skip off topics in `nextNode`, `dueTopics`, `placementCandidates`, `dueCards`, `knowledgeView.next`
- [x] 1.4 Unit tests (`visibility.test.ts`)

## 2. Web app

- [x] 2.1 `POST /api/topics/on`; `on`, `off_topics`, `path_off_left` in the overview; hidden ids in cards due
- [x] 2.2 Manage topics screen with switches (44px rows), in NAV and the phone More sheet
- [x] 2.3 All topics hides off topics and links to Manage topics; Path shows an "off" label; Today handles a goal whose rest is off; Knowledge strikes off topics through
- [x] 2.4 Check at 390px with touch; `bun run typecheck && bun test`
- [x] 2.5 Topics tab: shelf list with progress; tap a shelf to see its topics by tier (wyn chose "shelf list first", 2026-12-14)
