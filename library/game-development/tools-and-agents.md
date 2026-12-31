---
type: concept-primer
title: Game Tools and AI Agents
status: review
node: game-development.tools-and-agents
written: 2026-12-28
review_interval_months: 6
reviews:
  - date: 2026-12-29
    by: agent:fact-checker
    scope: facts
    notes: Checked figures against sources read online and recomputed all sums; same
      pass as writing. 4 fixed, 6 left for a person; see
      reports/fact-check/tools-and-agents.md.
---

# Game Tools and AI Agents

AI agents can now open Blender, Unity, Unreal or a browser project and do much of the work that once took months to learn. So you do not need to know where each button is. You do need to know what each kind of tool is for, which one fits your game, what an agent can be trusted with, and how to check the result. This primer covers those four things. It has no tutorials, and it is the only topic on this shelf that is about products. Prices, versions and test scores here were read in December 2026 and will change.

Sister primers: [How Games Work](how-games-work.md), [Inside a Running Game: Loop, Time and State](game-loop-and-state.md), [Prototyping and Playtesting](prototyping-and-playtesting.md), [3D Models, Sprites and Animation](models-and-animation.md), [Scope, Production and Release](production-and-release.md)

---

## I. How a Game Is Put Together

### Two kinds of tool

A game needs two kinds of tool. An **art tool** makes the things you see and hear: models, pictures, animation, sound. A **game engine** runs the game: it reads the player's input, applies the rules, moves things, draws each frame and plays sounds.

Blender is an art tool. You can make a whole city in it, but nobody can play that city until an engine loads it. Unity and Godot are engines. You can place simple boxes in them, but you would not sculpt a face there.

Most questions of the form "should I use Blender or Godot?" come from mixing up the two. The usual answer is both: one makes the parts, the other makes them into a game.

### From art to game

The path from an art tool to a running game is the **asset pipeline**. An **asset** is any file that the game uses: a model, a picture, a sound, a level.

```mermaid
flowchart TD
  A["Make<br/>model, picture, sound"] --> B["Export<br/>to an exchange format"]
  B --> C["Import<br/>into the engine"]
  C --> D["Place and connect<br/>scene, rules, collision"]
  D --> E["Build<br/>for web, PC or phone"]
  E --> F["Play and judge"]
  F -->|"fix the source, not the copy"| A
```

For 3D, the common exchange format is **glTF**, an open standard for models with their materials and animation. The Godot manual recommends it (Godot 2026). An open format matters because it lets you change engine later and keep the art.

Two rules prevent most pipeline trouble. Fix a fault in the source file and export again, never in the imported copy. And agree on one scale and one "up" direction at the start, or every model will arrive giant, tiny or on its side.

### What an engine gives you

A game engine is a set of parts that nearly every game needs (Gregory 2026):

- a **renderer** that draws the scene
- a physics system that moves things and finds collisions
- input from keyboard, touch and gamepad
- animation, audio and user interface
- a way to store scenes and load them
- an **editor**, where you place things and see them
- export to different machines

Without an engine, you or your agent must supply each part. This is the real trade. An engine gives you more on day one and asks you to work in its way. A small library gives you freedom and a longer list of things to build.

---

## II. What the Tools Are

### Art tools

| Tool | What it is | Use it for |
|---|---|---|
| **Blender** | Free, open 3D suite: modelling, sculpting, animation, rendering | Nearly all 3D work for a small team, and 3D scenes turned into 2D pictures |
| **Aseprite** or **Pixelorama** | Pixel art editors with palettes and frame-by-frame animation | Sprites and pixel backgrounds |
| **Maya** | Paid 3D suite, common in large studios | Character animation in a team that already uses it |
| **Houdini** | Paid tool that builds things from rules | Effects, and large worlds made by procedure |
| **Substance 3D** tools | Paid tools for surface materials | Detailed realistic textures |

For one person or a small team, start with Blender, and add a pixel art editor if the game has pixel art. Use the paid tools only when you can name the job that Blender does badly for you.

Blender can also serve 2D games. You can model a room once, render it from a fixed camera, reduce the colours, and repaint the details by hand. The perspective is then right in every room.

### Game engines

| Engine | What it is | Strong at | Main limit |
|---|---|---|---|
| **Godot** | Free, open-source engine for 2D and 3D | 2D, small and medium 3D, no fees | Fewer ready-made parts, and only its simplest renderer in the browser |
| **Unity** | Commercial engine for 2D and 3D | Phones, a very large store of add-ons, many platforms | One company sets the price and the rules |
| **Unreal** | Commercial engine for high-end 3D | Realistic light, large detailed worlds | Heavy for small or 2D games |
| **GameMaker** | Commercial 2D engine | Fast 2D action games | Not made for 3D |

All four can make a good game. The choice rarely decides if a game is good. It does decide what is easy, what it costs, and where the game can run.

Godot keeps scenes and scripts as readable text files. This helps an agent, because it can read and change the project without the editor, and you can see each change in version control.

### Libraries for the web

**three.js** is a JavaScript library that draws 3D graphics in a web page. You give it a scene, a camera and a renderer, and it draws the picture (Eck). It is *not* a game engine. It can play sounds, also from a place in the scene. But it has no complete physics, no level editor and no rules for game objects. You add a physics library and your own game rules.

So why use it?

- The game opens from a link. The player installs nothing.
- Everything is code, which suits an agent. There is no editor window to operate.
- It is small, so you control the whole design.

Similar names: **Babylon.js** is a web 3D library with more engine parts included. **Phaser** is a framework for 2D web games.

Below all of these sit WebGL and the newer **WebGPU**, the browser's doors to the graphics chip. three.js has a renderer for WebGPU that falls back to WebGL 2 when a device lacks it (three.js 2026). You seldom touch this layer yourself.

### Tools for one kind of game

Some tools do one genre and do it fast, because the hard parts are ready.

| Tool | Genre | What is ready |
|---|---|---|
| **Ren'Py** | visual novels | dialogue, choices, saving |
| **RPG Maker** | classic Japanese-style role-playing | maps, fights, sample art |
| **Adventure Game Studio** | classic 2D point-and-click | rooms, inventory, talk |
| **Popochiu** (add-on for Godot) | 2D point-and-click | rooms, inventory, talk |
| **Adventure Creator** (add-on for Unity) | 2D and 3D adventures | the same, in 3D too |

The trade is always the same. You go fast while your game fits the genre, and slowly when it does not. Before you choose one, list the two strangest features of your game and ask if the tool can do them.

---

## III. Choosing

### Choose by the game

Start from the game and not from the tool. Answer four questions in this order:

1. **Where will people play?** "From a link, at once" points to the web. Phone stores point to Unity or Godot. Games consoles rule out some tools.
2. **What does it look like?** 2D, stylized 3D, or very realistic 3D.
3. **Is it a genre with a ready tool?** If so, start there.
4. **What must be cheap?** Money, time, or the freedom to change later.

| Your game | Engine or library | Art tool |
|---|---|---|
| Small 3D game that opens from a link | three.js | Blender |
| 2D platform or action game | Godot or GameMaker | Pixel art editor |
| Point-and-click with a 1990s look | Godot with Popochiu, or Adventure Game Studio | Blender for layout, then a pixel art editor |
| Stylized 3D adventure | Godot, or Unity with Adventure Creator | Blender |
| Very realistic 3D | Unreal | Blender or Maya |
| Visual novel | Ren'Py | Any drawing tool |
| Phone game | Unity or Godot | Blender or a pixel art editor |

These rows are judgments for one person or a small team, not measured facts.

### Test the choice with a slice

Tables cannot tell you what will be hard in *your* game. A small test can. Build one **vertical slice**: a few minutes of the game with every layer present, such as real art for one room, one puzzle, sound, saving and a build that runs on the target device.

**Worked example.** You plan a 3D adventure and lean toward Godot. The risk is that you must build the inventory and dialogue controls yourself.

1. Build one room with one object to pick up, one person to talk to, and one locked door.
2. Set a limit before you start: for example, one week.
3. At the limit, ask: did the controls work? Is it pleasant? What did the agent get wrong again and again?
4. If the controls are still poor, build the same room in Unity with Adventure Creator and compare.

The Blender models work in both, so the cost of the change is small now. After forty rooms it would be very large. Test the riskiest part first, and test it while it is cheap to be wrong.

### Cost and lock-in

Three kinds of cost matter: a fee for each person, a share of income, and the price of leaving.

| Tool | Terms, December 2026 |
|---|---|
| Godot, Blender | Free, with no share of income |
| Unity | Free below $200,000 of yearly revenue, then $2,310 for each person each year |
| Unreal | Free, then 5% of what a game earns above its first $1 million |

**Worked example.** A game earns $1.5 million in its life. With Unreal, the **royalty** is 5% of the $500,000 above the limit: $25,000. A team of three on Unity's paid plan pays 3 × $2,310 = $6,930 each year. For most first games, neither limit is reached, so price should not decide.

**Lock-in** is the work that you lose if you change tools. Art in open formats moves well. Game rules written as plain code move partly. Scenes, visual scripts and store add-ons hardly move. To keep lock-in low, hold the story, dialogue, items and numbers in plain text files outside the engine's own formats.

---

## IV. Working with Agents

### How an agent drives a tool

An agent can control a tool in three ways:

1. **Files.** It writes code and scene files. This works best where the project is text, as in three.js and Godot.
2. **Command line.** It runs the build, the tests and the game itself without a window.
3. **A live connection.** The **Model Context Protocol** (MCP) is an open standard that lets an agent ask a running program about its state and give it commands.

In 2026 the main tools gained official live connections. Blender's developers released an MCP server in April (Classmethod 2026). Unity has one in the beta of its AI tools (Unity 2026). Unreal Engine 5.8 shipped with an MCP plugin in June (Epic Games 2026). For Godot, community servers exist.

A live connection has a risk. The Blender server runs code that the model wrote, and its own documentation warns that nothing guards your data from removal or from being sent elsewhere. Keep the project in version control, work on a copy, and do not give the agent a machine that holds private files.

### What agents do well and badly

Researchers now test agents by asking for whole games. Four benchmarks from 2026 agree on the shape of the result:

| Benchmark | Task | Result |
|---|---|---|
| GameCraft-Bench (June) | 140 tasks in Godot | Best agent scored 41%. Core mechanics scored highest, art and presentation lowest |
| SWE-Game (September) | 247 tasks from 41 Godot games | Best agent scored 50 to 60 out of 100 when building games, and 83 when repairing bugs |
| CEGame-Bench (October) | 50 games, 5 engines | Only 16% of runs could be played to the ending |
| 3AGameFactory (December) | Large games in stages | Best agent's builds ran without observed bugs, but it scored 70 out of 100 for complete mechanics |

So agents are strong at parts and weak at wholes. They write a jump, a menu or a door quickly. They often miss that a goal cannot be reached, that a rule contradicts the scene, or that the view is cropped.

Two findings help you. Looking at rendered screens helped agents debug (GameCraft-Bench). And a routine of playtest, compare, repair and test again raised scores for hard games by 14 to 24 points (CEGame-Bench). The scores will rise with new models. The gap between "it runs" and "it is complete and good" is the part to watch.

### What stays your job

An agent has no stake in whether the game is worth playing. These decisions stay with you:

- **The experience goal.** What should the player feel, and what is left out?
- **Taste.** Which of five working jumps feels right? Is the joke funny? Do these pictures belong to one world?
- **Scope.** Agents make it cheap to add things. Cheap parts still cost the player's attention, and each one must be tested with the others.
- **Truth from players.** An agent can check that a level can be finished. Watch real people to learn if they want to finish it.
- **Responsibility.** Rights, safety, honesty with buyers, and the effect on players.

To decide well you need concepts and not menus. If you know what a fixed time step is, you can say "the jump height changes with the frame rate; move physics to a fixed step". If you do not, you can only say "the jump feels strange sometimes". That is why the rest of this shelf teaches ideas.

### The directing loop

Work with an agent in short cycles. Each cycle has one question and ends with you playing the game.

```mermaid
flowchart TD
  A["Brief<br/>goal, rules, numbers, test"] --> B["Agent builds<br/>one part"]
  B --> C["Agent checks<br/>runs it, looks,<br/>plays it"]
  C --> D["You play<br/>is it right? is it good?"]
  D -->|"wrong"| E["Say what<br/>you saw and<br/>expected"]
  E --> B
  D -->|"good"| F["Save it,<br/>go on"]
  F --> A
```

**Worked example of feedback.**

- *Weak:* "The jump is bad. Make it better."
- *Strong:* "When I press jump just after I leave the edge, nothing happens. I expected a jump. Allow a jump for 0.1 seconds after the character leaves the ground, and do not change the jump height."

The strong version names the situation, the expected result, a number, and what must not change.

Ask the agent for proof with each part: a short recording, a screenshot of each screen, and a test that plays from start to end. Save a version after each good step, so that a bad step costs minutes.

### Generated assets

Agents and generators can make pictures, models, sound and voices. Three checks apply to each one:

1. **Does it fit?** A set of good pictures in ten styles looks worse than plain pictures in one style. Write a short style guide (palette, light direction, outline, level of detail) and give it to the agent every time.
2. **Does it work?** A model can look right and still have too many polygons, a broken skeleton or missing textures. In the 3AGameFactory tests, weaker agents left placeholders in place or bound skeletons wrongly.
3. **May you use it?** See the next section.

A practical order is: plain boxes first, then one finished sample that sets the style, then the rest in batches that you compare with the sample.

---

## V. Rights and Honesty

### Who owns what an agent makes

In the United States, copyright protects human authorship. The US Copyright Office concluded in January 2025 that a prompt alone does not make a person the author of what an AI produces. Protection can cover the human parts: work that you made and that can be seen in the result, your selection and arrangement, and your changes (US Copyright Office 2025).

For a game, this means that others may be free to copy a picture that came straight from a prompt. Your story, your design as you wrote it down, your edited art and the arrangement of the whole are on firmer ground. Keep your sketches and versions as a record. Other countries have different rules, and this primer is not legal advice.

### Disclosure

**Disclosure** means that you tell buyers how AI was used. Steam, the largest PC store, reworded its rules in January 2026 (PC Gamer 2026). They cover two cases:

- **Pre-generated:** AI content that ships with the game and that players see or hear, or that is in the marketing. You must declare it.
- **Live-generated:** content that AI makes while the game runs. You must declare it, and also explain what stops it from making illegal content.

AI tools that only help you work, such as a coding assistant, are not the focus of the form.

Expect mixed reactions. In a survey of more than 2,600 game workers in late 2026, 40% said that they use generative AI in their job (GamingOnLinux 2026). In the same survey, 55% said that it has a negative effect on the industry (PC Gamer, November 2026). Many players feel strongly too. Honesty costs less than being found out.

---

## VI. How We Know

- **Benchmarks** give agents the same tasks and score the results. In CEGame-Bench, a game counts only if it can be played with real inputs, and reference games built by engineers with coding agents scored 96 out of 100. So the tasks are possible, and the low agent scores mean something.
- **Benchmarks have limits.** The tasks are small and each has a clear answer. They measure completeness better than quality or fun. All four are recent preprints.
- **Vendor pages** (Unity, Epic) are good evidence of what exists and weak evidence of how well it works.
- **Surveys** of game workers show what people say they do. The people who answer choose to answer.
- **The tool advice** in sections II and III is judgment from published features and prices. No study compares engines by the quality of the games made in them.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Blender can replace a game engine." | Blender makes assets. An engine or library must run the game. |
| "three.js is a game engine." | It draws 3D in a browser. Physics and game rules must be added. |
| "The most powerful engine is the best choice." | Power that you do not use is weight: longer builds, larger files, more to go wrong. |
| "Agents can do it all, so I need no knowledge." | They need goals, limits and a judge. You cannot judge what you cannot name. |
| "It runs, so it is finished." | In CEGame-Bench, agents earned most of the points for a working build, but only 16% of runs could be played to the end. |
| "I wrote the prompt, so I own the picture." | In the US, a prompt alone does not give you copyright. |

---

## VIII. Open Questions

- **How fast will the gap close?** Scores rise with each model. Nobody knows if whole-game quality follows the same curve as single parts.
- **Will engines matter less?** If agents write everything, light code-only tools could win. Or engines could win because they hold solved problems. In CEGame-Bench, different engines ranked the same agents differently, so there is no clear answer.
- **What happens to learning?** People used to learn design by building slowly by hand. It is not known how taste develops when building is fast.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz game-development.tools-and-agents` to record how you did and schedule reviews.

1. [explain] Why is "Blender or Godot?" usually the wrong question?
   <details><summary>Answer</summary>

   They are different kinds of tool. Blender is an art tool that makes assets, and Godot is an engine that runs the game. Most games need both.
   </details>

2. [recall] What must you add to three.js to make a game?
   <details><summary>Answer</summary>

   A physics library and your own game rules. three.js draws the 3D scene and can play sounds, but it has no complete physics.
   </details>

3. [apply] You want a small 3D game that people open from a link on their phone. Which tools does the table suggest, and why?
   <details><summary>Answer</summary>

   three.js with Blender. A web page needs no installation, and the project is all code, which suits an agent.
   </details>

4. [apply] A game made with Unreal earns $1.2 million in its life. What is the standard royalty?
   <details><summary>Answer</summary>

   5% of the $200,000 above the first $1 million: $10,000.
   </details>

5. [explain] What did the 2026 benchmarks show about parts and wholes?
   <details><summary>Answer</summary>

   Agents build single mechanics well but often fail to make a complete game. In CEGame-Bench only 16% of runs could be played to the ending.
   </details>

6. [apply] Improve this feedback to an agent: "The door is broken."
   <details><summary>Answer</summary>

   Say what you saw, what you expected and where. For example: "In the hall, after I enter the right code, the chime plays but the door stays shut. It should open in under one second. Do not change the code puzzle."
   </details>

7. [misconception] "The agent made the art from my prompt, so nobody can copy it." What is wrong?
   <details><summary>Answer</summary>

   The US Copyright Office concluded that a prompt alone does not make you the author. Protection covers the human parts, such as your changes and arrangement.
   </details>

8. [explain] Why should you build a vertical slice before you commit to an engine?
   <details><summary>Answer</summary>

   It shows what is hard in your own game while a change is still cheap. After many rooms, a change of engine costs far more.
   </details>

---

## Key References

**Agents and games**

- **Luo, T., Wang, R., Bi, J., et al. (2026).** "GameCraft-Bench: Can Agents Build Playable Games End-to-End in a Real Game Engine?" https://arxiv.org/abs/2606.17861
- **Chen, X., Wei, L., Wang, J., et al. (2026).** "SWE-Game: Can Coding Agents Build the Games We Want?" https://arxiv.org/abs/2609.33678
- **Dong, Z., Wang, Y., Bian, H., et al. (2026).** "From Code to Playable Systems: CEGame-Bench for Long-Horizon Game Creation Agents." https://arxiv.org/abs/2610.26098
- **Yang, Y., et al. (2026).** "3AGameFactory-GameBench: A Benchmark for Evaluating LLMs' Real-World Game Development Capabilities." https://arxiv.org/abs/2612.01413
- **Unity (2026).** "MCP servers in game development explained." June 8, 2026. https://unity.com/blog/mcp-servers-game-development
- **Epic Games (2026).** "Unreal Engine 5.8 Released." June 17, 2026. https://forums.unrealengine.com/t/unreal-engine-5-8-released/2729274
- **Classmethod (2026).** Hands-on report on the official Blender connector, April 30, 2026. https://dev.classmethod.jp/en/articles/claude-blender-connector-desktop-and-code/

**Tools and prices**

- **Gregory, J. (2026).** *Game Engine Architecture*, 4th ed., 2 volumes. CRC Press.
- **Eck, D. J.** *Introduction to Computer Graphics*, section 5.1, "Three.js Basics". https://math.hws.edu/graphicsbook/c5/s1.html
- **three.js (2026).** Manual: "WebGPURenderer". https://threejs.org/manual/en/webgpurenderer
- **Godot (2026).** Manual: "Available 3D formats". https://docs.godotengine.org/en/4.7/tutorials/assets_pipeline/importing_3d_scenes/available_formats.html
- **Ocean View Games (2026).** "Unity vs Godot vs Unreal", reviewed September 2026. https://oceanviewgames.co.uk/blog/posts/unity-vs-godot-vs-unreal-2026
- **GamingOnLinux (2026).** On the Unreal Engine 5.9 licence, December 11, 2026. https://www.gamingonlinux.com/2026/12/epic-games-get-more-generous-with-the-new-unreal-engine-5-9-eula/

**Rights, disclosure and opinion**

- **US Copyright Office (2025).** *Copyright and Artificial Intelligence, Part 2: Copyrightability.* January 29, 2025. https://copyright.gov/newsnet/2025/1060.html
- **PC Gamer (2026).** On Steam's AI disclosure form, January 16, 2026. https://www.pcgamer.com/software/ai/steam-updates-ai-disclosure-form-to-specify-that-its-focused-on-ai-generated-content-that-is-consumed-by-players-not-efficiency-tools-used-behind-the-scenes/
- **GamingOnLinux (2026).** On the GDC survey of November 2026. https://www.gamingonlinux.com/2026/11/gdc-november-2026-survey-shows-40-percent-of-developers-using-generative-ai/
- **PC Gamer (November 2026).** On the same survey: 40% use generative AI, and 55% see a negative effect. November 14, 2026. https://pcgamer.com/software/ai/40-percent-of-game-developers-use-generative-ai-according-to-a-new-report-but-more-than-half-reckon-the-technology-has-a-negative-impact-on-the-games-industry

---

## Glossary

| Term | Definition |
|------|------------|
| **Art tool** | A program that makes the things you see and hear in a game. |
| **Game engine** | Software that runs a game: input, rules, motion, drawing and sound. |
| **Asset** | Any file that the game uses, such as a model, picture or sound. |
| **Asset pipeline** | The path from an art tool to the running game. |
| **glTF** | An open exchange format for 3D models, materials and animation. |
| **Renderer** | The part that draws the scene. |
| **Editor** | The part of an engine where you place things and see them. |
| **Blender** | A free, open 3D art tool. |
| **Godot** | A free, open-source engine for 2D and 3D games. |
| **Unity** | A commercial engine for 2D and 3D, strong on phones. |
| **Unreal** | A commercial engine for realistic, large 3D games. |
| **three.js** | A JavaScript library that draws 3D graphics in a web page. |
| **WebGPU** | A modern way for a web page to use the graphics chip. |
| **Vertical slice** | A few minutes of the game with every layer present. |
| **Royalty** | A share of a game's income paid to the engine's owner. |
| **Lock-in** | The work that you lose if you change tools. |
| **Model Context Protocol** | An open standard that lets an agent query and command a running program. |
| **Pre-generated** | AI content made before release and shipped with the game. |
| **Live-generated** | Content that AI makes while the game runs. |
| **Disclosure** | Telling buyers how AI was used in a game. |
