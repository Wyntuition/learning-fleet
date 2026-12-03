---
type: primer
title: Agentic Harness Engineering — Primer
status: review
written: 2026-04-09
reviews: []
---
# Agentic Harness Engineering — Primer

Talk-through deck. Each `---` is a slide break.

Deep dive: [Full reference](agentic-harness-engineering.md)

---

## Part 1 — General Harness Engineering

What every production harness needs, whatever the domain: the six core components, the agent loop, context and tool design, verification, safety, operations, and replay.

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

The same foundations applied to agents that touch real infrastructure, where the harness also has to deliver operational safety, auditability, and change governance.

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

---

## Part 3 — Anti-Patterns

The failure patterns this deck warns against, collected in one place.

| Anti-pattern | Why it fails | Do this instead |
|--------------|--------------|-----------------|
| **LLM as system of record** | Model output is narrative, not infrastructure truth. Acting on it means acting on stale, partial, or inferred state. | Read infra state, deploy status, and policy compliance from deterministic sources. Tag outputs `fact` / `inference` / `proposal` / `approved_action`. |
| **Retry amplification** | A transient tool failure read as a reasoning problem leads to repeated change attempts. | Classify errors first: retry transient ones, surface persistent ones, abort on fundamental ones. |
| **Runbook cargo culting** | A familiar remediation gets applied without proof that it matches the current incident. | Require evidence that the diagnosis fits before proposing the runbook step. |
| **Orchestrator doing domain work** | Interpreting domain data or diagnosing from raw logs blurs the control plane and hides judgment where it can't be checked. | Keep the orchestrator to routing and validation. Domain judgment belongs to specialists or deterministic tools. |
| **Verifier as a second opinion** | A verifier that just re-opines lets unsupported claims and skipped steps through. | Make it a gate that checks evidence, deterministic matches, policy scope, freshness, and skipped steps, then returns pass, retry_with_feedback, escalate_for_human, or fail. |
| **Raw logs injected into context** | Long logs and traces crowd out high-signal context. | Store them out-of-band and inject a handle plus a summary. Inject directly only what is short and needed next. |
| **Approval without blast radius** | Approvers sign off on changes without seeing which environments, resources, and accounts they touch. | Force blast-radius visibility, including rollback dependencies, before approval, and record the execution scope. |
| **Mutable event history** | If history can be rewritten, you can't audit what happened, and post-incident forensics become guesswork. | Write every run to an append-only event store that supports replay and audit. |
| **Improvised swarm** | A fleet without a strict control plane adds coordination cost and incident risk, with poor debuggability and governance. | Use hub-and-spoke: one orchestrator, agent-as-tool specialists, and a policy engine on every decision. |

---

## Check Your Understanding

Answer each question before opening its answer. Run `bun run learn -- quiz` on its topic to record how you did.

1. [explain] Why must an ops agent's LLM never be the system of record for infrastructure state?
   <details><summary>Answer</summary>

   LLMs are good at language work such as decomposition, summarization, diagnosis hypotheses, and change explanation, but not at being the source of truth for infra state, deploy status, policy compliance, or rollback safety. Acting on model output as truth means acting on stale or partial state. Tagging every output as `fact`, `inference`, `proposal`, or `approved_action` keeps observed truth separate from interpretation and from what is actually authorized.
   </details>

2. [apply] A specialist returns "rollback is safe" with no evidence handles, based on data older than the run's freshness requirement. What should the verifier do?
   <details><summary>Answer</summary>

   It should not pass the result. The verifier is a gate, not a second opinion: it checks that claims have evidence and that data freshness is met, and this result fails both checks. It should return `retry_with_feedback` so the specialist can gather fresh evidence, or `escalate_for_human` if a retry can't resolve it.
   </details>

3. [misconception] An engineer proposes: "To save a hop, let the orchestrator read the raw logs and diagnose the incident itself." What is wrong with this?
   <details><summary>Answer</summary>

   The orchestrator's boundaries exclude exactly this. It handles routing, input, schema, coverage, policy, and completion validation, but it does not interpret domain data or diagnose from raw logs. That work belongs to specialists or deterministic tools, and raw logs should be stored out-of-band with only a handle and summary injected into context.
   </details>

4. [apply] A change plan updates a security group used by both staging and production. What has to happen before and after it executes?
   <details><summary>Answer</summary>

   Before approval, the proposal must show its blast radius (environments, resources, accounts, rollback dependencies), and the execution scope must be recorded as a production action. Execution then crosses the stricter approval boundary, should prefer a reversible change, and must carry rollback metadata. Afterwards, completion means verifying post-action state through deterministic sources such as cloud APIs, deploy controllers, policy engines, and observability.
   </details>

5. [explain] Why does the deck choose a hub-and-spoke fleet over a decentralized swarm for ops?
   <details><summary>Answer</summary>

   Hub-and-spoke gives a clear control plane and replay and audit, and it keeps the LLM separate from infrastructure truth. A decentralized swarm is flexible but hard to debug, has high overhead, and its governance is unacceptable for infrastructure changes. The cost of hub-and-spoke is more infrastructure and orchestration work.
   </details>

6. [explain] Why does the deck call replay one of the strongest signals that you have a real harness?
   <details><summary>Answer</summary>

   Replay requires saving the full message history and tool calls, ideally in an append-only event store, so you can reconstruct exactly what happened. That enables post-mortem debugging, regression testing against new harness versions, and quality review. Without it, post-incident forensics are guesswork and you can't audit what the agent did.
   </details>

7. [apply] During an incident, a tool call produces three things: a policy decision, a top-5 list of failing pods, and 30k tokens of raw logs. Which go straight into context and which don't?
   <details><summary>Answer</summary>

   The policy decision and the top-5 list are short, high-signal, and needed for the next step, so inject them directly. The raw logs should be stored out-of-band by the harness, with only a handle (e.g., `artifact://run-123/logs-4`) and a one-line summary placed in context.
   </details>

8. [recall] What are the four tool risk tiers, and what policy applies to each?
   <details><summary>Answer</summary>

   Read-only tools are auto-approved. Side-effectful tools require approval, and destructive tools require explicit confirmation. Network-exfiltrating tools are blocked or inspected.
   </details>

---

## Key References

- **Schluntz, E. and Zhang, B. (Anthropic).** "Building effective agents." December 19, 2024. [anthropic.com/engineering/building-effective-agents](https://www.anthropic.com/engineering/building-effective-agents). Workflows vs. agents, the orchestrator-workers pattern, and stopping conditions.
- **Model Context Protocol.** Specification revision 2025-03-26, "Transports." 2025. [modelcontextprotocol.io](https://modelcontextprotocol.io/specification/2025-03-26/basic/transports). Defines Streamable HTTP, which replaced the earlier HTTP+SSE transport.
- **A2A Project (Linux Foundation).** "Agent2Agent (A2A) Protocol Specification," latest release v1.0.0. [a2a-protocol.org](https://a2a-protocol.org/latest/specification/). Created by Google and moved to the Linux Foundation on June 23, 2025. The agent-to-agent protocol the deck reserves for cases that need it: Agent Cards, tasks, and opaque collaboration.
- **Fowler, M.** "Event Sourcing." December 12, 2005. [martinfowler.com/eaaDev/EventSourcing.html](https://martinfowler.com/eaaDev/EventSourcing.html). Capturing every state change as an event, which enables rebuild, temporal query, and replay, the basis of an append-only event store.
- **Open Policy Agent.** Documentation. [openpolicyagent.org/docs](https://www.openpolicyagent.org/docs). A CNCF-graduated, general-purpose policy-as-code engine that decouples policy decisions from enforcement, the role the PolicyEngine plays here.
- **Anthropic.** "Beyond permission prompts: making Claude Code more secure and autonomous." October 20, 2025. [anthropic.com/engineering/claude-code-sandboxing](https://www.anthropic.com/engineering/claude-code-sandboxing). OS-level filesystem and network sandboxing that covers spawned subprocesses.
- **Anthropic.** "How we built Claude Code auto mode: a safer way to skip permissions." March 25, 2026. [anthropic.com/research/claude-code-auto-mode](https://www.anthropic.com/research/claude-code-auto-mode). A two-stage, reasoning-blind classifier that gates tool calls before execution.

---

## Glossary

| Term | Definition |
|------|-----------|
| **Harness** | The runtime around a model that controls steps, context, tool access, validation, cost, and failure handling |
| **Agent loop** | The state machine of thinking, tool calling, approval, observing, and delivering |
| **Compaction** | Shrinking context as it nears capacity (around 70-80%) while keeping a reserve |
| **Artifact handle** | A reference such as `artifact://run-123/logs-4` that stands in for large out-of-band output |
| **MCP** | Model Context Protocol, the standard interface between agents and tools |
| **Tool risk tiers** | Read-only, side-effectful, destructive, and network-exfiltrating, each with its own approval policy |
| **Error classification** | Sorting failures into transient (retry), persistent (surface), or fundamental (abort) |
| **Reasoning-blind classifier** | A safety check that judges tool calls without seeing the agent's reasoning |
| **Sandboxing** | OS-level constraints on everything the agent spawns. The primary safety layer in CI and headless runs |
| **RunAPI** | The front door that starts and queries runs |
| **Orchestrator** | Manages run lifecycle and fan-out/fan-in. Validates but does not do domain work |
| **Specialist** | A narrow-domain agent that receives an objective, context slice, budget, and tools, and returns a structured result |
| **Verifier** | The gate before completion: pass, retry_with_feedback, escalate_for_human, or fail |
| **PolicyEngine** | Decides whether an action is allowed, denied, or needs approval |
| **EventStream** | Live run progress for UI and monitoring |
| **Append-only event store** | Durable, never-rewritten facts about a run, used for replay and audit |
| **Agent-as-tool** | Delegation where the orchestrator calls a specialist like a tool and keeps control |
| **Hub-and-spoke** | One orchestrator delegating to specialists. The topology chosen for ops |
| **A2A** | Agent-to-Agent protocol for cross-agent communication, used only if needed |
| **Blast radius** | The environments, resources, accounts, and rollback dependencies a change can affect |
| **Execution scope** | Recorded level of a run: read-only, proposal, staged, or production action |
| **Retry amplification** | Repeated change attempts caused by misreading a transient failure as a reasoning problem |
| **Runbook cargo culting** | Applying a familiar remediation without proving it matches the current incident |
