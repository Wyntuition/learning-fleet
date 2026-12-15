# Proposal: choose the Listen voice, with room for online voices

## Why
Listen reads bites with the phone's own voice. On Android the default voice sounds robotic. wyn asked (2026-12-14) to make it more natural: let the learner pick the best voice on the phone now, and make it possible to plug in a paid online voice service later.

## What changes
- A **Listen voice** screen (More > Listen voice, and a **Voice** button on the player) lists the English voices, natural ones first, with **Try** and a radio choice kept per device.
- Help for Android and iPhone on how to install a better system voice.
- Voice engines are plug-ins with one shape (device, cloud). Only the device engine is active.
- Server: `TtsProvider` interface and `TtsRegistry` (`packages/web/src/tts.ts`), `GET /api/tts/voices`, `POST /api/tts` with an in-memory audio cache. No provider is built in, so the cloud engine stays hidden.

- Listen keeps your place per topic (bite and paragraph) and resumes there; a player row with start over, previous/next paragraph, pause/play and a paragraph counter (wyn, 2026-12-14, PR 39).

## Out of scope
- A real paid provider (OpenAI, Google Cloud TTS, ElevenLabs …) and its API key.
- Saving audio to disk or making audio ahead of time.
- Word-by-word highlighting.
