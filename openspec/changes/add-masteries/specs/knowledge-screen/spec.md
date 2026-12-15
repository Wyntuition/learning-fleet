## MODIFIED Requirements

### Requirement: Progress on Today
Today SHALL show a small breadth reminder: progress on the mastery it comes from, its next topic, and a Read or Continue action. The topic SHALL follow the Breadth reminder from masteries rule. With no masteries chosen, it SHALL be the next foundation topic off the goal path, and SHALL NOT show when the goal is Learn the foundations. The map profile SHALL stay on the Knowledge screen only.

#### Scenario: Today line
- **GIVEN** the goal Think, reason and learn better and no masteries chosen
- **WHEN** the learner opens Today
- **THEN** it shows "Build your foundations", "N of 50 foundation topics read. Next: <topic>", and Read opens that topic

#### Scenario: Goal is the foundations
- **GIVEN** the goal Learn the foundations and no masteries chosen
- **THEN** Today does not show the reminder
