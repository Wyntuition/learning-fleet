---
type: concept-primer
title: Real-Time Graphics
status: review
node: game-development.real-time-graphics
written: 2026-12-31
reviews:
  - date: 2026-12-31
    by: agent:fact-checker
    scope: facts
    notes: Checked figures against sources read online and recomputed all sums; same
      pass as writing. 1 fixed, 3 left for a person; see
      reports/fact-check/real-time-graphics.md.
---

# Real-Time Graphics

A game draws a new picture every 16 milliseconds or faster. In that time it must find what is visible, turn millions of triangles into dots, and give each dot a colour that looks like light. This primer follows one frame from the scene to the screen. You will learn what each step does, what it costs, and which words to use when a picture is too slow or looks wrong. The steps are the same in every engine.

Sister primers: [Inside a Running Game: Loop, Time and State](game-loop-and-state.md), [Art Direction and Visual Style](art-direction.md), [3D Models, Sprites and Animation](models-and-animation.md)

---

## I. From Scene to Screen

### What a scene is made of

A **mesh** is a surface made of triangles. Triangles are used because three points always lie in one flat plane. Each corner, a **vertex**, holds a position and other data, such as which way the surface faces (the **normal**) and where a picture should be attached.

A scene also has:

- **Materials:** how the surface answers to light, for example rough or shiny.
- **Textures:** pictures that are laid over the surface.
- **Lights:** sun, lamps, sky.
- **A camera:** a place, a direction and an opening angle.

The camera sees only a cut-off pyramid of the world, the **view frustum**. What lies outside does not need to be drawn.

### The pipeline

The **graphics processor**, or GPU, has thousands of small workers that do the same thing to different data. The usual way through it is called **rasterization**:

```mermaid
flowchart TD
  A["CPU: choose<br/>what to draw"] --> B["Vertices: move<br/>to screen"]
  B --> C["Raster: which<br/>pixels?"]
  C --> D["Pixels: which<br/>colour?"]
  D --> E["Depth test:<br/>who is in front?"]
  E --> F["Effects on the<br/>whole picture"]
  F --> G["Interface,<br/>then screen"]
```

Small programs called **shaders** run at two of these steps. A *vertex shader* places corners. A *pixel shader* finds colours.

The **depth buffer** stores for each pixel the distance of the nearest thing so far. A new piece is drawn only if it is nearer. So solid objects can come in any order.

(In reality engines often do the depth test early, to skip work that nobody would see.)

### From 3D to flat

How does a point in the world find its place on the screen? The rule of **perspective** is a division: things twice as far away look half as big.

**Worked example.** The camera stands at 0 and looks along *z*. The picture plane is 1 unit in front of it.

- A point at x = 2, z = 4 lands at 2 ÷ 4 = 0.5.
- The same point at z = 8 lands at 2 ÷ 8 = 0.25.

Before the division come changes of viewpoint. A wheel is defined around its own centre, then placed on the car, the car in the world, and the world is seen from the camera. Each change is one table of numbers, a **matrix**, and several can be multiplied into one.

An **orthographic** camera leaves out the division: far things stay the same size. Strategy games and pixel worlds often use it.

---

## II. Light and Surface

### Why things look as they do

You see a thing because light leaves a source, hits it, and part of that light goes to your eye. Two kinds of return matter:

- **Diffuse:** light enters a little, spreads, and leaves in all directions. Chalk, wood, cloth. It looks the same from every side.
- **Specular:** light bounces off the surface like a ball. Metal, water, polish. The bright spot moves when you move.

How much light a surface receives depends on the angle. A lamp straight above gives the most. At an angle the same light covers more area. The factor is the cosine of the angle: at 60 degrees, half.

**Try it:** hold a sheet of paper under a lamp and turn it slowly. This single effect gives most of the shape that you see in a picture.

### Physically based materials

**Physically based rendering** (PBR) describes a surface by what it *is* and not by how it should look in one scene. The same material then looks right at noon and by candlelight. A common set of values:

| Value | Meaning | Example |
|---|---|---|
| **Base colour** | the colour without light or shadow | red paint |
| **Roughness** | 0 is a mirror, 1 is chalk | wet stone 0.2, dry stone 0.9 |
| **Metalness** | metal or not | gold 1, skin 0 |
| **Normal map** | small bumps, as a picture | pores, scratches |

A **normal map** changes the direction in which each pixel seems to face. Light then draws bumps that are not in the mesh. Look at the edge of the object: there you see that it is flat.

The usual fault in made or generated textures is *light painted into the base colour*. A shadow in the picture stays when the lamp moves.

### Shadows and light that bounces

**Direct light** goes from the lamp to the surface. **Indirect light** has bounced: the red carpet makes the white wall a little red. Without it, rooms look like the moon.

Rasterization draws one object at a time, so it does not know what stands between a surface and the lamp. The classic solution is a **shadow map**: first draw the scene *from the lamp* and keep only distances. Then, for each pixel, ask if the lamp saw something nearer. If yes, it is in shadow. When this map has too few pixels, shadows have steps.

Indirect light is often calculated before the game runs and stored. This is called **baking**. It is beautiful and cheap, but it cannot change. If the player can blow out the candle, baked light of that candle is wrong.

### Following rays

**Ray tracing** asks a different question. Rasterization: "Which pixels does this triangle cover?" Ray tracing: "What does this pixel see?" It sends a line from the eye through the pixel and finds the first hit. From there it can send more: to the lamp (shadow), in the mirror direction (reflection), or in random directions (indirect light).

**Path tracing** follows many random bounces and averages them. It handles all light in one method, and is the usual way to make animated films. With few rays the picture is full of noise.

**The sum.** A 1920 × 1080 picture has about 2.07 million pixels. One path with 3 bounces for each, at 60 pictures per second, needs about 2.07 × 3 × 60 ≈ 373 million ray searches per second, and one path per pixel is still very noisy.

So games trace few rays and *clean* the noise with neighbours, earlier frames and trained networks. Courses at the SIGGRAPH conference in 2026 show path tracing arriving in more games this way.

---

## III. Clean Pictures

### Stairs on edges

A pixel has one colour, but an edge may cut through it. If you test only its middle, edges look like stairs. This is **aliasing**. In motion it is worse: thin wires sparkle.

Methods against it:

- **More samples at edges** (MSAA): clean, but it does not help with sparkle inside surfaces.
- **Blur what looks like an edge** (FXAA): cheap and a little soft.
- **Use earlier frames** (TAA): move the camera by parts of a pixel each frame and mix. Very good at rest. In motion it can leave **ghosts**.

For textures seen from far away, the engine keeps smaller and smaller copies, called **mipmaps**, and uses the one that fits. They cost one third more memory (1/4 + 1/16 + 1/64 + ... = 1/3) and are nearly always worth it.

For pixel art you want the opposite: hard edges, whole-number scaling and no smoothing.

### Small picture, big screen

A 4K screen has 3840 × 2160 ≈ 8.3 million pixels, four times as many as 1920 × 1080. Many games draw a smaller picture and enlarge it: **upscaling**. Modern versions use data from earlier frames and a trained network, such as NVIDIA's DLSS.

**Frame generation** goes further: it *invents* pictures between two that were drawn. Movement looks smoother. But an invented picture holds no new answer to your input: the game world was not calculated again for it. So the number of pictures per second alone does not tell you how quickly a game reacts.

In September 2026 NVIDIA released DLSS 5, which lets a network add light and material detail. Reports praised the realism and criticised changed faces and a loss of the artists' style (IEEE Spectrum 2026). This raises a question for *you*: who decides what your game looks like?

**Rule:** test your game with these methods switched off as well. They hide slowness, and they do not repair it.

### After the drawing

**Post-processing** works on the finished picture, like a filter:

| Effect | Does | Danger |
|---|---|---|
| **Tone mapping** | fits real brightness to a screen | flat or burned picture |
| **Colour grading** | gives a mood | hides important colours |
| **Bloom** | bright things glow | everything is foggy |
| **Depth of field** | far or near is soft | hides what the player looks at |
| **Motion blur** | movement smears | some people feel sick |

Each one costs time on *every* pixel, no matter how simple the scene is. Add them last. A scene that needs them to look good has a problem in light or composition.

Always allow players to turn off motion blur and depth of field.

---

## IV. Fast Enough

### Who is slow?

The CPU prepares the frame, the GPU draws it. They work side by side, and the slower one sets the pace. It is the **bottleneck**.

**Test:** draw at half the width and half the height. That is a quarter of the pixels.

- Much faster? The GPU was busy with *pixels*. Look at effects, shadows, transparent layers.
- No change? The *CPU*, or the number of vertices, is the limit. Look at draw calls, game logic, physics.

**Worked example.** CPU 9 ms, GPU 22 ms. The frame needs about 22 ms: 45 pictures per second. If you make the CPU twice as fast, you gain nothing. If you bring the GPU to 14 ms, you reach 71.

Measure first. Guesses about speed are wrong surprisingly often, and agents guess with great confidence.

### Draw less

The fastest triangle is the one that you do not draw.

- **Culling:** leave out what is outside the view (*frustum culling*) or behind a wall (*occlusion culling*).
- **Level of detail** (LOD): use simpler meshes far away. A tree with 20,000 triangles near you can be 200 at a hundred metres. Newer engines choose small groups of triangles by themselves.
- **Fewer draw calls:** each order from CPU to GPU has a cost. Join things with the same material, or draw many copies with one order (**instancing**).
- **Fewer layers of glass and smoke.** Transparent things cannot use the depth buffer in the normal way. They must be drawn from back to front, and each layer costs again. This is **overdraw**.

**Example.** 5,000 trees as single orders: 5,000 draw calls. With instancing and three kinds of trees: about 3 for each level of detail.

### Memory

A picture of 4096 × 4096 pixels with 4 bytes per pixel needs 64 MiB, or about 85 with mipmaps. A material with four such pictures needs 341. Twenty materials fill nearly 7 GiB, and many graphics cards have 8.

What to do:

- **Compress** in a format that the GPU can read directly. One byte per pixel is common, a quarter of the size.
- **Give size by use.** The hero's face gets 2048, the bucket 256.
- **Share** materials between objects.
- **Stream:** load what is near and drop what is far.

On phones and in browsers, the limit is much lower, and the download counts too. Three seconds of loading may cost you more players than a softer wall.

---

## V. Choosing a Look

### Technique follows style

You do not need the newest method. You need the ones that your style asks for.

| Style | Needs | Does not need |
|---|---|---|
| **1986 pixel scene** | exact pixels, small palette | light, shadow, PBR |
| **1991 painted scene** | big hand-made pictures, layers | 3D light; perhaps a soft shadow under the hero |
| **Flat 3D** | clean shapes, one sun, good colour | detailed textures |
| **Cartoon 3D** | light in steps, outlines | realistic reflections |
| **Realistic 3D** | PBR, indirect light, much detail | nothing: it is the dearest choice |

Realism also grows old fastest. The realistic games of 2006 look old. The stylised ones look like themselves.

For three versions of one adventure, share the story and logic, and choose the drawing method for each version. Do not try to press one renderer into all three.

### When the picture is wrong

| You see | Name to use | Ask for |
|---|---|---|
| Two surfaces flicker through each other | z-fighting | move them apart; nearer far limit |
| Bright pink or black object | missing shader or texture | check materials |
| Shadow has stairs or floats | shadow map resolution, bias | adjust size and bias |
| Everything looks like plastic | roughness the same everywhere | vary roughness |
| Seams on the model | texture edges, normals | check the UV map and normals |
| Objects vanish at the edge | culling with a wrong size | correct the bounds |
| Washed-out colours | wrong colour space | check sRGB and linear settings |

The last one is common. Colours in files are stored in a form that suits the eye, and light must be calculated with real amounts. If one step is missing, all light looks wrong.

The correct *name* is half of the repair. An agent that hears "it looks weird" guesses. One that hears "z-fighting on the carpet" acts.

---

## VI. How We Know

- **Physics of light** has been measured for centuries. Rendering uses simplified versions, and each book says where it simplifies (Akenine-Möller et al. 2018).
- **Conference courses** by the people who made the games describe new methods each year. They explain what worked for their game, on their machines.
- **Measurement.** A profiler shows the milliseconds of each step. It is the only honest answer to "is this fast?"
- **Claims from sellers** of graphics cards need independent tests.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "More triangles make a better picture." | Light, colour and composition matter more. Too many tiny triangles are only slow. |
| "Ray tracing makes a scene beautiful." | It makes light correct. A dull scene becomes a correct dull scene. |
| "Generated frames make a game respond faster." | They only look smoother. |
| "The GPU is always the problem." | The slower side sets the pace, and it is often the CPU. |
| "A photo makes a good texture." | It contains light and shadow, which stay when the lamp moves. |
| "Good graphics means realism." | Good graphics are clear, consistent and right for the game. |

---

## VIII. Open Questions

- **Will networks replace the last steps of drawing?** Systems such as DLSS 5 move in that direction. Control over the result and steadiness between frames are disputed.
- **When will path tracing be normal?** On strong machines it has begun. Phones and handhelds are far behind.
- **New ways to store scenes,** such as clouds of soft points (Gaussian splats), give photographs in 3D. Changing their light and moving them is still difficult.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz game-development.real-time-graphics` to record how you did and schedule reviews.

1. [recall] Put these in order: pixel shader, vertex shader, effects on the whole picture, choosing what to draw.
   <details><summary>Answer</summary>

   Choosing what to draw, vertex shader, pixel shader, effects on the whole picture.
   </details>

2. [apply] A pole at x = 3 is 6 units away. Where does it land on a picture plane at distance 1? And at 12 units?
   <details><summary>Answer</summary>

   At 0.5, then at 0.25.
   </details>

3. [explain] Why does a baked light fail when the player puts out the lamp?
   <details><summary>Answer</summary>

   Its effect is stored in the scene before the game and cannot change.
   </details>

4. [apply] The GPU needs 10 ms and the CPU 25 ms. You lower the resolution. What happens?
   <details><summary>Answer</summary>

   Nothing useful. The CPU is the limit, so the frame still needs 25 ms.
   </details>

5. [misconception] "With frame generation we have 120 pictures per second, so the controls are as quick as at 120." What is wrong?
   <details><summary>Answer</summary>

   The invented pictures hold no new answer to the input. They add smoothness, not response.
   </details>

6. [explain] Why is a shadow painted into a texture a fault?
   <details><summary>Answer</summary>

   When the light in the game moves, the painted shadow stays, and the surface looks wrong.
   </details>

7. [apply] How much memory do four 2048 × 2048 textures need with 1 byte per pixel, without mipmaps?
   <details><summary>Answer</summary>

   2048 × 2048 = 4 MiB each, so 16 MiB.
   </details>

8. [recall] What does culling mean?
   <details><summary>Answer</summary>

   Leaving out what cannot be seen, because it is outside the view or hidden.
   </details>

---

## Key References

- **Akenine-Möller, T., Haines, E., Hoffman, N., et al. (2018).** *Real-Time Rendering*, 4th ed. CRC Press. https://www.realtimerendering.com/
- **Gregory, J. (2026).** *Game Engine Architecture*, 4th ed., volume II, chapters 11 and 12. CRC Press.
- **SIGGRAPH (2026).** "Advances in Real-Time Rendering in Games" course. https://advances.realtimerendering.com/
- **IEEE Spectrum (2026).** Report on neural rendering and NVIDIA DLSS 5. https://spectrum.ieee.org/neural-rendering-nvidia-dlss-5
- **de Vries, J. (2020).** *Learn OpenGL: Graphics Programming.* https://learnopengl.com/
- **Pharr, M., Jakob, W., and Humphreys, G. (2023).** *Physically Based Rendering: From Theory to Implementation*, 4th ed. MIT Press. https://pbr-book.org/

---

## Glossary

| Term | Definition |
|------|------------|
| **Mesh** | A surface made of triangles. |
| **Vertex** | A corner of a triangle, with its data. |
| **View frustum** | The cut-off pyramid of the world that the camera sees. |
| **Rasterization** | Finding which pixels each triangle covers. |
| **Shaders** | Small programs that run on the GPU. |
| **Depth buffer** | A store of the nearest distance for each pixel. |
| **Matrix** | A table of numbers that changes the viewpoint of points. |
| **Diffuse** | Light that leaves a surface in all directions. |
| **Specular** | Light that bounces off a surface in one main direction. |
| **Physically based rendering** | Describing a surface by what it is, so that it looks right in any light. |
| **Normal map** | A picture that changes the direction each pixel seems to face. |
| **Shadow map** | Distances seen from a lamp, used to find shadows. |
| **Baking** | Calculating light before the game runs and storing it. |
| **Ray tracing** | Finding what each pixel sees by following lines. |
| **Path tracing** | Averaging many random paths of light. |
| **Aliasing** | Stairs and sparkle from too few samples. |
| **Mipmaps** | Smaller copies of a texture for use at a distance. |
| **Upscaling** | Drawing a small picture and enlarging it. |
| **Frame generation** | Inventing pictures between two that were drawn. |
| **Bottleneck** | The slowest part, which sets the pace. |
| **Culling** | Leaving out what cannot be seen. |
| **Level of detail** | Using simpler meshes at a distance. |
| **Instancing** | Drawing many copies with one order. |
| **Overdraw** | Drawing the same pixel several times. |
