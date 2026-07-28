# Substrate ID Conventions

Stable, human-readable IDs are foundational. They're URLs in the federated future, foreign keys in every artifact, and the only thing learners actually see when navigating the substrate.

This document specifies the ID format, generation rules, collision policy, rename mechanism, and lifecycle.

---

## ID Format

A substrate node ID is a **dotted, lowercase, hyphen-separated** path:

```
<segment>(.<segment>)*
```

Where each segment matches:

```
[a-z][a-z0-9]*(-[a-z0-9]+)*
```

Reserved as a Zod regex:

```typescript
export const NodeIdSchema = z.string().regex(
  /^[a-z][a-z0-9]*(-[a-z0-9]+)*(\.[a-z][a-z0-9]*(-[a-z0-9]+)*)*$/
)
```

**Examples (valid):**

```
ai-engineering
ai-engineering.rag-and-retrieval
ai-engineering.rag-and-retrieval.chunking-strategies
02-arts-and-humanities.philosophy
formal-sciences.mathematics.linear-algebra.vector-spaces
```

Wait — `02-arts-and-humanities` starts with a digit (invalid). Use `arts-and-humanities` or `humanities-and-arts` or carry the ISCED code as `external_ids.isced_f` rather than in the ID. **Segments cannot start with a digit.**

**Examples (invalid):**

```
AI-Engineering              uppercase
ai_engineering              underscore
ai engineering              space
ai-engineering.             trailing dot
.ai-engineering             leading dot
ai..engineering             empty segment
02-philosophy               leading digit
```

---

## Hierarchy

Segments reflect the **primary** taxonomic path:

| Depth | Segment | Example |
|---|---|---|
| 0 | Domain | `ai-engineering` (under ICTs ISCED-F category, but the human-readable segment is what matters) |
| 1 | Discipline | Often the same as depth-0 segment for focused disciplines |
| 2 | Field | `knowledge-and-retrieval` |
| 3 | Topic | `rag-and-retrieval` |
| 4 | Subtopic | `chunking-strategies` |
| 5 | Frontier | `late-interaction-reranking` |

Maximum: **6 segments**. If you find yourself needing more depth, the substrate probably needs to be restructured.

### Multi-Parent Reality

A node can have multiple parents in the DAG. The **ID hierarchy reflects the primary parent only.** Additional parents are declared in the `parents: []` field.

Example:

```yaml
id: ai-engineering.rag-and-retrieval
parents:
  - ai-engineering.knowledge-and-retrieval      # primary (matches ID prefix)
  - information-retrieval.modern-search         # secondary (declared, not in ID)
```

Why: a node has *one* canonical filesystem location and *one* canonical ID. Multiple parents are a graph fact, not a naming fact. The renderer can show the node under both parents; the file lives in one place.

### Choosing The Primary Parent

When a topic belongs to multiple disciplines, choose the parent that:
1. Matches the discipline where the topic is most actively developed
2. Has the strongest pedagogical anchor (richer prereqs, fuller syllabus)
3. The user is most likely to discover it under

When ambiguous, ask: "If a new learner clicked through the taxonomy, where would they expect to find this?"

---

## Uniqueness And Collision Policy

- IDs MUST be globally unique across the substrate.
- The build-time DAG indexer validates uniqueness; duplicate IDs are a hard failure.
- Adding a node with an existing ID is rejected at write.

**No fallback collision handling** (no suffixing with `-2`, no namespace prefixes). The system stops and asks the human to pick a different ID. Cheap to enforce, prevents accidental drift.

---

## Aliases (Renames Preserve History)

A node has an `aliases: []` field carrying former IDs:

```yaml
id: ai-engineering.context-engineering          # current canonical ID
aliases:
  - ai-engineering.context-and-prompt-engineering   # former ID, still resolvable
  - ai-engineering.prompt-engineering               # earlier form
```

**Rules:**

- Resolving a node by ID OR by any alias returns the same node.
- Aliases are **never reused** as canonical IDs for *another* node.
- Aliases accumulate forever — they're cheap and they're the reason renames don't break references.
- An ID that is currently in use as a canonical ID *cannot* be added as an alias to a different node.

### The Rename Command

```bash
learning-fleet substrate rename <old-id> <new-id>
```

Performs atomically:

1. Validates `<new-id>` format and uniqueness
2. Updates the node file: sets `id: <new-id>`, prepends `<old-id>` to `aliases`
3. Renames the file on disk if filesystem layout depends on ID
4. Walks every other substrate node and updates references in `parents`, `children`, `related`, `prerequisites`, `canonical_refs[].source_node` (if any), `syllabus.by_subtopic[].route_to`
5. Walks learner state files and updates `topics: { <node-id>: ... }` keys
6. Walks proposals and updates `target_node_id`
7. Appends a line to `library/substrate/_renames.log`:
   ```
   2026-05-20T14:30:00Z  old-id  →  new-id  (operator: wyn, reason: "...")
   ```

Dry-run mode (`--dry-run`) shows everything that would change without writing.

---

## Deletion: Use Deprecation

Nodes are **never deleted**. They transition to `status: deprecated`:

```yaml
id: ai-engineering.cutting-edge-players
status: deprecated
superseded_by: ai-engineering.foundational-labs-and-companies
deprecated_at: "2026-05-20"
deprecation_reason: "Renamed and refocused — see superseded_by."
```

A deprecated node:
- Is still resolvable by ID (and any aliases)
- Surfaces a deprecation notice in the learner OS when referenced
- Is excluded from new plan generation
- Is included in the substrate index for historical reference and trace replay
- May be hidden from default bookshelf renders (configurable)

`superseded_by` is optional. If the node simply isn't relevant anymore, leave it null.

IDs of deprecated nodes are NEVER reused for new nodes.

---

## ID Generation Guidance

For a new node, the canonical pattern:

1. Pick the primary parent's ID
2. Slugify the title: lowercase, replace spaces with hyphens, strip non-`[a-z0-9-]` characters
3. Concatenate: `<parent-id>.<slugified-title>`
4. Manually shorten if absurdly long; preserve meaning

**Examples:**

| Parent | Title | Generated ID |
|---|---|---|
| `ai-engineering.knowledge-and-retrieval` | "Retrieval-Augmented Generation" | `ai-engineering.knowledge-and-retrieval.retrieval-augmented-generation` (long) |
| | (Manual shortening to topic-level under the field) | `ai-engineering.rag-and-retrieval` |
| `ai-engineering.rag-and-retrieval` | "Cross-encoder Reranking" | `ai-engineering.rag-and-retrieval.cross-encoder-reranking` |
| `formal-sciences.mathematics.linear-algebra` | "Vector Spaces" | `formal-sciences.mathematics.linear-algebra.vector-spaces` |

Use **abbreviations only when universally recognized in the field**: `rag`, `cnn`, `gan`, `llm` are fine. `embed-eng` is not.

### When To Shorten Hierarchy

Two strategies for keeping IDs readable:

- **Collapse intermediate segments** — `ai-engineering.rag-and-retrieval` instead of `ai-engineering.knowledge-and-retrieval.retrieval-augmented-generation`. Used when the field-level segment is implicit from the topic name.
- **Keep full hierarchy for ambiguous topics** — `formal-sciences.mathematics.linear-algebra.vector-spaces` because "vector spaces" alone is ambiguous (CS? math? physics?).

This is judgment, not a rule. The bias is **readability over strict hierarchy**.

---

## Per-Artifact ID Rules

Substrate IDs are documented above. Other artifacts:

| Artifact | ID format | Example |
|---|---|---|
| Substrate node | dotted, this doc | `ai-engineering.rag-and-retrieval` |
| Reference | `<kind>:<slug>` | `paper:lewis-2020-rag`, `book:rag-handbook-2025`, `primer:rag-and-retrieval`, `lab:basic-rag-lab` |
| Contributor (person) | kebab-case full name or known handle | `patrick-lewis`, `douwe-kiela` |
| Contributor (org) | kebab-case name | `facebook-ai-research`, `cohere`, `anthropic` |
| Learner profile | kebab-case identifier (often a name or handle) | `wyn`, `platform-team` |
| Plan | ULID | `01HXYZ...` |
| Proposal | ULID | `01HXYZ...` |
| Trace run | ULID | `01HXYZ...` |

Why ULIDs for ephemeral artifacts: sortable, no collisions, no negotiation required, easy to extract by date.

Why kebab-case for people/orgs: cross-reference with VIAF/ORCID via `external_ids`, but the substrate ID is human-readable.

---

## Anti-Patterns To Avoid

- **Using IDs to encode metadata.** No `ai-engineering.advanced.rag-and-retrieval`. Advanced-ness goes in `tier`, not in the ID.
- **Versioning in the ID.** No `rag-and-retrieval-v2`. Schema versioning is per-artifact; conceptual versioning is by deprecation + supersession.
- **Numeric prefixes for ordering.** No `01-rag`, `02-embeddings`. Order is computed from tier + topological sort, not embedded in IDs.
- **Underscores or camelCase.** Always lowercase + hyphens.
- **Personal abbreviations.** If only you know what `kbr-rag` means, the substrate doesn't.

---

## Cross-References

- [`node-schema.md`](node-schema.md) — `id` field constraints
- [`taxonomy.md`](taxonomy.md) — depth strategy that informs hierarchy
- [`bootstrap.md`](bootstrap.md) — inventory step proposes IDs from primer filenames
- [`../architecture/schema-management.md`](../architecture/schema-management.md) — `aliases` field added via minor schema bumps
- [`../architecture/repo-layout.md`](../architecture/repo-layout.md) — how IDs map to filesystem paths
