# Testing: map all fields of knowledge

## Manual walk (3 minutes)

1. `bun run learn map`: 11 domains, 340 topics, 36 written, 50 foundations.
2. `bun run learn map --profile foundations`: 50 topics; ✓ on the 11 that have primers.
3. `bun run learn map --profile ai-builder`: AI and software go to advanced; law shows only "How law works".
4. Change a foundation topic to `level: intermediate`; `bun run learn map` prints a problem and exits 1. Undo.

## Acceptance cases

| # | Case | Expect |
|---|---|---|
| A1 | Topic node not on the map | Problem reported; test fails |
| A2 | Map level differs from node level | Problem reported |
| A3 | Foundation topic not intro | Problem reported |
| A4 | Domain with no foundation | Problem reported |
| A5 | Profile names unknown discipline | Problem reported |
| A6 | Typo in a topic key (for example `levle`) | Load fails with the file name |
| A7 | `--profile nope` | Error lists the known profiles |
