# Architecture Overview

The Learning Fleet has three pillars, organized as two code modules with one shared contract.

---

## Three Pillars

### 1. Knowledge Substrate

A structured graph of *what humans know*, organized for learning.

- Nodes are **topics** (concepts), not resources (books).
- Edges are **prerequisites**, **parent/child** taxonomy links, and **related-to** semantic links.
- Each node carries a **syllabus** — the minimal-competence reading path, plus a "going deeper" path.
- Each node carries **canonical references** (books, papers, primers, labs), **contributors** (people, orgs), and **eras** (time periods of important contributions).
- The substrate is a DAG, not a tree. Topics can have multiple parents.

The substrate is **content infrastructure**: stable, federatable, mostly read-only at runtime, refreshed on a slow cadence by the agent fleet.

### 2. Learner OS

A personal/team layer that overlays a learner on top of the substrate.

- Learner profiles capture goals, preferences, and time budgets.
- Self-assessment, optional artifact scans (repos, docs), and reading/practice history produce a **personal projection** onto the substrate.
- The learner OS computes **gaps** between current state and a goal, and emits **personalized learning plans**.
- Spaced review, stale-knowledge alerts, and "explain it back" checks turn reading into retention.

The learner OS is **personal state**: high-cadence, private, write-heavy, scoped per person or team.

### 3. Visualization Layer

A graphical surface that renders the substrate and the learner overlay together.

- Floor-to-ceiling **bookshelf** per discipline, scrollable left-to-right (beginner → advanced).
- **Heatmap overlay** colors books by learner state (read, retained, stale, in-plan).
- **Goal tinting** colors the minimum reading set for a chosen goal (e.g., "ship a production agent").
- **Gap map** view on the substrate DAG itself for prerequisite navigation.

The visualization layer is **how a human reads the system**. It is not optional for "complete awareness of all disciplines" — without it, the substrate is opaque.

---

## Two Modules

```
learning-fleet/
├── library/
│   ├── substrate/                  ← Module 1: knowledge substrate
│   │   ├── nodes/
│   │   ├── refs/
│   │   ├── contributors/
│   │   └── indexes/
│   └── learners/                   ← Module 2: learner OS state
│       ├── people/
│       └── teams/
└── contract/                       ← Schema both modules import
    ├── schema/
    ├── examples/
    └── VERSION
```

- **Substrate module** writes content conforming to the contract.
- **Learner OS module** reads substrate content and writes learner state.
- Neither module imports the other's code — both depend on `contract/`.
- This split lets us extract either module into its own repo later as a directory move, not a rewrite.

See [ADR 0001](decisions/0001-one-repo-two-modules.md) for the full reasoning.

---

## One Contract

The contract is a **versioned schema** for the artifacts that cross the substrate/learner-OS boundary:

| Artifact | Owner | Consumer |
|---|---|---|
| Substrate node | Substrate | Learner OS, Visualization |
| Substrate edge | Substrate | Learner OS, Visualization |
| Reference (book, paper, primer, lab) | Substrate | Learner OS, Visualization |
| Contributor (person, org) | Substrate | Visualization |
| Syllabus | Substrate | Learner OS |
| Learner profile | Learner OS | Visualization |
| Learner state (per-node evidence) | Learner OS | Visualization |
| Generated plan | Learner OS | Visualization |

The contract is **semver-versioned**. A schema change requires bumping the version and either a migration of existing content or a compatibility shim. See [`../substrate/node-schema.md`](../substrate/node-schema.md) for the concrete starting schema.

---

## Where the Existing Plans Fit

- **Learn Path v1** ([ADR 0005](decisions/0005-learn-path-is-v1.md)) — first shippable product: goals, path, progress, thin viz over seed primers.
- [`../../prd-learning-agent-fleet.md`](../../prd-learning-agent-fleet.md) — **Library Builder** (v1.1+): researches and refreshes library/substrate content. Agent stages per [ADR 0006](decisions/0006-library-builder-agent-stages.md).
- [`../../plan-learning-management-system.md`](../../plan-learning-management-system.md) — fuller learner OS beyond Learn Path.
- [`../../LEARNING-STRATEGY.md`](../../LEARNING-STRATEGY.md) — primer methodology; primers are refs on substrate nodes.
- [`../visualization/bookshelf-spec.md`](../visualization/bookshelf-spec.md) — thin viz in v1; interactive bookshelf in v1.3.

Primary story: **substrate + learner OS + visualization**. Library Builder feeds the library; it is not the product brand.

---

## Key Tensions to Manage

1. **Substrate scope vs. shipping speed.** The substrate is theoretically unbounded. Mitigated by hand-curating depth 0–1 across all disciplines, deepening only what we use. See [ADR 0003](decisions/0003-pilot-scope-ai-engineering.md).
2. **Generated content vs. curation.** Agent-generated nodes need human review or the substrate becomes plausible-sounding noise. Pedagogical judgments (prereqs, minimal-competence path) are human-curated; factual fields (contributors, references) can be agent-generated.
3. **Personal use vs. public-good ambition.** Designed so that going public later is a directory move + governance addition, not a rewrite. See [`../substrate/public-good.md`](../substrate/public-good.md).
4. **Visual ambition vs. tech build cost.** Thin HTML/SVG ships with Learn Path; interactive bookshelf is v1.3. See [`../visualization/bookshelf-spec.md`](../visualization/bookshelf-spec.md).
