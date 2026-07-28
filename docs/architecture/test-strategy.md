# Test Strategy

Tests are the executable specification of every layer. The strategy is intentionally **multi-tier**, with clear ownership of what each tier proves.

For the stack and tooling, see [ADR 0004](decisions/0004-typescript-bun-workspaces.md). For the principle behind "schemas first, validation always," see [`../principles.md`](../principles.md) §5.

---

## The Test Pyramid (Adapted)

```
                  ┌──────────────────────────┐
                  │  Manual exploratory      │  rarely, by you
                  ├──────────────────────────┤
                  │  E2E smoke (3-5 flows)   │  ~5 min, before release
                  ├──────────────────────────┤
                  │  Agent + plan evals      │  on prompt/tool changes
                  ├──────────────────────────┤
                  │  Integration (adapters)  │  on package changes
                  ├──────────────────────────┤
                  │  Schema + migration      │  every commit
                  ├──────────────────────────┤
                  │  Unit (pure domain)      │  every save
                  └──────────────────────────┘
```

Each tier has a different cost, a different signal, and a different cadence. Failing a lower tier is cheap to fix; failing a higher tier is expensive but high-confidence.

---

## Tier 1 — Unit Tests (Pure Domain)

**Goal:** every pure function in the domain has tests. Domain = DAG topology, plan routing, gap calculation, validation helpers, ID parsing.

**Where:** co-located, `*.test.ts` next to source.

**Tooling:** `bun test`.

**Cadence:** every save (watch mode), every commit.

**Coverage target:** ~90% on domain modules. Don't chase 100%; chase meaningful coverage.

**Example:**

```typescript
// packages/substrate/src/topo-sort.test.ts
import { test, expect } from "bun:test"
import { topologicalSort } from "./topo-sort"

test("returns nodes in prerequisite order", () => {
  const result = topologicalSort([
    { id: "a", prereqs: [] },
    { id: "b", prereqs: ["a"] },
    { id: "c", prereqs: ["a", "b"] },
  ])
  expect(result).toEqual(["a", "b", "c"])
})

test("throws on cycle", () => {
  expect(() => topologicalSort([
    { id: "a", prereqs: ["b"] },
    { id: "b", prereqs: ["a"] },
  ])).toThrow(/cycle/i)
})
```

Pure functions are trivial to test. Make them most of the code.

---

## Tier 2 — Schema + Migration Tests

**Goal:** every example artifact validates; every migration is correct and idempotent; the JSON Schema emit step is in sync with Zod.

**Where:** `packages/contract/src/*.test.ts` and `packages/contract/src/migrations/*.test.ts`.

**Tooling:** `bun test`.

**Cadence:** every commit.

**Coverage:**

- For each schema: at least one positive example (validates), one negative example per major constraint (fails as expected).
- For each migration: forward correctness, idempotency, no-op on other versions, validation of output against new schema.
- One meta-test: every file in `/contract/examples/` validates against its declared `schema_version`.

**Example:**

```typescript
// packages/contract/src/substrate-node.test.ts
import { test, expect } from "bun:test"
import { SubstrateNodeSchema } from "./substrate-node"

test("valid node passes", () => {
  const node = { /* ... valid ... */ }
  expect(SubstrateNodeSchema.safeParse(node).success).toBe(true)
})

test("missing required field fails", () => {
  const node = { /* ... missing title ... */ }
  const result = SubstrateNodeSchema.safeParse(node)
  expect(result.success).toBe(false)
  if (!result.success) expect(result.error.issues[0].path).toEqual(["title"])
})

test("invalid id format fails", () => {
  const node = { id: "Invalid Id With Spaces", /* ... */ }
  expect(SubstrateNodeSchema.safeParse(node).success).toBe(false)
})
```

Migration tests follow the pattern in [`schema-management.md`](schema-management.md).

---

## Tier 3 — Integration Tests (Adapters)

**Goal:** each adapter (FS substrate, LLM provider, tool implementations) works against realistic inputs without hitting real networks.

**Where:** co-located, `*.integration.test.ts`. Excluded from default `bun test`.

**Tooling:** `bun test:integration` runs them. HTTP cassettes via a recording library (e.g., `msw` for interception + recorded fixtures).

**Cadence:** on package changes, in CI before merge.

**What gets tested:**

- **FS substrate adapter:** create temp dir, write a node, read it back, validate, delete. Tests YAML round-trip + path layout.
- **LLM provider adapters:** with recorded API responses, verify request shape, response parsing, cost computation, error handling.
- **Tools:** with recorded arXiv / OpenAlex responses, verify search, fetch, metadata extraction.

**Cassette pattern:**

```
packages/tools/src/cassettes/
├── arxiv/
│   ├── search-cs-lg-2026-05.json     captured response
│   ├── fetch-2005.11401.json
│   └── ...
├── openalex/
│   └── ...
└── llm/
    ├── anthropic-tool-use-basic.json
    └── ...
```

First run with `--record` flag against the real API saves the cassette. Subsequent runs replay from the cassette. Updates require an explicit re-record.

This pattern keeps integration tests deterministic, fast, and free, while still exercising real protocol behavior.

---

## Tier 4 — Agent + Plan Evals

**Goal:** the agent loop and plan generator produce *good enough* outputs on representative scenarios.

**Where:** `evals/<seam>/golden/<scenario-id>/` per [`maintenance-agent.md`](maintenance-agent.md).

**Tooling:** `bun test:eval` or `learning-fleet eval <suite>`.

**Cadence:** before merging any prompt-version change or tool change. Manual run before any pilot loop closure.

**Structure of a golden scenario:**

```
evals/maintenance/golden/drift-hit-rag-paper/
├── input.yaml                       agent invocation parameters
├── fixtures/                        captured tool responses (arXiv, OpenAlex, etc.)
│   ├── arxiv-search.json
│   ├── paper-fulltext.json
│   └── ...
├── expected.yaml                    expected proposals + observations + termination status
└── notes.md                         what this scenario tests, why it matters
```

**Evaluation criteria** (per scenario):

- `proposals_count` within expected range (e.g., 1–2)
- `proposals[*].target_node_id` matches expected set (order-insensitive)
- `proposals[*].impacted_fields` matches expected dimensions
- `termination_status` matches (complete vs. cost_cap vs. timeout)
- `cost_usd` within budget tolerance (e.g., ≤ 1.5× expected)
- No errors in trace

Outputs are not compared **verbatim** — that would over-fit. We compare **structured properties**. Sample outputs are saved for human review.

**Pilot scenarios (starter set):**

| Scenario | Tests |
|---|---|
| `drift-hit-rag-paper` | A real paper that should clearly trigger one proposal on `rag-and-retrieval` |
| `drift-miss-unrelated` | A paper unrelated to AI engineering — expects zero proposals |
| `multi-node-impact` | A paper touching RAG, evals, and safety — expects three proposals |
| `borderline-not-enough` | A paper marginally relevant — expects zero proposals plus one `observation` |
| `budget-exhaustion` | Force `cost_cap_usd: 0.50` — expects clean `request_termination`, not crash |
| `goal-interp-fuzzy` | Plan generator: "I want to ship a production agent" → expects a specific node set |
| `goal-interp-narrow` | Plan generator: "Teach me chunking" → expects route through `embeddings → chunking-strategies` |
| `plan-render-time-budget` | Plan generator with `time_budget_min: 60` — expects plan total ≤ 60 |

Add scenarios when bugs are caught, or when a new capability ships.

---

## Tier 5 — E2E Smoke

**Goal:** the entire pilot loop works end-to-end on real fixtures.

**Where:** `evals/smoke/` plus a CLI command.

**Tooling:** `learning-fleet smoke` runs the full sequence.

**Cadence:** weekly, before declaring pilot loop closure, before any release.

**Sequence:**

1. Bootstrap a 2-node substrate from fixture primers (no real LLM, replayed).
2. Create a test profile + goal.
3. Generate a plan.
4. Mark plan steps as read.
5. Rate the plan.
6. Verify all artifacts validate, trace files exist, cost log is populated.

Smoke uses recorded LLM responses (cassette pattern) so it's deterministic, fast, and free. A "smoke with live LLM" variant exists for occasional sanity checks (run manually).

---

## Tier 6 — Manual Exploratory

**Goal:** find what tests don't.

**Where:** in your editor, in your terminal, with your eyes.

**Cadence:** every time you use the system on a real goal.

**Practice:**

- Generate a plan you'd actually follow. Did it help?
- Run the maintenance agent. Did the proposal make sense?
- Read a trace file. Could you follow what the agent did?
- Inspect a substrate node. Does it teach the topic well?

Findings turn into either new tests (regressions caught) or new scenarios (capabilities to add). The point: the system is **for** a real human; only a real human can judge it.

---

## Mocking Conventions

- **Domain takes interfaces.** All side-effects (LLM calls, FS, network, time, random) hide behind interfaces. Tests provide mocks.
- **No global mocks.** Pass the mock explicitly as a constructor arg or function param. Easier to read, harder to misconfigure.
- **Time is injected.** A `Clock` interface; production uses system time; tests use a fixed/manual clock.
- **No `jest.mock`-style auto-mocking.** Bun test doesn't support it well, and it makes test-reading harder anyway.
- **Cassette over hand-coded HTTP fixtures.** Record once from the real API; replay forever. Updates are explicit.

---

## Coverage Reports

Per package, via `bun test --coverage`. Targets:

| Package | Target | Reason |
|---|---|---|
| `contract` | 100% on schemas + migrations | Foundation; cheap to test |
| `substrate` | 90% on domain | Pure logic; tests are easy |
| `learner-os` | 85% on domain | Some adapter integration |
| `agent-runtime` | 80% on loop | Hard to test; covered heavily by integration |
| `tools` | 70% per tool | Each tool covered by at least one integration test |
| `bootstrap` | 70% | Mostly orchestration |
| `cli` | 60% | Glue; integration covers it |

Coverage is **a guide, not a goal**. A test that doesn't catch a real bug is noise no matter how green it is.

---

## CI Pipeline (When CI Exists)

Pilot is local-only. When CI ships:

```yaml
on: [pull_request]
jobs:
  check:
    - bun install
    - bun run check               # biome + tsc
    - bun test                    # tiers 1, 2
    - bun test:integration        # tier 3
    - bun test:eval               # tier 4 (with cassettes, no live LLM)
    - bun test:smoke              # tier 5

  live-eval:                      # nightly, costs money
    schedule: nightly
    - bun test:eval --live-llm
```

---

## What This Does NOT Have (Pilot Scope)

- **No mutation testing, no property-based testing.** Defer until value justifies setup.
- **No load / performance tests.** Pilot is one user; perf is fine.
- **No chaos / fault injection.** Single-machine deployment; no network partitions to simulate.
- **No visual regression for the bookshelf.** Bookshelf isn't in pilot.

These are well-understood additions when the time comes.

---

## Cross-References

- [ADR 0004](decisions/0004-typescript-bun-workspaces.md) — Bun test choice
- [`schema-management.md`](schema-management.md) — migration test patterns
- [`maintenance-agent.md`](maintenance-agent.md) — eval scenarios live here
- [`trace-format.md`](trace-format.md) — what tests assert about trace contents
- [`../principles.md`](../principles.md) §5 (schemas first), §6 (observable over clever)
