# review-schedule Specification

## Purpose

Let each learner choose how reviews of topics and flash cards are spaced: growing gaps with no end (the default, like Anki and SuperMemo), or a fixed plan of gaps (preset 5 days, then 2 weeks) after which an item is done.

## Requirements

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

### Requirement: Fixed plan gaps
On the fixed plan the learner SHALL be able to set the gaps as a list of 1 to 10 whole numbers of days, each from 1 to 365. The app SHALL reject other lists.

#### Scenario: Own gaps
- **WHEN** the learner saves the gaps "2, 7, 30"
- **THEN** reviews come 2 days after learning, then 1 week, then 30 days, and then the item is done

#### Scenario: Bad gaps
- **WHEN** the learner saves the gap 0
- **THEN** the app shows an error, Save is disabled, and the old plan is kept

### Requirement: Fixed plan for topics
On the fixed plan, the first review of a topic SHALL be due one first gap after it is read. A self-check of 85% or more SHALL move the topic to the next gap; passing the last review SHALL make the topic done, with no review due. A score from 60% to 84% SHALL repeat the same review after the first gap. A score below 60% SHALL start the plan again. Passing placement SHALL count as the first review.

#### Scenario: 5 days, then 2 weeks, then done
- **GIVEN** the fixed plan 5, 14 and a topic read on 1 January
- **WHEN** the learner passes a self-check on 1 January, the review on 6 January and the review on 20 January
- **THEN** the topic is done, shows as durable, and is never due again

#### Scenario: Missed review
- **WHEN** the learner scores below 60% on the second review
- **THEN** the next review is in 5 days and is the first review of the plan

### Requirement: Early self-checks are not plan reviews
On the fixed plan, a topic self-check before its review is due, including the one right after reading, SHALL NOT count as a plan review. It SHALL start the plan if none is running, and a miss SHALL restart the plan.

#### Scenario: Check right after reading
- **GIVEN** the fixed plan 5, 14
- **WHEN** the learner reads a topic and passes its self-check the same day
- **THEN** the first review is still due in 5 days, as review 1 of 2

### Requirement: Fixed plan for cards
On the fixed plan, a new card SHALL be due one first gap after its bite is read. Good or Easy SHALL move the card to the next gap; after the last gap the card SHALL be done and SHALL NOT be shown in reviews. Again SHALL start the plan again. A done card whose bite text changes SHALL be due once more.

#### Scenario: Card done
- **GIVEN** the fixed plan 5, 14
- **WHEN** the learner grades a card Good 5 days after reading and Good again 2 weeks later
- **THEN** the card is not in the due list any more
