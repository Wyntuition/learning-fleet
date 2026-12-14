---
type: concept-primer
title: How to Learn
status: review
node: thinking.how-to-learn
written: 2026-12-12
reviews:
  - date: 2026-12-14
    by: agent:fact-checker
    scope: facts
    notes: "Fact check of the body, quiz answers, references and cards. Checked:
      Dates, names, Ebbinghaus data, 8 quiz answers, cards. No errors found. 0
      fixed, 0 left for a person; see reports/fact-check/how-to-learn.md."
---

# How to Learn

Most people were never taught how to learn. They reread their notes, highlight the textbook, and cram the night before a test. These habits feel productive, but a major review of the research rated them among the weakest ways to study (Dunlosky et al. 2013). A few simple methods, such as testing yourself and spreading study over time, work much better, and they cost no extra hours. This primer explains how memory works, which methods the evidence supports, why our feelings about our own learning often mislead us, and what helps with skills, sleep and motivation.

Sister primers: [How to Teach and Explain](how-to-teach-and-explain.md), [How We Think: Heuristics and Biases](thinking-biases.md), [The Brain and the Mind](../science/brain-and-mind.md)

---

## I. How Memory Works

### Three stages

Psychologists describe memory in three stages. **Encoding** is getting information in: paying attention to it and making sense of it. **Storage** is keeping it over time. **Retrieval** is getting it back out when you need it.

```mermaid
flowchart LR
  A["Attention"] --> E["Encoding:<br/>make sense of it"]
  E --> S["Storage in<br/>long-term memory"]
  S --> R["Retrieval:<br/>bring it back"]
  R -- "each retrieval<br/>strengthens the path" --> S
```

A failure at any stage looks the same from the inside: "I forgot." But the causes differ. If you were scrolling your phone during a lecture, the information was never encoded. If you knew the answer yesterday but cannot recall it in the exam, storage may be fine and retrieval has failed. Good study methods target each stage. As the diagram shows, retrieval is not only an output: each time you recall something, you make it easier to recall again.

### Working memory is small

**Working memory** is the mental space where you hold and work on information right now, such as a phone number you are about to dial or the steps of a sum. It is very limited. Early work suggested about seven items (Miller 1956). Later research suggests about four meaningful units for most adults (Cowan 2001), and it fades within seconds unless you keep repeating it.

The way around this limit is the **chunk**: a group of items that you treat as one unit. The letters F B I C I A U S A are hard to hold as nine letters but easy as three chunks: FBI, CIA, USA. Chess masters can glance at a board from a real game and rebuild it almost perfectly, because they see familiar patterns of pieces as chunks. With pieces placed at random, they do little better than beginners (Chase & Simon 1973). Expertise is largely a store of chunks.

### Long-term memory and what you already know

**Long-term memory**, by contrast, has no known limit. Its contents are not stored as separate facts but in connected networks. A **schema** is an organised structure of knowledge about a topic, such as what happens in a restaurant or how a cell works. New information that fits a schema is easier to understand and to keep.

This is why **prior knowledge** matters so much. In a well-known study, students who knew a lot about baseball remembered a passage about a baseball game much better than students who knew little, even when the second group were stronger readers in general (Recht & Leslie 1988). What you already know is the most important factor in what you can learn next. So a good first step with any new topic is to build a simple framework, and then add detail to it.

### You remember what you think about

The psychologist Daniel Willingham puts the key rule simply: "memory is the residue of thought" (Willingham 2009). You remember what you think about, not what you merely see. If you read a page about the French Revolution while thinking about the font, you will remember the font.

So the way to encode something well is to think about its **meaning**. **Elaboration** means connecting new information to what you know: asking how and why it works, comparing it with something similar, and putting it into your own words. In a classic experiment, people who judged whether each word fitted a sentence remembered far more words than people who judged whether each word was in capital letters, although nobody had told either group to memorise anything (Craik & Tulving 1975).

### The forgetting curve

In the 1880s, Hermann **Ebbinghaus** memorised lists of nonsense syllables and tested himself after different delays. He found that forgetting is fast at first and then slows down. This pattern is called the **forgetting curve**. A modern replication found almost the same shape (Murre & Dros 2015).

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#2563eb"
---
xychart-beta
  title "Ebbinghaus forgetting curve (share of learning kept)"
  x-axis ["20 min", "1 hour", "9 hours", "1 day", "2 days", "6 days", "31 days"]
  y-axis "Percent kept" 0 --> 100
  line [58, 44, 36, 34, 28, 25, 21]
```

Ebbinghaus measured "savings": how much less time it took to relearn a list. Meaningful material is forgotten more slowly than nonsense syllables, but the shape is the same. The good news is that each time you review, the curve becomes flatter. Well-timed reviews can keep knowledge for years.

---

## II. Methods That Work

### Retrieval practice

The single best-supported study method is **retrieval practice**: trying to recall information from memory, instead of looking at it again. Flash cards, practice questions, and writing down everything you remember from a chapter are all retrieval practice. The finding that tests improve memory, not only measure it, is called the **testing effect**.

In one study, students read a short text. Some then read it three more times; others read it once and then tried three times to write down what they remembered. After five minutes, the rereaders did slightly better. After one week, the self-testers recalled 61% of the ideas, compared with 40% for the rereaders (Roediger & Karpicke 2006). Retrieval works even when you get answers wrong, as long as you then check the correct answer. The effort of searching memory is what strengthens it.

### Spacing

**Spacing** means spreading study over several sessions instead of doing it all at once. **Cramming** can get you through tomorrow's test, but most of it is gone within weeks. The same total time, spread out, gives much longer-lasting memory. This is one of the most reliable findings in psychology, confirmed in hundreds of studies (Cepeda et al. 2006).

How big should the gaps be? It depends on how long you want to remember. For a test in a week, reviewing after a day or two is good. For knowledge you want to keep for a year, gaps of several weeks work better (Cepeda et al. 2008). A simple rule: review soon after learning, then at longer and longer intervals.

### Flash cards and spaced repetition

**Flash cards** put retrieval and spacing together. You see a question on the front, try to recall the answer, then turn the card over to check. **Spaced repetition** means that cards you know well come back after longer and longer gaps, while cards you miss come back soon. The German journalist Sebastian Leitner described a paper version in the 1970s using boxes: a card moves to the next box when you get it right and back to the first box when you miss. Software such as SuperMemo and Anki does the scheduling for you.

This library's own flash cards work this way: each card is a question about one bite of a primer, and the review schedule grows as you remember it. Good cards ask one clear question, have a short answer, and are made from material you already understand. Cards are for keeping knowledge, not for learning it the first time.

### Interleaving

When you practise, you can do all problems of one kind, then all of the next kind (blocked practice), or mix them (**interleaving**). Blocked practice feels easier and gives better scores during practice. Interleaving gives better results later.

In one study, students learned to find the volumes of four kinds of solid. A week later, students who had practised with mixed problems scored 63% on a test, while students who had practised in blocks scored 20% (Rohrer & Taylor 2007). Mixing forces you to decide which method each problem needs, and that choice is exactly what a real test, or real life, demands. Interleaving works best for kinds of problems that look similar and are easy to confuse.

### Dual coding

**Dual coding** means combining words with pictures: a diagram, a timeline, a map or a simple sketch. Words and images are processed in partly separate ways, so using both gives two routes into memory (Paivio 1971). Students who learn from words with a relevant diagram usually do better than students who learn from words alone (Mayer 2009).

The picture must carry meaning. A diagram of how blood flows through the heart helps; a decorative photo of a doctor does not, and may distract. Drawing your own diagram from memory is a good way to combine dual coding with retrieval practice.

### What the evidence says about common methods

In 2013, a team of psychologists reviewed hundreds of studies on ten common study techniques and rated how useful each was (Dunlosky et al. 2013).

| Technique | Rating | Why |
|---|---|---|
| Practice testing (retrieval) | **High utility** | Large, reliable benefits for many ages and subjects |
| Distributed practice (spacing) | **High utility** | Large, reliable benefits, especially over long periods |
| Elaborative questioning ("why is this true?") | Moderate | Helps, more with some prior knowledge |
| Self-explanation | Moderate | Helps, but takes time |
| Interleaved practice | Moderate | Strong for maths and categories; less studied elsewhere |
| Summarising | Low | Helps only if you are already good at it |
| **Highlighting** | **Low utility** | Little benefit; may even get in the way |
| **Rereading** | **Low utility** | Small benefit compared with its cost in time |

The two most popular methods among students, rereading and highlighting, were rated lowest. The two best methods are the ones students use least.

---

## III. Judging Your Own Learning

### The illusion of knowing

Why do people keep rereading if it does not work well? Because it feels good. The second time you read a page, it is easier to read. This feeling of ease is called **fluency**, and we mistake it for learning. It is an **illusion**: recognising something when you see it is not the same as being able to recall it when you need it.

The same illusion makes blocked practice feel better than interleaving. In one study, most learners said that studying paintings in blocks by artist helped them more than mixed study, even though their own test results showed the opposite (Kornell & Bjork 2008). Students also tend to rate rereading above self-testing. Our judgement of what is working is often backwards.

### Desirable difficulties

The psychologist Robert Bjork introduced the term **desirable difficulties** for study conditions that slow you down and feel harder now, but improve long-term learning (Bjork 1994). Testing yourself, spacing, interleaving, and putting ideas in your own words all feel harder than rereading, and that is part of why they work.

Not every difficulty is desirable. If the material is far beyond what you know, or the explanation is confusing, the struggle does not help. The useful kind of difficulty is effort that you can succeed at with work: recalling an answer that is on the tip of your tongue, or solving a problem that uses what you were just taught.

### Metacognition: check, do not guess

**Metacognition** means thinking about your own thinking: knowing what you know and what you do not. Good learners monitor their understanding and change their methods when something is not working.

Because feelings of knowing are unreliable, the best check is a test. Close the book and try to explain the idea, answer a question, or solve a problem. If you cannot, you do not know it yet, however familiar it seemed. A useful habit is to write down your answer before you look, so that you cannot fool yourself afterwards. The Check Your Understanding questions at the end of each primer in this library are built for this.

### The myth of learning styles

Many people believe that each person has a learning style, such as visual, auditory or kinaesthetic, and learns best when teaching matches it. Surveys find that over 80% of teachers in several countries believe this (Howard-Jones 2014).

The evidence does not support it. A major review looked for studies that properly tested whether matching teaching to **learning styles** improves results and found almost none, and those that existed did not support the idea (Pashler et al. 2008). People do have preferences, but the best way to teach something depends mainly on the content: maps are visual for everyone, and music is auditory for everyone. Everyone benefits from words combined with good pictures.

---

## IV. Skills, Sleep and Motivation

### Deliberate practice

Facts are learned through retrieval and spacing. Skills, such as playing an instrument, writing, or a sport, are also learned through practice, but not just any practice. **Deliberate practice** means focused work on the specific parts you cannot yet do well, just beyond your current level, with quick **feedback** on how you did (Ericsson et al. 1993). Playing through pieces you already know is enjoyable but adds little.

How much does practice explain? A large review found that it matters a lot in some areas and less in others. Practice accounted for about a quarter of the differences in skill in games such as chess, about a fifth in music and sport, and much less in education and professions (Macnamara et al. 2014). Practice is necessary, but starting age, talent, and the quality of teaching matter too. The popular "10,000-hour rule" is a simplification: Ericsson himself said that there is nothing magic about that number.

### Sleep

**Sleep** is not wasted time for learning. During sleep, especially deep sleep, the brain replays and strengthens recent memories and links them with older knowledge. This process is called **consolidation** (Diekelmann & Born 2010). People who sleep after learning remember more than people who stay awake for the same time.

Lack of sleep also harms encoding: after a night without sleep, people form new memories much less well. An all-night cram before an exam works against both. Adults need about seven to nine hours a night, and teenagers more.

### Motivation and mindset

Learning takes effort, so motivation matters. Some practical findings help. Breaking a big goal into small, specific steps makes it easier to start. Seeing your progress, for example a growing number of cards remembered, keeps you going. Studying in short focused sessions, away from your phone, beats long distracted ones.

The idea of a "growth **mindset**", the belief that ability can grow with effort, became very popular. The evidence is more modest than the popular story. A large review found weak overall effects of mindset interventions on grades (Sisk et al. 2018). A large national study in the US found a small improvement, mainly for lower-achieving students (Yeager et al. 2019). Believing you can improve is helpful, but it is not a substitute for good methods.

### Cognitive load

**Cognitive load** theory starts from the limits of working memory (Sweller 1988). When a task demands more than working memory can hold, such as a new topic with many unfamiliar terms, confusing layout and no examples, learning stalls. Experts do not have this problem because their chunks and schemas reduce the load.

For learners, this suggests: learn the key terms first; study worked examples before solving problems alone; break complex material into parts; and remove distractions. For teachers, cognitive load theory is one of the main guides to good explanation, as the sister primer on teaching explains.

---

## V. A Simple Study Plan

### Putting it together

Here is one way to combine these methods for any topic:

1. **Get the big picture first.** Skim headings and diagrams to build a schema before details.
2. **Read actively.** After each section, close the book and explain the main idea in your own words.
3. **Make questions.** Turn key ideas into flash cards or practice questions.
4. **Test yourself.** Answer from memory before checking. Note what you missed.
5. **Space it out.** Review the next day, then after a few days, then after a week or two.
6. **Mix it up.** Once you know several topics or problem types, practise them together.
7. **Sleep.** Do not trade sleep for extra study hours before a test.

None of this needs more time than rereading and highlighting. It uses the same time better.

---

## VI. How We Know

- **Laboratory experiments.** Since Ebbinghaus in the 1880s, psychologists have measured memory under controlled conditions, comparing groups who study in different ways and testing them later.
- **Classroom studies.** Many findings, such as the testing effect and interleaving, have been tested in real schools and universities, with real course material and exams (Agarwal et al. 2021).
- **Meta-analyses.** Reviews that combine hundreds of studies, such as Cepeda et al. (2006) on spacing and Dunlosky et al. (2013) on techniques, show which effects are reliable.
- **Brain research.** Brain imaging and sleep research, reviewed by Diekelmann and Born (2010), shows how memories are formed and consolidated. This supports the behavioural findings.
- **Replication.** The key findings on retrieval and spacing have been repeated many times. Some popular ideas, such as learning styles and large mindset effects, have not held up as well.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Rereading and highlighting are good ways to study." | They are among the weakest methods. Self-testing and spacing work much better for the same time. |
| "Tests only measure learning." | Taking tests is itself one of the best ways to learn (the testing effect). |
| "If it feels easy, I am learning well." | Ease often means fluency, not memory. Effortful methods feel harder but last longer. |
| "People learn best in their own learning style." | Well-designed studies do not support matching teaching to learning styles. |
| "Cramming works." | It can work for a test the next day, but most of it is soon forgotten. |
| "Sleep is time taken away from study." | Sleep consolidates memory; losing it harms both learning and recall. |

---

## VIII. Open Questions

- **Best spacing schedules.** How should gaps be set for different kinds of material and different learners? Software uses rules of thumb that are still being tested.
- **Complex skills.** Most research is on facts and simple problems. How well do these findings carry over to creative work, writing and deep understanding?
- **Technology.** How will AI tutors and search tools change what people need to remember?
- **Motivation.** Why do people keep using weak methods even after they learn about better ones, and how can that change?

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz thinking.how-to-learn` to record how you did and schedule reviews.

1. [recall] What are the three stages of memory?
   <details><summary>Answer</summary>

   Encoding (getting information in), storage (keeping it), and retrieval (getting it back out).
   </details>

2. [explain] Why can chess masters rebuild a real game position from memory, but not a random one?
   <details><summary>Answer</summary>

   They store familiar patterns of pieces as chunks in long-term memory, which gets around the small limit of working memory. Random positions contain no familiar chunks.
   </details>

3. [explain] In Roediger and Karpicke (2006), rereaders did better after five minutes but worse after a week. Why?
   <details><summary>Answer</summary>

   Rereading gives short-term familiarity. Retrieval practice strengthens memory, so its benefit shows over longer periods.
   </details>

4. [apply] You have a test in three weeks and six hours to study. How would you plan the hours?
   <details><summary>Answer</summary>

   Spread them over several sessions with growing gaps, use self-testing (flash cards, practice questions) rather than rereading, and mix topics once you know them.
   </details>

5. [explain] Why does interleaving give lower scores during practice but higher scores later?
   <details><summary>Answer</summary>

   Mixing problems forces you to decide which method each one needs. This is harder during practice, but it is the skill a real test demands.
   </details>

6. [misconception] "I'm a visual learner, so I should only study with diagrams." What does the evidence say?
   <details><summary>Answer</summary>

   Studies do not support matching teaching to learning styles. Everyone benefits from words combined with meaningful pictures; the best format depends on the content.
   </details>

7. [explain] Why do students often believe rereading works better than self-testing?
   <details><summary>Answer</summary>

   Rereading feels fluent and easy, and we mistake that feeling for learning. Self-testing feels harder, which is a desirable difficulty.
   </details>

8. [recall] What does sleep do for learning?
   <details><summary>Answer</summary>

   It consolidates recent memories, and lack of sleep harms the encoding of new ones.
   </details>

---

## Key References

- **Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., & Willingham, D. T.** "Improving Students' Learning With Effective Learning Techniques." *Psychological Science in the Public Interest* 14, 2013. https://doi.org/10.1177/1529100612453266
- **Roediger, H. L., & Karpicke, J. D.** "Test-Enhanced Learning: Taking Memory Tests Improves Long-Term Retention." *Psychological Science* 17, 2006. https://doi.org/10.1111/j.1467-9280.2006.01693.x
- **Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D.** "Distributed Practice in Verbal Recall Tasks: A Review and Quantitative Synthesis." *Psychological Bulletin* 132, 2006. https://doi.org/10.1037/0033-2909.132.3.354
- **Cepeda, N. J., Vul, E., Rohrer, D., Wixted, J. T., & Pashler, H.** "Spacing Effects in Learning: A Temporal Ridgeline of Optimal Retention." *Psychological Science* 19, 2008. https://doi.org/10.1111/j.1467-9280.2008.02209.x
- **Rohrer, D., & Taylor, K.** "The Shuffling of Mathematics Problems Improves Learning." *Instructional Science* 35, 2007. https://doi.org/10.1007/s11251-007-9015-8
- **Kornell, N., & Bjork, R. A.** "Learning Concepts and Categories: Is Spacing the 'Enemy of Induction'?" *Psychological Science* 19, 2008. https://doi.org/10.1111/j.1467-9280.2008.02127.x
- **Pashler, H., McDaniel, M., Rohrer, D., & Bjork, R.** "Learning Styles: Concepts and Evidence." *Psychological Science in the Public Interest* 9, 2008. https://doi.org/10.1111/j.1539-6053.2009.01038.x
- **Murre, J. M. J., & Dros, J.** "Replication and Analysis of Ebbinghaus' Forgetting Curve." *PLOS ONE* 10, 2015. https://doi.org/10.1371/journal.pone.0120644
- **Cowan, N.** "The Magical Number 4 in Short-Term Memory." *Behavioral and Brain Sciences* 24, 2001. https://doi.org/10.1017/S0140525X01003922
- **Chase, W. G., & Simon, H. A.** "Perception in Chess." *Cognitive Psychology* 4, 1973. https://doi.org/10.1016/0010-0285(73)90004-2
- **Craik, F. I. M., & Tulving, E.** "Depth of Processing and the Retention of Words in Episodic Memory." *Journal of Experimental Psychology: General* 104, 1975. https://doi.org/10.1037/0096-3445.104.3.268
- **Ericsson, K. A., Krampe, R. T., & Tesch-Römer, C.** "The Role of Deliberate Practice in the Acquisition of Expert Performance." *Psychological Review* 100, 1993. https://doi.org/10.1037/0033-295X.100.3.363
- **Macnamara, B. N., Hambrick, D. Z., & Oswald, F. L.** "Deliberate Practice and Performance in Music, Games, Sports, Education, and Professions: A Meta-Analysis." *Psychological Science* 25, 2014. https://doi.org/10.1177/0956797614535810
- **Diekelmann, S., & Born, J.** "The Memory Function of Sleep." *Nature Reviews Neuroscience* 11, 2010. https://doi.org/10.1038/nrn2762
- **Sisk, V. F., Burgoyne, A. P., Sun, J., Butler, J. L., & Macnamara, B. N.** "To What Extent and Under Which Circumstances Are Growth Mind-Sets Important to Academic Achievement?" *Psychological Science* 29, 2018. https://doi.org/10.1177/0956797617739704
- **Yeager, D. S., et al.** "A National Experiment Reveals Where a Growth Mindset Improves Achievement." *Nature* 573, 2019. https://doi.org/10.1038/s41586-019-1466-y
- **Willingham, D. T.** *Why Don't Students Like School?* Jossey-Bass, 2009.
- **Brown, P. C., Roediger, H. L., & McDaniel, M. A.** *Make It Stick: The Science of Successful Learning.* Harvard University Press, 2014.

---

## Glossary

| Term | Definition |
|------|------------|
| **Encoding** | Getting information into memory by attending to it and making sense of it. |
| **Storage** | Keeping information in memory over time. |
| **Retrieval** | Bringing information back out of memory. |
| **Working memory** | The small, short-lived mental space for information you are using now. |
| **Chunk** | A group of items treated as one unit in memory. |
| **Long-term memory** | The large, lasting store of knowledge and skills. |
| **Schema** | An organised structure of knowledge about a topic. |
| **Prior knowledge** | What you already know, which shapes what you can learn next. |
| **Elaboration** | Connecting new information to what you know, by asking how and why. |
| **Forgetting curve** | The pattern of fast early forgetting that then slows down. |
| **Retrieval practice** | Studying by recalling information from memory. |
| **Testing effect** | The finding that taking tests improves long-term memory. |
| **Spacing** | Spreading study over several sessions with gaps between them. |
| **Spaced repetition** | Reviewing flash cards at growing intervals, sooner for cards you miss. |
| **Interleaving** | Mixing different kinds of problems in one practice session. |
| **Dual coding** | Combining words with meaningful pictures. |
| **Fluency** | The feeling of ease when information is familiar, often mistaken for learning. |
| **Desirable difficulties** | Study conditions that feel harder now but improve long-term learning. |
| **Metacognition** | Thinking about your own thinking and knowing what you know. |
| **Deliberate practice** | Focused practice on weak points, just beyond your level, with feedback. |
| **Consolidation** | The strengthening of memories over time, much of it during sleep. |
| **Cognitive load** | The demand a task places on working memory. |
