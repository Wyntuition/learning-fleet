---
type: concept-primer
title: Prototyping and Playtesting
status: review
node: game-development.prototyping-and-playtesting
written: 2026-12-31
reviews:
  - date: 2026-12-31
    by: agent:fact-checker
    scope: facts
    notes: Checked figures against sources read online and recomputed all sums; same
      pass as writing. 0 fixed, 3 left for a person; see
      reports/fact-check/prototyping-and-playtesting.md.
---

# Prototyping and Playtesting

You cannot know if a game is good by thinking about it. You have to play it, and then watch someone else play it. A prototype is the cheapest thing that lets you do that, and a playtest is how you learn from it. AI agents have made prototypes very fast to build, so the scarce skills are now to ask the right question, watch without helping, and decide what to change. This primer teaches those skills.

Sister primers: [How Games Work](how-games-work.md), [Game Tools and AI Agents](tools-and-agents.md), [Puzzles and Adventure Games](puzzles-and-adventure-games.md), [Scope, Production and Release](production-and-release.md)

---

## I. Prototypes Answer Questions

### One prototype, one question

A **prototype** is a rough version made to answer one question. It is not a small version of the finished game. Write the question first:

- "Is it fun to swing from a rope?"
- "Can players tell which doors open?"
- "Does the joke still work the third time?"

Each question needs a different prototype. The rope needs real controls but no art. The doors need pictures but no controls. The joke needs only text.

A prototype without a question tends to grow. You add a menu, then a second level, then better trees, and after a month you still do not know if swinging is fun. If you cannot say what result would make you stop, you do not have a question yet.

### Paper first

A **paper prototype** uses cards, dice, sketches and a person who plays the computer. It takes an hour, and you can change a rule with a pen in the middle of a game. Tracy Fullerton's course book starts with paper for this reason (Fullerton 2024).

Paper works well for rules, resources, turn order, puzzles, dialogue and menus. For an adventure game, one person reads the descriptions and answers what the player tries. You will hear at once which actions people expect and your puzzle does not allow.

Paper cannot test anything that depends on time and touch: jumps, aiming, camera, music, or how scary a corridor is. For those, go to a digital prototype.

### Digital prototypes with plain shapes

A **digital prototype** tests feel. Use grey boxes, one screen and keyboard input. Leaving it ugly is useful: testers feel free to criticise, and you feel free to throw it away. This rough form of a level is called a **grey box**.

Agents change the cost here. You can ask for four versions of a jump in the time that one used to take, and compare them side by side. That is the best use of cheap building: *more alternatives*, not more features.

**Worked example of a brief:** "One flat screen with three platforms. A square that runs and jumps. Make four versions with these jump heights and times. Let me switch with keys 1 to 4. No menu, no sound, no art."

### Throw it away

Prototype code is written to be fast and not to last. Decide before you start whether the prototype will be thrown away. If you keep building on it, its shortcuts become the base of the game.

What you keep is the knowledge: the numbers that felt right, the rule that failed, a short video of the good version. With an agent, the clean version can be rebuilt from that knowledge quickly.

**Failure is a good result.** If five prototypes cost one day each and four die, you have saved the months that those four would have cost as full games.

---

## II. Running a Playtest

### Who to test with

A **playtest** is a session where a person plays and you learn. Different people answer different questions:

| Tester | Good for | Bad for |
|---|---|---|
| You | quick checks all day | anything about clarity: you know the answers |
| Friends and family | early problems | honest opinions |
| Other developers | technical and design ideas | how normal players react |
| New players from your audience | clarity, difficulty, interest | long-term balance |

A person can be new to your game only once. Save some new players for later versions. Developers of small games know that testing with friends gives a biased picture, but cost and secrecy push them to it, according to interviews with 13 people from small studios (Denisova et al. 2024).

### How many people

For usability problems (a button nobody finds), a few people go a long way. Jakob Nielsen's well-known estimate says that one tester finds about 31% of the problems. The share found by *n* testers is 1 − (1 − 0.31)ⁿ (Nielsen 2000).

**Worked example:**

- 1 tester: 31%
- 3 testers: 1 − 0.69³ ≈ 67%
- 5 testers: 1 − 0.69⁵ ≈ 84%

So test with five, repair, and test with five *new* people. That beats one test with fifteen.

Two warnings. The 31% is an average from ordinary software projects, and your game may differ. And the rule is only about *finding* problems. If you want to know which of two versions people prefer, or how long a level takes on average, five people are far too few.

### Say as little as possible

The hardest part of a playtest is to keep quiet. Read a short script so that each tester hears the same words:

> "I am testing the game, not you. Please say aloud what you are thinking. If you get stuck, I will not help at first, because I want to see where the game is unclear. You can stop at any time."

Speaking thoughts while playing is called **think-aloud**. It shows you what the player believes, which is what you need. It also slows people down, so do not use it to measure time or fast action.

When the tester asks "What do I do now?", answer with a question: "What do you think you can do?" Help only when you have learned all that you can from the struggle. Then write down that you helped, and where. You will not be in the box with the finished game.

### Watch what they do

Write down behaviour and time, not your opinion: "4:10, walks past the lever twice" and not "lever is bad". Look for these signs:

- **Pauses:** the player does not know what to do or is afraid to do it.
- **Repeats:** the player tries the same thing again and expects another result.
- **Face and body:** leaning in, laughing, looking at the phone.
- **Wrong theories:** "I think I need a key", when there is no key.
- **Surprising plans:** someone uses a tool in a way that you did not think of.

Record the screen if the tester agrees. For a game that runs far away, **telemetry** can log where players stop, die or quit. Telemetry tells you *what* happened to many people. Watching tells you *why* it happened to a few. You need both.

### Ask after, not before

Questions come after play, because a question during play tells the tester where to look. Good questions are open and about what happened:

- "Tell me what happened in the game."
- "What was the most frustrating moment?"
- "What did you think the red door was for?"
- "If you could change one thing, what would it be?"

Avoid "Did you like it?" People are kind to you, so the answer is nearly always yes. Avoid "Would you buy it?" too. People predict their own behaviour badly.

The first request is often the strongest: a tester who tells the story of the game back to you shows what they understood. If your main point is missing from the story, the game did not say it.

---

## III. Turning Results into Changes

### Problems, not solutions

Players are very good at noticing *that* something is wrong and *where*. They are less good at knowing why. A tester says, "The enemy needs less health." The problem may be that the player did not see that the enemy was hurt at all. A hit sound could fix it without any change in health.

So write each report in two parts: what the player experienced, and what they suggested. Keep the first as a fact. Treat the second as one idea among several.

**Worked example.** Three of five testers say, "The map is too big."

1. *Fact:* they walked between the same two places four times.
2. *Possible causes:* the size; a puzzle that needs too many trips; no quick way back; nothing new to see on the way.
3. *Cheapest test:* open a short cut after the first trip. Test again.

### Decide what to fix first

You will find more than you can repair. Rank each problem by two things: how many people hit it, and how much it hurt.

| | Hurts a little | Hurts a lot |
|---|---|---|
| **Many people** | fix soon | **fix now** |
| **Few people** | maybe never | find the cause, then decide |

Then compare the problem with your experience goal. If the goal is dread, "I was nervous" is not a problem. If the goal is calm, it is a serious one.

Change one important thing at a time where you can. If you change the jump, the level and the music together and the next test goes better, you do not know what worked.

### The iteration loop

**Iteration** means going round the same circle many times, each time with a better game and a sharper question.

```mermaid
flowchart TD
  A["Ask<br/>one question"] --> B["Build the<br/>cheapest test"]
  B --> C["Watch people<br/>play it"]
  C --> D["Find causes,<br/>rank problems"]
  D --> E["Change<br/>one thing"]
  E --> A
```

The number of turns matters more than the size of each one. A team that tests each week for ten weeks learns more than a team that builds for nine weeks and tests in the tenth.

Know when to leave the circle. If three honest rounds do not make the core loop interesting, stop and take another idea. The loop can improve a good idea, but it cannot create one.

### Machines that test

An agent can play your game a thousand times before breakfast. That is very useful for some questions:

- Can the level be finished at all?
- Does the game crash, and where?
- Is there a strategy that always wins?
- Did this change break something that worked yesterday?

In one 2026 benchmark, giving agents a routine for playtesting and repair raised their scores on hard games by 14 to 24 points (Dong et al. 2026).

But an agent does not get bored, confused, proud or scared in the way that a person does. It can say that a puzzle *can* be solved. It cannot be trusted to say that solving it feels good. Use machines to remove faults before the test, so that your few human testers spend their time on what only they can tell you.

---

## IV. How We Know

- **Usability research** measured how many problems each tester finds. The 31% figure is an average over Nielsen's projects, not a constant of nature (Nielsen 2000).
- **Interviews with developers** show how testing is really done in small teams, but 13 people cannot represent a whole industry (Denisova et al. 2024).
- **Practice.** Playcentric design, with testing from the first day, is described in textbooks from decades of teaching and production (Fullerton 2024). It has not been compared with other methods in controlled studies.

---

## V. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Test when the game looks good enough." | By then changes are expensive. Test the ugly version. |
| "The tester played it wrong." | Whatever new players do is information about the game. |
| "Good designers do not need tests." | Knowing the answers makes the designer the worst judge of clarity. |
| "Do what testers ask for." | Believe their experience, and find your own solution. |
| "Five testers are always enough." | Five are enough to find many usability problems, not to compare versions or measure averages. |
| "If the bots can finish it, it is tested." | Bots show that a game works, not that it is worth playing. |

---

## VI. Open Questions

- **Can simulated players stand in for people?** Agents with different "personalities" are being tried. It is not shown that their reactions match those of real players.
- **How do you test long games?** A session of one hour says little about hour forty. Diaries and telemetry help, but both have gaps.
- **Does very fast building lead to better games?** Cheap prototypes allow more ideas, but may also make it easier to avoid hard choices.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz game-development.prototyping-and-playtesting` to record how you did and schedule reviews.

1. [recall] What is a prototype for?
   <details><summary>Answer</summary>

   To answer one question as cheaply as possible.
   </details>

2. [apply] You want to know if a trading rule for a card game is fair. Which kind of prototype do you build first?
   <details><summary>Answer</summary>

   A paper prototype. The question is about rules, and paper is fast to change.
   </details>

3. [apply] One tester finds 31% of the problems. What share do two testers find?
   <details><summary>Answer</summary>

   1 − 0.69² ≈ 0.52, about 52%.
   </details>

4. [explain] Why should you not explain the game to a tester?
   <details><summary>Answer</summary>

   You will not be there when real players start. The places where testers struggle show you where the game is unclear.
   </details>

5. [misconception] "Three testers asked for a bigger sword, so we must make the sword bigger." What is wrong?
   <details><summary>Answer</summary>

   The request is a suggestion. The fact is what they experienced, for example that hits did not feel strong. A sound or a pause may solve it.
   </details>

6. [explain] Why change one important thing at a time?
   <details><summary>Answer</summary>

   If several things change together, you cannot know which one caused the result.
   </details>

7. [apply] An agent finishes your level 1,000 times without a fault. What do you know, and what do you not know?
   <details><summary>Answer</summary>

   You know that the level can be finished and does not crash. You do not know if people understand it or enjoy it.
   </details>

8. [recall] Name two good questions to ask after a playtest.
   <details><summary>Answer</summary>

   For example: "Tell me what happened in the game" and "What was the most frustrating moment?"
   </details>

---

## Key References

- **Fullerton, T. (2024).** *Game Design Workshop*, 5th ed., chapters 7 to 11. CRC Press. https://www.routledge.com/Game-Design-Workshop-A-Playcentric-Approach-to-Creating-Innovative-Games/Fullerton/p/book/9781032607009
- **Nielsen, J. (2000).** "Why You Only Need to Test with 5 Users." Nielsen Norman Group, March 18, 2000. https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/
- **Denisova, A., Bromley, S., Mirza-Babaei, P., and Mekler, E. D. (2024).** "Towards Democratisation of Games User Research: Exploring Playtesting Challenges of Indie Video Game Developers." *Proceedings of the ACM on Human-Computer Interaction*, CHI PLAY, Article 343. https://eprints.whiterose.ac.uk/id/document/3271828
- **Dong, Z., Wang, Y., Bian, H., et al. (2026).** "From Code to Playable Systems: CEGame-Bench for Long-Horizon Game Creation Agents." https://arxiv.org/abs/2610.26098
- **Schell, J. (2019).** *The Art of Game Design: A Book of Lenses*, 3rd ed. CRC Press. https://www.routledge.com/The-Art-of-Game-Design-A-Book-of-Lenses-Third-Edition/Schell/p/book/9781138632059

---

## Glossary

| Term | Definition |
|------|------------|
| **Prototype** | A rough version made to answer one question. |
| **Paper prototype** | A prototype made from cards, sketches and a person who plays the computer. |
| **Digital prototype** | A rough program that tests how something feels. |
| **Grey box** | A rough level made from plain shapes. |
| **Playtest** | A session where a person plays and you learn. |
| **Think-aloud** | Asking a tester to say their thoughts while playing. |
| **Telemetry** | Automatic records of what players do. |
| **Iteration** | Repeating the cycle of build, test and change. |
| **Pauses** | Moments when a tester stops, often a sign of doubt. |
| **Repeats** | Trying the same thing again and expecting another result. |
| **Wrong theories** | False beliefs about how the game works that a tester shows by words or actions. |
| **Failure** | In prototyping, a cheap and useful answer of no. |
| **Many people** | In ranking problems, the sign that a fault is common. |
| **Few people** | In ranking problems, the sign that a fault is rare. |
| **Surprising plans** | Uses of the game that the designer did not expect. |
