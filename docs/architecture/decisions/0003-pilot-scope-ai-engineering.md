# ADR 0003: Pilot Scope = AI Engineering at Max Depth

- **Status**: Accepted
- **Date**: 2026-05-11
- **Deciders**: wyn

---

## Context

The substrate is potentially unbounded in scope ("all major topics known to man"). We need a pilot scope that:

- Validates the schema, contract, and authoring loop
- Produces enough content to test the learner OS module
- Generates a real token-cost economics number for scaling decisions
- Is small enough to ship in weeks, not quarters

Options considered:
- (a) **AI engineering only** — restructure existing primers as substrate nodes; go to max depth
- (b) **All disciplines at depth 0–1, AI engineering at depth 0–3** — T-shaped
- (c) **All disciplines at depth 0–2, two or three deep**
- (d) **All disciplines at depth 0–3 before any learner OS work** — boil-the-ocean

---

## Decision

**(a) AI engineering only, at max depth, as the pilot.**

After the pilot validates the substrate works:
- **v2 immediate follow-up:** depth 0–1 across all ISCED-F disciplines (hand-curated weekend), to enable the "complete awareness of all disciplines" goal
- **v3 ongoing:** per-discipline deepening to depth 3, driven by which disciplines learners engage with

---

## Rationale

### Why (a) over (b)/(c)/(d)

- **Existing content advantage.** The AI engineering primers are already written. Restructuring them as substrate nodes is high-value, low-risk.
- **Single-author focus.** Going wide before validating the schema risks producing 500 shallow nodes that don't actually drive useful plans.
- **Token economics.** With a single discipline at max depth, we get a clean unit-economics number ("X tokens per node, Y tokens per plan query") that's hard to extract from a wider/shallower scope.
- **Personal feedback loop.** wyn knows AI engineering well enough to evaluate plan quality firsthand — essential for the success criterion.

### Why "max depth"

- Tests whether the schema holds up at depth 4+
- Surfaces edge cases (frontier topics, contested fields, eras) that shallow scope wouldn't
- Produces a complete vertical slice that validates the substrate end-to-end

### Why v2 is "all disciplines at depth 0–1"

- Matches the stated personal use case ("give myself complete awareness of all disciplines")
- Hand-curated work, not agent-generated; doable in a weekend
- Enables the bookshelf renderer to show every discipline immediately
- Defers the expensive-and-uncertain agent-generation cost until pilot validates value

---

## Pilot Success Criterion

**End-to-end loop closed on yourself.** The substrate exists, the learner OS exists, a plan is generated, you follow the plan, your state updates as you do, and you give the plan a quality rating that gets captured.

Concretely, the pilot is "done" when this sequence works:

1. You can validate ≥5 hand-authored AI-engineering substrate nodes against the contract schema (no errors).
2. Your `profile.yaml` declares a goal in plain English ("ship a production agent that uses RAG").
3. The plan generator emits an ordered plan referencing those substrate nodes' canonical refs.
4. You can `learning-fleet mark <ref-id> read` and have your `state.yaml` reflect it.
5. After completing the plan (real reading, real time), you record a 1–5 rating + notes in `feedback.jsonl`.
6. Token-cost log captures cost per node generation and per plan query.

If all six steps work — even badly — the pilot succeeded. The pilot's *purpose* is to surface where the loop breaks, not to prove polish.

The success of the *substrate's content quality* is a downstream judgment from step 5's rating averaged across ≥3 plans. Below 3/5 average → substrate or prompt needs work before scaling.

### Thinnest Viable End-to-End scope

| Layer | Pilot version |
|---|---|
| Substrate | Bootstrapped from existing AI-engineering primers (~15 nodes) + selective depth-4 (~30–50 nodes); see [`../../substrate/bootstrap.md`](../../substrate/bootstrap.md) |
| Substrate maintenance | Weekly drift-detection + on-trigger refresh-proposal loop running on the bootstrapped nodes |
| Contract | JSON Schemas for node, reference, learner-state, plan |
| Learner OS | One profile + one state file (per-node status + last_touched) |
| Plan generator | Pipeline: LLM goal interp → deterministic route → LLM plan render |
| Execution loop | CLI: `learning-fleet mark`, `learning-fleet next` |
| Feedback capture | Append-only `feedback.jsonl` with rating + notes per plan |

### Pilot Capability Bets

The pilot exercises three 2026-era capabilities:

1. **Long-context** — pass the whole AI-engineering substrate (~30k tokens) into prompts for goal interpretation, prereq inference, plan rendering, drift detection. No RAG-chunking needed.
2. **Structured output** — every LLM call returns schema-validated YAML/JSON. Eliminates parsing failures.
3. **Tool use / agentic loops, fully built out** — substrate maintenance is a real tool-using agent with the full surface (search, fetch, compare, propose). Manually triggered for pilot, instrumented end-to-end, eval-gated. See [`../maintenance-agent.md`](../maintenance-agent.md). This is also a deliberate vehicle for getting good at agentic engineering (see [`../../principles.md`](../../principles.md)).

Deferred to subsequent phases: RAG-over-substrate (tutor agent), MCP (federation), multimodal (bookshelf), multi-agent orchestration, LLM-as-judge.

### Out of pilot, deferred to v2

- All other disciplines (v2 = depth 0–1 across ISCED-F, hand-curated weekend; v3 = per-discipline deepening on demand)
- Interactive bookshelf renderer (static SVG of one shelf is acceptable side artifact)
- Tutor Q&A surface
- Conversational assessment surface
- "Explain it back" mastery checks
- Personalized artifact generation surface
- Team profiles, multi-user views
- Repo and docs scans
- Spaced repetition scheduling
- Federation, public API, governance
- LLM-as-judge eval gates on prompt changes

---

## Why End-to-End Over Schema-Only

The earlier draft of this ADR proposed (b) "personal-utility goal: 5 sample queries rated ≥4/5" as the success criterion. That was rejected in favor of (d) "end-to-end loop closed on yourself."

**Reasoning:**

- (b) tests whether the substrate is *queryable* but not whether the loop *closes*. A great substrate with no consumer doesn't prove value.
- (d) catches integration bugs — the contract failures, the state-update ergonomics, the plan-following friction — that no single layer would surface.
- The *Thinnest Viable End-to-End* version of (d) is comparable in effort to (b) plus a CLI.
- The risk of (d) (every layer half-built) is mitigated by ruthless minimalism on each layer.

The trap to avoid is scope creep on any single layer. If any layer starts demanding more than its TVE²E budget, defer it to v2 instead of stretching the pilot.

## Why Maintenance In Pilot, Not Just Authoring

Earlier framing kept maintenance for v3 ("substrate is hand-authored and frozen for pilot"). Reconsidered:

- **Maintenance is the strategic differentiator.** Substrate as a *living artifact* is the core 2026 promise. Validating that the maintenance loop works is more valuable than validating that authoring works (authoring is well-understood territory).
- **Bootstrap and maintenance are distinct loops that sequence cleanly.** Bootstrap once (against existing primers), then maintenance kicks in within days. They don't conflict.
- **Cost is bounded by `cost_cap_usd`** per invocation (see [`../seam-configuration.md`](../seam-configuration.md)). Pilot maintenance is deliberately small (1–3 candidate updates per week).
- **Surfacing maintenance issues early is the whole point.** Better to find drift-detection bugs with 15 nodes than later with 1500.

This adds ~3–5 days of pilot scope (drift-detection prompt, refresh-proposal prompt, scheduling, review CLI) but exercises the cutting-edge capability that justifies the system.

---

## Token-Cost Instrumentation

The pilot is the first place we get real economics data. We must record:

- **Cost per substrate node generated** (broken down by which fields the agent generated: contributors, eras, refs, syllabus, etc.)
- **Cost per plan query** (substrate read + LLM plan synthesis)
- **Cost per node review iteration** (how many revisions to reach `status: stable`)
- **Latency per operation** (so we know what's blocking interactive use)

This data drives the v2 scaling decision: how expensive is "all disciplines at depth 3"? Without pilot numbers, we'd be guessing.

A `docs/pilot/token-cost-instrumentation.md` will define the schema for cost logs (TBD).

---

## Consequences

### Positive

- Tightest possible feedback loop: existing content + personal expertise + small surface area
- Real unit economics before scaling
- Validates the contract by exercising it with realistic content
- Bookshelf design can iterate on a single discipline before it's locked in

### Negative

- The bookshelf metaphor only renders one section in pilot; the "library hall" feeling won't materialize until v2
- Wider applicability of the schema is unproven until v2 (a music theory or ethics node may stress fields the AI engineering nodes don't)
- "Complete awareness of all disciplines" is delayed until v2

### Mitigations

- v2 ships shortly after pilot (depth 0–1 hand-curated is days of work)
- Pilot includes a smoke test: hand-author one node from a non-AI discipline (e.g., one ethics node, one music theory node) to surface schema gaps before they bite
- Bookshelf static-SVG proof exercises the renderer logic at small scale

---

## Counter-Argument Considered

> Going (a) means most disciplines have shallow or no syllabi for months. If a learner clicks "Music Theory," they get a lonely empty section. Doesn't that ruin the experience?

**Response:** in pilot, the audience is wyn alone. There is no learner clicking on Music Theory. By the time there is, v2 has shipped depth 0–1 across all ISCED-F disciplines. The lonely-section problem is real but doesn't manifest within the pilot's audience scope.

---

## Related

- [`../overview.md`](../overview.md)
- [`../../substrate/taxonomy.md`](../../substrate/taxonomy.md) — depth strategy
- [`../../substrate/node-schema.md`](../../substrate/node-schema.md) — what each pilot node will conform to
- TBD: `docs/pilot/ai-engineering-pilot.md` — the build sequence (write after pilot success criterion is confirmed)
- TBD: `docs/pilot/token-cost-instrumentation.md`
