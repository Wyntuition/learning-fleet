# industry-briefings Specification

## Purpose

Help the owner keep up with fast-moving industries: once a week, a web-searched briefing per beat says what changed, why it matters and what to read, with checked sources and links to library topics.

## Requirements

### Requirement: Beats come from the knowledge map
The app SHALL read beats from `library/briefings/beats.yaml`. Each beat SHALL have an id, a title, a scope, seed sources, and one or more knowledge map disciplines or topics that exist on the map.

#### Scenario: Beat with a bad map link
- **WHEN** a beat names a discipline that is not on the map
- **THEN** `learn check` reports an error for that beat

### Requirement: Weekly briefing per beat
For each beat that is on, the server SHALL make one briefing per ISO week, with one model request that uses the web search and web fetch server tools, and SHALL store it in `learners/_briefings/<beat>/<week>.json`.

#### Scenario: First check after Monday 06:00
- **WHEN** the hourly check runs after Monday 06:00 and a beat that is on has no briefing for this week
- **THEN** the server runs that beat and stores the briefing

#### Scenario: Briefings are off
- **WHEN** `ANTHROPIC_API_KEY` is not set, or `LEARNING_FLEET_BRIEFINGS=off`
- **THEN** no run starts, and the Briefing screen says briefings are off and why

#### Scenario: A run fails
- **WHEN** a run fails
- **THEN** the server tries again on the next check, at most 3 times that week, and the screen shows the last error

### Requirement: Briefing items have real, recent sources
Each briefing item SHALL have at least one source link that came back in a search or fetch result of that run. Map topic ids that are not on the map SHALL be removed.

#### Scenario: Item with no checked source
- **WHEN** the model returns an item whose links were not in any search or fetch result
- **THEN** the item is not stored

### Requirement: Briefing screen
The app SHALL have a Briefing screen that shows this week's briefing for each beat that is on, and lists earlier weeks. Each item SHALL show what happened, why it matters, the action (read, skim, know), its sources, and links to written primers of its map topics.

#### Scenario: Learner opens the briefing on a phone
- **WHEN** the learner opens More > Briefing at 390px
- **THEN** the items of each beat show, links open, and nothing is wider than the screen

#### Scenario: New briefing on Today
- **WHEN** a beat has a briefing for this week that the learner has not opened
- **THEN** Today shows one line with the beat and the number of items, which opens the Briefing screen

### Requirement: Admin controls beats and runs
Only the admin SHALL turn beats on or off and run a beat now. Run now SHALL replace this week's briefing for that beat.

#### Scenario: Admin runs a beat now
- **WHEN** the admin taps Run now on a beat
- **THEN** the server runs the beat, and the screen shows the new briefing when it is done
