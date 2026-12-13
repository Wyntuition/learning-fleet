# Bites and flash cards

## Reading in bites

The web app splits each primer into **bites**, one cohesive idea each (usually one to three minutes), and shows one bite per screen. **Read** always opens bites; **Full page** in the reader shows the whole primer. Tap **Next** or swipe left. On a desktop, the arrow keys also work.

**Listen** reads the bite aloud with the device's own voice, highlights each paragraph as it goes, and goes on to the next bite by itself (the bite counts as read; its cards wait for the next card review instead of a quick recall). Pause, and change the speed (0.8× to 2×), in the bar above Back and Next. The screen stays on while listening, because phones stop speech when the screen locks.

How a primer splits (`packages/doc-check/src/bites.ts`):

- The text from a `##` heading to its first `###` is one bite. Each `###` subsection is one bite.
- Only a bite over about 450 words splits into parts of about equal size, only between paragraphs, between top-level list items, or between table rows (each part repeats the table header).
- A paragraph that ends with ":" stays with the table or list it introduces.
- A bite under 40 words joins the next bite in its section.
- Self-check, references and glossary are not bites.

Authors do not need to change primers. To steer a split, add a `###` heading.

When you read every bite of a section, the section counts as read in progress bars and the session plan. Ticking **mark read** on a whole section in the full page counts its bites as read too.

## Flash cards

A card belongs to one bite. Cards come from:

| Source | Where | Front → back |
|---|---|---|
| Glossary | the primer's `## Glossary` table, on the first bite that puts the term in bold | definition → term |
| Self-check | `## Check Your Understanding`, on the bite that best covers the answer | question → answer |
| Authored | `<primer>.cards.yaml` next to the primer | as written |
| Yours | select text in the reader, **Make a card** | as you write it |

A library card joins your deck only when you read its bite. You see it once right away (quick recall), and its first review is the next day. Your own cards join at once.

### Reviews

Open **Cards**. Think of the answer, tap **Show answer**, then grade:

- **Again**: due tomorrow; the review links back to the bite so you can relearn it. (On the fixed review plan, Again starts the plan again and Good or Easy moves on to the next gap; see docs/learner/learning-science.md, "Fixed review plan".)
- **Good**: the gap grows about 2.5 times (1 → 3 → 7 → 18 days …), using the same model as topic reviews (`nextStability` in `packages/learner/src/retention.ts`).
- **Easy**: a little more than Good.

At most 20 new cards start each day, and a session shows at most 30 cards. **Not useful** sets a card aside for good.

When the text of a bite changes, its cards show **Updated** and come back by the next day. A library card that is removed leaves your deck.

## Writing a cards file

`library/<shelf>/<primer>.cards.yaml`:

```yaml
cards:
  - id: isotopes-same-chemistry          # unique in this file; keep it when you edit the card
    bite: Isotopes                       # a ### heading, a ## section title, or a bite id like i-atoms/3
    front: Why do carbon-12 and carbon-14 behave almost the same in reactions?
    back: They have the same six protons and so the same electrons. Only the neutrons differ.
```

- Write one or two cards for each bite. The answer must be in the bite's text.
- Ask one thing per card. Prefer "why" and "how" over bare facts.
- Quote a front or back that contains ": " (YAML).
- Run `bun run learn check`: it reports a card whose bite is not found, a duplicate id, or an empty side.

Changing a card's `id` makes it a new card for everyone; their progress on the old one is dropped.

## Where data is stored

- `learners/<id>/cards.yaml`: your deck (one entry per card: due date, stability, grades) and the cards you made. On the Railway volume, so it is kept across deploys.
- `learners/<id>/state.yaml`: `bites_read` for each topic.
- `library/**/*.cards.yaml`: authored cards, in git.
