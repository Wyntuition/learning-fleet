# Repo Layout

This document specifies the source layout for the pilot. The intent is to set up the codebase to **enforce architectural boundaries with the build system** instead of relying on convention, while staying within one repo.

For the reasoning behind the choices, see [ADR 0004](decisions/0004-typescript-bun-workspaces.md).

**Current Learn Path v1 layout (shipped):**

```
learning-fleet/
├── packages/
│   ├── contract/          Zod schemas
│   ├── substrate/         FS load + path builder
│   ├── learner/           Local progress state
│   ├── viz/               Thin HTML/SVG map
│   ├── cli/               bun run learn -- …
│   ├── agent-runtime/     Thin tool loop (Research/Maintain)
│   ├── library-builder/   author + maintain pipelines
│   └── bookshelf/         Interactive 2D shelf server
├── library/
│   ├── agent-systems/     Seed primers
│   ├── substrate/nodes/   Hand-seeded nodes
│   └── goals/             Preset goals
├── learners/              Local learner state + map.html
└── proposals/             Library Builder review queue
```

The fuller layout below remains the longer-term target.

```
learning-fleet/
├── README.md                      (existing root)
├── LEARNING-STRATEGY.md           (existing root)
├── prd-learning-agent-fleet.md    (existing root)
├── prd-learning-agent-fleet-lab.md
├── plan-learning-management-system.md
├── learning-strategy-lab.md
│
├── docs/                          (design documentation; this folder)
│
├── library/                       (CONTENT — language-agnostic)
│   ├── substrate/                 (bootstrapped substrate nodes, refs, contributors)
│   │   ├── nodes/
│   │   ├── refs/
│   │   ├── contributors/
│   │   └── indexes/               (build-time generated; gitignored)
│   ├── learners/                  (your profile + state)
│   │   └── people/
│   │       └── wyn/
│   └── agent-systems/             (existing primers — source for bootstrap)
│
├── contract/                      (SCHEMAS — language-agnostic, the boundary)
│   ├── schema/                    (JSON Schemas, generated from Zod in packages/contract)
│   ├── examples/                  (canonical example artifacts)
│   └── VERSION
│
├── config/
│   ├── seams.yaml                 (committed default seam config)
│   ├── seams.local.yaml           (gitignored)
│   └── jobs/                      (named job presets)
│
├── prompts/                       (versioned prompt files)
│   ├── maintenance-agent/
│   │   ├── v1.md
│   │   └── v1.eval.md             (golden expected behaviors for v1)
│   ├── plan-goal-interpreter/
│   │   └── v1.md
│   └── plan-render/
│       └── v1.md
│
├── packages/                      (TYPESCRIPT CODE — workspace packages)
│   ├── contract/                  (Zod schemas; emits JSON Schema to /contract/schema/)
│   ├── substrate/                 (read/write/validate substrate artifacts)
│   ├── learner-os/                (profile, state, plan generator pipeline)
│   ├── agent-runtime/             (tool-use loop, trace, cost, llm provider)
│   ├── tools/                     (concrete agent tools — arxiv, openalex, substrate)
│   ├── bootstrap/                 (existing-primer → substrate-node ingestion)
│   └── cli/                       (the `learning-fleet` command surface)
│
├── proposals/                     (agent-written drafts awaiting human review)
│   └── quarantine/                (schema-invalid or repeatedly-failed proposals)
│
├── traces/                        (append-only JSONL agent run traces)
│   └── maintenance/
│
├── evals/                         (golden scenarios for agent + plan)
│   ├── maintenance/golden/
│   └── plan/golden/
│
├── package.json                   (workspace root)
├── bun.lock
├── tsconfig.base.json
├── biome.json                     (lint + format, fast)
└── .gitignore
```

---

## Package Responsibilities

Each `packages/<name>/` is a workspace package with its own `package.json` and `tsconfig.json`. Boundaries are enforced by **declared dependencies**, not by convention.

| Package | Responsibility | May depend on | Must NOT depend on |
|---|---|---|---|
| `contract` | Zod schemas for all cross-module artifacts; emits JSON Schema | external libs only (zod, zod-to-json-schema) | any internal package |
| `substrate` | FS-backed substrate read/write, validation, DAG indexing, topo sort | `contract` | `learner-os`, `agent-runtime`, `tools`, `bootstrap`, `cli` |
| `learner-os` | Profile, state, plan generator pipeline (goal-interp + route + render), feedback | `contract`, `substrate`, `agent-runtime` (for LLM calls in planner) | `tools`, `bootstrap`, `cli` |
| `agent-runtime` | Tool-use agent loop, trace logger, cost accounting, LLM provider abstraction | `contract` (for schema validation of tool I/O) | `substrate`, `learner-os`, `tools`, `bootstrap`, `cli` |
| `tools` | Concrete tools that bridge agent runtime to domain — arxiv, openalex, substrate-read, propose-diff | `contract`, `substrate`, `agent-runtime` | `learner-os`, `bootstrap`, `cli` |
| `bootstrap` | Existing-primer → substrate-node ingestion; uses substrate authoring seams | `contract`, `substrate`, `agent-runtime`, `tools` | `learner-os`, `cli` |
| `cli` | The `learning-fleet` command surface | everything | — |

Dependency graph (arrows point to dependencies):

```
                                    contract
                                       ▲
                          ┌────────────┼─────────────┐
                          │            │             │
                       substrate  agent-runtime    (others)
                          ▲            ▲
                          │            │
                          │   ┌────────┘
                          │   │
                        learner-os    tools  ──► substrate, agent-runtime
                                       ▲
                                       │
                                   bootstrap ──► substrate, agent-runtime
                                       ▲
                                       │
                                      cli ─────► everything below
```

Critical rule: **substrate and learner-os do NOT depend on each other** (per ADR 0001). They communicate only through `contract` (schemas) and through `cli`/`bootstrap` orchestration.

---

## Why Workspaces Over Flat `src/`

A flat `src/` folder with subdirectories works for small projects, but boundary violations become inevitable as the code grows. With workspaces:

- **The dependency boundary is declared in `package.json`.** Importing `@learning-fleet/learner-os` from `@learning-fleet/substrate` is a build error if not declared — not a code-review nit.
- **Per-package tsconfig** lets `agent-runtime` enforce stricter settings (no `any`, exhaustive switches) than `cli` (which has more glue).
- **Per-package tests** scope independently. `bun test --filter agent-runtime` runs just that package.
- **Future extraction is `bun publish`.** When the substrate becomes a public-good repo (per `substrate/public-good.md`), the package is already an independent unit.
- **TypeScript project references** make builds incremental and predictable.

Trade-off: ~10 min of upfront workspace setup. Worth it for the structural discipline.

---

## Architectural Patterns Applied

### Hexagonal (Ports + Adapters)

The substrate has an abstract **repository port** with a filesystem adapter for pilot. Later adapters (SQLite, HTTP) plug in without changing consumers.

```typescript
// packages/substrate/src/repository.ts
export interface SubstrateRepository {
  getNode(id: string): Promise<SubstrateNode | null>
  listNodes(query: NodeQuery): Promise<SubstrateNode[]>
  saveNode(node: SubstrateNode): Promise<void>
  // ...
}

// packages/substrate/src/adapters/fs.ts
export class FsSubstrateRepository implements SubstrateRepository { ... }

// packages/substrate/src/adapters/sqlite.ts          (future)
// packages/substrate/src/adapters/http.ts             (future)
```

Same pattern for the LLM provider, the trace writer, and the tool registry.

### Pure Core, Impure Shell

Domain logic (DAG topology, plan routing, gap calculation) is **pure functions** with no I/O. I/O happens at the edges — repositories, LLM providers, trace writers, CLI commands.

Practical effect: domain code is trivially unit-testable; integration tests mock only the edges.

```typescript
// pure
export function topologicalRoute(
  startNodes: NodeId[],
  goalNodes: NodeId[],
  prereqs: PrereqGraph
): NodeId[]

// impure (at the edge)
export async function generatePlan(
  goal: string,
  profile: Profile,
  state: LearnerState,
  substrate: SubstrateRepository,
  llm: LLMProvider,
  trace: TraceWriter,
): Promise<Plan>
```

### Schemas First, Types Derived

Zod schemas are the source of truth. TypeScript types and JSON Schemas both derive from them.

```typescript
// packages/contract/src/substrate-node.ts
import { z } from "zod"
export const SubstrateNodeSchema = z.object({ ... })
export type SubstrateNode = z.infer<typeof SubstrateNodeSchema>
```

A build step in `packages/contract/` runs `zod-to-json-schema` and writes outputs to `/contract/schema/*.json`. The JSON Schema files are the language-agnostic contract; the Zod schemas are the TS-language contract.

This means: change the Zod schema, run `bun run build` in `packages/contract/`, and the JSON Schema (which any future Python/Rust consumer would use) regenerates automatically.

### Tools As First-Class

Tools in `packages/tools/` have a stable shape:

```typescript
export interface Tool<I, O> {
  name: string
  description: string
  inputSchema: z.ZodType<I>
  outputSchema: z.ZodType<O>
  execute: (input: I, ctx: ToolContext) => Promise<O>
}
```

A tool registry composes tools for an agent run. Adding a tool is one file in `packages/tools/src/`. Mocking a tool for tests is providing a different `execute` function.

### CLI Is The Only Side-Effect Entry Point

Every imperative action (read FS, call API, write file, mutate state) lives **either** in a repository adapter **or** in a CLI command handler. The CLI handler wires up real adapters; tests wire up mocks. The domain code (`learner-os`, `substrate` pure parts) never knows the difference.

---

## File Naming Conventions

- `kebab-case.ts` for filenames
- `PascalCase` for types and classes
- `camelCase` for functions and variables
- `SCREAMING_SNAKE` for constants
- `*.test.ts` for unit tests (alongside source)
- `*.integration.test.ts` for integration tests (alongside source, run separately)
- One exported "main thing" per file; co-locate helpers, extract when reused

---

## Build, Test, Lint

- **Runtime**: Bun (already in the user's stack via agent-lab). Falls back to Node compat for libraries that need it.
- **Build**: `bun build` per package; TypeScript project references for incremental builds.
- **Test**: `bun test`. Co-located `*.test.ts` files. Eval scenarios live in `evals/` and are run by the `learning-fleet eval` CLI command.
- **Lint + format**: Biome (single tool, fast). `bun run check` runs both.
- **Type-check**: `tsc --noEmit` per package; CI runs in all packages.

---

## Bootstrap Sequence For The Codebase

The order to actually create this:

1. **Workspace root** — `package.json` with workspaces, `tsconfig.base.json`, `biome.json`, `bun.lock`.
2. **`packages/contract/`** — Zod schemas for `SubstrateNode`, `Reference`, `Contributor`, `LearnerProfile`, `LearnerState`, `Plan`, `Proposal`. Build step to emit `/contract/schema/*.json`.
3. **`packages/substrate/`** — `SubstrateRepository` interface + FS adapter; node read/write/validate; DAG topo sort.
4. **`packages/agent-runtime/`** — Tool interface, agent loop, trace JSONL writer, cost accounting, thin LLM provider abstraction.
5. **`packages/tools/`** — arXiv search, OpenAlex search, paper fetch, substrate read tools, propose-diff tool.
6. **`packages/learner-os/`** — Profile/state YAML readers, plan generator pipeline (goal-interp uses agent-runtime LLM, route is pure, render uses agent-runtime LLM).
7. **`packages/bootstrap/`** — Inventory, generate, review commands logic.
8. **`packages/cli/`** — The `learning-fleet` command wiring everything together.

Build order matters because of dependency direction. Tests at each step keep you honest.

---

## What's NOT In The Pilot Layout

- No web app, no UI package — bookshelf renderer deferred to v2.
- No database — FS-backed for pilot. SQLite adapter is a later option.
- No service / daemon — everything is CLI-invoked.
- No Docker — runs natively via Bun.
- No CI yet — local-only for pilot. Add GitHub Actions when collaboration begins.
- No multi-language polyglot — TypeScript only. Python or Rust components can be added as siblings later; the contract stays the boundary.
