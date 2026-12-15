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
- **THEN** Today shows "12 cards due", "12 for your goal", with a Start action (see Due work on Today)

## ADDED Requirements

### Requirement: Due work on Today
Today SHALL show the number of cards due, and how many are for the goal path. Start cards SHALL open only the goal's due cards, or every due card when the goal has none. When cards are due from more than one shelf, or from outside the goal, Today SHALL list each shelf with its count and an All cards row; a row SHALL open only that shelf's due cards. The Cards tab SHALL still open every due card.

#### Scenario: Goal and other cards due
- **GIVEN** a goal with 4 cards due and 8 cards due from the Science shelf
- **THEN** Today shows "12 cards due", "4 for your goal", rows for each shelf and All cards, and Start cards opens only the 4 goal cards

#### Scenario: Open one shelf
- **WHEN** the learner taps the Science row
- **THEN** the Cards screen shows "Cards: Science" with only the 8 Science cards

#### Scenario: Only other cards due
- **GIVEN** no goal cards due and 8 cards due from other topics
- **THEN** Today says none are from the goal, and Start cards opens all 8

#### Scenario: Cards tab
- **WHEN** the learner opens the Cards tab
- **THEN** it shows every due card, from all topics that are on

### Requirement: One topic review from Today
When more than one topic review is due, Today SHALL list each due topic. Tapping one SHALL start a review of only that topic. Start review SHALL still mix all due topics.

#### Scenario: One topic review
- **GIVEN** 3 topic reviews due
- **WHEN** the learner taps one topic in the list
- **THEN** a review starts with questions from only that topic
