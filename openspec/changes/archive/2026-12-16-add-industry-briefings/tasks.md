# Tasks: add weekly industry briefings

## 0. Plan
- [x] 0.1 Owner approves the beats, the weekly time, and the briefing shape

## 1. Data
- [x] 1.1 `library/briefings/beats.yaml` with the 4 first beats and seed sources
- [x] 1.2 `learn check` validates beats against the map

## 2. Briefing run
- [x] 2.1 `packages/learner/src/briefings.ts`: prompt, request (web search + fetch, structured output, streaming, pause_turn, fallbacks), source check, map-topic check, store
- [x] 2.2 Unit tests with a recorded response (no live call in tests)
- [x] 2.3 CLI `bun run learn brief [--beat ID]`
- [x] 2.4 Hourly check in the server, lock file, 3 tries a week, off switches
- [x] 2.5 Log usage (tokens, searches) of each run in the briefing file

## 3. App
- [x] 3.1 API: list beats, get briefing by week, admin on/off, admin run now
- [x] 3.2 Briefing screen; More > Briefing on phone, nav item on desktop
- [x] 3.3 Today line for an unopened briefing (`briefings_seen` in state)
- [x] 3.4 Phone layout: 390px, touch, long links wrap

## 4. Ship
- [x] 4.1 `bun run typecheck && bun test`
- [x] 4.2 User guide page `docs/guide/briefing.md`; docs/deploy-railway.md: `ANTHROPIC_API_KEY`, `LEARNING_FLEET_BRIEFINGS`, `LEARNING_FLEET_TZ`
- [ ] 4.3 First live run of each beat; owner reads it and tunes the prompt
