# ADR 0005: Learn Path Is v1

- **Status**: Accepted
- **Date**: 2026-07-28
- **Deciders**: wyn

---

## Context

The repo had rich design for substrate, agent fleet, learner OS, and bookshelf. Shipping all at once delays user value. Seed AI engineering primers already exist.

## Decision

**v1 = Learn Path:** preset goals → deterministic ordered path through hand-seeded substrate nodes → local progress (`unread` / `reading` / `read` / `practiced`) → thin HTML/SVG map. **No LLM or agents in v1.**

Release ladder: v1.1 Library Builder author, v1.2 Maintain agent, v1.3 interactive bookshelf.

## Consequences

- First CLI/commands optimize for learners, not library authors
- Substrate v1 schema is minimal (id, title, tier, prerequisites, primer path)
- Fuzzy NL goals and tutor agents stay deferred
