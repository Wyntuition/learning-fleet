# electrical-shelves Specification

## Purpose

Give the library two shelves for electricity: Electrical Engineering (circuits to grids, following the NCEES FE exam and ABET) and the Electrician Trade (US rules: NEC 2026, OSHA, NFPA 70E), each with 13 complete, fact-checked primers. The electrician primers teach; they do not qualify anyone to do electrical work.

## Requirements

### Requirement: Two electrical shelves
The library SHALL have an `electrical-engineering` shelf and an `electrician` shelf, each with a discipline file, four tiers, a shelf index, and a node for each of its 13 topics.

#### Scenario: Shelves are listed
- **WHEN** the learner opens the library
- **THEN** Electrical Engineering and Electrician Trade are shelves, and each lists its 13 topics by tier, with unwritten topics marked planned

### Requirement: Each electrical primer is complete
Each primer on the two shelves SHALL have a reference outline that names its sources and a cards file, and SHALL pass `learn coverage` as complete at its level.

#### Scenario: Coverage of an electrical primer
- **WHEN** the agent runs `learn coverage library/electrician/electrical-safety.md`
- **THEN** the result is `complete`

### Requirement: Electrician primers follow US rules and say they do not qualify
Each electrician primer SHALL follow the US National Electrical Code, OSHA and NFPA 70E, and SHALL say that it teaches and does not qualify the reader to do electrical work.

#### Scenario: Reader opens an electrician primer
- **WHEN** the learner opens Electrical Safety
- **THEN** the introduction says the primer teaches, does not qualify, and follows US rules

### Requirement: Electrical nodes are on the map
Every node on the two shelves SHALL be linked from a knowledge map topic with the same level.

#### Scenario: Map check
- **WHEN** the agent runs `learn map`
- **THEN** it reports no node that is missing from the map
