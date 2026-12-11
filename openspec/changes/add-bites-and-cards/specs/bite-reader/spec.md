## ADDED Requirements

### Requirement: Split primers into bites
The app SHALL split the body sections of each primer into bites, using the `##` intro and each `###` subsection as a bite, splitting a bite over about 200 words at paragraph breaks, never splitting a table, list or code block, and joining a bite under 40 words with the next bite in its section. Self-check, references and glossary sections SHALL NOT become bites. Each bite SHALL have a stable id of the form `<section-slug>/<n>` and a hash of its text.

#### Scenario: Subsections become bites
- **GIVEN** a section with an intro paragraph and three `###` subsections, each under 200 words
- **WHEN** the app splits the primer
- **THEN** the section has four bites, in order

#### Scenario: Long subsection is split
- **GIVEN** a `###` subsection of 450 words in five paragraphs
- **WHEN** the app splits the primer
- **THEN** it becomes two or three bites, each between 80 and 200 words, broken only between paragraphs

#### Scenario: Table is kept whole
- **GIVEN** a bite that holds a table of 260 words
- **WHEN** the app splits the primer
- **THEN** the table stays in one bite

### Requirement: Read one bite at a time
The app SHALL offer a bite reader that shows one bite per screen with the section name, progress through the topic, and Back and Next actions by button and by swipe. It SHALL work at 390px wide with touch, and SHALL offer a link to the full page at the same place.

#### Scenario: Next marks the bite read
- **WHEN** the learner taps Next on a bite
- **THEN** the bite is stored as read for that learner and the next bite shows

#### Scenario: Resume
- **GIVEN** a learner who read 7 of 35 bites of a topic yesterday
- **WHEN** they open the topic in the bite reader
- **THEN** bite 8 shows

#### Scenario: Section progress stays in step
- **WHEN** the learner has read every bite of a section
- **THEN** that section counts as read in progress bars and the session plan

#### Scenario: Switch to the full page
- **WHEN** the learner taps Full page on a bite
- **THEN** the full primer opens scrolled to that bite
