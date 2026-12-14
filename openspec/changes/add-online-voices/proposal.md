# Proposal: online voices that play with the screen off

## Why
wyn (2026-12-14): when the phone screen turns off, Listen stops. Android stops web speech when the screen locks; no phone setting changes this. Real audio in an `<audio>` element keeps playing with the screen off and gets lock-screen controls.

## What changes
- First online voice provider: Google Cloud Text-to-Speech, Chirp 3 HD voices (`packages/web/src/tts-google.ts`), on when `GOOGLE_TTS_API_KEY` is set.
- Audio cache on disk (`learners/.tts-cache/`, the server volume), so each paragraph is paid for once.
- Player: one reused `<audio>` element, the next paragraph loads while one plays, Media Session (lock screen) controls, no wake lock for online voices, next bite starts at once when the page is hidden.
- Online voices are listed first and are the default when no voice was chosen.

## Out of scope
- Other providers. Making a whole topic's audio ahead of time.
