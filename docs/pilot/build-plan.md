# Pilot Build Plan

Concrete sequenced plan for building the pilot end-to-end. Phases are work-units; pacing depends on your bandwidth. Estimates assume a ~3-hour focused session.

For pilot scope and success criteria, see [ADR 0003](../architecture/decisions/0003-pilot-scope-ai-engineering.md). For the principles guiding execution, see [`../principles.md`](../principles.md).

---

## Pacing Assumptions

- "Session" = ~3 hours of focused work
- Total estimate: **15–22 sessions** (45–66 hours)
- At one session per weekday + one weekend session: **3 weeks**
- At evenings-only (~1 session per weekday): **4–5 weeks**
- At weekends-only (~2 sessions per weekend): **8–11 weeks**

You can compress by deferring optional polish (more eval scenarios, prettier CLI output) or expand if a phase surfaces surprises.

---

## Phase Map

```
Phase 0 — Foundation                  1–2 sessions
   │
   ▼
Phase 1 — Substrate                   2–3 sessions
   │
   ▼
Phase 2 — Agent Runtime + Tools       3–4 sessions
   │
   ▼
Phase 3 — Bootstrap                   2–3 sessions
   │
   ▼
Phase 4 — Maintenance Agent           3–4 sessions
   │
   ▼
Phase 5 — Plan Generator              2–3 sessions
   │
   ▼
Phase 6 — Learner OS + CLI Polish     1–2 sessions
   │
   ▼
Phase 7 — Close The Loop              1 session
```

Phases sequence by dependency. Don't jump ahead.

---

## Phase 0 — Foundation

**Goal:** workspace, tooling, contract package, JSON Schema emit working end-to-end on one schema.

**Sessions:** 1–2

**Work items:**

1. Create workspace root: `package.json` with Bun workspaces, `tsconfig.base.json`, `biome.json`, `.gitignore`, `.env.example`
2. Set up `packages/contract/`:
   - `package.json`, `tsconfig.json`
   - First Zod schema: `SubstrateNodeSchema` (start with required fields only; defer optional)
   - JSON Schema emit script using `zod-to-json-schema`
   - Build outputs to `/contract/schema/substrate-node.schema.json`
3. Write `/contract/examples/substrate-node.example.yaml` (a valid example)
4. Write `packages/contract/src/substrate-node.test.ts` (positive + negative tests)
5. Set up `bun test`, `bun run check`, `bun run build` scripts at workspace root
6. Commit

**Gate to proceed:**

- ✅ `bun install && bun run build && bun test && bun run check` all pass
- ✅ `/contract/schema/substrate-node.schema.json` exists and is current
- ✅ Example artifact validates against the schema

**Risks:**

- Bun workspace setup quirks → 30–60 min of yak-shaving (acceptable)
- Zod-to-json-schema producing schemas that LLM structured-output APIs reject → caught later in Phase 2, swap library if needed

---

## Phase 1 — Substrate Package

**Goal:** read/write substrate nodes against the FS; validation; DAG indexing.

**Sessions:** 2–3

**Work items:**

1. `packages/substrate/` scaffolding
2. `SubstrateRepository` interface
3. `FsSubstrateRepository` implementation
   - Path layout per `node-schema.md` (file per node, mirrored by `id` segments)
   - YAML round-trip (using `yaml` package)
   - Validation via Zod on read and write
4. DAG indexer module:
   - Build edge index from `parents`, `children`, `prerequisites`, `related`
   - Cycle detection
   - Topological sort utility (pure function)
5. Hand-author one substrate node manually as `library/substrate/nodes/ai-engineering.yaml` (depth 0/1; just to exercise the round-trip)
6. Unit tests on pure parts; integration tests for FS adapter
7. Commit

**Gate to proceed:**

- ✅ Can write `learning-fleet-test write-node ...` and read it back with full validation
- ✅ DAG cycle detection catches `A → B → A`
- ✅ Topological sort returns prereqs before consumers
- ✅ One hand-authored AI-engineering depth-0/1 node lives in `library/substrate/`

**Risks:**

- YAML round-trip quirks (anchors, multi-line strings) → constrain to a clean subset; document in `node-schema.md`

---

## Phase 2 — Agent Runtime + Tool Scaffolding

**Goal:** the agent loop runs end-to-end against stubbed tools; trace + cost + LLM provider abstraction all working.

**Sessions:** 3–4

**Work items:**

1. `packages/agent-runtime/` scaffolding
2. LLM provider abstraction per [`../architecture/llm-providers.md`](../architecture/llm-providers.md):
   - `LLMProvider` interface
   - Anthropic adapter (start here; tool-use is well-documented)
   - OpenAI adapter
   - Gemini adapter
   - Model registry + cost table
3. Trace JSONL writer per [`../architecture/trace-format.md`](../architecture/trace-format.md):
   - Event schemas in Zod
   - Append-only writer
   - Run-ID generation (ULID)
   - Cost checkpoint logic
4. Tool interface and registry:
   - `Tool<I, O>` type
   - Stubbed tool implementations (echo, fake-search, fake-fetch) for early loop exercises
5. Agent loop core:
   - Single-step loop first
   - Then multi-step with tool-use protocol
   - Cost-cap enforcement
   - Hard timeout
   - Termination protocol
6. Prompt loader per [`../architecture/prompt-management.md`](../architecture/prompt-management.md)
7. Eval harness:
   - `learning-fleet eval` CLI command
   - Run scenarios from `evals/<seam>/golden/`
   - Compare outputs to expected
8. Write one trivial eval scenario for the agent loop (stubbed tools, predictable outputs)
9. Integration tests with cassette LLM responses
10. Commit

**Gate to proceed:**

- ✅ Agent loop completes a 3-step run on stubbed tools, end-to-end
- ✅ Trace file looks right: `run_start`, `llm_step`s, `tool_call`/`tool_result` pairs, `run_end`
- ✅ Cost-cap enforcement works: artificially low cap → clean termination
- ✅ Hard-timeout works: artificially low timeout → clean kill
- ✅ Eval harness passes the trivial scenario
- ✅ All three LLM providers return well-formed responses on a "hello world" tool-use test

**Risks:**

- LLM tool-use protocol quirks across providers → expect to spend ~1 session normalizing
- Trace writer producing non-tail-able output → flush after every event, line-buffered

---

## Phase 3 — Bootstrap

**Goal:** existing AI-engineering primers become valid substrate nodes via the authoring seams.

**Sessions:** 2–3

**Work items:**

1. `packages/bootstrap/` scaffolding
2. `learning-fleet bootstrap inventory --discipline ai-engineering`:
   - Walks `library/agent-systems/`
   - Proposes substrate IDs per primer
   - Writes `config/bootstrap/ai-engineering.yaml` mapping
3. `learning-fleet bootstrap generate --discipline ai-engineering`:
   - For each mapped primer, runs the authoring seams: factual fields, canonical refs, surface text, prereqs, outcomes, syllabus, shelf curation
   - Writes draft substrate nodes with `status: draft`, `generated_by: hybrid`
   - Per-run cost-cap
4. `learning-fleet bootstrap review --discipline ai-engineering`:
   - Interactive CLI: show each draft node, edit fields, promote to `stable` or flag
5. Run end-to-end on **5 selected primers** (pick the highest-leverage ones — RAG, embeddings, evals, agentic harness, safety)
6. Selective depth-4: pick 2 primers and generate 3–5 child nodes for each via the same authoring loop
7. Commit

**Gate to proceed:**

- ✅ 5 depth-3 substrate nodes exist with `status: stable`, all validated against the contract
- ✅ ~10 depth-4 nodes exist (selective, on 2 parents)
- ✅ Every node has populated prereqs, outcomes, syllabus, canonical refs, contributors, eras
- ✅ DAG indexer reports no cycles, all references resolve

**Risks:**

- LLM-generated content quality is the bottleneck → expect ~2× edit cycles per node
- Per-primer authoring cost > expected → tighten the prompt or model

---

## Phase 4 — Maintenance Agent (Real)

**Goal:** the tool-using maintenance agent runs against the bootstrapped substrate with real arXiv + OpenAlex; produces real proposals.

**Sessions:** 3–4

**Work items:**

1. Real tool implementations in `packages/tools/`:
   - `search_arxiv` against arXiv API
   - `search_openalex_new_works` against OpenAlex API
   - `fetch_paper_metadata`, `fetch_paper_fulltext`
   - `get_substrate_node`, `list_substrate_nodes`, `get_node_neighbors`, `search_substrate`
   - `compare_paper_to_node`, `assess_drift`
   - `propose_node_diff`, `propose_new_node`, `flag_for_human`
   - `record_observation`, `request_termination`
2. Each tool has cassette-based integration tests
3. Maintenance agent prompt: `prompts/maintenance-agent/v1.md` + frontmatter
4. CLI: `learning-fleet maintenance scan --discipline ai-engineering --since <date>`
5. Proposal review CLI: `learning-fleet maintenance proposals list`, `... show <id>`, `... apply <id>`, `... reject <id>`
6. **Five golden eval scenarios:**
   - `drift-hit-rag-paper`
   - `drift-miss-unrelated`
   - `multi-node-impact`
   - `borderline-not-enough`
   - `budget-exhaustion`
7. First real run on the AI-engineering substrate (modest `since` window, low cost cap)
8. Review the trace, refine the prompt, re-run
9. Iterate until golden evals pass
10. Commit

**Gate to proceed:**

- ✅ Agent completes a real run without errors, producing 1–3 proposals
- ✅ At least one proposal is meaningful (you'd consider applying it)
- ✅ All five golden eval scenarios pass
- ✅ Trace files are clear enough to debug what the agent did
- ✅ Total real run cost ≤ $5 (or whatever cap you set)

**Risks (biggest in pilot):**

- Agent loops uselessly or misuses tools → tight tool-use prompt + observation rules; iterate
- arXiv/OpenAlex rate limits → respect headers, exponential backoff in tool wrappers
- Cost overruns from tool-result token bloat → trim outputs, return summaries, cap context per step

---

## Phase 5 — Plan Generator

**Goal:** given profile + goal + substrate, emit a valid plan.yaml routed through prerequisites.

**Sessions:** 2–3

**Work items:**

1. `Plan` schema in `packages/contract/`
2. `packages/learner-os/src/planner/`:
   - `goal-interpreter.ts` — LLM call with substrate as context, returns target node IDs (structured output)
   - `route.ts` — pure deterministic topological sort from learner state to target nodes
   - `renderer.ts` — LLM call to render route as YAML plan with time estimates and "why this next" (structured output)
   - `index.ts` — orchestrates the three
3. CLI: `learning-fleet plan generate --goal "..." --time-budget-min N`
4. Plan eval scenarios:
   - `goal-interp-fuzzy` — vague goal
   - `goal-interp-narrow` — specific topic
   - `plan-render-time-budget` — respects time budget
5. Commit

**Gate to proceed:**

- ✅ Given a written goal, generator emits a valid `plan.yaml`
- ✅ Plan respects time budget (within 10%)
- ✅ Plan routes through prereqs (no skipping)
- ✅ Plan eval scenarios pass

**Risks:**

- Goal interpretation hallucinating node IDs that don't exist → constrain via structured output with enum of substrate node IDs
- Render producing unreadable prose → iterate the prompt

---

## Phase 6 — Learner OS + CLI Polish

**Goal:** profile, state, mark commands, feedback capture.

**Sessions:** 1–2

**Work items:**

1. `LearnerProfile` + `LearnerState` schemas in `packages/contract/`
2. Hand-author your `library/learners/people/wyn/profile.yaml`
3. State file initialization (empty state for first run)
4. CLI:
   - `learning-fleet mark <ref-id> read|done|skipped`
   - `learning-fleet next` — shows current plan step + context
   - `learning-fleet status` — shows learner state summary
   - `learning-fleet feedback --plan-id <id> --rating 1-5 --notes "..."`
5. Polish CLI output: colors, tables, clear errors
6. Commit

**Gate to proceed:**

- ✅ `mark` updates `state.yaml` correctly with `last_touched` timestamp
- ✅ `next` shows the right next step given current state
- ✅ Feedback appends to `feedback.jsonl`

---

## Phase 7 — Close The Loop

**Goal:** the entire pilot runs end-to-end on yourself. The actual point.

**Sessions:** 1 (plus actual reading time)

**Work items:**

1. Generate a real plan for a real goal you have
2. Follow the plan (real reading, real time)
3. Mark progress as you go
4. Run the maintenance agent against the substrate during the plan
5. Review and apply any proposals that look right
6. After completing the plan, rate it + write notes
7. Verify:
   - Token costs are logged across all runs
   - Trace files are useful (you can reconstruct what happened)
   - Substrate state changed correctly
   - Feedback was captured
8. **Honest assessment session:**
   - Was the plan worth following? (≥4/5 = success)
   - Did the maintenance agent's proposals make sense?
   - What broke?
   - What was missing?
   - What would you cut next time?
9. Write a one-page pilot retro: `docs/pilot/retrospective.md`

**Gate to call pilot success:**

- ✅ End-to-end loop completed on a real goal
- ✅ ≥4/5 rating on plan quality
- ✅ Token costs reasonable per pilot capacity-bet
- ✅ At least one maintenance proposal was accepted and applied
- ✅ Substrate maintenance loop is on-trigger functional

---

## Cross-Cutting Practices Throughout

**Every commit:**
- Tests pass (`bun test`)
- Lint + format clean (`bun run check`)
- Types check (`tsc --noEmit`)

**Every prompt change:**
- Bump version in `prompts/<seam>/`
- Run golden evals
- Update `current.txt` only if evals pass

**Every schema change:**
- Bump `contract/VERSION`
- Write migration if breaking
- Migration tests pass
- Examples updated

**Every agent run during dev:**
- Read the trace afterward
- Save interesting runs as eval scenarios

**Every session:**
- Update progress in the pilot retro draft
- Note any tactical decisions that should become ADRs

---

## When To Skip Ahead Or Cut Scope

Pilot can ship early if any of these are validated:

- **Loop closure proven on 3 nodes instead of 5+10.** If 3 nodes produce a meaningful plan and substrate-quality assessment, that's enough signal to move to v2.
- **Maintenance agent producing one good proposal.** Quality > quantity in pilot.
- **Plan generator producing usable output on the first try.** Don't over-iterate.

Pilot should NOT compromise on:

- **Trace observability** (Principle 1 — agentic engineering as learning vehicle)
- **Schema validation** (Principle 5)
- **The end-to-end loop closing on yourself** (the whole point of ADR 0003)
- **Cost instrumentation** (the unit-economics output of the pilot)

If a phase is taking 2× expected time, cut scope within the phase before extending the pilot. Defer to v2.

---

## Post-Pilot Immediate Follow-Ups

In priority order:

1. **v2 wide:** hand-curated depth 0–1 across all ISCED-F disciplines (one weekend)
2. **Bookshelf renderer prototype:** static SVG of the AI-engineering shelf, then interactive
3. **Tutor agent (#21):** RAG-over-substrate, first real conversational surface
4. **Eval CI gating:** prompt version promotion blocked on eval regression
5. **Multi-source synthesis (#14):** maintenance agent v2 reads multiple papers per node
6. **Personalized artifact generation (#20):** on-demand custom primers per learner

---

## Cross-References

- [ADR 0003](../architecture/decisions/0003-pilot-scope-ai-engineering.md) — pilot scope and success criteria
- [`../architecture/repo-layout.md`](../architecture/repo-layout.md) — where the code lives
- [`../architecture/maintenance-agent.md`](../architecture/maintenance-agent.md) — phase 4 detailed spec
- [`../substrate/bootstrap.md`](../substrate/bootstrap.md) — phase 3 detailed spec
- [`../architecture/test-strategy.md`](../architecture/test-strategy.md) — what each phase's tests look like
- [`../principles.md`](../principles.md) — values that override any phase pressure
