# The knowledge map

The knowledge map is one list of all fields of knowledge. It shows what you can learn, how deep each topic goes, and which topics have a written primer. It is the "Depth 0" and "Depth 1" layer that [taxonomy.md](taxonomy.md) plans, with a first set of topics under each discipline.

Data: `library/map/`. Code: `packages/substrate/src/map.ts`. Command: `bun run learn map`.

## Structure

```
domain (11)  ->  discipline (84)  ->  topic (340)
```

- **Domain:** an ISCED-F 2013 broad field, with its official 2-digit code (`05` Natural sciences, mathematics and statistics). All 11 are on the map.
- **Discipline:** an ISCED-F 2013 detailed field, with its 4-digit code (`0533` Physics). Inter-disciplinary fields use the ISCED `xx88` code (`0588`). ISCED-F has no field for AI, so two disciplines are **augmented** (`augmented: true`): *Artificial intelligence and machine learning* and *AI engineering*. They carry the code of their ISCED narrow field (`061`).
- **Topic:** one thing to learn, about the size of one primer. Each topic has a `level` and can be a `foundation`.

A topic **links** a topic node with `node: science.chemistry`. It is **written** when that node has a primer (`primer_path`). All other topics are **planned**: they show the gap. A linked node can still be planned (for example `science.climate` today), so it is planned on the map too.

The map does not replace the shelves. A shelf (`library/substrate/disciplines/*.yaml`, for example *Science*) groups primers for reading and can hold topics from many map disciplines. Each topic node is on the map one time.

## Levels

Every topic has one level. The level tells how far into its discipline the topic is:

| Level | Meaning | Example (physics) |
|---|---|---|
| `intro` | First contact. No background in the field. High-school level or less. | Motion, forces and energy |
| `intermediate` | Needs the intro topics. Early university or a serious self-learner. | Classical mechanics (with calculus) |
| `advanced` | Needs the intermediate topics. Late university or specialist. | Quantum mechanics (formal) |

For a linked topic, the map level must be the same as the node's `level` (the depth the primer aims at). The check enforces this.

## Foundations

A small set of intro topics has `foundation: true`. Together they are a core across all of knowledge, like a liberal-arts core: how to learn, clear writing, numbers, probability and data, world history from human origins to today, world geography, ethics, how markets and government work, how science works, the human body, how computers work, and more. Today there are 50, and every domain has at least one.

History is the largest part of the core: six topics from human origins to today. The topics *Human origins and prehistory*, *Farming and settlement*, *First cities and states*, and *Writing, law and belief* match the four tiers of the planned History shelf.

Rules:
- A foundation topic must be `intro`.
- Every domain has at least one foundation topic.
- Keep the set small (the test allows 30 to 60).

## Profiles: choose your depth

A profile (`library/map/profiles/*.yaml`) chooses a depth for each domain and discipline. The depth is one of:

| Depth | Topics selected |
|---|---|
| `none` | None |
| `foundations` | Foundation topics only |
| `intro` | All intro topics (and foundations) |
| `intermediate` | Intro and intermediate |
| `advanced` | All levels |

A discipline setting beats a domain setting, and a domain setting beats the `default`.

```yaml
id: ai-builder
title: AI builder
default: foundations          # a small core everywhere
domains:
  natural-sciences: intro     # all intro science
  ict: intermediate
disciplines:
  artificial-intelligence: advanced
  ai-engineering: advanced
```

Profiles today:

| Profile | What it selects | Topics |
|---|---|---|
| `foundations` | The core set only | 50 |
| `ai-builder` | Foundations, intro science, deep AI and software | 109 |
| `well-rounded` | All intro topics, intermediate in core academic subjects | 144 |
| `everything` | The whole map | 340 |

Profiles and goals are different. A **goal** (`library/goals/`) names target topics and builds a reading path from prerequisites. A **profile** chooses breadth and depth across the whole map. A later change can turn a profile into goals.

## Commands

```
bun run learn map                          # one line per domain, with counts
bun run learn map --profile foundations    # every topic the profile selects; ✓ = written
bun run learn map --profile ai-builder --json
bun run learn map --html                   # rebuild knowledge-map.html after you change the map
```

[`knowledge-map.html`](knowledge-map.html) draws the whole map: bars per domain, chips per topic, profile buttons and search. Download it and open it in a browser (GitHub shows only its source). A test fails when it is out of date with `library/map/`.

`bun test` runs `checkMap`, which fails when:
- an id is used two times,
- a topic id does not start with its discipline id,
- a discipline code is not in its domain,
- a foundation topic is not intro, or a domain has no foundation,
- a topic node is not on the map, is on it two times, or has a different level,
- a profile names an unknown domain or discipline.

## Add to the map

- **New topic:** add a line under its discipline. Use the id `<discipline-id>.<slug>`. Set `level`. Leave out `node` until the primer exists.
- **Primer written:** add `node: <node-id>` to its map topic, with the same level as the node.
- **New discipline:** use the ISCED-F detailed field and its code. If ISCED-F has no field for it, mark it `augmented: true` and give the 3-digit narrow field.

## Sources

- UNESCO Institute for Statistics, *International Standard Classification of Education: Fields of Education and Training 2013 (ISCED-F 2013)*. Domain and discipline names and codes.
- Topic lists per discipline are a first draft, informed by common university intro curricula. They are for review and are expected to change. Later, OpenAlex concepts can check them (see [taxonomy.md](taxonomy.md)).
