# Proposal: check that topics are complete

## Why

The owner wants every topic to be a cohesive, comprehensive whole, organised into one structure (discipline, area, topic, section, bite, card). Today `learn check` only checks a primer's format. Nothing says whether a topic covers what it should, whether every bite can be recalled, whether diagrams are there where an idea needs one, or how deep a topic goes. Only 4 docs have diagrams, and the app shows them as code.

## Who it is for

The owner (writes and reviews outlines, reads the reports). Learners benefit from drawn diagrams and more complete primers.

## What Changes

- **Shape check (automatic):** every bite has a card, every glossary term is taught in a bite, questions touch every section.
- **Reference outline:** a `<primer>.outline.yaml` per topic lists the key ideas of a recognised syllabus or textbook, each with words a bite must name, a level, and optionally the kind of diagram it needs. The check lists missing ideas and missing diagrams.
- **Levels:** topics get `level` (intro, intermediate, advanced; default intro). Outline ideas at or below it are required; ideas above it are listed as "to go deeper". `tier` is documented as the subject area.
- **`bun run learn coverage`** and a **Topic completeness** table on Library health.
- **Diagrams:** the web app draws ` ```mermaid ` blocks (full reader, bite reader, sign-off), served from our own dependency.
- **Content principles:** `docs/learner/content-principles.md` lists how a primer teaches, the evidence, and which check covers each rule.
- **First outline:** chemistry, from the AP Chemistry units and OpenStax Chemistry 2e.

## Out of scope

- Editing primers to fill the gaps found (each gap is a separate content change the owner approves).
- Outlines for topics other than chemistry.
- Judging quality by AI (examples, clarity); those stay with human review.
- Renaming `tier` in the data.

## Capabilities

### New Capabilities

- `topic-completeness`: shape check, reference outlines, levels, coverage report.
- `diagrams`: drawing Mermaid diagrams in the reader.

### Modified Capabilities

- None (bite and card specs are in the open change `add-bites-and-cards`).

## Impact

- `packages/doc-check/src/coverage.ts` (new), `cards.ts` (glossary terms like "Acid / base"), `library.ts` (outline format errors in `learn check`).
- `packages/contract`: `level` on nodes.
- `packages/cli`: `coverage` command.
- `packages/web`: `/api/coverage`, `/vendor/mermaid.min.js`, Library health table, diagram drawing. New dependency `mermaid` (web package).
- Data: `library/science/chemistry.outline.yaml`, `level: intro` on the chemistry node. All in git; nothing on the volume.
