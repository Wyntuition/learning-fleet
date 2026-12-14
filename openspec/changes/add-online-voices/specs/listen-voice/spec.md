## ADDED Requirements

### Requirement: Online voices play with the screen off
When an online voice is chosen, Listen SHALL play real audio that goes on when the screen is off, SHALL show lock screen controls (play, pause, next and previous paragraph), and SHALL NOT hold a screen wake lock.

#### Scenario: Screen turns off
- **GIVEN** Listen plays with an online voice
- **WHEN** the learner turns the screen off
- **THEN** the audio goes on, through the next paragraphs and bites

#### Scenario: Default voice
- **GIVEN** online voices are set up and the learner never chose a voice
- **WHEN** they tap Listen
- **THEN** the first online voice reads

### Requirement: Google voices
The server SHALL offer Google Chirp 3 HD voices when `GOOGLE_TTS_API_KEY` is set, and SHALL keep made audio on disk so the same paragraph and voice are not paid for twice.

#### Scenario: Cached paragraph
- **WHEN** a paragraph was read with a voice before, also before a restart
- **THEN** the server returns the saved audio without calling Google
