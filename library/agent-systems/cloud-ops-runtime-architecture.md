---
type: design-note
title: Cloud Ops Runtime Architecture
status: review
written: 2026-05-06
reviews: []
---
# Cloud Ops Runtime Architecture

This document captures a practical runtime architecture for a domain-expert Cloud Ops agent system. The core idea is simple: do not bury policy, memory policy, approval logic, or verification semantics inside agent prompts or tie them too deeply to one vendor SDK. Put those concerns in your own runtime layer, and use an agent framework underneath it.

## Core Position
For a serious Cloud Ops system:
- the framework is an execution engine
- the runtime is the control plane
- the tool layer is the action boundary
- the verifier is the completion gate

The most important design choice is that Cloud Ops customization should live in the harness and runtime layer, not only in prompts or specialist definitions.

## Recommended Stack
If building this today, the stack would look like:
- `Core orchestration runtime`: `LangGraph` or another explicit stateful workflow runtime
- `Control plane`: your own code for policy, approvals, budgets, run state, verifier gating, and event logging
- `Tool layer`: `MCP` servers or tightly scoped infrastructure adapters for cloud, observability, deployment, and IaC systems
- `Memory and artifact layer`: your own artifact store and retrieval rules, not framework chat history
- `Domain pack`: Cloud Ops specialists, runbooks, schemas, verifier rules, and policy packs

```mermaid
flowchart TD
    client[OperatorOrSystem] --> runApi[RunAPI]
    runApi --> workflow[WorkflowRuntime]
    workflow --> orchestrator[Orchestrator]
    orchestrator --> specialists[CloudOpsSpecialists]
    orchestrator --> verifier[Verifier]
    orchestrator --> policy[PolicyEngine]
    orchestrator --> eventStore[EventStore]
    orchestrator --> stateStore[StateStore]
    orchestrator --> artifactStore[ArtifactStore]
    specialists --> toolGateway[ToolGatewayOrMCP]
    verifier --> toolGateway
    toolGateway --> infra[CloudAndOpsSystems]
    eventStore --> replay[ReplayAndAudit]
```

## Runtime Choices
The most practical choices today are:

### Best Default: `LangGraph` Plus Runtime Services
This is the cleanest choice when you want:
- explicit state transitions
- durable execution
- resumability
- graph and workflow control
- human approval pauses
- specialist routing
- verifier phases

Wrap it with your own runtime services:
- `PolicyEngine`
- `EventStore`
- `ReplayAndAudit`
- `ArtifactStore`
- `ApprovalService`
- `RunAPI`

Why it fits Cloud Ops:
- deterministic control flow matters more than free-form loops
- approval and pause/resume are first-class concerns
- external system integration is unavoidable
- post-change verification must be explicit

### Strong Alternative: `Temporal` Plus Agent Layer
If your priority is operational durability for long-running workflows, use a workflow engine such as `Temporal` as the backbone and run agent steps inside it.

In that model:
- `Temporal` owns workflow state and long-running execution
- agent calls are activities or workflow steps
- approvals are signals
- tools are activities
- memory and artifacts live outside prompts
- verification is a first-class workflow stage

This is especially strong for:
- incident response workflows
- change management
- long-running remediation plans
- human-in-the-loop operations

### Provider-Native SDKs
You can use:
- `Anthropic Agent SDK`
- `OpenAI Agents SDK`
- `Google ADK`

Use them as execution engines inside your runtime, not as the place where business-critical Cloud Ops policy lives.

They are useful for:
- model and tool orchestration
- subagents
- provider-native control surfaces

They are not the right place to centralize:
- approval rules
- blast-radius logic
- tenancy rules
- replay model
- post-change verification semantics

## Where Each Concern Should Live

### `Policy Rules`
Put policy in a separate engine or service, not inside prompts.

Examples:
- can this user deploy to production?
- can this run touch this cluster or account?
- does this action require approval?
- is there a freeze window?
- is this environment read-only?
- is rollback evidence required?

Implementation options:
- custom policy service
- `OPA`-style engine
- rules in code with versioned configuration

### `Memory`
Do not rely on framework conversation history as your memory architecture.

Split memory into:
- `working context`: what the model sees right now
- `artifacts`: plans, logs, diffs, runbooks, incident bundles, deployment outputs
- `retrieval memory`: prior incidents, runbooks, service metadata, ownership, topology
- `session state`: run state, pending approvals, previous tool outcomes, retries

For Cloud Ops, the highest-value memory usually includes:
- topology and ownership metadata
- recent incident or change context
- artifact handles for logs, plans, and diffs
- reusable runbook fragments
- previous verifier outcomes

### `Approval Logic`
Put approval in the runtime control plane.

The agent may propose:
- deploy this manifest
- restart these pods
- apply this Terraform plan

The runtime decides:
- `allow`
- `require_approval`
- `deny`

### `Verification`
Put verification in a dedicated runtime stage.

The verifier should check:
- rollout reached healthy state
- SLO or error rate is acceptable
- policy checks passed
- drift is resolved or understood
- rollback path exists
- target resources match requested scope

Use deterministic verification wherever possible.

### `Tool Permissions`
Put permissions in the runtime or tool gateway, not just in prompt instructions.

Typical categories:
- read-only tools
- planning and diff tools
- staging-only mutating tools
- production mutating tools
- blocked or destructive tools

## What The Stack Looks Like

### `RunAPI`
Owns:
- create run
- fetch status
- approve or deny actions
- cancel run
- retrieve replay

### `WorkflowRuntime`
Owns:
- execution graph
- pauses
- retries
- resume
- phase transitions

### `Orchestrator`
Owns:
- routing to specialists
- phase management
- budgeting
- deciding when to call the verifier

### `PolicyEngine`
Owns:
- scope checks
- approval rules
- risk tier decisions
- environment restrictions

### `ArtifactStore`
Owns:
- plans
- logs
- diffs
- runbooks
- verification bundles

### `StateStore`
Owns:
- run state
- approvals
- pending actions
- retry status

### `ToolGateway` or `MCP`
Exposes:
- Kubernetes
- cloud APIs
- Terraform or OpenTofu
- observability systems
- CI or CD systems

### `Verifier`
Owns:
- deterministic post-action checks
- claim-to-evidence checks
- completion or escalation decisions

### `EventStore` and `Replay`
Own:
- append-only execution history
- approval history
- event timeline
- audit reconstruction

## A Good Serious v1

### If You Want Agent-Native Explicit Orchestration
Use:
- `LangGraph`
- `Postgres`
- object storage for artifacts
- `MCP` or thin tool adapters
- your own policy, verifier, and event services

### If You Want Maximum Operational Rigor
Use:
- `Temporal`
- your own agent execution steps inside workflows
- separate policy engine
- separate artifact and event stores

### If You Want The Fastest Prototype
Use:
- a provider SDK or `LangGraph`
- but keep policy and verification outside the prompt layer from day one

## Domain Pack Design
Cloud Ops expertise should be baked into a domain pack layered on top of the core runtime.

A Cloud Ops domain pack should define:
- specialist roster
- tool registry
- routing rules
- output schemas
- policy rules
- verifier rules
- memory sources
- evaluation suite

Example specialists:
- `InventoryTopologyAgent`
- `ObservabilityIncidentAgent`
- `ChangePlanningAgent`
- `PolicyComplianceAgent`
- `ExecutionAgent`
- `VerifierAgent`

```mermaid
flowchart LR
    domainPack[CloudOpsDomainPack] --> specialists[Specialists]
    domainPack --> tools[ToolRegistry]
    domainPack --> routing[RoutingRules]
    domainPack --> schemas[OutputSchemas]
    domainPack --> policy[PolicyRules]
    domainPack --> verifier[VerifierRules]
    domainPack --> memory[MemorySources]
    domainPack --> evals[EvalSuite]
```

## Strongest Advice
For Cloud Ops, the runtime should be your product, not the agent framework.

Let the framework help with:
- model calls
- tool invocation
- subagents
- basic state passing

But put the critical Cloud Ops behavior in your runtime:
- policy
- approvals
- memory and artifacts
- verifier
- eventing
- replay
- scoped execution
- blast-radius control

That runtime layer becomes both the moat and the safety boundary.
