---
type: concept-primer
title: Level Design and Pacing
status: review
node: game-development.level-design
written: 2026-12-31
reviews:
  - date: 2026-12-31
    by: agent:fact-checker
    scope: facts
    notes: Checked figures against sources read online and recomputed all sums; same
      pass as writing. 0 fixed, 3 left for a person; see
      reports/fact-check/level-design.md.
---

# Level Design and Pacing

A level is a place that teaches. It shows the player what is possible, asks a question, waits for the answer, and then asks a harder one. A good level does this without a word of text. This primer explains how to use space, light and rhythm to guide people, how to plan a level before anyone makes art, and how to see from a test what is wrong with it.

Sister primers: [Puzzles and Adventure Games](puzzles-and-adventure-games.md), [Art Direction and Visual Style](art-direction.md), [Mechanics, Systems and Balance](mechanics-and-balance.md), [Game AI and Generated Worlds](game-ai-and-generation.md)

---

## I. What a Level Does

### Four jobs at once

A **level** is a space with a purpose. It has four jobs:

- **Teach** what the player can do and what is dangerous.
- **Test** whether they learned it.
- **Guide** them to the next interesting thing.
- **Tell** something about the world.

A corridor with one enemy does one job. The same corridor with a broken window, wind that moves the curtains, and an enemy who looks *out* of the window does all four: the player learns that enemies can be surprised, tries it, goes toward the light, and wonders what is outside.

When a space feels empty, do not add objects. Ask which of the four jobs is missing.

### Start with measurements

Before you draw a level, measure the character. How far can they jump? How high? How far can they see an enemy? How long does it take to cross ten metres? These numbers are the **metrics** of the game, and every gap and wall depends on them.

**Worked example.** The hero jumps 4 metres at most.

| Gap | Feels like |
|---|---|
| 2 m | a step, no thought |
| 3 m | a jump |
| 3.7 m | a hard jump |
| 4.3 m | a clear "no" |
| 4.05 m | **a bug**: it looks possible and is not |

Never build in the unclear zone just above the limit. And fix the movement *before* you build many levels. If the jump changes from 4 to 4.5 metres in month six, every gap in the game is wrong.

### Shapes of levels

| Shape | What the player does | Good for |
|---|---|---|
| **Line** | goes forward | rhythm, story, first levels |
| **Hub** | returns to one middle place | feeling of home, free order |
| **Loop** | comes back by another way | short cuts, surprise |
| **Open field** | chooses a direction | discovery |
| **Gated world** | opens old doors with new abilities | growth, memory |

Most games mix them. A line with small side rooms feels bigger than it is. A **loop** is the cheapest good trick: after a long way the player opens a door and says "Oh! I am *here* again." It saves walking and shows that the place is real.

```mermaid
flowchart TD
  H["Village square"] --> A["Forest path"]
  A --> B["Old mill"]
  B --> C["Cellar"]
  C -->|"door opens<br/>from inside"| H
```

---

## II. Teaching Through Space

### Four steps for one idea

Koichi Hayashida, a director of Super Mario games at Nintendo, has described a pattern in four steps for a level. It follows the story form *kishōtenketsu*, known from Chinese and Japanese writing:

1. **Introduce** the idea where failure costs nothing.
2. **Develop** it: the same thing with a risk.
3. **Twist** it: use it in an unexpected way.
4. **Conclude**: one last use, to show mastery.

**Worked example: a platform that falls when you stand on it.**

1. It hangs one metre above solid ground. It falls, nothing happens. The player understands.
2. Three of them cross a hole.
3. The player must *let* one fall to break the floor below.
4. A row of them, while something chases the player.

After that, the idea leaves. Use it again three levels later, together with another one.

```mermaid
flowchart TD
  A["Introduce:<br/>no danger"] --> B["Develop:<br/>with risk"]
  B --> C["Twist:<br/>new use"]
  C --> D["Conclude:<br/>show mastery"]
```

### Show before you ask

People learn safely when they *see* a thing before it can hurt them. This is a **preview**. An iron ball rolls past behind a fence. An enemy melts a stone wall far away. When the player meets it, they already know.

Other ways to teach without text:

- **Only one thing to do.** In a pit with a rope, everybody tries the rope.
- **A failure that explains itself.** The arrow hits the wall and sticks there: now you see where it came from.
- **A small copy first.** The lever opens a tiny gate next to it. Later the same lever opens a gate that you cannot see.

If a test shows that players still do not understand, add words. A clear sign is better than a beautiful silence.

---

## III. Guiding the Eye

### What attracts attention

People go to what is different. **Contrast** is the strongest tool: a light in the dark, a red cloth in a grey street, movement in a still room, a straight line among trees.

Other tools are older than games, and come from painting, gardens and buildings (Totten 2026):

- **Leading lines:** a fence, a pipe or a row of lamps points the way.
- **Frames:** a door or two trees around the thing that matters.
- **Openings:** people walk toward space and light.
- **A tall landmark:** a tower that is visible from everywhere tells you where you are.

In an experiment, 36 players searched for objects in 18 maps. With the strongest light, targets were seen 86 to 99% of the time. The authors suggest about 10% brightness contrast as the least that is needed for an effect (Krukowski et al. 2025).

### Signs in the world, or paint on the ladder

Modern scenes have thousands of details. Which ladder can you climb, and which is only a picture? Many games mark the real ones with yellow paint. Some players laugh at it: who painted the cliff? Others would be lost without it.

The problem below the paint is **readability**: things that can be used look the same as things that cannot. Solutions, from quiet to loud:

1. *Rules of the world:* every ladder in this game can be climbed. No exceptions.
2. *Natural marks:* scratches, worn wood, bird droppings on the ledges that hold.
3. *Light and composition.*
4. *Marks that belong to the world:* the climbers' guild ties red ribbons.
5. *An outline* that the player can switch on or off.

Number 1 is best and costs the most discipline. Number 5 is a good safety net, also for people with weak sight.

### Finding the way

Players get lost when all places look alike. The city planner Kevin Lynch asked people to draw their cities in 1960. They remembered five things, and these work in games too:

- **Paths:** the river road.
- **Edges:** the wall, the shore.
- **Districts:** the market with its colours.
- **Nodes:** the crossing where roads meet.
- **Landmarks:** the leaning tower.

**Test:** after an hour of play, ask a tester to draw the map from memory. What is missing was not memorable. If two rooms change places in the drawing, they look too much alike.

A mini-map in the corner solves the problem too well. Players then follow the arrow and never look at the world. Try the level without it first.

---

## IV. Rhythm

### Tension and rest

**Pacing** is the change of intensity over time. If everything is exciting, nothing is. After a fight, give a quiet room. After a long silence, let something fall.

```mermaid
---
config:
  xyChart:
    width: 340
    height: 240
  themeVariables:
    xyChart:
      plotColorPalette: "#c2410c"
---
xychart-beta
  title "Intensity through one level"
  x-axis "Part" [1, 2, 3, 4, 5, 6, 7, 8]
  y-axis "Intensity" 0 --> 10
  line [2, 4, 3, 6, 4, 7, 2, 9]
```

Look at part 7: the deepest rest comes just before the highest peak. The player saves, finds supplies and begins to worry.

Rests are not empty. They are where players look at the view, talk, read, change their equipment and *understand* what just happened.

**Draw this line for your level,** one point for each room. Then ask a tester to draw what they felt. Compare the two.

### Vary the kind, not only the amount

Three fights with a pause between them are still three fights. Change the *activity* too: fight, climb, talk, solve, look.

A simple tool is the **beat chart**, a table with one row for each part of the level:

| Beat | Activity | New thing | Mood | Minutes |
|---|---|---|---|---|
| 1 | walk, look | the drowned church | wonder | 2 |
| 2 | puzzle | the bell moves water | curious | 6 |
| 3 | escape | water rises fast | fear | 3 |
| 4 | talk | the bell-ringer | sadness | 3 |
| 5 | puzzle and escape | both together | triumph | 7 |

Read each column downward. If the same word comes three times in a row, change something. If the column "New thing" is empty twice, the level is too long.

### Danger, supplies and fair fights

A fight takes its character from the space. The same three enemies are different in a corridor, on a roof or around a pool.

- **Cover:** places where the player is safe from some directions.
- **Height:** power and view for whoever is above.
- **Escape routes:** at least two. One way in and none out feels like a trap, so do it only on purpose.
- **Entrances:** let the player see the room before the fight begins, and let enemies come from places that make sense.

Put supplies where the player *needs* them, just before and after a hard part. A few hidden ones reward those who look around. If a room full of ammunition stands before a door, everybody knows what is behind it. You can use that: once, let there be nothing.

---

## V. From Idea to Finished Level

### Plan on paper, build in grey

Work from cheap to expensive:

1. **One sentence:** "The player learns that water carries sound."
2. **Beat chart.**
3. **Map from above,** on paper, with the path, the views and the loop.
4. **Grey box:** simple blocks in the engine, right sizes, no art.
5. **Playtest and change.** Repeat until it is good *in grey*.
6. **Art, light and sound.**
7. **Test again:** art changes what people see.

If a level is dull in grey, art will make it a beautiful dull level. Moving a wall in a grey box takes a second. Moving a finished cathedral takes a week, even with agents, since light, sound and paths must follow.

```mermaid
flowchart TD
  A["One sentence"] --> B["Beat chart<br/>and paper map"]
  B --> C["Grey box"]
  C --> D["Playtest"]
  D -->|not good yet| C
  D -->|good in grey| E["Art, light,<br/>sound"]
  E --> F["Test again"]
```

### Brief an agent for a level

Agents can place a hundred blocks in seconds. They tend to fill space evenly, which is the opposite of design. Give them intentions and measurements.

> **Goal:** teach that ice can be melted with the lamp.
> **Metrics:** jump 4 m, height 1.5 m, view 20 m.
> **Beats:** (1) thin ice over a puddle beside the path; (2) ice blocks a door; (3) melt the ice under an enemy; (4) melt a path while the lamp is running out.
> **Landmark:** frozen water wheel, visible from beats 1, 2 and 4.
> **Rules:** one new thing per beat. No enemy in beat 1. A loop from the end back to the entrance.
> **Checks:** every gap at most 3.5 m or at least 5 m. The exit can be reached. Give me a picture from the player's eyes at the start of each beat.

The pictures *from the player's eyes* are the important part. A map from above always looks good.

### Read the test

Watch where people go, and use these pairs of signs and causes:

| What you see | Likely cause |
|---|---|
| Everyone turns left first | brighter, wider or simply first in view |
| Players walk past the key object | no contrast, or behind them |
| They try to climb the decoration | it looks like something usable |
| They return again and again | the way on is not visible, or not believed |
| They run through your best room | nothing asks them to slow down |

If you have many players, a **heat map** shows where they die, stop or look. One hot point at the third jump tells you more than a page of comments.

### Reusing parts

Large games build levels from **modular kits**: walls, corners, floors and doors that fit on a grid. A kit of 30 good parts can make a hundred rooms.

Two dangers. Players notice repetition, first in the *odd* parts: nobody sees the same plain wall twenty times, but everyone sees the same broken statue twice. And grid sizes must match the metrics: a door of 1.1 metres for a hero who needs 1.2 is a disaster in a hundred rooms.

Change the use before you change the parts. The same hall by day, flooded, or upside down in a dream is three places.

---

## VI. How We Know

- **Designers' talks and interviews.** Hayashida has explained the four steps in interviews. They describe how one very experienced team works.
- **Architecture and city planning** have studied how people move and remember for much longer than games have. Totten (2026) brings this into level design.
- **Experiments with eyes and maps** are new. Krukowski et al. (2025) measured which light and shapes players notice. The task was to find objects quickly, which is not the same as playing for pleasure.
- **Heat maps and tests** show what happens in *your* level. That is the evidence you need most.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Level design is decoration." | It decides what the player learns, sees and does, before any art exists. |
| "Bigger is better." | Big and empty is walking. Dense places with loops feel larger. |
| "Good levels never need text." | Teach with space first. If tests fail, use clear words. |
| "Constant action keeps players awake." | Without rest, peaks stop feeling like peaks. |
| "Guiding players takes away their freedom." | People choose better when they can read a place. |
| "Art will save it." | A level that is dull in grey is dull in gold. |

---

## VIII. Open Questions

- **How much guidance is too much?** Paint, arrows and maps help some and annoy others. Settings are one answer, not a final one.
- **Can generated levels have intention?** Programs make endless solvable spaces. A clear idea with a twist is still rare in them.
- **Do the four steps work for all games?** They come from jumping games. In slow or open games, the order is much less under control.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz game-development.level-design` to record how you did and schedule reviews.

1. [recall] What are the four steps for teaching one idea in a level?
   <details><summary>Answer</summary>

   Introduce, develop, twist, conclude.
   </details>

2. [apply] The hero jumps 4 metres. A gap is 4.1 metres. What is the problem?
   <details><summary>Answer</summary>

   It looks possible and is not. Make it clearly smaller than 4 or clearly larger.
   </details>

3. [explain] Why place the deepest rest just before the highest peak?
   <details><summary>Answer</summary>

   The contrast makes the peak stronger, and the player has time to prepare and to worry.
   </details>

4. [apply] Players always miss a lever in a dark room. Name two changes without an arrow.
   <details><summary>Answer</summary>

   For example, put a light on it, or let a pipe lead from the closed door to it.
   </details>

5. [misconception] "The level is a bit dull, but the art will fix it." What do you answer?
   <details><summary>Answer</summary>

   Art makes it look better, not play better. Change the grey box until it is good, then make the art.
   </details>

6. [explain] Why is a loop better than walking back?
   <details><summary>Answer</summary>

   The player returns by a new way, saves time, and understands how the place fits together.
   </details>

7. [apply] A tester draws the map and forgets the whole second floor. What does this tell you?
   <details><summary>Answer</summary>

   Nothing there was memorable. Give it a landmark, a different look or a stronger event.
   </details>

8. [recall] What are metrics in level design?
   <details><summary>Answer</summary>

   The measured abilities of the character, such as jump distance and speed, which set the sizes of spaces.
   </details>

---

## Key References

- **Totten, C. W. (2026).** *An Architectural Approach to Level Design*, 3rd ed. CRC Press.
- **Krukowski, B., Zawisza, M., Wiśniewska, A., Wojciechowski, A., and Szrajber, R. (2025).** "The Effectiveness of Visual Attention Patterns in the Process of Spatial Exploration in a 3D Video Game Environment." International Conference on Computational Science 2025. https://www.iccs-meeting.org/archive/iccs2025/papers/159120061.pdf
- **Nintendo Life (2015).** "Nintendo's Four Step Stage Design Is Why You Love Super Mario Games So Much" (Hayashida's four steps), March 2015. https://www.nintendolife.com/news/2015/03/video_nintendos_four_step_stage_design_is_why_you_love_super_mario_games_so_much
- **Lynch, K. (1960).** *The Image of the City.* MIT Press. https://mitpress.mit.edu/9780262620017/the-image-of-the-city/
- **Fullerton, T. (2024).** *Game Design Workshop*, 5th ed. CRC Press. https://www.routledge.com/Game-Design-Workshop-A-Playcentric-Approach-to-Creating-Innovative-Games/Fullerton/p/book/9781032607009

---

## Glossary

| Term | Definition |
|------|------------|
| **Level** | A space in a game with a purpose. |
| **Metrics** | The measured abilities of the character that set the sizes of spaces. |
| **Hub** | A middle place to which the player returns. |
| **Loop** | A path that comes back to a known place by another way. |
| **Gated world** | A world where new abilities open old doors. |
| **Introduce** | The first teaching step, where failure costs nothing. |
| **Twist** | The teaching step that uses an idea in an unexpected way. |
| **Preview** | Seeing a thing from safety before it can hurt you. |
| **Contrast** | A difference that attracts the eye. |
| **Leading lines** | Lines in a scene that point the way. |
| **Readability** | How easily a player sees what can be used. |
| **Landmarks** | Things that can be seen or remembered and tell you where you are. |
| **Pacing** | The change of intensity over time. |
| **Beat chart** | A table with one row for each part of a level. |
| **Grey box** | A level of simple blocks, with the right sizes and no art. |
| **Heat map** | A map that shows where many players die, stop or look. |
| **Modular kits** | Sets of parts that fit together on a grid. |
