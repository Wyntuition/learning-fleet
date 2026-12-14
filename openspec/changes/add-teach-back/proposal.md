# Proposal: teach it back, with optional model grading

## Why

Self-checks ask one question at a time, and the learner grades a short answer. Nothing asks the learner to explain a whole topic, or a whole part of it, in their own words. Free recall of this kind ("explain it as if to a friend") is one of the strongest ways to find gaps and to make learning stick (see docs/learner/learning-science.md). The learner also grades every self-check alone, which can be too generous.

This was built once on Dec 9, 2026, but it was never pushed: GitHub refused the push, and the commits only went out as a patch file that is now lost (Linear TOD-30). This change builds it again on the current app (bites, cards, outlines).

## What changes

- A **Teach it back** screen for each written topic (`#teach=<node-id>`). The learner picks one part of the topic, or the whole topic, writes an explanation from memory, and then rates each key idea: missed, partly, or got it.
- **Parts and ideas come from the reference outline** (`<primer>.outline.yaml`): one part per outline group, and only the ideas at or below the topic's level. A part has 1 to 7 ideas, so a session takes about 5 minutes. Primers with no outline use their `##` sections. No new content files are needed.
- **Optional model grading.** When the server has an Anthropic API key, a "Check with AI" button sends the explanation and the list of ideas to Claude. Claude sets a rating and a short note for each idea, lists errors, and gives two or three sentences of feedback. The learner can change any rating before saving. With no key, the learner grades alone, as before.
- Each attempt is saved on the learner's topic state (`teachbacks`): date, part, text, ratings, score, who graded, and the model's feedback.
- After saving: the score, the ideas to review with a link to the bite that teaches each one, and a button for the next suggested part (never tried first, then the weakest).
- Entry points: the topic "⋯" menu, the self-check results, and the end of the bite reader.
- CLI: `bun run learn -- teachback [node-id] [--list] [--part ID | --all] [--file PATH] [--ai]`.
- Content: two more `[apply]` questions in each of the 16 science primers (8 → 10 questions; science primers had only 1 to 3 apply questions).

## Who it is for

wyn and invited learners, on a phone first.

## Out of scope

- Teach-back results do not change review dates yet. That is a separate change (Linear TOD-33), after this one and the review schedule setting (PR 21).
- Voice input. The phone keyboard's own dictation works in the text box.
- Model grading of ordinary self-check answers.
- Apply questions for shelves other than science.
