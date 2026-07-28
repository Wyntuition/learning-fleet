# ADR 0001: One Repo, Two Modules, One Contract

- **Status**: Accepted
- **Date**: 2026-05-11
- **Deciders**: wyn

---

## Context

The Learning Fleet has two conceptually distinct concerns:

1. **The Knowledge Substrate** — a structured graph of human knowledge with topics, prereqs, syllabi, contributors, and canonical references.
2. **The Learner OS** — personal/team state, assessments, gap analysis, plan generation.

Plus a third surface, the **Visualization Layer**, that renders both together.

These have very different rates of change, ownership models, privacy concerns, and consumers. Initial framing considered them as either:
- (a) one combined product
- (b) two completely independent products
- (c) one product, two modules, with a shared contract

---

## Decision

**Adopt (c): one repository, two modules, one contract.**

```
learning-fleet/
├── library/
│   ├── substrate/          ← Module 1: knowledge substrate
│   └── learners/           ← Module 2: learner OS state
└── contract/               ← Schema both modules import
```

- The substrate module writes content conforming to schemas in `contract/`.
- The learner OS module reads substrate content and writes its own state, also conforming to schemas in `contract/`.
- Neither module imports the other's code. Both depend only on `contract/`.
- The visualization layer reads both via the contract, but is its own concern (likely a separate sub-tree).

---

## Rationale

### Why not (a) — one combined product

- **Coupling.** Substrate updates would force learner OS releases and vice versa, even when no contract changes.
- **Privacy mixing.** Substrate is public-readable in spirit; learner state is per-person private. Mixing makes it harder to draw safe boundaries.
- **Cadence mismatch.** Substrate refreshes monthly; learner state changes daily.

### Why not (b) — two independent products

- **No shared contract → semantic drift.** The learner OS would invent its own internal representation of "topic" that gradually diverges from the substrate's. Schema unification later becomes a forced migration.
- **Friction.** Two repos, two CI pipelines, two release flows for what is effectively one user-facing system in v1.
- **Discoverability.** A single repo is easier for a single author to navigate.

### Why (c) is right

- **Decoupling without overhead.** Modules can release independently within the repo because the contract is the only shared surface.
- **Future-splittable.** If the substrate becomes a public good (see [`../substrate/public-good.md`](../substrate/public-good.md)), extracting it is `git mv` of `library/substrate/` + `contract/` into a new repo, plus updating the learner OS to depend on the new repo via the same contract.
- **Cheap to enforce.** Convention + lint rule: "no import path from `library/learners/` to `library/substrate/` or vice versa."
- **Aligns with existing PRDs.** The fleet PRD generates substrate content; the learner OS PRD consumes it. The contract makes the boundary explicit.

---

## Consequences

### Positive

- Clear ownership: substrate vs. learner OS vs. visualization
- Independent iteration within constraints of contract version
- Path to opening the substrate as a public good without rewriting the learner OS
- Schema-driven validation possible from day one

### Negative

- Slightly more upfront design effort (schema before code)
- Versioning discipline required (any contract change is a coordinated event)
- Repo size grows with both content and code; will eventually need partial-clone or sparse-checkout for size

### Mitigations

- The schema is small and stable; the up-front cost is days, not weeks
- Use semver on `contract/VERSION` and a CHANGELOG; treat schema changes like API changes
- Defer split-repo concerns until repo size or contributor model demands it

---

## Alternatives Considered

- **Monolithic with no module boundary.** Rejected for cadence/privacy reasons above.
- **Two repos from day one.** Rejected for friction and lack of payoff at current scale.
- **Microservices.** Rejected as overengineering for a single-author / small-team project.
- **Substrate as a published package consumed by learner OS.** Considered for the future; (c) does not preclude moving here.

---

## Related

- [`../overview.md`](../overview.md) — full architecture overview
- [`../../substrate/node-schema.md`](../../substrate/node-schema.md) — the contract starting point
- [`../../substrate/public-good.md`](../../substrate/public-good.md) — the future-split scenario
