---
type: design-note
title: Agentic Harness System Design Session
status: review
written: 2026-05-06
reviews: []
---
# Agentic Harness System Design Session

This document is a facilitator-friendly system design walkthrough for a fleet-first, service-runtime agentic harness in `learning-fleet`. It translates the visible harness decision into a concrete architecture discussion with recommended defaults, trade-offs, and diagrams.

## Session Goal
Design a small, readable, observability-first harness that:
- uses a `hub-and-spoke` fleet rather than a swarm
- preserves visible policy, context, and verification behavior
- exposes append-only events and replay
- supports a service runtime first, with room for future CLI or UI surfaces

## Non-Negotiable Constraints
- No silent context loss. Compaction, summarization, or dropped history must be visible.
- No success without verification evidence, or an explicit recorded skip reason.
- No opaque policy gates. The runtime must show what was approved, denied, or blocked.
- No hidden source of truth. Model output may explain decisions, but runtime state must come from logged events, tool outputs, and deterministic policy results.

## Recommended v1 Shape
Use a `hub-and-spoke` fleet with only three first-class agent roles in v1:
- `Orchestrator`
- `Specialist`
- `Verifier`

Keep the orchestrator narrow. It should decompose, route, budget, and validate. It should not perform domain work itself.

```mermaid
flowchart TD
    client[ClientOrUI] --> api[RunAPI]
    api --> orchestrator[Orchestrator]
    orchestrator --> specialistA[SpecialistAgentA]
    orchestrator --> specialistB[SpecialistAgentB]
    orchestrator --> verifier[Verifier]
    orchestrator --> policy[PolicyEngine]
    orchestrator --> eventStore[AppendOnlyEventStore]
    specialistA --> toolsA[MCPToolsA]
    specialistB --> toolsB[MCPToolsB]
    verifier --> toolsV[VerificationTools]
    eventStore --> replay[ReplayAndAudit]
    orchestrator --> eventStream[EventStream]
    eventStream --> client
```

## Design Principles
- `Control plane over cleverness`: deterministic routing rules and state transitions first, model judgment second.
- `Agent-as-tool delegation`: subagents return structured outputs to the parent rather than taking over the run.
- `Deterministic truth wins`: if narrative conflicts with a deterministic tool or policy result, the verifier fails the run.
- `One run, one audit trail`: keep user-visible work inside a single top-level run even if specialists execute in parallel.
- `Compress results, not responsibility`: subagents may summarize intermediate work, but the harness must still preserve timing, budget, tool, and policy facts.

## Protocol Stack
The harness should treat protocols as explicit architectural boundaries rather than hidden framework details.

- `MCP`: default protocol for agent-to-tool and agent-to-data integration.
- `A2A`: use when agents must be independently discoverable or remotely addressable across services or vendors.
- `AG-UI` or equivalent event protocol: use for structured agent-to-user or agent-to-frontend updates.

Practical default:
- start with `MCP` for tools
- keep subagents as agent-as-tool calls within one runtime when possible
- add `A2A` only when the organizational or deployment boundary is real

```mermaid
flowchart TD
    ui[UserInterface] --> agui[AGUIOrEventStream]
    agui --> harness[HarnessRuntime]
    harness --> mcp[MCPServers]
    harness --> a2a[A2AAgents]
    mcp --> tools[ToolsAndData]
    a2a --> remote[RemoteAgentServices]
```

## Primary Runtime Objects
- `Run`: the top-level unit of work with `run_id`, requester, objective, policy mode, and budget envelope.
- `Step`: an orchestrator or specialist phase inside the run.
- `Artifact`: a structured output such as a summary, file handle, evidence bundle, or plan.
- `Event`: an append-only record of a runtime fact.
- `Approval`: a pending or resolved policy decision for a side-effectful action.
- `VerificationResult`: evidence that the run may complete, retry, escalate, or fail.

## Runtime State Machine
Start with a small explicit state machine rather than ad-hoc loop logic.

```mermaid
stateDiagram-v2
    [*] --> accepted
    accepted --> planning
    planning --> delegating
    delegating --> waitingOnTools
    waitingOnTools --> delegating
    delegating --> verifying
    verifying --> completed
    verifying --> failed
    delegating --> awaitingApproval
    awaitingApproval --> delegating
    awaitingApproval --> cancelled
    accepted --> cancelled
    planning --> failed
    delegating --> failed
    completed --> [*]
    failed --> [*]
    cancelled --> [*]
```

Questions to settle in the session:
- Which transitions are deterministic versus model-mediated?
- What hard ceilings stop the loop?
- Which states emit user-visible progress notices?

## Event Model
The event log is the real system of record. Treat every important runtime fact as an event category:
- `run.accepted`
- `run.state_changed`
- `context.compacted`
- `prompt.assembled`
- `agent.delegated`
- `tool.called`
- `tool.completed`
- `policy.approval_requested`
- `policy.approved`
- `policy.denied`
- `verification.passed`
- `verification.failed`
- `run.completed`
- `run.failed`

```mermaid
flowchart LR
    request[RunRequest] --> accepted[run.accepted]
    accepted --> assembled[prompt.assembled]
    assembled --> delegated[agent.delegated]
    delegated --> toolCalled[tool.called]
    toolCalled --> toolDone[tool.completed]
    toolDone --> verify[verification.passed_or_failed]
    verify --> outcome[run.completed_or_failed]
    accepted --> log[AppendOnlyEventStore]
    assembled --> log
    delegated --> log
    toolCalled --> log
    toolDone --> log
    verify --> log
    outcome --> log
```

Discussion prompt:
- Which events are mandatory for replay versus optional for debugging?

## Prompt and Context Boundary
Prompt assembly should be intentionally layered:
- stable system instructions
- tool schemas
- policy mode
- recent relevant events
- working-memory handles
- current task input

Keep large outputs out of the main prompt when possible. Reference them by handle and summarize them explicitly.

```mermaid
flowchart TD
    stable[StablePrefix]
    tools[ToolSchemas]
    policy[PolicyMode]
    recent[RecentEvents]
    memory[WorkingMemoryHandles]
    task[CurrentTask]
    assembled[AssembledPrompt]
    stable --> assembled
    tools --> assembled
    policy --> assembled
    recent --> assembled
    memory --> assembled
    task --> assembled
```

Questions to settle:
- What compaction threshold triggers a visible `context.compacted` event?
- What raw tool outputs are stored out-of-band versus injected directly?

## Approval and Policy Flow
The policy decision must happen before side effects occur.

```mermaid
flowchart TD
    proposal[ProposedAction] --> classify[PolicyDecisionPoint]
    classify -->|Auto| execute[ExecuteTool]
    classify -->|RequireApproval| queue[ApprovalQueue]
    classify -->|Block| blocked[BlockedOutcome]
    queue --> approved[Approved]
    queue --> denied[Denied]
    approved --> execute
    execute --> verify[PostActionVerification]
    blocked --> eventLog[AppendOnlyEventStore]
    denied --> eventLog
    verify --> eventLog
```

Questions to settle:
- Which tool categories are `auto`, `require_approval`, or `block`?
- What context should an approver see before approving?

## Specialist Contract
A specialist should receive:
- objective and subtask
- relevant context slice
- budget envelope
- allowed tools
- output schema

A specialist should return:
- structured result
- evidence handles
- tools used
- token and latency summary
- unresolved risks or gaps

That contract keeps parent context compact while preserving operational visibility.

## Verifier Contract
The verifier is a gate, not a second opinion generator. Its job is to decide whether the run may safely complete.

It should check:
- every material claim has evidence
- numerical or deterministic claims match source-of-truth tools
- outputs stay within policy scope
- data is current enough for the configured freshness rules
- no required approval or verification step was skipped silently

Possible outcomes:
- `pass`
- `retry_with_feedback`
- `escalate_for_human_review`
- `fail`

## External Verification
Do not assume verification must happen only inside the model. The most reliable harnesses combine an LLM verifier with external deterministic checks.

Examples of external verification:
- test suites for coding agents
- policy-as-code checks for infrastructure changes
- schema validation for structured outputs
- health checks, metrics, and rollout status for operations workflows
- evidence matching against stored artifacts or source systems

The design goal is simple: if something can be checked by a deterministic system, let the deterministic system check it. Reserve the LLM verifier for claim extraction, semantic mismatch detection, ambiguity handling, and deciding whether evidence is sufficient.

## Service API Sketch
Treat the harness as a service runtime with a small surface:
- `POST /runs`
- `GET /runs/{runId}`
- `GET /runs/{runId}/events`
- `POST /runs/{runId}/approve`
- `POST /runs/{runId}/deny`
- `POST /runs/{runId}/cancel`
- `GET /runs/{runId}/replay`

If a UI is present, use an event stream so the interface reflects state transitions rather than polling opaque model output.

## Replay Model
Replay should reconstruct what happened from events and stored artifacts, even if provider internals are opaque.

```mermaid
flowchart LR
    events[AppendOnlyEvents] --> projector[ReplayProjector]
    artifacts[StoredArtifacts] --> projector
    projector --> timeline[RunTimeline]
    projector --> cost[TokenAndCostSummary]
    projector --> approvals[ApprovalHistory]
    projector --> evidence[EvidenceBundle]
```

Questions to settle:
- What content is persisted raw?
- What content is hashed, summarized, or redacted?
- Which replay outputs are operator-facing versus audit-facing?

## Mental Model
The best mental model is not `Kubernetes for agents` literally. It is closer to:

- `Kubernetes`
- plus `Airflow` or `Temporal`
- plus `OpenTelemetry`
- plus `OPA` or `RBAC`
- plus a memory system
- plus an evaluator or verifier layer

Why this framing helps:
- `Kubernetes` captures fleet orchestration, scheduling, and control-plane thinking
- `Airflow` or `Temporal` captures durable long-running workflow execution
- `OpenTelemetry` captures traces, events, and operational visibility
- `OPA` or `RBAC` captures runtime policy and approval decisions
- the memory system captures working context, artifacts, and long-term state
- the evaluator or verifier layer captures quality and safety gates before completion

## Trajectory
The current direction of travel is:
- from prompt wrappers to explicit harnesses
- from harnesses to runtime infrastructure
- from ad-hoc subagents to protocolized fleets
- from passive logs to execution-time intervention
- from generic orchestration to domain-grade verification and policy

My read on the trajectory:
- single-agent harnesses are moving toward an OS-like runtime model
- multi-agent fleets are moving toward a control-plane model that is closer to `Kubernetes` plus workflow orchestration than to a chat app
- memory is becoming a first-class systems problem rather than a chat-history feature
- protocol boundaries such as `MCP`, `A2A`, and event-stream interfaces are becoming more important as ecosystems mature
- durable differentiation is shifting from tool calling itself to verification, runtime control, memory architecture, replay, and governance

## Recommended Defaults For v1
- `Topology`: hub-and-spoke
- `Delegation`: agent-as-tool
- `Protocols`: MCP for tools, event stream for consumers, A2A only if separate agent services become necessary
- `Routing`: rules-first with optional model-assisted expansion
- `Verification`: dedicated verifier pass before completion
- `Memory`: filesystem or object-store handles for large artifacts
- `Observability`: append-only event log plus trace-compatible spans

## Risks To Pressure-Test In The Session
- The orchestrator becomes a bottleneck if specialist outputs are too verbose.
- The team overuses subagents for sequential work that a single specialist could handle.
- Verification becomes performative if it is not checking claim-evidence alignment.
- Replay becomes expensive or unsafe if redaction rules are not designed early.
- Approval flows become unusable if the system asks for approval too often or too late.

## Session Output Checklist
By the end of the session, aim to leave with:
- an agreed run state machine
- an event taxonomy
- specialist and verifier contracts
- approval categories and decision points
- a service API outline
- replay and redaction rules
- explicit v1 non-goals

## Source Anchors
- [Visible Agent Harness](decisions/visible-agent-harness.md)
- [Agentic Harness Engineering](agentic-harness-engineering.md)
- [Agent Swarms and Fleets](agent-swarms-and-fleets.md)
- [Model Selection and Routing](model-selection-and-routing.md)
- [Observability and LLMOps](observability-and-llmops.md)
