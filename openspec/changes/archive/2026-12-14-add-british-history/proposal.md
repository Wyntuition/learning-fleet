# Proposal: add the History of Britain shelf

## Why

The owner wants the complete history of Britain, about 5,000 years, in the library. The World History shelf tells the story of the whole world at intro level, and it mentions Britain only in passing. One primer cannot hold 5,000 years of one country at a useful depth: a primer has about 15 to 25 key ideas. So this is a new shelf, not one topic.

The owner also wants to use it as a test of how well the system takes in a large body of history. The design lists what worked and what did not.

## What Changes

- **New shelf** (discipline) `british-history`: History of Britain, with four tiers in time order: Prehistoric and Roman, Medieval, Early Modern, Modern.
- **12 topic nodes.** One survey topic, *Britain in 5,000 Years* (intro), tells the whole story in one primer. Eleven period topics (intermediate) tell each part in more detail. Each period lists the one before it as a prerequisite, so the path is in time order.
- **First 2 primers**, each with an outline, cards and complete coverage: *Britain in 5,000 Years* and *Stonehenge and the Bronze Age*.
- **Goal** `know-the-history-of-britain`. It lists only the end topic, Britain since 1945; the prerequisite chain fills in the other 11 topics.
- **Shelf index** `library/british-history/README.md`.
- **Map:** 12 new map topics under History and archaeology (0222), one for each node, with the same level.
- **Sister links** with Human Origins and The Modern World.
- The other 10 primers come in batches of 3, one PR each, after the owner approves the topic list.

## Out of scope

- Code changes in the app. Gaps that the test found are listed in the design as possible later changes.
- A separate Irish history shelf. Ireland is in the story where it joins Britain's.
- Signing off a primer as `stable`. A person does that.

## Capabilities

### New Capabilities

- `british-history`: the library has a History of Britain shelf with complete primers.

### Modified Capabilities

- None.

## Impact

- Data only, in `library/`: 1 discipline file, 12 nodes, 2 primers with outlines and cards, a shelf index, 12 map entries in `library/map/domains/02-arts-and-humanities.yaml`, sister links in 2 World History primers.
- `docs/substrate/knowledge-map.html` is rebuilt with `bun run learn map --html`.
