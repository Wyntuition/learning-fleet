# LLM Seams in the System

This document enumerates **every place in the system where LLM analysis is appropriate**, why, and what 2026-era capability makes it tractable. The complementary list — where deterministic logic is better — is also included.

The goal: be deliberate about LLM use. LLMs are the strategic unlock for this system, but they are also the most expensive, most variable, and least debuggable layer. Use them where they're *necessary* or *clearly valuable*; skip them where deterministic logic wins.

---

## North star: library structure and format

For **Library Builder**, the primary LLM job is not "run a fleet." It is **generate (and judge) knowledge artifacts that match the library contract**:

- Templates and schemas from [`LEARNING-STRATEGY.md`](../../LEARNING-STRATEGY.md) and Zod contracts are **deterministic**
- Filling them with good research synthesis, opinionated prose, cross-links, and depth is the **LLM seam**
- Tool-using agents exist only where work is open-ended (search / fetch / multi-step maintain)

**Spend order (wire models in this order):**

1. **Writer** — research brief + style guide + sister primers → outline + primer/lab/brief in correct format
2. **Reviewer (LLM-as-judge)** — draft vs style guide, voice, citation coverage, overlap (after deterministic section checks)
3. **Research synthesize** — fetched sources → typed `ResearchBrief` YAML
4. **Maintain refresh prose** — stale/impacted node → proposed diff
5. **Substrate field fill** — from accepted content → `one_liner`, outcomes, prereqs, syllabus, shelf weights
6. **Learner-facing LLMs** — fuzzy goals, tutor, explain-it-back — only after the library loop is good

**Learn Path v1 uses no LLM** (preset goals, topo path, mark, thin viz). See [ADR 0005](decisions/0005-learn-path-is-v1.md). Stage shapes: [ADR 0006](decisions/0006-library-builder-agent-stages.md).

---

## Library content generation (primers, labs, briefs)

These seams are the heart of growing the library. They sit *before* substrate enrichment when authoring new markdown.

| # | Seam | LLM role | Verdict | Notes |
|---|---|---|---|---|
| L1 | Outline / section plan | 10–12 sections answering practitioner questions | **Necessary** | Structured output; style guide as system prompt |
| L2 | Primer / lab / brief / summary draft | Full prose in fixed template | **Necessary** | Single structured write from research brief; Writer stage |
| L3 | Cross-links and sister primers | Insert relative links to existing library | Valuable | Needs library index in context |
| L4 | Format / voice / overlap review | Critique vs style guide + library | **Necessary** | LLM-as-judge; deterministic checks run first |
| L5 | Research brief synthesis | Sources → typed `ResearchBrief` | **Necessary** | After tool fetch; not freeform chat |
| L6 | Refresh / patch draft | Propose markdown or node field updates | **Necessary** | Maintain stage output |

Deterministic around these seams: schema validation, "has Anti-Patterns / Key References sections?", path/index updates, proposal file I/O, human approve-before-merge.

---

## Verdict Categories

- **Necessary** — the seam is only possible because of modern LLMs. Pre-LLM equivalents either don't exist or were dramatically worse (manual curation, keyword search, Likert surveys).
- **Valuable** — the seam existed before LLMs but is dramatically better with them. LLMs add quality, not capability.
- **Skip** — deterministic logic wins. Don't add an LLM here.

---

## Substrate Authoring

| # | Seam | LLM role | Verdict | 2026 unlock |
|---|---|---|---|---|
| 1 | Generate factual fields (`contributors`, `eras`, `aliases`, `external_ids`) | Research from sources + draft | Valuable | Tool use (web search, OpenAlex/arXiv APIs) |
| 2 | Suggest `canonical_refs` with rankings | Surface, score, rank candidates | Valuable | Long-context (compare many sources) |
| 3 | Draft `one_liner` and `why_it_matters` | Generate punchy framing | Valuable | Structured output |
| 4 | Suggest `prerequisites` | Read primer + neighbors, infer dependencies | **Necessary** | Long-context (whole discipline as context) |
| 5 | Suggest `outcomes` | Generate "what you can do after" framings | Valuable | Structured output |
| 6 | Draft `syllabus.minimal_competence` | Order refs into minimal path | Valuable | Long-context |
| 7 | Cross-link `related` | Find sideways neighbors via similarity | Valuable | Embeddings |
| 8 | Duplicate detection | Identify two nodes covering same ground | Valuable | Embeddings |
| 9 | Quality review (weak refs, thin syllabi, voice drift) | Critique against rubric | **Necessary** | LLM-as-judge |
| 10 | Choose `weight: shelf` refs for bookshelf | Curate the ~5–15 core books per discipline | Valuable | Long-context |

## Substrate Maintenance (Library Builder)

| # | Seam | LLM role | Verdict | 2026 unlock |
|---|---|---|---|---|
| 11 | Drift detection — flag nodes impacted by new papers | Read paper, name affected nodes | **Necessary** | Long-context + tool use |
| 12 | Refresh proposal — draft updates for stale nodes | Generate diff against current node | **Necessary** | Agentic loop (multi-step research) |
| 13 | Crosswalk drift detection | Skip — deterministic diff; LLM only for ambiguous mappings | Skip | — |
| 14 | Multi-source synthesis (combine N papers into a node update) | Read all, write integrated update | **Necessary** | Long-context (5 papers ≈ 200k tokens) |

## Learner OS

Learner LLM seams are **deferred until after Library Builder content seams (L1–L6) are wired**. Learn Path v1 needs none of these.

| # | Seam | LLM role | Verdict | 2026 unlock |
|---|---|---|---|---|
| 15 | **Goal interpretation** — fuzzy NL goal → substrate node IDs | Map English description to node set | **Necessary** (later) | Long-context (whole substrate as context) |
| 16 | **Conversational assessment** — estimate competence via dialog | Replace Likert questionnaire with conversation | **Necessary** (later) | Long-context + multi-turn |
| 17 | **"Explain it back" judging** — score user's explanation vs. canonical | Per-node mastery validation | **Necessary** (later) | LLM-as-judge |
| 18 | Repo / docs scan | Read code/docs, map to substrate nodes | **Necessary** (later) | Tool use + structured output |
| 19 | Job-description parsing — JD → substrate goal set | Extract required competencies | **Necessary** (later) | Structured output |
| 20 | **Personalized artifact generation** — custom primer / lab tuned to learner level | Bespoke content per gap | **Necessary** (later) | Long-context + structured output |
| 21 | **Tutor agent** — conversational Q&A grounded in substrate refs | RAG-over-substrate at runtime | **Necessary** (later) | RAG over substrate |
| 22 | Feedback synthesis — read plan ratings + notes, propose substrate edits | Pattern-match across qualitative feedback | Valuable | Long-context |

## Plan Generator (the loop)

The plan generator is **not one LLM call**. It's a pipeline with three seams.

```
[fuzzy NL goal]
       │
       ▼
   ┌──────────────────────────┐
   │ Seam #23: GOAL INTERP    │  ← LLM (Necessary)
   │ NL goal → node IDs       │     long-context, substrate as context
   └──────────────────────────┘
       │
       ▼
   ┌──────────────────────────┐
   │ Seam #24: ROUTE COMPUTE  │  ← Deterministic
   │ topo-sort over prereqs   │     (the substrate IS the curriculum)
   └──────────────────────────┘
       │
       ▼
   ┌──────────────────────────┐
   │ Seam #25: PLAN RENDER    │  ← LLM (Valuable)
   │ route → YAML plan w/     │     structured output
   │ time + "why this next"   │
   └──────────────────────────┘
       │
       ▼
[plan.yaml + executable steps]
```

| # | Seam | LLM role | Verdict | 2026 unlock |
|---|---|---|---|---|
| 23 | Goal interpretation (entry) | NL goal → substrate node set | **Necessary** | Long-context |
| 24 | Route computation | Topological sort of prereqs | **Skip — deterministic** | — |
| 25 | Plan rendering | Route → YAML plan with time + "why this next" | Valuable | Structured output |
| 26 | Adaptive re-planning mid-stream | Re-route when learner says "skip this" or "I already know X" | **Necessary** | Long-context (sees state + remaining plan) |

## Visualization

| # | Seam | LLM role | Verdict | 2026 unlock |
|---|---|---|---|---|
| 27 | Bookshelf section labels and ordering | Generate readable labels; suggest L→R when ambiguous | Valuable | Long-context |
| 28 | Hover cards (custom blurb per book per learner) | Personalize "why this book matters to you" | Valuable | Long-context + learner state |

## Infrastructure (deterministic, no LLM)

| # | Seam | Why no LLM |
|---|---|---|
| 29 | Schema validation | JSON Schema is correct, fast, deterministic |
| 30 | DAG cycle detection | Standard graph algorithm |
| 31 | Content hashing | SHA-256 |
| 32 | Token cost accounting | Arithmetic |
| 33 | Crosswalk ID lookup | Direct API call to OpenAlex/Wikidata |
| 34 | File I/O, CLI dispatch | Standard library |
| 35 | State mutations (mark read, mark stale) | Direct YAML write |
| 36 | Set arithmetic for gap calculation | `goal_nodes - learner_state.read_nodes = gap_nodes` |

---

## The "Only Possible Because of LLMs" Set

Ten seams are flagged **Necessary**. Together they define the system's strategic edge:

| # | Seam | Pre-LLM alternative | What's now unlocked |
|---|---|---|---|
| 4 | Prereq suggestion | Author memorizes/looks up | Substrate authoring scales |
| 9 | Quality review | Human-only review | Substrate hygiene becomes continuous |
| 11/12/14 | Drift detection + refresh + multi-source synthesis | Manual quarterly review | **Substrate is a living artifact** |
| 15/23 | Goal interpretation | Topic checkboxes | Users describe goals in plain English |
| 16 | Conversational assessment | Likert questionnaires | Onboarding is a conversation; far higher signal per minute |
| 17 | "Explain it back" | Self-rated confidence | Real mastery checks |
| 18 | Repo/docs scan | Manual review or keyword counts | Inferred competence from your actual artifacts |
| 20 | Personalized artifact generation | One-size-fits-all primers | **The library has infinite depth on demand** |
| 21 | Tutor agent grounded in substrate | Static FAQ or general LLM with hallucinations | Conversational answers with hard provenance |
| 26 | Adaptive re-planning | Re-questionnaire | Plans stay live and respond to mid-stream input |

The other "Valuable" seams are quality multipliers — they make the system better but are not the strategic differentiator.

---

## 2026-Era Capabilities Used

These are the underlying technical capabilities that make the seam map possible. Each unlock is a "now possible" that wasn't true 2 years ago.

| Capability | Used by seams | Why now |
|---|---|---|
| **Long-context (M-token windows)** | 4, 6, 9, 14, 15, 16, 20, 22, 23, 26, 27, 28 | Pass entire substrate (or a discipline subset) as a single LLM context. No RAG-chunking needed for substrate-as-context. |
| **Structured output** | 1, 3, 5, 18, 19, 20, 25 | Native YAML/JSON generation with schema constraints. No parsing failures. |
| **Tool use** | 1, 11, 12, 18 | Agents fetch primary sources directly (arXiv, Semantic Scholar, OpenAlex) instead of hallucinating from training data. |
| **Agentic loops** | 11, 12, 14 | Substrate maintenance becomes autonomous: read → analyze → propose → review (human or LLM gate). |
| **LLM-as-judge** | 9, 17 | Critic LLMs evaluate node quality and learner explanations against rubrics. |
| **Embeddings** | 7, 8 | Cosine similarity over node summaries finds related/duplicate nodes cheaply. |
| **RAG over substrate** | 21 | Substrate IS the retrieval set for tutor agents. Hard grounding in canonical refs. |
| **MCP (Model Context Protocol)** | (future) | Substrate becomes a standard tool other agents query. Not in pilot. |
| **Multi-agent orchestration** | (future) | Specialized agents (scout, curator, editor, reviewer) for substrate maintenance. Not in pilot. |
| **Multimodal** | (future) | Read screenshots of papers, generate bookshelf graphics, ingest video lectures. Not in pilot. |

---

## Pilot Subset

For the Thinnest Viable End-to-End pilot (see [ADR 0003](decisions/0003-pilot-scope-ai-engineering.md)), these seams are wired up:

**Substrate authoring (bootstrap from existing primers, see [`../substrate/bootstrap.md`](../substrate/bootstrap.md)):**
- #1 factual fields, #2 canonical refs, #3 surface text, #4 prereqs, #5 outcomes, #6 syllabus, #10 shelf curation

**Substrate maintenance (the cutting-edge loop):**
- #11 drift detection (scheduled weekly), #12 refresh proposal, #13 crosswalk drift (scheduled monthly)

**Plan generator:**
- #23 goal interpretation, #24 deterministic routing, #25 plan rendering

**Total: 12 seams active in pilot**, 16 deferred.

### Default-Off Seams (Summary)

Per the seam configuration ([`seam-configuration.md`](seam-configuration.md)), these otherwise-Valuable seams are explicitly **off-by-default**:

| Seam | Verdict | Why off-by-default |
|---|---|---|
| #7 `authoring.related_links` | Valuable | Embedding-based; can be noisy. Opt-in for periodic enrichment. |
| #8 `authoring.duplicate_detection` | Valuable | Periodic hygiene job, not per-node. |
| #9 `authoring.quality_review` | Necessary at scale | Premature when you're personally reviewing every node. Enable when scaling. |
| #14 `maintenance.multi_source_synthesis` | Necessary | Enable when multiple new papers per node accumulate. |
| #16 `learner.conversational_assessment` | Necessary | Requires conversation surface; not in pilot. |
| #17 `learner.explain_back` | Necessary | Requires assessment surface; not in pilot. |
| #18 `learner.repo_scan` | Necessary | Opt-in per learner. |
| #19 `learner.jd_parsing` | Necessary | Per-use feature. |
| #20 `learner.personalized_artifact` | Necessary | Per-request generation. |
| #21 `learner.tutor_agent` | Necessary | Requires tutor Q&A surface; not in pilot. |
| #22 `learner.feedback_synthesis` | Valuable | Enable after pilot accumulates feedback data. |
| #26 `plan.adaptive_replan` | Necessary | Pilot v2. |
| #27 `viz.section_labels` | Valuable | Visualization seam; defer until bookshelf renderer ships. |
| #28 `viz.hover_cards` | Valuable | Visualization seam; defer until bookshelf renderer ships. |

The pilot capability bets are **long-context + structured output + tool use / agentic loops**:

- **Long-context** powers seams that pass substrate-as-context (goal interp, prereq inference, plan rendering, drift detection).
- **Structured output** ensures every LLM-produced artifact (node, plan, learner state) is schema-valid.
- **Tool use / agentic loops** powers maintenance — agents that fetch papers, compare to nodes, draft updates.

Defer RAG-over-substrate, MCP, multimodal, multi-agent orchestration to post-pilot phases.

---

## Operating Discipline Around LLM Seams

For every seam where an LLM runs in production, the system must:

1. **Log the prompt + model + cost** (via the token-cost instrumentation, see ADR 0003)
2. **Treat output as untrusted** — validate against schema, run sanity checks, gate substrate writes through human review
3. **Allow override** — every LLM-generated field is editable by a human, with provenance preserved (`generated_by: agent:<id>`, `review_history: [...]`)
4. **Have a regression eval** — at least one example of "good output" stored as a golden set; prompt changes get evaluated against goldens before merging

This applies even during pilot. Skipping (1) means we have no economics data. Skipping (2)/(3) means substrate quality silently degrades. Skipping (4) means we can't change prompts safely.

---

## Open Questions

- Should #16 (conversational assessment) replace the questionnaire entirely, or be optional alongside it?
- Should #21 (tutor agent) be a separate runtime, or wrapped into the plan-execution CLI?
- Should multi-agent orchestration (scout/curator/editor/reviewer) be the v3 substrate-maintenance architecture, or is single-agent-with-tools sufficient?
- For #20 (personalized artifact generation), do generated artifacts get persisted as substrate refs (with `generated_by: agent`), or are they ephemeral per-learner outputs?

These resolve in subsequent design rounds.
