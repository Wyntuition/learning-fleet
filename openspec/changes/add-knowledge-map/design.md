# Design: map all fields of knowledge

## Decisions

### ISCED-F as the backbone

Domains and disciplines are ISCED-F 2013 broad and detailed fields, with official codes, as ADR 0002 and `taxonomy.md` decided. It is international, stable and small enough to curate by hand. Where ISCED-F has no field (AI), a discipline is marked `augmented: true` and carries the code of its narrow field. Alternatives: Dewey or Library of Congress (organised for books, not study), Wikipedia's outline of knowledge (no codes, changes often).

### The map is separate from topic nodes

Map topics live in one YAML file per domain, not as 334 node files. A topic links its node with `node:` when the primer exists. Reason: the web app, shelves, goals and checks all read topic nodes and assume most have a primer. Planned map topics do not affect them. Alternative: planned nodes with no `primer_path` (the schema allows it). Rejected for now: 300 planned books would crowd the shelves and need web changes.

### One level per topic; depth per profile

A topic has one `level`. A profile gives a depth per domain and discipline; a topic is selected when its level is at or below the depth. Foundation topics are always selected unless the depth is `none`. This gives "small core everywhere, deep where I choose" with one small file per profile.

### Linked levels must agree

For a linked topic, the map level must equal the node level. Then the primer depth and the map position never disagree.

### Where data is stored

All data is in `library/map/` in git. It resets to `main` on deploy. Nothing on the `learners/` volume.

## Risks / Trade-offs

- **The topic lists are a first draft.** They encode one view. Mitigation: the owner reviews; lists are short and easy to edit; OpenAlex can check them later.
- **Some ISCED-F fields are vocational** (hair and beauty, office work). They keep one or two topics so the map is complete, but no profile goes deep there by default.
- **Shelf and map disciplines differ** (the *Science* shelf spans 8 map disciplines). Documented in `knowledge-map.md`.
