# Testing: add the Electrical Engineering and Electrician Trade shelves

## Manual walk

1. Open the web app on a phone (390px). The two new shelves show. Each topic is under its tier; planned ones cannot be opened.
2. Open DC Circuits. Read two bites. After each bite, the recall card shows. The diagrams draw.
3. Open Electrical Safety. The tables (shock effects, boundaries, PPE categories) fit the screen.
4. Open Knowledge. Engineering shows the new topics; DC Circuits and Electrical Safety count as written.

## Acceptance cases

| Case | Command | Expected |
|---|---|---|
| Format | `bun run learn -- check` | 0 errors; new warnings only `node.planned` and `review.unverified` |
| Complete | `bun run learn -- coverage <primer>` | `complete` for both primers |
| Map | `bun run learn map` | no "not on the map" problem |
| Code | `bun run typecheck && bun test` | all pass |
