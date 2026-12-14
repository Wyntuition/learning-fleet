# Summary: teach it back

**What you get:** a new **Teach it back** screen for every written topic. You pick one part of the topic (about 5 minutes) or the whole topic, and explain it from memory in your own words, as if to a friend. Then you see the key ideas of that part and mark each one: missed, partly, or got it. The app shows what to reread, with a link to the right bite, and suggests the next part.

**AI check (optional):** if the server has an Anthropic API key, a **Check with AI** button lets Claude rate each idea, point out errors, and give short feedback. You can change any rating before you save. Without a key, you grade yourself.

**Where to find it:** the "⋯" menu on a topic, after a self-check, and at the end of the bite reader. On the command line: `bun run learn -- teachback <topic>`.

**Also:** each of the 16 science primers has 2 more "apply" questions (now 10 questions each).

**Not included yet:** teach-backs do not change your review dates (next step, TOD-33).

**To turn on the AI check:** add `ANTHROPIC_API_KEY` to the Railway variables. Each check is one request to Claude Opus 5.5, about 5 to 10 US cents.
