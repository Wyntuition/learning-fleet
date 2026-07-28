# Substrate: Public-Good Considerations

This document lists what would have to be true for the substrate to function as an **open knowledge commons** — a public good that humans and agents anywhere can rely on.

It is *not* a commitment to open the substrate. It is the **future-proofing checklist**: do these now (or design so they're cheap to do later) and the option to open stays alive. Skip them and the option closes.

---

## Why Consider This Now

There is no high-quality open "what humans know, structured for learning" graph today. Wikidata has facts; OpenAlex has concepts; both lack pedagogical structure (prereqs, syllabi, minimal-competence paths). A federated substrate fills a genuinely missing layer of the open knowledge stack.

The decision to open is downstream. The decision to *not foreclose opening* is upstream and cheap.

---

## What "Public Good" Actually Requires

### 1. Stable URI scheme

Permanent identifiers that don't break under reorganization.

- Internal: `ai-engineering.rag-and-retrieval.chunking-strategies` (dotted, human-readable, stable)
- External (if hosted): `https://thesubstrate.org/n/ai-engineering.rag-and-retrieval.chunking-strategies` or `substrate://ai-engineering.rag-and-retrieval.chunking-strategies`
- IDs are renames-via-aliases: a renamed node carries the old ID as `aliases` permanently

### 2. Read-only public API + dump format

Two consumers, two access modes:

- **Hosted read-only API** for thin clients (browsers, agents) that want a few nodes
- **Public dump format** (JSON-LD, RDF, or full SQL dump) for clients that want the whole substrate locally

Both are needed. APIs serve interactive use. Dumps enable forking, mirroring, and federation.

### 3. Content versioning and reproducibility

- Every node has a `content_hash` (SHA-256 over a normalized form)
- Every node has a `schema_version`
- Snapshots are reproducible: same hash → same content
- Clients pin versions: "I rendered the bookshelf against substrate snapshot 2026-Q2"
- Diff between snapshots is computable; federation partners sync deltas

### 4. Editorial governance

The hardest decision. Who can edit nodes?

Options:
- **Wikipedia-style open with revert mechanisms** — high coverage, requires anti-vandalism
- **PR-review-curated** — slower growth, higher quality, smaller maintainer pool
- **Trusted-contributor with periodic open contribution windows** — middle ground
- **Federated** — no central authority; multiple substrates with different editorial policies, clients pick which to trust

Recommendation: start with **PR-review-curated** for v1, evolve toward federated in v2+.

### 5. Quality gates

A node enters "official" status only after passing checks:

- Required fields populated for its depth
- ≥3 canonical references for depth 2+
- Prereqs and outcomes defined for depth 2+
- Syllabus.minimal_competence has at least one item
- Content hash stable for >7 days (no thrash)
- Either human-authored or human-reviewed (`generated_by` + `review_history` populated)

Generated nodes start `status: draft`. Promotion to `stable` requires a reviewer.

### 6. Citation policy

The substrate cites everything. Avoiding accidental copyright violations:

- Quote only fair-use snippets in `why_canonical` and `note` fields
- Link out to full text; do not reproduce
- For public-domain works, archival snapshots are acceptable
- Per-reference `license` field marks open vs. paywalled

### 7. Schema specification and conformance tests

- Schema published as a versioned spec (JSON Schema, optionally also OWL/SHACL for RDF interop)
- Conformance test suite anyone can run: "is this YAML a valid substrate node?"
- Reference implementation in at least one language (the substrate's own implementation)
- Other implementations exist as long as they pass conformance

### 8. Crosswalk maintenance

External taxonomies evolve. Federation requires fresh crosswalks:

- Bot or scheduled job that diffs against ISCED-F, OpenAlex, Wikidata, MeSH, etc.
- Surfaces changes for human review
- Flags substrate nodes whose external IDs went stale

### 9. Trust and confidence signals

- Per-node confidence (`status: stable | draft | review | deprecated`)
- Per-source trust (in a federated world, trust scores per upstream substrate)
- Per-contributor reputation (track record of merged contributions)

Federation needs trust signals or it collapses into noise.

### 10. Federation protocol

How two substrates discover and sync each other:

- ActivityPub-style? (Mastodon-like federation, well-understood)
- Custom JSON-LD with crawl/sync verbs?
- Git-based (each substrate is a Git repo, federation is push/pull)?

Recommendation: **Git-based first**, evolve toward ActivityPub if the substrate becomes interactive (per-node discussions, votes, etc.).

### 11. Localization

- Nodes in multiple languages, linked via OpenAlex/Wikidata IDs
- Either parallel localized substrates or per-node localized fields
- Translation provenance tracked (machine vs. human)
- A localized node inherits structure (prereqs, edges) from canonical, only translates surface (title, descriptions, syllabus prose)

### 12. Discovery surface

The bookshelf is great but not enough. Need:

- Search front-end (full-text and structured)
- Graph-browse front-end (DAG navigation)
- Per-discipline landing pages
- "Random node" for serendipity
- Citation/link graph view (which papers, which contributors)

### 13. Community contribution UX

If the substrate accepts community contributions:

- PR-style flow for adding/editing nodes
- Suggestion mechanisms that don't require Git literacy ("propose adding this paper")
- Discussion per node (mediated to keep noise low)
- Attribution for contributors (their substrate profile shows their contributions)

### 14. Funding and longevity

- Open source license for the schema (Apache 2.0 or CC0)
- Open license for the content (CC-BY-SA or CC0)
- Hosting cost model: foundation-funded, freemium API, sponsorship
- Succession planning: if the founder steps away, the substrate continues
- Legal entity (foundation, nonprofit, or trust) to hold the IP

### 15. Provenance for AI-generated content

If agents contribute nodes (likely for breadth):

- `generated_by: agent:<id>` mandatory
- Agent's prompt, model, and date logged
- Human review required before promotion to `stable`
- Public attribution: "this node was drafted by an agent, reviewed by [human]"

This is non-negotiable for trust as agents become substantive contributors.

---

## What "Now" Means for the Pilot

The pilot does **not** need any of this in working form. The pilot needs the schema designed so that adding it later is incremental.

### Cheap to do now (do it)

- ✅ Stable, dotted, human-readable IDs (already in [`node-schema.md`](node-schema.md))
- ✅ Crosswalk ID fields reserved (already in [`node-schema.md`](node-schema.md))
- ✅ `schema_version` and `content_hash` fields reserved
- ✅ `generated_by` and `review_history` fields reserved
- ✅ `status` field with allowed enum
- ✅ Per-reference `license` field

### Defer until value justifies effort

- ⏸ Hosted public API (do when first external consumer asks)
- ⏸ Public dump format (do when first federation partner exists)
- ⏸ Editorial governance documentation (do when first external contributor exists)
- ⏸ Conformance test suite (do when first alternate implementation exists)
- ⏸ Localization infrastructure (do when first non-English contributor commits)
- ⏸ Federation protocol (do when there is a second substrate to federate with)

### Don't worry about until it's a real concern

- ⏸ Foundation/nonprofit setup
- ⏸ Sponsorship model
- ⏸ Anti-vandalism systems

---

## The Open Question

**Do we want to commit, today, to the substrate eventually being open?**

This is a strategic question, not a technical one. Recommendation: **commit to designing-for-open, defer the actual opening.** That means doing all "cheap to do now" items above and skipping the rest.

If we never open, no harm done — the design choices are also good for a private/personal substrate. If we do open, the path is short.
