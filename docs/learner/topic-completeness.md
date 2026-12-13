# Is a topic complete?

`bun run learn coverage` (all topics) or `bun run learn coverage library/science/chemistry.md` (details). The web app shows the same under **Library health > Topic completeness**.

A topic is **complete** when both checks pass. To add or complete a topic step by step, see [`../add-content.md`](../add-content.md).

## 1. Shape (automatic)

- Every bite has at least one card.
- Every glossary term is taught (in bold, or named) in some bite.
- The self-check questions (and authored cards) touch every section. Reported, not required.

## 2. Reference outline (written once per topic)

`library/<shelf>/<primer>.outline.yaml` lists the key ideas a full treatment needs, taken from a recognised syllabus or textbook. Write it with Claude, then review it yourself: the outline is the judgment, the check is mechanical.

```yaml
sources:
  - title: AP Chemistry Course and Exam Description, units 1-9 (College Board, 2024)
    url: https://apcentral.collegeboard.org/courses/ap-chemistry/course
ideas:
  - id: periodic-trends
    group: Periodic table            # a heading for the report
    idea: Atom size and how tightly electrons are held change across a row and down a column
    terms: [across a row, down a column]   # one bite must name all of these (word starts, any case)
    level: intro                     # intro (default), intermediate or advanced
    diagram: comparison              # optional: the kind of diagram this idea needs
    bite: Why the Table Has Its Shape  # optional: where it should be
```

- An idea is **covered** when one bite names all its terms. Pick terms a real treatment cannot avoid, not words that happen to be in the primer.
- An idea is **required** when its level is at or below the topic's `level` (in `library/substrate/nodes/<id>.yaml`, default `intro`). Ideas above it are listed as "to go deeper".
- An idea with `diagram:` also needs a diagram in its bite (a ` ```mermaid ` block or an image; a table counts as a comparison). Kinds: see `content-principles.md`.
- `bun run learn check` reports a malformed outline (no sources, no terms, unknown level or diagram kind).

## Areas and levels

- **Area** = the topic's `tier` (1–4). Each discipline names its four tiers, for example Science: Foundations, The Physical World, The Living World, Earth and Cosmos. It says what a topic is about, not how hard it is.
- **Level** = how deep the topic goes: `intro`, `intermediate` or `advanced`. Set on the topic node; each outline idea has its own.
- Reading order comes from `prerequisites`, not from either.
