---
type: concept-primer
title: How to Teach and Explain
status: review
node: thinking.how-to-teach-and-explain
written: 2026-12-12
reviews:
  - date: 2026-12-14
    by: agent:fact-checker
    scope: facts
    notes: "Fact check of the body, quiz answers, references and cards. Checked:
      Dates, names, citations, 8 quiz answers, cards. No errors found. 0 fixed,
      0 left for a person; see reports/fact-check/how-to-teach-and-explain.md."
---

# How to Teach and Explain

Everyone teaches. Parents explain to children, colleagues train new staff, friends explain how to use an app, and engineers write documentation. Yet most of us explain the way we were explained to, and we rarely check whether it worked. Research on teaching gives clear, practical guidance: start from what the learner knows, give small steps and good examples, guide practice before asking for independence, and check understanding often. This primer covers these ideas, why they work, and how teaching others also helps you learn.

Sister primers: [How to Learn](how-to-learn.md), [Clear Writing](clear-writing.md), [How We Think: Heuristics and Biases](thinking-biases.md)

---

## I. Seeing It from the Learner's Side

### The curse of knowledge

Once you know something, it is very hard to imagine not knowing it. This is called the **curse of knowledge**. In a famous study, one person tapped out the rhythm of a well-known song, such as "Happy Birthday", on a table, and another person tried to name the song. Tappers predicted that listeners would get about half the songs right. In fact listeners named about 1 in 40 (Newton 1990). The tappers could hear the tune in their heads; the listeners heard only knocks.

Experts explaining their subject are often in the same position. They skip steps that feel obvious, use words the learner does not know, and give the conclusion without the reasons. The cure is not to know less, but to check: ask the learner to explain back, watch them try a task, and notice where they get stuck.

### Start from what they know

The most important factor in what someone can learn is what they already know (Ausubel 1968). New ideas need something to attach to. An explanation of interest rates lands very differently with someone who has a mortgage than with a twelve-year-old.

So find out about the learner's **prior knowledge** before you explain. Ask a few questions: What do you already know about this? Have you used something like it? Where does it get confusing? Then start one step back from where they are, and connect each new idea to something they already understand. If they lack a key idea, teach that first. An explanation that is perfect for one person can be useless for another.

### Working memory is the bottleneck

A learner can hold only a few new items in mind at once. **Working memory** holds about four meaningful units, and new information fades within seconds (Cowan 2001). **Cognitive load** is the demand a task places on that small space (Sweller 1988). When the load is too high, for example many new terms, a cluttered slide and a fast pace all at once, nothing sticks, even if every sentence was correct.

Good teachers reduce unnecessary load. They introduce a few new terms at a time, remove decoration and side topics, put labels directly on diagrams instead of in a separate key, and do not read out text that learners are reading at the same time (Mayer 2009). The aim is to spend the learner's limited attention on the idea itself.

### Misconceptions

Learners are not empty containers. They often bring a **misconception**: a wrong idea that makes sense to them and has worked well enough in daily life. Many adults believe that heavy objects fall faster, that summer happens because Earth is closer to the Sun, or that plants get their mass from the soil.

Simply presenting the correct idea often fails: the learner fits it into their old view, or keeps both. What works better is to name the misconception directly, show why it seems right, and then show evidence that it is wrong. Texts written this way, called refutation texts, change misconceptions more than standard texts (Tippett 2010). Asking learners to predict what will happen before a demonstration is a good way to bring misconceptions to the surface.

---

## II. Building an Explanation

### Small steps and the big picture

Barak Rosenshine summarised decades of research on what effective teachers do. One of his main principles is to present new material in **small steps**, with practice after each step (Rosenshine 2012). The most effective teachers in his studies spent more time explaining and checking, and did not present too much at once.

Small steps do not mean losing the **big picture**. Start by saying where the explanation is going and why it matters, so that learners have a frame for the details. Then give the steps, one at a time. End by showing how the steps fit together. A map of the journey makes each stage easier to follow.

```mermaid
flowchart TD
  G["Goal: why this matters<br/>and where we are going"] --> S1["Step 1<br/>+ quick practice"]
  S1 --> S2["Step 2<br/>+ quick practice"]
  S2 --> S3["Step 3<br/>+ quick practice"]
  S3 --> T["Tie together:<br/>how the steps fit"]
```

### Concrete examples

Abstract ideas are hard to grasp on their own. A **concrete example** gives the learner something to hold. "Opportunity cost is the value of the best alternative you give up" is abstract. "If you spend Saturday at work, the opportunity cost is the hike with friends you could have done" is concrete.

One example is not enough, because learners may attach the idea to the surface details of that example. Give several examples that differ on the surface but share the deep idea, and point out what they have in common (Rawson et al. 2015). Non-examples help too: showing what is not an instance of the idea sharpens its edges. In studies of problem solving, people often fail to use an example they have just seen unless they are helped to see the shared structure (Gick & Holyoak 1983).

### Analogies

An **analogy** explains something new by its likeness to something familiar: an electric current is like water flowing in a pipe; the heart is like a pump; DNA is like a recipe. Good analogies can make a hard idea clear in a moment.

But every analogy breaks somewhere, and learners may carry the analogy too far. Water spills from a cut pipe; electricity does not spill from a cut wire. So use an analogy, then say clearly where it stops working (Glynn 2008). Using two different analogies for the same idea can also help, because their different weak points cancel out.

### Words and pictures

**Dual coding** means combining words with meaningful pictures: diagrams, maps, timelines and sketches. People learn more from words with a relevant picture than from words alone (Mayer 2009). Drawing a simple diagram while you explain, step by step, is often more effective than a finished, complex slide.

The same research also shows what to cut. Decorative pictures, background music and interesting but irrelevant stories reduce learning, because they compete for attention. Keep text short when there is a picture, and put labels where the learner looks.

---

## III. Guided Practice

### Worked examples

For beginners, studying a **worked example**, a problem solved step by step with reasons, often teaches more than solving the same number of problems alone (Sweller & Cooper 1985). When beginners try to solve problems with no help, they spend their working memory on searching for any route to the answer, not on learning the method.

A good worked example shows each step and why it is taken. A useful pattern is to pair them: show one worked example, then give a similar problem to solve. Over time, fade the help: give examples with some steps missing, then problems alone.

### I do, we do, you do

A common way to organise teaching is **gradual release** of responsibility (Pearson & Gallagher 1983). The teacher first shows how to do a task while thinking aloud. Then the teacher and the learners do tasks together. Then the learners work alone, with the teacher checking. Teachers often summarise this as "**I do**, we do, you do".

```mermaid
flowchart LR
  A["I do:<br/>teacher shows and<br/>thinks aloud"] --> B["We do:<br/>teacher and learners<br/>work together"]
  B --> C["You do (together):<br/>learners practise<br/>in pairs, with help"]
  C --> D["You do (alone):<br/>independent practice,<br/>teacher checks"]
  D -. "errors? step back" .-> B
```

The key is to move on only when learners succeed. Rosenshine found that effective teachers aimed for a high success rate, about 80%, during guided practice, before independent work (Rosenshine 2012). If many learners make the same error, go back a step.

### Guidance versus discovery

Should learners discover ideas for themselves, or be taught directly? For beginners, the evidence favours strong **guidance**. A widely cited review argued that teaching with minimal guidance, where beginners must find the key ideas on their own, works less well than explicit teaching with guided practice (Kirschner, Sweller & Clark 2006). Pure **discovery** asks beginners to do what experts do, without the experts' knowledge.

This does not mean lecturing without stopping. Good guided teaching is active: learners answer questions, try problems and explain their thinking all the time. And once learners have the basics, more open problems and projects become valuable, because they now have the knowledge to make use of them.

---

## IV. Checking and Feedback

### Ask questions and check everyone

Effective teachers ask many questions, and not only "any questions?", which almost always gets silence. They ask learners to explain steps, to give an example, or to predict what comes next (Rosenshine 2012). The aim is to **check for understanding**: to find out what learners have actually understood, not what the teacher has said.

It matters to check everyone, not only the confident few who raise their hands. Simple methods help: everyone writes an answer on a small whiteboard and holds it up, everyone votes with fingers on a multiple-choice question, or everyone writes one sentence at the end of a session. In one-to-one explanation, the simplest check is "Can you explain that back to me in your own words?"

### Wait time

After asking a question, many teachers wait about one second before answering it themselves or calling on someone. When teachers learned to wait three seconds or more, students gave longer answers, more students answered, and the answers showed more reasoning (Rowe 1986). This pause is called **wait time**.

A few seconds of silence feels long to the person who asked, but the learner needs that time to retrieve an answer and put it into words. In conversation, too, resist the urge to fill the silence.

### Feedback that helps

**Feedback** is one of the strongest influences on learning, but not all feedback helps. A large review found that in about a third of studies, feedback actually made performance worse (Kluger & DeNisi 1996). Feedback that focuses on the person ("you're clever", "you're bad at maths") tends to help less than feedback about the task and how to improve.

| Feedback that helps | Feedback that helps less |
|---|---|
| About the task: "Your second step drops the minus sign." | About the person: "You're good at this." |
| Says what to do next | Only gives a grade or a score |
| Comes soon, while the work is fresh | Comes weeks later |
| Specific and limited to the main points | Covers every small error at once |
| Leaves the learner something to do | Does all the correcting for them |

Hattie and Timperley (2007) suggest that good feedback answers three questions: Where am I going? How am I going? Where to next?

### Formative assessment

**Formative assessment** means using checks during learning to change what happens next, for both teacher and learner. A final exam measures learning at the end; a formative check, such as a short quiz or an exit question, finds gaps while there is still time to fix them. A well-known review of studies found that strengthening formative assessment produced substantial learning gains (Black & Wiliam 1998).

The key is to act on the results. If most learners got a question wrong, re-teach that point in a new way. If only a few did, help them separately. A check that changes nothing is only a test.

### Build in review

Teaching is not finished when a topic is covered. Learners forget, following the forgetting curve. Effective teachers start lessons with a short **review** of earlier material, and return to key ideas after weeks and months (Rosenshine 2012). Low-stakes quizzes that ask learners to recall earlier material use **retrieval** practice, one of the strongest methods for long-term memory (Agarwal et al. 2021). The sister primer [How to Learn](how-to-learn.md) explains why.

---

## V. Teaching to Learn

### Explaining helps the explainer

Teaching is also a powerful way to learn. When you prepare to explain something, you organise it, find gaps in your understanding, and put it in your own words. In one study, people who studied a passage expecting to teach it later remembered more and organised it better than people who expected a test (Nestojko et al. 2014). This benefit for the teacher is sometimes called the **protégé effect**.

You can get much of the benefit without a real audience. **Self-explanation** means explaining each step of an example or text to yourself: why is this step here, and how does it follow from the last? Students who self-explain while studying worked examples learn more than students who just read them (Chi et al. 1989). A simple test of your understanding is to try to explain the idea in plain words to an imagined beginner, and notice where you stumble.

### When good methods stop helping

What helps beginners can get in the way of experts. Worked examples and detailed guidance help beginners, but for learners who already know a topic well, the same support becomes extra load: they must read through steps they already know. This is the **expertise reversal** effect (Kalyuga et al. 2003). For more advanced learners, problems to solve and less guidance work better.

So good teaching changes as the learner grows: more guidance and examples at first, then fading support, then open problems. The best method depends on where the learner is now.

### The power of tutoring

In 1984, Benjamin Bloom reported that students taught one to one by a tutor, using mastery methods, performed better than 98% of students taught in normal classes. That is a gain of about two standard deviations, which he called the "**two sigma** problem": how could group teaching get close to this (Bloom 1984)? Later reviews found smaller but still large effects of **tutoring**. A review of randomised trials found that high-dosage tutoring, several sessions a week, is among the most effective school programmes tested (Nickow, Oreopoulos & Quan 2020).

Tutoring works because it does what this primer describes, all the time: the tutor knows exactly what the learner knows, explains at the right level, checks constantly, and gives immediate feedback. Group teaching and good explanations try to approach the same thing.

---

## VI. How We Know

- **Process-product studies.** In the 1970s and 1980s, researchers observed many classrooms and linked what teachers did to how much their students learned. Rosenshine (2012) summarises this work.
- **Cognitive science experiments.** Laboratory studies of memory and cognitive load explain why methods such as worked examples and dual coding work (Sweller 1988; Mayer 2009).
- **Classroom trials.** Randomised trials in schools test methods such as tutoring and retrieval practice in real conditions (Nickow, Oreopoulos & Quan 2020).
- **Meta-analyses.** Reviews that combine many studies, such as Kluger and DeNisi (1996) on feedback, show which effects are reliable and how large they are.
- **Limits.** Teaching is complex, and results vary with subject, age and context. Many studies are short, and some popular methods have weaker evidence than their fame suggests.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "If I explained it clearly, they understood it." | Clarity to the expert is not understanding by the learner. Check by asking them to explain or apply it. |
| "Experts make the best teachers." | Expertise helps, but the curse of knowledge makes experts skip steps. Teaching skill is separate. |
| "Learners learn best by discovering things for themselves." | Beginners learn more from explicit teaching with guided practice; discovery suits learners with more knowledge. |
| "More feedback is always better." | About a third of feedback studies found harm. Task-focused, specific, next-step feedback helps most. |
| "Fun extras make lessons more memorable." | Irrelevant pictures and stories often reduce learning by distracting from the main idea. |
| "Any questions?" checks understanding. | It rarely does. Ask everyone a specific question that needs an answer. |

---

## VIII. Open Questions

- **Scaling tutoring.** Can AI tutors give the benefits of one-to-one human tutoring at low cost? Early results are mixed.
- **Transfer.** How can teaching help learners use what they learn in new situations, far from the classroom?
- **Discovery and guidance.** What is the best balance between explicit teaching and open inquiry at each stage of learning?
- **Motivation.** How do teaching methods affect learners' interest and willingness to keep learning?

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz thinking.how-to-teach-and-explain` to record how you did and schedule reviews.

1. [explain] What does the song-tapping study show about experts explaining things?
   <details><summary>Answer</summary>

   Tappers heard the tune in their heads and expected half the songs to be named; listeners named about 1 in 40. Experts likewise cannot easily imagine not knowing, so they skip steps (the curse of knowledge).
   </details>

2. [recall] Why should you find out what the learner already knows before explaining?
   <details><summary>Answer</summary>

   Prior knowledge is the biggest factor in what someone can learn; new ideas need something to attach to.
   </details>

3. [apply] You are explaining a new idea with a slide full of text, three new terms and a decorative photo. What would you change?
   <details><summary>Answer</summary>

   Reduce cognitive load: introduce the terms one at a time, cut the text, replace the photo with a meaningful diagram, and add practice after each small step.
   </details>

4. [explain] Why can an analogy mislead, and what should you do about it?
   <details><summary>Answer</summary>

   Every analogy breaks somewhere, and learners may carry it too far. Say clearly where it stops working, or use two analogies.
   </details>

5. [recall] What are the stages of gradual release?
   <details><summary>Answer</summary>

   I do (teacher shows), we do (together), you do (learners practise, first with help, then alone).
   </details>

6. [misconception] "Telling a learner they are clever is good feedback." Why is this weak?
   <details><summary>Answer</summary>

   Feedback about the person helps less than feedback about the task. Good feedback says what to improve and what to do next.
   </details>

7. [apply] How would you check whether a whole group has understood, not just the confident few?
   <details><summary>Answer</summary>

   Ask everyone to answer at once, for example on small whiteboards or by voting, or ask each person to write one sentence, and wait a few seconds before taking answers.
   </details>

8. [explain] Why can worked examples help a beginner but hinder an expert?
   <details><summary>Answer</summary>

   For beginners they reduce load by showing the method. For experts they add load by repeating known steps (expertise reversal).
   </details>

---

## Key References

- **Rosenshine, B.** "Principles of Instruction: Research-Based Strategies That All Teachers Should Know." *American Educator* 36(1), 2012. https://www.aft.org/sites/default/files/periodicals/Rosenshine.pdf
- **Kirschner, P. A., Sweller, J., & Clark, R. E.** "Why Minimal Guidance During Instruction Does Not Work." *Educational Psychologist* 41, 2006. https://doi.org/10.1207/s15326985ep4102_1
- **Hattie, J., & Timperley, H.** "The Power of Feedback." *Review of Educational Research* 77, 2007. https://doi.org/10.3102/003465430298487
- **Kluger, A. N., & DeNisi, A.** "The Effects of Feedback Interventions on Performance." *Psychological Bulletin* 119, 1996. https://doi.org/10.1037/0033-2909.119.2.254
- **Black, P., & Wiliam, D.** "Assessment and Classroom Learning." *Assessment in Education* 5, 1998. https://doi.org/10.1080/0969595980050102
- **Sweller, J.** "Cognitive Load During Problem Solving: Effects on Learning." *Cognitive Science* 12, 1988. https://doi.org/10.1207/s15516709cog1202_4
- **Sweller, J., & Cooper, G. A.** "The Use of Worked Examples as a Substitute for Problem Solving in Learning Algebra." *Cognition and Instruction* 2, 1985. https://doi.org/10.1207/s1532690xci0201_3
- **Kalyuga, S., Ayres, P., Chandler, P., & Sweller, J.** "The Expertise Reversal Effect." *Educational Psychologist* 38, 2003. https://doi.org/10.1207/S15326985EP3801_4
- **Mayer, R. E.** *Multimedia Learning*, 2nd ed. Cambridge University Press, 2009.
- **Chi, M. T. H., Bassok, M., Lewis, M. W., Reimann, P., & Glaser, R.** "Self-Explanations: How Students Study and Use Examples in Learning to Solve Problems." *Cognitive Science* 13, 1989. https://doi.org/10.1207/s15516709cog1302_1
- **Nestojko, J. F., Bui, D. C., Kornell, N., & Bjork, E. L.** "Expecting to Teach Enhances Learning and Organization of Knowledge in Free Recall of Text Passages." *Memory & Cognition* 42, 2014. https://doi.org/10.3758/s13421-014-0416-z
- **Bloom, B. S.** "The 2 Sigma Problem: The Search for Methods of Group Instruction as Effective as One-to-One Tutoring." *Educational Researcher* 13, 1984. https://doi.org/10.3102/0013189X013006004
- **Nickow, A., Oreopoulos, P., & Quan, V.** "The Impressive Effects of Tutoring on PreK-12 Learning: A Systematic Review and Meta-Analysis of the Experimental Evidence." NBER Working Paper 27476, 2020. https://doi.org/10.3386/w27476
- **Rowe, M. B.** "Wait Time: Slowing Down May Be a Way of Speeding Up!" *Journal of Teacher Education* 37, 1986. https://doi.org/10.1177/002248718603700110
- **Tippett, C. D.** "Refutation Text in Science Education: A Review of Two Decades of Research." *International Journal of Science and Mathematics Education* 8, 2010. https://doi.org/10.1007/s10763-010-9203-x
- **Pearson, P. D., & Gallagher, M. C.** "The Instruction of Reading Comprehension." *Contemporary Educational Psychology* 8, 1983. https://doi.org/10.1016/0361-476X(83)90019-X
- **Newton, E. L.** *The Rocky Road from Actions to Intentions.* PhD thesis, Stanford University, 1990.

---

## Glossary

| Term | Definition |
|------|------------|
| **Curse of knowledge** | The difficulty experts have in imagining what it is like not to know. |
| **Prior knowledge** | What a learner already knows, which new ideas attach to. |
| **Working memory** | The small, short-lived mental space for information in use. |
| **Cognitive load** | The demand a task places on working memory. |
| **Misconception** | A wrong idea that a learner holds and that makes sense to them. |
| **Small steps** | Presenting new material a little at a time, with practice after each part. |
| **Concrete example** | A specific case that makes an abstract idea clear. |
| **Analogy** | An explanation of something new by its likeness to something familiar. |
| **Dual coding** | Combining words with meaningful pictures. |
| **Worked example** | A problem solved step by step, with the reason for each step. |
| **Gradual release** | Moving from teacher showing, to working together, to learners working alone. |
| **Guidance** | Explicit teaching and support that directs learners' attention and practice. |
| **Check for understanding** | Finding out what all learners have actually understood. |
| **Wait time** | The pause after asking a question before taking an answer. |
| **Feedback** | Information to a learner about their work and how to improve it. |
| **Formative assessment** | Checks during learning that are used to adjust teaching. |
| **Self-explanation** | Explaining to yourself why each step of an example or text is there. |
| **Protégé effect** | Learning better because you are preparing to teach others. |
| **Expertise reversal** | When support that helps beginners hinders more expert learners. |
| **Tutoring** | One-to-one or small-group teaching closely matched to the learner. |
