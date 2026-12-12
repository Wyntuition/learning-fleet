# topic-completeness Specification

## Purpose

Say for each topic whether it is complete, by a shape check (cards, glossary, questions) and a check against a reference outline of key ideas, levels and diagrams from a named syllabus or textbook.

## Requirements

### Requirement: Shape check
The coverage report SHALL list, for each topic primer, the bites with no card, the glossary terms not taught in any bite, and the body sections no question touches. The shape check SHALL pass only when every bite has a card and every glossary term is taught.

#### Scenario: Bite with no card
- **GIVEN** a primer with a `###` subsection that has no card from any source
- **WHEN** the owner runs `bun run learn coverage` on it
- **THEN** the report names that bite and the topic is not complete

### Requirement: Reference outline
A topic MAY have `<primer>.outline.yaml` with sources and ideas. Each idea SHALL have an id, text and terms, and MAY have a group, a level (intro, intermediate, advanced; default intro), a diagram kind and a bite hint. An idea SHALL count as covered when one bite names all its terms at word starts, ignoring case. `bun run learn check` SHALL report an outline with no sources, an idea with no terms, an unknown level or an unknown diagram kind.

#### Scenario: Missing idea
- **GIVEN** an outline idea "gas laws" with terms pressure and volume, and no bite that names both
- **WHEN** the owner runs the coverage report
- **THEN** the idea is listed as missing

#### Scenario: Malformed outline
- **GIVEN** an outline idea with `level: expert`
- **WHEN** the owner runs `bun run learn check`
- **THEN** the check reports an error for that idea

### Requirement: Levels
A topic node SHALL have a level (intro, intermediate, advanced; default intro). Outline ideas at or below the topic's level SHALL be required; ideas above it SHALL be reported as "to go deeper" and SHALL NOT block completeness.

#### Scenario: Intro topic with advanced ideas
- **GIVEN** an intro topic whose outline has an uncovered advanced idea and all intro ideas covered
- **THEN** the topic can be complete, and the advanced idea is listed under "to go deeper"

### Requirement: Diagram needs
An outline idea with a diagram kind SHALL need a diagram in its covering bite: a Mermaid block or an image, or a table when the kind is comparison. A missing required diagram SHALL block completeness.

#### Scenario: Comparison satisfied by a table
- **GIVEN** an idea with `diagram: comparison` whose bite has a Markdown table
- **THEN** its diagram need is met

### Requirement: Coverage report
The app SHALL report each topic as complete, with gaps, or without an outline, from `bun run learn coverage` and on the Library health screen, with the missing ideas, missing diagrams, bites without cards and the outline's sources. The screen SHALL work at 390px with touch.

#### Scenario: Library health on a phone
- **WHEN** the owner opens Library health at 390px
- **THEN** the Topic completeness table shows each topic as a stacked card with no sideways page scroll
