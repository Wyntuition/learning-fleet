---
type: concept-primer
title: Interface, Onboarding and Accessibility
status: review
node: game-development.interface-and-accessibility
written: 2026-12-31
reviews:
  - date: 2026-12-31
    by: agent:fact-checker
    scope: facts
    notes: Checked figures against sources read online and recomputed all sums; same
      pass as writing. 0 fixed, 3 left for a person; see
      reports/fact-check/interface-and-accessibility.md.
---

# Interface, Onboarding and Accessibility

The interface is the part of the game that the player touches first and notices last. It shows what the game knows, takes what the player wants, and teaches the rest. When it works, nobody mentions it. When it fails, people leave before the game has begun, and some cannot play at all. This primer covers menus and displays, teaching the first minutes, controls on different devices, and design that lets more people in.

Sister primers: [Game Feel: Controls, Camera and Feedback](game-feel.md), [Story, Characters and Dialogue](story-and-characters.md), [Scope, Production and Release](production-and-release.md), [Multiplayer and Networked Games](multiplayer.md)

---

## I. Showing What Matters

### Show what the next decision needs

An **interface** is everything between the player and the rules: buttons, menus, meters, text and sounds. The display that lies over the picture during play is the **HUD**, from "head-up display" in aircraft.

Start from decisions, not from data. For each moment, ask: *what is the player deciding now, and what do they need to know for it?*

**Worked example.** A small ship game knows speed, fuel, hull, wind, cargo, date, money and crew mood.

| Decision | Needs | Where |
|---|---|---|
| Which way to steer? | wind, rocks | always, in the world |
| Can I reach the port? | fuel, distance | corner, always |
| Should I fight? | hull | large when low |
| What do I buy? | money, cargo | only in port |

Five of eight values can leave the main screen. The best interface is often the one from which you removed the most.

### Inside the world or on the glass

Information can sit in different places:

| Kind | Example | Strength | Weakness |
|---|---|---|---|
| **In the world** | fuel gauge on the dashboard | keeps the mood | can be hard to read |
| **On the glass** | number in the corner | exact and quick | breaks the picture |
| **On the object** | mark above a person | right place | clutter with many objects |
| **In the senses** | heartbeat, red edges | felt at once | not exact; not for everyone |

Designers call the first kind **diegetic**: the character could see it too. It is attractive, but it is not better by itself. In a fast game about numbers, use numbers.

Combine: a torch that grows dim (world), and the number of minutes when the player opens the bag (glass).

### Read it in a blink

The eye catches position, size, colour and movement before it reads words. Use that order.

- **Hierarchy:** the most important thing is biggest and has the most space around it.
- **Constancy:** health is always in the same corner and always the same colour.
- **Grouping:** things that belong together stand together.
- **Change:** animate only what changes. If everything pulses, nothing does.

**Three-second test:** show a picture of the screen for three seconds. Then ask, "How is the player doing? What is dangerous?" If people cannot answer, simplify.

Text needs a real size. Players sit 3 metres from a television and 30 centimetres from a phone. Test on the smallest and the farthest screen that you support.

### Menus and maps of screens

Draw all screens as boxes and the ways between them as lines, before anyone builds one. This **screen flow** shows dead ends and long ways.

```mermaid
flowchart TD
  T["Title"] --> C["Continue"]
  T --> N["New game"]
  T --> O["Options"]
  N --> A["First access<br/>settings"]
  A --> G["Game"]
  C --> G
  G --> P["Pause"]
  P --> O
  P --> G
```

Rules that save trouble:

- "Continue" is the first choice when a save exists.
- "Back" always goes back, with the same button everywhere.
- Options can be reached from the title *and* from the pause screen.
- A player can get from starting the program to playing in a few presses.
- Ask before something is lost, and *only* then.

---

## II. The First Minutes

### Teach by playing

**Onboarding** is the way from "what is this?" to "I can play." The common failure is the wall of text: twelve controls explained before the first step. Nobody remembers them.

Better:

1. Teach *one* thing when it is needed.
2. Let the player do it at once.
3. Let it matter within a minute.
4. Say it again only if they have not used it.

**Example.** Do not say "Press B to open the bag" at the start. Let the player find a letter. Now show "B: read the letter." When they have opened the bag twice, the hint never returns.

This is **just-in-time** teaching. It needs a small memory in the game: which actions has this player already done?

### Do tutorials help?

Test it; do not assume. In a large experiment, more than 45,000 people played three games with or without tutorials. In the most complex game, tutorials raised play time by up to 29%. In the two simpler games, they brought no clear gain (Andersen et al. 2012).

The lesson is not "no tutorials". It is: *teach what cannot be discovered by trying.* If a careless click shows the rule, let them click. If the rule is invisible, explain it.

Always allow experienced players to skip. And always give a place to look things up later, because people return after three weeks and have forgotten everything.

### Words in a game

Every word in the interface costs time, translation and space. Some rules:

- **Verb first:** "Save game", not "Game saving".
- **Say what happens:** "Delete save 2" and "Keep it", not "Yes" and "No".
- **One name for one thing.** If it is "energy" in the menu, it is not "stamina" in the hint.
- **Errors say what to do:** "The disk is full. Delete a save or choose another place."
- **Leave room.** German text can be a third longer than English. Never build sentences from pieces: word order changes between languages.

Keep all text in a table outside the code, from the first day. Then translation, corrections and larger letters are possible without touching the program.

---

## III. Hands and Devices

### Four ways to give input

| Device | Good at | Weak at | Design for it |
|---|---|---|---|
| **Mouse and keyboard** | exact pointing, many keys | sofa, small space | hover help, short cuts |
| **Gamepad** | movement, comfort | pointing, typing | clear focus, few levels |
| **Touch** | direct, no manual | hidden by the finger, no feel | large areas, thumb zones |
| **Voice, eyes, switches** | hands free | speed, noise | few choices, no time limit |

Do not copy a mouse interface to a gamepad. A free cursor moved by a stick is slow. Move a **focus**, a clear highlight, from item to item, and make sure that it is always visible.

If players can change device in the middle of the game, change the button pictures at once.

### Phones

A phone is held with one or two hands, in the sun, on a bus, for four minutes.

- **Size:** Make buttons at least about 9 millimetres wide, with space between.
- **Reach:** thumbs rest at the lower left and right. Put frequent actions there and dangerous ones far away.
- **Cover:** a finger hides what it touches. Show the result above it.
- **Interruptions:** a call can come at any second. Save at once and always.
- **Edges:** notches and system gestures take the edges. Keep them free.
- **Sound:** many people play in silence. Nothing important may be only a sound.

---

## IV. Accessibility

### Barriers, not people

**Accessibility** means removing barriers that stop people from playing. The barrier is in the design, not in the person. A game that can only be understood by colour has a barrier. Change the design, and the "disability" disappears for this game.

Barriers come in four main areas:

- **Seeing:** small text, weak contrast, meaning by colour alone.
- **Hearing:** speech without text, dangers that only sound.
- **Moving:** fast repeated presses, two sticks at once, long holds.
- **Thinking:** too much at once, no way to repeat instructions, time pressure.

They also come and go. A broken wrist, a sleeping baby, bright sun: many people meet a barrier for a day.

About 8% of men and 0.5% of women see some colours differently. In a match with ten men, the chance that at least one of them does is 1 − 0.92¹⁰ ≈ 57%.

### The first ten options

You do not need a hundred settings. These ten help many people and are cheap *if you plan them at the start*:

1. Change every button.
2. Text size, up to at least twice normal.
3. Subtitles with the speaker's name and a dark background.
4. Strong contrast mode.
5. Shape or text in addition to colour.
6. Separate volume for speech, music and effects.
7. Hold or press once, as you like.
8. Less shaking and flashing.
9. Slower game or longer time limits.
10. Pause and save at any time.

Offer the most important ones **before** the first scene. If the way to larger text goes through a menu in small text, it helps nobody.

### Numbers you can check

Microsoft's **Xbox Accessibility Guidelines** are a public list of 23 topics with goals and tests. They are useful for any game. For contrast between text and its background they ask for at least 4.5 to 1, or 3 to 1 for large text. A high contrast mode should reach 7 to 1 (Microsoft 2026).

**Worked example.** Contrast compares the light of two colours: (L₁ + 0.05) ÷ (L₂ + 0.05), where L goes from 0 (black) to 1 (white).

- White on black: 1.05 ÷ 0.05 = 21 to 1.
- Grey text with L = 0.30 on dark blue with L = 0.05: 0.35 ÷ 0.10 = 3.5 to 1. Fine for large text, not for small.

An agent can measure every text in the game and list the failures. That is a perfect job for a machine. It cannot tell you how tiring the game is after an hour. Pay people with disabilities to test, and ask early.

### Does it ruin the challenge?

A common worry: if players can slow the game, is it still the game? Separate two things:

- **Challenge that you intend:** find the rhythm of the enemy.
- **Barrier that you do not intend:** press a button ten times per second.

Remove the second kind for everyone. For the first kind, let people choose, and say honestly what was designed: "We made the game for normal speed. Change it if you need to." A slower game can be as hard for one player as the normal one for another.

Nobody else's victory gets smaller.

In some places access is also a legal duty for certain products and services. The European Accessibility Act has applied since June 2025. Whether and how it covers a certain game is a question for a lawyer.

---

## V. Building and Testing It

### From sketch to screen

```mermaid
flowchart TD
  A["List of<br/>decisions"] --> B["Screen flow<br/>on paper"]
  B --> C["Grey screens<br/>that work"]
  C --> D["Test with<br/>five people"]
  D -->|unclear| B
  D -->|clear| E["Colour, motion,<br/>sound"]
  E --> F["Measure contrast<br/>and size"]
```

A **wireframe** is a grey screen with boxes and real words. Use the real words: "Lorem ipsum" hides the fact that the sentence does not fit.

**Brief for an agent:** "Build the pause menu as grey boxes. Items: Continue, Options, Save, Leave. It must work with mouse, touch and gamepad. The focus is always visible. Text at least 24 pixels at 1080p. Give me pictures at 390 by 844 and 1920 by 1080, and a list of every text with its contrast."

### Tasks for a test

Give testers jobs, not explanations:

- "Start a game and make the text bigger."
- "Find out how much fuel you have."
- "You want to stop now. Make sure nothing is lost."
- "Play for two minutes without sound."

Count three things: did they do it, how long, how many wrong turns. Then ask what they expected.

**Example result.** Five people look for text size. Four open "Game", one opens "Display". It is in "Display". Do not explain it to them. *Move it,* or put it in both places.

---

## VI. How We Know

- **Large online experiments.** Andersen et al. (2012) gave random players different versions. This is strong evidence for causes, but for three web games only.
- **Vision science** gives the numbers for contrast and for differences in colour sight.
- **Guidelines** collect the experience of experts and disabled players. They tell you what usually helps. They do not promise that a certain person can play.
- **Your own tests** with tasks tell you if *your* menu works.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "No HUD is always more immersive." | Searching for missing information also breaks immersion. |
| "Players read the tutorial." | They try things. Teach at the moment of need. |
| "Accessibility is for a small group." | Barriers in sight, hearing, movement and thought touch many people, and everyone for a time. |
| "We can add access at the end." | Text size, buttons and subtitles touch every screen. Planned early they are cheap. |
| "A colour filter solves colour blindness." | Add shapes or text, so that no meaning depends on colour alone. |
| "Assist options spoil the game." | They change it for the person who chooses them. |

---

## VIII. Open Questions

- **Can a game adapt its interface to each person by itself?** It is possible to detect struggle. It is not clear when help is welcome.
- **How should fast games for many players handle assistance?** What helps one player can look like an unfair advantage to another.
- **Will models that describe a scene help blind players?** They can say what is on the screen. They are slow, and they make mistakes.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz game-development.interface-and-accessibility` to record how you did and schedule reviews.

1. [recall] What does HUD mean, and what is it?
   <details><summary>Answer</summary>

   Head-up display: the information that lies over the picture during play.
   </details>

2. [apply] A racing game shows eight numbers. How do you decide which stay on the screen?
   <details><summary>Answer</summary>

   List the decisions during a race and what each needs. Show only that, and move the rest to other screens.
   </details>

3. [explain] When does a tutorial help most?
   <details><summary>Answer</summary>

   When the game is complex and the rule cannot be discovered by trying.
   </details>

4. [apply] Text has L = 0.40 and its background L = 0.05. Is the contrast enough for small text?
   <details><summary>Answer</summary>

   0.45 ÷ 0.10 = 4.5 to 1, so it just reaches the limit.
   </details>

5. [misconception] "We offer a colour filter, so colour blindness is handled." What is missing?
   <details><summary>Answer</summary>

   Meaning must not depend on colour alone. Add shapes, patterns or text.
   </details>

6. [explain] Why keep all text in a table outside the code?
   <details><summary>Answer</summary>

   Translation, corrections and larger letters are then possible without a change to the program.
   </details>

7. [apply] An enemy attack can be known only by its sound. Who has a barrier, and how do you remove it?
   <details><summary>Answer</summary>

   Deaf players and everyone who plays in silence. Add a visible sign, such as a flash or an arrow.
   </details>

8. [recall] Name three access options to offer before the first scene.
   <details><summary>Answer</summary>

   For example text size, subtitles and button changes.
   </details>

---

## Key References

- **Andersen, E., O'Rourke, E., Liu, Y.-E., et al. (2012).** "The Impact of Tutorials on Games of Varying Complexity." CHI 2012. https://grail.cs.washington.edu/projects/game-abtesting/chi2012/
- **Microsoft (2026).** *Xbox Accessibility Guidelines*, guideline 102: Contrast. https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/102
- **Kinglake (2026).** *How to Build Accessible Games.* CRC Press, December 2026. https://www.routledge.com/How-to-Build-Accessible-Games/Kinglake/p/book/9781041005674
- **Hodent, C. (2017).** *The Gamer's Brain: How Neuroscience and UX Can Impact Video Game Design.* CRC Press.
- **W3C (2018).** *Web Content Accessibility Guidelines 2.1.* https://www.w3.org/TR/WCAG21/
- **Game Accessibility Guidelines (2012 onward).** https://gameaccessibilityguidelines.com/

---

## Glossary

| Term | Definition |
|------|------------|
| **Interface** | Everything between the player and the rules. |
| **HUD** | The information that lies over the picture during play. |
| **Diegetic** | Existing in the world of the game, so the character could see it. |
| **Hierarchy** | An order of importance that the eye can see. |
| **Screen flow** | A drawing of all screens and the ways between them. |
| **Onboarding** | The way from first contact to being able to play. |
| **Just-in-time** | Taught at the moment when it is needed. |
| **Tutorials** | Parts of a game that teach how to play. |
| **Focus** | The highlight that shows which item is chosen. |
| **Accessibility** | Removing barriers that stop people from playing. |
| **Seeing** | One area of barriers, such as small text and weak contrast. |
| **Hearing** | One area of barriers, such as speech without text. |
| **Xbox Accessibility Guidelines** | A public list of 23 topics with goals and tests. |
| **Barrier that you do not intend** | A difficulty that blocks people and adds nothing to the game. |
| **Wireframe** | A grey screen with boxes and real words. |
