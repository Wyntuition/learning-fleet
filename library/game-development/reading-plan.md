---
type: design-note
title: Game Development Reading Plan
status: review
written: 2026-12-28
reviews: []
---
# Game Development Reading Plan

Use this plan to write each topic's outline and primer. It lists the sources that shape the shelf, the newest first where the field moves fast. Dates come from publisher pages, paper records and conference pages read on December 28, 2026. Entries marked † are standard works listed from general knowledge; check the edition before you cite them.

## The boundary

**In:** the design of games, and the ideas under any framework: time, state, motion, light, sound, asset quality, testing, production and business.

**Out:** how to operate one engine or art tool. Agents do that work, and menus change with each version. One topic, Game Tools and AI Agents, says what the tools are and what to use for what.

**Test for a new section:** would it still be true if the learner changed engine tomorrow? If not, leave it out.

## Books that span the shelf

| Book | Use it for |
|---|---|
| Fullerton, *Game Design Workshop*, 5th ed. (CRC Press, April 2024) | The main design syllabus: formal, dramatic and dynamic elements, prototyping, playtesting, production |
| Gregory, *Game Engine Architecture*, 4th ed., 2 volumes (CRC Press, 2026) | The main technology syllabus. Volume II covers rendering, animation, collision, audio and gameplay systems |
| Barney, *Pattern Language for Game Design*, 2nd ed. (CRC Press, July 2026) | Naming and combining design patterns |
| Schell, *The Art of Game Design*, 3rd ed. (CRC Press, 2019) † | Questions ("lenses") for judging a design |
| Salen and Zimmerman, *Rules of Play* (MIT Press, 2003) † | Theory: meaningful play, systems, chance |
| Koster, *A Theory of Fun for Game Design*, 2nd ed. (O'Reilly, 2013) † | Fun as learning |
| Nystrom, *Game Programming Patterns* (2014), free at gameprogrammingpatterns.com | Loop, state, component and event patterns |

## Sources by topic

| Topic | Start with |
|---|---|
| How Games Work | Hunicke, LeBlanc and Zubek, "MDA" (2004); Fullerton ch. 2 to 5; Salen and Zimmerman † |
| Game Tools and AI Agents | GameCraft-Bench (arXiv 2606.17861), SWE-Game (2609.33678), CEGame-Bench (2610.26098), 3AGameFactory-GameBench (2612.01413), all 2026; GDC State of the Game Industry (November 2026) |
| Why People Play | Ryan, Rigby and Przybylski (2006); Tyack and Mekler, a critique from 259 papers (2024); Cutting et al., difficulty balance did not change enjoyment (2023); Kao et al., juicy feedback, n = 1,699 (CHI 2024); Fan, difficulty in Souls-like games (DiGRA 2026) |
| Prototyping and Playtesting | Fullerton ch. 6 to 11; CEGame-Bench on playtest and repair skills for agents |
| Mechanics, Systems and Balance | Schreiber and Romero, *Game Balance* (2021) †; Adams and Dormans, *Game Mechanics* (2012) †; Engelstein and Shalev, *Building Blocks of Tabletop Game Design*, 3rd ed. (July 2026) |
| Game Feel | Swink, *Game Feel* (2008) †; Kao et al. (2024); Tokey et al. on frame rate and frame time spikes (2026) |
| Level Design and Pacing | Totten, *An Architectural Approach to Level Design*, 3rd ed. (December 2026) |
| Puzzles and Adventure Games | Gilbert, "Why Adventure Games Suck" (1989) and puzzle dependency charts (2014) †; van Eunen and Sikkema, *A Practical Guide to Escape Room Design* (November 2026) |
| Story, Characters and Dialogue | Nicklin, *Writing for Games*, 2nd ed. (December 2026); Handler Miller, *Digital Storytelling*, 5th ed. (October 2026); Savant, *Quest Giving* (September 2026); Davis, *Building Fantasy Worlds* (December 2026) |
| Interface, Onboarding and Accessibility | Kinglake, *How to Build Accessible Games* (December 2026); Xbox Accessibility Guidelines; Hodent, *The Gamer's Brain* (2017) † |
| Inside a Running Game | Gregory, volume I; Nystrom; Fiedler, "Fix Your Timestep!" (2004); Tasnim and Zhao, "The Essence of Entity Component System" (SAC 2026) |
| Motion, Collision and Physics | Gregory, volume II ch. 14; Ericson, *Real-Time Collision Detection* (2005) † |
| Real-Time Graphics | Akenine-Möller et al., *Real-Time Rendering*, 4th ed. (2018); "Advances in Real-Time Rendering in Games", SIGGRAPH 2026 course; Gregory, volume II ch. 11 and 12 |
| Game AI and Generated Worlds | Roberts (ed.), *Game AI Uncovered Focus: Navigation* and *Architectures* (December 2026); Shaker, Togelius and Nelson, *Procedural Content Generation in Games* (2016) † |
| Multiplayer | Glazer and Madhav, *Multiplayer Game Programming* (2015) †; Claypool's papers on latency (WPI) |
| Art Direction and Visual Style | Stocks, *Environment and Character Concept Art* (February 2026); Dinur, *Photorealism*, 2nd ed. (May 2026) |
| 3D Models, Sprites and Animation | Lake, *Technical Animation in Video Games*, 2nd ed. (October 2026); Annand, *Animation Craft* (May 2025) |
| Game Audio and Music | Sinclair and Cardona, *Principles of Game Audio and Sound Design*, 2nd ed. (November 2026) |
| Scope, Production and Release | Fullerton ch. 12 to 15; Goh, *Data Driven Game Development* (September 2026) |
| Business, Law and Ethics | Boyd, Pyne and Kane, *Video Game Law*, 2nd ed. (September 2026); PEGI's 2026 rating changes; US Copyright Office AI report, part 2 (2025) |

## Contested claims: teach both sides

- **"Balance difficulty with skill and players enjoy the game more."** A pre-registered study with 311 players found no difference in enjoyment between easy, balanced and hard play (Cutting et al. 2023). One game, one study.
- **"More effects make a game feel better."** In a study with 1,699 players, stronger effects alone lowered motivation; feedback tied to success raised it (Kao et al. 2024).
- **"Games satisfy autonomy, competence and relatedness."** Well supported by surveys (Ryan et al. 2006), but a review of 259 papers says the theory is rarely tested (Tyack and Mekler 2024).
- **"Agents can make a whole game."** They build parts well. In 2026 benchmarks, whole games mostly fail on completeness (see the tools primer). These numbers go out of date fast.
