# Tasks

- [x] 1.1 `tts-google.ts` + `GOOGLE_TTS_API_KEY` in `ttsProvidersFromEnv`. Verify: tests with a fake fetch.
- [x] 1.2 Disk cache in `TtsRegistry` (`learners/.tts-cache/`). Verify: test across two registries.
- [x] 2.1 Reused `<audio>`, prefetch, Media Session, no wake lock for online voices, hidden-page bite change. Verify: Playwright with mocked voices and audio.
- [x] 2.2 Online voices first and default. Guide (`listen-voice.md`) and deploy doc (`GOOGLE_TTS_API_KEY`).
- [ ] 3.1 wyn adds the key in Railway; check on the Pixel with the screen off.
