---
type: concept-primer
title: How Games Work
status: review
node: game-development.how-games-work
written: 2026-12-28
reviews:
  - date: 2026-12-29
    by: agent:fact-checker
    scope: facts
    notes: Checked figures against sources read online and recomputed all sums; same
      pass as writing. 0 fixed, 4 left for a person; see
      reports/fact-check/how-games-work.md.
---

# How Games Work

A game designer never builds the fun directly. The designer writes rules, the player acts inside them, and the experience appears between the two. This primer gives you the vocabulary to see that process: rules and goals, choices, loops, feedback, chance, challenge and genre. With it you can take any game apart, say why it works, and describe your own game clearly enough for another person, or an AI agent, to build it. Nothing here depends on an engine or a programming language.

Sister primers: [Game Tools and AI Agents](tools-and-agents.md), [Inside a Running Game: Loop, Time and State](game-loop-and-state.md), [Why People Play](player-motivation.md), [Prototyping and Playtesting](prototyping-and-playtesting.md), [Mechanics, Systems and Balance](mechanics-and-balance.md)

---

## I. What a Game Is Made Of

### Rules, goals and obstacles

The philosopher Bernard Suits described playing a game as "the voluntary attempt to overcome unnecessary obstacles" (Suits 1978). In golf, the goal is to put a ball in a hole. The easy way is to carry it there by hand. The **rules** forbid that and make you use a club. The rule makes the task harder, and that is why it is worth doing.

Most games have these **formal elements** (Fullerton 2024):

- **Players:** how many, and whether they compete, cooperate or play alone.
- **Goal:** what the player tries to do.
- **Rules and procedures:** what the player may do, and what happens then.
- **Resources:** things of limited supply, such as health, time, money or moves.
- **Conflict:** the obstacle, opponent or dilemma in the way.
- **Outcome:** how play ends, which must be uncertain at the start.

To test your understanding of a game, change one element. Chess with a ten-second limit for each move has the same pieces and goal, but one scarcer resource, and it plays like a different game.

### Mechanics, dynamics, aesthetics

A widely used model splits a game into three layers (Hunicke, LeBlanc and Zubek 2004). It is called **MDA**:

- **Mechanics** are the rules and data: what exists and what each action does.
- **Dynamics** are what happens when the mechanics run and players act on them.
- **Aesthetics** are the feelings that result, such as tension, wonder or pride.

```mermaid
flowchart TD
  M["Mechanics<br/>cards, bets, hidden hands"] --> D["Dynamics<br/>bluffing, reading people"]
  D --> A["Aesthetics<br/>tension, triumph"]
  A -.->|"designer edits<br/>the rules, tries again"| M
```

In poker, no rule says "bluff". The rules only hide the cards and let people bet. Bluffing is a dynamic that appears from those two mechanics, and tension is the feeling that it makes.

The designer and the player see the layers from opposite ends. The player feels the aesthetics first. The designer can only edit the mechanics. This is why game design is indirect, and why you cannot judge a rule until someone plays it.

### Work backward from the feeling

Because you edit mechanics but care about feelings, start with an **experience goal**: one sentence that says what the player should feel or do. "The player feels clever, not lucky" is an experience goal. "The game has 40 levels" is not. It describes content.

**Worked example.** You want the player to feel hunted.

1. *Aesthetic:* dread and relief.
2. *Dynamic that makes it:* the player hides, listens, and chooses when to run.
3. *Mechanics that make the dynamic:* the enemy is stronger than the player, it hears noise, running is loud, and hiding places are few.
4. *Check:* give the player a powerful gun and the dynamic disappears. The player hunts the enemy instead. So the gun must go, or it must have one bullet.

Step 4 is the useful one. An experience goal tells you what to leave out.

---

## II. Loops and Choices

### The core loop

The **core loop** is the short cycle of actions that a player repeats for the whole game. In a farming game it may be plant, water, harvest, sell, and buy better seed. If the loop is dull, more content does not help, because all content is played through the loop.

```mermaid
flowchart TD
  A["Look:<br/>what is the situation?"] --> B["Decide:<br/>what will I try?"]
  B --> C["Act:<br/>press, move, choose"]
  C --> D["See the result:<br/>feedback and reward"]
  D -->|"the situation has changed"| A
```

The last arrow matters most. After each pass, something must be different: a new resource, a new danger, new knowledge. If the player returns to exactly the same situation, the loop is a chore.

Build and test the core loop first, with plain boxes for art. If it holds attention for five minutes in that form, art and story will make it better. If it does not, they will only hide the problem.

### Loops inside loops

Games stack loops of different lengths, and each one gives a reason to stay in the next.

| Loop | Typical length | Example in an action adventure | Question it answers |
|---|---|---|---|
| **Moment to moment** | seconds | dodge, strike, recover | Is it pleasant to control? |
| **Encounter** | minutes | clear a room, solve a puzzle | Is there something to figure out? |
| **Session** | an hour or so | finish an area, get a new tool | Is there a good place to stop, and a reason to return? |
| **Long arc** | the whole game | uncover the mystery, master the skills | Why does all of it matter? |

These lengths are typical, not rules. Use the table as a diagnosis. "I like it but I never come back" points to a weak session loop. "I love the world but hate playing" points to a weak moment-to-moment loop.

An adventure game has a weak moment-to-moment loop by nature: walking and clicking are not exciting. It depends on the encounter loop (puzzles) and the long arc (story). So its puzzles and writing must carry the weight that controls carry in an action game.

### Meaningful choices

A choice is a **meaningful choice** when two things are true (Salen and Zimmerman 2003). The result is *discernible*: the player can see that the action did something. And the result is *integrated*: it matters later in the game.

Three common ways to break a choice:

- **No real difference.** Two doors lead to the same room.
- **One right answer.** If one sword is best in every way, there is no choice, only a test of whether the player noticed. This is a **dominant strategy**.
- **No information.** If nothing hints at what is behind each door, the player is guessing, not deciding.

**Example of a repair.** A game offers a sword (10 damage) and a dagger (6 damage). Everyone takes the sword. Now let the dagger strike twice as often but only at close range. The dagger does 12 damage in the time of one sword blow, but it brings the player into danger. Each weapon is now better in some situation, so the player must read the situation.

---

## III. Systems That Surprise

### Feedback loops

A **feedback loop** exists when the result of an action changes the chance of getting that result again.

- A **positive feedback loop** strengthens a lead. The winner gets richer, and so wins more. It makes games end, but it can make the end obvious long before it comes.
- A **negative feedback loop** weakens a lead. In many kart racing games, drivers at the back get stronger items. It keeps games close, but too much of it makes skill feel useless.

```mermaid
flowchart TD
  W["Win a fight"] --> R["Gain money"]
  R --> S["Buy better gear"]
  S -->|"positive loop:<br/>next win is easier"| W
  S -->|"player gets stronger"| E["Stronger enemies appear"]
  E -->|"negative loop:<br/>next win is harder"| W
```

Monopoly is the classic warning. The leader collects rent, buys more, and collects more rent. The other players fall behind and stop caring, but the game goes on. The MDA authors use it as their example, and suggest help for players who are behind, or extra costs for the rich (Hunicke, LeBlanc and Zubek 2004).

"Positive" here does not mean good. It only means that the loop amplifies.

### Emergence

**Emergence** is complex behaviour that comes from simple rules acting together. The rules of chess fit on a page, but nobody has played every game of chess. In a game where fire spreads on grass, wind moves fire, and enemies fear fire, players will invent plans that the designer never wrote.

The opposite approach is **progression**: the designer writes a fixed series of challenges, as in most story games. Most games mix the two (Juul 2005).

| | Emergence | Progression |
|---|---|---|
| Made from | a few rules that interact | many hand-made events |
| Strength | variety, replay, player creativity | control of story and pacing |
| Weakness | hard to predict and balance | costly for each hour; used up once seen |
| Example | chess, building games | a point-and-click adventure |

To get emergence, do not add more rules. Add rules that *touch* each other. Ten items that each open one door give ten events. Three substances that can burn, freeze and flow give many more.

### Chance and information

**Randomness** can enter a game in two places. **Input randomness** comes before the decision: you are dealt a hand, then you plan. **Output randomness** comes after: you decide to attack, then a die decides whether it works. Input randomness makes the player adapt. Output randomness makes the player manage risk, and it can feel unfair.

**Worked example.** Attack A always does 6 damage. Attack B does 8 damage but hits only 75% of the time.

- The average, or **expected value**, of B is 0.75 × 8 = 6. On average the two are equal.
- They do not play the same. B misses twice in a row with a chance of 0.25 × 0.25 = 0.0625, about 1 time in 16. In a long game, every player will see that and some will call it broken.
- If the enemy has 6 health left, A is better. If it has 8 left, only B can win now. The choice depends on the situation, so it is a good one.

Hidden information works like chance. In chess both players see everything. In poker, what you do not know *is* the game. Decide on purpose what the player can see.

---

## IV. Why It Holds Attention

### Challenge and learning

Raph Koster argues that fun in games is the pleasure of learning a pattern, and that a game becomes boring when there is nothing left to learn (Koster 2013). This explains a common shape: teach a skill in safety, test it, combine it with another skill, then raise the stakes.

The best-known idea about difficulty is **flow**, a state of deep absorption described by the psychologist Mihaly Csikszentmihalyi (1990). Designers use it to say that a game should be neither too hard (anxiety) nor too easy (boredom).

Treat that as a useful guess and not as a law. In a pre-registered experiment, 311 people played a board game against an AI that held the match easy, balanced or hard. Enjoyment did not differ clearly between the groups (Cutting et al. 2023). It was one game and one session, but it warns against tuning difficulty to a perfect middle and expecting fun to follow. What the player learns, and whether failure feels fair, also count.

### Kinds of fun

"Fun" is too vague to design for. The MDA paper replaces it with a list of eight **kinds of fun** (Hunicke, LeBlanc and Zubek 2004):

| Kind | The game as | Example |
|---|---|---|
| Sensation | pleasure for the senses | a rhythm game |
| Fantasy | make-believe | piloting a spaceship |
| Narrative | drama | a detective story |
| Challenge | an obstacle course | a hard platform game |
| Fellowship | a social frame | a party game |
| Discovery | unknown territory | an open world to explore |
| Expression | self-discovery and creation | a building game |
| Submission | a pastime | a calm matching game |

The authors say that the list is not complete. Its value is that it forces a choice. Pick two or three kinds for your game and rank them. A game that ranks discovery first and challenge fifth should not block exploration behind a hard fight.

### Goals and rewards

Players need to know what to do next. Good games keep a short goal ("reach that light"), a middle goal ("find three keys") and a long goal ("leave the island") visible at the same time.

A **reward** can be information, access, power, beauty or praise. The strongest rewards change what the player can do. A new tool that opens old places again is worth more than a number that goes up, because it feeds the core loop.

Be careful with rewards that only keep people playing. Daily streaks and random prize boxes can raise the time spent without making the time better. Ask: "Would the player still do this if the reward were removed?" If the answer is no for most of the game, the loop is weak and the reward hides it.

---

## V. Reading and Describing Games

### What genre tells you

A **genre** is a bundle of mechanics and expectations that players already know. It saves teaching: a player who sees a side view, a small character and a gap knows to jump. It also sets a promise that you must keep or break on purpose.

| Genre | Main verbs | Carried by | What usually goes wrong |
|---|---|---|---|
| Platformer | run, jump | controls and level layout | jumps that feel unfair |
| Adventure | look, ask, combine | puzzles, writing, places | puzzles with only one odd logic |
| Role-playing | build, choose, fight | growth and story | long stretches with no decisions |
| Strategy | plan, trade, attack | systems and balance | one dominant strategy |
| Puzzle | arrange, deduce | one deep rule | difficulty that jumps |
| Simulation | tend, build, adjust | a believable system | no goal after the first hours |

The most useful column is the first. List the **verbs** of your game: the things that the player does. If the pitch says "a game about grief" but the verbs are shoot, dodge and reload, the game is about shooting.

### Take a game apart

You learn design fastest by analysis of games you know. Use the same six questions each time. Here they are for *Tetris*:

1. **Core loop?** See the piece, choose a place, drop it, clear lines, see the next piece.
2. **Verbs?** Move, rotate, drop.
3. **Resource?** Empty space, and time to think.
4. **Where is the choice?** A safe flat surface now, or a deep gap that can clear four lines at once later. That is risk against reward.
5. **Feedback loops?** A mistake makes the stack higher, which leaves less time, which causes more mistakes. This positive loop makes the end come fast.
6. **Experience goal?** Order made from chaos, under pressure.

This took six short answers and no mention of graphics or code. If you cannot answer question 4 for your own game, stop and fix that first.

### A design brief that an agent can build

A clear description is now a production tool, because an AI agent can turn it into a rough playable version. A **design brief** for one feature needs five parts: the experience goal, the verbs, the rules with numbers, what the player sees and hears, and a test that shows it works.

**Worked example (a locked door in an adventure game):**

> *Goal:* the player feels clever for noticing the painting.
> *Verbs:* look, take, use.
> *Rules:* the door needs a four-digit code. The hall painting shows four seasons from left to right: winter, spring, autumn, summer. Each season has a number of birds: 3, 1, 4, 2. The code is the birds from left to right, 3142. There is no limit on tries. After three wrong codes, the character says, "The painter would know."
> *Seen and heard:* each digit clicks. A wrong code gives a dull thud, the right code a rising chime, and the door opens in under one second.
> *Test:* a new player finds the code in 2 to 10 minutes without outside help. The game can be saved and loaded with the door open or shut.

Compare that with "add a door puzzle". An agent will build something from either one, but only the first can be judged right or wrong. [Game Tools and AI Agents](tools-and-agents.md) covers how to direct the work after this.

---

## VI. How We Know

- **Design theory** comes mostly from makers who describe their practice. MDA grew from a workshop taught at the Game Developers Conference from 2001 to 2004 (Hunicke, LeBlanc and Zubek 2004). It is a way to think, not a tested theory.
- **Controlled experiments** test single claims. Cutting et al. (2023) registered their plan before they collected data, which makes the result harder to dismiss, and it went against common advice.
- **Playtests** are the working evidence of the field. They tell you about your game and your players, and they do not prove a general law (Fullerton 2024).
- **Mathematics** settles some questions. Expected values, and which strategy dominates, can be calculated.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A good idea makes a good game." | Ideas are cheap. The rules, tested and changed many times, make the game. |
| "More features make a game deeper." | Depth comes from rules that interact. Extra parts that do not touch each other add only length. |
| "Positive feedback is good and negative feedback is bad." | The words mean amplify and dampen. Both are tools. |
| "Balanced means that all options are equal." | It means that each option is best in some situation. |
| "Story and gameplay are separate." | Verbs tell a story too. If they contradict the plot, players believe the verbs. |
| "The perfect difficulty is always the middle." | The evidence is mixed. Fairness, learning and curiosity also matter. |

---

## VIII. Open Questions

- **What does difficulty do to enjoyment?** Some players seek long frustration. A 2026 paper proposes that fair challenge, a view of failure as growth, and a community that shares it make this pleasant, but it says that the causal links are untested (Fan 2026).
- **Can fun be measured?** Surveys, play time and body signals each capture a part. No single measure is accepted.
- **Can a machine judge a design?** Agents can now play and check games for faults. Whether they can predict that a person will care is not shown.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz game-development.how-games-work` to record how you did and schedule reviews.

1. [recall] What are the three layers of MDA, and which one can the designer edit directly?
   <details><summary>Answer</summary>

   Mechanics, dynamics and aesthetics. The designer can edit only the mechanics.
   </details>

2. [explain] Why should you build the core loop with plain boxes before you add art?
   <details><summary>Answer</summary>

   All content is played through the core loop. If it is dull, art and story only hide the problem, so test it alone first.
   </details>

3. [apply] A shop sells a shield that is cheaper, lighter and stronger than all other shields. What is wrong, and how can you repair it?
   <details><summary>Answer</summary>

   It is a dominant strategy, so there is no meaningful choice. Give each shield a situation where it is best, for example a strong one that is heavy and slows the player.
   </details>

4. [apply] An attack does 20 damage and hits 30% of the time. Another always does 7. Which has the higher expected value?
   <details><summary>Answer</summary>

   The sure one. 0.30 × 20 = 6, which is less than 7.
   </details>

5. [misconception] "A positive feedback loop is a feature that players like." What is wrong?
   <details><summary>Answer</summary>

   Positive means that the loop amplifies a lead. In Monopoly it makes the leader richer and leaves the other players with nothing to hope for.
   </details>

6. [explain] What is the difference between input randomness and output randomness?
   <details><summary>Answer</summary>

   Input randomness comes before the decision, so the player adapts to it. Output randomness comes after the decision and settles whether it works, so the player manages risk.
   </details>

7. [apply] A pitch says "a game about friendship". The verbs are aim, shoot and reload. What does this primer predict?
   <details><summary>Answer</summary>

   Players will experience a game about shooting, because the verbs are what they do. The verbs must change, for example to help, share or trust.
   </details>

8. [recall] What five parts does a design brief for one feature need?
   <details><summary>Answer</summary>

   The experience goal, the verbs, the rules with numbers, what the player sees and hears, and a test.
   </details>

---

## Key References

- **Hunicke, R., LeBlanc, M., and Zubek, R. (2004).** "MDA: A Formal Approach to Game Design and Game Research." AAAI Workshop on Challenges in Game AI. https://aaai.org/papers/ws04-04-001-mda-a-formal-approach-to-game-design-and-game-research/
- **Fullerton, T. (2024).** *Game Design Workshop: A Playcentric Approach to Creating Innovative Games*, 5th ed. CRC Press. https://www.routledge.com/Game-Design-Workshop-A-Playcentric-Approach-to-Creating-Innovative-Games/Fullerton/p/book/9781032607009
- **Salen, K., and Zimmerman, E. (2003).** *Rules of Play: Game Design Fundamentals.* MIT Press.
- **Koster, R. (2013).** *A Theory of Fun for Game Design*, 2nd ed. O'Reilly.
- **Suits, B. (1978).** *The Grasshopper: Games, Life and Utopia.* University of Toronto Press.
- **Juul, J. (2005).** *Half-Real: Video Games between Real Rules and Fictional Worlds.* MIT Press.
- **Csikszentmihalyi, M. (1990).** *Flow: The Psychology of Optimal Experience.* Harper & Row.
- **Cutting, J., Deterding, S., Demediuk, S., and Sephton, N. (2023).** "Difficulty-skill balance does not affect engagement and enjoyment: a pre-registered study using artificial intelligence-controlled difficulty." *Royal Society Open Science* 10(2): 220274. https://doi.org/10.1098/rsos.220274
- **Fan, F. X. (2026).** "Why Do We Suffer for Fun? Ordeal Pleasure in Souls-like Games." DiGRA 2026. https://arxiv.org/abs/2603.26677

---

## Glossary

| Term | Definition |
|------|------------|
| **Rules** | The limits that say what a player may do and what happens then. |
| **Formal elements** | The basic parts of a game: players, goal, rules, resources, conflict and outcome. |
| **MDA** | A model with three layers: mechanics, dynamics and aesthetics. |
| **Mechanics** | The rules and data that the designer writes. |
| **Dynamics** | The behaviour that appears when mechanics run and players act. |
| **Aesthetics** | The feelings that a game produces in the player. |
| **Experience goal** | One sentence that says what the player should feel or do. |
| **Core loop** | The short cycle of actions that a player repeats for the whole game. |
| **Meaningful choice** | A choice with a result that the player can see and that matters later. |
| **Dominant strategy** | An option that is best in every situation, which removes the choice. |
| **Feedback loop** | A cycle where a result changes the chance of the same result later. |
| **Positive feedback loop** | A loop that strengthens a lead. |
| **Negative feedback loop** | A loop that weakens a lead. |
| **Emergence** | Complex behaviour from simple rules that act together. |
| **Progression** | A fixed series of challenges written by the designer. |
| **Input randomness** | Chance that comes before the player decides. |
| **Output randomness** | Chance that comes after the player decides. |
| **Expected value** | The average result of a chance event over many tries. |
| **Flow** | A state of deep absorption in an activity. |
| **Genre** | A bundle of mechanics and expectations that players already know. |
| **Verbs** | The things that a player does in a game. |
| **Design brief** | A short description of a feature that is clear enough to build and to test. |
