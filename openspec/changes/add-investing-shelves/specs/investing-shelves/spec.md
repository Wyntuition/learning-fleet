## ADDED Requirements

### Requirement: Four investing shelves
The library SHALL have `equity-investing`, `fixed-income`, `derivatives` and `securities-practice` shelves, each with a discipline file, four tiers, a shelf index, and a node for each of its topics (18, 10, 8 and 12).

#### Scenario: Shelves are listed
- **WHEN** the learner opens the library
- **THEN** the four investing shelves are listed, each with its topics by tier, and unwritten topics marked planned

### Requirement: Each investing primer is complete
Each primer on the four shelves SHALL have a reference outline that names its sources and a cards file, and SHALL pass `learn coverage` as complete at its level.

#### Scenario: Coverage of an investing primer
- **WHEN** the agent runs `learn coverage library/equity-investing/financial-statements.md`
- **THEN** the result is `complete`

### Requirement: Primers say they are not investment advice
Each investing primer SHALL say that it teaches and is not investment advice, and SHALL NOT recommend a security. Each securities practice primer SHALL also say that it does not qualify the reader for registration.

#### Scenario: Reader opens an investing primer
- **WHEN** the learner opens How Stock Markets Work
- **THEN** the introduction says the primer teaches and is not investment advice

### Requirement: Series 7 coverage
Every function of FINRA's Series 7 content outline SHALL map to at least one topic on the four shelves, as listed in design.md.

#### Scenario: Series 7 map
- **WHEN** a reviewer reads the Series 7 coverage table in design.md
- **THEN** each of functions F1 to F4 names the topics that teach it, and each named topic exists as a node

### Requirement: Investing nodes are on the map
Every node on the four shelves SHALL be linked from a knowledge map topic with the same level.

#### Scenario: Map check
- **WHEN** the agent runs `learn map`
- **THEN** it reports no node that is missing from the map
