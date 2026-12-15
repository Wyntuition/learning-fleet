## ADDED Requirements

### Requirement: Masteries in the library
The library SHALL define masteries in `library/masteries/`, each with an id, title, description and an ordered list of goal ids. A check SHALL fail when a mastery names a goal that does not exist.

#### Scenario: Unknown goal
- **GIVEN** a mastery that lists the goal `no-such-goal`
- **WHEN** the tests run
- **THEN** they fail and name the mastery and the goal

### Requirement: Presets based on a standard
Each library mastery SHALL name in `based_on` the outside body of knowledge it is modelled on (title and URL of the outline, and the date it was checked), and SHALL have a coverage file that maps each section of that outline to the topics that cover it, or marks it as a gap. The Masteries screen SHALL show the standard's name and the share of its sections covered.

#### Scenario: Investing preset
- **WHEN** the learner opens Investing professional
- **THEN** it says "Based on: FINRA SIE and Series 7, NASAA Series 65 outlines" with the share of sections covered, and a link to each outline

#### Scenario: Missing standard
- **GIVEN** a library mastery with no based_on
- **WHEN** the tests run
- **THEN** they fail and name the mastery

### Requirement: Choose several masteries
Each learner SHALL be able to choose any number of masteries on the Masteries screen, in an order they set. The screen SHALL show each mastery's goals done of total, topics read of total, and its next goal.

#### Scenario: Two masteries
- **WHEN** the learner chooses Foundations and Investing professional
- **THEN** both show on the Masteries screen with progress, and the choice is saved in the learner's state

### Requirement: One goal at a time
Today SHALL follow exactly one current goal. Choosing masteries SHALL NOT change the current goal.

#### Scenario: Masteries do not switch the goal
- **GIVEN** the current goal Understand bonds
- **WHEN** the learner adds the Electrical mastery
- **THEN** Today still follows Understand bonds

### Requirement: Next goal from masteries
When the current goal is complete, Today SHALL suggest up to three next goals, one from each chosen mastery (the first goal in its list that is not done), each with one tap to set it.

#### Scenario: Goal complete
- **GIVEN** masteries Investing professional and Electrical, and the goal Understand bonds complete
- **THEN** Today shows "Goal complete" with Understand options, futures and swaps and Learn electrical engineering as next goals

### Requirement: Breadth reminder from masteries
Today SHALL show one reminder topic from a chosen mastery other than the current goal, taking turns so the mastery with the fewest topics read this week comes first. A started topic SHALL come first. With no masteries chosen, the reminder SHALL use the foundations.

#### Scenario: Taking turns
- **GIVEN** masteries Foundations and History, the goal is in Investing, and the learner read 2 foundation topics and 0 history topics this week
- **THEN** the reminder shows the next History topic

### Requirement: Own goals
A learner SHALL be able to make a goal from topics they pick on the Topics screen. The goal's path SHALL include missing prerequisites in order. Own goals SHALL show in the goal picker under Your goals and SHALL be visible only to that learner.

#### Scenario: Make a goal
- **WHEN** the learner picks Bond pricing and Yield curves and taps Make a goal, names it, and saves
- **THEN** the goal appears under Your goals, and its path starts with the prerequisites of those topics

### Requirement: Own masteries
A learner SHALL be able to make a mastery from any goals they pick (library goals and own goals), name it, and set the goal order. A goal MAY be in several masteries. Own masteries SHALL be visible only to that learner.

#### Scenario: Make a mastery
- **WHEN** the learner picks Understand bonds, Understand options, futures and swaps and an own goal, names it Fixed income trader, and saves
- **THEN** it shows on the Masteries screen with those three goals in that order

#### Scenario: Shared goal
- **GIVEN** Learn the foundations is in both Well-rounded and AI builder
- **WHEN** the learner completes it
- **THEN** both masteries count it as done

### Requirement: Target level per mastery
Each mastery SHALL have a target level (intro, intermediate or advanced). A library mastery SHALL set a default, and the learner SHALL be able to change it for each chosen mastery. Topics above the target level SHALL count as "to go deeper": left out of the mastery's progress, the breadth reminder and the next-goal suggestion (a goal with only such topics is skipped). The current goal's path on Today SHALL NOT change.

#### Scenario: Investing to intermediate
- **GIVEN** the Investing professional mastery set to intermediate
- **THEN** its progress counts only intro and intermediate topics, and the advanced topics show as to go deeper

#### Scenario: Raise the level
- **WHEN** the learner changes it to advanced
- **THEN** the advanced topics count again, and progress goes down to match

### Requirement: Works on phones
The Masteries screen, the Today suggestions and Make a goal SHALL work at 390px wide with touch: no sideways page scroll, and tap targets at least 44px.

#### Scenario: Phone
- **WHEN** the Masteries screen is opened at 390px
- **THEN** there is no sideways scroll and each row can be tapped
