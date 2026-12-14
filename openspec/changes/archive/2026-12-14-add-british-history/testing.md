# Testing: add the History of Britain shelf

## Manual walk

1. Open the web app on a phone (390px). History of Britain shows as a shelf. Each topic is under its tier; planned ones cannot be opened.
2. Open Britain in 5,000 Years. The timeline draws and fits the screen. After each bite, the recall card shows.
3. Open Stonehenge and the Bronze Age. The ancestry table and the build-stages diagram fit the screen.
4. Open Knowledge. History and archaeology shows the 12 new topics; two count as written.

## Acceptance cases

| Case | Command | Expected |
|---|---|---|
| Format | `bun run learn -- check` | 0 errors; new warnings only `node.planned` and `review.unverified` |
| Complete | `bun run learn -- coverage <primer>` | `complete` for both primers |
| Map | `bun run learn map` | no "not on the map" problem |
| Code | `bun run typecheck && bun test` | all pass |
