## Why

wyn asked how profiles and goals work together, and whether a learner can aim at several "masteries of meaningful chunks of knowledge" at once. Today the app has:

- **Goals** (19, written in `library/goals/`): an ordered path of topics. One goal at a time drives Today. A learner cannot build their own goal; they can only turn topics off.
- **Map profiles** (4: Foundations, AI builder, Well-rounded, Everything): a depth for each field of the knowledge map. One profile at a time, shown only on the Knowledge screen.

Nothing links the two. A learner who finishes a goal gets "Goal complete" and must find the next one alone. There is no way to say "I want to master investing", which is five goals together.

## What Changes

A three-level model, each level with one job:

| Level | What it is | Time | Example |
|---|---|---|---|
| **Mastery** (new) | A named set of goals that together give full command of one chunk of knowledge | months to years | Investing professional = equities, bonds, derivatives, Series 7/65, portfolio goals |
| **Goal** | An ordered path of topics | weeks | Understand bonds and fixed income |
| **Topic** | One primer in bites | days | Bond pricing |

- **Masteries in the library** (`library/masteries/*.yaml`): id, title, description, and an ordered list of goal ids. First set: Foundations, Investing professional, Electrical (engineering + trade), AI builder, History, Well-rounded.
- **Each mastery has its own set of goals**, and one goal can be in several masteries (Learn the foundations is in Well-rounded and AI builder). A learner can also **make a mastery** from any goals they pick.
- **Presets based on outside standards** (wyn said ok): each library mastery names the body of knowledge it follows (for example FINRA and NASAA exam outlines, NEC, ACM/IEEE CS2023) and maps its sections to topics, so a finished mastery means the syllabus is covered. Gaps show and become new content.
- **A learner picks several masteries** (their aims), on a new **Masteries** screen (More > Masteries). Each shows goals done of total, and the next goal.
- **Still one goal at a time.** Today follows one goal (focus). When a goal is complete, Today suggests the next goal from the learner's masteries, with one tap to set it.
- **Breadth reminder follows the masteries.** The Build your foundations card on Today (PR 42) becomes a reminder from the learner's masteries: the next topic from a mastery that is not the current goal, taking turns between masteries. With no masteries chosen, it stays as now (foundations).
- **Target level per mastery** (wyn said yes): "Investing to intermediate" leaves the advanced topics as "to go deeper" in progress, reminders and suggestions.
- **Own goals.** A learner can make a goal by picking topics on the Topics screen ("Make a goal from these"). The app adds the missing prerequisites in order, as for library goals. Own goals are stored per learner and can join an own mastery.
- **Map profiles stay as the Knowledge screen's lens** (how wide the map view is). The profile picker moves under a "Map view" label so it does not read as a second goal.

Who: every learner (owner and invited friends).

## Out of scope

- Shared or published learner-made masteries and goals.
- Deadlines, streaks or weekly quotas.
- Changing what a goal's path is (prerequisite ordering stays as it is).

## Impact

- library: new `library/masteries/`; substrate loader + schema + test that every goal id exists.
- packages/learner: `masteries` and `own_goals` in learner state; next-goal and reminder rules.
- packages/web: Masteries screen, Today suggestions and reminder, Topics "Make a goal", Knowledge "Map view" label.
- Guide: new masteries page; getting-started and finding-topics updates.
