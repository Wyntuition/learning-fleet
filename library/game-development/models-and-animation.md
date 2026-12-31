---
type: concept-primer
title: 3D Models, Sprites and Animation
status: review
node: game-development.models-and-animation
written: 2026-12-31
reviews:
  - date: 2026-12-31
    by: agent:fact-checker
    scope: facts
    notes: Checked figures against sources read online and recomputed all sums; same
      pass as writing. 0 fixed, 4 left for a person; see
      reports/fact-check/models-and-animation.md.
---

# 3D Models, Sprites and Animation

A character in a game has to be more than a good picture. It must bend at the elbow, turn in any light, run sixty times a second, and look alive while it stands still. Tools can now produce a model from one sentence, and it often falls apart when it moves. This primer explains how models, sprites and animations are built, so that you can order them exactly and see at once if what you received is usable.

Sister primers: [Game Tools and AI Agents](tools-and-agents.md), [Real-Time Graphics](real-time-graphics.md), [Game Feel: Controls, Camera and Feedback](game-feel.md)

---

## I. What a Model Is Made Of

### Points, edges, faces

A 3D model is a skin with nothing inside. **Vertices** (points) are joined by **edges**, and edges enclose **faces**. The graphics chip draws triangles. People and tools prefer to work with four-sided faces, **quads**, because they form neat rows and bend well.

The **poly count** is the number of triangles. As a rough guide: a cup 200, a chair 1,000, a hero on a phone 5,000 to 15,000, and on a strong machine 100,000 or more. These numbers are design judgment. What counts is how large the thing is on the screen.

**Rule:** spend triangles on the outline. A round shoulder needs them. A flat wall needs two.

```mermaid
flowchart TD
  M["Model"] --> G["Mesh: points,<br/>edges, faces"]
  G --> U["UV map: how<br/>to unfold it"]
  U --> T["Materials and<br/>textures"]
  G --> R["Rig: bones<br/>and weights"]
  R --> A["Animations"]
```

### Topology

**Topology** is how the faces are arranged. Two models can look the same as statues, and one breaks as soon as it moves.

Good topology:

- Rows of faces run *around* the eyes, the mouth, the shoulders, elbows and knees, like rings in a sock.
- At least three rings sit at each joint that bends.
- Faces are of similar size, with more where the detail is.
- No holes, no faces inside, no doubled points.

**Test:** bend the elbow by 90 degrees. If it folds like a garden hose, rings are missing.

Generated and scanned models often come as a dense and random net. Building a clean net over it is called **retopology**. For a rock you do not need it. For a hero you do.

### Unfolding the skin

To paint a flat picture onto a body, the surface must be cut and unfolded, like the paper of a chocolate rabbit. The flat plan is the **UV map** (U and V are the two directions on the picture). The cuts are **seams**.

What to check:

- **Seams** lie where nobody looks: inside the leg, under the arm, behind the ear.
- **No stretching:** a chessboard picture on the model shows squares of equal size.
- **Texel density,** the number of texture pixels per metre, is similar on all things at the same distance.

**Worked example.** A wall is 4 metres wide and uses 2,048 pixels: 512 per metre. A door of 1 metre with a 2,048 picture has 2,048 per metre. The door looks four times as sharp as the wall beside it. Give the door 512.

A model without a UV map cannot carry a painted texture. A 2026 survey names missing UVs, missing skeletons and poor topology as usual gaps in generated models (Wu et al. 2026).

### From much detail to little

Rich surfaces are often made twice. First a **high-poly** model with millions of faces, sculpted like clay. Then a **low-poly** model for the game. The small forms of the first are stored in pictures for the second. This is **baking**, and the most common picture is a normal map.

For things at different distances, make **levels of detail**: 10,000 triangles near, 2,500 at 15 metres, 500 at 40. Each step should happen where nobody sees the change.

For touch tests, add a third and very simple shape.

So one chair can be four things: the clay, the game model, the far model and the box for collisions. If you order "a chair", say which of them you need.

---

## II. Making It Move

### Bones and weights

A **rig** is a skeleton inside the model, with handles to move it. When a bone turns, the skin follows. **Skinning** decides how much: each point has **weights** for one to four bones, and they add up to 1.

**Worked example.** A point at the elbow has 0.5 for the upper arm and 0.5 for the lower arm. The upper arm would leave it at (10, 0). The lower arm would move it to (8, 2). It lands in the middle: (9, 1).

This simple average has a known weakness: at a strong twist, the joint gets thin like a sweet wrapper. The repair is an additional bone in the lower arm that takes half of the twist.

**What to test in a new rig:** arms up, deep squat, head turned, fist closed. Do these four before you make a single animation.

### Forward and backward

There are two ways to pose a chain of bones:

| Method | How | Good for |
|---|---|---|
| **Forward kinematics** (FK) | turn the shoulder, then the elbow, then the wrist | free swings: waving, throwing |
| **Inverse kinematics** (IK) | put the *hand* where you want it, and the elbow is calculated | contact: feet on stairs, a hand on a door handle |

In the running game, IK repairs what an animation cannot know. The walk was made on flat ground. On a slope, IK puts each foot on the real ground, and lowers the hip a little.

Used too strongly it makes people look like puppets. Blend it in, for example 80%.

### Keys and curves

An animator does not draw every frame. They set **keyframes**, the important poses, and the machine fills the space between. How it fills is a **curve**.

A straight line between two poses looks like a machine. Living things start slowly, speed up and slow down: **ease in and ease out**.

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
  title "Even (orange) and eased (blue)"
  x-axis "Time" [0, 1, 2, 3, 4, 5, 6]
  y-axis "Position" 0 --> 100
  line [0, 17, 33, 50, 67, 83, 100]
  line [0, 7, 26, 50, 74, 93, 100]
```

The poses are the same, the feeling is not. If a movement looks wrong, check the *timing* before you change the poses. Most faults are there.

### Principles that make it alive

Animators at Disney collected twelve principles, published by Frank Thomas and Ollie Johnston in 1981. The most useful ones for games:

| Principle | Meaning | In a game |
|---|---|---|
| **Anticipation** | a small move before the big one | long for enemies, very short for the player |
| **Squash and stretch** | soft things change shape | landing, jumping, slime |
| **Follow-through** | hair and coat arrive later | gives weight for little work |
| **Arcs** | limbs move in curves | straight paths look like robots |
| **Exaggeration** | a little more than real | small figures need clear poses |

One principle works against play: a film has time, but a player waits. So cut the start of the hero's actions, and put the beauty into the end, where the player may already interrupt it.

---

## III. Animation in a Running Game

### Clips, states and blends

A game does not play a film. It has **clips**: short pieces such as *stand*, *walk*, *run*, *open door*. A **state machine** says which may follow which. A **blend** fades from one to the next in 0.1 to 0.3 seconds, so that nothing jumps.

A **loop** clip must end where it begins. A walk of 1 second has two steps: left foot at 0, right foot at 0.5.

**Minimum for an adventure hero:** stand, walk in several directions, turn, pick up high, pick up low, talk, give, and one or two small idle movements. That is about ten clips, and more than many people expect.

**Idle** clips are important: the hero stands still most of the time. A breath, a look around. If the foot taps every four seconds, the player will see it a thousand times. Make several, and let them wait.

### Feet that slide

If the picture walks at one speed and the body moves at another, the feet slide on the floor. This is **foot sliding**, the most visible sign of cheap animation.

**Worked example.** One walk cycle takes 1 second and covers 1.4 metres. The game moves the hero at 2.1 m/s. Either play the clip 1.5 times faster, or make a clip with longer steps.

There are two ways to connect them:

| Way | Who moves the body | Strength | Weakness |
|---|---|---|---|
| **In place** | the *code*; the clip walks on the spot | exact control | feet need care |
| **Root motion** | the *clip* | perfect feet | control is less direct |

Use the first for walking and jumping, and the second for special actions such as climbing a wall.

### Recorded people, and faces

**Motion capture** records a real body. It gives weight and small errors that nobody would invent. It also needs cleaning: feet slip, hands go through hips. And it looks strange on a figure with short legs and a huge head.

New tools take movement from an ordinary video. They are good for walks and gestures. Look critically at the hands, the feet and at anything that touches something.

**Faces** usually do not work with bones alone. **Blend shapes** store whole forms: smile, raised eyebrow, "oh". The game mixes them. For speech, about ten to fifteen mouth forms are enough.

The more realistic the face, the more it disturbs when something is wrong. This idea is called the **uncanny valley**. A simple face with good timing often beats a real one with dead eyes.

---

## IV. Two Dimensions

### Sprites and pixels

A **sprite** is a flat picture that moves in the game. Animations are rows of pictures on a **sprite sheet**.

Good pixel art is not a small painting. At this size every pixel is a decision:

- **Clean lines:** steps of equal length (3, 3, 3 or 1, 2, 3), and not 3, 1, 4.
- **Few colours,** with clear steps in value.
- **One pixel size** in the whole game. Never scale one figure by 1.5.
- **Whole-number scaling** on the screen: 2, 3, 4 times.
- **Few frames.** A walk with 4 or 6 good poses has charm. Twenty can look like soup.

**Worked example.** A hero of 48 × 32 pixels with 4 directions, 6 walk frames, 2 idle frames and 4 talk frames: 4 × 12 = 48 pictures. If left is the mirror of right, 36. Watch the sword: in the mirror it changes hands.

### Between 2D and 3D

There are useful paths between both worlds:

- **Cut-out animation:** a drawn figure in parts, with bones. Little drawing, smooth movement, a look like a paper puppet.
- **3D to sprites:** make a 3D figure, light it, save it as small pictures from 8 directions. Always the same person. Needs hand work at small sizes.
- **Painted background, 3D hero:** the figure moves freely in front of a painting. The light must match, and a hidden simple model of the scene lets the hero walk behind the table.

**For one adventure in three looks:** build the hero once in 3D. Use it directly in the modern version, as a base for the painted version, and as a pose model for drawing the 16-colour version by hand.

---

## V. Ordering and Checking

### A pipeline that you can repeat

An **asset** is any finished piece: model, picture, sound. A **pipeline** is the fixed way that each one goes:

```mermaid
flowchart TD
  A["Request with<br/>size and use"] --> B["Rough model:<br/>right scale"]
  B --> C["Try it in<br/>the game"]
  C --> D["Clean mesh,<br/>UV, texture"]
  D --> E["Rig, animate"]
  E --> F["Export and<br/>check list"]
  F -->|fault| D
  F -->|good| G["In the game"]
```

The third step is the one that people skip. A grey rough model in the game for one hour saves days.

Agree on these *once* and write them down: unit (1 = 1 metre), which direction is front, where the zero point lies (between the feet), names (`chair_oak_01`), and the format. For exchange between tools, **glTF** is an open standard that carries mesh, materials, bones and clips.

### The check list

Ask for these with every model, no matter if a person or a program made it:

| Check | Limit (example) |
|---|---|
| Size | chair 0.9 m high |
| Triangles | under 1,500 |
| Zero point | on the floor, in the middle |
| UV map | present, no overlap, 512 px/m |
| Materials | one, no light painted in |
| Normals | all face outward |
| Rig | names agree; four test poses pass |
| Clips | loop closes; feet do not slide |
| Rights | source and licence written down |

An agent can measure the first seven by itself. Ask for a *report with numbers* and for pictures from four sides, with and without the wire lines. The last look must be in the game, in motion, from the real camera distance.

---

## VI. How We Know

- **Geometry** explains bending, unfolding and texture density. You can test it on any model in a minute.
- **Animation principles** come from decades of film work. They describe what audiences accept as alive. Few have been measured one by one.
- **Production practice** is collected in books by technical artists (Lake 2026). It changes with the tools.
- **Research on generated models** notes that common scores ignore topology, so a high score does not mean "ready for a game".

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "If it looks good in the picture, the model is good." | Turn it, light it, bend it. Many break at the elbow. |
| "Fewer triangles are always better." | Not on the outline or at joints. Textures and materials often cost more. |
| "Motion capture is finished animation." | It needs cleaning, cutting and joining. |
| "More frames make better pixel animation." | Clear poses and timing matter more. |
| "Generated models save all the work." | They save the first draft. Topology, UVs and rig remain. |
| "Smooth means alive." | Living things start and stop unevenly. |

---

## VIII. Open Questions

- **When will generated models have good topology and rigs?** Progress is fast. Clean hands and faces are still hard.
- **Can networks replace state machines for movement?** Some systems choose poses by themselves and look very natural. They are harder to control.
- **Who owns a movement?** If a tool learns from a dancer's video, the rights are unclear in many countries.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz game-development.models-and-animation` to record how you did and schedule reviews.

1. [recall] What is a UV map?
   <details><summary>Answer</summary>

   The flat, unfolded plan of a model's surface for placing textures.
   </details>

2. [apply] A point has weights 0.75 and 0.25. Bone 1 puts it at 4, bone 2 at 8. Where is it?
   <details><summary>Answer</summary>

   0.75 × 4 + 0.25 × 8 = 5.
   </details>

3. [explain] Why do joints need several rings of faces?
   <details><summary>Answer</summary>

   The skin needs enough rows to form a round bend. Without them it folds and gets thin.
   </details>

4. [apply] A figure needs 3 directions with 8 frames of walk and 2 of idle. How many pictures?
   <details><summary>Answer</summary>

   3 × 10 = 30.
   </details>

5. [misconception] "The tool gave us a perfect hero, so we can animate now." What do you check first?
   <details><summary>Answer</summary>

   Topology, UV map, scale and rig, with the four test poses.
   </details>

6. [explain] When is root motion better than moving the body by code?
   <details><summary>Answer</summary>

   For special actions with exact contact, such as climbing. For walking, direct control is usually more important.
   </details>

7. [apply] A walk clip covers 1 metre in 0.8 seconds. The hero moves at 2.5 m/s. How fast must the clip play?
   <details><summary>Answer</summary>

   The clip gives 1.25 m/s, so twice as fast. A new clip with longer steps may look better.
   </details>

8. [recall] What does glTF carry between tools?
   <details><summary>Answer</summary>

   Mesh, materials, bones and animation clips.
   </details>

---

## Key References

- **Lake, M. (2026).** *Technical Animation in Video Games*, 2nd ed. CRC Press, October 2026. https://www.routledge.com/Technical-Animation-in-Video-Games/Lake/p/book/9781041116578
- **Annand (2025).** *Animation Craft.* CRC Press, May 2025.
- **Wu, J., Lou, Z., Liu, J., et al. (2026).** "From Visual Synthesis to Interactive Worlds: Toward Production-Ready 3D Asset Generation." https://arxiv.org/abs/2604.23629
- **Thomas, F., and Johnston, O. (1981).** *The Illusion of Life: Disney Animation.* Abbeville Press.
- **Khronos Group (2021).** *glTF 2.0 Specification.* https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html
- **Cooper, J. (2021).** *Game Anim: Video Game Animation Explained*, 2nd ed. CRC Press. https://www.gameanim.com/book/

---

## Glossary

| Term | Definition |
|------|------------|
| **Quads** | Faces with four sides. |
| **Poly count** | The number of triangles in a model. |
| **Topology** | How the faces of a model are arranged. |
| **Retopology** | Building a clean net over a dense or random one. |
| **UV map** | The unfolded plan of a surface. |
| **Seams** | The cuts in a UV map. |
| **Texel density** | Texture pixels per metre of surface. |
| **Baking** | Storing the detail of one model in pictures for a simpler one. |
| **Rig** | A skeleton inside the model, with handles. |
| **Skinning** | Deciding how the skin follows the bones. |
| **Weights** | Numbers that share a point between bones. |
| **Forward kinematics** | Posing by turning each joint in order. |
| **Inverse kinematics** | Placing the end and calculating the joints. |
| **Keyframes** | The important poses that are set by hand. |
| **Clips** | Short pieces of animation. |
| **Blend** | A quick fade between clips. |
| **Root motion** | Movement of the body that comes from the clip. |
| **Motion capture** | Recording the movement of a real body. |
| **Blend shapes** | Stored whole forms of a face. |
| **Sprite** | A flat picture that moves in a game. |
| **Sprite sheet** | One picture that holds all frames of a figure. |
| **glTF** | An open standard format for 3D assets. |
