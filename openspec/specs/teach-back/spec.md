# teach-back Specification

## Purpose

Teach it back lets a learner explain a topic, or one part of it, from memory and then check the explanation against the topic's key ideas, by self-rating or with optional AI grading. It shows which ideas were missed and where to reread them.

## Requirements

### Requirement: Teach-back parts from the reference outline
The app SHALL offer a teach-back for each topic that has a primer. When the primer has a reference outline, each outline group SHALL be one part, holding the outline ideas at or below the topic's level. When the primer has no outline, each `##` body section SHALL be one part with one idea. The learner SHALL be able to choose one part or the whole topic.

#### Scenario: Parts follow outline groups
- **GIVEN** an intro-level topic whose outline has groups "Nature of science" and "Models", and one idea at advanced level
- **WHEN** the learner opens Teach it back for the topic
- **THEN** the app shows one part per group and a "Whole topic" choice, and the advanced idea is not in any part

#### Scenario: Primer with no outline
- **GIVEN** a primer with three body sections and no outline file
- **WHEN** the learner opens Teach it back
- **THEN** the app shows three parts, one per section

### Requirement: Explain, then rate each idea
The learner SHALL write an explanation from memory before seeing the ideas of the part. The app SHALL then show each idea with the ratings missed (0), partly (1) and got it (2), and SHALL save only when every idea has a rating. The saved attempt SHALL hold the date, part, text, ratings, score, and who graded it. The score SHALL be the points earned divided by two times the number of ideas.

#### Scenario: Self-graded attempt
- **GIVEN** a part with four ideas
- **WHEN** the learner writes an explanation and rates the ideas 2, 2, 1 and 1
- **THEN** the attempt is saved with score 0.75 and graded by "self"

#### Scenario: Ideas stay hidden while writing
- **GIVEN** the learner has started a part
- **WHEN** the write screen shows
- **THEN** it shows the part's title but not its list of ideas

### Requirement: Teach-backs do not move reviews
Saving a teach-back SHALL NOT change a topic's status, its next review date, or its stability.

#### Scenario: Review date unchanged
- **GIVEN** a topic with its next review on 2026-12-20
- **WHEN** the learner saves a teach-back for it
- **THEN** the next review is still 2026-12-20

### Requirement: Optional model grading
When the server has an Anthropic credential and grading is not turned off, the app SHALL offer "Check with AI". The model SHALL return a rating and a note for each idea, a list of errors and short feedback. The app SHALL pre-select the model's ratings, let the learner change any of them, and save the attempt as graded by "model" with the feedback and model id. With no credential, the app SHALL NOT show the button.

#### Scenario: Model sets the ratings
- **GIVEN** grading is on
- **WHEN** the learner taps "Check with AI"
- **THEN** the app shows the model's feedback and errors, and each idea's buttons show the model's rating

#### Scenario: No credential
- **GIVEN** the server has no Anthropic credential
- **WHEN** the learner reaches the end of the write screen
- **THEN** only "Grade myself" is shown

### Requirement: Model grading failures
Ideas the model did not rate SHALL count as missed, and ids it made up SHALL be ignored. When the model call fails or the model refuses, the app SHALL show a plain message, keep the explanation, and let the learner grade alone.

#### Scenario: Model call fails
- **GIVEN** grading is on and the model call returns an error
- **WHEN** the learner taps "Check with AI"
- **THEN** the app shows a message and keeps the explanation, and "Grade myself" still works

#### Scenario: Model skips an idea
- **GIVEN** a part with three ideas
- **WHEN** the model rates only two of them
- **THEN** the third idea is pre-set to "missed"

### Requirement: What to do next
After saving, the app SHALL show the score, each idea rated below "got it" with a link to the bite that teaches it, and the suggested next part: a part never taught back first, then the part with the lowest score, then the one taught back longest ago.

#### Scenario: Next part suggested
- **GIVEN** a topic with parts A and B, and A was just taught back
- **WHEN** the learner saves
- **THEN** the app offers "Next: B"

### Requirement: Teach-back from the command line
`bun run learn -- teachback [node-id]` SHALL list parts with `--list`, run one part (the suggested part by default, `--part ID`, or `--all`), read the explanation from standard input or `--file`, rate each idea, and save the attempt. With `--ai` and a credential, it SHALL show the model's ratings as defaults.

#### Scenario: CLI attempt
- **GIVEN** a topic with an outline
- **WHEN** the learner runs `learn teachback <id> --part models`, writes an explanation and rates each idea
- **THEN** the attempt is saved and the ideas to review are printed with the bite to reread
