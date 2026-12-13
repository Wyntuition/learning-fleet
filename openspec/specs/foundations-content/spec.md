# foundations-content Specification

## Purpose

Give every foundation topic of the knowledge map a written intro primer, with a reference outline and flash cards, on a shelf for its field.

## Requirements

### Requirement: Every foundation has a primer
Every map topic with `foundation: true` SHALL link a topic node that has a `primer_path`. The node SHALL be on a shelf (a discipline file) and SHALL have `level: intro`.

#### Scenario: Foundations profile is all written
- **WHEN** the learner runs `learn map --profile foundations`
- **THEN** all 50 topics are written, and each one opens a primer

### Requirement: Each foundation primer is complete
Each foundation primer SHALL have a reference outline that names its sources, a cards file, and SHALL pass `learn coverage` as complete at intro.

#### Scenario: Coverage of a foundation primer
- **WHEN** the agent runs `learn coverage library/thinking/clear-writing.md`
- **THEN** the result is `complete`: every bite has a card, every glossary term is taught, every required outline idea is covered and every diagram is present

### Requirement: Foundations goal
The library SHALL have a goal `learn-the-foundations` whose targets are the nodes of all foundation topics.

#### Scenario: Set the foundations goal
- **WHEN** the learner runs `learn goal set learn-the-foundations`
- **THEN** the path lists the foundation primers in prerequisite order
