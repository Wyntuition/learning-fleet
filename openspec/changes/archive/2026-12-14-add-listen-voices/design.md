# Design

## Client (`packages/web/src/app.html`)
An engine is `{ id, label, available(), voices(), speak(text, opts), stop() }`; `opts = { voice, rate, current(), onend(), onerror(msg) }`. `current()` lets an async engine drop audio that arrives after the learner moved on.
- `deviceEngine`: Web Speech API. Android Chrome gives `lang` as `en_US`, so languages are normalised to `en-US`. A voice is "natural" when its name says so (Natural, Neural, Premium, Enhanced, Online …) or `localService` is false.
- `cloudEngine`: loads `/api/tts/voices` once; plays `/api/tts` audio in an `<audio>` element, with `playbackRate` for speed.
- Choice: `localStorage["listen:voice"]` (voices differ per device, so not in learner YAML). Default: the best device voice (free).

## Place and player
`localStorage["listen:place:<primer path>"] = { bite, idx }`, written each time a paragraph starts. `viewBites` opens at that bite when the link has no `at`. `resumeIdx()` gives the paragraph when the saved bite is the current one. Cleared when the topic reaches `done`. Device-local, like the voice, so no server state.

## Server (`packages/web/src/tts.ts`)
`TtsProvider { id, label, voices(), synthesize(text, voice) }`. `ttsProvidersFromEnv` returns the providers whose keys are set (none yet). Voice ids are `<provider>:<voice>`. Text is limited to 3,000 characters (one paragraph is far less). The registry keeps the last 200 paragraphs of audio in memory, so replays cost nothing. Both endpoints need sign-in like every `/api/` path.

## Trade-offs
- Android Chrome shows one voice per language; the actual voice is chosen in Android settings. The screen says how.
- No disk cache yet: a redeploy clears the memory cache. Add one with the first paid provider if cost matters.
