# Testing: check that topics are complete

## Manual walk (5 minutes)

1. `bun run learn coverage`: one line per topic (complete, gaps, no outline).
2. `bun run learn coverage library/science/chemistry.md`: shape line, outline line with counts by level, missing ideas (states of matter, gas laws), missing diagrams, "to go deeper" list.
3. Add `level: expert` to one outline idea; `bun run learn check` reports `outline.level`. Undo.
4. `bun run web`, open More > Library health on a 390px window: Topic completeness lists chemistry as "gaps"; open "What's missing".
5. Open `library/agent-systems/agentic-harness-ops-primer.md`: the flowcharts are drawn; on a phone a wide one scrolls sideways inside its box.

## Acceptance cases

| # | Case | Expect |
|---|---|---|
| A1 | Bite with no card | Listed; topic not complete |
| A2 | Outline idea whose terms no bite names | Listed as missing |
| A3 | Intermediate idea uncovered, topic level intro | Under "to go deeper"; does not block |
| A4 | `diagram: comparison`, bite has a table | Met |
| A5 | `diagram: structure`, bite has no diagram | Listed under diagrams; blocks if required |
| A6 | Outline with no sources | `learn check` error |
| A7 | Doc with a Mermaid block | Drawn as a diagram |
| A8 | Wide diagram at 390px | Readable; page width 390 |
