# Testing: write the foundations content

## Manual walk (per batch)

1. Open the web app on a phone (390px). Open the new shelf. Each topic is listed under its tier.
2. Open one new primer. Read two bites. After each bite, the recall card shows.
3. Open Cards review. The new cards are due.
4. Run `bun run learn map --profile foundations`. The batch's topics show as written.

## Acceptance cases

| Case | Command | Expected |
|---|---|---|
| Format | `bun run learn -- check` | 0 errors; no new warnings except `node.planned` |
| Citations | `bun run learn -- check <primer> --citations` | no errors |
| Complete | `bun run learn -- coverage <primer>` | `complete` |
| Code | `bun run typecheck && bun test` | all pass |
| Map | `bun run learn map --profile foundations` | after the last batch, 50 of 50 written |
