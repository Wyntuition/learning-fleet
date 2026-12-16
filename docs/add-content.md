# Playbook: add content to the library

This is the step list for an agent (or a person) who adds learning content. Use it for four jobs:

- **A. New discipline**: a new shelf, such as Science or AI Engineering.
- **B. New topic**: a new primer in a discipline that exists.
- **C. New content in a topic**: add to or fix a primer that exists, or make it complete.
- **D. Fact check**: check the facts of primers that exist, fix the errors, and leave a record for the person who signs off.

Each job ends with the [final checklist](#final-checklist). Do not say that the work is done before every item on it is true.

The rules live in other docs. This playbook puts them in order and links to them:

| Doc | What it tells you |
|---|---|
| [`substrate/doc-schema.md`](substrate/doc-schema.md) | Front matter, doc types, required sections, Check Your Understanding |
| [`../LEARNING-STRATEGY.md`](../LEARNING-STRATEGY.md) §II–III | How to research, outline and write a primer; voice and format rules |
| [`learner/content-principles.md`](learner/content-principles.md) | The 14 rules for how a primer teaches, and the diagram kinds |
| [`learner/topic-completeness.md`](learner/topic-completeness.md) | Reference outlines, topic `level`, what "complete" means |
| [`learner/bites-and-cards.md`](learner/bites-and-cards.md) | How a primer splits into bites; how to write a cards file |
| [`substrate/id-conventions.md`](substrate/id-conventions.md) | How to name ids |

---

## Self-checks

Run these commands from the repo root. Each one tells you what is wrong. Fix it and run the command again.

| Command | What it checks | Done when |
|---|---|---|
| `bun run learn -- schema concept-primer` (or `primer`) | Prints the sections that a doc type must have. Run it before you write. | – |
| `bun run learn -- check` | Format of every doc, node, goal, outline and cards file. Links, sections, glossary, questions. | `0 errors`. Fix the warnings that are about your files, except `node.planned`. |
| `bun run learn -- check <path> --citations` | The cited papers exist, with these titles and years (Crossref, DataCite). | No errors for your file |
| `bun run learn -- coverage <primer>` | The topic is complete: every bite has a card, every glossary term is taught, every required outline idea is covered, every diagram is there. | `complete` |
| `bun run learn -- verify <path> --scope facts --by agent:<name> --notes "..."` | Records a fact check that you did. | – |
| `scripts/check.sh` | Typecheck, tests (some read the library) and the user guide check. | All pass |

Rules for `verify`:

- An agent always uses `--by agent:<name>`. Never write a person's name.
- An agent never sets `--status stable`. A person must sign off first (in the web app's **Sign off** view).
- Record a fact check only for checks that you really did. Say in `--notes` what you checked.

---

## A. New discipline

A new discipline is a bigger piece of work, but it is content only, so it does **not** use OpenSpec (OpenSpec is for changes to how the app behaves, see [`openspec.md`](openspec.md)). Do steps 1 to 4 first and get the owner's approval for the boundary and the topic list. The discipline file, the shelf index and the planned nodes are the plan: the topics with no primer yet are the work that is left. Then do these steps.

1. **Set the boundary and the topics.** Follow [LEARNING-STRATEGY.md §II Steps 1–3](../LEARNING-STRATEGY.md#ii-the-process): what is in and out, 8–15 topics, and four tiers. A tier is a subject area, not a difficulty.
2. **Add the discipline file.** `library/substrate/disciplines/<id>.yaml`:

   ```yaml
   id: science
   title: Science
   description: >-
     One or two sentences: what the shelf covers and what it assumes.
   library_dir: library/science
   tiers:
     1: Foundations
     2: The Physical World
     3: The Living World
     4: Earth and Cosmos
   ```

3. **Add one node file for each topic.** Do [B step 1](#b-new-topic) for every topic. A topic with no primer yet is **planned**: leave out `primer_path`. The path shows it as unwritten, and `check` gives a `node.planned` warning, not an error.
4. **Add the shelf index.** `library/<dir>/README.md` with `type: index`. It must link every doc in the folder. Copy the shape of [`library/science/README.md`](../library/science/README.md): an intro, then the topics by tier.
5. **Write the first 2 or 3 primers** to set the voice and depth. Do B steps 2–6 for each. Then write the rest in batches of 3 ([LEARNING-STRATEGY.md §V](../LEARNING-STRATEGY.md#v-reproducing-this-library-for-another-discipline)).
6. **Add a goal (optional).** `library/goals/<goal>.yaml`. List only the end topics. The prerequisites fill in the path.

   ```yaml
   id: understand-the-world
   title: Understand the world through science
   description: One sentence on what the learner can do at the end.
   target_node_ids:
     - science.ecology
     - science.cosmology
   ```

7. **Run the self-checks** and the [final checklist](#final-checklist).

---

## B. New topic

1. **Add the node.** `library/substrate/nodes/<discipline>.<topic>.yaml`:

   ```yaml
   id: science.chemistry               # <discipline>.<topic>, lowercase, hyphens
   title: Atoms, Bonds, and Reactions  # same as the primer's H1
   one_liner: One sentence on what the topic covers.
   tier: 2                             # 1-4: the discipline's subject area
   level: intro                        # intro | intermediate | advanced: how deep the primer goes
   prerequisites:                      # topics to read first; these set the reading order
     - science.quantum-physics
   related:
     - science.cells-and-molecules
   primer_path: library/science/chemistry.md   # leave out while the topic is planned
   discipline: science
   ```

   Every id in `prerequisites` and `related` must exist. Do not make a cycle of prerequisites.

2. **Write the reference outline first.** `library/<dir>/<primer>.outline.yaml`. Take the key ideas from a recognised syllabus or textbook (for example AP or IB course descriptions, OpenStax, a standard university text) and name it under `sources`. Give each idea its `terms`, its `level`, and a `diagram` kind if the idea has parts, steps, a cycle, a hierarchy or a trend. See [topic-completeness.md §2](learner/topic-completeness.md#2-reference-outline-written-once-per-topic). Example: [`library/science/chemistry.outline.yaml`](../library/science/chemistry.outline.yaml).

   - Pick terms that a real treatment cannot avoid. Do not pick words only because they are in your draft.
   - The outline is a judgment. Say in your PR that a person must review it.

3. **Write the primer.** `library/<dir>/<topic>.md`.
   - Run `bun run learn -- schema concept-primer` (science-style topics) or `schema primer` (engineering topics) for the required sections.
   - Set `node: <id>` and `status: review` in the front matter. The `title` must be the same as the H1.
   - Follow the [style guide](../LEARNING-STRATEGY.md#iii-the-style-guide) and the [content principles](learner/content-principles.md). In short: one idea per `###` subsection (a bite), terms in **bold** where you teach them, a concrete example for each abstract rule, a worked example for each procedure, a diagram where the outline asks for one, and plain words.
   - Add a sister-primer line, and add the reverse link in each sister primer.
   - Add 5–10 Check Your Understanding questions, each with a kind tag and a hidden answer. Use at least 3 kinds.
   - Every glossary term must appear in **bold** in a bite.
   - Each claim needs a source in Key References. Never write "studies show" without a name.

4. **Write the cards.** `library/<dir>/<primer>.cards.yaml`. Give each bite one or two cards. The answer must be in the bite's text. See [bites-and-cards.md](learner/bites-and-cards.md#writing-a-cards-file). Example: [`library/science/chemistry.cards.yaml`](../library/science/chemistry.cards.yaml).

5. **Link the topic.** Set `primer_path` on the node. Add the primer to the shelf `README.md` under its tier. If a goal should include the topic, add it to the goal or make sure a target topic lists it as a prerequisite.

6. **Run the self-checks** until `check` has 0 errors and `coverage <primer>` says `complete`. Then do the [final checklist](#final-checklist).

---

## C. New content in a topic

Use this to add a section, fix a fact, or fill the gaps that `coverage` reports.

1. **Read the topic's state.** Run `bun run learn -- coverage library/<dir>/<primer>.md`. It lists bites with no card, glossary terms not taught, required outline ideas not covered, and missing diagrams.
2. **If the topic has no outline,** write one first ([B step 2](#b-new-topic)). If the topic's node has no `level`, set it.
3. **Edit the primer.**
   - Put each new idea in its own `###` subsection, or in the bite where the outline says (`bite:`). An idea is covered only when **one** bite names all of its terms.
   - Add a diagram where an idea has `diagram:` (a ` ```mermaid ` block or an image; a table counts as a comparison). See the [diagram kinds](learner/content-principles.md#diagram-kinds).
   - Put new key terms in **bold** and add them to the glossary.
   - Add a reference for each new fact.
   - If you rename a heading, its anchor changes. Learners see the section as edited. Update the `bite:` fields in the cards and outline files that use the old name.
4. **Add cards** for each new bite, and for each bite that `coverage` lists with "no card". Keep the `id` of a card that you edit. A new `id` is a new card for every learner.
5. **Run the self-checks** and do the [final checklist](#final-checklist).

A bigger fill (many ideas, or a level change from `intro` to `intermediate`) is a separate change. Ask the person to approve it before you start.

## D. Fact check

Use this to check the facts of one primer or a whole shelf. A fact check has four parts. An agent does parts 1–3. Only a person does part 4. A check is not done until parts 1–3 are done for every primer in scope.

1. **Check and fix.** Read the whole primer: the body, every worked example, the Check Your Understanding answers, the Key References, and the primer's `.cards.yaml`.
   - Check dates, names, numbers, quotes and attributions. Do the arithmetic again. Look for statements that have become out of date, and search the web for anything that can change.
   - Fix each error you are sure of with the smallest edit, in the primer's style. If a card or a quiz answer repeats the error, fix it too.
   - Do not change what you could not confirm. Write it down for part 3.
2. **Record the check** on each primer that you checked, also when you found no errors:

   ```bash
   bun run learn -- verify library/<dir>/<primer>.md --scope facts --by agent:fact-checker \
     --notes "What you checked. N fixed, M left for a person; see reports/fact-check/<primer>.md."
   ```

   Never set `--status stable`, and never use a person's name.
3. **Write a report** for each primer at `reports/fact-check/<primer>.md`. If the file exists, update it. The web app's **Sign off** view shows it next to the primer. Use this form:

   ```markdown
   # Fact check: <primer title>
   Checked: <date> by agent:fact-checker · File: library/<dir>/<primer>.md
   Summary: N fixed · M left for a person

   ## Fixes to check by hand
   - <what was wrong, what it says now, and the source>

   ## Not verified
   - <a claim you could not confirm, and why>
   ```

   The `File:` line ties the report to one primer. Items under the headings "check by hand" and "Not verified" become items that the person must tick in Sign off. If you found no errors, write `## Result` and "No factual errors found." instead of the fixes list.
4. **Sign-off (a person).** After the PR merges, the person opens each primer in the **Sign off** view, checks the flagged items, and marks it `stable` when satisfied.

The PR lists the fixes by primer and says which claims are left for a person. Then do the [final checklist](#final-checklist).

---

## Final checklist

Copy this list into your PR description and tick each item. Leave out the items that are not about your job (A, B or C).

**Files**

- [ ] Discipline file has `id`, `title`, `library_dir` and all four tier names. *(A)*
- [ ] Each topic has a node with `tier`, `level`, `prerequisites` and `discipline`. Every id that it names exists. *(A, B)*
- [ ] Shelf `README.md` links every primer, by tier. *(A, B)*
- [ ] Node `primer_path` points to the primer, and the primer's `node:` points back. *(B)*
- [ ] Goal file lists only end topics, and every id exists. *(A, if you added a goal)*

**Content**

- [ ] The outline names its sources and was not made to fit the draft. A person must still review it. *(B, C)*
- [ ] Each `###` subsection teaches one idea. Each abstract rule has an example; each procedure has a worked example.
- [ ] Each diagram that the outline asks for is in its bite.
- [ ] Each fact has a reference. No "studies show" without a name.
- [ ] Sister-primer links go both ways.
- [ ] Plain words: short sentences, one claim each, terms defined before use.

**Checks**

- [ ] `bun run learn -- check` shows 0 errors, and no new warnings for your files (except `node.planned`).
- [ ] `bun run learn -- check <primer> --citations` shows no errors.
- [ ] `bun run learn -- coverage <primer>` says `complete`, or the PR says which gaps are left and why.
- [ ] `scripts/check.sh` passes. Content alone (`library/`) needs no user guide change. If you also changed a screen or a CLI command, update its page in `docs/guide/`.
- [ ] If you checked facts, you recorded it with `learn verify --by agent:<name>` and wrote `reports/fact-check/<primer>.md` ([D](#d-fact-check)). The status is still `review`.

**PR**

- [ ] The PR lists what a person must review: the outline, the cards, and the facts you could not check.
