# Substrate: Knowledge Doc Schema

Every markdown file under `library/` is a typed knowledge doc. Its YAML front matter says what kind of doc it is and whether anyone has fact-checked it; its body must follow the structure for that type. `learn check` enforces both.

Source of truth: `DOC_TYPE_SPECS` and `DocFrontMatterSchema` in [`packages/contract/src/docs.ts`](../../packages/contract/src/docs.ts). The prose style guide in [`LEARNING-STRATEGY.md` §III](../../LEARNING-STRATEGY.md) is the human version of the primer spec; `bun run learn -- schema <type>` prints the current rules.

---

## Front Matter

```yaml
---
type: primer                  # primer | concept-primer | lab | decision | design-note | index
title: RAG and Retrieval Systems   # must match the H1
status: review                # draft | review | stable | deprecated
node: ai-engineering.rag-and-retrieval   # substrate node this doc serves
written: 2026-04-06
review_interval_months: 12    # optional; overrides the type default, null = permanent
decision_status: accepted     # decision docs only
reviews:                      # appended by `learn verify`
  - { date: 2026-11-25, by: wyn, scope: facts, notes: "Checked model names and prices" }
---
```

`status` is the knowledge lifecycle, not the decision outcome:

| Status | Meaning | Gate |
|---|---|---|
| `draft` | Being written (normally lives in `proposals/`) | none |
| `review` | Written, not yet trusted | none |
| `stable` | Safe to rely on | no per-doc errors **and** an in-date `facts`/`full` review, at least one by a person |
| `deprecated` | Kept for history | none |

Automated reviewers record themselves as `by: agent:<name>` (e.g. `agent:claim-checker`). Their reviews count toward `verified`, but `stable` also needs a `facts` or `full` review whose `by` is not an agent.

People sign off in the web app's **Sign off** view. It refuses blank or `agent:` names and requires at least one checklist item. It writes the ticked checklist, the number of flagged items checked and the references opened into the review's `notes`. Agent reports that the view shows live at `reports/<kind>/<doc-stem>.md`; a report's `File:` line ties it to one doc. Headings such as "Check by hand", "Residual doubts" or "Not verified" list items left for a person, and `Verdict: fixed …` answer keys appear as agent fixes to confirm.

---

## Doc Types

| Type | Required structure (errors) | Recommended (warnings) | Fact check valid |
|---|---|---|---|
| `primer` | one H1, Anti-Patterns, Key References, Glossary | Roman-numbered sections, sister-primer line (reciprocated), starting-point section, Check Your Understanding, ≥5 dated refs with ≥60% recent, 15–25 glossary terms, 400–600 lines | 12 months |
| `concept-primer` | one H1, How We Know, Common Misconceptions, Check Your Understanding, Key References, Glossary | Roman-numbered sections, sister-primer line (reciprocated), Open Questions, ≥5 references with a year or URL (no recency rule), 15–25 glossary terms, 250–650 lines | 24 months |
| `lab` | Prerequisites, ≥3 `## Exercise N`, What to Try Next | code block per exercise, link back to primer, 150–450 lines | 12 months |
| `decision` | Context, Options Considered (≥2 `###`), Decision, Consequences, `decision_status` | Evidence section, 30–80 lines | permanent |
| `design-note` | one H1 | — | 6 months |
| `index` | one H1 | links every doc beneath its directory | permanent |

All types: no `TODO`/`TBD`/`FIXME`, no empty sections, relative links resolve, no unattributed claims ("studies show…").

### Check Your Understanding

Retrieval-practice questions that `learn quiz` and `learn review` read. An unnumbered `## Check Your Understanding` section sits before Key References. It has 5–10 numbered questions, and each answer is hidden in `<details>` so it stays collapsed while you read:

```markdown
1. [explain] Why does a feather fall slower than a hammer on Earth but not on the Moon?
   <details><summary>Answer</summary>

   Air resistance. Without air, everything falls with the same acceleration.
   </details>
```

| Kind | Asks the reader to | Why it's there |
|---|---|---|
| `recall` | state a fact or definition | the base layer; fragile on its own |
| `explain` | say why or how | self-explanation builds connected understanding |
| `apply` | use the idea in a new situation | tests transfer, not recognition |
| `misconception` | spot what's wrong in a plausible claim | confronts the wrong model directly |

Rules: a question without an answer is an error, because the quiz cannot grade it. An untagged question, or a set using fewer than 3 kinds, is a warning. Question ids come from the question text, so rewording a question resets its history. See [`../learner/learning-science.md`](../learner/learning-science.md) for how answers are scheduled.

Each question is linked automatically to the body section that best covers its answer, so a miss can say "reread §…". The link uses terms shared by the question, its answer and the section, so an answer that uses the section's own vocabulary links reliably.

Section anchors follow GitHub's rules (lowercase, punctuation dropped, each space a hyphen), so `#iv-testing-ideas-prediction-and-experiment` works in the web reader as well as on GitHub. Renaming a heading changes its anchor and counts as an edit to that section for learners' "edited since learned" flags.

Library-wide: each substrate node's `primer_path`/`lab_path` exists, has the right `type`, and points back via `node`; primers link their lab. A node without `primer_path` is a **planned** topic (warning, not error): it appears on paths and shelves, marked unwritten.

---

## Adding A Discipline

For the full step list (new discipline, new topic, or new content in a topic) with self-checks and a final checklist, see [`../add-content.md`](../add-content.md).

1. `library/substrate/disciplines/<id>.yaml` — title, `library_dir`, and names for tiers 1–4.
2. `library/substrate/nodes/<id>.<topic>.yaml` — one per topic with `discipline: <id>`, tier, and prerequisites. Omit `primer_path` for planned topics.
3. `library/<dir>/README.md` (`type: index`) and primers with `node:` set in front matter.
4. `library/goals/<goal>.yaml` listing the end topics; prerequisites fill in the path.
5. `bun run learn -- check` until there are no errors.

---

## What "Complete" And "Accurate" Mean Here

- **Complete** is checked mechanically: required sections present and non-empty, references and glossary populated, cross-links resolve and reciprocate, every doc is reachable from an index and a substrate node.
- **Accurate** cannot be proven by a parser. The schema makes it *auditable* instead: every fact check is recorded (who, when, scope), it expires after the type's interval, and `stable` is refused without one. `--online` additionally flags dead external links. `--citations` checks that cited works exist: DOIs and arXiv ids are resolved through Crossref and DataCite (an unresolvable DOI is an error, a title or year that disagrees with the record is a warning), and titles without an identifier are searched in Crossref (no match is a warning, since books, talks and blog posts are often missing). Results are cached in `.cache/citations.json` for 30 days. Learner signals (repeatedly missed questions, confusion notes) appear in `check` output as `learner.*` warnings. Claim-level checking (an LLM judge comparing claims against cited sources) is a future seam; see [`../architecture/llm-seams.md`](../architecture/llm-seams.md).

---

## Workflow

```bash
bun run learn -- schema primer                 # what a primer must contain
bun run learn -- check                         # whole library; exit 1 on errors
bun run learn -- check library/agent-systems/rag-and-retrieval.md --online
bun run learn -- check --citations             # do the cited papers exist, with these titles?
bun run learn -- verify library/agent-systems/rag-and-retrieval.md \
  --scope facts --notes "Re-checked vector DB landscape" --status stable
bun run learn -- maintain                      # refresh proposals for unverified/expired primers
```

The Library Builder Reviewer stage runs the same checks on drafts, so a draft that passes review already conforms to the schema.
