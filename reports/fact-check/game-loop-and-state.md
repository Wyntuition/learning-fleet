# Fact check: Inside a Running Game: Loop, Time and State
Checked: 2026-12-28 by agent:fact-checker · File: library/game-development/game-loop-and-state.md
Summary: 1 fixed · 5 left for a person

Scope: written and checked in the same pass. All sums recomputed: frame budgets, delta time (0.1 m and 0.042 m), fall distance 5 x (1 + dt) for speed-first updates, the four accumulator rows, alpha, the delay total and 1000/22. Fiedler 2004, Nystrom's Game Loop chapter, both 2026 Tokey et al. studies and Tasnim and Zhao 2026 were read at their sources (frame rate plateau near 90 fps, 500 fps, 44 and 31 players, 75/150/50 ms, 36/66/110 fps). Crossref could not be reached, so book and paper records were not matched automatically.

## Fixes to check by hand
- 'Thousands of times faster' for tests without a screen now says 'much faster', because no source gave a number.

## Not verified
- The input delay table uses round numbers for illustration, not measurements.
- Gregory (2026) was not opened. Only the publisher's contents list was read.
- Nystrom's State, Component and Event Queue chapters are cited from general knowledge.
- The statement that generated frames do not reduce input delay is general knowledge, with no source cited.
- The symptoms table lists likely causes from practice.
