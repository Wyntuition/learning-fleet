---
type: concept-primer
title: Game AI and Generated Worlds
status: review
node: game-development.game-ai-and-generation
written: 2026-12-31
reviews:
  - date: 2026-12-31
    by: agent:fact-checker
    scope: facts
    notes: Checked figures against sources read online and recomputed all sums; same
      pass as writing. 1 fixed, 3 left for a person; see
      reports/fact-check/game-ai-and-generation.md.
---

# Game AI and Generated Worlds

The guard who walks his round, the wolf that circles you, the dungeon that is new each time: behind them are ideas that are decades old and still work. Most of them have little to do with the language models in the news. This primer explains how characters choose, how they find their way, how programs make worlds, and where the newest models help and where they do not.

Sister primers: [Inside a Running Game: Loop, Time and State](game-loop-and-state.md), [Level Design and Pacing](level-design.md)

---

## I. What Game AI Is For

### Not to win, but to be interesting

**Game AI** is the set of rules that make characters and worlds act. Its goal is different from other AI. A program that plays chess should win. A guard in a game should be *worth outwitting*.

A perfect enemy hits you from across the map, in the first frame. Nobody would play twice. So designers add limits on purpose: a pause before the guard reacts, a shot that misses first, attackers who wait for their turn.

A good character is:

- **Readable:** you can see what it is about to do.
- **Consistent:** it follows rules that you can learn.
- **Surprising within these rules.**
- **Beatable,** and it loses with style.

**Example.** Two enemies attack while four others shout and circle. The rule is only "at most two attack tokens". To the player it looks like cruel tactics.

### Sense, think, act

Every character goes around the same loop:

```mermaid
flowchart TD
  A["Sense: what<br/>do I see, hear?"] --> B["Remember:<br/>last seen there"]
  B --> C["Decide: what<br/>do I do now?"]
  C --> D["Act: move,<br/>speak, animate"]
  D --> A
```

**Senses** should be limited like ours: a cone of sight, a circle of hearing, walls that block. If the guard simply reads the position of the player from memory, players feel it at once: "He knew!"

**Memory** makes a character look alive. The guard goes to where he *last saw* you, looks around, and gives up after 20 seconds with an annoyed remark. The remark matters. An action that the player does not see or hear has not happened.

Thinking does not need to happen in every frame. Ten times a second, or even twice, is enough for most, and it spreads the cost.

---

## II. Making Decisions

### States

The simplest method is a **finite state machine**: the character is in exactly one state, and events move it to another.

```mermaid
flowchart TD
  P["Patrol"] -->|"hears noise"| S["Search"]
  S -->|"sees player"| C["Chase"]
  C -->|"lost for 5 s"| S
  S -->|"nothing for 20 s"| P
```

It is easy to draw, to test and to explain. For five states it is the best choice.

The trouble comes with growth. With *n* states there can be *n* × (*n* − 1) ways between them: 20 for five states, 380 for twenty. When "is hurt", "is hungry" and "is afraid" can happen in every state, the drawing turns into a net.

### Trees and scores

A **behaviour tree** puts decisions in order. The program asks from the top, left to right:

1. *Is there a danger near?* Flee.
2. *Do I see the player?* Attack, or go closer.
3. *Did I hear something?* Go and look.
4. *Otherwise:* patrol.

The first branch that works wins. Branches can be moved, reused and tested alone. It is the common choice for enemies in larger games.

**Utility** gives each possible action a score and takes the highest:

| Action | Formula | Hungry, safe | Hungry, wolf near |
|---|---|---|---|
| Eat | hunger | **0.8** | 0.8 |
| Flee | danger | 0.1 | **0.9** |
| Sleep | tiredness × (1 − danger) | 0.3 | 0.03 |

Utility suits characters with needs, such as villagers and pets. It gives soft and sometimes surprising behaviour. The price: it is harder to say *why* something happened. Always log the scores.

(In the table, tiredness is about 0.33.)

### Planning

With **planning**, you give a character a goal and a list of actions. It finds the order by itself. Each action has a *condition* and an *effect*:

- **Open door** · needs: at the door, door not blocked · result: door open
- **Climb through window** · needs: at the window · result: inside
- **Shoot** · needs: sees target, weapon loaded · result: target hurt
- **Load** · needs: ammunition · result: weapon loaded

Goal: *target hurt*. The weapon is empty, so the plan is: load, find a view, shoot. The player blocks the door, so the plan changes: window.

The game *F.E.A.R.* (2005) made this famous. Its developer Jeff Orkin reported that the soldiers seemed to work together, although simple squad rules and single plans created much of the effect (Orkin 2006). And the soldiers *talked* about what they did, which made players see the plan.

---

## III. Finding the Way

### Maps for walking

A character needs a simple map of where it can go. Three forms:

- **Grid:** squares. Good for tactics and building games.
- **Points and lines:** a few hand-placed points. Good for small scenes and point-and-click adventures.
- **Navigation mesh** (navmesh): flat areas joined together, usually calculated from the level. It is the standard for 3D.

A navmesh is made for a body of a certain size. A wide troll needs another one than a cat. When you move a wall, the map must be calculated again.

**Common fault:** the enemy stops at a door that looks open. The two areas are not joined, because the step is a little too high or the door a little too narrow. Ask to *see* the navmesh.

### The shortest way

**A\*** ("A star") is the classic method for finding a way. It keeps a list of places to look at and always takes the one with the smallest sum of

- *g*: the cost of the way so far, and
- *h*: a guess of the cost that remains, such as the straight line.

**Worked example.** From S, two places can be reached. Place A: *g* = 2, *h* = 6, sum 8. Place B: *g* = 3, *h* = 3, sum 6. A\* looks at B first, although A is nearer to the start, because B seems to lead to the goal.

If the guess is never too high, the result is a shortest way. With a guess of zero it looks in all directions and is slower (this is Dijkstra's method).

Costs are a design tool. Give mud a cost of 3 and the road 1, and travellers use the road. Give places near the player's traps a higher cost, and enemies seem to learn.

### Moving like a group

A path is a line. Movement needs more: **steering** adds small wishes together. "Go to the next point", "keep away from walls", "do not touch your neighbour".

Craig Reynolds showed in 1987 that three rules make a flock:

1. *Separation:* do not come too close.
2. *Alignment:* fly in the same direction as those near you.
3. *Cohesion:* stay near the middle of those near you.

No bird knows the shape of the flock. It appears from the rules. This is **emergence**, and it is why simple rules can look clever.

For crowds, one more trick: if a hundred enemies have the same goal, calculate one field of directions for the whole map, once, and let all read it.

---

## IV. Worlds Made by Rules

### Why generate at all?

**Procedural content generation** means that a program makes content: levels, maps, names, plants, quests. Good reasons:

- *Fresh each time:* the player must read each dungeon and cannot learn it by heart.
- *Size:* a whole planet.
- *Help for people:* a forest in a minute, then a person moves the ten trees that matter.
- *Fit:* a puzzle for this player's level.

A bad reason: to save design. Ten thousand planets can be one planet ten thousand times. Kate Compton called this the problem of 10,000 bowls of oatmeal: each bowl is mathematically unique, and nobody can tell them apart.

What counts is **perceived difference**: does the player notice, and does it change what they do?

### Seeds and noise

A computer's random numbers are not random. They come from a start value, the **seed**. The same seed gives the same world. So a whole planet can be sent to a friend as one number, and a fault can be repeated.

Pure chance looks like static on an old television. Nature is smoother: near points are alike. **Noise** functions, such as Perlin noise, give soft hills of values. Add several layers, called **octaves**, each with double the detail and half the strength:

> height = 1 × large hills + ½ × small hills + ¼ × rocks

Then rules turn numbers into places: under 0.3 is water, above 0.8 is snow, wet and warm is jungle.

### Rules, grammars and tiles

Four families of methods:

| Method | How it works | Good for |
|---|---|---|
| **Cut and connect** | cut a space into rooms, join with corridors | dungeons |
| **Grammar** | replace symbols: *quest* becomes *go, find, return* | plants, houses, missions |
| **Constraints** | fill cells so that neighbours fit, as in **wave function collapse** | towns, patterns from an example |
| **Search** | make many, score them, keep and change the best | balanced maps |

**Worked example of a grammar.** *Dungeon* → *entrance, middle, treasure*. *Middle* → *key, middle, lock* or *monster*. One run gives: entrance, **key, monster, lock**, treasure. The key always comes before the lock, because the rule says so.

That is the real strength of rules: they can *guarantee* something.

### Make, test, repair

Never show a generated thing that has not been tested. **Generate and test:**

```mermaid
flowchart TD
  A["Seed"] --> B["Generate"]
  B --> C["Check: can it<br/>be finished?"]
  C -->|no| A
  C -->|yes| D["Measure: length,<br/>variety, danger"]
  D -->|outside limits| A
  D -->|good| E["Use it"]
```

**Worked example.** One in five generated levels passes the tests. On average you need 5 tries. If one try takes 10 milliseconds, a level takes 50. The chance that 30 tries all fail is 0.8³⁰ ≈ 0.12%, so keep a hand-made level ready for that case.

Mix hand and machine: fixed rooms made by people, in an order made by a program. Many of the best generated games do this.

---

## V. Learned Models

### What large models change

Older methods follow rules that you wrote. **Learned models** copy patterns from examples. A survey of 207 papers from 2019 to 2023 found that about half of the work was on levels, and that work with language models was only beginning (Farrokhi Maleki and Zhao 2024). Since then it has grown fast.

| Use | State at the end of 2026 |
|---|---|
| Writing generators, trees and tests *during development* | works well; you check the result |
| Making variants of text, names, descriptions | works; needs editing |
| Pictures and 3D models | useful as a start |
| Speaking characters in the running game | possible; slow and not reliable |
| Levels directly from a request | often looks right, may be impossible to finish |

The safest place for a model is *before* release. There, a person and a set of tests stand between the model and the player.

### Worlds that are dreamed

A **world model** is a network that predicts the next picture from the pictures before and your input. There is no mesh, no physics and no rule: it dreams a game that you can walk through. Google DeepMind's Genie 3, shown in August 2025, ran at 720p and 24 pictures per second and stayed consistent for a few minutes.

For design, look at what is missing. A game needs *state*: the door that you opened is still open tomorrow, 37 coins are 37 coins, and the rules are the same for everybody. A dreamed world has no place where that is written.

It is an exciting tool for sketches and moods. As the base of a game with puzzles, it is the wrong material for now.

### Which method for which job?

Choose the *simplest* that gives the behaviour:

| Need | Use |
|---|---|
| A door, a trap, a simple guard | state machine |
| Enemies with several tactics | behaviour tree |
| Villagers with needs | utility |
| Soldiers who solve problems | planning |
| A new dungeon each time | rules, then tests |
| A big landscape | noise, then hand work |
| Opponents for a board game | search |
| Names and small talk | written lists, or a model before release |

**Brief for an agent:** "Guard with four states: patrol, search, chase, return. Sight 12 m, 90 degrees, blocked by walls. Reaction after 0.5 s with a sound. Show the state above the head and draw the cone of sight. Write a test: a player behind a wall is never seen."

Ask for the *view into the head* every time. Without it, you cannot tell a bug from a decision.

---

## VI. How We Know

- **Developers' reports,** such as Orkin (2006), tell how a real game was built and what surprised its makers.
- **Mathematics** proves some things: A\* finds a shortest way if its guess is never too high.
- **Surveys** count and sort hundreds of papers. They also show gaps: many generators are tested by formulas and few by players.
- **Demonstrations** of new models are chosen by their makers. Wait for independent tests.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Better AI means harder enemies." | Hard is easy: perfect aim. Better means more interesting. |
| "Modern games use neural networks for enemies." | Most use trees, states and scores, because designers can control them. |
| "Generated worlds are free content." | You save on placing things and pay for rules, tests and variety. |
| "Random means different." | Players notice only differences that change what they do. |
| "A language model can run the whole game." | It has no reliable memory of state. Rules must hold the truth. |
| "Clever behaviour needs complex rules." | Three rules make a flock. A shout makes a plan visible. |

---

## VIII. Open Questions

- **How do you measure if a generated level is good?** "Can be finished" is easy to test. "Is a pleasure" is not.
- **Will players accept characters run by models?** They forgive a strange answer in a comedy, and not in a murder mystery.
- **Can world models learn to keep state?** Longer memory is a goal of current research. Exact rules are a different matter.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz game-development.game-ai-and-generation` to record how you did and schedule reviews.

1. [recall] What are the parts of the character loop?
   <details><summary>Answer</summary>

   Sense, remember, decide, act.
   </details>

2. [apply] A pet must choose between eating, playing and sleeping, depending on its needs. Which method fits?
   <details><summary>Answer</summary>

   Utility: score each action from the needs and take the highest.
   </details>

3. [explain] Why does a guard who always knows where you are feel unfair?
   <details><summary>Answer</summary>

   He uses knowledge that he could not have sensed, so the player's hiding has no meaning.
   </details>

4. [apply] Place A has g = 4 and h = 5. Place B has g = 6 and h = 2. Which does A* look at first?
   <details><summary>Answer</summary>

   B, because 8 is less than 9.
   </details>

5. [misconception] "Our game has a billion levels, so it never gets boring." What is wrong?
   <details><summary>Answer</summary>

   They can all feel the same. What counts is a difference that players notice and that changes what they do.
   </details>

6. [explain] Why keep the seed of a generated world?
   <details><summary>Answer</summary>

   The same seed gives the same world, so you can repeat a fault, share the world and save it as one number.
   </details>

7. [apply] A generator passes its tests one time in ten. How many tries does a level need on average?
   <details><summary>Answer</summary>

   Ten.
   </details>

8. [recall] What does a world model do?
   <details><summary>Answer</summary>

   It predicts the next picture from earlier pictures and the player's input, without stored rules or state.
   </details>

---

## Key References

- **Orkin, J. (2006).** "Three States and a Plan: The A.I. of F.E.A.R." Game Developers Conference 2006. https://pages.cs.wisc.edu/~dyer/cs540/handouts/gdc2006_orkin_jeff_fear.pdf
- **Shaker, N., Togelius, J., and Nelson, M. J. (2016).** *Procedural Content Generation in Games.* Springer. https://www.pcgbook.com/
- **Farrokhi Maleki, M., and Zhao, R. (2024).** "Procedural Content Generation in Games: A Survey with Insights on Emerging LLM Integration." https://arxiv.org/abs/2410.15644
- **Reynolds, C. (1987).** "Flocks, Herds, and Schools: A Distributed Behavioral Model." *Computer Graphics* 21(4). https://www.red3d.com/cwr/boids/
- **Hart, P., Nilsson, N., and Raphael, B. (1968).** "A Formal Basis for the Heuristic Determination of Minimum Cost Paths." *IEEE Transactions on Systems Science and Cybernetics* 4(2).
- **Luo, M., Li, Y., Li, H., et al. (2026).** "AI for Games in the Foundation Model Era." https://arxiv.org/abs/2609.16679
- **Compton, K. (2016).** "So you want to build a generator..." https://galaxykate0.tumblr.com/post/139774965871/so-you-want-to-build-a-generator
- **Google DeepMind (2025).** "Genie 3: A new frontier for world models." August 2025. https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/
- **Roberts, P., ed. (2026).** *Game AI Uncovered Focus: Architectures.* CRC Press.

---

## Glossary

| Term | Definition |
|------|------------|
| **Game AI** | The rules that make characters and worlds act. |
| **Finite state machine** | A character is in one state, and events move it to another. |
| **Behaviour tree** | Decisions in order, where the first branch that works wins. |
| **Utility** | Scoring each action and taking the highest. |
| **Planning** | Finding an order of actions that reaches a goal. |
| **Navigation mesh** | Joined flat areas where a character can walk. |
| **A\*** | A search for the shortest way that adds the cost so far and a guess of the rest. |
| **Steering** | Adding small movement wishes together. |
| **Emergence** | Complex behaviour that appears from simple rules. |
| **Procedural content generation** | Content made by a program. |
| **Seed** | The start value of random numbers. |
| **Noise** | Smooth random values, used for landscapes. |
| **Octaves** | Layers of noise with more detail and less strength. |
| **Grammar** | Rules that replace symbols with other symbols. |
| **Wave function collapse** | A method that fills cells so that neighbours fit. |
| **Generate and test** | Making something, checking it and trying again if it fails. |
| **Learned models** | Programs that copy patterns from examples. |
| **World model** | A network that predicts the next picture from input. |
