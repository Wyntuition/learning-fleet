---
type: concept-primer
title: Game Audio and Music
status: review
node: game-development.game-audio
written: 2026-12-31
reviews:
  - date: 2026-12-31
    by: agent:fact-checker
    scope: facts
    notes: Checked figures against sources read online and recomputed all sums; same
      pass as writing. 2 fixed, 3 left for a person; see
      reports/fact-check/game-audio.md.
---

# Game Audio and Music

Close your eyes in a good game and you still know where you are, what is near and how much danger you are in. Sound does this without taking a place on the screen. It is also the part that many small teams leave to the last week. This primer explains what sound does, how it is built and mixed, how music follows the player, and how to make it work for people who cannot hear it.

Sister primers: [Game Feel: Controls, Camera and Feedback](game-feel.md), [Story, Characters and Dialogue](story-and-characters.md)

---

## I. What Sound Does

### Four jobs

- **Inform:** the click that says "accepted", steps behind you, a low heartbeat.
- **Place:** wind and an echo say "large cave" faster than a picture.
- **Feel:** music tells you if the empty street is sad or dangerous.
- **Confirm:** a punch without sound does not hit.

Sound has a special strength: it comes from *all* directions, and it cannot be overlooked as easily as a picture. Its weakness is that it cannot be read again. What is missed is gone.

**Exercise:** play a game for five minutes without sound, then again with sound and eyes half closed. Write down what you no longer knew each time.

### What research says, carefully

People often say that sound is "half of the experience". Nobody has measured such a number. Some studies test smaller claims:

- In an experiment with 31 people who played *Tetris*, music did not change the score. Music that the player *liked* raised enjoyment. Music that they disliked lowered immersion (Schubhan et al. 2024).
- In two experiments with 32 people each, sounds made by the character raised immersion, identification and fun in the second experiment, but had no clear effect in the first (Haehn et al. 2024).

Small groups, few games. But one thing is useful at once: *taste matters*. Let players turn the music down without losing the other sounds.

### Inside and outside the world

**Diegetic** sound exists in the world: the radio, the rain, a voice. The hero hears it too. **Non-diegetic** sound is only for the player: the orchestra, the menu click.

The border is a place to play. The music that you have heard for ten minutes comes from a radio, and someone switches it off. Suddenly the room is silent and you are alone.

| | Hero hears it | Hero does not |
|---|---|---|
| **Voice** | a person in the room | narrator |
| **Music** | street musician | score |
| **Effect** | glass breaks | sound of a new task |

---

## II. Sound as a Signal

### Frequency, level, time

Sound is a fast change of air pressure. **Frequency** is how many times per second it swings, in hertz (Hz). People hear from about 20 to 20,000 Hz, and less at the top with age. **Level** is measured in **decibels** (dB), a scale of ratios: +6 dB is twice the amplitude, and about +10 dB *seems* twice as loud.

Digital sound is a list of numbers. The usual rate is 48,000 per second. To store a tone, you need more than two numbers for each swing, so 48,000 is enough up to just under 24,000 Hz.

**Worked example.** One minute of stereo at 48,000 numbers per second with 2 bytes each: 48,000 × 2 × 2 × 60 = 11.5 million bytes. Compressed, it can be a tenth of that. So music and speech are usually streamed in compressed form, and short effects stay ready in memory.

### One sound, many layers

A good effect is seldom one recording. A heavy door can be:

1. *Start:* the click of the lock.
2. *Body:* wood that moves, slowed down.
3. *Weight:* a low thump.
4. *Tail:* the echo of the room.

This is **layering**. Recording everyday things to replace real ones is **Foley**: celery for bones, a glove for wings.

And never play the same sound twice in a row. The ear notices exact copies after the third step. Use 4 to 8 **variations**, change pitch by a few percent and level by one or two decibels, and do not repeat the last one.

**Worked example.** 5 steps × 4 grounds = 20 recordings. With small changes of pitch and level, nobody hears a repeat.

### Where a sound is

The brain finds the direction from tiny differences between the ears: which hears first, which hears louder, and how the outer ear colours the sound. With headphones, a game can imitate this. The filter is called an **HRTF**.

For distance, three things work together:

- **Attenuation:** quieter with distance. In free air, twice the distance is −6 dB.
- **Duller:** air and walls take away high frequencies first.
- **More room:** near voices are dry, far ones have more echo.

If a wall stands between, make the sound duller and softer. This is **occlusion**. A voice through a door is a story by itself.

**Example.** A bell is −10 dB at 5 metres. At 10 metres: −16. At 40: −28. In a game you often cut it off at a chosen distance, so that it does not play for nothing.

---

## III. Mixing

### Who may speak now?

Fifty sounds want to play at the same moment. A **mix** decides who is heard. Build groups, called **buses**: speech, music, effects, surroundings, interface. Each has its own control.

```mermaid
flowchart TD
  V["Speech"] -.->|"lowers"| U["Music"]
  V --> M["Master"]
  U --> M
  E["Effects,<br/>surroundings,<br/>interface"] --> M
  M --> L["Limiter, then<br/>speakers"]
```

- **Ducking:** when someone speaks, music goes down by 4 to 8 dB and comes back slowly.
- **Priority:** at most, say, 32 sounds at once. The least important and farthest fall out.
- **Room for each:** two sounds in the same range of frequencies hide each other. This is **masking**. Take some middle out of the music, and speech becomes clear without being louder.

Ask for each moment: *what is the one thing that the player must hear?*

### How loud?

Loudness for a whole game is measured in **LUFS**, which follows how ears judge loudness. A common target for games at home is −24 LUFS, give or take 2, and about −18 for mobile devices, where the surroundings are noisy. The highest peaks stay under −1 dB. Measure at least 30 minutes of normal play, not only the loudest fight (Couthier and Schembri 2024).

**Why it matters:** if your game is much louder than the last one, the first thing that the player does is to turn you down.

Test on three things: good headphones, a phone speaker and a television in a room with people. A phone plays almost nothing under 200 Hz. If the danger is only a deep rumble, it does not exist there. Add a higher layer.

### Silence

If everything makes sound all the time, the player stops hearing. Silence is a tool with the best price.

- Stop the birds one second before the danger.
- Let the music end after a victory, and give the wind ten seconds.
- In a sad scene, remove instead of adding.

There is a difference between *silence* and *nothing*. Real rooms always have a **room tone**: a hum, air, a clock. Complete digital nothing feels like a fault.

**Exercise.** Take the loudest minute of your game. Remove half of the sounds. Usually it feels *bigger*, because each remaining one has room.

---

## IV. Music that Follows

### Loops, layers, branches

A film knows when the kiss comes. A game does not. **Adaptive music** changes with the play. Two main methods:

| Method | How | Good at | Danger |
|---|---|---|---|
| **Vertical layers** | the same piece in several tracks that fade in and out | rising tension, smooth | everything has the same harmony and speed |
| **Horizontal sequence** | short pieces that follow each other in changing order | real change of scene | transitions must wait for the right beat |

**Worked example of a wait.** At 120 beats per minute, a beat lasts 0.5 seconds and a bar of four beats 2 seconds. If the change waits for the next bar, it comes at most 2 seconds late, on average 1. For a sudden shock, that is too slow: use a **stinger**, a short hit that fits over everything, and change the music underneath.

```mermaid
flowchart TD
  A["Explore:<br/>pad only"] -->|"enemy near"| B["Tension:<br/>+ drums"]
  B -->|"fight starts"| C["Fight: + brass"]
  C -->|"enemy defeated"| D["End phrase,<br/>then silence"]
  D --> A
```

### Themes that remember

A **leitmotif** is a short tune that belongs to a person, a place or an idea. When it comes back in another form, players remember without a word. The happy song of the village returns, slow and with one voice, when the village is empty.

Four to eight notes are enough. It must be recognisable by rhythm alone: tap it on the table.

**A plan for a small game:**

- 1 main theme.
- 3 versions of it: calm, tense, sad.
- 2 or 3 places with their own colour of sound.
- 5 stingers: found, solved, failed, danger, end.
- Long stretches without music.

That is perhaps 12 minutes. A piece that loops every 60 seconds for an hour is heard sixty times. Make loops for long scenes longer than 2 minutes, or let them pause.

### Old machines, old sound

The sound of 1986 came from limits, like its pictures. An ordinary PC had one small speaker with one tone at a time. Composers played chords as very fast **arpeggios**. In 1987 and later, sound cards with **FM synthesis** gave several voices, and expensive modules gave almost real instruments.

| Look | Sound |
|---|---|
| **1986** | one voice, simple waves, fast arpeggios, no echo |
| **1991** | FM or early sampled instruments, short loops, a real tune |
| **Modern 3D** | recorded rooms, layers, spatial sound |

The strongest link between three versions of one story is the *same melody* in all three. A player who hears it as a beep and later with an orchestra feels the whole journey.

---

## V. Making and Checking

### The sound list

Make a table from the first playable version, with bad placeholder sounds. A game that has been silent for a year is hard to bring to life in a week.

| Event | Job | Importance | Variations | Heard by the hero |
|---|---|---|---|---|
| step on wood | confirm | low | 6 | yes |
| lever moves | inform | high | 2 | yes |
| new note in the diary | inform | middle | 1 | no |
| cellar | place | low | loop, 90 s | yes |

**Brief for an agent:** "Connect sounds to *events*, never directly to animations or buttons. Read names, levels and variations from a table. Make a window that shows the last 20 sounds, their bus and their level."

With events in between, you can replace every sound without touching the game.

### Voices

Recorded speech is expensive, and it freezes the text: each later change needs the actor again. So test with written lines and rough recordings first.

Good recording is mostly *a quiet, soft room*: blankets beat an expensive microphone in a kitchen. Keep the same distance, and record 30 seconds of the empty room.

**Generated voices** are good for tests, and to hear if a line is too long. For the finished game, check three things: did the person whose voice it is agree, does your shop ask you to declare it, and does it act or only read? Voice actors in games have gone on strike over exactly these questions (2024 to 2025).

A middle way that many small games use: short sounds of voice with written text. A sigh, a "hm", a laugh. It gives character in any language.

### For those who do not hear it

Everything important must exist twice: as sound *and* as something else.

- **Subtitles** with the name of the speaker, large, on a dark background, on by default or offered at the start.
- **Captions** for sounds that matter: *[floor creaks above]*.
- **A sign for direction:** an arrow at the edge that points to the noise.
- **Vibration** for near danger.
- **Separate controls** for speech, music and effects.
- **Mono switch** for people who hear with one ear.

**Test:** give your game to someone with the sound off. What could they not solve? That list is your work for tomorrow. It also helps everyone who plays on a train.

---

## VI. How We Know

- **Physics and hearing research** give the solid part: decibels, distance, direction, masking.
- **Experiments in games** are few and small. They support "liked music raises enjoyment" better than "music improves performance".
- **Standards for loudness** were agreed for broadcasting and taken over by platforms. Check the current value of each platform.
- **Craft** from film and games gives the rest, for example in Sinclair and Cardona (2026).

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Sound comes at the end." | Placeholder sounds from the first week change how the game is designed. |
| "Louder is stronger." | Contrast is stronger. After silence, a small click is large. |
| "Music should always play." | Without breaks, players stop hearing it. |
| "One good recording per effect is enough." | The ear notices exact copies after a few repeats. |
| "It sounds good on my headphones." | Test a phone, a television and a noisy room. |
| "Subtitles are enough for deaf players." | Important noises also need a caption or a sign. |

---

## VIII. Open Questions

- **Can models compose music while you play?** They can produce it quickly enough. Whether it holds a theme over hours, and who owns it, is unclear.
- **How much does spatial sound help?** Personal ear filters differ, and one setting does not fit everybody.
- **What does music do over many hours?** Most studies last minutes.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz game-development.game-audio` to record how you did and schedule reviews.

1. [recall] What are the four jobs of sound?
   <details><summary>Answer</summary>

   Inform, place, feel, confirm.
   </details>

2. [apply] A bird is −12 dB at 4 metres in free air. What is its level at 16 metres?
   <details><summary>Answer</summary>

   Two doublings: −24 dB.
   </details>

3. [explain] Why does turning up the speech often not solve unclear speech?
   <details><summary>Answer</summary>

   The music hides it in the same frequencies. Lower those frequencies in the music, or duck it.
   </details>

4. [apply] At 90 beats per minute with 4 beats in a bar, how long can a change that waits for the next bar be delayed?
   <details><summary>Answer</summary>

   A beat lasts 0.667 seconds, so up to 2.67 seconds.
   </details>

5. [misconception] "Our loudest scene needs even more sounds." What can you try?
   <details><summary>Answer</summary>

   Remove some. Each remaining sound gets room, and contrast makes it stronger.
   </details>

6. [explain] Why should sounds be connected to events?
   <details><summary>Answer</summary>

   They can be changed or replaced in a table, without touching the code of the game.
   </details>

7. [apply] A hidden enemy can be noticed only by a noise on the left. How do you include deaf players?
   <details><summary>Answer</summary>

   Add a caption and an arrow at the left edge, or a vibration.
   </details>

8. [recall] What does a stinger do?
   <details><summary>Answer</summary>

   It covers a sudden change with a short musical hit.
   </details>

---

## Key References

- **Sinclair, J.-L., and Cardona (2026).** *Principles of Game Audio and Sound Design*, 2nd ed. CRC Press, November 2026.
- **Schubhan, M., Karra, S., Altmeyer, M., and Krüger, A. (2024).** "Like It or Not: Exploring the Impact of (Dis)liked Background Music on Player Behavior and Experience." *Proceedings of the ACM on Human-Computer Interaction* 8, CHI PLAY, Article 321. https://doi.org/10.1145/3677086
- **Haehn, L., Schlittmeier, S. J., and Böffel, C. (2024).** "Exploring the Impact of Ambient and Character Sounds on Player Experience in Video Games." *Applied Sciences* 14(2), 583. https://www.mdpi.com/2076-3417/14/2/583
- **Couthier, L., and Schembri, D. (about 2024).** "Mastering a Game with Wwise, Part 1." Audiokinetic. It quotes PlayStation values as of February 2024. https://audiokinetic.com/en/mastering-a-game-with-wwise-part1
- **Collins, K. (2008).** *Game Sound: An Introduction to the History, Theory, and Practice of Video Game Music and Sound Design.* MIT Press. https://mitpress.mit.edu/9780262537773/game-sound/
- **Phillips, W. (2014).** *A Composer's Guide to Game Music.* MIT Press.

---

## Glossary

| Term | Definition |
|------|------------|
| **Diegetic** | Existing in the world of the game. |
| **Non-diegetic** | Only for the player, such as the orchestra. |
| **Frequency** | How many times per second a sound swings. |
| **Decibels** | A scale of ratios for the level of sound. |
| **Layering** | Building one effect from several recordings. |
| **Foley** | Recording everyday things to replace real sounds. |
| **Attenuation** | Loss of level with distance. |
| **HRTF** | A filter that imitates how ears hear direction. |
| **Occlusion** | A sound made softer and duller by something in between. |
| **Buses** | Groups of sounds with one control each. |
| **Ducking** | Lowering one group while another speaks. |
| **Masking** | One sound hiding another in the same range. |
| **LUFS** | A measure of loudness that follows the ear. |
| **Room tone** | The quiet sound of an empty room. |
| **Adaptive music** | Music that changes with the play. |
| **Vertical layers** | Tracks of one piece that fade in and out. |
| **Horizontal sequence** | Short pieces in changing order. |
| **Stinger** | A short musical hit for a sudden change. |
| **Leitmotif** | A short tune that belongs to a person, place or idea. |
| **FM synthesis** | A way to make tones by letting one wave change another. |
| **Captions** | Text for speech and for sounds that matter. |
