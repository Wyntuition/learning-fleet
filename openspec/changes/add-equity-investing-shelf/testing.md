# Testing: add the Equity Investing and Analysis shelf

## Manual walk

1. Open the web app on a phone (390px). The new shelf shows. Each topic is under its tier; planned ones cannot be opened.
2. Open How Stock Markets Work. Read two bites. After each bite, the recall card shows. The diagrams draw and fit the screen.
3. Open Reading Financial Statements. The statement tables and the worked example fit the screen.
4. Open Knowledge. Business and law shows the new topics; the two primers count as written.

## Acceptance cases

| Case | Command | Expected |
|---|---|---|
| Format | `bun run learn -- check` | 0 errors; new warnings only `node.planned` and `review.unverified` |
| Complete | `bun run learn -- coverage <primer>` | `complete` for both primers |
| Map | `bun run learn map` | no "not on the map" problem |
| Code | `bun run typecheck && bun test` | all pass |
