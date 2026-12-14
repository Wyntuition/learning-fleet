# Summary: Listen with the screen off

**What you get:** Google's natural online voices in Listen. They keep playing when the screen is off, and the lock screen has pause and next. Choose one in More > Listen voice; with no choice, Listen uses one.

**To turn it on:** add a Google Cloud API key (Text-to-Speech API) as `GOOGLE_TTS_API_KEY` in Railway. Steps: docs/deploy-railway.md, "Online voices for Listen".

**Cost:** the first 1M characters each month are free (about 25 to 50 topics), then US$30 per 1M. Each paragraph is paid for once, then saved on the server.
