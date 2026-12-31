---
type: concept-primer
title: Mechanics, Systems and Balance
status: review
node: game-development.mechanics-and-balance
written: 2026-12-31
reviews:
  - date: 2026-12-31
    by: agent:fact-checker
    scope: facts
    notes: Checked figures against sources read online and recomputed all sums; same
      pass as writing. 1 fixed, 3 left for a person; see
      reports/fact-check/mechanics-and-balance.md.
---

# Mechanics, Systems and Balance

You have a game that works. Now every player buys the same sword, level nine is impossible, and gold is worth nothing after an hour. These are problems of balance. Balance is not a mystery and it does not begin with code. It begins with a table of numbers, a few simple sums, and the question "What would a clever player do?" This primer teaches the sums and the questions.

Sister primers: [How Games Work](how-games-work.md), [Why People Play](player-motivation.md), [Level Design and Pacing](level-design.md)

---

## I. What Balance Means

### Interesting choices, not equal things

**Balance** means that the numbers support the experience that you want. It does *not* mean that everything is equal. If all weapons do the same thing, no choice is left.

Four different problems share the same name:

- **Options:** no option is always best.
- **Players:** each side has a fair chance to win.
- **Difficulty:** the challenge fits the moment.
- **Economy:** money and items keep their meaning.

Say which of the four you mean. "The bow is unbalanced" can mean that it beats all other weapons, that it makes one level too easy, or that it costs too little. Each has another repair.

A game can also be unbalanced on purpose. In a horror game you *should* be weaker than the thing in the corridor.

### Dominant and useless options

An option is a **dominant strategy** if it is best in every situation. A clever player finds it, uses it always, and the choice is dead. The opposite is a **useless option**: never right, so it only fills the menu.

**Worked example.** Compare three weapons by damage per second:

| Weapon | Damage | Hits per second | Damage per second | Price |
|---|---|---|---|---|
| Dagger | 4 | 3 | 12 | 50 |
| Sword | 10 | 1.2 | 12 | 50 |
| Hammer | 30 | 0.5 | 15 | 50 |

The hammer looks dominant. But against an enemy with 5 health, one hammer hit wastes 25 damage. Against a group of ten such enemies, the dagger kills one with every second hit, which is 1.5 per second. The hammer kills 0.5 per second. So the *situation* balances the table.

The best repair for a dominant option is usually to make a situation where it is bad, not to lower its numbers.

### Costs and curves

To compare unlike things, translate them into one unit. Suppose that 1 mana buys 2 damage. A spell for 3 mana should then do about 6 damage, or 4 damage plus something that you value at 2.

This line from cost to power is a **cost curve**. Things above the line are too strong, things below are too weak. You do not need perfect values. You need to see the outliers.

| Card | Cost | Damage | Extra | Extra is worth | Total | Line (2 × cost) |
|---|---|---|---|---|---|---|
| Spark | 1 | 2 | none | 0 | 2 | 2 |
| Frost | 3 | 4 | slows | 2 | 6 | 6 |
| Meteor | 5 | 14 | none | 0 | 14 | **10** |

Meteor is 4 above the line. That may be right if waiting for 5 mana is a real risk. If it is not, change the damage to about 10 or 11, or raise the cost.

### Rock, paper, scissors

In a **counter system** each option beats one and loses to another. Archers beat spearmen, spearmen beat riders, riders beat archers. No unit is best, so you must read what the opponent does. The mathematical word is **intransitive**: A beats B and B beats C, but A does not beat C.

```mermaid
flowchart TD
  A["Archers"] -->|beat| S["Spearmen"]
  S -->|beat| R["Riders"]
  R -->|beat| A
```

Two warnings. If the counter is total, the game is decided when the units are chosen, and the fight is only a film. Make the advantage large but not complete, so that good play can still win. And the player needs a way to *see* what the enemy is choosing. Otherwise it is a guess, as in the children's game.

---

## II. Economies

### Sources, sinks, converters

An **economy** in a game is any system where things are made, moved and used: gold, wood, health, ammunition, even time. Adams and Dormans draw such systems as flows (Adams and Dormans 2012). You need only a few parts:

- A **source** makes a resource: a mine, enemies that drop coins.
- A **sink** removes it: food that is eaten, repairs, fees.
- A **converter** changes one into another: 3 wood into 1 plank.
- A **store** holds it, often with a limit.

```mermaid
flowchart TD
  M["Source:<br/>quests"] --> P["Store:<br/>player's gold"]
  P --> R["Sink:<br/>repairs"]
  P --> S["Converter:<br/>shop"]
  S --> I["Store:<br/>items"]
```

Draw your economy on one page. Unlimited sources with no sink are where trouble begins.

### Inflation, and how to see it coming

If more gold comes in than goes out, prices lose their meaning. This is **inflation**.

**Worked example.** A player earns 120 gold per hour and must spend 40 on repairs. The surplus is 80 per hour. All useful items together cost 400. After 400 ÷ 80 = 5 hours, gold is worthless to this player. If the game lasts 20 hours, 15 of them have a dead resource.

Possible repairs:

1. *Lower the source:* fewer coins later in the game.
2. *Add a sink that players like:* furniture, a house, a bet with a friend.
3. *Grow the prices* with the income.
4. *End the resource:* at a certain point the story takes the gold away.

Avoid sinks that only punish. A repair bill after each fight tells players not to fight.

### Loops that push and loops that pull

A **positive feedback loop** makes the leader stronger: win a fight, get money, buy a better weapon, win the next one. It ends games quickly and makes growth feel great, but the first small lead can decide everything.

A **negative feedback loop** pulls players together: the driver at the back gets a better item. It keeps games exciting, but if it is too strong, early good play does not count.

**Worked example.** Two players start with 100 coins, and the winner of each round takes 10% of the loser's coins. A player who wins the first three rounds has 110, then 119, then 127.1 coins against 90, 81 and 72.9. The lead of three rounds is already 54 coins. Now add a rule: the poorer player starts each round with an extra card. The loop still pushes, but it no longer decides.

Most good games use both: positive loops to finish, and negative loops to keep hope alive.

---

## III. Growth and Difficulty

### Curves of growth

**Progression** is the way that power, cost and challenge grow over time. The shape matters more than the exact numbers:

| Shape | Example of cost for levels 1 to 5 | Feels like |
|---|---|---|
| **Linear** | 100, 200, 300, 400, 500 | steady, then slow by comparison |
| **Quadratic** | 100, 400, 900, 1600, 2500 | clear growth, still under control |
| **Exponential** (× 2) | 100, 200, 400, 800, 1600 | fast; soon enormous |

Compare cost with *income*. If a level costs twice as much each time and income also doubles, each level takes the same time, and only the zeros grow. If income grows slowly, the last levels take forever.

**Rule for a first version:** decide how many *minutes* each level should take, and work back to the numbers. For 10 minutes at 30 points per minute, the level costs 300.

### Real power and shown power

If the player's damage doubles and enemy health doubles too, nothing has changed except the size of the numbers. Players call it a **treadmill**.

Growth feels real when the player can meet the old challenge again and see the difference. The wolf that nearly killed you in hour one falls in one hit in hour five.

Growth is most interesting when it adds a *verb*. "+10% damage" changes a number. "You can now pull enemies toward you" changes every fight that follows. A good mix has many small numbers between a few big new verbs.

### Difficulty that breathes

**Difficulty** is not one number. A task can be hard because it needs fast hands, careful thought, good memory or patience. Raise one at a time.

A useful pattern for a chapter is *teach, test, combine, rest*. The level of challenge rises in waves, with a small fall after each peak. And the first time that a new enemy appears should be easier than the last fight with the old one.

Players differ, so give them ways to adjust:

- **Settings:** say what they change ("enemies react more slowly"), not how good the player is.
- **Inside the world:** an easier path, a helpful companion, a stronger item that can be left unused.
- **Automatic:** the game changes itself. This is called **dynamic difficulty adjustment**. A 2026 review found only 23 suitable studies on automatic balancing; 20 were about difficulty, mostly with small groups and simple rules (Lopes et al. 2026).

If the game adjusts itself, do not let players feel cheated. Someone who learns that enemies grow weak when they lose may stop trying.

---

## IV. Chance

### Averages and swings

The **expected value** is the average over many tries: each result times its chance, added up. An axe that does 30 damage half of the time and 0 otherwise has the same expected value, 15, as a sword that always does 15.

They feel completely different. The spread around the average is **variance**. High variance gives stories, hope and anger. Low variance rewards planning.

**Worked example.** An enemy has 30 health.

- Sword: always 2 hits.
- Axe: 1 hit with a chance of 50%. The chance that it is still not dead after 3 swings is 0.5³ = 12.5%.

So one time in eight, the axe player waits through four or more swings while the enemy hits back. If the enemy kills in three turns, the axe player dies about one time in eight, although the averages are equal.

### What players believe about chance

People expect small samples to be even. After three misses at "75% to hit", they feel that the game is broken. The chance of that is 0.25³ ≈ 1.6%, so in a game with hundreds of shots it will happen to nearly everyone.

You have honest options:

- **Bag:** put 3 hits and 1 miss into a bag, draw without putting back, refill when empty. The average stays the same and long bad runs disappear.
- **Pity timer:** a sure success after a fixed number of failures.
- **Input randomness** (chance before the decision): first roll the cards, then let the player decide. It feels fairer than deciding first and rolling after.
- **Show the numbers** where they matter.

Some games quietly raise the real chance above the number that they show. It is kind, but it is also a lie. If money is involved, do not do it.

---

## V. Tuning in Practice

### The spreadsheet and the simulation

Put every number that you may want to change in one table, outside the code. An agent can build the game so that it reads the table. Then you can tune without programming, and see the whole system at once.

Next, simulate. Ask the agent to play ten thousand fights with simple rules and to report how often each side wins, how long a fight lasts, and what nobody uses.

**Worked brief:** "Simulate 10,000 duels for each pair of the five classes. Each side uses its best attack that is ready. Give me a table of win rates. Mark each value above 60% or under 40%. Do not change any numbers."

A simulation finds the large errors in minutes. But it plays like a calculator. It will not find that a weapon is dull, or that people are afraid to use a rare potion and carry it to the end of the game.

### Change numbers boldly

When you do not know the right value, make a big change. Double it or cut it in half. If you go from 10 to 11, you will feel no difference and learn nothing. From 10 to 20 you learn at once which way is right. Then halve the distance.

**Worked example.** Jump cost: 10 feels cheap. Try 20: too expensive. Try 15: good, a little high. Try 13. Four tests.

Keep a **change log**: the date, the old value, the new value, and why. After two months you will ask why the wolf has 37 health.

And listen to the right signal. Complaints are loud, but what people *use* is clearer. If 80% of players carry the same ring, you do not need a survey.

```mermaid
flowchart TD
  A["Pick one<br/>number"] --> B["Double or<br/>half it"]
  B --> C["Play and<br/>watch use"]
  C --> D["Halve the<br/>distance"]
  D --> E["Write it in<br/>the change log"]
  E --> A
```

### Games that change after release

Games with many players online are balanced for years. Each change makes some players happy and others angry, because they have spent time on something that is now weaker.

- **Prefer to raise the weak options** when you can. But if you only raise, all numbers grow and old challenges become empty. This is **power creep**.
- **Explain the reason** for each change with data.
- **Change few things at a time,** and at regular dates.
- **Look at skill levels separately.** An option that is weak for experts can be crushing for beginners.

A game for one player has more freedom. If a strange combination of items makes someone feel like a genius, let them have it.

---

## VI. How We Know

- **Mathematics.** Expected value, variance and growth curves are exact. You can check every sum in this primer.
- **Practice.** Methods such as cost curves and doubling come from working designers (Schreiber and Romero 2021). They are tested by use and rarely by experiment.
- **Research on automatic balancing** exists but is thin: 23 studies from 672 records in one 2026 review (Lopes et al. 2026).
- **Play data** show what people use. They do not show why.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Balanced means equal." | It means that choices stay interesting and the challenge fits the goal. |
| "Same average, same balance." | Variance and the situation can make equal averages play very differently. |
| "Lower the strong option." | First ask if a situation can make it weaker, or if others should be raised. |
| "The perfect spreadsheet removes the need to play." | It removes large errors. Only play shows if a choice is interesting. |
| "Players judge chance correctly." | They expect small samples to be even, so normal bad luck feels broken. |
| "Bigger numbers are progress." | If enemies grow as much, it is a treadmill. New verbs are progress. |

---

## VIII. Open Questions

- **Does automatic difficulty help?** Some studies report gains, but groups are small and players may react badly when they notice it.
- **Can agents balance a game alone?** They can move the numbers toward a target such as a 50% win rate. Choosing the target is still a design decision.
- **How much imbalance is good?** Many loved games have broken combinations that players enjoy finding. No formula says where the limit is.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz game-development.mechanics-and-balance` to record how you did and schedule reviews.

1. [recall] Name four different meanings of balance.
   <details><summary>Answer</summary>

   Options, players, difficulty and economy.
   </details>

2. [apply] A spell costs 4 mana on a line of 2 damage per mana. It does 5 damage and freezes the enemy. How much is the freeze worth if the spell is on the line?
   <details><summary>Answer</summary>

   The line gives 8. So the freeze is worth 3 damage.
   </details>

3. [apply] Players earn 200 coins per hour and spend 50. All items cost 900 together. When do coins lose their meaning?
   <details><summary>Answer</summary>

   The surplus is 150 per hour, so after 6 hours.
   </details>

4. [explain] Why do most good competitive games use both kinds of feedback loop?
   <details><summary>Answer</summary>

   Positive loops bring the game to an end and reward success. Negative loops keep hope for the player who is behind.
   </details>

5. [misconception] "The axe and the sword both do 15 damage on average, so they are balanced." What is missing?
   <details><summary>Answer</summary>

   Variance. The axe can miss several times in a row, and a player can die in that time.
   </details>

6. [apply] You think that an enemy with 40 health is too weak. What do you try first?
   <details><summary>Answer</summary>

   Double it to 80. If that is too much, try 60, and continue to halve the distance.
   </details>

7. [explain] Why does "+10% damage" feel weaker than a new ability?
   <details><summary>Answer</summary>

   The number changes nothing that the player does. A new ability changes the choices in every later situation.
   </details>

8. [recall] What is a sink in a game economy?
   <details><summary>Answer</summary>

   Something that removes a resource, such as repairs or food.
   </details>

---

## Key References

- **Schreiber, I., and Romero, B. (2021).** *Game Balance.* CRC Press. https://www.routledge.com/Game-Balance/Schreiber-Romero/p/book/9781498799577
- **Adams, E., and Dormans, J. (2012).** *Game Mechanics: Advanced Game Design.* New Riders.
- **Lopes, P., Fachada, N., and Fonseca, M. (2026).** Review of automatic balancing and dynamic difficulty adjustment, version 2. https://arxiv.org/abs/2505.01351
- **Engelstein, G., and Shalev, I. (2026).** *Building Blocks of Tabletop Game Design*, 3rd ed. CRC Press.
- **Hunicke, R., LeBlanc, M., and Zubek, R. (2004).** "MDA: A Formal Approach to Game Design and Game Research." AAAI Workshop on Challenges in Game AI. https://aaai.org/papers/ws04-04-001-mda-a-formal-approach-to-game-design-and-game-research/
- **Fullerton, T. (2024).** *Game Design Workshop*, 5th ed. CRC Press. https://www.routledge.com/Game-Design-Workshop-A-Playcentric-Approach-to-Creating-Innovative-Games/Fullerton/p/book/9781032607009

---

## Glossary

| Term | Definition |
|------|------------|
| **Balance** | The state where the numbers support the experience that you want. |
| **Dominant strategy** | An option that is best in every situation. |
| **Useless option** | An option that is never right. |
| **Cost curve** | The line that relates the price of things to their power. |
| **Counter system** | A set of options where each beats one and loses to another. |
| **Intransitive** | A beats B and B beats C, but A does not beat C. |
| **Source** | A part of an economy that makes a resource. |
| **Sink** | A part of an economy that removes a resource. |
| **Converter** | A part of an economy that changes one resource into another. |
| **Inflation** | Loss of value when more of a resource comes in than goes out. |
| **Positive feedback loop** | A loop that makes the leader stronger. |
| **Negative feedback loop** | A loop that pulls players together. |
| **Progression** | The way that power, cost and challenge grow over time. |
| **Treadmill** | Growth in which player and enemies rise together, so nothing changes. |
| **Dynamic difficulty adjustment** | A game that changes its difficulty automatically. |
| **Expected value** | The average result over many tries. |
| **Variance** | The spread of results around the average. |
| **Pity timer** | A sure success after a fixed number of failures. |
| **Change log** | A record of each number that was changed, and why. |
| **Power creep** | Steady growth of all numbers because weak options are always raised. |
