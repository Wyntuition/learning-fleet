# ADR 0004: TypeScript + Bun + Workspaces + Mid-Level Agent Runtime

- **Status**: Accepted
- **Date**: 2026-05-19
- **Deciders**: wyn

---

## Context

The pilot needs an implementation stack. Decisions cluster around:

1. **Language** — Python, TypeScript, Rust, mixed
2. **Runtime** — Node, Bun, Deno
3. **Agent framework approach** — roll your own, mid-level, full framework (LangGraph, Pydantic-AI, Mastra)
4. **Repo layout** — flat `src/`, workspaces, separate code repo

Constraints:
- Project values commit to **agentic engineering as a learning vehicle** (see `principles.md` §1) — implies avoiding heavy frameworks that abstract away the agent loop.
- ADR 0001 sets the two-module-one-contract split; the layout must enforce it.
- Eventual bookshelf UI will be web; sibling-language continuity matters.

---

## Decision

| Sub-decision | Choice |
|---|---|
| Language | **TypeScript** |
| Runtime | **Bun** |
| Agent approach | **Mid-level**: model SDK directly + own thin agent loop + own trace/eval/cost infrastructure |
| Repo layout | **All in this repo**, workspaces under `packages/`, with strict dependency direction enforced |
| Validation library | **Zod**, with JSON Schema emitted to `/contract/schema/` |
| Lint/format | **Biome** |
| Test runner | **Bun test** |

---

## Rationale

### Why TypeScript

- Same language as the eventual web bookshelf UI; no polyglot tax for the visual layer.
- Strong type system makes domain modeling explicit (Zod-derived types flowing through every layer).
- Anthropic, OpenAI, and Google SDKs all have first-class TS bindings.
- Paper API ecosystem (arXiv, OpenAlex) is simple enough to call directly via native fetch — no Python-specific advantage.

### Why Bun (not Node)

- Already in user's stack (agent-lab uses Bun).
- Built-in TypeScript, test runner, SQLite, native fetch — fewer dependencies, faster DX.
- Compatible with Node libraries when needed.
- Faster cold start matters for CLI ergonomics.

### Why Mid-Level Agent Runtime

- Project value (`principles.md` §1) says build the agent loop yourself to learn it.
- Heavy frameworks (LangGraph, Mastra) impose state-management abstractions that you may not need and definitely won't understand without first building one yourself.
- Rolling completely raw is also wasteful — model SDKs handle tool-use protocols, token counting, streaming. Use those.
- Sweet spot: SDK direct + ~300–500 lines of your own loop infrastructure for tracing, cost, retries, validation.
- If/when you adopt a framework later, you'll *understand* it instead of being trapped by it.

### Why Workspaces

- Architectural boundaries (ADR 0001) become build-system-enforced, not convention-enforced.
- Per-package `tsconfig.json` allows strictness gradients.
- Future extraction of `substrate` as its own repo (for public-good scenario) is a `bun publish` away.
- TypeScript project references give incremental builds without per-package CI complexity.

### Why Zod As Schema Source Of Truth

- Single source for runtime validation, TypeScript types, and JSON Schema output.
- `zod-to-json-schema` emits the language-agnostic contract for `/contract/schema/`.
- LLM structured-output (Anthropic tool-use, OpenAI structured outputs) consumes the JSON Schema directly.
- No schema-drift between TS types and JSON validation.

### Why Biome (not eslint + prettier)

- Single tool for lint + format.
- Substantially faster.
- Sane defaults; less config overhead.

### Why Bun Test (not Vitest)

- Already part of Bun; no extra dependency.
- Fast cold start.
- If we hit limitations, Vitest is a 1-day migration.

---

## Consequences

### Positive

- Architectural boundaries enforced by the build system, not by reviewer attention.
- Schema source of truth in one place (Zod), with derived TS types and JSON Schema.
- Agent runtime is owned code — understand every line.
- Polyglot path open (Python/Rust packages can be added later as siblings; contract stays the boundary).
- DX is fast (Bun + Biome + Bun test).

### Negative

- ~30 min of workspace setup vs. flat `src/`.
- Bun's ecosystem is younger than Node's; occasionally a library has Node-only assumptions. Mitigation: Bun's Node compat layer covers most cases; report bugs upstream.
- Rolling own agent loop means rebuilding things LangGraph already solves (parallel tool calls, branching, human-in-loop pauses). Mitigation: those are post-pilot needs; build them when needed and you'll understand why they exist.
- Mid-level approach means cost/trace/eval infrastructure is on you. Mitigation: this is the learning value.

### Migration Path

- If TypeScript becomes a liability (e.g., a specific Python-only library matters), add a Python package as a sibling. The contract (JSON Schema in `/contract/schema/`) is language-agnostic.
- If Bun proves insufficient, swap to Node — Bun is largely a drop-in for TypeScript projects.
- If the mid-level loop becomes a bottleneck, adopt LangGraph or similar in a follow-up ADR. The agent runtime package isolates the swap surface.

---

## Counter-Argument Considered

> Rolling your own agent loop reinvents wheels. LangGraph handles state, branching, retries, human-in-loop, parallel tool calls. You'll either rebuild all of that or migrate later.

**Response:** Per principle #1, the rebuilding *is* the goal. And rolling your own first means understanding what LangGraph solves and why — preventing the worse failure mode of being trapped by abstractions you didn't choose. The pilot needs a single-trigger agent; advanced patterns are deferred until the use case demands them.

---

## Related

- [ADR 0001](0001-one-repo-two-modules.md) — two-module-one-contract boundary that the workspace layout enforces
- [`../repo-layout.md`](../repo-layout.md) — detailed layout, package responsibilities, dependency graph
- [`../maintenance-agent.md`](../maintenance-agent.md) — the agent runtime's first consumer
- [`../seam-configuration.md`](../seam-configuration.md) — config the runtime loads
- [`../../principles.md`](../../principles.md) — the project values, especially §1 (agentic engineering as learning vehicle)
