## MODIFIED Requirements

### Requirement: Spaced card review
The app SHALL show the learner's due cards one at a time, with the answer hidden until they ask for it, and grades Again, Good and Easy. On the growing-gaps schedule (the default; see review-schedule for the fixed plan), Good and Easy SHALL make the next gap longer than the last; Again SHALL make the card due the next day and SHALL offer a link to reread its bite. The app SHALL add no more than 20 new cards a day to the review and show no more than 30 cards in one session.

#### Scenario: Good recall grows the gap
- **GIVEN** a card last reviewed 3 days ago with stability 3 days
- **WHEN** the learner grades it Good
- **THEN** its next review is about 7 days later

#### Scenario: Missed card
- **WHEN** the learner grades a card Again
- **THEN** it is due tomorrow, its lapse count goes up by one, and the review shows Reread this bite

#### Scenario: Count on Today
- **GIVEN** 12 cards due, all on the learner's goal path
- **THEN** Today shows "12 cards due for your goal" with a Start action (see Goal cards on Today)

## ADDED Requirements

### Requirement: Goal cards on Today
Today SHALL count the due cards of topics on the learner's goal path apart from other due cards. Its Start cards action SHALL open only the goal's due cards. When cards from other topics are also due, Today SHALL link to them. When only cards from other topics are due, Today SHALL say they are from other topics. The Cards tab SHALL still open every due card.

#### Scenario: Goal and other cards due
- **GIVEN** a goal with 4 cards due and 8 cards due from other topics
- **THEN** Today shows "4 cards due for your goal", a link "8 more from other topics", and Start cards opens only the 4 goal cards

#### Scenario: Only other cards due
- **GIVEN** no goal cards due and 8 cards due from other topics
- **THEN** Today shows "8 cards due from other topics" and Start cards opens all 8

#### Scenario: Cards tab
- **WHEN** the learner opens the Cards tab
- **THEN** it shows every due card, from all topics that are on
