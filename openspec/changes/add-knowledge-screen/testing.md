# Testing: show the knowledge map in the app

## Manual walk (5 minutes, on a phone)

1. Open More > Knowledge. The profile is Foundations: 0 read, 3 ready to read, 50 in all.
2. "Learn a little next" lists How science works, Atoms bonds and reactions, and Motion forces and energy. Tap one: it opens in bites.
3. Mark it read (or finish it). Back on Knowledge, it is gone from the list and "read" is 1.
4. Pick "AI builder". AI and software topics appear; reload the page: AI builder is still chosen.
5. Turn on "Show topics outside this profile": other topics show faded.
6. Open Today: the line "AI builder: N read of M written, T in all" links to Knowledge.

## Acceptance cases

| # | Case | Expect |
|---|---|---|
| A1 | New learner | Profile Foundations |
| A2 | Saved profile was deleted from the repo | Falls back to Foundations |
| A3 | Tap a planned topic | Nothing opens; it shows as planned (dashed) |
| A4 | Linked node with no primer (science.climate) | Shown as planned, not written |
| A5 | All written topics in the profile read | "Learn a little next" says so and counts planned topics |
| A6 | 390px with touch | Page width 390; every chip at least 44px high |
