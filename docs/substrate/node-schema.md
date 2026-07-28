# Substrate: Node Schema

The canonical YAML schema for a substrate node. This schema is the **contract** between the substrate module and any consumer (learner OS, visualization, agents).

For the conceptual model behind these fields, see [`node-concept.md`](node-concept.md).

---

## File Layout

Each node is one YAML file. The directory structure mirrors the taxonomy:

```
library/substrate/nodes/
├── 02-arts-and-humanities/
│   ├── _domain.yaml                          ← depth 0 node
│   ├── 0231-philosophy-and-ethics/
│   │   ├── _discipline.yaml                  ← depth 1 node
│   │   ├── ethics/
│   │   │   ├── _field.yaml                   ← depth 2 node
│   │   │   ├── consequentialism.yaml         ← depth 3 node
│   │   │   ├── deontology.yaml
│   │   │   └── virtue-ethics.yaml
│   │   └── ...
│   └── ...
├── 06-information-and-communication-technologies/
│   ├── _domain.yaml
│   ├── 0613-software-and-applications/
│   │   ├── ai-engineering/
│   │   │   ├── _field.yaml
│   │   │   ├── rag-and-retrieval.yaml
│   │   │   ├── rag-and-retrieval/
│   │   │   │   ├── chunking-strategies.yaml  ← depth 4
│   │   │   │   └── reranking.yaml
│   │   │   └── ...
└── ...
```

A node `_domain.yaml`, `_discipline.yaml`, `_field.yaml` etc. lives at each container level. Leaf nodes are flat files. Nesting comes from filesystem structure, but the canonical structural relationship is the `parents` / `children` field — the filesystem is just an ergonomic mirror.

References, contributors, and eras live in their own directories so they can be reused across nodes:

```
library/substrate/refs/
├── books/
│   └── kleppmann-2017-ddia.yaml
├── papers/
│   └── lewis-2020-rag.yaml
├── primers/
│   └── rag-and-retrieval.yaml          ← lives next to existing primer markdown
└── labs/
    └── basic-rag-lab.yaml

library/substrate/contributors/
├── people/
│   └── patrick-lewis.yaml
└── orgs/
    └── facebook-ai-research.yaml
```

---

## Node Schema (Full)

```yaml
# library/substrate/nodes/06-.../ai-engineering/rag-and-retrieval.yaml

# ──────────────── Identity ────────────────
id: ai-engineering.rag-and-retrieval         # globally unique, stable, human-readable
schema_version: "1.0"                        # contract version this node conforms to
content_hash: "sha256:..."                   # auto-computed, used for federation diffing

# ──────────────── External crosswalks ────────────────
external_ids:
  isced_f: "0613"                            # Software and applications development
  openalex: "C2522767166"                    # OpenAlex concept ID
  wikidata: "Q63143830"                      # Wikidata QID
  lcsh: "sh85118936"                         # Library of Congress Subject Heading
  acm_ccs: "10010147.10010178.10010187"      # ACM Computing Classification System
  # mesh: null                               # Medical subject heading (not applicable)
  # gnd: null                                # German authority file (not applicable)

# ──────────────── Surface ────────────────
title: "Retrieval-Augmented Generation"
aliases: ["RAG", "retrieval-augmented LLMs"]
one_liner: "Inject external context into LLM prompts at inference time to ground outputs in current, verifiable sources."
why_it_matters: |
  RAG is the dominant pattern for adapting LLMs to domain-specific or
  up-to-date information without retraining. Without it, every model
  is trapped in its training cutoff and ungrounded in your own data.

# ──────────────── Position in the world ────────────────
parents:                                     # taxonomic parents (DAG, can be multiple)
  - ai-engineering.knowledge-and-retrieval
  - information-retrieval.modern-search
children:
  - ai-engineering.rag-and-retrieval.chunking-strategies
  - ai-engineering.rag-and-retrieval.hybrid-search
  - ai-engineering.rag-and-retrieval.reranking
  - ai-engineering.rag-and-retrieval.evaluation
related:                                     # sideways links (discovery hints)
  - ai-engineering.embeddings-engineering
  - ai-engineering.context-and-prompt-engineering
  - ai-engineering.evaluation-and-testing
  - ai-engineering.fine-tuning-and-training

# ──────────────── Pedagogical structure ────────────────
prerequisites:                               # nodes you should understand first
  - id: ai-engineering.embeddings-engineering
    why: "Retrieval depends on vector representations of text"
    strength: required                       # required | recommended | helpful
  - id: ai-engineering.context-and-prompt-engineering
    why: "RAG is fundamentally about controlled prompt assembly"
    strength: required

outcomes:                                    # what you can do after this node
  - "Choose between RAG, fine-tuning, and long-context for a given problem"
  - "Design a chunking strategy for a specific corpus"
  - "Evaluate retrieval quality independently of generation quality"
  - "Identify when to add reranking, hybrid search, or query rewriting"

# ──────────────── Substantive metadata ────────────────
contributors:                                # references to contributor schema by id
  - id: patrick-lewis
    contribution: "Original RAG paper, 2020"
    weight: foundational
  - id: douwe-kiela
    contribution: "RAG follow-on work at FAIR"
    weight: foundational
  - id: omar-khattab
    contribution: "ColBERT, late-interaction retrieval"
    weight: significant

eras:                                        # time periods of important contributions
  - start: 2020
    end: 2022
    label: "Foundational RAG (Lewis et al., FAIR-era retrieval-augmented LMs)"
  - start: 2023
    end: 2024
    label: "Production RAG patterns emerge (LlamaIndex, LangChain, vector DBs mature)"
  - start: 2025
    end: null
    label: "Agentic RAG and hybrid retrieval mainstream; long-context erodes naive RAG"

canonical_refs:                              # references to ref schema by id
  - id: paper:lewis-2020-rag
    weight: foundational                     # foundational | significant | shelf | practice | optional
    note: "The original paper."
  - id: paper:khattab-2020-colbert
    weight: significant
    note: "Late-interaction retrieval; underpins modern reranking."
  - id: book:rag-handbook-2025
    weight: shelf                            # ← will appear on the bookshelf renderer
    note: "Most current end-to-end practitioner reference."
  - id: primer:rag-and-retrieval
    weight: foundational
    note: "Internal primer; entry point."
  - id: lab:basic-rag-lab
    weight: practice
    note: "Hands-on minimal RAG implementation."

# ──────────────── Pedagogical paths ────────────────
syllabus:
  minimal_competence:                        # smallest path to "can make decisions"
    - { ref: primer:rag-and-retrieval,        kind: read, time_min: 30 }
    - { ref: paper:lewis-2020-rag,            kind: read, time_min: 60 }
    - { ref: lab:basic-rag-lab,               kind: do,   time_min: 120 }
    estimated_total_min: 210

  going_deep:                                # extended path for depth
    - { ref: paper:khattab-2020-colbert,      kind: read, time_min: 90 }
    - { ref: book:rag-handbook-2025,          kind: read, time_min: 600,  optional_chapters: [1,2,3,5,8] }
    - { ref: lab:advanced-rag-eval-lab,       kind: do,   time_min: 240 }

  by_subtopic:                               # delegate to child nodes for specifics
    - { topic: chunking-strategies, route_to: ai-engineering.rag-and-retrieval.chunking-strategies }
    - { topic: reranking,           route_to: ai-engineering.rag-and-retrieval.reranking }

# ──────────────── Status and lifecycle ────────────────
tier: 2                                      # 1=Runtime, 2=Knowledge & Retrieval, 3=Quality & Safety, 4=Scaling
status: stable                               # draft | review | stable | deprecated
maturity_in_field: production                # nascent | emerging | production | mature
expected_decay_months: 12                    # when to revisit
last_updated: "2026-05-08"
last_reviewed_by: "wyn"

# ──────────────── Provenance ────────────────
generated_by: "human"                        # human | agent:<agent-id> | hybrid
review_history:
  - { reviewer: "wyn", date: "2026-05-08", action: "initial-author" }

# ──────────────── Tags ────────────────
tags: [retrieval, llm, knowledge-grounding, vector-search, in-context-learning]
```

---

## Reference Schema (Brief)

```yaml
# library/substrate/refs/papers/lewis-2020-rag.yaml
id: paper:lewis-2020-rag
kind: paper                                  # paper | book | primer | lab | video | course | post
schema_version: "1.0"

title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks"
authors: [patrick-lewis, ethan-perez, ...]   # contributor IDs
year: 2020
venue: "NeurIPS 2020"

identifiers:
  doi: "10.48550/arXiv.2005.11401"
  arxiv: "2005.11401"
  isbn: null
  openalex_work: "W3034224111"

url: "https://arxiv.org/abs/2005.11401"
archive_url: "https://web.archive.org/web/.../arxiv.org/abs/2005.11401"

abstract: "..."
why_canonical: "First paper to formalize retrieval-augmented generation as an architecture."
read_time_min: 60
difficulty: advanced                         # intro | working | advanced | research
license: "open"
```

---

## Contributor Schema (Brief)

```yaml
# library/substrate/contributors/people/patrick-lewis.yaml
id: patrick-lewis
kind: person                                 # person | org | community
schema_version: "1.0"

name: "Patrick Lewis"
external_ids:
  orcid: "0000-0001-2345-6789"
  wikidata: "Q105789012"
  viaf: null
  google_scholar: "..."
affiliations:
  - { org: cohere, role: "Research Scientist", from: 2022, to: null }
  - { org: facebook-ai-research, role: "Research Scientist", from: 2019, to: 2022 }
contributions:                               # references to substrate nodes
  - { node: ai-engineering.rag-and-retrieval, weight: foundational }
```

---

## Edge Schema (Optional Materialization)

Edges are normally embedded in node files (`prerequisites`, `parents`, `related`). For graph-traversal performance, an index can be materialized:

```yaml
# library/substrate/indexes/edges.yaml (auto-generated)
- { from: ai-engineering.rag-and-retrieval, to: ai-engineering.embeddings-engineering, kind: prerequisite, strength: required }
- { from: ai-engineering.rag-and-retrieval, to: ai-engineering.knowledge-and-retrieval, kind: parent }
```

Materialization is a build step. The source of truth is the node file.

---

## Validation

A node is valid if:

- All `id` fields are unique and follow the dotted-discipline convention
- All references in `parents`, `children`, `related`, `prerequisites`, `contributors`, `canonical_refs`, `syllabus.*` resolve to existing entities
- The DAG has no cycles in `parents` or `prerequisites`
- Required fields per depth are present (depth 2+ requires `prerequisites` and `outcomes`)
- `schema_version` matches a known contract version
- `weight` values come from the allowed enum

A JSON Schema spec lives in `contract/schema/substrate-node.schema.json` (to be generated from this design).

---

## Open Questions to Resolve

- Should `eras` be derived from `contributors[].contribution` dates, or first-class?
- Should `weight: shelf` be a separate field, or computed from a curation flag elsewhere?
- How do we represent **competing schools of thought** within a node (e.g., "frequentist vs. Bayesian" inside Statistics)?
- Should `syllabus.minimal_competence` allow conditional branches based on learner background?

These will be resolved as the pilot exercises the schema.
