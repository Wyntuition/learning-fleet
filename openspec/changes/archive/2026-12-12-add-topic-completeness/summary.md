# Summary: check that topics are complete

**What you get:** one command (`bun run learn coverage`) and a table under **Library health** that say, for each topic, whether it is complete and what is missing.

**How it decides:**
1. **Shape:** every bite has a flash card, every glossary term is taught, questions touch every section. Automatic.
2. **Outline:** for each topic, a short list of the key ideas from a recognised syllabus or textbook, each with the words a bite must use, a level (intro, intermediate, advanced) and the kind of diagram it needs. I write it with sources; you review it once. The check then lists what the primer leaves out.

**Levels and areas:** each topic now says how deep it goes (chemistry: intro). Ideas above that level show as "to go deeper", not as gaps. The 1–4 tier stays as the subject area.

**Diagrams:** the app now draws Mermaid diagrams instead of showing code.

**Principles:** `docs/learner/content-principles.md` lists 14 rules for how a primer teaches, the research behind each, and how each is checked.

**Chemistry today:** complete at intro level: 36 of 36 ideas and 17 of 17 diagrams. States of matter and gas laws were added.

**All 28 topics now have an outline.** Science and How Models Work are intro; AI Engineering is intermediate. 556 of 570 required ideas are covered; 14 are missing (listed by `learn coverage --all`). The larger gaps are diagrams (26 of 102 present) and cards (502 of 977 bites have one). Filling those is a separate step for you to approve.

