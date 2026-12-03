---
type: decision
title: "Decision Record: DevOps and Cloud Ops Harness"
status: review
written: 2026-04-08
decision_status: proposed
reviews: []
---
# Decision Record: DevOps and Cloud Ops Harness

Status: proposed for `learning-fleet` DevOps and Cloud Ops design
Date: 2026-04-08

## Context
- `learning-fleet` already accepted a visible harness contract in `visible-agent-harness.md`: no silent context loss, explicit verification before completion, append-only events, replayability, and visible policy gates.
- DevOps and Cloud Ops add domain-specific failure modes that a generic harness does not solve on its own: unsafe infrastructure changes, misleading deployment narratives, stale topology views, hidden blast radius, approval-after-execution, and weak rollback discipline.
- Multi-agent coordination can help when the work naturally splits across independent domains such as infrastructure inventory, observability, deployment planning, policy validation, and incident diagnosis. It can also increase coordination cost and incident risk if the fleet is allowed to improvise or act without a strict control plane.
- In this domain, the most important architectural distinction is between language work and infrastructure truth. LLMs are useful for decomposition, summarization, diagnosis hypotheses, change explanation, and runbook assembly. They should not be the system of record for actual infrastructure state, deployment status, policy compliance, or rollback safety.

## Options Considered
### 1. Single generalist ops agent
- Pros: simplest runtime, fastest prototype, lowest coordination overhead.
- Cons: mixes diagnosis, change planning, approval logic, execution, and synthesis in one opaque context; weak separation between narrative and actual control-plane state.

### 2. Decentralized swarm of peer agents
- Pros: flexible collaboration and multiple perspectives during investigations.
- Cons: poor debuggability, high communication overhead, emergent behavior, and unacceptable governance for production infrastructure changes.

### 3. Hub-and-spoke fleet with deterministic infrastructure control surfaces
- Pros: clear control plane, specialist boundaries, easier replay and audit, and hard separation between LLM reasoning and infrastructure truth from cloud APIs, IaC plans, policy engines, and observability backends.
- Cons: more infrastructure, more schemas, and greater orchestration complexity than a single agent.

## Decision
- `learning-fleet` will use a `hub-and-spoke` DevOps and Cloud Ops fleet rather than a swarm.
- The orchestrator is a control-plane agent only. It may decompose work, route to specialists, enforce budgets and policy, request approvals, collect results, and trigger verification. It must not perform infrastructure actions or invent environment state itself.
- Environment state, deployment status, policy compliance, drift detection, and rollback viability must be derived from deterministic services or tools and treated as the source of truth.
- Every specialist result must carry explicit operational provenance, including `as_of_timestamp`, account or project, region or cluster, environment, resource identifiers, source system, and freshness metadata.
- Final answers must distinguish `fact`, `inference`, `proposal`, and `approved_action` so the operator can see what is observed, interpreted, suggested, or actually authorized.

## v1 Fleet Shape
- `OrchestratorAgent`: plans the run, selects specialists, manages fan-out/fan-in, applies budgets and policy, and assembles the final response from verified outputs.
- `InventoryTopologyAgent`: retrieves resource inventory, service topology, environment metadata, ownership, and dependency relationships from approved systems.
- `ObservabilityIncidentAgent`: retrieves logs, metrics, traces, alerts, SLO state, and recent incidents from approved observability backends.
- `ChangePlanningAgent`: prepares change plans, deployment checklists, infrastructure diffs, and rollback candidates using deterministic planning tools such as IaC plan outputs.
- `PolicyComplianceAgent`: checks policy-as-code, environment restrictions, freeze windows, tenancy boundaries, approval requirements, and change-management rules.
- `ExecutionAgent`: performs approved infrastructure actions through tightly scoped deterministic tools with dry-run, plan, and rollback hooks.
- `VerifierAgent`: checks post-change state, deployment health, policy outcome, and rollback readiness before completion.

## Service Design Implications
- The primary runtime is a service, not a human-first CLI.
- The top-level unit of work is a `run` with explicit metadata: objective, environment, service or resource scope, tenant identity, risk tier, budgets, approval mode, change window, and output format.
- Subagent calls should use agent-as-tool delegation so the orchestrator remains in control and receives structured results.
- Parallel fan-out is appropriate for independent read lanes such as topology, observability, and policy lookup. Any mutating action must remain serialized behind policy evaluation and approval.
- Change execution should be represented as an explicit phase transition, not an incidental tool call embedded inside a research loop.

## DevOps-Specific Guardrails
- Separate `analysis`, `proposal`, and `execution`. The fleet may diagnose and propose a remediation plan, but execution must cross a stricter approval boundary before any side effects occur.
- Require deterministic previews before mutation: IaC plans, deployment diffs, dry-runs, or equivalent change previews must exist before execution is eligible for approval.
- Treat external operational content as untrusted input. Logs, dashboards, tickets, runbooks, chat transcripts, and web content can carry misleading or adversarial instructions when injected into context.
- Do not allow the synthesis layer to override cloud control-plane state, IaC plans, policy engines, or observability checks. If the narrative disagrees with those systems, the verifier must fail the run.
- Force blast-radius visibility before approval: affected environments, resources, accounts, clusters, services, and rollback dependencies must be explicit.
- Record what execution scope the system was allowed to use, such as read-only investigation, change proposal, staged execution, or policy-approved production action.
- Prefer reversible actions over irreversible ones, and require rollback metadata for any mutating production step.

## Acceptance Criteria
- No final response may contain uncited material claims about environment state, deployment success, incident cause, policy status, or rollback readiness.
- No mutating infrastructure action may occur without a recorded pre-execution policy decision and approval outcome when required.
- Every specialist output must record `as_of_timestamp`, environment, account or project, region or cluster, source system, and freshness metadata.
- Every eligible mutating action must include change-preview evidence such as a plan, diff, dry-run, or scoped impact summary before execution.
- Verification must confirm post-action state through deterministic sources such as cloud APIs, deployment controllers, policy engines, and observability checks.
- The harness must log the full execution tree: orchestration decisions, specialist calls, tool calls, approvals, policy outcomes, execution steps, verification results, and final synthesis.
- The harness must expose when data is stale, partial, inferred, or outside allowed scope, rather than silently filling gaps.
- The final response schema must clearly separate facts, inferences, proposals, approved actions, and residual risks.

## Failure Modes To Design Against
- Narrative over control-plane truth: the synthesis claims a deploy succeeded while the orchestrator never observed healthy replicas or passing checks.
- Hidden blast radius: a proposed change appears local but affects shared infrastructure, dependencies, or adjacent tenants.
- Approval-after-execution: the action occurs first and the audit trail merely records it afterward.
- Retry amplification: the fleet interprets a transient tool failure as a reasoning problem and escalates into repeated change attempts.
- Runbook cargo culting: the system applies a familiar remediation pattern without proving it matches the current incident or environment.
- Rollback theater: the system claims rollback is available without verifying artifacts, versions, or dependency compatibility.

## Consequences
- This design favors operational safety, auditability, and change governance over minimal implementation effort.
- The orchestrator stays simple, but the deterministic infrastructure interfaces and verification surfaces become first-class parts of the architecture.
- The system should be easier to govern and debug than a swarm, but it will require disciplined tool contracts, explicit approval policy, and strong environment scoping from the start.
