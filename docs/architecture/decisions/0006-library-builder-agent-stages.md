# ADR 0006: Agent Stages In Library Builder

- **Status**: Accepted
- **Date**: 2026-07-28
- **Deciders**: wyn

---

## Context

The Library Builder PRD (formerly Learning Agent Fleet) describes Orchestrator, Researcher, Writer, Reviewer, and Librarian. Not every role needs a tool-using agent loop.

The highest-value LLM work in Library Builder is **producing content in the correct structure and format** (style guide + artifact schemas), not multi-agent orchestration.

## Decision

| Stage | Shape |
|-------|--------|
| Orchestrator | Fixed code pipeline |
| Researcher | Tool-using **agent** (search / fetch) + LLM **synthesize** → typed research brief |
| Writer | Single structured LLM call: brief + [`LEARNING-STRATEGY.md`](../../../LEARNING-STRATEGY.md) → outline + draft in template |
| Reviewer | Deterministic section checks + one LLM-as-judge call (voice, citations, overlap) |
| Librarian | Deterministic indexes / metadata / stale-by-date |
| Maintain | Tool-using **agent** (scan → impact → proposals); LLM drafts refresh prose |

No multi-agent orchestrator product. Shared thin agent runtime serves Research and Maintain tool loops only.

**LLM spend order:** Writer → Reviewer judge → Research synthesize → Maintain refresh → substrate field fill → learner-facing LLMs last. Full seam map: [`../llm-seams.md`](../llm-seams.md) (north star + L1–L6).

## Consequences

- Typed research brief is the contract between Research and Writer
- Templates/schemas stay code-owned; LLMs fill them
- Human review before library writes in pilot
- Learn Path v1 ships without this runtime ([ADR 0005](0005-learn-path-is-v1.md))
- Current `author` CLI may emit skeleton drafts until Writer LLM is wired; plumbing is intentional
