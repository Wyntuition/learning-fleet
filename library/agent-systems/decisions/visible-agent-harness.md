---
type: decision
title: "Decision Record: Visible Agent Harness"
status: review
written: 2026-04-07
decision_status: accepted
reviews: []
---
# Decision Record: Visible Agent Harness

Status: accepted for `learning-fleet` v0.2 planning
Date: 2026-04-07

## Context
- `learning-fleet` v0.2 explicitly wants a "very small, readable agentic harness" that the team can inspect and trust.
- The core failure mode to avoid is not just model error. It is harness opacity: silent compaction, silent truncation, success-without-verification, and missing replay data.
- Full access to raw chain-of-thought is not a realistic requirement across providers. The practical target is full operational visibility into runtime state.

## Evidence
- Verified from this library: the existing primers already require visible compaction, verification before exit, audit trails, replayable sessions, and debug affordances.
- Verified from public OpenCode docs: `Build`/`Plan` agents, explicit subagents, configurable prompts/models/permissions, `AGENTS.md` support, and documented share controls are all public and inspectable.
- Verified from public OpenCode docs: hidden internal agents for compaction, title, and summary still exist, so OpenCode is more open than a closed vendor harness but not totally "nothing hidden."
- Partially verified from public commentary: claims about leaked Claude Code internals point in a plausible direction, but the available public evidence was not strong enough to treat every quoted claim as proven fact.

## Options Considered
### 1. Closed vendor harness
- Pros: mature UX, strong model integration, fast time to use.
- Cons: weak inspectability, hard-to-audit context policy, uncertain verification policy, and no durable guarantee that runtime behavior matches user-visible controls.

### 2. OpenCode as the harness
- Pros: open source, configurable agents and permissions, better visibility into agent types and sharing behavior, useful as a benchmark implementation.
- Cons: still includes hidden internal system agents and still depends on what the upstream runtime chooses to surface.

### 3. Custom observability-first harness for `learning-fleet`
- Pros: exact control over context policy, verification policy, event logging, CLI behavior, and replay format.
- Cons: more implementation work and less out-of-the-box polish.

## Decision
- `learning-fleet` will adopt a visible harness contract and judge any runtime against it.
- The preferred direction is a small custom harness, potentially borrowing ideas from OpenCode, rather than trusting a closed vendor harness as the execution boundary.
- OpenCode should be treated as a reference point for openness and configurability, not as an assumed final answer.

## Acceptance Criteria
- No silent context loss. Any compaction, summarization, or dropped history must be logged and shown to the operator.
- No silent file truncation. Large reads must report boundaries, offsets, and omitted ranges explicitly.
- No success without verification evidence. Completion requires a recorded verification step or an explicit note that verification was skipped and why.
- Every turn must produce append-only events for prompt assembly, tool calls, approvals, verification, and final outcome.
- Every session must be replayable with token and cost accounting.
- Policy gates must be visible: what was blocked, what was approved, and under which rule.
- The harness may summarize decisions, but it must not promise hidden reasoning text that the provider does not actually expose.

## CLI Requirements
- Human progress, debug logs, approvals, and trace notices go to `stderr`.
- Machine-readable results go to `stdout`, with a stable `--json` mode.
- `--debug` must surface prompt assembly, context utilization, tool I/O summaries, verification results, and compaction events.
- Exit codes must distinguish success, usage error, and execution failure.
- A `doctor` command must expose resolved config, environment checks, and trace/log locations with secrets masked.

## Consequences
- This choice optimizes for trust, debuggability, and governance over convenience.
- It also creates a durable evaluation rubric: any candidate harness, including OpenCode, can be tested against the same visibility contract before adoption.
