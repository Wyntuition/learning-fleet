---
type: index
title: Game Development
status: review
written: 2026-12-28
reviews: []
---
# Game Development

How games are designed and made: rules and play, levels, puzzles and story, the loop, physics and graphics under every engine, art, sound and release.

AI agents can now do much of the work inside Blender, three.js, Unity, Godot and similar tools. So this shelf does not teach how to use one tool. [Game Tools and AI Agents](tools-and-agents.md) says what each tool is and what to use it for. Every other topic teaches ideas that hold in any engine, so that you can decide what to build, tell an agent clearly, and judge the result.

The [Game Development Reading Plan](reading-plan.md) lists the books, papers and talks behind each topic.

Each topic is a **concept primer**: the big ideas, how we know them, what people commonly get wrong, and what is still open.

---

## Topics

### Tier 1 · Design Foundations

| # | Primer | Level | What it covers |
|---|--------|-------|----------------|
| 1 | [How Games Work](how-games-work.md) | intro | Rules, choices, loops, feedback and chance: how a small set of rules becomes an experience, and how to take any game apart. |
| 2 | [Game Tools and AI Agents](tools-and-agents.md) | intro | What Blender, three.js, Unity, Godot, Unreal and similar tools are, which one to use for what, what agents can do with them, and what stays your job. |
| 3 | [Why People Play](player-motivation.md) | intro | Motivation, challenge, learning, curiosity and attention: what research supports about why games hold people, and where the popular theories are weak. |
| 4 | [Prototyping and Playtesting](prototyping-and-playtesting.md) | intro | Find the fun early: paper and digital prototypes, testing one question at a time, watching players, and turning what you see into changes. |

### Tier 2 · Gameplay and Content

| # | Primer | Level | What it covers |
|---|--------|-------|----------------|
| 5 | [Mechanics, Systems and Balance](mechanics-and-balance.md) | intermediate | Economies, progression, difficulty curves, probability and spreadsheets: how to tune a system of rules so that choices stay interesting. |
| 6 | [Game Feel: Controls, Camera and Feedback](game-feel.md) | intermediate | Why one jump feels good and another does not: response, movement curves, forgiveness, camera, and feedback that informs instead of only decorating. |
| 7 | [Level Design and Pacing](level-design.md) | intermediate | Space as a teacher: guiding the eye, teaching a mechanic without text, pacing tension and rest, and building from a grey-box layout. |
| 8 | [Puzzles and Adventure Games](puzzles-and-adventure-games.md) | intermediate | Puzzle dependency charts, fair clues, inventory, verbs and dialogue puzzles, hints and dead ends, from the text parser to modern 3D adventures. |
| 9 | [Story, Characters and Dialogue](story-and-characters.md) | intermediate | How stories work when the player acts: branching and its cost, environmental storytelling, quests, dialogue, and matching the story to the rules. |
| 10 | [Interface, Onboarding and Accessibility](interface-and-accessibility.md) | intermediate | Menus, status displays, tutorials, controls on touch and gamepad, and options that let more people play. |

### Tier 3 · The Technology Underneath

| # | Primer | Level | What it covers |
|---|--------|-------|----------------|
| 11 | [Inside a Running Game: Loop, Time and State](game-loop-and-state.md) | intermediate | The ideas under every engine: the game loop, frame budgets, fixed time steps, state machines, objects and components, input delay, saving and determinism. |
| 12 | [Motion, Collision and Physics](motion-and-physics.md) | intermediate | Vectors, transforms, velocity and forces, collision shapes, rigid bodies, and when to fake physics because the real thing plays badly. |
| 13 | [Real-Time Graphics](real-time-graphics.md) | intermediate | How a frame is drawn: meshes, cameras, the GPU pipeline, shaders, light and materials, ray tracing and upscaling, and what each one costs. |
| 14 | [Game AI and Generated Worlds](game-ai-and-generation.md) | intermediate | Pathfinding, behaviour trees and planning for characters, procedural generation for worlds, and where language models fit in a running game. |
| 15 | [Multiplayer and Networked Games](multiplayer.md) | advanced | Servers, latency, prediction and rollback, cheating, and the design of play between people. |

### Tier 4 · Art, Sound and Release

| # | Primer | Level | What it covers |
|---|--------|-------|----------------|
| 16 | [Art Direction and Visual Style](art-direction.md) | intro | Choosing one look and keeping to it: shape, value, colour, readability, pixel art and limited palettes, stylized and realistic 3D. |
| 17 | [3D Models, Sprites and Animation](models-and-animation.md) | intermediate | What makes an asset usable in a game: topology, UVs, textures, rigs, sprite sheets, animation principles and blending, and how to check what an agent made. |
| 18 | [Game Audio and Music](game-audio.md) | intermediate | Sound as feedback, space and mood: effects, layers, mixing, music that follows play, and voices. |
| 19 | [Scope, Production and Release](production-and-release.md) | intermediate | From idea to a finished game: scope, vertical slice, milestones, testing, performance targets, store pages, launch and updates. |
| 20 | [Business, Law and Ethics of Games](business-and-ethics.md) | intermediate | How games earn money, who owns what, age ratings and loot box rules, AI disclosure, players' data, and design that respects people. |

---

## Reading Order

Start with **How Games Work**, then **Game Tools and AI Agents**. Then follow your interest:

- **Adventure games:** Prototyping and Playtesting → Puzzles and Adventure Games → Story, Characters and Dialogue → Art Direction and Visual Style.
- **Action games:** Why People Play → Inside a Running Game → Game Feel → Motion, Collision and Physics → Level Design and Pacing.
- **Worlds and art:** Art Direction and Visual Style → Real-Time Graphics → 3D Models, Sprites and Animation → Game Audio and Music.
- **Finishing a game:** Prototyping and Playtesting → Scope, Production and Release → Business, Law and Ethics of Games.
