# Substrate: The Node Concept

A **node** is the core unit of the knowledge substrate. This document explains what a node represents, how to read one, and how it differs from things it might be confused with.

---

## What a Node Is

A node represents **a unit of knowledge** — a topic, a field, or a discipline.

A node is *not*:
- a resource (a book, a paper, a primer) — those are referenced *from* a node
- a person (a contributor, an author) — those are referenced *from* a node
- a skill or capability (those are derived from nodes by the learner OS)
- a curriculum (a curriculum is a *path through* nodes)

A node is the conceptual object. Resources, people, and curricula attach to it.

---

## How a Node Is Interpreted

A node answers eight questions about a topic:

| Field group | Question answered |
|---|---|
| `id`, `title`, `one_liner`, `why_it_matters` | What is this thing and why does it matter? |
| `parents`, `children`, `related` | Where does this sit in the world of knowledge? |
| `prerequisites` | What do I need to know before this? |
| `outcomes` | What can I do after I understand this? |
| `contributors` | Who built this body of knowledge? |
| `eras` | When did the important contributions happen? |
| `canonical_refs` | What should I read or do? |
| `syllabus.minimal_competence` / `syllabus.going_deep` | In what order should I read it? |

The first three groups are *structural* — they define the node's identity and place. The next three groups are *historical and substantive* — they describe the field's content. The last two groups are *pedagogical* — they describe how to learn it.

A node is read differently by each consumer:

- **Visualization layer** reads `parents` / `children` for the bookshelf hierarchy and `canonical_refs[weight=shelf]` for which books to draw on the shelf.
- **Learner OS** reads `prerequisites` to compute gaps, `outcomes` to validate goals, and `syllabus` to generate a plan.
- **Agent fleet** reads `last_updated` and `canonical_refs[].url` to decide which nodes need refresh.
- **Human reader** reads `one_liner`, `why_it_matters`, and `canonical_refs` to decide whether to invest deeper.

---

## Node Shapes by Depth

Nodes look different depending on where they sit in the taxonomy. See [`taxonomy.md`](taxonomy.md) for the depth strategy.

| Depth | Role | Typical shape |
|---|---|---|
| 0 — Domain | Container | Many children; broad description; 3–5 intro references; aggregated bookshelf showing top books from children |
| 1 — Discipline | Container | Many children; canonical "intro to the discipline" references; full bookshelf of core textbooks |
| 2 — Field | Topic + container | Real prereqs/outcomes; real syllabus; full reference list; small bookshelf |
| 3 — Topic | Topic | Detailed prereqs/outcomes; rich syllabus; ~10–20 canonical refs; contributors and eras populated |
| 4 — Subtopic | Narrow topic | Tighter prereqs (often siblings); shorter syllabus; ~3–8 refs |
| 5+ — Frontier | Generated on demand | Sparse fields; flagged as "active research"; refreshed often |

A node at depth 0 ("Natural Sciences") and a node at depth 4 ("Cross-encoder reranking") use the **same schema** but populate different fields meaningfully.

---

## What a Node Is Not (Common Confusions)

### A node is not a wiki article

Wikipedia's article on RAG is a single resource that lives in `canonical_refs`. The substrate node for RAG is the *conceptual object* — its prereqs, outcomes, contributors, syllabus, and pointers to multiple resources (Wikipedia article, RAG paper, your primer, hands-on lab). Multiple wiki articles can describe the same node; multiple nodes can cite the same wiki article.

### A node is not a course

A course is a *sequence of nodes* with associated assessments. The learner OS generates courses (called "plans" here) from substrate nodes. The substrate doesn't store courses; it stores the raw material from which courses are assembled.

### A node is not a reference

Books, papers, primers, labs are **references**. They have their own schema. A reference can be cited from many nodes. Separating references from nodes prevents duplicating "the RAG paper" in 20 different places.

### A node is not a fact

Wikidata stores facts ("Patrick Lewis is the author of [paper X]"). The substrate stores **pedagogical structure** ("RAG depends on embeddings; here's the minimum reading path"). These overlap but answer different questions. The substrate links to Wikidata via crosswalk IDs, but doesn't try to be Wikidata.

---

## How Nodes Compose

Nodes compose through three edge types:

- **Taxonomic edges** (`parents`, `children`): "RAG is part of Knowledge & Retrieval, which is part of AI Engineering, which is part of Computer Science." These are the bookshelf hierarchy.
- **Prerequisite edges** (`prerequisites`): "To learn RAG, you should already understand embeddings and prompt engineering." These are the routing graph for the learner OS.
- **Related edges** (`related`): "RAG is conceptually adjacent to fine-tuning and to information retrieval." These are the discovery hints.

The DAG formed by all three edge types is the substrate's "shape." It is **not** a single tree because:
- A topic can have multiple parents (RAG belongs to AI Engineering *and* to Information Retrieval).
- Prerequisites cross taxonomic boundaries (RAG requires embeddings, which is a sibling discipline node, not an ancestor).

See [`node-schema.md`](node-schema.md) for the full schema with worked examples.
