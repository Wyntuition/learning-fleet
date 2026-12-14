# Testing

1. On an Android phone, open More > Listen voice. Expect the Android help and a list of English voices. Tap Try on two; pick one.
2. Open a topic, tap Listen. Expect the chosen voice. Tap Voice on the player, change voice, tap Back, tap Listen again: the new voice reads.
3. On a laptop in Chrome, expect "Google …" voices marked natural and listed first.
4. `curl /api/tts/voices` gives `{"voices":[]}`; the page has no Online voices group.
