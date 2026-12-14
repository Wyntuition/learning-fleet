## ADDED Requirements

### Requirement: History of Britain shelf
The library SHALL have a `british-history` shelf with a discipline file, four tiers in time order, a shelf index, and a node for each of its 12 topics.

#### Scenario: Shelf is listed
- **WHEN** the learner opens the library
- **THEN** History of Britain is a shelf that lists its 12 topics by tier, with unwritten topics marked planned

### Requirement: One survey topic covers the whole span
The shelf SHALL have one intro topic that tells the whole history of Britain, from the first farmers to the current year, in one primer.

#### Scenario: Learner wants only the outline
- **WHEN** the learner opens Britain in 5,000 Years
- **THEN** the primer covers every period of the shelf and ends with a bite about the present year

### Requirement: Period topics are in time order
Each period topic SHALL list the period before it as a prerequisite, so that the reading path follows time.

#### Scenario: Path order
- **WHEN** the learner builds a path to Britain since 1945
- **THEN** the period topics appear in time order

### Requirement: Each British history primer is complete
Each primer on the shelf SHALL have a reference outline that names its sources and a cards file, and SHALL pass `learn coverage` as complete at its level.

#### Scenario: Coverage of a British history primer
- **WHEN** the agent runs `learn coverage library/british-history/stone-and-bronze-age.md`
- **THEN** the result is `complete`

### Requirement: British history nodes are on the map
Every node on the shelf SHALL be linked from a knowledge map topic with the same level.

#### Scenario: Map check
- **WHEN** the agent runs `learn map`
- **THEN** it reports no node that is missing from the map
