---
type: decision
title: "Decision Record: Portfolio Analysis Harness"
status: review
written: 2026-04-08
decision_status: proposed
reviews: []
---
# Decision Record: Portfolio Analysis Harness

Status: proposed for `learning-fleet` portfolio-analysis design
Date: 2026-04-08

## Context
- `learning-fleet` already accepted a visible harness contract in `visible-agent-harness.md`: no silent context loss, explicit verification before completion, append-only events, replayability, and visible policy gates.
- Stock and portfolio analysis adds domain-specific failure modes that a generic harness does not solve on its own: stale market data, inconsistent point-in-time views, unsupported claims about securities, recommendation creep, and compliance leakage.
- Multi-agent coordination can help when the work naturally splits across independent domains such as market data, fundamentals, news, risk, and mandate checks. It can also make the system slower, more expensive, and harder to audit if the agent boundaries are poorly chosen.
- In this domain, the most important architectural distinction is between language work and financial computation. LLMs are useful for decomposition, retrieval, summarization, comparison, and explanation. They should not be the system of record for numeric or policy-sensitive outputs.

## Options Considered
### 1. Single generalist analysis agent
- Pros: simplest runtime, lowest coordination overhead, easiest to prototype.
- Cons: mixes retrieval, reasoning, policy interpretation, and synthesis in one opaque context; weak separation between narrative and quantitative truth.

### 2. Decentralized swarm of peer agents
- Pros: flexible collaboration and multiple perspectives.
- Cons: poor debuggability, high communication overhead, emergent behavior, and weak auditability for a regulated domain.

### 3. Hub-and-spoke fleet with deterministic analytics services
- Pros: clear control plane, specialist boundaries, parallelizable research, better replay and audit, and hard separation between LLM explanation and deterministic finance calculations.
- Cons: more infrastructure, more schemas, and greater orchestration complexity than a single agent.

## Decision
- `learning-fleet` will use a `hub-and-spoke` portfolio-analysis fleet rather than a swarm.
- The orchestrator is a control-plane agent only. It may decompose work, route to specialists, enforce budgets and policy, request approvals, collect results, and trigger verification. It must not perform domain analysis or invent portfolio metrics itself.
- Portfolio math, constraint checks, risk analytics, optimization, and other numeric or policy-sensitive calculations must be delegated to deterministic services or tools and treated as the source of truth.
- Every specialist result must carry explicit financial provenance, including `as_of_timestamp`, source/vendor, symbol or instrument mapping, adjustment policy, and freshness/confidence metadata.
- Final answers must distinguish `fact`, `model_estimate`, and `judgment` so the user can see what is measured, inferred, or interpreted.

## v1 Fleet Shape
- `OrchestratorAgent`: plans the run, selects specialists, manages fan-out/fan-in, applies budgets, and assembles the final response from verified outputs.
- `MarketDataAgent`: retrieves price history, benchmark series, volume, and corporate-action-aware market data.
- `FundamentalsAgent`: retrieves filings, estimates, ratios, capital structure details, and valuation inputs.
- `NewsEventsAgent`: summarizes earnings commentary, guidance changes, macro events, and company-specific catalysts from approved sources.
- `PortfolioRiskAgent`: calls deterministic analytics services for exposures, concentration, correlation, drawdown, scenario stress, factor risk, and constraint breaches.
- `ComplianceSuitabilityAgent`: checks mandate, client or product restrictions, region-specific policy rules, concentration limits, restricted lists, and language restrictions for recommendations.
- `VerifierAgent`: checks evidence coverage, time alignment, numeric consistency against deterministic outputs, and scope compliance before completion.

## Service Design Implications
- The primary runtime is a service, not a human-first CLI.
- The top-level unit of work is a `run` with explicit metadata: objective, portfolio or universe scope, benchmark, analysis mode, user or tenant identity, budgets, policy mode, and output format.
- Subagent calls should use agent-as-tool delegation so the orchestrator remains in control and receives structured results.
- Parallel fan-out is appropriate for independent research lanes such as market data, fundamentals, and news. Risk and compliance checks should run on the merged result set or on deterministic inputs derived from it.

## Portfolio-Specific Guardrails
- Separate `analysis` from `action`. Analysis and recommendation generation may be automated within policy limits, but order generation, trade instruction, or execution requests must cross a stricter approval boundary.
- Treat external financial content as untrusted input. Filings, broker notes, transcripts, and web content can contain adversarial or misleading instructions when retrieved into context.
- Require evidence for every material claim about a security, portfolio, benchmark, exposure, or mandate.
- Do not allow the synthesis layer to override deterministic analytics outputs. If the narrative disagrees with the numbers, the verifier must fail the run.
- Force point-in-time consistency checks across specialist outputs before final synthesis.
- Record what recommendation scope the system was allowed to use, such as descriptive analysis only, ranked options, or policy-approved recommendations.

## Acceptance Criteria
- No final response may contain uncited material claims about a stock, portfolio, benchmark, or mandate.
- No final response may present LLM-generated numeric estimates as if they were deterministic portfolio analytics.
- Every specialist output must record `as_of_timestamp`, source, mapping basis, and freshness metadata.
- Verification must confirm that quoted metrics match deterministic services and that inputs are time-aligned within the configured freshness policy.
- The harness must log the full execution tree: orchestration decisions, specialist calls, tool calls, approvals, policy outcomes, verification results, and final synthesis.
- The harness must expose when data is stale, missing, estimated, or outside policy, rather than silently filling gaps.
- The final response schema must clearly separate facts, estimates, judgments, and open risks.

## Failure Modes To Design Against
- False consensus: several agents independently repeat the same flawed upstream source.
- Narrative over math: the synthesis sounds plausible but conflicts with deterministic portfolio analytics.
- Stale-data coherence: subagents are internally correct but use incompatible timestamps.
- Recommendation creep: an analysis workflow drifts into prescriptive advice or trade intent without the right policy tier.
- Compliance leakage: one agent uses restricted data, language, or recommendation scope that should have been blocked.

## Consequences
- This design favors auditability, financial provenance, and policy enforcement over minimal implementation effort.
- The orchestrator stays simple, but the deterministic analytics and verification surfaces become first-class parts of the architecture.
- The system should be easier to govern and debug than a swarm, but it will require disciplined schemas and explicit tool contracts from the start.