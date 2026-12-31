---
type: concept-primer
title: Why People Play
status: review
node: game-development.player-motivation
written: 2026-12-31
reviews:
  - date: 2026-12-31
    by: agent:fact-checker
    scope: facts
    notes: Checked figures against sources read online and recomputed all sums; same
      pass as writing. 1 fixed, 3 left for a person; see
      reports/fact-check/player-motivation.md.
---

# Why People Play

Nobody has to play your game. School and work can force people to continue, but a game must be worth the next minute. This primer asks why people start, why they stay, and why they stop. It gives you the theories that designers quote most often, and it says plainly which of them are well tested and which are not.

Sister primers: [How Games Work](how-games-work.md), [Mechanics, Systems and Balance](mechanics-and-balance.md), [Business, Law and Ethics of Games](business-and-ethics.md), [Game Feel: Controls, Camera and Feedback](game-feel.md)

---

## I. What Research Supports

### Inside and outside reasons

**Intrinsic motivation** means that you do something because the activity itself is satisfying. **Extrinsic motivation** means that you do it to get something else: money, a badge, or to avoid trouble.

Play is the classic example of intrinsic motivation. But games mix the two all the time. A player may enjoy the fishing at first, then fish only to fill a daily list. The action on the screen is the same. The reason has changed.

A simple test: *if the reward were removed today, would the player still do this tomorrow?*

In a study of 38,935 players of seven games, those who played for intrinsic reasons reported higher well-being. Those who played for extrinsic reasons reported lower (Vuorre et al. 2022).

### Three needs

**Self-determination theory** says that people are motivated when three needs are met. Ryan, Rigby and Przybylski applied it to games in 2006:

| Need | In plain words | Met by | Broken by |
|---|---|---|---|
| **Autonomy** | "I choose this" | real options, own goals | one correct path, nagging |
| **Competence** | "I can do this, and I improve" | clear feedback, fair challenge | random failure, no progress |
| **Relatedness** | "I matter to someone here" | friends, characters who remember | empty worlds, abuse |

Their surveys found that these needs predicted enjoyment and the wish to play again (Ryan et al. 2006).

The theory is useful as a checklist. For each main activity, ask which need it feeds. An activity that feeds none is held up by rewards alone.

### How strong is that evidence?

Be careful with the word "proved". A review of 259 research papers on games found that most of them mention self-determination theory but use it loosely. Many only measure the three needs with a questionnaire. Few test whether the theory explains better than something else (Tyack and Mekler 2024).

So use the needs as good questions, not as laws:

- *Good use:* "Players say that they feel lost. Is it a problem of competence?"
- *Poor use:* "The theory says that more options raise autonomy, so we need forty weapons."

Forty weapons can also make a player tired. More options are not the same as more choice.

---

## II. Challenge and Learning

### The flow channel

**Flow** is the state of being completely absorbed in an activity. The psychologist Mihaly Csikszentmihalyi described it from interviews with climbers, artists and others. One condition is that the challenge fits your skill. Too hard gives anxiety. Too easy gives boredom.

```mermaid
---
config:
  xyChart:
    width: 340
    height: 240
  themeVariables:
    xyChart:
      plotColorPalette: "#c2410c, #2563eb"
---
xychart-beta
  title "Challenge (orange), skill (blue)"
  x-axis "Hours played" [1, 2, 3, 4, 5, 6]
  y-axis "Level" 0 --> 10
  line [2, 4, 3, 6, 5, 8]
  line [1, 3, 4, 5, 6, 7]
```

The challenge line should not be straight. After each hard part comes a rest, where the player uses the new skill and enjoys it. Then the next climb starts.

### Balance is not the whole answer

If flow were a complete theory, a game that adjusts its difficulty to each player would always win. In a pre-registered experiment, 311 people played versions that were easy, hard or balanced to their skill. The balanced version was not enjoyed more (Cutting et al. 2023).

One study of one kind of game does not end the matter. But it fits what players do. Many love games where they win nearly always, such as calm farming games. Others choose games where they die a hundred times.

What seems to matter as much is how a failure *reads*. If the player thinks "I know what to do better," failure invites another try. If they think "that was random" or "I will never do this," they leave.

### Fun as learning

Raph Koster proposed that fun is the feeling of *learning a pattern*. A game stays fun while there is something left to learn, and becomes boring when you have mastered it or when you see no pattern at all (Koster 2013).

This idea explains some common experiences. Noughts and crosses is fun for a child and dull for an adult: the adult knows the whole pattern. A game with only bigger numbers in each world grows stale, because nothing new is learned.

**Use it like this.** For each hour of your game, write one sentence: "In this hour, the player learns to ..." If two hours have the same sentence, one of them can probably go.

It is an idea by a thoughtful designer, not an experiment. It does not explain why people return each night to a puzzle or a card game that they know well. Rest, habit and company also count.

### Curiosity

**Curiosity** is the wish to close a gap between what you know and what you want to know. A locked door with light under it opens such a gap. So does a card with an empty space in a collection.

In an experiment with 1,699 players, curiosity was the strongest predictor of enjoyment and of the time that people chose to play. The researchers varied the visual effects of a simple action game to see what mattered (Kao et al. 2024).

To use curiosity:

1. *Show that something is there.* A tower on the horizon.
2. *Do not show what it is.* Smoke rises from it only at night.
3. *Make the answer worth the walk.* If three towers hold only coins, the fourth will not be visited.

---

## III. Different Players

### Types and their limits

In 1996 Richard Bartle described four kinds of players in early online worlds: **achievers**, **explorers**, **socializers** and **killers**. The list is famous because it is easy to remember. It came from discussion among players of one kind of game, and not from a measured sample.

A newer model asks many people many questions and looks for answers that go together. Quantic Foundry did this with more than 30,000 gamers and found twelve motivations in six pairs (Yee 2015):

| Pair | Motivations |
|---|---|
| Action | destruction, excitement |
| Social | competition, community |
| Mastery | challenge, strategy |
| Achievement | completion, power |
| Immersion | fantasy, story |
| Creativity | design, discovery |

These are *scales*, not boxes. One person can score high on story and on competition, and differently in another year.

### Choose who it is for

You cannot please all twelve motivations. Choose two or three, and write a one-paragraph portrait of a player.

> *Ana plays for an hour after her child sleeps. She loves old mysteries. She wants story and discovery. She does not want to be rushed, and she forgets where she was after a week away.*

This portrait answers design questions. Should there be a timer? No. Should the game say what happened last time? Yes. Should it have a scoreboard? She would not look at it.

A portrait from imagination is a guess. Talk with a few real people like Ana before you trust it.

---

## IV. Rewards and Attention

### Rewards that help and rewards that hurt

Rewards are not bad. They hurt when they *replace* a reason that was already there. A large review of experiments found that tangible rewards that people expect for doing a task tend to lower their intrinsic motivation for it later. Praise that tells them how well they did tends to raise it (Deci, Koestner and Ryan 1999).

| Reward | Likely effect |
|---|---|
| "You found the hidden garden!" | information: supports competence |
| A new tool that opens new play | good: more to do |
| 50 coins for each conversation | risk: talk becomes a job |
| Lose your streak if you miss a day | pressure: play becomes a duty |

**Repair example.** Players in your village talk to everyone only for coins, then stop when the coins stop. Remove the coins. Let some conversations open a joke, a short cut or a change in the village instead.

### Rewards by chance

A **variable reward** comes after an unpredictable number of tries. Animals and people work long and steadily for such rewards. Slot machines use this, and so do games in which enemies sometimes drop a rare item.

Uncertainty is also part of honest fun: the roll of a die, the next card. The question is what the uncertainty is *for*. In a card game it creates situations to think about. In a paid random box it creates only the wish to open another box.

Ask yourself: *would I be happy to explain this system to the player, with its real odds?* If not, do not build it. The law is also moving on this subject; see the shelf's topic on business and ethics.

### Good reasons to stop

A game that respects people lets them stop. Give it natural **stopping points**: the end of a chapter, a safe house, "the shop closes for the night." Save at any time. When the player returns, remind them where they were.

This is also good for the game. A player who stops satisfied tends to remember it well. A player who stops because they are disgusted with themselves may not return.

Is much play harmful? In the study of 38,935 players, time played had little or no effect on well-being (Vuorre et al. 2022). That is an average over people. Some individuals do have serious trouble with games. Design should not press on that weak point.

### Use the ideas in a design

Theories help most as questions at a table. Here is a **motivation check** for one activity.

**Worked example: fishing in a village game.**

1. *What is the inside reason?* Calm, and the small surprise of what bites.
2. *Which need does it feed?* Autonomy: go when you like. Competence: you learn which spots are good at dusk.
3. *What is learned in hour one and hour five?* Hour one: timing. Hour five: nothing new. **Problem found.**
4. *What makes the player curious?* An old man speaks of a fish seen once in his life.
5. *What outside reward is there?* Money. Does it replace the calm? Only if the best way to get rich is to fish for hours. Set the price low.
6. *Where can they stop?* After each fish.

The repair for hour five: weather changes which fish appear, so there is a new pattern to learn.

---

## V. How We Know

- **Surveys** find that some things go together, such as need satisfaction and enjoyment (Ryan et al. 2006). They do not show alone which one causes the other.
- **Experiments** change one thing and compare groups. Cutting et al. (2023) and Kao et al. (2024) are examples. They are stronger on causes, but use small games and short sessions.
- **Real play data** follow people over weeks. Vuorre et al. (2022) joined records from game companies with surveys.
- **Reviews** look at how a whole field works, and often find it weaker than its best-known claims (Tyack and Mekler 2024).

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Fun can be reduced to dopamine." | Brain chemistry does not tell you what to design. Think about choices, learning and people. |
| "Every player is one of four types." | People score on many scales at once, and they change. |
| "The best game keeps difficulty equal to skill at all times." | Rhythm and readable failure matter too, and a direct test found no gain in enjoyment. |
| "More rewards make more motivation." | Rewards can replace the reason that was already there. |
| "If they play for many hours, they enjoy it." | Habit, pressure and lists can hold people who no longer enjoy it. |
| "Playing a lot is bad for you." | On average, time alone had little or no effect. Reasons for playing matter more. |

---

## VII. Open Questions

- **What does "enjoyment" mean?** People seek sad, frightening and hard games. One scale from 1 to 7 cannot hold that.
- **Which design choices cause long interest?** Most experiments last less than an hour.
- **Where is the line between engaging and exploiting?** Researchers, lawmakers and companies disagree, and the answer depends on age and money.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz game-development.player-motivation` to record how you did and schedule reviews.

1. [recall] What are the three needs in self-determination theory?
   <details><summary>Answer</summary>

   Autonomy, competence and relatedness.
   </details>

2. [explain] Why is it better to treat self-determination theory as questions than as a law?
   <details><summary>Answer</summary>

   Many studies use it loosely and few test it against other explanations. It helps you to find problems, but it does not predict what a feature will do.
   </details>

3. [apply] Players do daily tasks for a badge but say that the tasks are dull. What do you check first?
   <details><summary>Answer</summary>

   Whether they would do the task without the badge. If not, make the task teach or surprise, or remove it.
   </details>

4. [misconception] "Our game adapts to each player's skill, so everyone will enjoy it." What is the problem?
   <details><summary>Answer</summary>

   In an experiment with 311 players, balanced difficulty was not enjoyed more. Failure that the player understands, rhythm and curiosity matter too.
   </details>

5. [apply] Give a curious player a reason to visit a lake, with the three steps.
   <details><summary>Answer</summary>

   For example: lights show under the water at night (something is there), nobody in the village will talk about them (not what it is), and a sunken street can be explored (worth it).
   </details>

6. [explain] Why are motivation scales better than player types?
   <details><summary>Answer</summary>

   A person can be high on several at once, and scales come from measured answers. Types put people into one box.
   </details>

7. [recall] What does a variable reward do?
   <details><summary>Answer</summary>

   It comes after an unpredictable number of tries, and holds behaviour strongly.
   </details>

8. [misconception] "A stopping point makes us lose players." What is the other view?
   <details><summary>Answer</summary>

   People who stop satisfied remember the game well and can return. Pressure to stay can make play feel like a duty.
   </details>

---

## Key References

- **Ryan, R. M., Rigby, C. S., and Przybylski, A. (2006).** "The Motivational Pull of Video Games: A Self-Determination Theory Approach." *Motivation and Emotion* 30. https://doi.org/10.1007/s11031-006-9051-8
- **Tyack, A., and Mekler, E. D. (2024).** "Self-Determination Theory and HCI Games Research: Unfulfilled Promises and Unquestioned Paradigms." https://arxiv.org/abs/2405.12639
- **Cutting, J., Deterding, S., Demediuk, S., and Sephton, N. (2023).** "Difficulty-skill balance does not affect engagement and enjoyment: a pre-registered study using artificial intelligence-controlled difficulty." *Royal Society Open Science* 10(2): 220274. https://doi.org/10.1098/rsos.220274
- **Kao, D., et al. (2024).** "How Does Juicy Game Feedback Motivate? Testing Curiosity, Competence, and Effectance." CHI 2024. https://doi.org/10.1145/3613904.3642656
- **Vuorre, M., Johannes, N., Magnusson, K., and Przybylski, A. K. (2022).** "Time spent playing video games is unlikely to impact well-being." *Royal Society Open Science* 9(7). https://pmc.ncbi.nlm.nih.gov/articles/PMC9326284/
- **Deci, E. L., Koestner, R., and Ryan, R. M. (1999).** "A meta-analytic review of experiments examining the effects of extrinsic rewards on intrinsic motivation." *Psychological Bulletin* 125(6).
- **Yee, N. (2015).** "The Gamer Motivation Model." Quantic Foundry. https://quanticfoundry.com/?p=764
- **Koster, R. (2013).** *A Theory of Fun for Game Design*, 2nd ed. O'Reilly. https://www.theoryoffun.com/
- **Bartle, R. (1996).** "Hearts, Clubs, Diamonds, Spades: Players Who Suit MUDs." https://mud.co.uk/richard/hcds.htm

---

## Glossary

| Term | Definition |
|------|------------|
| **Intrinsic motivation** | Doing something because the activity itself is satisfying. |
| **Extrinsic motivation** | Doing something to get something else. |
| **Self-determination theory** | A theory that people are motivated when three needs are met. |
| **Autonomy** | The need to feel that you choose what you do. |
| **Competence** | The need to feel able and to improve. |
| **Relatedness** | The need to matter to others. |
| **Flow** | The state of being completely absorbed in an activity. |
| **Curiosity** | The wish to close a gap in what you know. |
| **Achievers** | In Bartle's list, players who want to reach goals. |
| **Explorers** | In Bartle's list, players who want to find things out. |
| **Socializers** | In Bartle's list, players who come for other people. |
| **Killers** | In Bartle's list, players who want power over others. |
| **Variable reward** | A reward that comes after an unpredictable number of tries. |
| **Stopping points** | Natural places to end a session. |
| **Motivation check** | A short list of questions about why anyone would do an activity. |
