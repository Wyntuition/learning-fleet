# Proposal: add the Electrical Engineering and Electrician Trade shelves

## Why

The owner wants to learn electrical engineering and the electrician trade. The library has one intro primer on electricity (How Electricity Reaches You) and nothing deeper. The knowledge map lists circuits, electronics, control, signal processing and power systems as unwritten topics, and it has no electrician topics at all.

## Who it is for

The owner first. Invited learners who want a technical path (engineering) or a trade path (electrician) get one too.

## What Changes

- **Two new shelves** (disciplines), because the two paths have different goals:
  - `electrical-engineering`: Electrical Engineering. 12 topics: how engineers design with electricity, from circuits to grids.
  - `electrician`: Electrician Trade. 12 topics: how an electrician works safely and wires buildings to code.
- **24 topic nodes.** All are planned (no primer) except the first two.
- **First 2 primers** to set the voice and depth: `electrical-engineering.dc-circuits` and `electrician.electrical-safety`, each with an outline, a cards file and complete coverage.
- **Shelf indexes** for both shelves.
- **Map:** every new node is on the knowledge map (domain 07, disciplines 0713 and 0714). Existing map topics (circuits, digital electronics, control, signal processing, power systems) link the new nodes. 15 new map topics are added for the other nodes, most of them electrician topics.
- **Code:** the electrician shelf teaches the US rules: the National Electrical Code (NFPA 70, 2026), OSHA, and NFPA 70E (2024). The owner chose this on 2026-12-13.
- The rest of the primers come in batches of 3, one PR each, after the owner approves the topic list.
- **Topics 25 and 26 (added 2026-12-14).** A cross-check against the NCEES FE exam, NCCER and the journeyman exam found two gaps. The owner chose to add both: `electrical-engineering.communication-systems` (tier 3) and `electrician.special-equipment` (Solar, Batteries, EV Chargers and Pools, tier 3). Each shelf now has 13 topics.

## Out of scope

- Code changes in the app.
- Training that qualifies anyone to do electrical work. Each electrician primer says so.
- Codes of other countries (UK BS 7671, Canada CEC). The physics primers are the same everywhere.
- A goal file. It can come when enough primers exist.
- Signing off a primer as `stable`. A person does that.

## Capabilities

### New Capabilities

- `electrical-shelves`: the library has an Electrical Engineering shelf and an Electrician Trade shelf, with complete primers.

### Modified Capabilities

- None.

## Impact

- Data only, in `library/`: 2 discipline files, 24 nodes, primers, outlines, cards, 2 shelf indexes, map entries in `library/map/domains/07-engineering.yaml`.
- `docs/substrate/knowledge-map.html` is rebuilt with `bun run learn map --html`.
- Sister-primer links are added to How Electricity Reaches You and Electromagnetism and Light.
