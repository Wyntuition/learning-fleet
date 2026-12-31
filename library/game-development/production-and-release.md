---
type: concept-primer
title: Scope, Production and Release
status: review
node: game-development.production-and-release
written: 2026-12-31
reviews:
  - date: 2026-12-31
    by: agent:fact-checker
    scope: facts
    notes: Checked figures against sources read online and recomputed all sums; same
      pass as writing. 0 fixed, 3 left for a person; see
      reports/fact-check/production-and-release.md.
---

# Scope, Production and Release

Most games are never finished. They do not fail because the idea was bad. They fail because it was too big, because nobody knew how much was left, and because the last tenth took half of the time. This primer is about finishing: how to choose a size, how to see the truth about your progress, how to test and repair, and how to bring the game to people. Agents make building faster. They do not make deciding faster.

Sister primers: [Game Tools and AI Agents](tools-and-agents.md), [Interface, Onboarding and Accessibility](interface-and-accessibility.md), [Prototyping and Playtesting](prototyping-and-playtesting.md), [Business, Law and Ethics of Games](business-and-ethics.md)

---

## I. Choosing a Size

### Scope is the plan

**Scope** is everything that the game must contain. It is the one number that you really control. Time, money and people are mostly given.

Write the game in one sentence, and then count: scenes, characters, puzzles, minutes of music, words. A list with numbers tells more than ten pages of vision.

**Worked example: a small adventure.**

| Part | Number | Days each | Days |
|---|---|---|---|
| Scenes | 12 | 3 | 36 |
| Characters | 6 | 4 | 24 |
| Puzzles | 15 | 2 | 30 |
| Interface, saving, menus | 1 | 15 | 15 |
| Sound and music | 1 | 12 | 12 |
| **Sum** | | | **117** |

And this is only *making*. Testing, repairing, store pages and life come on top. A common first correction is to double it.

### The smallest complete game

A **vertical slice** is a small piece of the game in full quality: one scene with final pictures, sound, a puzzle, a save. It shows whether the whole can be good, and what one piece costs.

A **minimum viable game** is the smallest version that is *complete*: start, middle, end. Not half of the big game, but a whole small one.

Order the wishes with four boxes:

- **Must:** without it there is no game.
- **Should:** it hurts to miss it.
- **Could:** nice.
- **Not this time:** written down, so that it stops asking.

If more than about 60% of the days are in *Must*, there is nothing to give away when trouble comes. Make the game smaller now.

### Three games, or one three times

Several versions of one story sound like one project with extra pictures. They are not. The story, the puzzles and the text are shared. The interface, the scenes, the tests and the release are done again.

**Worked example.** Shared work: 60 days. Work for each version: 70, 60 and 130.

- All together: 60 + 70 + 60 + 130 = 320 days.
- Only the first: 60 + 70 = 130 days.

So finish the *cheapest* one first, all the way to the shop. It tests the story when changes are still cheap, teaches you the release, and gives you the first players. Build the shared part clean: text in tables, puzzles as data, nothing about pictures inside.

---

## II. Working

### Phases

```mermaid
flowchart TD
  A["Concept: is it<br/>worth a try?"] --> B["Prototype:<br/>is it fun?"]
  B --> C["Pre-production:<br/>slice and plan"]
  C --> D["Production:<br/>make it all"]
  D --> E["Alpha: all<br/>is in"]
  E --> F["Beta: only<br/>repairs"]
  F --> G["Release"]
  G --> H["Care and<br/>patches"]
```

Each arrow is a *decision* and not a date. "Is it fun?" can be answered with no, and then you go back or stop.

- **Alpha:** you can play from start to end. Much is ugly.
- **Beta:** nothing new comes in. You only repair.

The usual error is to go into production with an open question. In production, forty scenes are built on the answer.

### Always playable

Keep the game in a state that you can start *every day*. Work in small steps, and join them often.

- **Version control** keeps every state of every file. You can go back to yesterday. It is the first tool to set up, before the first picture.
- **Automatic builds** make the finished game after each change and report when that fails.
- **A short daily check:** start, new game, first puzzle, save, load, end.

This is even more important with agents. They change many files at once and say with confidence that all is well. Give them small tasks, let them run the tests, look at each change, and keep a point to return to.

**Rule:** never go to bed with a broken game.

### Estimates and the truth

An **estimate** is a guess with a range. "Between 2 and 6 days" is honest. "3 days" is a wish.

Compare guess and fact. After ten tasks you know your own factor:

> estimated 20 days, needed 34, factor 1.7

Multiply the rest by it. 50 days left on paper are 85 in life.

A **burn-down** draws the work that is left against time. If the line is flat, new work comes in as fast as you finish old work. That is **feature creep**: each wish is small, and together they eat the year.

**Example.** 100 tasks at the start, 10 done each week, 6 new ones each week. You do not need 10 weeks, but 100 ÷ (10 − 6) = 25.

### What goes wrong

Researchers read 200 reports that developers wrote after their games, from 1997 to 2019, and counted 927 problems. Design and technical problems each made up about 11%, and problems within the team about 8%. Among the single causes named often were too few people, trouble with the working environment, poor marketing and tasks that were judged too small (Politowski et al. 2020).

Remember who writes such reports: people whose game *came out*. The others are silent.

A **risk list** helps. Write five things that could kill the project. For each: how likely, how bad, what is the first sign, and what will you do *this week*?

| Risk | First sign | This week |
|---|---|---|
| Puzzles too hard | testers ask for help | test with three people |
| Text explodes | more than 30,000 words | count each Friday |
| I lose interest | two weeks without a build | show it to a friend |

### Long nights

**Crunch** is long overtime over weeks. After a short time, tired people make more errors than they repair. It also costs health, families and good colleagues.

Crunch is mostly a scope decision that nobody made. If the date is fixed, *cut*. A game with 10 good scenes is better than one with 14 tired ones.

Working alone has its own form: no colleagues, no end of the day. Set hours. Take one full day off. Show the game to somebody every two weeks, even if it is ugly. Isolation ends more projects than lack of skill.

---

## III. Quality

### Finding faults

**Quality assurance** (QA) is planned searching for faults. A good report lets another person see the fault within a minute:

> **Title:** Hero stuck behind the table after loading
> **Steps:** 1. Stand behind the table. 2. Save. 3. Load.
> **Expected:** hero can walk. **What happens:** hero does not move.
> **How often:** 5 of 5. **Version:** 0.4.12, Windows. **Save file** attached.

Sort by harm and not by order of arrival:

| Level | Meaning | Rule |
|---|---|---|
| **A** | crash, lost save, dead end | no release |
| **B** | a part does not work | repair before release |
| **C** | ugly | if time allows |

An agent is good at repeating the steps, and at writing a test so that the fault does not come back.

### Cut, polish, stop

In the last phase there are three jobs. **Cut** what is weak: a bad scene lowers the whole. **Polish** what players see first and most often: the title, the first ten minutes, walking, the ending. And **stop**.

A game is finished when the next change does not make it clearly better for a *new* player. You will always see faults. Set the rule for "done" before you are tired:

- No fault of level A or B is known.
- Five new people finish it without help from you.
- It runs on the slowest machine that you promise.
- All sources and licences are listed.

Then release it. The second game will teach you more than the fifth month of polish on the first.

---

## IV. Bringing It to People

### Nobody waits for you

In 2025, about 21,000 games came out on Steam. In 2026, the count passed 35,000 before the year was over (80.lv 2026). Of the games of 2025, almost half had fewer than 10 reviews in December of that year.

This does not mean that small games have no chance. It means that *being there* is not enough. **Marketing** is not shouting. It is finding the people who would love this game, and showing it to them in the right place.

Three questions:

1. Who is it for? (One paragraph about one person.)
2. Where do they already talk?
3. Which *one* sentence and *one* picture make them stop?

If you cannot find the sentence, the problem may be in the game.

### The store page

The **store page** is seen by many more people than the game. In order of effect:

1. **Small picture:** readable at the size of a stamp.
2. **First seconds of the trailer:** show *play*, not your logo.
3. **Screenshots:** four different situations, all from the real game.
4. **Short text:** what do I do, where, and what is special?
5. **Tags:** which other games stand beside you.

Put the page up *early*, many months before the release. People can add the game to a **wishlist** and get a message on the day.

**Two texts:**

- *Weak:* "An immersive journey through a rich world full of secrets."
- *Strong:* "You are the last lamp keeper in a drowned village. Ring bells to move the water, and find out who opened the gate."

### A demo and a festival

A **demo** is a free part of the game. It should end at the moment when people want to know more, after 20 to 40 minutes.

Steam holds *Next Fest* three times a year, in February, June and October. A game can take part *once*, and it needs a playable demo. So go when the demo is good, near the release, and not when it is only ready.

Other ways: small online festivals for a genre, people who show games in video, a mailing list, a short diary about how it is made. Choose *two* and do them well.

Watch the numbers of the demo: where do people stop? If 60% leave in the first five minutes, repair the start before you talk about anything else.

### Release day

Rules on Steam at the end of 2026, from its own documents: $100 for each game, which comes back after $1,000 of sales; the page must be public as "coming soon" for at least two weeks; the page and the game are both checked, which usually takes 3 to 5 working days for the page. Read the current text before you plan.

**Calendar for a small game:**

| When | What |
|---|---|
| 6 months or more before | store page is up |
| 3 months | demo with testers |
| 1 month | keys to writers and video makers |
| 2 weeks | *no new content*, only level A faults |
| Release day | be there, read, answer |
| Week 1 | repairs every day or two |
| Month 1 | first larger update; write your own report |

Do not release on the day of a giant, and not on a Friday, when nobody is there to repair it.

### After the release

Read reviews in *groups* and not one by one. Ten people with the same complaint are a fact. One angry person is a person.

Decide how long you will take care of the game, and say it. One year of repairs is a fair promise for a small game. After that, make a last version that will run for a long time without you.

Write your own **postmortem**: five things that went well, five that did not, with numbers. Do it within a month, while it still hurts. Your next plan starts with these numbers.

**One line for each part is enough:** "Scenes: planned 3 days, needed 5. Reason: light was changed four times. Next time: fix the light in the slice."

---

## V. With Agents

### What becomes faster, and what does not

| Faster | Not faster |
|---|---|
| code, tests, builds | knowing what is fun |
| first drafts of pictures | one steady style |
| trying ten versions | choosing one |
| translation drafts | checking by a person who speaks it |
| store text drafts | finding your players |

So the **bottleneck** moves: from making to *deciding and checking*. If agents make forty scenes in a week and you can judge five, you have thirty-five unchecked scenes, and not a faster project.

**A weekly rhythm for one person with agents:**

- *Monday:* choose the one question of the week.
- *Tuesday to Thursday:* small tasks, each with a test and a picture; check them daily.
- *Friday:* play the whole game. Test with one person. Update the counts.

---

## VI. How We Know

- **Reports by developers** were counted by researchers (Politowski et al. 2020). They show patterns, but mainly from games that came out.
- **Store data** are collected by observers. Reviews and sales are related, but only roughly.
- **Rules of the shops** are public, and change. Check the date.
- **Project management** in general has long known that people judge their own tasks too small. Your own numbers are the best repair.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A good game finds its players by itself." | Tens of thousands of games come out each year. People must be able to find it. |
| "Marketing begins after the game is finished." | Begin when you have one scene that shows what it is. |
| "We will catch up later." | Delays are information. Multiply the rest by the same factor. |
| "Ninety percent done means nearly finished." | The last part (faults, menus, saving, release) is often as large as the first. |
| "With agents, one person can make anything." | One person can *produce* much. Judging it still takes human time. |
| "Cutting is failing." | Cutting is how games get finished. |

---

## VIII. Open Questions

- **How will shops handle the flood of games?** Better search, higher fees, or rules about quality: nobody knows yet.
- **Do agents make games cheaper or only more numerous?** The counts for 2026 suggest more games. They say nothing about quality.
- **What size of team is best now?** Small teams can do more, and they also break more easily when one person leaves.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz game-development.production-and-release` to record how you did and schedule reviews.

1. [recall] What is a vertical slice?
   <details><summary>Answer</summary>

   A small piece of the game in full quality, which shows if the whole can be good and what a piece costs.
   </details>

2. [apply] You planned 40 days, needed 60, and 100 planned days remain. How long will it take?
   <details><summary>Answer</summary>

   The factor is 1.5, so about 150 days.
   </details>

3. [explain] Why is it risky to start production with an open design question?
   <details><summary>Answer</summary>

   Many parts are built on the answer. If it changes, all of them must change.
   </details>

4. [apply] You finish 8 tasks a week, 5 new ones arrive, and 60 are open. How many weeks?
   <details><summary>Answer</summary>

   60 ÷ 3 = 20 weeks.
   </details>

5. [misconception] "The agents made 40 scenes this week, so we are far ahead." What do you ask?
   <details><summary>Answer</summary>

   How many were checked and are good? Unchecked scenes are not progress.
   </details>

6. [explain] Why finish the cheapest of three planned versions first?
   <details><summary>Answer</summary>

   It tests the shared story early, teaches the release and brings first players, at the lowest cost.
   </details>

7. [apply] Rewrite this fault report: "Saving is broken!!"
   <details><summary>Answer</summary>

   Give the steps, the expected result, what happens, how often, the version and the save file.
   </details>

8. [recall] What happens in beta?
   <details><summary>Answer</summary>

   Only repairs. Nothing new comes in.
   </details>

---

## Key References

- **Politowski, C., Petrillo, F., Ullmann, G. C., and Guéhéneuc, Y.-G. (2020).** "Game Industry Problems: an Extensive Analysis of the Gray Literature." https://arxiv.org/abs/2009.02440
- **Fullerton, T. (2024).** *Game Design Workshop*, 5th ed., chapters 12 to 15. CRC Press. https://www.routledge.com/Game-Design-Workshop-A-Playcentric-Approach-to-Creating-Innovative-Games/Fullerton/p/book/9781032607009
- **80.lv (2026).** "Nearly 100 New Games Launched on Steam Every Day in 2026." https://80.lv/articles/nearly-100-new-games-launched-on-steam-every-day-in-2026/
- **PC Gamer (2025).** "More than 19,000 games launched on Steam this year, but almost half have fewer than 10 reviews." https://www.pcgamer.com/gaming-industry/more-than-19-000-games-launched-on-steam-this-year-but-almost-half-have-fewer-than-10-reviews
- **Valve (read 2026).** *Steamworks Documentation: Release Process.* https://partner.steamgames.com/doc/store/releasing
- **Valve (read 2026).** *Steamworks Documentation: Steam Direct Fee.* https://partner.steamgames.com/doc/gettingstarted/appfee
- **Goh (2026).** *Data Driven Game Development.* CRC Press, September 2026.

---

## Glossary

| Term | Definition |
|------|------------|
| **Scope** | Everything that the game must contain. |
| **Vertical slice** | A small piece of the game in full quality. |
| **Minimum viable game** | The smallest version that is complete. |
| **Alpha** | The state where everything is in and can be played to the end. |
| **Beta** | The state where nothing new comes in, only repairs. |
| **Version control** | A tool that keeps every state of every file. |
| **Automatic builds** | Making the finished game by machine after each change. |
| **Estimate** | A guess with a range. |
| **Burn-down** | A drawing of the work that is left against time. |
| **Feature creep** | Many small new wishes that together eat the time. |
| **Risk list** | The things that could kill the project, with first signs and actions. |
| **Crunch** | Long overtime over weeks. |
| **Quality assurance** | Planned searching for faults. |
| **Marketing** | Finding the people who would love the game and showing it to them. |
| **Store page** | The page where people see and buy the game. |
| **Wishlist** | A list of games that a person wants to be told about. |
| **Demo** | A free part of the game. |
| **Postmortem** | A report on what went well and badly, written after the end. |
