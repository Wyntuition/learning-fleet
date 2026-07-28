# Pilot Build Plan

Concrete sequenced plan aligned with **Learn Path v1** first ([ADR 0005](../architecture/decisions/0005-learn-path-is-v1.md)). For principles, see [`../principles.md`](../principles.md).

---

## Phase Map (current)

```
Phase 0 — Docs reframe + ADRs
   │
   ▼
Phase 1 — Minimal contract + hand-seeded substrate     ← v1
   │
   ▼
Phase 2 — Learner OS + CLI (goal/next/mark/status/open) ← v1
   │
   ▼
Phase 3 — Thin HTML/SVG viz                             ← v1
   │
   ▼
Phase 4 — Library Builder author (Research agent)       ← v1.1
   │
   ▼
Phase 5 — Maintain agent                                ← v1.2
   │
   ▼
Phase 6 — Interactive bookshelf (one discipline)        ← v1.3
```

**v1 gate:** choose preset goal → ordered path → mark progress → open map.html. No LLM.

Earlier agent-runtime-first phases are superseded; see git history if you need the old sequencing.

---

## v1 work items

1. Zod schemas: Node, Goal, LearnerState
2. Hand-seed `library/substrate/nodes/` from agent-systems primers
3. Preset goals under `library/goals/`
4. CLI: `goal`, `next`, `mark`, `status`, `open`, `viz`
5. Generate `learners/<id>/map.html`

## v1.1+ work items

- Fixed author pipeline + Research agent + Writer/Reviewer + proposal queue
- Maintain agent (scan → proposals)
- Interactive 2D bookshelf with heatmap + goal tint
