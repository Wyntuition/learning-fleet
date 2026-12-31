---
type: concept-primer
title: Motion, Collision and Physics
status: review
node: game-development.motion-and-physics
written: 2026-12-31
reviews:
  - date: 2026-12-31
    by: agent:fact-checker
    scope: facts
    notes: Checked figures against sources read online and recomputed all sums; same
      pass as writing. 0 fixed, 3 left for a person; see
      reports/fact-check/motion-and-physics.md.
---

# Motion, Collision and Physics

Every moving thing in a game, from a coin to a falling tower, follows the same small set of steps: add up the forces, change the speed, change the position, and check if something touches. An engine does this for you. But when a crate shakes, a bullet flies through a wall, or a jump feels wrong, you need to know which step has failed. This primer explains the steps with numbers small enough to do by hand.

Sister primers: [Game Feel: Controls, Camera and Feedback](game-feel.md), [Inside a Running Game: Loop, Time and State](game-loop-and-state.md), [Multiplayer and Networked Games](multiplayer.md)

---

## I. Moving Things

### Position, velocity, acceleration

A **vector** is an amount with a direction. "5 metres per second to the right" is a vector. In 2D it is two numbers, in 3D three.

Three vectors describe movement:

- **Position:** where it is.
- **Velocity:** how position changes each second.
- **Acceleration:** how velocity changes each second.

A **force** causes acceleration. Newton's rule is *a* = *F* ÷ *m*: the same push moves a heavy thing less.

**Worked example.** A 2 kg box gets a push of 10 newtons to the right. Its acceleration is 10 ÷ 2 = 5 m/s². After one second it moves at 5 m/s, after two at 10 m/s, if nothing slows it.

Things on Earth all fall with the same acceleration (about 9.8 m/s²) when air does not matter, because gravity pulls heavy things harder by exactly the same factor.

### Small steps in time

A computer cannot follow time smoothly. It jumps from moment to moment. **Integration** here means adding many small changes: in each step, new speed = old speed + acceleration × step, and new position = old position + speed × step.

The order matters. If you change the speed *first* and use the new speed for the position, the method is called **semi-implicit Euler**. It is the usual choice in games, since it stays steady with springs and orbits. The other order (**explicit Euler**) adds a little energy in each step, and springs can explode.

**Worked example.** A mass of 1 on a spring of strength 1 starts at position 1 with speed 0. The step is 1 second, which is far too large, to show the effect. Acceleration = −position.

| Step | Explicit: position, speed | Semi-implicit: position, speed |
|---|---|---|
| 0 | 1, 0 | 1, 0 |
| 1 | 1, −1 | 0, −1 |
| 2 | 0, −2 | −1, −1 |
| 3 | −2, −2 | −1, 0 |
| 4 | −4, 0 | 0, 1 |

One grows without end. The other swings.

### Friction and drag

Without a slowing force, everything slides forever.

- **Friction** acts between surfaces that touch. It is roughly the pressing force times a number for the pair of materials. Ice has a small number, rubber on stone a large one.
- **Drag** acts in air or water and grows with speed. That is why a falling body stops getting faster: at **terminal velocity**, drag equals gravity.

A quick form of drag in games is to multiply speed by a number below 1 in each step. Be careful: 0.9 per step at 60 steps per second leaves 0.9⁶⁰ ≈ 0.2% of the speed after one second. At 30 steps it leaves 0.9³⁰ ≈ 4%. The same code gives different physics at a different step rate. Use a fixed step, or put the step length into the formula: multiply by *e* to the power −*k* × step.

### Bodies that move and bodies that are moved

Engines divide objects into three kinds:

| Kind | Moves how | Example |
|---|---|---|
| **Static** | never | ground, walls |
| **Dynamic** | by forces and hits | crates, balls |
| **Kinematic** | exactly as your code says; it pushes others and is not pushed | lifts, doors, often the hero |

The hero is usually *kinematic*, or a special **character controller**. Why? A dynamic hero slides down slopes, tips over, bounces and is pushed by crates. Physics is honest, and good control is not. The game tells the hero where to go, asks the engine what is in the way, and stops or slides along the wall.

A game about being a clumsy ball should choose the other way.

---

## II. Does It Touch?

### Simple shapes around complex things

A model of a chair may have 5,000 triangles. Testing each against everything else would be slow. So the engine uses a **collider**: a simple invisible shape.

From cheap to expensive:

- **Sphere** or circle: compare a distance with a sum of radii.
- **Box along the axes** (AABB): compare four numbers in 2D, six in 3D.
- **Capsule:** a rounded pillar, ideal for people. It does not catch on steps.
- **Turned box.**
- **Convex shape:** no dents.
- **Mesh:** every triangle; mostly for ground that does not move.

**Worked example.** Circle A at (0, 0) with radius 2, circle B at (3, 4) with radius 2. Distance = √(9 + 16) = 5. Sum of radii = 4. As 5 > 4, they do not touch. To save time, engines compare squares: 25 > 16.

A chair is three boxes. Nobody will notice.

### First roughly, then exactly

With 1,000 objects there are 1,000 × 999 ÷ 2 = 499,500 pairs. Testing all of them 60 times per second is a waste, because nearly all are far apart.

So the work has two parts:

1. **Broad phase:** quickly find pairs that *could* touch. Divide the world into cells, or build a tree of boxes. Only neighbours are tested.
2. **Narrow phase:** test these few pairs exactly and find the point, the direction and the depth of contact.

```mermaid
flowchart TD
  A["All objects"] --> B["Broad phase:<br/>who is near?"]
  B --> C["Narrow phase:<br/>who touches?"]
  C --> D["Solver: push<br/>them apart"]
  D --> E["Tell the game:<br/>hit, enter, leave"]
```

**Layers** save more: tell the engine that coins never touch coins, and enemies' arrows ignore enemies.

### Questions to the world

Often you do not want a hit but an answer:

- **Ray cast:** a line from here in that direction. What does it hit first? Used for shots, sight, and "is there ground under my foot?"
- **Shape cast:** the same with a thick shape. Better for bodies: a thin ray fits through a gap that the hero does not.
- **Overlap test:** what is inside this circle now? Used for explosions.
- **Trigger:** an area that reports who enters and leaves but blocks nothing. Used for doors, music and story.

**Example: can the guard see you?** (1) Is the distance under 15 metres? (2) Is the angle to the guard's view under 60 degrees? (3) Does a ray from the eyes to your head reach you without a wall? Do them in that order, because each step is dearer than the last. Then use a second ray to the feet, so that a table does not hide a whole person.

### The bullet through the wall

In steps, a fast object jumps. A bullet at 300 m/s with 60 steps per second moves 5 metres per step. A wall 20 centimetres thick lies between two positions, and no test ever sees a touch. This is **tunnelling**.

Solutions, from simple to costly:

1. Use a ray or shape cast from the old to the new position.
2. Make the wall's collider thicker on the far side.
3. Take more, smaller steps.
4. Turn on **continuous collision detection** for this object. The engine then calculates the *time* of the first touch.

For real bullets, many games do not move an object at all. They use one ray at the moment of the shot.

**Rule of thumb:** if speed × step is larger than the thinnest thing that it may hit, you have a problem.

---

## III. What Happens at Contact

### Bounce and slide

When two things touch, the engine must change their speeds so that they no longer move into each other. A sudden change of this kind is an **impulse**: force and time in one. Two numbers of the material shape the result:

- **Restitution** (bounce): 0 is wet clay, 1 is a perfect ball.
- **Friction:** how much sliding is slowed.

**Worked example.** A ball falls from 2 metres and has a restitution of 0.8. It reaches the ground at √(2 × 9.8 × 2) ≈ 6.3 m/s and leaves with 0.8 × 6.3 ≈ 5.0 m/s. It rises to 5.0² ÷ (2 × 9.8) ≈ 1.28 metres. In general the new height is *restitution squared* times the old one: 0.64 × 2 = 1.28.

**Momentum**, which is mass times velocity, is kept in total. That is why a truck does not notice a ball.

### Stacks, joints and the solver

A tower of ten boxes has contacts that all depend on each other. The **solver** cannot find the exact answer in time. It goes around the contacts, corrects each a little, and repeats. Stopping early leaves a small error, which you see as sinking or trembling.

A **joint** is also a rule for the solver: "these two points stay together." Doors, chains, wheels and rag dolls are made of joints.

What improves stability:

- **More small steps** beat more repeats within one step. Erin Catto, who writes the engine Box2D, compared many solvers in 2024 and found this again (Catto 2024).
- **Similar masses.** A 1,000 kg block on a 1 kg box is very hard to solve.
- **Sizes near a metre,** for which engines are tuned.
- **Sleeping:** bodies at rest are switched off until something touches them.

### Physics that repeats exactly

**Determinism** means that the same start and the same inputs always give the same result. You want it for replays, for tests, and for some kinds of online play.

What breaks it: a step that changes with the frame rate, random numbers without a stored start value, objects updated in a changing order, and small differences in arithmetic between processors.

First help: a fixed step, one random generator with a saved seed, and a fixed order. This is usually enough on *one* machine. The same result on *different* machines is much harder. Ask what your engine promises.

---

## IV. Physics as Design

### How much physics does the game need?

Three levels:

| Level | You use | Typical game |
|---|---|---|
| **None** | touch tests only | adventure, cards |
| **Own rules** | your own speeds and gravity, engine for tests | platform games, fast action |
| **Full simulation** | the engine moves everything | building, driving, falling towers |

A physics engine is not automatically good. It brings surprises: delightful in a game about catapults, terrible in a puzzle that must have one solution. A crate that can roll into a corner and block the exit *will* do so.

For a point-and-click adventure, you need walkable areas, triggers and nothing else.

### Fake it well

Real is not the goal. *Believable* and *playable* are.

- Gravity for the hero can be three times stronger than for the leaves.
- A thrown key can curve a little toward the hand.
- Cloth, smoke and small stones may be pure decoration that touches nothing. Players never check.
- Buoyancy can be one spring that pushes up when the object is under the line of the water.

**Example: a rope.** Use twelve points, joined by fixed lengths. In each step, move every point by its own speed and gravity, then pull each pair back to the right distance, and repeat this ten times. It is only a few lines, and it looks like a rope. The method is called **Verlet** with constraints.

### Finding the fault

| You see | Look for |
|---|---|
| Object falls through the floor | tunnelling; missing collider; wrong layer |
| Trembling stack | very different masses; step too large; sizes too small |
| Hero sticks to walls | friction on the hero; box shape instead of capsule |
| Hero catches on flat ground | edges between tiles; merge them into one shape |
| Faster on a good computer | no fixed step, or step missing in a formula |
| Springs explode | step too large; spring too strong; order of update |

First action in every case: **draw the colliders.** Ask the agent for a view with all shapes, contact points and velocities as lines. Half of all physics faults can be seen in one second in that view.

---

## V. How We Know

- **Newton's laws** are among the best tested in science. At the speeds and sizes of games they are exact enough.
- **Mathematics** shows how errors grow in each stepping method. You can repeat the spring table by hand.
- **Side-by-side comparisons.** Catto (2024) ran several solvers on the same scenes and published the code, so that others can check.
- **Engine books** describe what working engines do (Gregory 2026).

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Heavy things fall faster." | Without air, all fall equally. Air drag makes the difference. |
| "The collider is the shape that I see." | It is a simple shape that can be larger, smaller or missing. |
| "Realistic physics makes a better game." | Control and clarity come first. Most heroes break the laws of nature. |
| "More accuracy means more repeats." | Smaller steps usually help more. |
| "An engine catches every hit." | Fast objects can jump over thin ones between two steps. |
| "Physics results are always the same." | Only if step, order and random numbers are fixed. |

---

## VII. Open Questions

- **Can learned models replace solvers?** Networks can imitate cloth and water quickly. They can also fail in new situations, and it is hard to say when.
- **How much destruction do players want?** Breaking everything is possible in some games. It makes levels and stories difficult to plan.
- **Exact repeats on all machines** remain hard to combine with top speed.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz game-development.motion-and-physics` to record how you did and schedule reviews.

1. [recall] Name the two parts of collision detection and their jobs.
   <details><summary>Answer</summary>

   Broad phase: find pairs that could touch. Narrow phase: test them exactly.
   </details>

2. [apply] A ball moves at 60 m/s with 60 steps per second. Can it pass through a wall of 0.5 metres?
   <details><summary>Answer</summary>

   Yes. It moves 1 metre in each step, which is more than the thickness.
   </details>

3. [explain] Why is a changing time step bad for physics?
   <details><summary>Answer</summary>

   Results then depend on the frame rate: drag, springs and jumps differ between machines, and tests cannot be repeated.
   </details>

4. [apply] A ball bounces from 1 metre to 0.25 metres. What is its restitution?
   <details><summary>Answer</summary>

   The square root of 0.25, which is 0.5.
   </details>

5. [misconception] "The hero should be a normal physics object, because it is more realistic." What goes wrong?
   <details><summary>Answer</summary>

   The hero slides on slopes, tips over and is pushed around. Players want control.
   </details>

6. [explain] Why do engines use simple shapes for collisions?
   <details><summary>Answer</summary>

   Exact tests with thousands of triangles are slow, and players do not notice the difference.
   </details>

7. [apply] How do you test if a guard sees the player, and in which order?
   <details><summary>Answer</summary>

   Distance, then angle, then a ray for walls. The cheap tests come first.
   </details>

8. [recall] What is a kinematic body?
   <details><summary>Answer</summary>

   A body that moves exactly as the code says. It pushes others and is not pushed.
   </details>

---

## Key References

- **Catto, E. (2024).** "Solver2D." *Box2D blog*, February 2024. https://box2d.org/posts/2024/02/solver2d/
- **Gregory, J. (2026).** *Game Engine Architecture*, 4th ed., volume II, chapter 14. CRC Press.
- **Ericson, C. (2005).** *Real-Time Collision Detection.* Morgan Kaufmann. https://realtimecollisiondetection.net/
- **Fiedler, G. (2004).** "Fix Your Timestep!" *Gaffer on Games.* https://gafferongames.com/post/fix_your_timestep/
- **Jakobsen, T. (2001).** "Advanced Character Physics." Game Developers Conference 2001.

---

## Glossary

| Term | Definition |
|------|------------|
| **Vector** | An amount with a direction. |
| **Velocity** | How position changes each second. |
| **Acceleration** | How velocity changes each second. |
| **Integration** | Adding many small changes over time. |
| **Semi-implicit Euler** | A stepping method that updates speed first and then uses it for position. |
| **Drag** | A slowing force in air or water that grows with speed. |
| **Terminal velocity** | The speed at which drag equals gravity. |
| **Dynamic** | A body moved by forces and hits. |
| **Kinematic** | A body that moves exactly as the code says. |
| **Collider** | A simple invisible shape used for touch tests. |
| **Capsule** | A rounded pillar shape, often used for people. |
| **Broad phase** | The quick search for pairs that could touch. |
| **Narrow phase** | The exact test of those pairs. |
| **Ray cast** | A question: what does this line hit first? |
| **Trigger** | An area that reports who enters and leaves but blocks nothing. |
| **Tunnelling** | A fast object passing through a thin one between two steps. |
| **Impulse** | A sudden change of motion at contact. |
| **Restitution** | The amount of bounce. |
| **Solver** | The part that corrects contacts and joints step by step. |
| **Joint** | A rule that keeps two points together. |
| **Determinism** | The same start and inputs always give the same result. |
