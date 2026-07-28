# Substrate: External Standards and Crosswalks

The substrate carries **crosswalk IDs** to other knowledge taxonomies on every node, reference, and contributor. This is the single most important federation decision.

---

## Why Crosswalks Matter

A substrate without crosswalks is a silo — useful to its author, useless to anyone else.

A substrate **with** crosswalks gets four superpowers, listed in increasing strategic value:

1. **Federation.** Two substrates with the same crosswalk IDs can swap deltas, merge content, or be queried as one.
2. **Bulk ingestion.** Papers tagged with OpenAlex/FOS, books with LCSH, people with VIAF/ORCID — all auto-route to the right substrate node when ingested.
3. **Library catalog import.** Library of Congress, OCLC, OpenAlex, MeSH all expose APIs. Crosswalks make pre-fill of `canonical_refs` an SQL join, not a curation marathon.
4. **Defensibility.** When asked "where does your taxonomy come from?" the answer is "we mirror ISCED-F + OpenAlex + Wikidata, with our own pedagogical overlay." That's a credible posture.

---

## Standards We Use

### Subjects / Concepts (for nodes)

| Standard | Field | Status | Use |
|---|---|---|---|
| **ISCED-F 2013** | `external_ids.isced_f` | UNESCO international standard | Depth 0–1 (domains, disciplines). Stable, internationally maintained. |
| **OpenAlex Concepts** | `external_ids.openalex` | Open (CC0), CWTS-maintained | Depth 2–3 backbone. ~65k concepts with parent/child edges. |
| **Wikidata** | `external_ids.wikidata` | Open (CC0), community | General-purpose entity linking. Bridge to all other identifiers. |
| **LCSH** (Library of Congress Subject Headings) | `external_ids.lcsh` | LoC, public | ~340k headings with broader/narrower/related links. Library catalog interop. |
| **MeSH** (Medical Subject Headings) | `external_ids.mesh` | NLM, public | Medicine/biology depth 3+. ~30k descriptors. |
| **ACM CCS 2012** | `external_ids.acm_ccs` | ACM, public | Computing depth 3–4. ~2k nodes. |
| **MSC 2020** (Mathematics Subject Classification) | `external_ids.msc` | AMS, public | Mathematics depth 3+. |
| **GND** (Gemeinsame Normdatei) | `external_ids.gnd` | DNB, public | German-language authority records; useful for European contributors and works. |
| **OECD FOS** | `external_ids.oecd_fos` | OECD, public | R&D-classification interop. |
| **DDC / LCC** | (skip) | LoC | Physical-shelving taxonomies. Not knowledge-structuring. Skip for substrate; can be a render-time label if useful. |

### Works (for references)

| Standard | Field | Use |
|---|---|---|
| **DOI** | `identifiers.doi` | Papers, datasets, some books. Most important single identifier for academic work. |
| **arXiv** | `identifiers.arxiv` | Preprints (esp. CS, physics, math). |
| **ISBN-13** | `identifiers.isbn` | Books. |
| **OpenAlex Work** | `identifiers.openalex_work` | Unified work identifier with citation graph. |
| **PMID** | `identifiers.pmid` | PubMed papers (medicine). |
| **Wikidata** | `identifiers.wikidata` | Cross-domain work identifier. |

### People and Organizations (for contributors)

| Standard | Field | Use |
|---|---|---|
| **VIAF** (Virtual International Authority File) | `external_ids.viaf` | Aggregates 40+ national authority files. ~50M entities. Run by OCLC. **The big one for global personhood interop.** |
| **ORCID** | `external_ids.orcid` | Identifier for living/active researchers. Self-maintained. |
| **Wikidata** | `external_ids.wikidata` | Cross-domain person/org identifier. |
| **GND** | `external_ids.gnd` | German authority file; deep European coverage. |
| **ROR** | `external_ids.ror` | Research Organization Registry. For institutional affiliations. |
| **LoC NAF** | `external_ids.loc_naf` | Library of Congress Name Authority File. |

---

## What to Carry Now vs. Later

### Schema reservation now (free, future-proofing)

Every node, reference, and contributor schema includes an `external_ids` block from day one. Most fields will be `null` initially. Reserving the field shape costs nothing and prevents painful migrations later.

### Fill now (essential for the pilot)

For substrate **nodes** (every depth):
- `isced_f` — depth 0–1, hand-curated
- `openalex` — depth 2+, when the concept exists in OpenAlex
- `wikidata` — wherever an obvious match exists

For substrate **references**:
- `doi` for papers — non-negotiable
- `arxiv` for preprints — non-negotiable
- `isbn` for books — non-negotiable
- `openalex_work` for academic works — strong recommendation

For substrate **contributors**:
- `wikidata` for any contributor with a Wikipedia page
- `orcid` for living researchers (they self-publish their ORCID)

### Fill later (per-discipline, on demand)

- `mesh` when medicine/biology disciplines are activated
- `acm_ccs` for CS depth 3–4
- `msc` for mathematics depth 3+
- `gnd`, `viaf`, `loc_naf` when contributor depth or European coverage matters
- `ror` when institutional affiliations matter

### Skip

- LCC (physical shelving taxonomy, not knowledge structure)
- DDC (too coarse, dated)
- NIST domain-specific schemes (no universal NIST taxonomy exists; use per-domain when relevant)

---

## What VIAF, GND, MeSH, ORCID Are (Quick Reference)

These come up repeatedly so a single-paragraph reference:

- **VIAF** (Virtual International Authority File) — OCLC-run aggregator that consolidates >40 national authority files into one ID per person/org/work. ~50M entities. The lingua franca for personhood across libraries worldwide. Free public API. If a contributor matters enough to mention, they probably have a VIAF ID.

- **GND** (Gemeinsame Normdatei / Integrated Authority File) — German National Library's authority file. ~10M records covering people, organizations, subjects, places, works. Heavily used in European library and academic infrastructure. Free public API. Useful when European contributors or works need stable IDs.

- **MeSH** (Medical Subject Headings) — US National Library of Medicine's controlled vocabulary for indexing biomedical literature. ~30k descriptors with hierarchical relationships. The standard for medicine. Auto-applied to PubMed papers — ingest a PubMed paper and you get MeSH terms for free.

- **ORCID** (Open Researcher and Contributor ID) — self-claimed identifier for living researchers. Researchers create and maintain their own ORCID record. Best identifier for active scientists. Often present in paper metadata.

- **LCSH** (Library of Congress Subject Headings) — ~340k subject headings with `broader`/`narrower`/`related` links. Already a DAG. Every book in a US library catalog has LCSH headings. Importing a library catalog into substrate references comes down to "for each book, look up its LCSH headings, find substrate nodes with matching `external_ids.lcsh`, attach the book."

- **ROR** (Research Organization Registry) — open registry of research institutions. ~100k orgs. The right ID for institutional affiliations.

- **Wikidata QIDs** — cross-domain identifier. Every other ID maps through Wikidata. If you only carry one external ID per entity, carry Wikidata.

---

## Should You Worry About All of These Now?

No. Three rules:

1. **Reserve the schema field for everything listed above** in the `external_ids` block, with `null` defaults. Costs zero, future-proofs federation.
2. **Populate aggressively** for ISCED-F (depth 0–1), OpenAlex (depth 2+), Wikidata (everything), DOI/ISBN/arXiv (references), and ORCID (live researchers). These are cheap and high-value.
3. **Populate lazily** for MeSH, ACM CCS, MSC, GND, VIAF, ROR, LCSH. Add when activating a discipline that needs them, or when a federation partner asks.

The schema decision is "design for federation now, fill in the work later." That's compatible with shipping the pilot fast.

---

## Crosswalk Maintenance

External taxonomies evolve. ISCED-F has a 2013 vintage; OpenAlex updates monthly; Wikidata daily.

- **ISCED-F**: rarely changes. Annual review is fine.
- **OpenAlex Concepts**: monthly diffs. Set up a fleet job to detect changes and flag affected substrate nodes.
- **Wikidata**: too volatile to track manually. Pull on demand when needed.
- **LCSH/MeSH**: stable. Annual sync.
- **DOI/ISBN/ORCID**: immutable once assigned. No maintenance.

The fleet's job here is small but important: scheduled diff against upstream taxonomies, surface changes for human review.
