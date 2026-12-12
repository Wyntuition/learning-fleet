# Learning Fleet — Documentation Index

This folder is the design documentation for the Learning Fleet project. The repo contains both the **content artifacts** (`library/`) and the **design artifacts** (`docs/`).

If you are looking for the existing high-level design, those root-level docs remain canonical:
- [`../README.md`](../README.md) — product orientation (Learn Path v1)
- [`../LEARNING-STRATEGY.md`](../LEARNING-STRATEGY.md) — methodology for primer libraries
- [`../prd-learning-agent-fleet.md`](../prd-learning-agent-fleet.md) — Library Builder PRD (v1.1+)
- [`../prd-learning-agent-fleet-lab.md`](../prd-learning-agent-fleet-lab.md) — Library Builder lab walkthrough
- [`../plan-learning-management-system.md`](../plan-learning-management-system.md) — learner OS plan
- [`../learning-strategy-lab.md`](../learning-strategy-lab.md) — primer library lab walkthrough

This `docs/` tree extends those with the **substrate**, **visualization**, and **contract** design.

---

## Map

```
docs/
├── principles.md                         Cross-cutting project values
├── add-content.md                        Playbook: add a discipline, topic or content, with checks
├── architecture/
│   ├── overview.md                       Three pillars, two modules, one contract
│   ├── llm-seams.md                      Every LLM seam in the system, with verdicts
│   ├── seam-configuration.md             Per-seam config (enabled/model/schedule/cost cap)
│   ├── maintenance-agent.md              Tool-using agent for substrate drift detection + refresh
│   ├── repo-layout.md                    TypeScript workspace layout + package responsibilities
│   ├── schema-management.md              Zod-first schemas, semver, one-shot migrations
│   ├── prompt-management.md              Versioned prompt files + simple loader
│   ├── llm-providers.md                  Anthropic + OpenAI + Gemini abstraction
│   ├── test-strategy.md                  Multi-tier test pyramid
│   ├── trace-format.md                   JSONL event schemas for agent traces
│   └── decisions/                        Architecture Decision Records (ADRs)
│       ├── 0001-one-repo-two-modules.md
│       ├── 0002-hybrid-taxonomy-seed.md
│       ├── 0003-pilot-scope-ai-engineering.md
│       ├── 0004-typescript-bun-workspaces.md
│       ├── 0005-learn-path-is-v1.md
│       └── 0006-library-builder-agent-stages.md
├── substrate/                            The knowledge graph + syllabi
│   ├── node-concept.md                   What a node is and how to read one
│   ├── node-schema.md                    Full YAML schema with examples
│   ├── doc-schema.md                     Front matter + per-type structure for library markdown
│   ├── id-conventions.md                 ID format, aliases, renames, deprecation
│   ├── taxonomy.md                       Depth strategy, ISCED + OpenAlex layering
│   ├── external-standards.md             ISCED, OpenAlex, LCSH, MeSH, GND, VIAF
│   ├── bootstrap.md                      Cold-start: existing primers → substrate nodes
│   ├── federation-and-agents.md          Federation use cases for humans and agents
│   └── public-good.md                    What it would take to open the substrate
├── learner/                              The learning side
│   ├── learning-science.md               Evidence behind quiz, review scheduling, and mastery
│   ├── bites-and-cards.md                Reading in bites, flash cards, writing a cards file
│   ├── content-principles.md             How a primer teaches: principles, evidence, how each is checked
│   └── topic-completeness.md             Shape check, reference outlines, areas and levels
├── visualization/                        The graphical layer
│   └── bookshelf-spec.md                 Floor-to-ceiling library hall + heatmap
├── pilot/                                Executable plan
│   └── build-plan.md                     Phased build with gates per phase
└── features/
    └── leanring-strategy/                (placeholder, predates this restructure)
```

---

## Reading Order

- **Want the big picture?** Start with [`architecture/overview.md`](architecture/overview.md).
- **Building the substrate?** Read [`substrate/node-concept.md`](substrate/node-concept.md) → [`substrate/node-schema.md`](substrate/node-schema.md) → [`substrate/taxonomy.md`](substrate/taxonomy.md).
- **Designing the bookshelf UI?** Read [`visualization/bookshelf-spec.md`](visualization/bookshelf-spec.md).
- **Curious about federation and agent integration?** Read [`substrate/federation-and-agents.md`](substrate/federation-and-agents.md).
- **Reviewing the bets we made and why?** Read the ADRs in [`architecture/decisions/`](architecture/decisions/).

---

## Status

This documentation is **active design**. Decisions are captured as ADRs as they are made. Open questions live in chat sessions and are converted to ADRs once resolved.
