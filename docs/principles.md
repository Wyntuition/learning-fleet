# Project Principles

These are the cross-cutting values that shape design decisions in the Learning Fleet. They are not implementation details — they are the *why* behind many of the design choices captured in ADRs and module docs.

When in doubt, reach for these.

---

## 1. Library, Learner Loop, And Visual Orientation First

The product is learning software over a growing library. Agents are how **Library Builder** earns quality at research and maintain — not the reason the project exists.

This has design consequences:

- **Ship Learn Path first** — goal → path → mark progress → thin map, with no LLM required. See [ADR 0005](architecture/decisions/0005-learn-path-is-v1.md).
- **Use agents where the work is open-ended and tool-dependent** — Research and Maintain are tool-using loops; Writer/Reviewer/Librarian are single-shot or deterministic. See [ADR 0006](architecture/decisions/0006-library-builder-agent-stages.md).
- **Instrument agent seams heavily** when they exist — traces, cost caps, replay. See [`architecture/maintenance-agent.md`](architecture/maintenance-agent.md).
- **Treat tools as first-class** — stable signatures, structured I/O, tested independently of the agent.
- **Visualization is a learning pillar** — orientation, self-location, and goal compression need a map, not only a CLI list.

---

## 2. Deliberate LLM Use At Every Seam

LLMs are powerful, expensive, and variable. Use them where they're *necessary* or *clearly valuable*; skip them where deterministic logic wins. See [`architecture/llm-seams.md`](architecture/llm-seams.md) for the full map.

- Every LLM seam has a verdict: **necessary**, **valuable**, or **skip**.
- Every seam is **configurable per job** (enabled / model / cost cap / schedule / review-required). See [`architecture/seam-configuration.md`](architecture/seam-configuration.md).
- Defaults reflect the verdict map; opt-in for noisy or feature-gated seams.
- Every LLM call logs prompt, model, tokens, cost, and field group. No untracked spend.

The principle: **be deliberate.** Don't add an LLM because it's fashionable; don't skip one when it's the only way.

---

## 3. Designed-For-Open Even If Private

The substrate may become a public good (see [`substrate/public-good.md`](substrate/public-good.md)). The decision to open is downstream and uncertain. The decision to *not foreclose opening* is upstream and cheap.

Design consequences:

- **Stable, human-readable, dotted IDs** for every node (`ai-engineering.rag-and-retrieval`), not opaque integers.
- **Crosswalk IDs reserved on every entity** (`external_ids` block). Most fields are `null` initially; reserving the shape costs nothing.
- **Content hashes and schema versions** on every node. Federation needs reproducibility.
- **Provenance fields** (`generated_by`, `review_history`) populated even when only one human reviews.
- **Permissive licensing posture** — schema and content licensed to permit future open-sourcing without re-permissioning.

Doing these now is near-free; doing them later is a painful migration.

---

## 4. Ruthless Minimalism In Pilot

The pilot must close one end-to-end loop. Every layer is built to the **thinnest version that lets the next layer exist**. See [ADR 0003](architecture/decisions/0003-pilot-scope-ai-engineering.md).

- One discipline (AI engineering)
- ~15 bootstrap nodes + selective depth-4
- One profile, one state file
- Single-prompt plan generator (with deterministic routing middle)
- CLI-only execution surface
- Markdown-file review surface for proposals
- Thin HTML/SVG viz with Learn Path; interactive bookshelf is v1.3; no tutor agent in v1

When scope creeps, the answer is "defer to v2," not "stretch the pilot."

---

## 5. Schema Before Code, Validation Always

The substrate / learner-OS / plan / proposal artifacts are **the contract**. Schemas precede code.

- Author the JSON Schema, then write code that produces/consumes it.
- Every persisted artifact validates against its schema before write.
- LLM-produced outputs go through structured-output / constrained-decoding to avoid parse failures.
- Schema versioning is semver; bumping requires either migration or compatibility shim.

This prevents the worst class of pilot bug: silent data drift.

---

## 6. Observable Over Clever

A simpler thing you can see is better than a clever thing you can't.

- Trace files are append-only JSONL — `tail -f` works.
- CLI commands print what they did, not just succeed silently.
- Proposals are markdown files in a directory — your editor is the review UI.
- No magic. No daemons in pilot. No background processes you forgot about.

You should be able to explain everything the system did in the last hour by reading flat files. If you can't, the design is too clever.

---

## 7. Human-In-The-Loop By Default, Lift Gates Deliberately

Pilot human review is on for every substrate write, every proposal, every plan rating. As the system earns trust, individual review gates can lift — but each lift is a deliberate change to seam config, not a drift.

- `review_required: true` is the default for any write seam.
- Lifting a gate is a config-versioned change with a rationale in the commit.
- Auto-applied changes always preserve provenance (`generated_by`, `applied_by: auto`, `applied_at`).
- A "panic mode" config can re-enable all gates instantly.

Trust is built incrementally. The architecture supports that.

---

## 8. Existing Content Is The Starting Point

The substrate doesn't begin empty. Existing primers, libraries, references, and notes are **the cold start**. See [`substrate/bootstrap.md`](substrate/bootstrap.md).

This applies broadly:

- Existing AI-engineering primers seed the substrate.
- Existing fleet PRDs inform the maintenance agent design.
- Existing learner-management plan informs the learner-OS module.

Don't rebuild from scratch what already exists. Migrate it, structure it, extend it.

---

## How These Principles Compose

Together, these principles describe a system that is:

- Centered on library + learner + viz (Principle 1), with deliberate LLM/agent use at each seam (2)
- Designed for federation and openness from day one (3), even while shipping a personal pilot (4)
- Schema-driven and validated (5), and operationally observable (6)
- Human-gated until earned (7), bootstrapped from what you already have (8)

When two principles conflict in a specific decision, capture the conflict and the resolution in an ADR.
