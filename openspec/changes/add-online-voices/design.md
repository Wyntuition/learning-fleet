# Design

- Provider: `POST https://texttospeech.googleapis.com/v1/text:synthesize` with `x-goog-api-key`, MP3. A fixed list of 8 English Chirp 3 HD voices (no list call). Speed stays in the player (`playbackRate`), so cached audio fits every speed.
- Cache: memory (200 paragraphs) and disk, key = sha256(voice + text). Disk write errors are ignored.
- Cost: Chirp 3 HD is 1M characters a month free, then US$30 per 1M (Google pricing page, 2026). A primer is about 20k to 40k characters.
- Background: Android lets an `<audio>` element that is already playing change `src` and play on while hidden. Timers are throttled when hidden, so the end of a bite calls `biteNext()` at once.
- Risk: not tested on a real phone with the screen off; the cloud sandbox cannot reach Google.
