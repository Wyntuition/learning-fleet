## MODIFIED Requirements

### Requirement: Choose a review schedule
The app SHALL let each learner choose how reviews of topics and flash cards are spaced: growing gaps (the default) or a fixed plan. The choice SHALL be saved in the learner's state. A learner with no choice saved SHALL get growing gaps. The setting SHALL be on its own screen (More > Review schedule), not on Today.

#### Scenario: Default
- **GIVEN** a learner who never changed the setting
- **WHEN** they pass a topic review
- **THEN** the next gap is longer than the last, as before

#### Scenario: Switch to the fixed plan
- **WHEN** the learner opens Review schedule, taps Fixed plan and Save
- **THEN** the plan is saved with the gaps 5 and 14 days, and Today does not show the setting

#### Scenario: Switch back to growing gaps
- **GIVEN** a card that is done on the fixed plan 5, 14
- **WHEN** the learner switches to growing gaps
- **THEN** the card is no longer done and is due 35 days after the day it was done
