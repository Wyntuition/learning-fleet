# Substrate: Federation and Agent Use Cases

The substrate is designed to be **federation-ready** from day one. Crosswalk IDs (see [`external-standards.md`](external-standards.md)) make every node, reference, and contributor identifiable across systems. This document brainstorms what becomes possible when many humans and many AI agents can share a structured view of human knowledge.

The lens here is **sci-fi-realist**: nothing magical, but every item assumes a few years of compounding adoption.

---

## Section 1 — For Humans

### Personal projection on a shared map

You see *yourself* (and your team) overlaid on the same substrate that everyone else uses. Your reading history, mastery levels, and stale-knowledge flags render against a public map. Switching tools doesn't lose your position.

### Cross-organization knowledge handshake

Two companies merging or partnering can diff their internal substrate overlays:
- **Duplicate expertise**: where both teams know the same things → reorganization opportunity
- **Complementary expertise**: where their gaps and your strengths align → integration value
- **Bus factor map**: nodes with single-person coverage → succession risk

### Job-spec gap analysis

A job posting parses to a set of substrate node IDs ("we need RAG, evals, prompt engineering, computer-use agents"). The substrate joins that against your overlay and tells you "you're 60% to a Staff ML Engineer at company X. Read these 8 things to close the gap." The substrate replaces aspirational keyword matching with structured competence comparison.

### Reading-group composability

Pluralistic substrates: "I want learning content from MIT OCW's substrate, the open community substrate, and Stanford's CS substrate, weighted by my preference." Trust scores per source, results re-ranked by your weights. The substrate becomes a federated reading recommender, not a single editorial voice.

### Renaissance plan generator

Pick depth-1 from N disciplines (your choice or ISCED-F's full set), pin depth-3 in 1–2 areas, generate a multi-year well-rounded curriculum. The substrate makes "well-rounded" a *computable* target instead of a vibe.

### Localized substrates that interoperate

Substrate nodes in English, Mandarin, Spanish, etc., all share OpenAlex/Wikidata IDs. A Mandarin learner gets Mandarin canonical refs but inherits the global pedagogical structure. Translation effort decoupled from taxonomy effort.

---

## Section 2 — For AI Agents

### Knowledge-grounded agents

Any agent can query "what does humanity know about X?" and get a structured answer:
- The node and its prereqs
- Canonical references with weights
- Contributors and eras
- Related nodes

This is **the missing pedagogical layer over Wikidata**. Wikidata gives facts; OpenAlex gives concept hierarchies; the substrate gives the *teaching* structure agents need to bootstrap competence quickly.

### Agent skill graph

Agents themselves get a profile in the same schema as humans. "This agent has competence in nodes X, Y, Z." A routing layer overlays task-substrate-nodes onto agent-substrate-coverage and picks the right agent for the task. Marketplace logic with structured matching, not freeform tool descriptions.

### Multi-agent coordination via shared IDs

Agents negotiating tasks reference substrate node IDs (`substrate:rag-and-retrieval.chunking-strategies`) instead of natural-language descriptions. No semantic mismatch ("did you mean *chunk* as in token-chunking or document-chunking?"). Stable IDs as the common language for agent-to-agent communication.

### Provenance and auditability

Every LLM output gets pinned to substrate nodes + canonical refs:
- Audit trail: "this decision was grounded in nodes [X, Y, Z]; here are the canonical references."
- Trust scoring: outputs grounded in nodes with `weight: foundational` references score higher.
- Compliance: regulators get a literal denylist of node IDs an agent is allowed to ground in.

This solves a real problem: today's LLM outputs are black boxes for citation purposes. With substrate-pinned outputs, you can answer "what did the model rely on" structurally.

### Knowledge-drift detection

Agents continuously monitor `canonical_refs[].url` and OpenAlex citation counts. When a paper's citation count crosses a threshold, the substrate node it belongs to auto-flags as "needs refresh." Multi-agent loop: scout agent finds new papers → curator agent evaluates → editor agent updates substrate → notifier agent alerts subscribers (humans and other agents).

### Agentic curriculum design

An agent designing a training run for *another* agent uses the substrate to pick prereqs. "To make this agent good at code review, it needs nodes [type-systems, test-design, anti-patterns, code-smells]." The substrate becomes the curriculum-design index for synthetic data generation, fine-tuning, and RL training.

### Eval suite generation

Eval design becomes substrate-coverage:
- "Test this agent on N substrate nodes covering its claimed competence."
- "Coverage = fraction of declared substrate nodes hit by the eval suite."
- Standardized benchmarks across teams: "we evaluated against substrate nodes [X..Y]."

This gives the eval ecosystem a shared coordinate system, the way papers gave benchmarks one.

### Tool discovery and selection

MCP-style tool registries annotate each tool with substrate node coverage. Agent picks tools by overlaying task-substrate vs. tool-substrate. No more "did I install the right tool?" — the registry answers structurally.

### Memory systems with structured keys

Long-term agent memory uses substrate node IDs as keys:
- "User asked about substrate:rag-and-retrieval three sessions ago."
- Memory dedupable across agents (two agents remembering "the user is into RAG" reference the same node).
- Memory schema becomes structured, queryable, mergeable across agent instances.

### Synthetic data with stratified coverage

Generating training data for a domain expert? Use substrate node IDs as taxonomy labels. Stratified sampling across the substrate guarantees coverage. Less mode collapse, more representative training distributions.

### Reputation and discovery for human contributors

People (researchers, authors, course creators) get profile nodes linked to the substrate nodes they've contributed to. New arrivals discover experts to read by querying the substrate, not by trawling Twitter or Google Scholar manually.

### Substrate as world model for RL training

Train agents in environments where the substrate IS the world model:
- Agent navigates the DAG, picks prereqs, executes labs, gets graded against `outcomes`.
- Reward signal = closing the gap between learner state and goal nodes.
- Curriculum learning becomes literally walking the substrate.

### Federated agent training

Agent A in org X learned a node well; agent B in org Y wants to bootstrap. A shares its node-level competence summary (not its weights, just its substrate overlay). B uses that as a starting prior. Federation across agents without weight sharing.

---

## Section 3 — Hybrid (Human + Agent)

### Conversational tutor with hard grounding

A tutor agent answers questions about node X using *only* `canonical_refs` of X and its neighbors. No hallucinated bibliography. Substrate becomes the retrieval set for a per-topic RAG. The tutor is grounded in the same canonical sources you'd cite yourself.

### Auto-generated personalized artifacts

Substrate node + your level + your time budget + your goal → LLM generates a custom 30-minute reading. The substrate is the *prompt context*, not the *output*. Output drift across artifacts drops because every artifact references the same canonical sources.

### Shared learner-agent overlay

Your agent helpers see your substrate overlay. They know what you know. Coding agent skips explaining things you've mastered, expands on things you haven't. Pair-programming becomes pedagogy-aware.

### Compounding curriculum quality

Many humans + many agents iterating on substrate quality (PR-style edits, agent-proposed updates with human review) compound over time. The substrate gets better with use, like Wikipedia, but with structure that supports machine consumers too.

### Public substrate as an open knowledge commons

There is **no high-quality open "what humans know, structured for learning" graph today**. Wikidata has facts. OpenAlex has concepts. Neither has pedagogy (prereqs, syllabi, minimal-competence paths). A federated substrate would fill a genuinely missing piece of the open knowledge stack.

If this exists in 5 years, it becomes the layer that:
- Curriculum platforms build on top of
- AI agents ground their reasoning in
- Researchers cite when describing their domain
- Job markets use to describe roles
- Onboarding programs use to scope what to learn

---

## What This Implies for Schema Design Today

To make any of this possible later, three things have to be right *now*:

1. **Stable, dotted, human-readable IDs** for every node. `ai-engineering.rag-and-retrieval.chunking-strategies`, not `node-9847`. IDs are the URL of the federated future.
2. **Crosswalk IDs on every entity.** ISCED-F, OpenAlex, Wikidata, LCSH, DOI, ISBN, ORCID at minimum. See [`external-standards.md`](external-standards.md).
3. **Content hashing and versioning.** Every node has a `content_hash` and `schema_version`. Federation needs reproducibility.

These three are the bare minimum future-proofing. Doing them now costs almost nothing. Doing them later means a painful migration.

See [`public-good.md`](public-good.md) for the full list of what would be needed to actually open the substrate as a public commons.
