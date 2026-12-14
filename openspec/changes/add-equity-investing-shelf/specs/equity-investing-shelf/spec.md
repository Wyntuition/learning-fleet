## ADDED Requirements

### Requirement: Equity investing shelf
The library SHALL have an `equity-investing` shelf with a discipline file, four tiers, a shelf index, and a node for each of its 15 topics.

#### Scenario: Shelf is listed
- **WHEN** the learner opens the library
- **THEN** Equity Investing and Analysis is a shelf, and it lists its 15 topics by tier, with unwritten topics marked planned

### Requirement: Each equity investing primer is complete
Each primer on the shelf SHALL have a reference outline that names its sources and a cards file, and SHALL pass `learn coverage` as complete at its level.

#### Scenario: Coverage of an equity investing primer
- **WHEN** the agent runs `learn coverage library/equity-investing/financial-statements.md`
- **THEN** the result is `complete`

### Requirement: Primers say they are not investment advice
Each equity investing primer SHALL say that it teaches and is not investment advice, and SHALL NOT recommend a security.

#### Scenario: Reader opens an equity investing primer
- **WHEN** the learner opens How Stock Markets Work
- **THEN** the introduction says the primer teaches and is not investment advice

### Requirement: Equity investing nodes are on the map
Every node on the shelf SHALL be linked from a knowledge map topic with the same level.

#### Scenario: Map check
- **WHEN** the agent runs `learn map`
- **THEN** it reports no node that is missing from the map
