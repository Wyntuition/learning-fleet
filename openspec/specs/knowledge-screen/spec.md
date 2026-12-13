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
The Today screen SHALL show how many topics of the chosen profile the learner has read, out of the written and the total, with a link to the Knowledge screen.

#### Scenario: Today line
- **WHEN** the learner opens Today with the foundations profile
- **THEN** it shows "Foundations: N read of M written, 50 in all" and links to Knowledge

### Requirement: Works on phones
The Knowledge screen SHALL work at 390px wide with touch: no sideways page scroll, and tap targets at least 44px.

#### Scenario: Phone
- **WHEN** the screen is opened at 390px
- **THEN** the page width stays 390px and every topic chip and control can be tapped
