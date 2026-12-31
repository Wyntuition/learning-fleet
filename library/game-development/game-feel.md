---
type: concept-primer
title: "Game Feel: Controls, Camera and Feedback"
status: review
node: game-development.game-feel
written: 2026-12-31
reviews:
  - date: 2026-12-31
    by: agent:fact-checker
    scope: facts
    notes: Checked figures against sources read online and recomputed all sums; same
      pass as writing. 1 fixed, 3 left for a person; see
      reports/fact-check/game-feel.md.
---

# Game Feel: Controls, Camera and Feedback

Two games have the same jump on paper. One feels like flying and the other like dragging a fridge. Players cannot often say why, but they feel it in the first ten seconds. The difference is in small things: how fast the game answers, the curve of the movement, the kindness of the edges, and what the screen and speakers do when something hits. This primer names those things so that you can ask for them, test them and repair them.

Sister primers: [Inside a Running Game: Loop, Time and State](game-loop-and-state.md), [Motion, Collision and Physics](motion-and-physics.md), [Why People Play](player-motivation.md), [Interface, Onboarding and Accessibility](interface-and-accessibility.md), [Game Audio and Music](game-audio.md), [3D Models, Sprites and Animation](models-and-animation.md)

---

## I. What Game Feel Is

### Control in the hand

**Game feel** is the experience of controlling something in real time and sensing how it answers. Steve Swink's book on the subject names three building blocks: real-time control, a simulated space to move in, and polish (Swink 2008).

A survey of more than 200 sources sorts the work of designers into three areas (Pichlmair and Johansen 2021):

- **Physicality:** movement and weight that make sense to the body.
- **Amplification:** effects that make events feel bigger.
- **Support:** quiet help that turns what the player *did* into what they *meant*.

The usual beginner's error is to work only on the second. Effects on top of a slow, unclear control make a loud, slow, unclear control.

### The chain from finger to eye

Each action passes through a chain. If one link is weak, the whole action feels wrong.

```mermaid
flowchart TD
  A["Finger presses"] --> B["Game reads<br/>the input"]
  B --> C["Character<br/>starts to move"]
  C --> D["Screen and<br/>sound answer"]
  D --> E["Player judges<br/>and corrects"]
  E --> A
```

The time from press to visible answer is **input delay**. Below about a tenth of a second, an action seems to be your own. Above it, you start to feel that you are *asking* the character to act.

Delay has two sources. The machine adds some (reading, drawing, the screen). The *design* often adds more: a jump that begins with a crouch of ten frames is 167 milliseconds late at 60 frames per second, on a perfect machine.

### Answer now, animate after

**Anticipation** is the small wind-up before a movement. Film animation needs it. In a game it is a cost, because the player waits for it.

The usual solution divides the roles:

- **The player's actions** start at once. The wind-up is one or two frames or none, and the show comes *after* the action, in the recovery.
- **The enemy's actions** have a long, clear wind-up. It is a warning that the player can read and answer. This is called a **telegraph**.

A slow hero can be right. A heavy axe with a long swing makes each hit a decision. But choose it, and let the first frame already show that the game has heard: a sound, a shift of weight, a flash.

---

## II. Movement

### Speed is a curve

A character that goes from 0 to full speed in one frame feels like a cursor. One that needs two seconds feels like a ship. Most sit between.

Three numbers shape a run:

| Number | What it changes | Try first |
|---|---|---|
| Top speed | how big the world feels | cross the screen in 2 to 3 seconds |
| Time to top speed | weight at the start | 0.05 to 0.15 s |
| Time to stop | precision at the end | shorter than the start |

These start values are design judgment, not law. Change them while you play.

**Turning** is a fourth. When the player presses the other direction, use a stronger force than for a normal start. Otherwise the character slides the wrong way while the player's thumb is already right.

### Design the jump, then find the forces

Do not tune gravity by guessing. Decide what the player should experience: a jump height *h* and a time to the top *t*. Then calculate:

- gravity: *g* = 2*h* ÷ *t*²
- start speed: *v* = 2*h* ÷ *t*

**Worked example.** The hero should jump 3 metres high and reach the top in 0.4 seconds.

- *g* = 2 × 3 ÷ 0.16 = 37.5 m/s²
- *v* = 2 × 3 ÷ 0.4 = 15 m/s

That is almost four times the gravity of Earth (9.8). With real gravity, a jump of 3 metres would need 0.78 seconds to the top, and it would feel like the moon. Game worlds are often heavy because players like to be in control again soon.

Kyle Pittman showed this method at the Game Developers Conference in 2016.

### Shaping the arc

A single gravity gives an even arc. Many good jumps are not even:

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
  title "Height of a jump (metres)"
  x-axis "Time (1 = 0.1 s)" [0, 1, 2, 3, 4, 5, 6, 7]
  y-axis "Height" 0 --> 4
  line [0, 1.3, 2.3, 2.8, 3, 2.7, 1.7, 0]
```

- **Faster fall:** stronger gravity on the way down. In the curve above, the rise takes 0.4 s and the fall 0.3 s.
- **Variable height:** when the player lets go of the button early, cut the upward speed. A short press gives a small hop.
- **Slow top:** in *Celeste*, gravity is halved near the top of the jump if the button is held, which gives a little more time to aim the landing (Thorson 2020).
- **Air control:** how much the player can steer in the air. Real bodies cannot. Players expect it.

---

## III. Kindness

### Help that nobody sees

A player presses jump just after the edge. By the rules, they are in the air and the jump should fail. By their own feeling, they pressed in time. **Forgiveness** means that the game takes the player's side.

Maddy Thorson listed the forgiving rules of *Celeste*, a very hard game (Thorson 2020):

| Help | What it does |
|---|---|
| **Coyote time** | you can still jump for a moment after you leave an edge |
| **Jump buffering** | a press just before landing counts as soon as you land |
| **Corner correction** | if your head hits a corner, the game moves you sideways past it |
| **Wall distance** | you can jump from a wall without quite touching it |

This does not make the game easy. It makes the *right* thing hard: the plan and the timing, and not the last two pixels.

### Boxes that favour the player

What the game tests is not the picture. It is a simple invisible shape. The shape that *receives* damage is a **hurtbox**, and the shape that *gives* it is a **hitbox**.

Make them unequal on purpose:

- The hero's hurtbox is *smaller* than the picture. A near miss becomes a thrill.
- The hero's hitbox is *bigger* than the sword. A hit that looked close enough counts.
- Coins and doors have large areas.
- The enemy's hitbox fits its weapon closely, so that a hit always looks earned.

**Example numbers:** a character is drawn 16 pixels wide. A hurtbox of 10 pixels gives 3 pixels of mercy on each side.

### Aim, touch and other hands

Each input device needs its own help.

- **Gamepad aiming** is less exact than a mouse. Games slow the view near a target or pull it slightly. This is **aim assist**.
- **Touch screens** hide what is under the finger, and a flat glass gives nothing to feel. Use large areas, let a stick appear where the thumb lands, and choose games that need few exact presses.
- **Sticks** are never quite still. Ignore very small movements: the **dead zone**.
- **Everyone** should be able to change the buttons, and to replace holding a button with one press.

Test with the device that your players will use. A jump tuned on a keyboard can feel late on a television with a wireless pad, because the television adds its own delay.

---

## IV. The Camera

### What a camera must do

The camera is part of the controls. It answers three questions all the time: *Where am I? What can I do? What is coming?*

Common parts of a 2D camera:

- **Dead area:** the character can move a little in the middle and the view does not move. This stops the shaking.
- **Look-ahead:** the view moves toward the direction of travel, so that the player sees what is coming.
- **Smoothing:** the camera follows softly and not rigidly.
- **Limits:** it stops at the edge of the level.
- **Platform snap:** the height changes only when the hero lands, not with every jump.

**Worked example.** Speed is 10 m/s, and players need about 0.7 seconds to see and answer a danger. They need at least 7 metres of view in front. If the screen shows 12 metres and the hero stands in the middle, they see only 6. Move the hero back, show more, or slow down.

### 3D cameras

In 3D the camera is a body in the world. It can be blocked, and it can look the wrong way.

| View | Strength | Trouble |
|---|---|---|
| **First person** | presence, exact aim | no view of your own feet; can cause sickness |
| **Third person** | you see the character and around it | walls between camera and hero |
| **Fixed** | composed pictures, tension | directions change when the view cuts |
| **From above** | overview, tactics | distance from the character |

Good habits: when a wall blocks the view, move the camera closer at once and back out slowly. Never fight a player who is turning the camera. After a cut in a fixed view, keep the old direction of the stick until the player lets go.

Some people feel sick from moving views. Offer a wider field of view, no camera sway and no motion blur.

---

## V. Feedback

### Juice, and how much of it

**Juice** is a popular name for effects that go beyond what is needed: sparks, shaking, bouncing, sounds. A hit can use many layers:

1. The enemy flashes white for 2 frames.
2. Both figures freeze for a moment. This is **hit stop**.
3. The enemy moves back.
4. A short sound with weight.
5. The camera shakes a little.
6. Small pieces fly in the direction of the hit.

More is not always better. In an experiment with 1,699 players, stronger effects alone lowered motivation. Effects that depended on success helped (Kao et al. 2024). So the *link* to what the player did is what counts.

### Say it once, say it clearly

Feedback is information first. Rank events by importance and give each rank its own strength:

| Event | Strength |
|---|---|
| Hero is hurt | strongest: flash, sound, shake |
| Enemy defeated | strong |
| Enemy hit | medium |
| Coin | small and pleasant |
| Footstep | nearly nothing |

If a coin explodes like a bomb, nothing is left for the bomb. When everything shouts, players cannot hear the one thing that will kill them.

Use at least two channels for the important events, such as sight and sound, because some players cannot use one of them. Give settings to reduce shaking and flashing.

### How to work on feel

Work in this order. Each step makes the next one worth doing.

1. **Response:** does something happen on the first frame?
2. **Movement:** grey shapes, no effects. Play for ten minutes. Is it pleasant to run and jump with no goal?
3. **Forgiveness:** record the failures. Was each one the player's fault?
4. **Camera:** can you see what you need?
5. **Feedback:** add layers one by one. After each, switch it off again and ask if you miss it.

**A brief for an agent:** "Put these numbers in a panel that I can change while I play: jump height, time to top, fall factor, coyote time, buffer time. Start with 3 m, 0.4 s, 1.8, 0.1 s, 0.1 s. Show each press and each landing on a time line."

An agent can build the panel in minutes. It cannot feel the jump. The hand on the controller must be a person's.

```mermaid
flowchart TD
  A["Response"] --> B["Movement"]
  B --> C["Forgiveness"]
  C --> D["Camera"]
  D --> E["Feedback"]
```

---

## VI. How We Know

- **Designers' reports,** such as Thorson's list for *Celeste*, tell exactly what a successful game does. They do not show what would have happened without it.
- **Surveys of the literature** collect many such reports and give them common names (Pichlmair and Johansen 2021).
- **Experiments** test single parts. Kao et al. (2024) changed effects and measured motivation. In 2026, Tokey and colleagues measured how frame rate and sudden pauses change scores and comfort.
- **Physics.** The jump formulas follow from motion under constant force. You can check them by hand.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Game feel means particles and screen shake." | They are the last layer. Response and movement come first. |
| "Real physics feels best." | Players like stronger gravity, control in the air and a second chance at edges. |
| "Forgiveness makes a game too easy." | *Celeste* is hard and very forgiving. Help removes accidents, not challenge. |
| "The hitbox must match the picture." | Shapes that favour the player feel fairer than exact ones. |
| "A powerful computer removes delay." | A long wind-up in the design is late on every machine. |
| "The camera is a technical detail." | It decides what the player can know, so it is part of the controls. |

---

## VIII. Open Questions

- **Can feel be measured?** Delay and frame rate can. "Good weight" still needs people, and they disagree.
- **How much do effects help over a long time?** Most experiments are short. An effect that delights in minute one may annoy in hour ten.
- **Should hidden help be told?** Some players feel cheated when they learn of it, and others are glad.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz game-development.game-feel` to record how you did and schedule reviews.

1. [recall] Name three kinds of hidden forgiveness in a jump.
   <details><summary>Answer</summary>

   For example coyote time, jump buffering and corner correction.
   </details>

2. [apply] A jump should be 2 metres high and take 0.5 seconds to the top. Find gravity and start speed.
   <details><summary>Answer</summary>

   g = 2 × 2 ÷ 0.25 = 16 m/s². v = 2 × 2 ÷ 0.5 = 8 m/s.
   </details>

3. [explain] Why should a player's action start at once and an enemy's action start slowly?
   <details><summary>Answer</summary>

   The player wants an answer to the press. The enemy's slow start is a warning that the player can read.
   </details>

4. [misconception] "Our hits feel weak, so we need more particles." What do you check first?
   <details><summary>Answer</summary>

   Response, movement and the link to success. Then add layers one at a time, such as hit stop and sound.
   </details>

5. [apply] At 60 frames per second, a jump starts after an animation of 6 frames. How much delay does the design add?
   <details><summary>Answer</summary>

   6 ÷ 60 = 0.1 seconds, or 100 milliseconds.
   </details>

6. [explain] Why is the hero's hurtbox often smaller than the picture?
   <details><summary>Answer</summary>

   A shot that only touches the edge then misses. The player feels lucky and not cheated.
   </details>

7. [recall] What does look-ahead do in a camera?
   <details><summary>Answer</summary>

   It moves the view toward the direction of travel, so that the player sees what is coming.
   </details>

8. [apply] Testers miss the warning of a big attack. Coins and steps also flash and make sounds. What do you do?
   <details><summary>Answer</summary>

   Lower the small events, and give the warning the strongest signal in two channels.
   </details>

---

## Key References

- **Swink, S. (2008).** *Game Feel: A Game Designer's Guide to Virtual Sensation.* Morgan Kaufmann.
- **Pichlmair, M., and Johansen, M. (2021).** "Designing Game Feel: A Survey." *IEEE Transactions on Games.* https://arxiv.org/abs/2011.09201
- **Thorson, M. (2020).** "Celeste & Forgiveness." https://maddymakesgames.com/articles/celeste_and_forgiveness/
- **Pittman, K. (2016).** "Math for Game Programmers: Building a Better Jump." Game Developers Conference 2016.
- **Kao, D., et al. (2024).** "How Does Juicy Game Feedback Motivate? Testing Curiosity, Competence, and Effectance." CHI 2024. https://doi.org/10.1145/3613904.3642656
- **Tokey, S. S., Boudaoud, B., Kim, J., Spjut, J., and Claypool, M. (2026a).** "Effects of Frame Rates up to 500 Hz on First Person Shooter Game Players." *ACM Transactions on Multimedia Computing, Communications and Applications*, accepted July 2026. https://web.cs.wpi.edu/~claypool/papers/fps-500-tomm-26/
- **Tokey, S. S., Boudaoud, B., Spjut, J., and Claypool, M. (2026b).** "Impact of Frametime Spikes on Performance and Quality of Experience in Platformer Games." FDG 2026. https://web.cs.wpi.edu/~claypool/papers/spikes-fdg-26/paper.pdf

---

## Glossary

| Term | Definition |
|------|------------|
| **Game feel** | The experience of controlling something in real time and sensing how it answers. |
| **Physicality** | Movement and weight that make sense to the body. |
| **Amplification** | Effects that make events feel bigger. |
| **Support** | Quiet help that turns what the player did into what they meant. |
| **Input delay** | The time from a press to a visible answer. |
| **Anticipation** | The small wind-up before a movement. |
| **Telegraph** | A clear warning before an enemy's action. |
| **Air control** | How much the player can steer in the air. |
| **Forgiveness** | Rules that take the player's side in close cases. |
| **Coyote time** | A short time after leaving an edge in which a jump still works. |
| **Jump buffering** | Remembering a jump press made just before landing. |
| **Corner correction** | Moving the player past a corner that they only just hit. |
| **Hurtbox** | The shape that receives damage. |
| **Hitbox** | The shape that gives damage. |
| **Aim assist** | Help that slows or pulls the aim near a target. |
| **Dead zone** | Small stick movements that the game ignores. |
| **Look-ahead** | Moving the view toward the direction of travel. |
| **Juice** | Effects that go beyond what is needed. |
| **Hit stop** | A short freeze at the moment of a hit. |
