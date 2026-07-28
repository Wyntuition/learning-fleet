# Engineering Learning Library

Learning software over a **growing knowledge library**. Three pillars:

1. **Library** — primers, labs, and a typed substrate (topic graph)
2. **Learner OS** — goals, progress, and “what’s next”
3. **Visualization** — path maps, heatmaps, and (later) an interactive bookshelf

Agents power **Library Builder** (research + maintain) so the library can grow and stay current. They are not the product brand.

---

## Start here (Learn Path v1)

Ship value today: pick a preset goal → ordered path through AI engineering primers → mark progress → see yourself on a map.

```bash
bun install
bun run learn -- goal list
bun run learn -- goal set ship-production-agent
bun run learn -- next
bun run learn -- mark read
bun run learn -- viz
bun run learn -- status
```

Seed curriculum: [AI Engineering Primer Library](library/agent-systems/README.md)

---

## Product roadmap

| Release | What you get |
|---------|----------------|
| **v1 Learn Path** | Preset goals, CLI progress, thin HTML/SVG map |
| **v1.1 Library Builder** | Research agent → draft → human review → library grows |
| **v1.2 Maintain** | Scan sources → refresh proposals |
| **v1.3 Bookshelf** | Interactive 2D shelf with heatmap + goal tint |

---

## Docs

### Curriculum

- [AI Engineering Primer Library](library/agent-systems/README.md)

### Methodology & design

- [Learning Strategy: Engineering Primer Libraries](LEARNING-STRATEGY.md)
- [Principles](docs/principles.md)
- [Architecture overview](docs/architecture/overview.md)
- [LLM seams](docs/architecture/llm-seams.md) — library structure/format first; Learn Path uses no LLM
- [Bookshelf spec](docs/visualization/bookshelf-spec.md) (thin viz in v1; full hall in v1.3)

### Library Builder (v1.1+)

- [PRD: Library Builder](prd-learning-agent-fleet.md) (formerly “Learning Agent Fleet”)
- [Learning Management System Plan](plan-learning-management-system.md)

### ADRs

- [ADR 0005: Learn Path is v1](docs/architecture/decisions/0005-learn-path-is-v1.md)
- [ADR 0006: Agent stages in Library Builder](docs/architecture/decisions/0006-library-builder-agent-stages.md)

---

## Directory guide

- `library/agent-systems/` — seed primers + labs
- `library/substrate/` — hand-seeded topic nodes
- `library/goals/` — preset learning goals
- `learners/` — local learner state (gitignored profiles OK)
- `packages/` — Bun workspace (contract, learner, viz, cli, library-builder, bookshelf)
- `docs/` — design docs and ADRs

Markdown primers remain human-readable source of truth. Substrate and learner state are derived structure on top.

---

## Sibling map

| Repo | Role |
| --- | --- |
| **learning-fleet** (this repo) | Teach - primers, labs, Learn Path / Library Builder |
| [`mini-agents`](../mini-agents) | Build - harness specs + runtime tooling ([visible-harness contract](../mini-agents/docs/visible-harness/README.md)) |
| [`idp-reference-library`](../idp-reference-library) | Shape - platform architecture exemplar (Continuum) |
