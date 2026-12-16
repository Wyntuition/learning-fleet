## MODIFIED Requirements

### Requirement: Progress on Today
When the learner's goal is not Learn the foundations, Today SHALL show a small Build your foundations reminder: how many of the foundation topics the learner has read, the next foundation topic to read (one already started comes first, and topics on the goal path are left out), and a Read or Continue action for it. Today SHALL NOT show the reminder when no foundation topic is left to read. The chosen map profile SHALL stay on the Knowledge screen only.

#### Scenario: Today line
- **GIVEN** the goal Think, reason and learn better
- **WHEN** the learner opens Today
- **THEN** it shows "Build your foundations", "N of 50 foundation topics read. Next: <topic>", and Read opens that topic

#### Scenario: Goal is the foundations
- **GIVEN** the goal Learn the foundations
- **THEN** Today does not show the reminder
