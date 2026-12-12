# Content principles: how a primer teaches

The rules every primer follows, the evidence for each, and how each is checked. `learning-science.md` covers the other half: how quizzes and reviews work. `docs/principles.md` covers how the project is built.

**Checked by:** *auto* = `bun run learn check` or `bun run learn coverage` finds it with no setup. *outline* = found once the topic has a reference outline (`<primer>.outline.yaml`). *review* = a person judges it at sign-off.

| # | Principle | Evidence | Checked by |
|---|---|---|---|
| 1 | **Complete against a reference.** A topic covers the key ideas of a recognised syllabus or textbook at its stated level, and says which one. | Constructive alignment: teaching and checks follow stated outcomes (Biggs 1996). | outline: every required idea is found in a bite |
| 2 | **One idea per bite.** Each `###` subsection teaches one cohesive idea, usually 1–3 minutes of reading; split long ideas at natural breaks, never mid-thought. | Segmenting: learner-paced segments beat one continuous stream (Mayer & Pilegard 2014). | auto: bites are subsections; one over ~450 words is split at a paragraph break |
| 3 | **Right level, stated.** Each topic names its level (intro, intermediate, advanced) and each outline idea has one, so you can see what is covered and what is next. | Expertise reversal: what helps novices can slow experts (Kalyuga et al. 2003). | outline: ideas by level; `level` on the topic node |
| 4 | **Prerequisites first.** A topic lists what it builds on; the path orders topics by it. | Prior knowledge is the strongest single predictor of new learning (Ausubel 1968); mastery learning (Bloom 1968). | auto: substrate `prerequisites` |
| 5 | **Signal what matters.** Headings name the idea; key terms are **bold** where they are taught and are in the glossary. | Signaling principle (Mayer 2009; van Gog 2014). | auto: every glossary term is taught in a bite |
| 6 | **Words plus a picture for structure and process.** An idea with parts, steps, a cycle, a hierarchy or a trend gets a labelled diagram in the same bite. | Dual coding (Paivio 1986); multimedia and spatial contiguity principles (Mayer 2009). | outline: `diagram:` kind on the idea, diagram present in its bite |
| 7 | **Concrete before abstract.** Every abstract rule comes with at least one familiar example. | Concrete examples aid understanding and transfer (Rawson, Thomas & Jacoby 2015; Weinstein, Madan & Sumeracki 2018). | review |
| 8 | **Show the steps.** A procedure (balancing an equation, a calculation) gets a worked example before practice. | Worked-example effect for novices (Sweller & Cooper 1985; Atkinson et al. 2000). | review; outline ideas for procedures |
| 9 | **Say why and how we know.** Claims come with the reason and the evidence (a "How We Know" section). | Elaborative interrogation and self-explanation (Dunlosky et al. 2013; Chi et al. 1994). | auto: required sections in the doc schema |
| 10 | **Name misconceptions and correct them.** | Refutation texts change misconceptions better than plain exposition (Tippett 2010). | auto: required sections in the doc schema |
| 11 | **Recall right after reading.** Every bite has at least one card, shown once after the bite and then spaced. | Retrieval practice and spacing; see `learning-science.md`. | auto: every bite has a card |
| 12 | **Questions of several kinds.** Self-checks mix recall, explain, apply and misconception questions and touch every section. | Deep questions build transfer (Chi et al. 1994; Dunlosky et al. 2013). | auto: question kinds; questions touch every section |
| 13 | **Cut what does not teach.** No decoration, side stories that do not serve the idea, or repeated text. | Coherence principle (Mayer 2009). | review |
| 14 | **Plain words.** Short sentences, one claim each, terms defined before use. | House style (close to ASD-STE100 Simplified Technical English). | review |

## Diagram kinds

An outline idea can ask for one of these. Mermaid (` ```mermaid ` blocks) draws most of them in the app; an image also counts. A table counts as a comparison.

| Kind | Use it for | Mermaid |
|---|---|---|
| process | steps in order (a reaction, a pipeline) | `flowchart LR` |
| cycle | steps that repeat (water cycle, agent loop) | `flowchart` with a loop back |
| hierarchy | classification, parts of a whole | `flowchart TD`, `mindmap` |
| timeline | discoveries or events in time | `timeline` |
| comparison | two or more things side by side | a Markdown table, `quadrantChart` |
| cause-effect | what changes what | `flowchart LR` with labelled arrows |
| concept-map | how many ideas connect | `flowchart` |
| structure | a labelled picture of parts (an atom, a cell) | an image, or `block-beta` |
| graph | a quantity against another (energy over a reaction) | `xychart-beta`, or an image |

## References

- Atkinson, R. K., Derry, S. J., Renkl, A., & Wortham, D. (2000). Learning from examples. *Review of Educational Research*, 70(2).
- Ausubel, D. P. (1968). *Educational Psychology: A Cognitive View.*
- Biggs, J. (1996). Enhancing teaching through constructive alignment. *Higher Education*, 32.
- Kalyuga, S., Ayres, P., Chandler, P., & Sweller, J. (2003). The expertise reversal effect. *Educational Psychologist*, 38(1).
- Mayer, R. E. (2009). *Multimedia Learning* (2nd ed.). Mayer, R. E., & Pilegard, C. (2014), in *The Cambridge Handbook of Multimedia Learning* (2nd ed.).
- Paivio, A. (1986). *Mental Representations: A Dual Coding Approach.*
- Rawson, K. A., Thomas, R. C., & Jacoby, L. L. (2015). The power of examples. *Educational Psychology Review*, 27.
- Sweller, J., & Cooper, G. A. (1985). The use of worked examples as a substitute for problem solving in learning algebra. *Cognition and Instruction*, 2(1).
- Tippett, C. D. (2010). Refutation text in science education: a review. *International Journal of Science and Mathematics Education*, 8.
- Weinstein, Y., Madan, C. R., & Sumeracki, M. A. (2018). Teaching the science of learning. *Cognitive Research: Principles and Implications*, 3.
- Others as cited in `learning-science.md`.
