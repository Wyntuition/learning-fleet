# Proposal: write the foundations content

## Why

The knowledge map marks 50 intro topics as **foundations**: a small core across every field, like a liberal-arts core. Only 3 of them have a primer today (How Science Works; Motion, Forces and Energy; Atoms, Bonds and Reactions). 8 more link a science topic node that is still planned. 39 have no node at all. A learner who picks the `foundations` profile finds almost nothing to read.

## Who it is for

Both. The owner reads the foundations first and reviews each outline. Invited learners get a full core set to start from.

## What Changes

- **47 new primers**, one for each foundation topic that has no primer. Each one follows `docs/add-content.md` job B: a topic node, a reference outline from a named syllabus or textbook, a concept primer, a cards file, and a link from its shelf.
- **5 new shelves** (disciplines), because a shelf needs a clear subject and the foundations come from every field:
  - `thinking`: Thinking, Numbers and Learning (11 topics)
  - `society`: Economy, Society and Law (8)
  - `humanities`: Ideas, Arts and Belief (6)
  - `technology`: Technology and Everyday Life (7)
  - `history`: World History (6). Only when the owner lifts the earlier "wait" on history primers.
- **Science shelf:** primers for its 8 planned topics, and 1 new topic (Disease, Infection and Immunity).
- **Map links:** each map foundation topic gets `node:` when its primer is written.
- **Goal** `learn-the-foundations`: all 50 foundations as one reading path.
- **Delivery in batches**, one PR for each shelf. This change merges first and holds only the plan.

## Out of scope

- Primers for map topics that are not foundations.
- Code changes. The in-app map screen is a separate change in another thread.
- Diagrams as images. Diagrams are Mermaid blocks or tables, as in the current primers.
- Signing off any primer as `stable`. A person does that in the web app.

## Capabilities

### New Capabilities

- `foundations-content`: every foundation topic on the map has a complete primer.

### Modified Capabilities

- None.

## Impact

- Data only, in `library/` (git): new disciplines, nodes, primers, outlines, cards files, shelf indexes, one goal; `node:` links in `library/map/domains/`.
- `bun test` reads the library, so each batch must pass `bun run typecheck && bun test`.
- The knowledge map review page (`docs/substrate/knowledge-map.html`) is rebuilt with `bun run learn map --html` in each batch, because a test fails if it is stale.
