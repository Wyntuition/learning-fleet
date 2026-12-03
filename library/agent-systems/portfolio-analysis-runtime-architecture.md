---
type: design-note
title: Portfolio Analysis Runtime Architecture
status: review
written: 2026-05-06
reviews: []
---
# Portfolio Analysis Runtime Architecture

This document captures a practical runtime architecture for a domain-expert stock and portfolio analysis fleet. The central principle is the same as in Cloud Ops: do not bury policy, memory policy, recommendation scope, or verification semantics inside prompts alone or tie them too tightly to one vendor SDK. Put those concerns in your own runtime layer, and use an agent framework underneath it.

## Core Position
For a serious portfolio-analysis system:
- the framework is an execution engine
- the runtime is the control plane
- deterministic financial systems are the source of truth
- the verifier is the completion gate

The most important design choice is that finance-specific behavior should live in the harness and runtime layer, not only in prompts or specialist definitions.

## Recommended Stack
If building this today, the stack would look like:
- `Core orchestration runtime`: `LangGraph` or another explicit stateful workflow runtime
- `Control plane`: your own code for policy, approvals, run state, verifier gating, recommendation scope, and event logging
- `Tool layer`: `MCP` servers or tightly scoped adapters for market data, filings, news, risk systems, and compliance systems
- `Memory and artifact layer`: your own artifact store and retrieval rules, not framework chat history
- `Domain pack`: portfolio-analysis specialists, evidence schemas, verifier rules, recommendation-scope policy, and evaluation packs

```mermaid
flowchart TD
    client[UserOrSystem] --> runApi[RunAPI]
    runApi --> workflow[WorkflowRuntime]
    workflow --> orchestrator[Orchestrator]
    orchestrator --> specialists[PortfolioSpecialists]
    orchestrator --> verifier[Verifier]
    orchestrator --> policy[PolicyEngine]
    orchestrator --> eventStore[EventStore]
    orchestrator --> stateStore[StateStore]
    orchestrator --> artifactStore[ArtifactStore]
    specialists --> toolGateway[ToolGatewayOrMCP]
    verifier --> toolGateway
    toolGateway --> finance[FinanceSystems]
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
- verifier phases
- specialist routing
- controlled recommendation boundaries

Wrap it with your own runtime services:
- `PolicyEngine`
- `EventStore`
- `ReplayAndAudit`
- `ArtifactStore`
- `RunAPI`
- `RecommendationScopeService`

Why it fits finance:
- analysis needs explicit evidence collection
- recommendation scope must be enforceable
- verification must be separate from synthesis
- different specialist lanes need clean boundaries

### Strong Alternative: `Temporal` Plus Agent Layer
If your priority is operational durability, long-running reviews, and explicit workflow semantics, a workflow engine such as `Temporal` is also a strong fit.

In that model:
- `Temporal` owns workflow state and long-running execution
- agent calls are activities or workflow steps
- approvals are signals
- tools are activities
- memory and artifacts live outside prompts
- verification is a first-class workflow stage

This is especially strong for:
- long-running research flows
- committee-style review processes
- approval-gated recommendation workflows
- asynchronous evidence gathering

### Provider-Native SDKs
You can use:
- `Anthropic Agent SDK`
- `OpenAI Agents SDK`
- `Google ADK`

Use them as execution engines inside your runtime, not as the place where finance-critical policy lives.

They are useful for:
- model and tool orchestration
- subagents
- provider-native control surfaces

They are not the right place to centralize:
- recommendation-scope logic
- suitability rules
- mandate constraints
- replay model
- evidence verification semantics

## Where Each Concern Should Live

### `Policy Rules`
Put policy in a separate engine or service, not inside prompts.

Examples:
- can this user receive recommendations or only descriptive analysis?
- can this output mention portfolio actions?
- does this client or product tier allow tailored suggestions?
- is this security restricted?
- are there jurisdiction-specific language or suitability rules?

Implementation options:
- custom policy service
- rules in code with versioned configuration
- external policy engine

### `Memory`
Do not rely on framework conversation history as your memory architecture.

Split memory into:
- `working context`: what the model sees right now
- `artifacts`: evidence bundles, filings extracts, news summaries, risk reports, compliance outputs
- `retrieval memory`: mandate references, taxonomies, prior analyses, source metadata, benchmark definitions
- `session state`: run state, recommendation scope, pending approvals, prior verifier outcomes

For portfolio analysis, the highest-value memory usually includes:
- instrument and benchmark mappings
- point-in-time source metadata
- evidence bundles with timestamps
- mandate and policy references
- prior verifier outcomes

### `Approval Logic`
Put approval in the runtime control plane.

The agent may propose:
- descriptive analysis
- ranked options
- recommendation candidates
- rebalance hypotheses

The runtime decides:
- `allow`
- `require_approval`
- `deny`

### `Verification`
Put verification in a dedicated runtime stage.

The verifier should check:
- every material claim has evidence
- numerical claims match deterministic finance systems
- timestamps and freshness rules are satisfied
- recommendation scope is within policy
- suitability and mandate checks passed
- unsupported forward-looking claims are not presented as facts

Use deterministic verification wherever possible.

### `Tool Permissions`
Put permissions in the runtime or tool gateway, not just in prompts.

Typical categories:
- read-only data tools
- research or summary tools
- risk analytics tools
- compliance tools
- blocked or high-risk action tools

## What The Stack Looks Like

### `RunAPI`
Owns:
- create run
- fetch status
- retrieve events
- approve or deny gated outputs
- cancel run
- retrieve replay

### `WorkflowRuntime`
Owns:
- execution graph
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
- recommendation-scope checks
- suitability rules
- mandate restrictions
- regional and product-tier rules

### `ArtifactStore`
Owns:
- evidence bundles
- filings extracts
- news bundles
- risk reports
- verification bundles

### `StateStore`
Owns:
- run state
- approvals
- recommendation mode
- retry status

### `ToolGateway` or `MCP`
Exposes:
- market data
- fundamentals and filings
- news and event sources
- risk analytics engines
- compliance and mandate systems

### `Verifier`
Owns:
- claim-to-evidence checks
- recommendation-scope checks
- deterministic numeric checks
- completion or escalation decisions

### `EventStore` and `Replay`
Own:
- append-only execution history
- policy and approval history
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
- but keep recommendation policy and verification outside the prompt layer from day one

## Domain Pack Design
Portfolio-analysis expertise should be baked into a domain pack layered on top of the core runtime.

A portfolio domain pack should define:
- specialist roster
- tool registry
- routing rules
- output schemas
- policy rules
- verifier rules
- memory sources
- evaluation suite

Example specialists:
- `MarketDataAgent`
- `FundamentalsAgent`
- `NewsEventsAgent`
- `PortfolioRiskAgent`
- `ComplianceSuitabilityAgent`
- `VerifierAgent`

```mermaid
flowchart LR
    domainPack[PortfolioDomainPack] --> specialists[Specialists]
    domainPack --> tools[ToolRegistry]
    domainPack --> routing[RoutingRules]
    domainPack --> schemas[OutputSchemas]
    domainPack --> policy[PolicyRules]
    domainPack --> verifier[VerifierRules]
    domainPack --> memory[MemorySources]
    domainPack --> evals[EvalSuite]
```

## Strongest Advice
For stock and portfolio analysis, the runtime should be your product, not the agent framework.

Let the framework help with:
- model calls
- tool invocation
- subagents
- basic state passing

But put the critical portfolio-analysis behavior in your runtime:
- policy
- recommendation scope
- memory and artifacts
- verifier
- eventing
- replay
- suitability boundaries
- evidence enforcement

That runtime layer becomes both the moat and the safety boundary.
