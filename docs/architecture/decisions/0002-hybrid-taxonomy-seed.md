# ADR 0002: Hybrid Taxonomy Seed Strategy

- **Status**: Accepted
- **Date**: 2026-05-11
- **Deciders**: wyn

---

## Context

The substrate is a knowledge graph that needs a top-level structure. Options ranged from:

- Inventing a custom taxonomy
- Adopting a single existing standard (LCC, DDC, ISCED, OpenAlex, Wikidata categories)
- Layering multiple standards at different depths

Each standard has tradeoffs:
- **LCC** — physical-shelving classification, not knowledge-structuring
- **DDC** — coarse, dated
- **ISCED-F 2013** — UNESCO international standard for fields of education; ~80–100 useful nodes; stable
- **OpenAlex Concepts** — CC0, ~65k concepts with parent/child edges; derived from MAG
- **Wikidata categories** — ~2M nodes; too many; volatile
- **MeSH** — domain-specific (medicine); deep
- **ACM CCS** — domain-specific (computing); ~2k nodes
- **NIST** — no universal taxonomy

---

## Decision

**Use a layered hybrid:**

| Depth | Source |
|---|---|
| 0 — Domain | **ISCED-F 2013 broad fields** (verbatim) |
| 1 — Discipline | **ISCED-F narrow + detailed fields** (verbatim, with light curation for naming) |
| 2 — Field | **OpenAlex Concepts L2** (selectively imported per active discipline) |
| 3 — Topic | **OpenAlex Concepts L3** + your existing primers |
| 4+ — Subtopic | OpenAlex L4 sanity check + on-demand agent generation with human review |

Carry **crosswalk IDs** (`external_ids.isced_f`, `.openalex`, `.wikidata`, `.lcsh`, `.acm_ccs`, `.mesh`, etc.) on every node so the substrate stays interoperable with each upstream source.

Skip LCC and DDC for substrate purposes (they're physical-shelving systems). DDC may surface as a render-time label on the bookshelf for nostalgia.

---

## Rationale

### Why not invent a custom taxonomy

- No credibility when challenged
- No interop with library catalogs, academic citation systems, or future federation partners
- Reinventing the wheel; ISCED and OpenAlex are well-maintained

### Why not a single standard

- ISCED is great at the top (depth 0–1) but doesn't go deep enough
- OpenAlex is great at depth 2–4 but its top is messy from a pedagogy standpoint
- Wikidata is too granular and too volatile to anchor the top
- LCC/DDC are about physical organization, not knowledge structure
- Domain-specific schemes (MeSH, ACM CCS) only cover their domain

### Why hybrid layering

- Each layer plays to a standard's strengths
- Crosswalk IDs preserve interop with all of them
- This is the established pattern in library/information science ("polyhierarchical classification with concept mapping"); not novel, just applied
- Wikidata uses this pattern (linking to LCSH, MeSH, GND, VIAF) and it works at scale

### Why crosswalk IDs first-class

- Federation-ready from day one
- Bulk-ingest from external sources becomes a join, not a curation marathon
- Defensibility when challenged ("we mirror ISCED + OpenAlex + Wikidata")
- Cost is near-zero (a YAML field per node)

---

## Consequences

### Positive

- Substrate is interoperable from day one
- Top of tree (ISCED) is internationally recognized and stable
- Mid/lower tree (OpenAlex) is open-licensed and bulk-importable
- Domain-specific schemes (MeSH, ACM CCS) drop in cleanly when a discipline activates them
- Path to federation and public-good is short (see [`../../substrate/public-good.md`](../../substrate/public-good.md))

### Negative

- Multiple sources mean the substrate inherits the quirks of each (ISCED's "Generic programmes" depth-0 node, OpenAlex's noisy concept names)
- Crosswalk maintenance is ongoing as upstream taxonomies evolve
- Conflicts possible: OpenAlex may classify a concept under one ISCED discipline; we may want it under another. Need a documented resolution policy.

### Mitigations

- Document augmentations and overrides in a `taxonomy-augmentations.md` (TBD)
- Schedule a fleet job to diff against upstream taxonomies and surface drift
- Treat the substrate's parents/children as authoritative; crosswalks are *external mappings*, not the source of truth for our structure

---

## Alternatives Considered

- **ISCED-only.** Too shallow; doesn't go below depth 1 with useful granularity.
- **OpenAlex-only.** Top is noisy; would force us to curate the top from scratch.
- **Wikidata-only.** Too volatile; ~2M nodes is too many; not designed for pedagogy.
- **MeSH-style domain schemes only.** Don't cover non-medical disciplines.
- **No formal standards; vibes.** Rejected for credibility and interop reasons.

---

## Related

- [`../../substrate/taxonomy.md`](../../substrate/taxonomy.md) — full depth strategy
- [`../../substrate/external-standards.md`](../../substrate/external-standards.md) — table of standards and crosswalks
- [`../../substrate/node-schema.md`](../../substrate/node-schema.md) — `external_ids` block in node schema
