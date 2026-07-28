# PRD: Library Builder

> **Rename note (2026-07):** Formerly “Learning Agent Fleet.” This document describes the **Library Builder** subsystem (roadmap **v1.1+**). The first user-facing product is **Learn Path v1** (goal → path → progress → thin viz) with no agents required. Agent *roles* below map to a fixed pipeline: **Research** and **Maintain** are tool-using agent loops; Writer, Reviewer, and Librarian are single-shot LLM or deterministic stages. See [ADR 0006](docs/architecture/decisions/0006-library-builder-agent-stages.md).

## Overview

Library Builder researches, writes, curates, and maintains a knowledge library. It turns a vague coverage goal ("cover AI engineering") into a structured, cross-referenced library of primers, paper summaries, and decision records — then keeps it current.

The system starts simple: markdown files in a directory. The architecture is designed so storage and format can be swapped later without changing the coordination layer.

**Learn Path v1** lets users study existing libraries first. This PRD focuses on **growing and refreshing** those libraries (v1.1+). Learner state, recommendations, and practice remain in the learning-management / Learn Path surface.

Hands-on supplement: [Learning Agent Fleet Lab](prd-learning-agent-fleet-lab.md)
Future component plan: [Learning Management System Plan](plan-learning-management-system.md)

---

## Problem

Building a high-quality learning library is labor-intensive:

1. **Topic identification** requires broad research to find what you don't know you don't know
2. **Deep research** for each topic requires scanning dozens of sources, filtering noise, and synthesizing across papers, docs, and practitioner posts
3. **Consistent writing** at primer depth (400-600 lines, opinionated, current) takes 2-4 hours per topic for a human
4. **Cross-referencing** between documents requires holding the full library in your head
5. **Maintenance** — the field moves fast. Documents go stale within months. Nobody schedules the review.

A single AI agent can do pieces of this, but the full workflow benefits from specialization: a researcher agent works differently than a writer agent, which works differently than a reviewer agent. And the coordination between them — "research X, then write it, then review it against the existing library" — is a natural fit for a fleet.

---

## Users

- **Primary:** Individual engineers or small teams building expertise in a new domain
- **Secondary:** Engineering managers building onboarding libraries
- **Tertiary:** The agents themselves — the library becomes context for future agent work

---

## Core Concepts

### The Knowledge Library

A directory of markdown files organized by discipline and content type. The library is the persistent artifact. Agents come and go; the library accumulates.

Reference curriculum index: [AI Engineering Primer Library](library/agent-systems/README.md)

```
library/
├── README.md                          # Top-level index
├── LEARNING-STRATEGY.md               # Meta: how to use the fleet
├── <discipline>/
│   ├── README.md                      # Discipline index, TOC, dependency map
│   ├── <topic>.md                     # 400-600 line deep reference
│   ├── labs/
│   │   ├── <topic>-lab.md             # local-machine walkthroughs
│   │   └── ...
│   ├── summaries/
│   │   ├── <paper-or-report>.md       # 50-100 line paper distillation
│   │   └── ...
│   ├── briefs/
│   │   ├── <development>.md           # 20-50 line cutting-edge capture
│   │   └── ...
│   ├── decisions/
│   │   ├── <decision>.md              # ADR-style decision record
│   │   └── ...
│   └── playbooks/
│       ├── <procedure>.md             # Step-by-step operational guide
│       └── ...
└── .library.yaml                      # Library metadata (see §Storage)
```

### Content Types

The canonical artifact taxonomy lives in [LEARNING-STRATEGY.md](LEARNING-STRATEGY.md). The PRD only needs the fleet-specific view: when each artifact is triggered and which agents produce it.

| Type | Trigger | Agent Workflow | Output |
|------|---------|---------------|--------|
| **Primer** | User requests topic coverage, or gap analysis identifies missing topic | Researcher → Writer → Reviewer | 400-600 line `.md` |
| **Paper Summary** | User shares a paper URL, or Researcher discovers a key paper during primer research | Researcher → Writer | 50-100 line `.md` |
| **Cutting-Edge Brief** | Recent-developments watcher detects something significant | Researcher → Writer | 20-50 line `.md` |
| **Decision Record** | User faces a technical choice and wants structured analysis | Researcher → Writer → Reviewer | 30-60 line `.md` |
| **Playbook / Runbook** | User needs repeatable procedural guidance | Writer, optionally Reviewer | 30-150 line `.md` |
| **Lab** | A topic needs local-machine reinforcement | Writer | 100-250 line `.md` |

### Library-First Boundary

The fleet should produce artifacts that make future learning easier, but it should not manage the learner yet.

**In the library-generation system:**
- Topic maps, indexes, dependency maps, and suggested reading paths
- Primers, summaries, briefs, decisions, playbooks, runbooks, labs, glossaries, and comparison matrices
- Metadata that records source recency, prerequisites, related topics, and maintenance status
- Library health checks that identify stale documents, missing links, and uncovered topics

**Deferred to the learning-management system:**
- Learner profiles and self-assessments
- Tracking what a person has read, practiced, reviewed, retained, or skipped
- Personalized next-step recommendations based on learner state
- Spaced review, quizzes, progress dashboards, and team skill heatmaps

### The Style Guide

Every content type has a defined template (see companion doc: [LEARNING-STRATEGY.md](LEARNING-STRATEGY.md)). The style guide is injected into writer and reviewer agents as part of their system prompt. It is the source of truth for quality and consistency.

---

## The Agent Fleet

### Agent Roles

#### 1. Orchestrator

The coordinator. Receives user requests, breaks them into tasks, assigns work to specialist agents, tracks progress, and assembles final output.

**Responsibilities:**
- Parse user intent ("I want to learn about X" → identify content type, depth, related existing content)
- Check the existing library for overlap and gaps
- Create a work plan: which agents, in what order, with what inputs
- Monitor progress and handle failures (retry, reassign, escalate)
- Update the library index after new content is added

**Does NOT:** Research, write, or review content directly.

#### 2. Researcher

The investigator. Given a topic, finds the best current sources, extracts key facts and frameworks, and produces a structured research brief for the Writer.

**Responsibilities:**
- Web search for recent sources (configurable recency window, default 12 months)
- Source quality filtering: prefer primary research, official docs, recognized experts. Discard marketing, outdated content, derivative posts.
- Extract: key frameworks, comparison data, tool landscapes, benchmark numbers, anti-patterns, expert opinions
- Produce a structured research brief (not prose — structured data the Writer can consume)
- Flag when conflicting information is found across sources

**Tools needed:** Web search, URL fetch, PDF reading

**Output format:**
```yaml
topic: "Evaluation and Testing for AI Agents"
sources:
  - url: "..."
    title: "..."
    date: "2026-03-15"
    type: paper | docs | blog | report
    key_points:
      - "..."
    relevance: high | medium
frameworks:
  - name: "..."
    description: "..."
comparisons:
  - category: "Eval Frameworks"
    items: [...]
anti_patterns:
  - "..."
conflicts:
  - claim_a: "..."
    claim_b: "..."
    sources: [...]
```

#### 3. Writer

The author. Given a research brief and a style guide, produces a draft document in the correct format.

**Responsibilities:**
- Transform research briefs into prose following the style guide
- Maintain consistent voice across all documents in the library
- Add cross-references to existing library documents
- Include comparison tables, code examples, and diagrams where appropriate
- Produce glossary and references sections

**Inputs:** Research brief from Researcher, style guide, list of existing library documents (for cross-referencing)

**Does NOT:** Do its own research. Works only from the research brief. This separation ensures research quality is independently verifiable.

#### 4. Reviewer

The quality gate. Reads a draft against the style guide and existing library, produces a structured review with pass/fail and specific feedback.

**Responsibilities:**
- Check structural compliance (correct sections, formatting, length)
- Check voice consistency with existing primers
- Check for factual claims without citations
- Check for overlap with existing library content
- Check cross-references are valid and bidirectional
- Check glossary completeness (are there terms used but not defined?)
- Produce a structured review: pass/fail per criterion, specific line-level feedback

**Output format:**
```yaml
verdict: pass | revise
structural_compliance: pass | fail
voice_consistency: pass | fail
citation_coverage: pass | fail
overlap_check: pass | flag
cross_references: pass | incomplete
glossary: pass | missing_terms
feedback:
  - section: "III"
    issue: "Comparison table missing for embedding models"
    severity: must_fix | suggestion
  - ...
```

#### 5. Librarian

The curator. Maintains the library metadata, indexes, cross-references, and staleness tracking.

**Responsibilities:**
- Update `README.md` indexes when content is added or removed
- Track document metadata: creation date, last reviewed date, source recency
- Flag stale documents (references older than the configured threshold)
- Detect gaps: topics referenced in cross-links but not yet covered
- Generate library health reports

**Runs:** After every content addition (triggered by Orchestrator), and on a scheduled cadence for staleness checks.

### Agent Coordination Flow

```
User Request
     │
     ▼
┌──────────┐
│Orchestrat│──── check library for existing coverage
│   or     │──── determine content type and scope
└────┬─────┘
     │ assigns work
     ▼
┌──────────┐     research brief
│Researcher│─────────────────────┐
└──────────┘                     │
                                 ▼
                          ┌──────────┐     draft
                          │  Writer  │──────────┐
                          └──────────┘          │
                                                ▼
                                         ┌──────────┐
                                         │ Reviewer  │
                                         └─────┬─────┘
                                               │
                                    ┌──────────┴──────────┐
                                    │                     │
                                  pass                  revise
                                    │                     │
                                    ▼                     ▼
                             ┌──────────┐          Writer (with
                             │Librarian │          feedback)
                             └──────────┘          then re-review
                                    │
                                    ▼
                             Library updated
                             Index refreshed
                             User notified
```

### Revision Loop

The Writer-Reviewer loop runs a maximum of 3 iterations. If the Reviewer doesn't pass by iteration 3, the Orchestrator escalates to the user with the draft and review feedback, rather than looping indefinitely.

---

## Storage Layer

### Phase 1: Markdown Files (Now)

Plain markdown files in a git-tracked directory. This is the right starting point because:
- Human-readable and human-editable
- Version-controlled with full history
- Agent-readable without any special tooling
- Searchable with grep/ripgrep
- Renderable in any markdown viewer (GitHub, VS Code, Obsidian)
- Zero infrastructure dependencies

**Metadata** is stored in a `.library.yaml` file at the library root:

```yaml
library:
  name: "AI Engineering"
  created: "2026-04-03"
  style_guide: "LEARNING-STRATEGY.md"
  review_cadence: quarterly

documents:
  - id: "agentic-harness-engineering"
    path: "agent-systems/agentic-harness-engineering.md"
    title: "Agentic Harness Engineering"
    type: primer
    discipline: agent-systems
    created: "2026-04-03"
    updated: "2026-04-03"
    last_reviewed: "2026-04-03"
    source_recency: "2026-03"
    status: current
    tags: [runtime, orchestration, tools]
    prerequisites: ["model-selection", "context-engineering"]
    related:
      - "evaluation-and-testing"
      - "tool-use-and-approval"
    outputs:
      - "make architecture decisions about an agent harness"
      - "identify runtime anti-patterns"

  - id: "evaluation-and-testing"
    path: "agent-systems/evaluation-and-testing.md"
    title: "Evaluation and Testing"
    type: primer
    discipline: agent-systems
    created: "2026-04-03"
    updated: "2026-04-03"
    last_reviewed: "2026-04-03"
    source_recency: "2026-03"
    status: current
    tags: [quality, evals, testing]
    prerequisites: ["agentic-harness-engineering"]
    related:
      - "observability"
      - "safety-guardrails-and-governance"
    outputs:
      - "choose an eval strategy for an agent feature"
      - "separate regression tests from scenario evals"
```

### Structured Metadata and Document Structure

Adding more structure to the markdown library creates benefits before any database, semantic index, or learning-management layer exists.

**Benefits:**
- **Findability:** stable IDs, tags, disciplines, and content types make it easy to list, filter, and link documents without relying on filenames alone.
- **Generated indexes:** the Librarian can regenerate `README.md` files, topic maps, reading paths, and quick-reference tables from metadata instead of hand-maintained links.
- **Dependency mapping:** prerequisites and related-topic fields let the fleet show what to read first and identify topics that need their own primer.
- **Staleness management:** `source_recency`, `last_reviewed`, `status`, and review cadence fields let the system flag outdated guidance automatically.
- **Review quality:** reviewers can check whether a document satisfies declared outputs, cites enough sources, links to related topics, and matches the expected template for its type.
- **Agent context control:** agents can retrieve only the metadata, outline, or relevant sections they need instead of loading entire long primers.
- **Future indexing:** semantic search, knowledge graphs, and a later learning-management system can be derived from the same markdown and metadata without migration.

**Useful structure inside each markdown document:**
- YAML frontmatter with `id`, `title`, `type`, `discipline`, `status`, `tags`, `prerequisites`, `related`, `source_recency`, and `last_reviewed`
- A consistent section template per artifact type
- Stable heading IDs or predictable heading names
- A `Key References` section with source dates
- A `Glossary` section for primers and concept-heavy docs
- Explicit `What You Should Be Able To Do After Reading` bullets for primers and labs
- Explicit `Anti-Patterns` sections for practitioner-facing artifacts

The tradeoff is authoring overhead. v0.1 should use just enough metadata to power indexes, staleness checks, cross-references, and later migration. More structure should be added when it unlocks automation, not because the markdown should become a database too early.

### Phase 2: Indexed Markdown (Next)

Same markdown files, but with a local search index for semantic retrieval:
- Embed each document (and each section within documents) using a local embedding model
- Store embeddings in sqlite-vec or LanceDB alongside the markdown
- Enable queries like "what do we know about prompt injection?" that search across the full library
- The index is derived from the markdown files — files remain the source of truth

### Phase 3: Structured Knowledge Graph (Future)

Extract entities and relationships from primers into a knowledge graph:
- Concepts, tools, frameworks, anti-patterns as nodes
- "is-used-by", "depends-on", "supersedes", "conflicts-with" as edges
- Enables queries like "what tools does RAG depend on that we haven't written about?"
- The graph is derived from the markdown files — files remain the source of truth

### Abstraction Principle

The storage layer is behind an interface. Agents interact with the library through a set of operations, not directly with the storage:

```typescript
interface KnowledgeLibrary {
  // Read
  list(filter?: { type?: ContentType; discipline?: string; tags?: string[] }): DocumentMeta[]
  read(path: string): Document
  search(query: string, options?: { semantic?: boolean; limit?: number }): SearchResult[]

  // Write
  add(path: string, content: string, meta: DocumentMeta): void
  update(path: string, content: string, meta?: Partial<DocumentMeta>): void
  remove(path: string): void

  // Library health
  staleDocuments(maxAge: Duration): DocumentMeta[]
  gaps(): string[]  // topics referenced but not covered
  healthReport(): LibraryHealth
}
```

Phase 1 implements this with filesystem operations. Phase 2 adds semantic search. Phase 3 adds graph queries. The agent code doesn't change.

---

## User Interactions

### Request Types

| User Says | Fleet Does |
|-----------|-----------|
| "I want to learn about X" | Orchestrator identifies if X is a discipline (→ full library) or a topic (→ single primer). Dispatches accordingly. |
| "Summarize this paper: [URL]" | Researcher fetches and extracts. Writer produces a paper summary. Librarian files it. |
| "What's new in [topic] since the primer was written?" | Researcher scans for developments since `source_recency` date. Writer produces briefs for anything significant. |
| "I need to decide between A and B for [problem]" | Researcher investigates both options. Writer produces a decision record with recommendation. |
| "How do I [procedure]?" | Writer checks if a primer covers it. If yes, produces a playbook from the primer. If no, triggers Researcher first. |
| "Review the library for staleness" | Librarian scans all documents, flags stale ones. Orchestrator queues Researcher → Writer updates for flagged docs. |
| "Add [discipline] to the library" | Orchestrator runs the full discipline identification flow (LEARNING-STRATEGY.md §II), then queues primers in parallel batches. |
| "Generate a reading path for [goal]" | Librarian and Writer use document metadata, prerequisites, and the discipline index to produce a non-personalized path through the library. |
| "Check for recent developments" | Fleet scans configured sources, scores relevance against the library topics, then writes short updates into `recent-developments/` or flags primers for review. |

### Output Modes

- **Interactive** — the fleet streams progress and asks clarifying questions as it works
- **Batch** — the user submits a request and comes back later to a completed library update
- **Scheduled** — staleness checks and brief generation run on a cadence without user prompting

---

## MVP Scope

### In Scope (v0.1)

- Single-discipline primer generation (the current flow, automated)
- Paper summary generation from a URL
- Library indexing and README generation
- Markdown file storage with `.library.yaml` metadata
- Orchestrator, Researcher, Writer, Reviewer, Librarian as distinct agent roles
- Style guide injection into Writer and Reviewer
- The Writer-Reviewer revision loop (max 3 iterations)
- CLI interface (user runs a command, fleet produces files)

### Out of Scope (v0.1)

- Semantic search index (Phase 2)
- Knowledge graph (Phase 3)
- Scheduled staleness monitoring
- Cutting-edge brief generation from monitoring feeds
- Multi-discipline libraries in a single instance
- Web UI
- Collaborative editing (multi-user)

---

## Planned v0.2: Library Intelligence

v0.2 keeps the same product boundary: improve the library itself without becoming a learner-tracking system.

### In Scope (v0.2)

- A stricter metadata schema for every artifact type
- YAML frontmatter support inside markdown documents, with `.library.yaml` remaining the aggregate index
- Generated discipline indexes, dependency maps, quick-reference tables, and non-personalized reading paths
- A library health report that flags stale documents, missing references, orphaned topics, and weak metadata
- A configurable recent-developments watcher that checks for major changes, scores relevance against library topics, and updates or flags library artifacts
- A minimal local harness implementation that demonstrates the fleet mechanics:
  - prompt assembly
  - typed tools
  - delegation
  - retries
  - trace logging
  - artifact writing
- A local demo mode that runs entirely from markdown files and either a local model or a single hosted API key

### Why v0.2 Includes This

The fleet should first become excellent at producing and maintaining durable libraries. Structured metadata, generated indexes, and library health checks make the markdown corpus easier for both humans and agents to navigate.

The field also moves too fast for manual curation alone. A lightweight watcher that checks for major developments on a configurable cadence turns the library into a living system: new developments can be ignored, captured as briefs, or used to flag primers for review before the curriculum quietly goes stale.

The learning-management system is intentionally separate. It can later consume the library metadata, paths, labs, and health signals, but the library should be valuable even before any learner profile exists.

### Recent-Developments Monitoring

The first implementation should be intentionally simple:

- Run on a configurable cadence, defaulting to roughly once per day
- Check a small, explicit set of sources selected by the user
- Summarize only major developments, not every piece of noise
- Score relevance against:
  - the disciplines already in the library
  - document tags and topic metadata
  - source recency and review status
  - known gaps in the library

**Suggested sources:**
- official model provider release notes
- framework changelogs
- selected engineering blogs
- arXiv or paper feeds for tracked topics
- GitHub releases for important tooling

**Suggested outputs:**
- a short markdown brief under `recent-developments/`
- an appended `Recent Developments` section in a library README
- a notification summary for the user or team

**Important constraint:**
- The watcher should optimize for signal, not coverage. Missing a minor development is acceptable. Spamming the team with low-value updates is not.

### Non-Goals (v0.2)

- Production-grade orchestration
- Distributed execution
- Multi-user concurrency
- Rich UI
- Invasive scanning of private systems beyond files the user explicitly provides
- High-frequency monitoring that creates noise or alert fatigue
- Automatic curriculum rewrites without human review
- Learner profiles, progress tracking, quizzes, spaced review, or personalized recommendations

### Later Component: Learning Management System

The learning-management system is tracked separately in [Learning Management System Plan](plan-learning-management-system.md). It should be implemented after the library-generation system has enough structured content and metadata to make recommendations useful.

---

## Technical Decisions

### Agent Implementation

Each agent role is a separate system prompt + tool set, not a separate model or process. The Orchestrator runs in the primary agent loop and delegates to specialist agents via subagent calls (Cursor Task tool, Claude subagents, or similar).

**Rationale:** This keeps the architecture simple. Agent "specialization" comes from the system prompt and tool restrictions, not from different models or infrastructure. A single model (e.g., Claude Sonnet) can play all five roles effectively.

### Model Selection

- **Researcher:** Needs web search and URL fetch tools. Standard model (Sonnet-class).
- **Writer:** Needs long-form generation quality. Standard model with high max output tokens.
- **Reviewer:** Needs careful analytical reading. Standard model.
- **Librarian:** Needs file operations and YAML parsing. Fast model sufficient (Haiku-class).
- **Orchestrator:** Needs planning and coordination. Standard model.

### Parallelization

Primers within the same tier can be researched and written in parallel. The practical batch size is 3 — limited by:
- Research quality (too many parallel searches = lower quality per search)
- Review consistency (the Reviewer needs to compare against recently-written primers, which means earlier batches should be complete before later ones start)
- Cost (each primer involves multiple model calls across multiple agents)

### Error Handling

- **Researcher can't find enough sources:** Lower the recency threshold. If still insufficient, escalate to user ("I couldn't find enough current sources on X — should I proceed with older references or skip this topic?")
- **Writer produces off-template output:** Reviewer catches it. Writer retries with specific feedback.
- **Reviewer loops > 3 times:** Escalate to user with draft and feedback.
- **Librarian detects conflict:** Two primers covering the same ground. Escalate to user for merge/dedup decision.

---

## Success Metrics

| Metric | Target |
|--------|--------|
| Primer quality (Reviewer pass rate on first draft) | > 70% |
| Time to produce a 12-primer library | < 2 hours |
| Source recency (% of references from last 12 months) | > 60% |
| Cross-reference completeness (all mentioned topics have a link) | 100% |
| User satisfaction (would you trust this for a technical decision?) | > 4/5 |
| Staleness at 90 days (% of primers with outdated core advice) | < 20% |

---

## Future Extensions

1. **Semantic search** — embed the library and enable natural-language queries across all content
2. **Knowledge graph extraction** — build a graph of concepts, tools, and relationships for gap analysis
3. **Advanced monitoring** — expand the recent-developments watcher from basic scheduled checks into richer source monitoring, scoring, and routing
4. **Collaborative mode** — multiple users contribute to the same library, with the Librarian resolving conflicts
5. **Export formats** — generate a static site, PDF collection, or Notion import from the markdown library
6. **Eval integration** — use the Evaluation and Testing primer's own advice to eval the fleet's output quality
7. **Learning management system** — use the library metadata to power learner profiles, progress tracking, practice, review, and personalized recommendations
