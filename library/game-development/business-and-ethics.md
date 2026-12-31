---
type: concept-primer
title: Business, Law and Ethics of Games
status: review
node: game-development.business-and-ethics
written: 2026-12-31
review_interval_months: 12
reviews:
  - date: 2026-12-31
    by: agent:fact-checker
    scope: facts
    notes: Checked figures against sources read online and recomputed all sums; same
      pass as writing. 0 fixed, 5 left for a person; see
      reports/fact-check/business-and-ethics.md.
---

# Business, Law and Ethics of Games

As soon as someone pays for your game, or a child plays it, you have duties. Some are written in law, some in the rules of the shops, and some only in your conscience. This primer explains how games earn money, what you own, what you owe to players, and where design becomes manipulation. The facts are from December 2026 and mostly about the United States and the European Union. This is general education and not legal advice. Ask a lawyer before you sign or sell.

Sister primers: [Why People Play](player-motivation.md), [Scope, Production and Release](production-and-release.md)

---

## I. Earning Money

### Ways to be paid

| Model | The player pays | Suits | Weak point |
|---|---|---|---|
| **Premium** | once, before | story, adventure | they must trust you before they play |
| **Free-to-play** | nothing, then for extras | games played for years | a few pay for all; strong pull to press them |
| **Subscription** | each month | online worlds, catalogues | needs new things all the time |
| **Advertising** | with attention | short phone games | annoys; needs very many players |
| **Paid additions** | for a new part | loved games | feels bad if it was cut from the first |

The model *is* design. In a paid adventure, the best player is one who finishes happy. In a free game with paid boosts, the best customer is one who is impatient. Ask what your model rewards **you** for. After a year, the game will look like that.

### From price to pocket

The price is not what you receive.

**Worked example.** A game costs $15, and 2,000 copies are sold at an average of $11 after discounts.

1. Sales: 2,000 × 11 = $22,000.
2. Money back and sales tax, say 18%: $18,040 remain.
3. The shop keeps 30%: $12,628 remain.
4. A publisher, if you have one, takes for example 40% of that: $7,577.
5. Then income tax, tools, music, translation.

On Steam the shop's part is 30%, falling to 25% above $10 million and 20% above $50 million of sales for one game. An analysis put the average over all sales in 2025 at about 24%, because of the large games (GameDiscoverCo 2026). Small games pay 30.

**Break-even:** if the game cost $20,000 and you receive $6.30 per copy, you need 20,000 ÷ 6.30 ≈ 3,175 copies.

```mermaid
flowchart TD
  A["Price"] --> B["Minus discounts"]
  B --> C["Minus refunds<br/>and sales tax"]
  C --> D["Minus shop: 30%"]
  D --> E["Minus publisher,<br/>if any"]
  E --> F["You, before<br/>income tax"]
```

### Publishers and other people's money

A **publisher** gives money, tests, translation or attention, and takes a part of the income. Read these points before all others:

- **Rights:** do you *license* the game or *give away* the name and the characters?
- **Recoup:** does the publisher first take back all its costs, before you see a cent? Which costs?
- **Split:** before and after that point.
- **End:** when do the rights return? What if they do nothing?
- **Control:** who decides price, changes, sequels?

**Worked example of recoup.** They pay $30,000. Income after the shop is $50,000, and your share is 50%. If they take back the $30,000 first, 20,000 remain and you get $10,000. If they take it back from *your half only*, your $25,000 is less than 30,000, and you get nothing yet.

One sentence in the contract makes the difference. That is why you pay a lawyer for two hours.

---

## II. What You Own

### Copyright, trademark, patent

| Right | Protects | Remember |
|---|---|---|
| **Copyright** | the *expression*: code, pictures, music, text | It exists from the moment of creation. In the US, you must register a US work before you can sue over it. |
| **Trademark** | *names and signs* that tell customers who made it | Search before you fall in love with a title. |
| **Patents** | *inventions*, among them a few game methods | They are expensive and can surprise you. |
| **Trade secrets** | what you keep to yourself | Once it is out, the protection is gone. |

If someone else makes something for you, you do *not* automatically own it. Get it in writing: what is transferred, for what, for how much, and that the person made it themselves. This also applies to friends.

Keep a list of every piece that is not yours: fonts, sounds, models, code. Name, source, licence, date. "Free" often has conditions, such as naming the author or not selling.

### Can you copy a game?

Copyright does not protect the *idea* or the *rules* of a game. That is why there are thousands of games about jumping. But it protects how they are shown.

The line was drawn clearly in *Tetris Holding v. Xio* (US court, 2012). The rules, such as blocks that fall and full lines that vanish, were free. But Xio had also taken the look and movement of the pieces, the size of the field, the shadow of the landing piece and the display of the next one. Together that was copied expression, and Xio lost.

**A working test:**

1. Write the rules of your model on paper, in words.
2. Put the game away.
3. Build only from the paper, with your own world, look, names and numbers.

If a player would think that your game *is* the other one, or comes from the same people, you are too near.

### Work made with AI

The US Copyright Office wrote in January 2025 that material made *only* by a machine is not protected, and that a request in words is usually not enough control. What a person selects, arranges and changes can be protected.

For you this means:

- A picture straight from a tool may be free for *others* to use too. Your characters and your logo should have clear human work in them.
- Keep the sketches, versions and changes. They are your evidence.
- Shops may ask. Steam wants you to declare content made with AI that players see or hear.
- The *input* also counts: do not ask for "in the style of" a living artist, and do not use a voice without permission.

Courts are still deciding whether training on protected work is allowed, and countries differ. Write down which tools you used and when.

---

## III. What You Owe to Players

### Age ratings

An **age rating** tells buyers for whom a game is suitable. In Europe it is **PEGI**, in North America the **ESRB**. Digital shops often use one questionnaire (IARC) that gives ratings for many countries.

Since June 2026, PEGI also rates *how a game treats people*, not only what it shows (Reed Smith 2026):

| Feature | At least |
|---|---|
| Paid random items | 16 |
| Offers with limited time or number | 12 |
| Rewards for returning each day | 7 |
| The same with punishment for staying away | 12 |
| Open communication without protection | 18 |

So one box with random content can move a game for children to 16. Look at the questionnaire *before* you design the shop, and not a week before the release.

### Children and data

In the United States, the **COPPA** rule covers online services for children under 13, and services that know that a child uses them. Before collecting personal data, you need the consent of a parent. The changed rule had to be followed by April 22, 2026. It asks for separate consent before data go to third parties, a written security program and a written rule for how long data are kept.

In Europe, the **GDPR** covers personal data of everybody. The age for a child's own consent lies between 13 and 16, depending on the country.

The best protection is **not to collect**:

- Does the game need an account? Most adventures do not.
- Can the score stay on the machine?
- Does a tool that you added send data to others? Ask the agent for a list of every connection that the game makes.

What you do not have cannot be stolen.

### Honest shops

Some patterns make people do what they did not want. They are called **dark patterns**:

- *Hidden price:* only gems are shown, and nobody knows what 340 gems cost.
- *Wrong leftovers:* gems come in packs of 500, things cost 520.
- *Button traps:* "Buy" lies where "Continue" was.
- *Shame:* "No, I want to lose."
- *False hurry:* a clock that starts again.
- *Hard to leave:* one click in, nine clicks out.

This is not only bad taste. In 2023 the US Federal Trade Commission finalised an order in which the maker of *Fortnite* pays $245 million, for design that led players, also children, to purchases that they did not want. In January 2025 it announced a $20 million settlement with the publisher of *Genshin Impact* about loot boxes and children's data.

**Test:** would you be content if a journalist printed a picture of this screen, with your name?

### Loot boxes

A **loot box** is something that you pay for with unknown content. It uses the same uncertainty as gambling.

What is known? A review of studies found that people who spend more on loot boxes tend to have more severe gambling problems, with correlations of about 0.17 to 0.35 (Raneri et al. 2022). Most studies looked at one moment only, so they cannot show which came first. It may be that boxes create problems, that people with problems buy more boxes, or both.

You do not need to wait for the answer. In both cases the money comes *more* from people who are in trouble.

The law is moving. Belgium has treated paid loot boxes as gambling since 2018. In the EU, a proposal for a Digital Fairness Act from November 2026 would require real prices and odds, and would switch off paid random rewards for minors. It is still a *proposal* and can change.

---

## IV. Doing It Well

### Persuade or manipulate?

All design influences people. A useful line: **persuasion** gives reasons and leaves the choice; **manipulation** works around the reasons of a person.

Four questions for each feature:

1. **Open:** would it still work if the player knew exactly how it works?
2. **Wish:** does it serve what players say that they want, also the day after?
3. **Weak:** who is hit hardest? Children, tired people, people with addictions?
4. **Way out:** is stopping as easy as starting?

**Worked example: a daily reward.**

- *Version A:* day 7 gives a big prize, and one missed day resets all. Fails 2 and 3.
- *Version B:* seven visits, no matter when, open the attic room. Passes.

Both bring people back. Only one of them does it with fear.

### People in the story and behind it

**In the story:** your game says something about the people whom it shows. If you write about a culture, an illness or a profession that is not yours, talk with those who know it, early, and pay them. Look at who acts and who is only saved, who has a name, and who is always the thief.

**Behind it:** name everyone in the credits. Pay on time. Agree on hours. If people review reports of cruelty for you, they need breaks and help.

**For the players:** a clear warning for hard subjects, with a way to skip. This does not weaken a story. It lets people come prepared.

Freedom matters as well. Games may be dark, angry and strange. The question is not "is it allowed to hurt?" but "does it know what it is doing?"

### Your first legal steps

A short list for a small game. Each point is a question for a professional in your country:

1. **Name:** searched in shops and trademark lists?
2. **Contracts:** written transfer from everybody who made something?
3. **List of foreign parts** with licences?
4. **Business form:** is your private money separate from the game?
5. **Taxes:** forms for the shop, records from the first day?
6. **Privacy text** that says truly what the game sends?
7. **Age rating** questionnaire answered honestly?
8. **AI declaration** where the shop asks?
9. **Refunds:** do you know the rules of the shop? On Steam: usually within 14 days and under 2 hours of play.
10. **End:** what do players keep if you stop?

An agent can prepare the lists and the drafts. It must not be the last one who reads the contract.

For point 4, the usual aim is that debts or claims against the game do not automatically reach your private money. The right form depends on the country.

---

## V. How We Know

- **Laws, rules and orders** can be read directly. This primer uses short summaries, partly from law firms. The text of the law decides.
- **Court decisions** hold for their court. *Tetris v. Xio* is one decision of one US district court. Others often cite it.
- **Studies on loot boxes** show relations, seldom causes.
- **Market numbers** come from observers and change every quarter.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "My idea is protected." | Ideas and rules are free. Only the expression is protected. |
| "It was free on the internet, so I can use it." | "Free" has conditions. Read and record the licence. |
| "I ordered it, so I own it." | You need a written transfer. |
| "Only big companies meet these laws." | COPPA, privacy and consumer law have no simple exception for small games. |
| "If it is legal, it is fine." | Law is the lowest line. Ask who pays the price. |
| "Players agree, because they clicked "yes"." | A click after a trap is not a real choice. |

---

## VII. Open Questions

- **Do loot boxes cause gambling problems?** Studies that follow people for years are still few.
- **Is training a model on protected work allowed?** Courts in several countries are deciding. The answers may differ.
- **Must a sold game work forever?** Players demand it, companies point to costs, and lawmakers have begun to discuss it.
- **What will the EU proposals become?** Read the final text and not this primer.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz game-development.business-and-ethics` to record how you did and schedule reviews.

1. [recall] What does copyright protect in a game, and what does it not?
   <details><summary>Answer</summary>

   It protects expression, such as code, pictures, music and text. It does not protect ideas and rules.
   </details>

2. [apply] After refunds and tax, $10,000 remain. The shop keeps 30% and the publisher 50% of the rest. What do you get?
   <details><summary>Answer</summary>

   10,000 × 0.7 = 7,000. Half of it is $3,500.
   </details>

3. [explain] Why does the business model change the design of a game?
   <details><summary>Answer</summary>

   Teams improve what they are rewarded for. A model that earns from impatience will create impatience.
   </details>

4. [apply] Your game for 8-year-olds has a paid box with random hats. What do you tell the team?
   <details><summary>Answer</summary>

   PEGI gives at least 16 for paid random items since June 2026. Sell the hats directly, or let players earn them.
   </details>

5. [misconception] "People agreed to the terms, so our hidden price is fine." What is the problem?
   <details><summary>Answer</summary>

   Regulators have punished designs that lead people into purchases. A click after a trap is not a real choice.
   </details>

6. [explain] Why can loot box studies not prove a cause yet?
   <details><summary>Answer</summary>

   Most looked at one moment. They cannot show if the spending or the problem came first.
   </details>

7. [apply] You love a small puzzle game and want to make one with the same rules. How do you stay on the safe side?
   <details><summary>Answer</summary>

   Write the rules in words, put the game away, and build your own look, world, names and numbers.
   </details>

8. [recall] Which four questions test a feature for manipulation?
   <details><summary>Answer</summary>

   Open, wish, weak, way out.
   </details>

---

## Key References

- **Boyd, S. G., Pyne, B., and Kane, S. F. (2026).** *Video Game Law: Everything you need to know about Legal and Business Issues in the Game Industry*, 2nd ed. CRC Press.
- **Reed Smith (2026).** "PEGI launches interactive risk categories." https://www.reedsmith.com/articles/pegi-launches-interactive-risk-categories-overhauls-age-ratings-for-loot-boxes-in-game-spending-and-communication-features/
- **Morrison Foerster (2026).** "Game Changer? How the EU's Proposed Digital Fairness Act and KIDS Act Could Reshape Video Game Business Models." December 17, 2026. https://www.mofo.com/resources/insights/261217-game-changer-eu-digital-fairness-act
- **Video Games Chronicle (2023).** "FTC finalises order that Epic must pay $245m to consumers over 'unwanted' Fortnite purchases." https://videogameschronicle.com/news/epic-ordered-to-pay-245m-to-consumers-over-unwanted-fornite-purchases
- **Finnegan (2026).** "COPPA's Amended Rule Is Now in Full Effect: What Operators Need to Know." https://www.finnegan.com/en/insights/articles/coppas-amended-rule-is-now-in-full-effect-what-operators-need-to-know.html
- **Raneri, P. C., Montag, C., Rozgonjuk, D., Satel, J., and Pontes, H. M. (2022).** Review of loot boxes, gaming and gambling. *Addictive Behaviors Reports.* https://pmc.ncbi.nlm.nih.gov/articles/PMC9006671/
- **US Copyright Office (2025).** *Copyright and Artificial Intelligence, Part 2: Copyrightability.* https://www.copyright.gov/ai/
- **GameDiscoverCo (2026).** "Revealed: the numbers behind Steam's '24% cut' in 2025." https://newsletter.gamediscover.co/p/revealed-the-numbers-behind-steams
- ***Tetris Holding, LLC v. Xio Interactive, Inc.* (2012).** 863 F. Supp. 2d 394 (D.N.J.).

---

## Glossary

| Term | Definition |
|------|------------|
| **Premium** | A game that is paid for once, before play. |
| **Free-to-play** | A game that costs nothing to start and sells extras. |
| **Break-even** | The number of sales that covers the cost. |
| **Publisher** | A company that gives money or services for a part of the income. |
| **Recoup** | Taking back costs before others are paid. |
| **Copyright** | Protection of expression such as code, pictures and music. |
| **Trademark** | Protection of names and signs. |
| **Patents** | Protection of inventions. |
| **Age rating** | A sign that tells for whom a game is suitable. |
| **PEGI** | The European system of age ratings. |
| **ESRB** | The North American system of age ratings. |
| **COPPA** | The US rule on data of children under 13. |
| **GDPR** | The European law on personal data. |
| **Dark patterns** | Designs that make people do what they did not want. |
| **Loot box** | A paid item with unknown content. |
| **Persuasion** | Influence that gives reasons and leaves the choice. |
| **Manipulation** | Influence that works around a person's reasons. |
