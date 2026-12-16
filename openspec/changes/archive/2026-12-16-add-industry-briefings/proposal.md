# Proposal: add weekly industry briefings

## Why

The owner wants help to keep up with fast-moving industries, starting with software and AI. Today the app teaches topics that are stable. It does not tell the owner what changed this week, or which changes are worth time.

The owner asked for the simplest way: one model call each week that can search the web itself. No news APIs, no RSS feeds, no other services.

## Who it is for

The owner first. Invited learners can turn on the same beats and read the same briefings. The owner pays for the model calls, so the owner (admin) decides which beats run.

## What Changes

- **Beats.** A beat is one industry area to watch. Beats are data in `library/briefings/beats.yaml`. Each beat links to disciplines and topics on the knowledge map, so we reuse the map's taxonomy (ISCED-F domain 06, ICT). First beats:
  - `ai-engineering`: AI engineering (agents, harnesses, evals, RAG, tooling). Map: `ai-engineering`.
  - `ai-models-and-research`: AI models and research (new models, labs, papers, safety). Map: `artificial-intelligence`.
  - `software-engineering`: Software engineering practice (languages, tools, architecture, how teams work). Map: `software-development`.
  - `cloud-and-security`: Cloud, infrastructure and security. Map: `databases-and-networks`.
- **Weekly run.** Once a week, the server makes one Claude call for each beat that is on. The call uses the web search and web fetch server tools, so Anthropic does the searching. It returns a briefing as JSON.
- **Briefing.** For each beat: up to 7 items, ranked. Each item has a title, what happened, why it matters, what to do (read it, skim it, or know it exists), the sources (links with dates), and the map topics it touches. Plus a short "keep up on" list: the 3 things to follow in the coming weeks.
- **Briefing screen.** A new screen (More > Briefing on the phone). It shows this week's briefing per beat, and earlier weeks. Each item links to its sources, and to the primer of each map topic when one is written.
- **Today.** A line on Today when a new briefing is there ("New this week: 6 things in AI engineering").
- **Run now.** The admin can run a beat now from the screen or the CLI (`bun run learn brief [--beat ID]`).

## Out of scope

- News APIs, RSS feeds, paid data sources.
- Push notifications or email. The briefing waits in the app.
- Industries outside software and AI. New beats are data only, so they can come later without code.
- Turning a briefing item into a primer or flash cards. That can come later.
- Learner-written beats (free text). Beats are a fixed list for now.

## Capabilities

### New Capabilities

- `industry-briefings`: weekly, web-searched briefings per beat, shown in the app.

### Modified Capabilities

- None. (Today gets one more line; the knowledge-screen spec does not change.)

## Impact

- New code: `packages/learner/src/briefings.ts` (beats, prompt, call, store), a weekly timer in `packages/web/src/server.ts`, a screen in `app.html`, a CLI command.
- New data: `library/briefings/beats.yaml` (in git), briefings in `learners/_briefings/` (on the volume).
- Needs `ANTHROPIC_API_KEY` in Railway Variables, the same key as AI grading in Teach it back (PR 27). Uses `@anthropic-ai/sdk`.
- Cost: about $0.20 to $1 per beat per week (tokens plus web searches), so a few dollars a month for 4 beats. We log the usage of each run so we can see the real number.
