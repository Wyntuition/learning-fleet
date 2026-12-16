# topic-on-off Specification

## Purpose

Let each learner turn shelves and topics off and on, so the app shows only what they want to learn now, without losing progress.

## Requirements

### Requirement: Turn shelves and topics off
A learner SHALL be able to turn a shelf (discipline) or a single topic off, and on again, from a Manage topics screen. The choice SHALL be saved in the learner's state. A topic SHALL be off when its shelf is off or when the topic itself is off. Turning a topic off SHALL NOT change its progress.

#### Scenario: Turn a shelf off
- **WHEN** the learner turns off the AI Engineering shelf
- **THEN** every AI Engineering topic is off, and the choice is still there after a reload

#### Scenario: Turn one topic off
- **WHEN** the learner opens "Choose topics" on a shelf and turns off one topic
- **THEN** only that topic is off and the shelf shows "N of M topics on"

#### Scenario: Unknown id
- **WHEN** the app asks to turn off a shelf or topic that does not exist
- **THEN** the server refuses with an error and saves nothing

### Requirement: Topics that are off are not shown
A topic that is off SHALL NOT be the next topic on Today, SHALL NOT be due for review or in the session plan or placement, SHALL NOT give due flash cards, SHALL NOT be listed on All topics, and SHALL NOT be in "Learn a little next". The Path screen SHALL still list it with an "off" label. Search and the reader SHALL still open it.

#### Scenario: Next topic skips an off topic
- **WHEN** the next topic on the goal is off
- **THEN** Today shows the next topic that is on

#### Scenario: All of the rest of the goal is off
- **WHEN** every unread topic on the goal is off
- **THEN** Today says the rest of the goal is turned off and links to Manage topics

#### Scenario: Cards from an off topic
- **WHEN** a card from a topic that is off is due
- **THEN** it is not counted on Today and not shown in Cards until the topic is on again

### Requirement: Browse topics by shelf
The Topics tab SHALL list the shelves that are on, each with how many of its topics are read, a progress bar and the number of reviews due. Tapping a shelf SHALL open a page with that shelf's description and its topics that are on, grouped by tier, with a link back to all shelves.

#### Scenario: Open a shelf
- **WHEN** the learner taps "World History" on the Topics tab
- **THEN** the page shows only World History topics, by tier, and "← All shelves" goes back
