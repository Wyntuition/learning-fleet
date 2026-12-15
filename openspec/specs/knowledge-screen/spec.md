# knowledge-screen Specification

## Purpose

Show the map of all knowledge inside the app: each learner picks a profile, sees progress across it, and gets topics to learn next.

## Requirements

### Requirement: Knowledge screen
The app SHALL have a Knowledge screen that shows the knowledge map for the chosen profile: each domain with a progress bar and its selected topics. A written topic SHALL show the learner's status and mastery and open its primer when tapped. A planned topic SHALL show as planned and SHALL NOT open.

#### Scenario: Written topic
- **WHEN** the learner taps "Atoms, bonds and reactions" on the Knowledge screen
- **THEN** the chemistry primer opens (in bites on a phone)

#### Scenario: Planned topic
- **WHEN** a topic has no primer
- **THEN** it is shown as planned and is not a link

### Requirement: Profile per learner
The learner SHALL be able to choose a profile on the Knowledge screen. The choice SHALL be saved in the learner's state and used the next time. A missing or unknown profile SHALL mean foundations.

#### Scenario: Choose a profile
- **WHEN** the learner picks "AI builder"
- **THEN** the screen shows the topics that profile selects, and the choice is still there after a reload

### Requirement: Learn a little next
The screen SHALL list up to 5 written topics from the profile that the learner has not read, foundations first, then lower levels, then topics whose prerequisites are read.

#### Scenario: Nothing written left
- **WHEN** every written topic in the profile is read
- **THEN** the list says so and gives the number of planned topics still to come

### Requirement: Progress on Today
When the learner's goal is not Learn the foundations, Today SHALL show a small Build your foundations reminder: how many of the foundation topics the learner has read, the next foundation topic to read (one already started comes first, and topics on the goal path are left out), and a Read or Continue action for it. Today SHALL NOT show the reminder when no foundation topic is left to read. The chosen map profile SHALL stay on the Knowledge screen only.

#### Scenario: Today line
- **GIVEN** the goal Think, reason and learn better
- **WHEN** the learner opens Today
- **THEN** it shows "Build your foundations", "N of 50 foundation topics read. Next: <topic>", and Read opens that topic

#### Scenario: Goal is the foundations
- **GIVEN** the goal Learn the foundations
- **THEN** Today does not show the reminder

### Requirement: Works on phones
The Knowledge screen SHALL work at 390px wide with touch: no sideways page scroll, and tap targets at least 44px.

#### Scenario: Phone
- **WHEN** the screen is opened at 390px
- **THEN** the page width stays 390px and every topic chip and control can be tapped
