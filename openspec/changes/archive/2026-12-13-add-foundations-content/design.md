# Design: write the foundations content

## Where the data is

All content is in `library/` in git. It ships with each deploy. Learner progress stays in `learners/` on the volume and is not changed. A learner who has read a topic keeps the record, because node ids for the existing science topics do not change.

## Shelves

A shelf needs one subject and four tiers (the discipline schema asks for exactly four). The foundations come from 11 domains, so one "foundations" shelf would have no clear subject and 47 topics. Instead, each foundation goes to the shelf where its subject belongs. A shelf can start with fewer than 8 topics; more map topics will fill it later.

| Shelf (`id`) | Tiers | Topics (map id → node id) |
|---|---|---|
| Science (`science`, exists) | as now | brain-and-mind, cells-and-molecules, genetics-and-evolution, ecology, climate, earth-systems, cosmology, human-body (nodes exist, planned); **new** `science.disease-and-immunity` (map `medicine.disease-and-immunity`), tier 3 |
| Thinking, Numbers and Learning (`thinking`) | 1 Words and Writing · 2 Numbers and Data · 3 Reasoning · 4 Learning and Teaching | 1: clear-writing, how-language-works · 2: everyday-numbers, numbers-and-algebra, probability-and-chance, reading-charts-and-data · 3: critical-thinking, thinking-biases, news-and-media-literacy · 4: how-to-learn, how-to-teach-and-explain |
| Economy, Society and Law (`society`) | 1 Money · 2 The Economy · 3 Government and Law · 4 Societies and Places | 1: personal-finance · 2: how-markets-work, macroeconomics-basics · 3: how-government-works, how-law-works · 4: how-societies-work, how-organisations-work, world-geography |
| Ideas, Arts and Belief (`humanities`) | 1 Philosophy · 2 Belief · 3 Literature · 4 Art and Music | 1: big-questions, ethics · 2: world-religions · 3: great-books · 4: history-of-art, how-music-works |
| Technology and Everyday Life (`technology`) | 1 Energy and Machines · 2 Computers and Code · 3 Artificial Intelligence · 4 Food | 1: how-electricity-reaches-you, how-machines-work · 2: how-computers-work, programming-basics · 3: what-ai-is · 4: nutrition, how-food-is-grown |
| World History (`history`) | 1 Deep Time · 2 The Classical World · 3 Medieval and Early Modern · 4 The Modern World | 1: big-history, human-origins · 2: ancient-world · 3: medieval-world, early-modern-world · 4: modern-world |

A node id is `<shelf>.<map topic slug>`, for example `thinking.clear-writing`. The map topic keeps its own id and gets `node: thinking.clear-writing`.

`what-ai-is` goes in Technology, not in How Models Work (`ai-foundations`): it is for every learner, and needs no math. It links to `ai-foundations` as related.

## What each topic gets

Per `docs/add-content.md` job B:

1. **Node** with `tier`, `level: intro`, `prerequisites` only where a reader really needs the other topic first (most foundations need none), and `related` links.
2. **Outline** (`<primer>.outline.yaml`) with 15 to 25 ideas from a named source, such as an AP or IB course description, an OpenStax book, or a standard intro text. Most ideas are intro; a few intermediate ones show what "go deeper" means.
3. **Concept primer** (`type: concept-primer`, `status: review`): about 300 to 450 lines, 8 to 12 numbered sections, one idea per `###` bite, How We Know, Common Misconceptions, Open Questions, 6 to 8 Check Your Understanding questions of at least 3 kinds, Key References, a 15 to 25 term glossary, and Mermaid diagrams where the outline asks for them.
4. **Cards** (`<primer>.cards.yaml`): one or two per bite.
5. **Links:** shelf README, node `primer_path`, map `node:`, sister-primer lines both ways.

Skills topics (clear writing, everyday numbers, personal finance, programming basics) use the same concept-primer type. Their procedures get worked examples.

## Facts and sources

- Each claim has a named source in Key References. Papers are checked with `learn check <primer> --citations`.
- An agent records a fact check with `learn verify --by agent:<name>` only for checks it really did. Status stays `review`.
- Contested topics (religions, politics, history, economics) give the main views with their sources, and say where experts disagree. They do not take a side.

## Batches and order

One PR per shelf, merged and deployed in this order: Science (it completes a shelf that exists), Thinking, Society, Technology, Humanities, History. Each PR passes `learn check` with 0 errors, `learn coverage` complete for its primers, and `bun run typecheck && bun test`.

## Trade-offs

- **Shorter primers.** Foundations are intro and for a wide reader. They are shorter than the current science primers (about 600 lines). This keeps the core set readable in a few weeks.
- **Many shelves with few topics.** The alternative was one big foundations shelf. Shelves by subject keep the library ready for the non-foundation map topics.
- **Map "written" count.** Today the map counts a topic as written when it links a node, even a planned node, so 8 science foundations show as written with no primer. The map thread fixes this in its own PR. This change does not touch map code, and each batch only adds `node:` links in `library/map/domains/`.
