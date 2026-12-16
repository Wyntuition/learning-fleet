# Design: add weekly industry briefings

## One call per beat, with server tools

We do not build a search agent. We send one Messages API request per beat:

- Model `claude-opus-5-5` (env `LEARNING_FLEET_BRIEF_MODEL` to change it), effort `medium`.
- Tools: `web_search_20260318` (max_uses 12) and `web_fetch_20260318` (max_uses 8). Both run on Anthropic's side. The model chooses its own searches.
- Both tools have `allowed_callers: ["direct"]`, so every search and fetch result comes back in the response and we can check each link. (This turns off the tools' dynamic filtering.)
- Streaming with `finalMessage()`, because a run with many searches can take minutes.
- The research request writes notes. A second, small request (effort `low`, no tools) turns the notes into JSON with structured output (`output_config.format`). Two requests, because web search answers carry citations, and the API does not allow citations with structured output in one request. The second request gets only the notes and the list of checked pages.
- On `pause_turn`, send the response back and continue (at most 3 times).
- Fallbacks on (`fallbacks: "default"`) so a refused request runs on another model.

### The prompt

System prompt (fixed, so it caches): you are a senior analyst who briefs a busy engineer once a week. Find what changed in the last 7 days in this beat. Prefer primary sources (release notes, lab and vendor blogs, papers, standards, changelogs) over commentary. Rank by how much it changes what a practitioner does. Say when something is hype or not yet confirmed. Skip items with no source from the last 14 days.

User message: the beat (title, scope, the map topics it covers), seed sources as hints (not limits), today's date, and the titles of last week's items so the model does not repeat them.

Seed sources for the first beats (in `beats.yaml`, easy to edit): lab and vendor blogs and changelogs (Anthropic, OpenAI, Google DeepMind, Meta AI, GitHub), arXiv cs.CL / cs.AI / cs.SE, Hacker News front page, Simon Willison's weblog, Latent Space, The Pragmatic Engineer, InfoQ, ThoughtWorks Technology Radar, LWN, CISA advisories, cloud provider release notes.

### Briefing shape (JSON)

```
{ beat, week: "2026-W51", generated_at, model, usage,
  summary: "2-3 sentences",
  items: [{ title, what_happened, why_it_matters,
            action: "read" | "skim" | "know",
            confidence: "confirmed" | "early",
            sources: [{ url, title, published }],
            map_topics: ["ai-engineering.evaluation-and-testing", ...] }],
  keep_up_on: [{ title, why }] }
```

We check `map_topics` against the map and drop ids that do not exist. We keep only sources whose URL came back in a search or fetch result in that response, so a made-up link does not show.

## When it runs

No cron service. The web server checks once an hour. If a beat is on and has no briefing for the current ISO week, and it is Monday 06:00 or later (server time zone `LEARNING_FLEET_TZ`, default America/New_York), it runs that beat. One beat at a time. A lock file stops two runs of the same beat. If a run fails, it tries again on the next hourly check, at most 3 times a week, and the screen shows the error.

`LEARNING_FLEET_BRIEFINGS=off` stops all runs. With no `ANTHROPIC_API_KEY`, the screen says briefings are off and why.

## Where data is stored

- `library/briefings/beats.yaml`: in git. A deploy updates it.
- `learners/_briefings/<beat>/<YYYY-Www>.json` and `<beat>/status.json` (tries and last error this week): on the volume, not in git (`.gitignore`). Briefings are shared by all learners (one run per beat, not per learner). They stay over deploys.
- `learners/_briefings/settings.yaml`: which beats are on (admin sets this).
- `learners/<id>/state.yaml`: `briefings_seen` (last week each beat was opened), for the Today line. No other learner data.

## Taxonomy

We do not make a new taxonomy. A beat lists map disciplines and, if needed, single map topics. The map already splits software into software development, AI, AI engineering, and databases and networks. A beat for a new industry (for example finance, from the investing shelves) is a new entry in `beats.yaml`.

## Trade-offs

- **Model search vs news APIs.** Model search is less complete and can miss things, but it needs no keys or feeds, and it judges what matters, which is the hard part. We can add feeds later as seed sources.
- **Shared vs per-learner briefings.** Shared keeps cost flat. Personal ranking (by what the learner studies) can come later from the same data.
- **Weekly vs daily.** Weekly is what the owner asked for and keeps cost low.
