# bite-reader Specification

## Purpose

Let a learner read a primer one cohesive idea at a time (a whole `###` subsection, split only when very long), on a phone or a desktop, and record which bites they have read.

## Requirements

### Requirement: Split primers into bites
The app SHALL split the body sections of each primer into bites, using the `##` intro and each `###` subsection as a bite, and SHALL join a bite under 40 words with the next bite in its section. Self-check, references and glossary sections SHALL NOT become bites. Each bite SHALL have an id of the form `<section-slug>/<n>` and a hash of its text.

#### Scenario: Subsections become bites
- **GIVEN** a section with an intro paragraph and three `###` subsections, each under 450 words
- **WHEN** the app splits the primer
- **THEN** the section has four bites, in order

### Requirement: Split long bites at natural breaks
A bite over about 450 words SHALL be split only between paragraphs, between top-level list items, or between table rows, with each part of a table repeating its header. A code block or a list item SHALL NOT be split, and a paragraph that ends with ":" SHALL stay with what follows it.

#### Scenario: Long subsection is split
- **GIVEN** a `###` subsection of 720 words in eight paragraphs
- **WHEN** the app splits the primer
- **THEN** it becomes two bites, each between 200 and 450 words, broken only between paragraphs

#### Scenario: A few paragraphs stay together
- **GIVEN** a `###` subsection of 360 words in four paragraphs
- **WHEN** the app splits the primer
- **THEN** it is one bite

#### Scenario: Long table splits between rows
- **GIVEN** a bite that holds a table of 300 words
- **WHEN** the app splits the primer
- **THEN** it becomes bites that each start with the table header, cut only between rows

#### Scenario: Lead-in stays with its table
- **GIVEN** a paragraph ending "They were found within fifteen years:" followed by a table
- **WHEN** the app splits the primer
- **THEN** the paragraph and the table are in the same bite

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
