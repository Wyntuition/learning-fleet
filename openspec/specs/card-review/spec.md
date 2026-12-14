# card-review Specification

## Purpose

Turn what a learner has read into flash cards (from the glossary, self-check questions, authored card files and their own selections) and schedule reviews with spaced repetition so they can relearn it.

## Requirements

### Requirement: Cards for each bite
The app SHALL provide flash cards with a front, a back, a source and the bite they come from, from four sources: glossary rows, self-check questions, authored card files next to primers (`<primer>.cards.yaml`), and cards the learner makes. `bun run learn check` SHALL report an authored card whose bite is not found, a duplicate card id, or an empty side.

#### Scenario: Glossary card
- **GIVEN** a glossary row "Isotope | One of the forms of an element whose atoms have different numbers of neutrons."
- **THEN** there is a card with the definition on the front, "Isotope" on the back, linked to the bite where **isotopes** first appears in bold

#### Scenario: Bad authored card
- **GIVEN** an authored card whose bite names a heading that is not in the primer
- **WHEN** the owner runs `bun run learn check`
- **THEN** the check reports an error for that card

#### Scenario: Make your own card
- **WHEN** the learner selects text in a bite, chooses Make a card, and saves a front and back
- **THEN** the card is added to their deck only, linked to that bite, and is due tomorrow

### Requirement: Deck grows with reading
A library card SHALL join a learner's deck only when the learner has read its bite. Its first recall SHALL be offered right after the bite in the bite reader, and its first scheduled review SHALL be the next day (on a fixed review plan: after the plan's first gap; see review-schedule).

#### Scenario: Unread bite adds nothing
- **GIVEN** a learner who has not read the bite "Isotopes"
- **THEN** the cards of that bite are not in their deck

#### Scenario: Recall right after reading
- **WHEN** the learner taps Next on a bite that has two cards
- **THEN** the two cards show one at a time before the next bite, and both are due the next day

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

### Requirement: Edited bites refresh their cards
When the text of a bite changes after a card from it was reviewed, the app SHALL mark the card as updated and make it due no later than the next day, keeping its stability. A library card that was removed from the library SHALL leave the deck.

#### Scenario: Primer edit
- **GIVEN** a card due in 20 days whose bite was then edited
- **WHEN** the learner opens Cards the next day
- **THEN** the card is due, with an Updated badge

### Requirement: Cards are per learner
Each learner's deck, grades and own cards SHALL be stored in `learners/<id>/cards.yaml` and SHALL NOT be visible to other users.

#### Scenario: Two learners
- **WHEN** Sam makes a card and grades cards
- **THEN** the admin's deck and due count do not change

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
