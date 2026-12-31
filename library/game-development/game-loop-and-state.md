---
type: concept-primer
title: "Inside a Running Game: Loop, Time and State"
status: review
node: game-development.game-loop-and-state
written: 2026-12-28
reviews:
  - date: 2026-12-29
    by: agent:fact-checker
    scope: facts
    notes: Checked figures against sources read online and recomputed all sums; same
      pass as writing. 1 fixed, 5 left for a person; see
      reports/fact-check/game-loop-and-state.md.
---

# Inside a Running Game: Loop, Time and State

Every video game, from *Pong* to an open world, is a program that repeats three steps many times each second: read the input, update the world, draw the picture. All engines hide this loop, but none of them removes it. When a game stutters, when a jump is higher on a fast computer, or when a saved game loads wrong, the cause is almost always in how the loop handles time and state. This primer teaches those ideas without any engine. With them you can tell an agent what is wrong and how the repair should work.

Sister primers: [How Games Work](how-games-work.md), [Game Tools and AI Agents](tools-and-agents.md), [Game Feel: Controls, Camera and Feedback](game-feel.md), [Motion, Collision and Physics](motion-and-physics.md), [Real-Time Graphics](real-time-graphics.md), [Game AI and Generated Worlds](game-ai-and-generation.md), [Multiplayer and Networked Games](multiplayer.md)

---

## I. The Loop

### Input, update, render

A normal program waits for you. A word processor does nothing until you press a key. A game does not wait: the enemy walks, the music plays and the clock runs even if you do nothing.

So a game runs a **game loop** (Nystrom 2014). Each pass has three steps:

```mermaid
flowchart TD
  I["1. Input<br/>what is pressed now?"] --> U["2. Update<br/>rules, AI, physics:<br/>move the world forward"]
  U --> R["3. Render<br/>draw the world as it is"]
  R -->|"many times each second"| I
```

Keep the steps apart. The update must not draw, and the drawing must not change the world. If a door opens inside the drawing code, then it opens only when somebody looks at it, or faster on a better screen. Clean separation also lets an agent test the rules without a screen, much faster than a person can play.

### The frame budget

One pass of drawing makes one **frame**. The **frame rate** is the number of frames each second (fps). The time that you may spend on each frame is the **frame budget**:

frame budget = 1000 ms ÷ frame rate

**Worked example.**

| Target | Budget for each frame |
|---|---|
| 30 fps | 33.3 ms |
| 60 fps | 16.7 ms |
| 120 fps | 8.3 ms |

Everything must fit: rules, physics, animation, sound and drawing. If physics takes 6 ms and drawing takes 12 ms on the same thread, one frame takes 18 ms. That is over the 16.7 ms budget, so the game misses 60 fps.

Think in milliseconds and not in fps. "We lost 10 fps" is unclear: from 60 to 50 costs 3.3 ms, but from 30 to 20 costs 16.7 ms. "The shadows cost 4 ms" can be compared with everything else.

### Smooth is more than fast

The average frame rate hides the worst moments. One long frame among many short ones is a **frame time spike**, and players see it as a stutter.

Two studies from 2026 give useful numbers:

- In a shooter with 44 players, scores rose steeply from about 7 fps and levelled off at around 90 fps. The feeling of smoothness kept rising up to 500 fps (Tokey et al. 2026a).
- In a 2D platform game with 31 players, spikes of 75 ms did little harm to performance, but spikes of 150 ms or more did. The authors suggest that spikes stay under about 50 ms (Tokey et al. 2026b).

So ask for two numbers: the usual frame time and the worst frame time. Common causes of spikes are loading a file in the middle of play, creating many objects at once, and memory cleanup. The cure is to do the work earlier or to spread it over many frames.

---

## II. Time

### Delta time

Suppose the update moves a character by 0.1 metres each frame. At 60 fps the character moves 6 metres each second. At 144 fps it moves 14.4 metres each second. The game plays faster on a better computer. Many old PC games have this fault.

The first repair is **delta time** (written dt): the time since the last frame. Multiply each speed by it:

position = position + speed × dt

**Worked example.** The speed is 6 m/s. At 60 fps, dt = 1/60 s, so each frame moves the character 0.1 m, and 60 frames move it 6 m. At 144 fps, each frame moves it about 0.042 m, and 144 frames move it 6 m. The result is the same.

This is right for steady motion. The next bite shows why it is not enough when speed changes.

### The fixed time step

When speed itself changes, as in a fall, the size of dt changes the answer.

**Worked example.** An object falls for one second with gravity of 10 m/s². The exact distance is 5 m. A common method in games updates the speed first and then the position. It gives 5 × (1 + dt) metres:

- at 30 fps: 5 × (1 + 1/30) ≈ 5.17 m
- at 60 fps: 5 × (1 + 1/60) ≈ 5.08 m

The difference is small, but a jump can now reach a ledge on one computer and miss it on another. With large steps it gets worse: springs explode, and fast objects pass through walls because no step ever finds them inside (Fiedler 2004).

The repair is a **fixed time step**. The world always moves forward in equal steps, for example 20 ms, however fast the screen is. Drawing still happens as often as it can. Put physics and the rules that must be fair in the fixed step. Put camera smoothing and visual effects in the normal frame.

### The accumulator

Frames and fixed steps do not line up, so the loop keeps a store of unused time called the **accumulator**. Each frame adds its real time to the store. Then the game runs as many fixed steps as the store can pay for, and keeps the rest (Fiedler 2004).

```mermaid
flowchart TD
  A["New frame:<br/>add its time to the store"] --> B{"20 ms in<br/>the store?"}
  B -->|yes| C["Update by 20 ms,<br/>take 20 ms out"]
  C --> B
  B -->|no| D["Draw,<br/>keep the rest"]
  D --> A
```

**Worked example.** The step is 20 ms and each frame takes 16.7 ms.

| Frame | Store after adding | Steps run | Left over |
|---|---|---|---|
| 1 | 16.7 | 0 | 16.7 |
| 2 | 33.4 | 1 | 13.4 |
| 3 | 30.1 | 1 | 10.1 |
| 4 | 26.8 | 1 | 6.8 |

Frame 1 has no update at all. This is correct, and it is why the next idea is needed.

### Interpolation

If some frames have no update, a moving object stands still for a frame and then jumps. The eye sees this as jitter. **Interpolation** hides it: draw the object *between* its last two updated positions.

The fraction is called alpha: time left in the store ÷ step size.

**Worked example.** After frame 3 above, 10.1 ms is left, so alpha = 10.1 ÷ 20 ≈ 0.5. The object was at 3.0 m and is now at 3.2 m. Draw it at 3.0 + 0.5 × 0.2 = 3.1 m.

The price is a small delay, because the picture is up to one step behind the world. Most games accept it. If you see jitter although the frame rate is high, ask the agent: "Is the object moved in the fixed step and drawn without interpolation?" That is the usual cause.

### The spiral of death

A fixed step has one danger. Suppose that each 20 ms step takes 25 ms to calculate. After one step the game is 5 ms further behind. The next frame must run more steps to catch up, which takes still longer. The game falls behind faster and faster until it freezes. This is the **spiral of death** (Fiedler 2004).

There are two protections:

- **Headroom.** Keep the cost of a step well below its length.
- **A cap.** Allow, for example, at most 5 steps for each frame, and throw away the rest of the time. The game then runs in slow motion for a moment and does not freeze.

The same cap helps when a player switches to another window for a minute. Without it, the game tries to simulate the whole missing minute at once.

---

## III. State

### Game state

The **game state** is all the information that describes the world at one moment: positions, health, which doors are open, what the character said, the score, the time. If you copied the state to another computer, the game could continue there.

Separate it from things that only *show* the state, such as pictures, sounds and particles. A test: if you delete it and can rebuild it from the rest, it is not state. A health bar is not state. The health number is.

Keep one owner for each fact. If the door knows that it is open, and the room also has a note that the door is open, one day the two will disagree. Bugs of the form "the door looks shut but I can walk through it" are nearly always two copies of one fact.

### State machines

Many things in a game can be in only one condition at a time. A **state machine** lists the conditions and the allowed moves between them.

```mermaid
flowchart TD
  G["On ground"] -->|"press jump"| J["Rising"]
  J -->|"speed reaches zero"| F["Falling"]
  G -->|"walk off an edge"| F
  F -->|"touch ground"| G
  F -->|"grab a ledge"| H["Hanging"]
  H -->|"press jump"| J
```

Without one, code collects flags: isJumping, isFalling, isHanging. Three flags have eight combinations, but only four conditions make sense here. The other combinations are bugs that wait, such as rising and hanging at the same time.

State machines fit characters, enemies, doors, menus and the whole game (title, playing, paused, ended). They are also an excellent brief for an agent. A list of states and arrows leaves little to guess. When there are dozens of states, designers move to behaviour trees or nested machines.

### Objects and components

How should a program describe a thousand different things? The old way is a family tree: a goblin is a kind of enemy, which is a kind of character. It breaks quickly. Where do you put a chest that attacks people?

Most engines today use **composition**: a thing is an empty object with parts attached. Each part, a **component**, adds one ability (Nystrom 2014).

| Object | Position | Picture | Health | Can be opened | Attacks |
|---|---|---|---|---|---|
| Goblin | yes | yes | yes | no | yes |
| Chest | yes | yes | no | yes | no |
| Chest that attacks | yes | yes | yes | yes | yes |
| Invisible trigger | yes | no | no | no | no |

The chest that attacks is no problem now: it is a new mix of old parts. Engines use different names (Unity has components, Godot builds with nodes), but the thought is the same: *has a*, not *is a*.

### Entity component systems

An **entity component system** (ECS) takes composition further. An entity is only a number. Components are only data. **Systems** hold the logic, and each one runs over all entities that have certain components: "for everything with a position and a speed, move it" (Tasnim and Zhao 2026).

The gain is speed. A processor is fastest when the data that it needs lies side by side in memory. An ECS stores all positions together, so the processor does not have to search for them. In one tower defence test, a common ECS layout ran at about 66 fps where ordinary objects ran at 36 fps, and at about 110 fps with parallel work (Tasnim and Zhao 2026).

The cost is a less familiar way to work. Use it for thousands of similar moving things, such as crowds, bullets or a simulation. An adventure game with twelve objects in a room does not need it. If an agent suggests an ECS for a small game, ask which measured problem it solves.

### Events

When the player opens a chest, a sound must play, a counter must rise, and a quest may finish. If the chest calls each of these directly, the chest must know about sound, counters and quests. Soon everything knows about everything, and each change breaks something.

An **event** cuts these links. The chest announces "chest 12 opened" and knows nothing more. Any part that cares listens for that message.

Events have a price: it becomes harder to see what happens after what. Use them for announcements between separate parts ("the player died"). Use a direct call when one part needs an answer now ("is this door locked?").

---

## IV. Input and Delay

### Actions, not buttons

Do not write rules about keys. Write rules about **input actions**: "jump", "interact", "open the map". A separate table says which key, button or touch area causes each action.

This one step gives you gamepad and touch support, lets players change the controls, and lets a test script play the game by sending actions. It also matters for access: a player who cannot reach a key can move the action to another one.

Read input in the right place too. Suppose that a fast tap starts and ends between two fixed steps. If the step only asks "is the button down now?", the tap is lost. Store the press when it happens, and let the next step use it.

### From press to picture

**Input delay** is the time from the press to the first visible change. It adds up from several stages.

**Worked example** at 60 fps, with typical round numbers for illustration:

| Stage | Time |
|---|---|
| Wait for the next loop to read the input (on average half a frame) | 8 ms |
| Update and draw | 17 ms |
| Wait in the display queue | 17 ms |
| The screen changes its light | 5 ms |
| **Total** | **47 ms** |

A higher frame rate shortens the first two stages. The queue gets shorter too only if the screen also refreshes faster, or if fewer finished frames wait in it. On a 60 Hz screen that waits for each refresh, more speed in the game helps less.

You can also hide delay. Start some response in the very next frame, such as a crouch, a sound or a flash, even if the main action comes later. Long wind-up animation before the character moves feels like delay, although the machine is fast. The topic on game feel builds on this.

---

## V. Data, Saving and Repeatability

### Data apart from code

In a **data-driven** design, the numbers and content live in files, and the code only reads them. An enemy is a row: name, health 30, speed 2.5, picture. To add an enemy you add a row.

The benefits:

- Tuning needs no programmer. You can change a jump height and try again at once.
- One change cannot break the code of another feature.
- An agent can write a hundred rows, and a simple check can find the ones with a missing picture.
- Story, dialogue and item lists stay readable, and can move to another engine.

A good rule: if a designer will want to change it more than twice, it belongs in data.

### Saving

A save file is the game state written to disk. If state is separate from its display (see Game state), saving is simple. If it is not, saving is where you find out.

Three decisions to make early:

1. **What is saved?** Store facts ("door 7 is open"), not pictures or memory addresses. Give each object a permanent name, because "the third door in the list" changes when you edit the level.
2. **When?** At fixed points, at any time, or automatically. This is a design choice too, because saving at any time removes risk.
3. **Which version?** Write a **save version** number in the file. When an update changes the format, the game can convert old saves and does not break them.

Ask for saving in the first playable version. It is far harder to add to a finished game, because every feature must then be searched for hidden state.

### Determinism and seeds

A game is **deterministic** if the same start and the same inputs always give exactly the same result. This gives you replays from a tiny file (only the inputs), exact repeats of a bug, and some forms of online play.

Two things usually break it: variable time steps, and uncontrolled chance. The first needs a fixed time step. The second needs a **seed**. Computers do not make true chance in a game. They calculate a long list of numbers that looks random, and the seed chooses the list. The same seed gives the same list, so the same "random" dungeon.

Use separate random lists for rules and for decoration. If falling leaves take numbers from the same list as the treasure, then a change to the leaves changes the treasure. Full determinism across different processors is harder, because they can round decimals differently.

---

## VI. Finding What Is Wrong

### Measure before you repair

When a game is slow, first find which part is slow. A **profiler** is a tool that shows how many milliseconds each part takes. Every large engine and browser has one.

The first question is which processor is late. The **CPU** runs rules, physics and AI. The **GPU** draws. They work side by side, so the slower one sets the frame rate.

**Worked example.** The CPU needs 7 ms and the GPU needs 22 ms for each frame. The game runs at about 1000 ÷ 22 ≈ 45 fps. If you make the rules twice as fast, nothing improves. A quick test is to make the window much smaller. If the frame rate jumps, the GPU was the limit.

Give an agent the measurement and not the feeling: "The GPU takes 22 ms in the harbour scene, and the target is 16. Show me the three most expensive items before you change anything."

### Symptoms and causes

This table turns what you see into a question that you can ask.

| What you notice | Likely cause | What to ask for |
|---|---|---|
| Jump height differs between computers | physics in the variable step | "Move it to the fixed step" |
| Jitter at a high frame rate | no interpolation | "Draw between the last two states" |
| Regular short freezes | loading or memory cleanup during play | "Show the worst frame times and what ran in them" |
| Fast bullets pass through walls | steps too large for the speed | "Check the whole path, not only the end points" |
| Some taps are ignored | input read only in the fixed step | "Store presses until the next step" |
| Freeze after switching windows | no cap on catch-up steps | "Limit the steps for each frame" |
| A door looks shut but is open | two copies of one fact | "Which object owns this state?" |

Causes in the middle column are likely, not certain. Ask the agent to prove the cause first, for example by making the fault happen on purpose. Then repair it.

---

## VII. How We Know

- **Arithmetic.** Frame budgets and the effect of the time step can be calculated and checked, as in the examples above.
- **Practice written down.** Fiedler (2004) and Nystrom (2014) describe methods that working programmers use. Gregory (2026) documents how large engines are built, from his work on commercial games.
- **Experiments with players.** Tokey et al. (2026a, 2026b) changed the frame rate or added spikes and measured scores and ratings. The groups were small (44 and 31 people) and each study used one type of game.
- **Benchmarks of code.** Tasnim and Zhao (2026) ran the same game with different memory layouts. The size of the gain depends on the game and the machine.

---

## VIII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Multiply by delta time and the frame rate no longer matters." | It works for steady motion. Where speed changes, the result still depends on dt, so use a fixed step. |
| "A high average fps means a smooth game." | A few long frames cause visible stutter. Look at the worst frame time. |
| "A fixed time step locks the frame rate." | Only the world moves in fixed steps. Drawing can be faster or slower. |
| "Players cannot notice more than 60 fps." | In a 2026 study, the feeling of smoothness rose up to 500 fps, though scores levelled off at around 90. |
| "An ECS is the modern way, so always use it." | It pays off with thousands of similar things. Small games gain little. |
| "Random means unpredictable for the computer." | Game chance is calculated from a seed, and the same seed gives the same result. |

---

## IX. Open Questions

- **How should code be organised when agents write it?** Clean separation of state, rules and display helps tests and people. Whether agents need the same structure, or a different one, has not been studied well.
- **Do generated frames count?** Modern graphics cards can invent frames between the real ones. The picture is smoother, but the input delay does not fall. How players value that trade is still being measured.
- **Can large worlds be deterministic?** Many processor cores and different machines make exact repetition hard. Engines differ in how much they promise.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz game-development.game-loop-and-state` to record how you did and schedule reviews.

1. [recall] What are the three steps of the game loop?
   <details><summary>Answer</summary>

   Read the input, update the world, render the picture.
   </details>

2. [apply] A game must run at 50 fps. What is the frame budget?
   <details><summary>Answer</summary>

   1000 ÷ 50 = 20 ms.
   </details>

3. [explain] Why does delta time alone not make a jump the same on every computer?
   <details><summary>Answer</summary>

   In a jump the speed changes. The calculated path then depends on the size of dt, so different frame rates give different heights. A fixed time step gives the same steps everywhere.
   </details>

4. [apply] The fixed step is 20 ms. The accumulator holds 13 ms, and a frame of 30 ms arrives. How many steps run, and what is left over?
   <details><summary>Answer</summary>

   13 + 30 = 43 ms. Two steps run (40 ms), and 3 ms is left over.
   </details>

5. [explain] What is the spiral of death, and how does a cap on steps prevent it?
   <details><summary>Answer</summary>

   Each fixed step takes longer to calculate than the time it covers, so catching up makes the game fall further behind. A cap throws away the extra time, and the game slows down but does not freeze.
   </details>

6. [apply] An enemy has the flags isAsleep, isChasing and isAttacking, and sometimes attacks in its sleep. What structure prevents this?
   <details><summary>Answer</summary>

   A state machine. The enemy can be in only one state at a time, with listed moves between the states.
   </details>

7. [misconception] "The game averages 90 fps, so the stutter must be in the player's head." What is wrong?
   <details><summary>Answer</summary>

   An average hides spikes. A few very long frames cause a visible stutter. Look at the worst frame time.
   </details>

8. [apply] The CPU needs 5 ms and the GPU needs 25 ms for each frame. Will faster AI code help?
   <details><summary>Answer</summary>

   No. The GPU is the slower processor and sets the frame rate, about 40 fps. Reduce the drawing cost first.
   </details>

---

## Key References

- **Gregory, J. (2026).** *Game Engine Architecture*, 4th ed., 2 volumes. CRC Press. https://www.barnesandnoble.com/w/game-engine-architecture-jason-gregory/1147786768
- **Nystrom, R. (2014).** *Game Programming Patterns.* Chapters "Game Loop", "State", "Component" and "Event Queue". https://www.gameprogrammingpatterns.com/game-loop.html
- **Fiedler, G. (2004).** "Fix Your Timestep!" *Gaffer On Games*, June 10, 2004. https://gafferongames.com/post/fix_your_timestep/
- **Tokey, S. S., Boudaoud, B., Kim, J., Spjut, J., and Claypool, M. (2026a).** "Effects of Frame Rates up to 500 Hz on First Person Shooter Game Players." *ACM Transactions on Multimedia Computing, Communications and Applications*, accepted July 2026. https://web.cs.wpi.edu/~claypool/papers/fps-500-tomm-26/
- **Tokey, S. S., Boudaoud, B., Spjut, J., and Claypool, M. (2026b).** "Impact of Frametime Spikes on Performance and Quality of Experience in Platformer Games." FDG 2026. https://web.cs.wpi.edu/~claypool/papers/spikes-fdg-26/paper.pdf
- **Tasnim, A., and Zhao, T. (2026).** "The Essence of Entity Component System." ACM/SIGAPP Symposium on Applied Computing (SAC 2026). https://arxiv.org/abs/2606.14919

---

## Glossary

| Term | Definition |
|------|------------|
| **Game loop** | The cycle of input, update and render that repeats while a game runs. |
| **Frame** | One drawn picture. |
| **Frame rate** | The number of frames drawn each second. |
| **Frame budget** | The time that one frame may take: 1000 ms divided by the frame rate. |
| **Frame time spike** | One frame that takes much longer than the others, seen as a stutter. |
| **Delta time** | The time since the last frame. |
| **Fixed time step** | Moving the world forward in equal steps, whatever the frame rate. |
| **Accumulator** | The store of real time not yet used by fixed steps. |
| **Interpolation** | Drawing an object between its last two updated positions. |
| **Spiral of death** | Falling further behind because each step costs more time than it covers. |
| **Game state** | All the information that describes the world at one moment. |
| **State machine** | A list of conditions and the allowed moves between them. |
| **Composition** | Building an object from parts instead of from a family tree. |
| **Component** | One part that adds one ability or one kind of data to an object. |
| **Entity component system** | A design where entities are numbers, components are data and systems hold the logic. |
| **Event** | An announcement that other parts of the game can listen for. |
| **Input actions** | Named things that a player can do, separate from the keys that cause them. |
| **Input delay** | The time from a press to the first visible change. |
| **Data-driven** | Keeping numbers and content in files that the code reads. |
| **Save version** | A number in a save file that lets a newer game convert it. |
| **Deterministic** | Always giving the same result from the same start and inputs. |
| **Seed** | The number that chooses which list of random numbers a game uses. |
| **Profiler** | A tool that shows how much time each part of a program takes. |
