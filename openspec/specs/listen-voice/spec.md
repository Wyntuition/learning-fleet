# listen-voice Specification

## Purpose

Let a learner choose the voice that reads a primer aloud (Listen), from the device voices and any online voices the server is set up with.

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
