# Agentic Harness Engineering — Primer

Talk-through deck. Each `---` is a slide break.

Deep dive: [Full reference](agentic-harness-engineering.md)

---

## Part 1 — General Harness Engineering

---

## What Is a Harness

Not a prompt template. Not a tool-calling wrapper. A **runtime** that controls:

- How many steps and when to stop
- What the model sees at each step
- How it connects to external systems with safety boundaries
- Whether outputs are validated before they reach the world
- Cost, failure handling, runaway prevention

Without a harness you have a demo. With one you have a product.

---

## Six Core Components

```mermaid
graph LR
    A[Orchestration] --> B[Context Mgmt]
    B --> C[Tool Integration]
    C --> D[Verification]
    D --> E[Operations]
    E --> F[Safety & Guardrails]
    F -.->|feedback| A
```

| # | Component | One-liner |
|---|-----------|-----------|
| 1 | **Orchestration** | State machine for the agent loop; step budgets, termination conditions |
| 2 | **Context** | What the model sees — prompt assembly, compaction, working-memory handles |
| 3 | **Tools** | Typed schemas, MCP, safety boundaries, result injection |
| 4 | **Verification** | Validate before delivery — reflection, schema checks, error classification |
| 5 | **Operations** | Cost tracking, failure routing, observability |
| 6 | **Safety** | Approval gates, sandboxing, audit trail |

---

## The Agent Loop

```mermaid
stateDiagram-v2
    [*] --> Thinking
    Thinking --> ToolCalling : needs data / action
    Thinking --> Delivering : answer ready
    ToolCalling --> AwaitingApproval : side-effectful tool
    ToolCalling --> Observing : auto-approved
    AwaitingApproval --> Observing : approved
    AwaitingApproval --> Delivering : denied
    Observing --> Thinking : result injected
    Delivering --> [*]
```

Use a state machine, not ad-hoc conditionals. Emit events at each transition.

Always have a hard ceiling — max turns, max tokens, max wall-clock.

---

## Context Management

- Compact at ~70–80% capacity; keep 20k reserve
- Reduce at ingestion, not reactively — don't inject large outputs when a summary + handle suffices
- **When context is truncated, tell the user.** Silent loss is a trust problem.
- Filesystem as extended memory: large artifacts → file → reference in context

---

## Tool Design

- Outcomes, not operations (`deploy_service` not `build` + `push` + `update`)
- Flat arguments, small action space, stateless by default
- MCP: one domain per server, strict schemas, Streamable HTTP

## Tool Risk Tiers

| Tier | Policy |
|------|--------|
| Read-only | Auto-approve |
| Side-effectful | Require approval |
| Destructive | Explicit confirmation |
| Network-exfiltrating | Block or inspect |

---

## Verification & Error Classification

Don't let the agent ship the first thing it produces.

```
generate → evaluate → correct → deliver
```

Classify errors **before** triggering correction:

| Type | Action |
|------|--------|
| Transient (timeout, rate limit) | Retry same action |
| Persistent (bad creds, missing resource) | Surface to user |
| Fundamental (impossible goal) | Abort with explanation |

Agents misread transient failures as reasoning errors → cascading rewrites. Guard against this.

---

## Safety: Three Layers

1. **Instruction-level** — AGENTS.md, rules. Necessary but not sufficient alone.
2. **Runtime enforcement** — deterministic policy checks before tool execution; reasoning-blind classifiers.
3. **OS-level sandboxing** — constrains all spawned commands; primary safety in CI/headless.

---

## Operations

- Output tokens cost 3–5x input. Track per-invocation cost, not just monthly totals.
- Budget guardrails: warn at 80%, halt at 100%.
- A misconfigured loop: $200/day → $16,800/day overnight.
- Teams with monitoring from day one spend ~39% less in month one.

---

## Replay & Observability

Save full message history + tool calls → session replay file.

Enables: post-mortem debugging, regression testing against new harness versions, quality review.

**Replay is one of the strongest signals you have a real harness instead of just an agent loop.**

---

## Part 2 — Ops Harness: Cloud & DevOps

---

## Why Ops Needs More

Three additional concerns: **operational safety**, **auditability**, **change governance**.

Three mechanisms: **disciplined tool contracts**, **explicit approval policy**, **strong environment scoping**.

| Concern | What goes wrong without it |
|---------|---------------------------|
| Silent context loss | Acts on stale/partial state |
| Skipped verification | Run completes unchecked |
| Mutable event history | Can't audit what happened |
| Missing policy gates | Destructive action without approval |
| No replayability | Post-incident forensics are guesswork |

---

## Language Work vs Infrastructure Truth

LLMs are good at: decomposition, summarization, diagnosis hypotheses, change explanation, runbook assembly.

LLMs must **not** be system of record for: infra state, deploy status, policy compliance, rollback safety.

Tag every output:

| Label | Meaning |
|-------|---------|
| `fact` | Observed from source of truth |
| `inference` | Interpreted from observations |
| `proposal` | Suggested action |
| `approved_action` | Actually authorized |

---

## Ops Harness Components

```mermaid
graph TD
    API[RunAPI] --> O[Orchestrator]
    O --> S1[Specialist 1]
    O --> S2[Specialist 2]
    O --> S3[Specialist N]
    S1 --> V[Verifier]
    S2 --> V
    S3 --> V
    O --> PE[PolicyEngine]
    PE -.-> O
    V --> O
    O --> ES[EventStream]
    ES --> UI[UI / Monitoring]
    ES --> Store[AppendOnlyEventStore]
    Store --> R[Replay & Audit]
```

| Component | Job |
|-----------|-----|
| RunAPI | Front door — starts and queries runs |
| Orchestrator | Manages lifecycle, fan-out/fan-in |
| Specialists | Narrow domain work |
| PolicyEngine | Decides allowed / denied / needs approval |
| EventStream | Live progress for UI and monitoring |
| EventStore | Append-only durable facts |
| Replay & Audit | Reconstruct what happened |
| Verifier | Gate before completion |

---

## Topology & Protocol Choices

```mermaid
graph TD
    subgraph Hub
        O[Orchestrator]
    end
    O -->|agent-as-tool| A1[Inventory]
    O -->|agent-as-tool| A2[Observability]
    O -->|agent-as-tool| A3[ChangePlanning]
    O -->|agent-as-tool| A4[PolicyCompliance]
    O -->|agent-as-tool| A5[Execution]
    O -->|agent-as-tool| A6[Verifier]
    A1 ---|MCP| T1[Cloud APIs]
    A3 ---|MCP| T2[IaC Tools]
    A4 ---|MCP| T3[Policy Engine]
    A5 ---|MCP| T4[Deploy Controllers]
```

Hub-and-spoke · agent-as-tool delegation · MCP for tools · event stream for consumers · A2A only if needed · rules-first routing · append-only log + trace spans

---

## Orchestrator Boundaries

**Does:** routing, input, schema, coverage, policy, and completion validation.

**Does not:** interpret domain data, judge deployment patterns, diagnose from raw logs.

That belongs to specialists or deterministic tools.

---

## Specialist & Verifier Contracts

```
┌─────────────────────────────────────────────┐
│  SPECIALIST                                 │
│                                             │
│  Receives            Returns                │
│  ─────────           ────────               │
│  objective           structured result      │
│  context slice       evidence handles       │
│  budget envelope     tools used             │
│  allowed tools       token/latency summary  │
│  output schema       unresolved risks       │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│  VERIFIER  (gate, not second opinion)       │
│                                             │
│  Checks                  Outcomes           │
│  ──────                  ────────           │
│  claims have evidence    pass               │
│  deterministic match     retry_with_feedback│
│  within policy scope     escalate_for_human │
│  data freshness met      fail               │
│  no skipped steps                           │
└─────────────────────────────────────────────┘
```

---

## v1 Fleet Shape

| Agent | Domain |
|-------|--------|
| **Orchestrator** | Plan, select, fan-out/in, budget, policy, assemble |
| **InventoryTopology** | Resources, topology, metadata, ownership, dependencies |
| **ObservabilityIncident** | Logs, metrics, traces, alerts, SLOs, incidents |
| **ChangePlanning** | Change plans, checklists, diffs, rollback candidates |
| **PolicyCompliance** | Policy-as-code, freezes, tenancy, approvals |
| **Execution** | Approved actions; dry-run, plan, rollback hooks |
| **Verifier** | Post-change health, policy outcome, rollback readiness |

---

## Multi-Agent: When It Helps vs Hurts

**Helps** — work splits across independent domains (inventory, observability, deployment, policy, incident).

**Hurts** — fleet improvises without a strict control plane → coordination cost and incident risk.

---

## Tool Outputs: Inject vs Store

**Inject** — short, high-signal, needed next step. (Policy decision, top-5 list, error message.)

**Store out-of-band** — long logs, large files, traces. Harness stores → handle → summary into context.

```
30k tokens of logs  →  "artifact://run-123/logs-4"
                        "summary: repeated 503s after config reload, pod group A"
```

---

## Execution Pipeline

```mermaid
graph LR
    A[Analysis] -->|read-only| B[Proposal]
    B -->|approval gate| C[Execution]
    C -->|verification| D[Completion]

    style A fill:#d4edda
    style B fill:#fff3cd
    style C fill:#f8d7da
    style D fill:#d4edda
```

- **Analysis** — read-only investigation
- **Proposal** — change plan with blast-radius visibility
- **Execution** — crosses stricter approval boundary; prefer reversible; require rollback metadata
- **Completion** — verify post-action state through deterministic sources

---

## DevOps Guardrails

- Force blast-radius visibility before approval (environments, resources, accounts, rollback deps)
- Record execution scope: read-only / proposal / staged / production action
- Verify post-action state through cloud APIs, deploy controllers, policy engines, observability
- Surface stale, partial, or inferred data — never silently fill gaps

**Anti-patterns:**
- **Retry amplification** — transient tool failure read as reasoning problem → repeated change attempts
- **Runbook cargo culting** — familiar remediation applied without proving it matches the current incident

---

## Architecture Options

| | Pros | Cons |
|-|------|------|
| **Single generalist** | Simplest, fastest prototype | Opaque context; no separation of narrative vs control-plane |
| **Decentralized swarm** | Flexible | Poor debug, high overhead, unacceptable governance |
| **Hub-and-spoke fleet** | Clear control plane, replay/audit, LLM ≠ infra truth | More infrastructure and orchestration |

**Choice: hub-and-spoke.**

---

## v1 Deliverables

- [ ] Run state machine
- [ ] Event taxonomy
- [ ] Specialist and verifier contracts
- [ ] Approval categories and decision points
- [ ] Service API outline
- [ ] Replay and redaction rules
- [ ] Explicit v1 non-goals
