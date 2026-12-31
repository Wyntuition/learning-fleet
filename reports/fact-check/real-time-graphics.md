# Fact check: Real-Time Graphics
Checked: 2026-12-31 by agent:fact-checker · File: library/game-development/real-time-graphics.md
Summary: 1 fixed · 3 left for a person

Scope: written and checked in the same pass. The IEEE Spectrum report on DLSS 5 and the SIGGRAPH 2026 course page were read. Sums recomputed: ray count (373 million), mipmaps (1/3), texture memory (64, 85, 341 MiB), frame rates. Crossref could not be reached, so book and paper records were not matched automatically.

## Fixes to check by hand
- Generated frames: the reason is now that they hold no new game state, not that input is read only for drawn frames.

## Not verified
- Akenine-Moller et al. (2018) and Gregory (2026) were not opened. Pipeline, shadow map and material facts are standard knowledge.
- Mesh and tree triangle numbers are examples.
- The state of path tracing on phones and handhelds is a general judgment.
