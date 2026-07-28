# Substrate Bootstrap (Cold Start)

The substrate maintenance loop ([`llm-seams.md`](../architecture/llm-seams.md) seams #11/12/14) acts on **existing nodes**. This raises a chicken-and-egg question: where do the first nodes come from?

This document specifies the cold-start strategy for the pilot and the general pattern for activating any new discipline.

---

## The Cold-Start Question

For maintenance to find drift, the substrate must already have nodes that *can* drift. So the first nodes have to come from somewhere else. Three options:

| Option | Description | Trade-off |
|---|---|---|
| (a) **Hand-author seed** | Author writes 5–8 seed nodes from scratch with seam assists | Slow; high quality; you understand every node |
| (b) **Agent-generated cold start** | Agentic loop reads external sources (existing primers, OpenAlex, papers) and generates the initial node set | Fast; quality variable; review burden high |
| (c) **Ingest existing primers** | Existing primer markdown files (`library/agent-systems/*.md`) become substrate node skeletons via a one-shot ingestion job; agent enriches each with crosswalks, refs, contributors, eras | Best of both — quality content already exists; agent fills the structural gaps |

**Decision: (c) for the pilot.** You already have ~15 AI engineering primers. They become the cold start. This is the dog-food path: your existing content *is* the substrate's first generation.

---

## Pilot Bootstrap Sequence

### Step 1 — Inventory existing primers

```bash
learning-fleet bootstrap inventory --discipline ai-engineering
```

Walks `library/agent-systems/`, lists each primer file, proposes a substrate `id` based on filename, prints a draft mapping table for review.

Example output:

```
library/agent-systems/rag-and-retrieval.md           → ai-engineering.rag-and-retrieval
library/agent-systems/embeddings-engineering.md      → ai-engineering.embeddings-engineering
library/agent-systems/evaluation-and-testing.md      → ai-engineering.evaluation-and-testing
library/agent-systems/safety-guardrails-and-governance.md
                                                      → ai-engineering.safety-guardrails-and-governance
... (10 more)
```

You confirm or edit the mapping. Saved to `config/bootstrap/ai-engineering.yaml`.

### Step 2 — Generate skeleton nodes

```bash
learning-fleet bootstrap generate --discipline ai-engineering --depth-cap 4
```

For each primer in the mapping:
- Create a `substrate-node.yaml` with `id`, `title`, `parents` (depth 2 = AI Engineering field), `tier` (from primer's section in your existing tier structure)
- Run **only** these seams (everything else off):
  - `authoring.factual_fields` (#1) — extract `contributors`, `eras`, `aliases`, `external_ids` from the primer body and external lookups
  - `authoring.canonical_refs` (#2) — pull the primer's References section + look up DOIs, ISBNs
  - `authoring.surface_text` (#3) — `one_liner` and `why_it_matters` from the primer's intro
  - `authoring.prerequisites` (#4) — read primer + sister primers, infer prereqs
  - `authoring.outcomes` (#5) — extract outcomes from primer's structure
  - `authoring.syllabus` (#6) — the primer itself becomes the foundational ref; sister primers are in `going_deep`
  - `authoring.shelf_curation` (#10) — pick the ~5–10 books from canonical_refs to mark `weight: shelf`

All nodes start at `status: draft`, `generated_by: hybrid`.

### Step 3 — Review and promote

```bash
learning-fleet bootstrap review --discipline ai-engineering
```

Interactive CLI walks each draft node:
- Show generated content
- You edit fields as needed (especially `prerequisites`, `outcomes`, `syllabus.minimal_competence`)
- Promote to `status: stable` once satisfied
- Flag for revision otherwise

This is the human-curation gate. Pedagogical fields are the product; you own them.

### Step 4 — Add depth-4 subtopics (selective)

For nodes where depth-4 is meaningful (e.g., `rag-and-retrieval.chunking-strategies`, `rag-and-retrieval.reranking`), generate child nodes via the same authoring loop. These do *not* come from existing primers; they're agent-generated from external sources, with the parent node's primer as anchor context.

Aim for ~3–5 depth-4 nodes per depth-3 topic that warrants it. Total ~30–50 depth-4 nodes for the pilot.

### Step 5 — Maintenance loop activates

Once the discipline has nodes, the maintenance loop (seams #11/12) begins running on its schedule:

- Weekly: `maintenance.drift_detection` reads recent arXiv/conference papers tagged with the discipline's OpenAlex concept IDs, compares paper abstracts against substrate node summaries, flags candidates.
- On-trigger: `maintenance.refresh_proposal` reads each flagged paper + the affected node, drafts a proposed update.
- You review proposals via `learning-fleet maintenance review`.

Pilot maintenance is **deliberately small**: 1–3 candidate updates per week. The point is to exercise the loop end-to-end, not to keep up with the literature firehose.

---

## Bootstrap vs. Maintenance — Why Both in Pilot

The earlier framing distinguished pilot (no maintenance, just authoring) from v3 (maintenance becomes real). Reconsidered:

- **Maintenance is the strategic differentiator** — substrate as a living artifact is the core 2026-era promise.
- **Cold-start (bootstrap) and maintenance are two distinct loops** — they don't conflict; they sequence.
- Pilot exercises both: bootstrap once, then maintenance kicks in within days against the bootstrapped nodes.
- Cost is bounded: bootstrap is a one-shot ~1–2 hour run with cost cap; maintenance is weekly with `cost_cap_usd` per invocation.
- Surfacing maintenance issues during pilot is the whole point — better to find them now with 15 nodes than later with 1500.

This is captured in the updated [ADR 0003](../architecture/decisions/0003-pilot-scope-ai-engineering.md).

---

## Bootstrap Pattern for Other Disciplines (v2+)

For disciplines without existing primers (everything except AI engineering at v2 start), the bootstrap pattern is option (b) **agent-generated cold start**, with rules:

1. **Depth 0–1 hand-curated.** ISCED-F + your taste; ~80–120 nodes; one weekend.
2. **Depth 2 selectively imported from OpenAlex.** Pull L2 concepts under each ISCED-F discipline you want to activate.
3. **Depth 3 agent-generated from canonical sources.** For each L2 concept, agent searches OpenAlex / library catalogs / well-known textbook indexes for the discipline; drafts node; you review.
4. **Depth 4+ on-demand.** Same as pilot.

Cost-cap each per-discipline bootstrap. Enable `authoring.quality_review` (#9) for non-pilot disciplines since you can't personally judge every domain (e.g., music theory, ethics).

---

## What "Done" Looks Like for Cold Start

A discipline is "bootstrapped" when:

- ✅ Depth 0–1 nodes exist for it (or it inherits from existing depth-0 ISCED-F)
- ✅ At least one depth-3 node has `status: stable` with full pedagogical fields populated
- ✅ The discipline's bookshelf renders (even if sparsely)
- ✅ `maintenance.drift_detection` is scheduled and has run at least once
- ✅ The learner OS can generate a plan that routes through nodes in this discipline

For the pilot (AI engineering), all five must be true before pilot is considered "loop closed."
