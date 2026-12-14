# Learner: The Learning Science Behind Quiz And Review

What the learner side does, which findings each feature rests on, and where the implementation is a heuristic rather than a measured fit. Code: `packages/learner/src/retention.ts` (scheduling, mastery) and `packages/cli/src/quiz.ts` (sessions).

---

## The Loop

```text
learn next                    what to read, plus a pretest prompt if it has questions
learn quiz <id> --pretest     guess before reading (optional)
  … read the primer …
learn quiz <id>               self-check: marks read, scores, schedules the first review
learn review                  what is due; --start runs a mixed session across due topics
learn status                  read vs understood, gaps, shaky topics, overconfidence
```

Each question: type or think an answer → rate confidence (1 guessing · 2 unsure · 3 sure) → see the answer → grade yourself (0 missed · 1 partly · 2 got it).

---

## Evidence → Feature

| Finding | Evidence | What the app does |
|---|---|---|
| **Retrieval beats rereading.** Recalling material strengthens memory more than reading it again. | Roediger & Karpicke 2006; meta-analyses: Adesope et al. 2017 (g ≈ 0.61, 272 effects), Yang et al. 2021 (classroom g ≈ 0.50, 222 studies). Dunlosky et al. 2013 rate practice testing "high utility" and rereading "low". | Every concept primer ends with self-check questions. A topic counts as *understood* only after you score ≥85% on one, not when you mark it read. |
| **Spacing beats massing,** and the best gap grows with how long you want to remember. | Cepeda et al. 2006 (meta-analysis); Cepeda et al. 2008: optimal gap ≈ 20–40% of a one-week retention horizon, ≈ 5–10% of a one-year horizon. | Review gaps expand roughly ×2.5 per success (1 → 3 → 8 → 20 → 50 days), capped at a year. |
| **Successive relearning:** retrieve to a criterion, then relearn in later sessions. This gives durable knowledge for little extra time. | Rawson & Dunlosky 2011; Rawson & Dunlosky 2022 review. | A failed review (<60%) resets the gap to one day, so a topic comes back until you recall it again. A topic is *durable* only after a success at a gap of 30+ days. |
| **Corrective feedback matters,** and errors you were confident about get corrected best (hypercorrection). | Butterfield & Metcalfe 2001; feedback moderates the testing effect in Yang et al. 2021. | You see the answer immediately after each question. High-confidence misses are listed at the end as "sure but wrong; reread these now". |
| **People misjudge their own learning.** Fluent rereading *feels* like knowing; massed study feels better than spaced study but works worse. | Kornell 2009; Soderstrom & Bjork 2015 (learning vs. performance); Bjork 1994 (desirable difficulties). | Confidence is recorded before the answer is shown. `status` flags topics where confidence exceeds score by more than 20 points. `mark read` reminds you that read is not understood. |
| **Pretesting helps** even when the guesses are wrong, as long as the answers follow. | Richland, Kornell & Kao 2009; Pan & Carpenter 2023 review. | `quiz --pretest` before reading. It is stored for calibration and never moves the schedule or mastery. |
| **Deep questions beat recall alone.** Explaining why, applying to new cases, and confronting misconceptions build transferable understanding. | Chi et al. 1994 (self-explanation); Dunlosky et al. 2013 (elaborative interrogation, self-explanation: moderate utility); refutation texts in science learning (Tippett 2010). | Questions carry a kind: `recall`, `explain`, `apply` or `misconception`. The doc checker warns when a set uses fewer than 3 kinds. |
| **Interleaving** helps tell similar ideas apart. | Rohrer & Taylor 2007; Brunmair & Richter 2019 meta-analysis: benefits are largest for confusable categories and unclear for dissimilar material. | `review --start` round-robins questions across due topics. For unrelated topics the main gain is spacing and less within-topic cueing, not discrimination. |
| **Mastery before moving on.** Weak prerequisites compound. | Bloom 1968 (mastery learning). | `next` warns when a prerequisite of the next topic scored below 60% on its last check. |
| **Don't make experts relearn what they know.** Instruction that helps novices can slow down people who already know the material (the expertise reversal effect). | Kalyuga et al. 2003; Kalyuga & Sweller 2004 (rapid diagnostic tests to tailor instruction). | `placement` asks 2 questions per unchecked topic on the goal path, favouring apply and explain over recall (recall is easy to fake by recognition). ≥85% tests you out: the topic is marked read and enters spaced review. 60–84% means skim, below 60% means read. A failed placement is not a "gap"; it only says what to read. |
| **Feedback should point at the fix.** Telling learners *where* the right answer is beats telling them only that they were wrong. | Hattie & Timperley 2007; Shute 2008 (formative feedback). | Each question is linked to the primer section that best covers its answer (term overlap weighted by rarity). Misses show "→ reread §…" and the GUI jumps straight to that heading. |
| **Short, regular sessions beat occasional long ones,** and starting is the hard part. | Spacing evidence above; implementation intentions (Gollwitzer & Sheeran 2006). | `session --minutes N` fills a time budget: due reviews first (they decay if skipped), then the next unread sections, then the self-check once every section is read. Reading resumes where you stopped (sections are ticked off one by one). Times assume 150 words a minute, a study pace for dense text. |

---

## The Scheduler

Per topic: `stability_days` (how long the topic should stay recallable) and `due`.

| Last self-check score | New stability | Mastery |
|---|---|---|
| ≥ 85% | max(old stability, days since last check) × 2.5 | `solid`; `durable` once stability ≥ 30 days |
| 60–84% | old stability × 1.2 | `shaky` |
| < 60% | 1 day | `gap` |

- Marking a topic read without a quiz schedules a first review for tomorrow.
- Using *days since last check* as the base means a success after a long, overdue gap earns more growth. This is FSRS's finding that reviews near forgetting raise stability most.
### Fixed review plan (a setting)

The scheduler above is the default ("growing gaps", like Anki and SuperMemo): gaps grow with each success and never end. A learner can switch to a **fixed plan** on the Review schedule screen (More > Review schedule, or Change on Today; CLI: `learn review-plan fixed 5,14`). It applies to topics and flash cards:

- Review after each gap in a list, in order. The preset is **5 days, then 2 weeks** (`gaps_days: [5, 14]`); the learner can type their own gaps (1 to 10 gaps, each 1 to 365 days).
- Pass (≥85% on a topic, Good or Easy on a card): go on to the next gap. Pass the last review and the item is **done**: nothing more is scheduled. A done topic shows as `durable`.
- Partly (60–84%, topics only): the same review again after the first gap.
- Miss (<60%, or Again on a card): the plan starts again; the next review is after the first gap.
- The self-check right after reading, or one before the review is due, is not a plan review: it starts the plan if none is running, and only a miss restarts it.
- Passing a placement check counts as the first review.
- A done card whose bite is edited comes back once. A done topic that you self-check again and do not pass goes back into the plan.
- Switching applies from each item's next review. Changing the gaps keeps progress. Switching back to growing gaps brings done items back: the next review is 2.5 × their last gap after the day they were done.

Evidence: a fixed plan trades the open-ended maintenance of growing gaps for a clear finish line. Two spaced reviews at expanding gaps give good retention over weeks to a few months (Cepeda et al. 2008; Rawson & Dunlosky 2011 found most of the gain of successive relearning in the first few sessions), but memory still decays after "done". For things you need for years, growing gaps are the safer default.

Stored in `learners/<id>/state.yaml` as `review_plan: { mode: growing | fixed, gaps_days: [...] }`, and per topic and card as `review_step` and `done`.

- `review` asks up to 4 questions per topic: last-missed first, then never-asked, then partly right, then known, oldest first within each band.

### Known limits

- **Topic-level, not card-level.** One schedule per topic, sampled through a few questions. This is coarser than flashcard schedulers, but it matches the unit you study.
- **Hand-set parameters.** The ×2.5, ×1.2, 85% and 60% values follow the published shape of spacing effects; they are not fitted to your data. The upgrade path is FSRS (Anki's scheduler since 23.10), which fits per-user forgetting curves. It is worth adopting once a learner has a few hundred graded answers in `state.yaml`.
- **Self-grading is lenient.** People tend to over-credit partial answers. Typed answers are stored (`response`) so an explain-back grader can later compare them with the answer key; see the next section.

---

## Learners As Doc Reviewers

Learning signals also expose doc problems, so they feed back into `learn check` and Library health as `learner.*` warnings:

- **Trouble questions** (`learner.trouble-question`): a question missed at least 3 times, and at least half the times asked, after reading (pretests don't count). Often the question is ambiguous or the section explains the idea poorly. Persistent misses are what Anki calls *leeches*, and its advice is the same: rewrite the item rather than keep drilling it.
- **Confusion notes** (`learner.confusion`): select a passage in the reader and press "I don't get this", or use `learn notes add`. Notes stay open until resolved.
- **Edited since learned:** when you recall a topic well, the app stores a hash of each primer section. If a section later changes, `status`, `review` and Today list the edited sections so you can skim them before the next check.

## Teach It Back

Free recall of a whole idea, in your own words, is one of the strongest study methods: it is self-explanation and retrieval practice together, and it shows gaps that short questions miss (Chi et al. 1994; Karpicke & Blunt 2011; Fiorella & Mayer 2016 on learning by teaching). The **Teach it back** screen (`#teach=<topic>`, or `learn teachback`) asks for it:

- You pick one part of a topic (an outline group, usually 2 to 6 ideas) or the whole topic, and write an explanation from memory. The ideas stay hidden while you write.
- Then you rate each outline idea: missed, partly, or got it. The score and the ideas to review, with a link to the bite to reread, come next.
- **Model grading (optional):** when the server has an Anthropic API key, Claude rates each idea, lists errors and gives short feedback. You can change any rating. This is the answer to lenient self-grading above.
- Teach-backs do not move review dates yet; the plan is to let a weak teach-back bring a review forward (Linear TOD-33).

---

## Not Built Yet (Ranked By Expected Value)

1. **Cross-topic synthesis questions.** Questions on an index or goal that need two primers at once (e.g. "why does the sky's color follow from the same physics as a thermal camera?"). Integration is where understanding of "the world" actually forms.
2. **Delayed confidence ratings at review time.** Judgments of learning made after a delay are far more accurate than immediate ones (Nelson & Dunlosky 1991). Asking "how well do you know X?" before a review starts would give a cheap calibration signal for the whole topic.
3. **Worked examples and diagrams in primers.** Dual coding and worked examples help most for novices; this is a writing guideline, not code.
4. **FSRS scheduling** once there is enough review history (see above).

---

## References

- Adesope, O., Trevisan, D. & Sundararajan, N. "Rethinking the Use of Tests: A Meta-Analysis of Practice Testing." *Review of Educational Research* 87, 2017. https://doi.org/10.3102/0034654316689306
- Bjork, R. A. "Memory and Metamemory Considerations in the Training of Human Beings." In *Metacognition*, MIT Press, 1994.
- Bloom, B. S. "Learning for Mastery." *Evaluation Comment* 1(2), 1968.
- Brunmair, M. & Richter, T. "Similarity Matters: A Meta-Analysis of Interleaved Learning and Its Moderators." *Psychological Bulletin* 145, 2019.
- Butterfield, B. & Metcalfe, J. "Errors Committed With High Confidence Are Hypercorrected." *JEP: Learning, Memory, and Cognition* 27, 2001.
- Cepeda, N. et al. "Distributed Practice in Verbal Recall Tasks: A Review and Quantitative Synthesis." *Psychological Bulletin* 132, 2006.
- Cepeda, N., Vul, E., Rohrer, D., Wixted, J. & Pashler, H. "Spacing Effects in Learning: A Temporal Ridgeline of Optimal Retention." *Psychological Science* 19, 2008.
- Chi, M. et al. "Eliciting Self-Explanations Improves Understanding." *Cognitive Science* 18, 1994.
- Dunlosky, J., Rawson, K., Marsh, E., Nathan, M. & Willingham, D. "Improving Students' Learning With Effective Learning Techniques." *Psychological Science in the Public Interest* 14, 2013.
- Gollwitzer, P. & Sheeran, P. "Implementation Intentions and Goal Achievement: A Meta-Analysis of Effects and Processes." *Advances in Experimental Social Psychology* 38, 2006.
- Hattie, J. & Timperley, H. "The Power of Feedback." *Review of Educational Research* 77, 2007.
- Kalyuga, S., Ayres, P., Chandler, P. & Sweller, J. "The Expertise Reversal Effect." *Educational Psychologist* 38, 2003.
- Kalyuga, S. & Sweller, J. "Measuring Knowledge to Optimize Cognitive Load Factors During Instruction." *Journal of Educational Psychology* 96, 2004.
- Kornell, N. "Optimising Learning Using Flashcards: Spacing Is More Effective Than Cramming." *Applied Cognitive Psychology* 23, 2009.
- Nelson, T. & Dunlosky, J. "When People's Judgments of Learning (JOLs) Are Extremely Accurate at Predicting Subsequent Recall: The 'Delayed-JOL Effect'." *Psychological Science* 2, 1991.
- Pan, S. & Carpenter, S. "Prequestioning and Pretesting Effects: A Review." *Educational Psychology Review* 35, 2023. https://doi.org/10.1007/s10648-023-09814-5
- Rawson, K. & Dunlosky, J. "Optimizing Schedules of Retrieval Practice for Durable and Efficient Learning: How Much Is Enough?" *JEP: General* 140, 2011.
- Rawson, K. & Dunlosky, J. "Successive Relearning: An Underexplored but Potent Technique for Obtaining and Maintaining Knowledge." *Current Directions in Psychological Science* 31, 2022.
- Richland, L., Kornell, N. & Kao, L. "The Pretesting Effect: Do Unsuccessful Retrieval Attempts Enhance Learning?" *JEP: Applied* 15, 2009. https://doi.org/10.1037/a0016496
- Roediger, H. & Karpicke, J. "Test-Enhanced Learning: Taking Memory Tests Improves Long-Term Retention." *Psychological Science* 17, 2006.
- Rohrer, D. & Taylor, K. "The Shuffling of Mathematics Problems Improves Learning." *Instructional Science* 35, 2007.
- Shute, V. "Focus on Formative Feedback." *Review of Educational Research* 78, 2008.
- Soderstrom, N. & Bjork, R. "Learning Versus Performance: An Integrative Review." *Perspectives on Psychological Science* 10, 2015.
- Tippett, C. "Refutation Text in Science Education: A Review of Two Decades of Research." *International Journal of Science and Mathematics Education* 8, 2010.
- Yang, C. et al. "Testing (Quizzing) Boosts Classroom Learning: A Systematic and Meta-Analytic Review." *Psychological Bulletin* 147, 2021. https://doi.org/10.1037/bul0000309
- Open Spaced Repetition. "FSRS" (Anki's scheduler). https://github.com/open-spaced-repetition/fsrs4anki
