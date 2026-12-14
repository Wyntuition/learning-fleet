# listen-voice Specification

## Purpose

Read bites aloud in a voice the learner chooses on each device, keep the learner's place in a topic, and let a paid online voice service be plugged in later without changing the app.

## Requirements

### Requirement: Choose the Listen voice
The app SHALL let a learner choose the voice that reads bites aloud, from the English voices of the available voice engines, and SHALL keep the choice on that device.

#### Scenario: Natural voices first
- **WHEN** the learner opens Listen voice
- **THEN** the voices are listed with natural voices first, each with a Try button

#### Scenario: Chosen voice reads bites
- **GIVEN** the learner chose "English United Kingdom"
- **WHEN** they tap Listen on a bite
- **THEN** the bite is read with that voice

#### Scenario: Android help
- **WHEN** the learner opens Listen voice on Android
- **THEN** the screen shows how to pick a natural voice in Android's text-to-speech settings

### Requirement: Online voices are plug-ins
The server SHALL offer online voices only from configured providers, and the app SHALL show the online voice group only when the server lists at least one voice.

#### Scenario: No provider
- **WHEN** no provider is configured
- **THEN** `GET /api/tts/voices` returns an empty list, `POST /api/tts` returns 404, and the app shows only device voices

#### Scenario: Provider configured
- **WHEN** a provider lists voices
- **THEN** the app shows them under Online voices, and a chosen online voice reads bites with audio from `POST /api/tts`, cached on the server

### Requirement: Listen keeps your place
The app SHALL save where Listen is in a topic (the bite and the paragraph) on the device each time it starts a paragraph, and SHALL keep it when the learner stops Listen, leaves the screen or closes the app. The saved place SHALL be cleared when the learner finishes the topic.

#### Scenario: Resume after stop
- **GIVEN** Listen is reading paragraph 3 of a bite
- **WHEN** the learner taps Stop
- **THEN** the button shows "Resume", and tapping it reads from paragraph 3

#### Scenario: Reopen the topic
- **GIVEN** a saved place in bite 5 of a topic
- **WHEN** the learner opens the topic without a bite in the link
- **THEN** it opens at bite 5, and Resume reads from the saved paragraph

### Requirement: Player controls
While Listen is on, the app SHALL show a player row with: start the bite again, previous paragraph, pause or play, next paragraph, the paragraph number, Voice and speed. Every control SHALL work with touch at 390px. Tapping a paragraph while Listen is on SHALL read from that paragraph.

#### Scenario: Skip ahead
- **WHEN** the learner taps next paragraph on the last paragraph of a bite
- **THEN** Listen goes on to the next bite

#### Scenario: Start over
- **WHEN** the learner taps start the bite again
- **THEN** Listen reads from the first paragraph of the bite
