# Engineering Learning Library

Learning software over a **growing knowledge library**. Three pillars:

1. **Library** — primers, labs, and a typed substrate (topic graph)
2. **Learner OS** — goals, progress, and “what’s next”
3. **Visualization** — path maps, heatmaps, and (later) an interactive bookshelf

Agents power **Library Builder** (research + maintain) so the library can grow and stay current. They are not the product brand.

---

## Start here (Learn Path v1)

**Prefer a GUI?** `bun run web`, then open http://localhost:8788. It does everything below: goals, session plans, placement tests, reading with per-section progress and "I don't get this" notes, pretests, self-checks, spaced review, search and glossary, library health (including citation checks), human sign-off of docs, authoring and maintenance.

Ship value today: pick a preset goal → ordered path through AI engineering primers → mark progress → see yourself on a map.

```bash
bun install
bun run learn -- goal list
bun run learn -- goal set ship-production-agent
bun run learn -- placement           # optional: test out of topics you already know
bun run learn -- session --minutes 30   # what to do with the time you have
bun run learn -- next
bun run learn -- quiz --pretest      # optional: guess before reading
bun run learn -- read                # list sections; tick them off as you read
bun run learn -- quiz                # after reading: self-check, marks read, schedules reviews
bun run learn -- review              # topics due for spaced review (--start to run them)
bun run learn -- status              # read vs understood, gaps, overconfidence, edited-since-learned
bun run learn -- notes               # your "I don't get this" notes (add/resolve)
bun run learn -- search <words>      # full-text search; `glossary [term]` for definitions
bun run learn -- viz                 # map coloured by mastery
```

**On your phone:** deploy it to Railway and add it to your home screen. See [Deploy to Railway](docs/deploy-railway.md): run `scripts/deploy.sh setup` once, then `scripts/deploy.sh up` (or merge to `main`). All scripts: [scripts/README.md](scripts/README.md).

**How to use the app:** the [user guide](docs/guide/getting-started.md) (also in the app under More > Help).

Why quiz instead of just marking read: see [the learning science behind quiz and review](docs/learner/learning-science.md).

Seed curriculum: [AI Engineering Primer Library](library/agent-systems/README.md) · [How Models Work](library/ai-foundations/README.md) · [Science Library](library/science/README.md)

### Check the library

Every doc under `library/` carries typed front matter and must match its type's structure ([doc schema](docs/substrate/doc-schema.md)).

```bash
bun run learn -- schema primer       # required structure for a doc type
bun run learn -- check               # validate all docs; exit 1 on errors
bun run learn -- check --citations   # also resolve DOIs/arXiv ids/titles against Crossref (cached 30 days)
bun run learn -- verify <path> --scope facts [--status stable]   # record a fact check
```

To sign docs off in the GUI, open **Sign off** in `bun run web`. The queue lists every doc a person hasn't fact-checked yet. Each review shows the doc beside what agents already checked (from `reports/`), the items they left for a person, the Key References to spot-check, and a short checklist. Your progress is saved in the browser until you submit. Signing off records your name and what you checked in the doc's front matter. "Mark stable" unlocks only when every checklist item and flagged item is ticked and the doc has no errors. "Needs changes" saves an open note instead.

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
- [Learning science behind quiz and review](docs/learner/learning-science.md) — retrieval practice, spacing, calibration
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
- `packages/` — Bun workspace (contract, doc-check, learner, viz, cli, library-builder, bookshelf)
- `docs/` — design docs and ADRs

Markdown primers remain human-readable source of truth. Substrate and learner state are derived structure on top.

---

## Sibling map

| Repo | Role |
| --- | --- |
| **learning-fleet** (this repo) | Teach - primers, labs, Learn Path / Library Builder |
| [`mini-agents`](../mini-agents) | Build - harness specs + runtime tooling ([visible-harness contract](../mini-agents/docs/visible-harness/README.md)) |
| [`idp-reference-library`](../idp-reference-library) | Shape - platform architecture exemplar (Continuum) |
