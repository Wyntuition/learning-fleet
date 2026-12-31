---
type: concept-primer
title: Story, Characters and Dialogue
status: review
node: game-development.story-and-characters
written: 2026-12-31
reviews:
  - date: 2026-12-31
    by: agent:fact-checker
    scope: facts
    notes: Checked figures against sources read online and recomputed all sums; same
      pass as writing. 0 fixed, 3 left for a person; see
      reports/fact-check/story-and-characters.md.
---

# Story, Characters and Dialogue

A film tells you what the hero did. A game asks you to do it. That one difference changes everything about story: the player can look the wrong way, skip the speech, or steal the spoons while the king is dying. This primer explains how stories work when the audience acts. It covers the ways a game can tell a story, what branching really costs, how to write talk and quests, and where language models fit.

Sister primers: [Puzzles and Adventure Games](puzzles-and-adventure-games.md), [Art Direction and Visual Style](art-direction.md), [Interface, Onboarding and Accessibility](interface-and-accessibility.md), [Game Audio and Music](game-audio.md)

---

## I. Story When the Player Acts

### Plot, story and what the player did

Every story game contains three things that are easy to mix up:

- **Backstory:** what happened before the game starts. The player discovers it.
- **Plot:** the events that the writer planned. The player triggers them.
- **Player story:** what this player did. "I ran out of oil in the mine and followed the sound of water."

People retell the third kind to their friends. The writer cannot write it, but can make room for it: leave time between big events, let small actions have visible results, and let characters remember them.

### Four ways a place tells a story

The scholar Henry Jenkins argued that game designers do not only tell stories: they build worlds in which stories can happen. He describes four ways that a space carries narrative (Jenkins 2004):

| Way | How it works | Example |
|---|---|---|
| **Evoked** | uses stories that the player already knows | a castle in fog |
| **Enacted** | the player performs or sees events | escaping the fire |
| **Embedded** | the story is hidden in the place as clues | a table set for two, one chair knocked over |
| **Emergent** | the story grows from the rules | two villagers who fall out because of the player's lie |

Embedded story has a special strength: the player works it out, so they believe it. Finding the overturned chair says more than a note that reads "We had a fight."

### When rules and story disagree

The rules of a game make statements. If the plot says "every life matters" and the best strategy is to kill everyone for coins, the rules win. The designer Clint Hocking named this conflict **ludonarrative dissonance** in 2007.

Check each main verb against the theme:

1. What does the player do most often?
2. What does the game reward?
3. What would a person who did that all day be like?
4. Is this the hero that the story describes?

**Example.** In a game about hiding from a war, a shop that buys enemy weapons for a good price tells the player to look for fights. Remove the shop, or make the weapons dangerous to carry, and the rule and the story agree again.

Agreement is powerful in the other direction too. If the theme is trust, make the player depend on someone who can fail.

---

## II. Structure

### What branching costs

The simple idea of an interactive story is a tree: each choice splits the story. The trouble is arithmetic. With 2 options at each choice and 10 choices, there are 2¹⁰ = 1,024 endings. The player sees one.

So real games almost never use a full tree. They **fold** the branches back together. The usual pattern is **branch and bottleneck**: the paths split, stay apart for a while, and meet again at events that everyone sees (Ashwell 2015).

```mermaid
flowchart TD
  A["Fire at the mill"] --> B["You save<br/>the miller"]
  A --> C["You save<br/>the grain"]
  B --> D["The council meets"]
  C --> D
  D --> E["The end changes with<br/>what you saved"]
```

Both players attend the council. But the game *remembers*: the miller speaks for you, or his chair is empty. One line and one empty chair cost little and make the choice real.

### Other shapes

Sam Kabo Ashwell sorted choice-based stories by their shape (Ashwell 2015). These are the most useful for games:

| Shape | How it feels | Good for |
|---|---|---|
| **Time cave** | many short, very different paths | short games that are played again |
| **Gauntlet** | one road, with short side trips | a strong single story |
| **Branch and bottleneck** | a personal route through shared events | most story games |
| **Open map** | go where you like, in any order | exploration and adventure |
| **Loop and grow** | the same day again, with new knowledge | time loops, mysteries |

Choose the shape before you write scenes. It sets the amount of text, how much one player sees, and what a save must remember.

### Storylets

A **storylet** is a small piece of story with a condition: it can appear only when certain things are true. The pieces are not joined by lines. The game looks at the state and offers what fits (Short 2016).

> **The widow's window** · *needs:* it is night, you know the miller's secret, trust with the widow is 3 or more · *result:* she gives you the letter, trust +1

This scales well. To add content you write another card, and you do not touch the others. It suits towns, crews and long journeys. The weakness is shape: a heap of small scenes has no rising tension. Many games join the two methods, with fixed main scenes and storylets between them.

Two ways to choose what appears: let the player pick from all that is allowed, or let the game choose the *most specific* match. The second gives remarks that seem to know you: "Back again, and still with that wet coat?"

---

## III. People and Words

### Characters who want something

A character is clear when you can finish three sentences:

- They **want** ... (the baker wants her son to come home).
- They **fear** ... (that he does not want to).
- They **would never** ... (admit it to a stranger).

The third sentence makes scenes. Now the player must learn it from someone else, or notice the second plate on the table.

In games, characters also have a *job*: to give a clue, open a path, or teach a rule. If the job is all they have, they become signposts. Give each one an opinion about something that has nothing to do with the player.

### Dialogue that players read

**Dialogue** in games is read by someone with a finger on the skip button. Some rules of the craft (see Nicklin 2026 for a full treatment):

- **Short lines.** One thought in each box. Two sentences, then a break.
- **Start late, stop early.** Cut the greeting and the goodbye.
- **Say less than they mean.** "You kept his room." is stronger than "I see that you miss your son."
- **Read it aloud.** If you stumble, rewrite.
- **Put the necessary fact last,** or in the player's own option, so that it is not skipped.

**Before:** "Hello, traveller! Welcome to our village. My son, whom I have not seen for three years since he left for the war, used to love this bread."

**After:** "Bread's a copper. ... That one's not for sale." *(She moves the smallest loaf behind her.)*

The second version gives the player something to ask about.

### Choices in conversation

An option in a conversation must tell the player enough to choose. If the button says "Refuse" and the character then shouts an insult, the player feels cheated. Show the tone, or show the full line.

Choices do not all need to change the plot. Four kinds:

1. **Direction:** changes what happens next.
2. **Information:** asks for more, with no cost.
3. **Expression:** says who the player's character is. "I'm sorry." / "He had it coming."
4. **Price:** both options lose something.

Expression choices are cheap and strong. The plot is the same, but the player has decided what it *means*. If characters refer to the choice later, even once, players feel it for the rest of the game.

### Quests that are not errands

A **quest** is a task with a reason. The weak form is an errand: fetch ten herbs, return, get coins. Three questions improve almost any quest:

- **Why does this person need it, and why now?**
- **What goes wrong, or turns out to be different?** The herbs are for a poison.
- **What does the player decide?** Deliver them, warn someone, or swap the plants.

A quest should change something that the player can see afterwards: a shop opens, a grave appears, a door that was open is shut.

A quick test: describe the quest without the reward. If nobody would do it, the story part is missing.

---

## IV. Telling Without Stopping

### Environmental storytelling

**Environmental storytelling** uses objects, light and layout to tell what happened. Build a scene in three steps:

1. Write the event in one sentence. "Someone packed in a hurry and forgot the child's coat."
2. List the marks that it would leave. Open drawers. One small coat on the hook. Wet footprints toward the back door.
3. Remove marks until a careful player can still work it out, and a hurried one still senses that something is wrong.

It works best when the clue also has a use. If the footprints show the way out, the player reads the story *because* they are playing.

Notes and audio diaries are the lazy version. They are fine in small numbers, but ask each time: could the room say this?

### Cutscenes and control

A **cutscene** takes control away and shows a film. It can do things that play cannot: a close view of a face, a jump in time, exact rhythm. Its price is that the player stops being the hero and becomes the audience.

- Never show the hero fail in a scene when the player just won the fight.
- Never show the hero do something clever that the player would like to do.
- Let the player skip and pause, always.
- If the scene is only talk, let the player walk or look around during it.

Think of control as trust. Take it only when you have something that is worth the exchange.

### Language models as characters

A language model can let players say anything to a character. In a 2026 study, 64 people played one of four versions of the same role-playing game. Those who could type freely spent more time in conversation and found some characters more interesting. But the model sometimes misunderstood, contradicted itself or did not do what it had promised, and waiting hurt immersion (Rimer et al. 2026).

A review of 42 papers on the subject reports reply times of about 2.6 to 15 seconds for large cloud models, and few long-term tests (Mian et al. 2026).

So keep the truth outside the model:

- The game state decides what is true, what the character knows and what they may give away.
- The model chooses *words*, not facts.
- Clues for puzzles stay in written lines that always come.
- Plan for silence: what does the character say when the service is slow or gone?

Players also come to a story to hear what an author wanted to say. Endless talk is not the same as a character with a point of view.

---

## V. How We Know

- **Theory and criticism.** Jenkins (2004) and Ashwell (2015) sorted what designers do into types. Such lists help you think; they do not prove what works.
- **Craft.** Rules for dialogue come from writers and editors. Read several, because they disagree.
- **Experiments.** Rimer et al. (2026) compared four versions of one game with 16 or so people in each. That is a fair test of one design and a small one.
- **Arithmetic.** The growth of a branching tree is simple multiplication.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "More endings make a better story game." | Most players see one. Visible reactions to choices along the way matter more. |
| "Every choice must change the plot." | Choices that express who you are can be as strong, and cost far less. |
| "Story is added at the end." | Theme, verbs and places must agree from the start. |
| "Players hate reading." | They hate text that wastes their time. Short lines with a purpose are read. |
| "An open world cannot have a strong plot." | It needs conditions and bottlenecks in place of a fixed order. |
| "A language model can replace the writer." | It can vary the words. Someone must still decide what the story means. |

---

## VII. Open Questions

- **Do players want to say anything?** Free talk held attention for a session. Whether it does over a long game is not known.
- **What makes a choice memorable?** Designers have strong opinions; long-term studies are missing.
- **Can a system manage drama?** Programs that watch the player and choose the next scene have existed in research for decades. Few released games depend on one.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz game-development.story-and-characters` to record how you did and schedule reviews.

1. [recall] Name the four ways that a space can carry narrative.
   <details><summary>Answer</summary>

   Evoked, enacted, embedded and emergent.
   </details>

2. [explain] Why do most story games fold branches back together?
   <details><summary>Answer</summary>

   A full tree doubles with each choice, and each player sees one path. Rejoining keeps the work possible, and remembered details keep choices real.
   </details>

3. [apply] A game about mercy gives the best rewards for defeating enemies. What is the problem called, and what can you change?
   <details><summary>Answer</summary>

   Ludonarrative dissonance. Reward sparing enemies, or make violence costly in the rules.
   </details>

4. [apply] Write a condition for a storylet where a guard recognises the player.
   <details><summary>Answer</summary>

   For example: the player was seen in the palace, wears the same coat, and it is not yet day three.
   </details>

5. [misconception] "The button said 'Be honest', and the character insulted the queen, so the player learned the truth about the hero." What is wrong?
   <details><summary>Answer</summary>

   The option did not tell the player enough to choose. The player feels cheated, not informed.
   </details>

6. [explain] Why must puzzle clues not depend on a language model?
   <details><summary>Answer</summary>

   The model can contradict itself, forget or be slow. A clue must always come and always be right.
   </details>

7. [apply] Improve this quest: "Bring me five lamps and I will pay you."
   <details><summary>Answer</summary>

   Give a reason and a turn. For example, she lights the harbour for a ship that sank years ago, and the player decides whether to tell her.
   </details>

8. [recall] What is a storylet?
   <details><summary>Answer</summary>

   A small piece of story with a condition. The game offers it only when the state fits.
   </details>

---

## Key References

- **Jenkins, H. (2004).** "Game Design as Narrative Architecture." In *First Person: New Media as Story, Performance, and Game.* MIT Press. https://web.mit.edu/~21fms/People/henry3/games&narrative.html
- **Ashwell, S. K. (2015).** "Standard Patterns in Choice-Based Games." *These Heterogenous Tasks.* https://www.ifwiki.org/Standard_Patterns_in_Choice-Based_Games
- **Short, E. (2016).** "Beyond Branching: Quality-Based, Salience-Based, and Waypoint Narrative Structures." April 12, 2016. https://emshort.blog/2016/04/12/beyond-branching-quality-based-and-salience-based-narrative-structures/
- **Hocking, C. (2007).** "Ludonarrative Dissonance in Bioshock." *Click Nothing*, October 2007.
- **Nicklin, H. (2026).** *Writing for Games: Theory and Practice*, 2nd ed. CRC Press.
- **Rimer, E., Petersen, A., Ploug, R., and Scirea, M. (2026).** "Quest of Aivengarde: Comparative Study of Player Experience Across LLM Dialogue Systems." FDG 2026. https://doi.org/10.1145/3815598.3815622
- **Mian, D., Bradbury, J., Guéhéneuc, Y.-G., Petrillo, F., and Politowski, C. (2026).** "LLM-based NPCs in Video Games: A Systematic Mapping Study." https://arxiv.org/abs/2611.05427

---

## Glossary

| Term | Definition |
|------|------------|
| **Backstory** | What happened before the game starts. |
| **Plot** | The events that the writer planned. |
| **Player story** | What this player did, as they would retell it. |
| **Evoked** | Using stories that the player already knows. |
| **Enacted** | Letting the player perform or witness events. |
| **Embedded** | Hiding the story in a place as clues. |
| **Emergent** | Growing a story from the rules. |
| **Ludonarrative dissonance** | A conflict between the story and what the rules reward. |
| **Branch and bottleneck** | A structure where paths split and meet again at shared events. |
| **Gauntlet** | One main road with short side trips. |
| **Open map** | A structure where places can be visited in any order. |
| **Loop and grow** | A repeating structure where knowledge opens new options. |
| **Storylet** | A small piece of story that appears when its conditions are true. |
| **Dialogue** | The spoken or written lines of characters. |
| **Expression** | A choice that says who the player's character is. |
| **Quest** | A task with a reason. |
| **Environmental storytelling** | Telling what happened through objects, light and layout. |
| **Cutscene** | A scene that takes control away and shows a film. |
