---
type: concept-primer
title: Puzzles and Adventure Games
status: review
node: game-development.puzzles-and-adventure-games
written: 2026-12-31
reviews:
  - date: 2026-12-31
    by: agent:fact-checker
    scope: facts
    notes: Checked figures against sources read online and recomputed all sums; same
      pass as writing. 1 fixed, 3 left for a person; see
      reports/fact-check/puzzles-and-adventure-games.md.
---

# Puzzles and Adventure Games

An adventure game has no fast reactions to test. It must hold the player with places, people and problems to solve. When a puzzle is good, the player says "of course!" When it is bad, the player opens a walkthrough and trusts the game less from then on. This primer explains how puzzles work, how to join them into a structure, how to keep them fair, and how the form changed from typed commands to 3D. It fits any engine, because none of the hard parts are about code.

Sister primers: [Prototyping and Playtesting](prototyping-and-playtesting.md), [Story, Characters and Dialogue](story-and-characters.md), [Level Design and Pacing](level-design.md)

---

## I. What a Puzzle Is

### Puzzles and obstacles

A **puzzle** is a problem that you solve by *understanding* something. Once you understand it, doing it is easy. A hard jump is not a puzzle: you know what to do and must practise it.

A good puzzle has four parts:

- **A goal** that the player can see: the gate is shut, and the road goes on behind it.
- **An obstacle** that makes sense: the gatekeeper wants a pass.
- **Clues** that are in the world before they are needed.
- **An insight**, the moment when the parts join: the baker's stamp looks just like the official one.

The usual fault in weak puzzles is that one part is missing. No visible goal gives aimless wandering. No clue gives guessing.

### Show the lock before the key

If the player finds a crowbar first, it is only an object to collect. If the player sees a nailed-up window first, the crowbar is an answer, and finding it feels good. So let the player meet the problem before the solution. Designers call it **lock before key**.

Ron Gilbert, who designed *The Secret of Monkey Island*, made the same point in 1989 in an essay with the title "Why Adventure Games Suck". One of his rules is to avoid backwards puzzles, where the solution comes before the problem (Gilbert 1989).

You cannot control the order everywhere, and you should not try. But check the main path: for each important key, is the lock usually seen first?

### Kinds of puzzle

| Kind | The player must | Watch out for |
|---|---|---|
| **Inventory** | use or combine objects | strange combinations that only the designer sees |
| **Dialogue** | learn, persuade or trick | trying every line until one works |
| **Environment** | notice how the place works | details that are too small to see |
| **Logic or machine** | deduce a rule | feeling pasted in from another game |
| **Knowledge** | connect facts from the story | facts that the player heard hours ago |
| **Timing** | act at the right moment | testing hands and not thought |

Mix the kinds. Three inventory puzzles in a row teach the player to try everything on everything. When one location offers a talk, a machine and a hidden detail, a player who is tired of one can move to another.

---

## II. Building a Structure

### The dependency chart

A **puzzle dependency chart** shows which steps must happen before which others. Gilbert described the tool in 2014. It is not a flowchart of what the player does. It shows only what each step *needs* (Gilbert 2014).

Build it backward. Start with the goal and ask, "What does the player need for this?" Draw a line from each answer. Repeat until you reach things that the player can do at once.

**Worked example.** *Goal:* get into the cellar.

```mermaid
flowchart TD
  O["Find oil in<br/>the kitchen"] --> H["Oil the<br/>hinges"]
  T["Talk to<br/>the cook"] --> K["Get the<br/>cellar key"]
  H --> C["Enter the<br/>cellar quietly"]
  K --> C
  C --> N["Act 2 starts"]
```

The chart shows at once that the player has two things to work on at the start (oil and cook), and that both are needed. Story scenes stay off the chart unless a puzzle needs them.

### Wide and narrow

If the chart is one long line, a stuck player has nothing else to do. If it is a wide net, the player has ten open problems and no direction. Good charts breathe: they open to several puzzles and then close to one.

The narrow point is a **bottleneck**. Everything before it must be finished, and everything after it is new. Gilbert ends each act of a game with one (Gilbert 2014). A bottleneck lets you:

- give a feeling of an ending and a reward
- clear old objects out of the inventory
- change the world, because you know exactly what the player has done

**Example.** An analysis of the second part of *Monkey Island 2* counts four chains, one for each piece of a map, that can be solved mostly in any order. Each chain uses about ten objects, and they all end in one event (Bäumer 2015).

For a small game, two or three open puzzles at a time is a good start. Test it: if a stuck tester has nothing else to try, make the chart wider.

### One object, several uses

Every object that you add is another thing to try on every other thing. With 5 objects there are 10 possible pairs. With 20 there are 190. (The number of pairs is *n* × (*n* − 1) ÷ 2.)

This is why a big inventory makes a game harder without making it better. Three ways to control it:

- **Reuse.** An object with two or three sensible uses is worth more than three objects.
- **Retire.** When an object is finished, let it leave: it breaks, or the character gives it away.
- **Answer.** Each sensible wrong try deserves its own reply. "The rope is too short" teaches. "I can't do that" is a closed door.

---

## III. Being Fair

### Dead ends and death

A **dead end** is a state where the game can no longer be won but does not say so. In some older games you could eat the pie in the first hour and need it in the last. The player then searched for days for a solution that did not exist.

Modern practice is simple: *never allow it*. Gilbert's 1989 rules include that a player should not need to go back for something missed, and that a careful player should be able to finish without dying to learn (Gilbert 1989). His *Monkey Island* made dead ends impossible (Maher 2017).

Sudden death is a related choice. The Sierra games of the 1980s killed the player often and with humour, and expected many saves. If you want that taste today, keep the joke and remove the cost: show the death, and put the player back one second earlier.

You can check for dead ends by machine. Ask an agent to try every order of steps and report any state from which the ending cannot be reached.

### Fair clues

A puzzle is fair if a player who has seen the solution says, "I could have known that." Test each puzzle with this sentence.

- **Say it twice, in two ways.** One clue in words and one in a picture. Many players miss the first one.
- **Put the clue near the problem,** in space or in time.
- **Use the player's knowledge,** not yours. A pun that works only in one language fails in all others. A famous puzzle in *Monkey Island 2* needs a monkey used as a "monkey wrench", which means nothing where that tool has another name. Critics still use it as an example of an arbitrary puzzle (Maher 2017).
- **Be consistent.** If fire burned a rope once, it must burn rope always. When it does not, the player stops thinking and starts guessing.

### When players get stuck

Being stuck for a while is part of the pleasure. In a study of 40 people with a puzzle-like adventure prototype, confusion and engagement often appeared together, but more confusion went with a lower feeling of mastery (Volden et al. 2025). So the aim is not to remove confusion. The aim is that it ends.

Give help in steps, a **hint ladder**:

1. *Direction:* "The gatekeeper looks at every stamp."
2. *Focus:* "Who else in town uses a stamp?"
3. *Method:* "Could the baker's stamp mark a paper?"
4. *Answer:* "Use the stamp on the blank letter, then show it at the gate."

Let the player choose when to climb. Hints inside the story, such as a diary or a friend who can be asked, feel better than a menu. And build one without shame, because the other choice is a walkthrough on a website, which gives the whole answer at once.

---

## IV. How the Form Changed

### From parser to pointing

The first graphic adventures used a **text parser**: you typed "open door". It felt as if everything was possible. But the game understood only some words, and much of the play was a search for the right one, a problem known as **guess the verb**.

In the late 1980s, designs moved to a **verb list** on the screen, then to a few mouse icons, and then to one smart click. Each step removed guessing. Each step also removed expression: with one click, the game decides what you do, and you only choose where.

| Interface | Strength | Weakness |
|---|---|---|
| Parser | surprise, feeling of freedom | guess the verb; hard on phones |
| Verb list | clear and still expressive | many useless combinations |
| Icons (look, use, talk) | quick to learn | less precise |
| One click | smooth, fits touch | solves some puzzles for you |

A modern parser can be kinder. Show the understood words while the player types, accept many synonyms, and answer unknown words with a suggestion. A language model can turn free typing into one of your known actions. Let it *translate* only. If it also decides what is true in the world, your puzzles stop being reliable.

### Looking and moving in 3D

A fixed 2D scene is a composition: the artist decides what you see. In 3D the player controls the view, so an important clue may be behind them. This changes puzzle design more than graphics.

- **Say what can be used.** A small mark or an outline when the player is near. Show it the same way each time.
- **Control the distance.** Walking across a large space ten times is not a puzzle. Make spaces dense and open short cuts.
- **Use the space.** Views from above, objects seen from another angle, and things behind other things are puzzles that 2D cannot do.
- **Choose the camera on purpose.** Fixed cameras keep the composed pictures of the old games. A free camera gives presence. A mix is possible, but a change of view must not turn the controls around while the player holds a direction.

If you make the same story in several styles, keep the dependency chart and the text shared, and give each version its own way to see and to act.

### Escape rooms and detective games

Two neighbours teach useful lessons. **Escape rooms** must work in one hour for people who cannot read a manual. They give clear feedback for each solved lock, run several puzzles side by side, and have a person who gives hints. New books now describe their design in detail (van Eunen and Sikkema 2026).

**Detective games** face a special problem: how does the game know that the player understands? If the character says the solution aloud, the player did not deduce it. If it is a list of answers, the player can guess. Good solutions ask for several linked facts at once, such as who, how and where, and confirm only when the whole set is right. Then guessing costs more than thinking.

**Worked example.** With 6 suspects, 5 methods and 4 places, there are 6 × 5 × 4 = 120 combinations. If the game confirms each fact alone, a guesser needs at most 6 + 5 + 4 = 15 tries. If it confirms only the full set, a guesser may need 120.

---

## V. Making and Testing

### Write the puzzle on one page

Before anyone builds a puzzle, write a **puzzle sheet**:

- *Goal and obstacle:* what the player wants and what is in the way.
- *Needs:* the steps before it on the chart.
- *Solution,* and any other sensible solution.
- *Clues:* at least two, and where they are.
- *Wrong tries:* the ten most likely, with their replies.
- *Hints:* the four steps of the ladder.
- *Change:* what is different in the world afterwards.

The list of wrong tries is where the character of a game lives. It is also a good job for an agent: let it propose fifty likely tries, and keep the ones that deserve an answer.

Accept other solutions when testers find them. If a player tries to break the window with the stone and it *should* work, then let it work, or give a good reason on the spot.

### Test the puzzle, not the player

You cannot test your own puzzle, because you know the answer. Read it aloud to a person first, as a paper prototype. Note three times: when they understand the *goal*, when they have the *idea*, and when they finish the *action*.

| What you see | Likely repair |
|---|---|
| Does not know what to do | show the goal again |
| Knows the goal, has no idea | add or move a clue |
| Has the right idea, cannot do it | fix the interface, accept more actions |
| Solves it at once and shrugs | hide the clue a little, or cut the puzzle |

The third row is the one to repair first. A player who had the insight and was refused will not trust the next puzzle.

---

## VI. How We Know

- **Designers' essays.** Gilbert's 1989 rules and 2014 chart come from making successful games. They are expert opinion, tested by practice.
- **Close analysis.** Bäumer (2015) took one part of one game apart and counted its chains and objects. Maher (2017) compares games of the period with those rules.
- **Experiments are few.** Volden et al. (2025) asked 40 players about their feelings each minute. The game was a prototype in a laboratory, so apply the result with care.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A hard puzzle is a clever puzzle." | Hard is easy to make: hide the clue. Clever means that the solution seems obvious afterwards. |
| "Being stuck is always bad." | Confusion often goes with engagement. It is bad when it does not end. |
| "More objects make a richer game." | They multiply useless combinations. Reuse a few good ones. |
| "Hints spoil the game." | Without them, players read a full walkthrough. |
| "The chart is the story." | The chart shows needs. The story is what makes the player care about them. |
| "Players will read everything." | Many will miss the first clue. Say it twice, in two ways. |

---

## VIII. Open Questions

- **Can puzzles be generated?** Programs can build solvable chains. Whether they can build *satisfying* ones, with a fair surprise, is not shown.
- **Do free-text interfaces help?** Language models can understand nearly any typed action. It is not known if players then feel freer or only more lost.
- **How long should a player be stuck?** It differs between people, and no study gives a good general number.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz game-development.puzzles-and-adventure-games` to record how you did and schedule reviews.

1. [recall] What does a puzzle dependency chart show?
   <details><summary>Answer</summary>

   What each step needs before it can be done. It does not show what the player does moment by moment.
   </details>

2. [explain] Why should charts open wide and then close to a bottleneck?
   <details><summary>Answer</summary>

   Width gives a stuck player something else to do. A bottleneck gives an ending, clears objects, and lets the world change.
   </details>

3. [apply] A player finds a strange coin in the first room and its slot two hours later. What rule is broken, and how do you repair it?
   <details><summary>Answer</summary>

   Lock before key. Let the player see the slot first, or remind them of it when they get the coin.
   </details>

4. [apply] Your inventory grows from 6 to 12 objects. How does the number of pairs change?
   <details><summary>Answer</summary>

   From 6 × 5 ÷ 2 = 15 to 12 × 11 ÷ 2 = 66.
   </details>

5. [misconception] "Players should save often, so dead ends are their own fault." What is wrong?
   <details><summary>Answer</summary>

   A dead end does not tell the player that the game is lost, so they cannot know which save to use. The design must prevent it.
   </details>

6. [explain] Why should a language model only translate typed text into known actions?
   <details><summary>Answer</summary>

   If it decides what is true in the world, results are not consistent and the puzzles stop being reliable.
   </details>

7. [apply] A tester says, "I tried to cut the rope with the glass, but nothing happened." The solution is a knife. What do you do?
   <details><summary>Answer</summary>

   The idea is right. Accept the glass, or give a reply that explains why it does not work.
   </details>

8. [recall] What are the four steps of a hint ladder?
   <details><summary>Answer</summary>

   Direction, focus, method, answer.
   </details>

---

## Key References

- **Gilbert, R. (1989).** "Why Adventure Games Suck and What We Can Do About It." *The Journal of Computer Game Design*, December 1989.
- **Gilbert, R. (2014).** "Puzzle Dependency Charts." *Grumpy Gamer*, August 10, 2014. https://grumpygamer.com/puzzle_dependency_charts
- **Maher, J. (2017).** "Monkey Island (or, How Ron Gilbert Made an Adventure Game That Didn't Suck)." *The Digital Antiquarian*, March 2017. https://www.filfre.net/2017/03/monkey-island-or-how-ron-gilbert-made-an-adventure-game-that-didnt-suck
- **Bäumer, M. (2015).** "Designing Puzzles for Adventure Games: Analyzing Monkey Island 2." *Game Developer*, March 2, 2015. https://www.gamedeveloper.com/design/designing-puzzles-for-adventure-games-analyzing-monkey-island-2-puzzle-dependencies-and-balancing
- **Volden, T. V. S., Jarma Montoya, O., Burelli, P., and Scirea, M. (2025).** "On the dynamics of affective states during play and the role of confusion." https://arxiv.org/abs/2507.03391
- **van Eunen, M., and Sikkema, K. (2026).** *A Practical Guide to Escape Room Design.* CRC Press.

---

## Glossary

| Term | Definition |
|------|------------|
| **Puzzle** | A problem that you solve by understanding something. |
| **Insight** | The moment when the parts of a puzzle join. |
| **Lock before key** | The rule that the player should meet the problem before the solution. |
| **Puzzle dependency chart** | A drawing of what each step in a game needs. |
| **Bottleneck** | A point where all open puzzles must be finished before new ones start. |
| **Reuse** | Giving one object several sensible uses. |
| **Retire** | Removing an object from the inventory when it is finished. |
| **Dead end** | A state that can no longer be won but does not say so. |
| **Hint ladder** | Help in steps, from direction to answer. |
| **Text parser** | An interface where the player types commands. |
| **Guess the verb** | Searching for the word that the game understands. |
| **Verb list** | An interface that shows the possible actions on the screen. |
| **Escape rooms** | Real rooms full of puzzles that a group solves in a fixed time. |
| **Detective games** | Games where the player must deduce what happened. |
| **Puzzle sheet** | One page that defines a puzzle, its clues, wrong tries and hints. |
