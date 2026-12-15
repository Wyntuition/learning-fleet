# Tasks

- [x] 1.1 `tts.ts`: `TtsProvider`, `TtsRegistry` (prefix ids, limit, cache, failing provider left out). Verify: `tts.test.ts`.
- [x] 1.2 `/api/tts/voices` and `/api/tts` in `server.ts`. Verify: curl with no provider gives `[]` and 404.
- [x] 2.1 Engine interface in `app.html`; device and cloud engines; Listen uses the chosen voice.
- [x] 2.2 Listen voice screen (More menu, Voice button on the player), Try, Android and iPhone help.
- [x] 2.3 Check at 390px with touch. Verify: screenshots with mocked Android voices and a mocked online voice.
- [x] 3.1 Keep the place per topic (bite + paragraph) in localStorage; topic opens at it; Resume label; clear when topic done (PR 39).
- [x] 3.2 Player row: start over, previous/next paragraph, pause/play, counter, Voice, speed; tap a paragraph to jump. Verify: Playwright at 390px.
- [x] 3.3 User guide: `docs/guide/listen-voice.md`, Listen section of `docs/guide/reading.md`.

Not in this change (future, needs wyn's choice): a paid provider in `ttsProvidersFromEnv`.
