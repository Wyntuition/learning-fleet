# knowledge-map Specification

## Purpose

Map all fields of knowledge as domains (ISCED-F broad fields), disciplines (ISCED-F detailed fields) and topics with levels, mark a small foundations set, and let a profile choose the depth per field.

## Requirements

### Requirement: Map of all fields
The library SHALL hold a map of knowledge with every ISCED-F 2013 broad field as a domain and ISCED-F detailed fields as disciplines, each with its official code. A discipline that ISCED-F does not have SHALL be marked augmented and carry its 3-digit narrow-field code.

#### Scenario: All broad fields
- **WHEN** the map is loaded
- **THEN** it has 11 domains with codes 00 to 10

### Requirement: Topics with levels
Every map topic SHALL have a level: intro, intermediate or advanced. A topic SHALL be written when it links a topic node, and planned when it does not. A linked topic SHALL have the same level as its node, and every topic node SHALL be on the map exactly once.

#### Scenario: Node missing from the map
- **WHEN** a topic node is not linked by any map topic
- **THEN** the map check reports "Node <id> is not on the map"

#### Scenario: Level mismatch
- **WHEN** a map topic is advanced and its node is intro
- **THEN** the map check reports the mismatch

### Requirement: Foundations
A foundation topic SHALL be intro. Every domain SHALL have at least one foundation topic.

#### Scenario: Foundation that is not intro
- **WHEN** a topic has `foundation: true` and level intermediate
- **THEN** the map check reports it

### Requirement: Profiles choose depth
A profile SHALL choose a depth (none, foundations, intro, intermediate, advanced) with a default, per-domain and per-discipline settings. A discipline setting SHALL win over a domain setting, and a domain setting over the default. A topic SHALL be selected when it is a foundation (and the depth is not none) or when its level is at or below the depth.

#### Scenario: Foundations profile
- **WHEN** the learner runs `learn map --profile foundations`
- **THEN** only foundation topics are listed, from all 11 domains

#### Scenario: Deep in one discipline
- **WHEN** a profile has default foundations and `artificial-intelligence: advanced`
- **THEN** it selects advanced AI topics and only foundation topics in law

#### Scenario: Unknown name in a profile
- **WHEN** a profile names a discipline that is not on the map
- **THEN** the map check reports it
