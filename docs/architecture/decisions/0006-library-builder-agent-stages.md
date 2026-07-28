# ADR 0006: Agent Stages In Library Builder

- **Status**: Accepted
- **Date**: 2026-07-28
- **Deciders**: wyn

---

## Context

The Library Builder PRD (formerly Learning Agent Fleet) describes Orchestrator, Researcher, Writer, Reviewer, and Librarian. Not every role needs a tool-using agent loop.

## Decision

| Stage | Shape |
|-------|--------|
| Orchestrator | Fixed code pipeline |
| Researcher | Tool-using **agent** (search / fetch / synthesize) |
| Writer | Single structured LLM call |
| Reviewer | Deterministic checks + one LLM-as-judge call |
| Librarian | Deterministic indexes / metadata / stale-by-date |
| Maintain | Tool-using **agent** (scan → impact → proposals) |

No multi-agent orchestrator product. Shared thin agent runtime serves Research and Maintain only (v1.1+).

## Consequences

- Typed research brief is the contract between Research and Writer
- Human review before library writes in pilot
- Learn Path v1 ships without this runtime
