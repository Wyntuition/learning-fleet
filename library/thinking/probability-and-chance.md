---
type: concept-primer
title: Probability and Chance
status: review
node: thinking.probability-and-chance
written: 2026-12-12
reviews:
  - date: 2026-12-14
    by: agent:fact-checker
    scope: facts
    notes: "Fact check of the body, quiz answers, references and cards. Checked:
      Base-rate trees, micromort and roulette expected values, 8 quiz answers,
      cards. 0 fixed, 2 left for a person; see
      reports/fact-check/probability-and-chance.md."
---
# Probability and Chance

Life is full of uncertainty: will it rain, will the treatment work, is this test result right, is this investment worth the risk? Probability is the mathematics of uncertainty. It cannot tell you what will happen next time. It can tell you what to expect over many times, and how to weigh choices when you cannot know the outcome. Our gut feelings about chance are often wrong in regular, predictable ways. This primer gives the basic rules, the most useful tools, and the traps that catch nearly everyone.

Sister primers: [Everyday Numbers, Percentages and Estimates](everyday-numbers.md), [Reading Charts and Data](reading-charts-and-data.md), [How We Think: Heuristics and Biases](thinking-biases.md), [Numbers and Algebra](numbers-and-algebra.md), [Return, Risk and the Time Value of Money](../equity-investing/return-and-risk.md), [Option Pricing and the Greeks](../derivatives/option-pricing.md), [Portfolio Theory and Asset Pricing](../portfolio-management/portfolio-theory.md), [Portfolio Risk Management](../portfolio-management/risk-management.md)

---

## I. What Probability Means

### From impossible to certain

A probability is a number from 0 to 1. A probability of 0 means **impossible**. A probability of 1 means **certain**. A fair coin landing heads has a probability of 0.5, often written as 50% or "1 in 2".

People use probability words loosely. "Likely", "possible" and "a real chance" mean very different numbers to different people. In one study, readers' estimates of "probable" ranged from about 50% to over 90% (Mauboussin & Mauboussin 2018). When the stakes are high, ask for a number.

### Counting outcomes

For simple cases, list all the possible results, or **outcomes**. If each outcome is **equally likely**, then:

probability = (number of outcomes you want) ÷ (number of possible outcomes)

Worked example: what is the chance of rolling a number higher than 4 on a fair six-sided die? The outcomes are 1, 2, 3, 4, 5, 6. Two of them (5 and 6) are higher than 4. So the probability is 2/6 = 1/3, about 33%.

This only works when the outcomes really are equally likely. "I either win the lottery or I don't" has two outcomes, but they are not 50:50.

### The long run

What does "a 30% chance of rain" mean if it either rains or not? One answer: in the **long run**, on many days with conditions like today's, it rains on about 30% of them. This is the frequency view of probability.

The **law of large numbers** says that as you repeat a random process more times, the share of each outcome gets closer to its probability. Flip a coin 10 times and you might get 7 heads. Flip it 10,000 times and you will get very close to 50%.

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#3b6fd8"
---
xychart-beta
  title "Share of heads as the number of coin flips grows"
  x-axis "Number of flips" ["10", "50", "100", "500", "1000", "5000", "10000"]
  y-axis "Share of heads" 0.3 --> 0.8
  line [0.7, 0.58, 0.46, 0.52, 0.49, 0.502, 0.499]
```

The law works on shares, not on counts. After 10,000 flips you may be 50 heads "behind", but 50 out of 10,000 is tiny. The coin does not catch up. The early streak is simply diluted.

---

## II. The Basic Rules

### Independence and the gambler's fallacy

Two events are **independent** if one does not change the chance of the other. Coin flips are independent. The coin has no memory.

So after five heads in a row, the next flip is still 50:50. Believing that tails is now "due" is the **gambler's** fallacy. On 18 August 1913, at the Monte Carlo casino, a roulette wheel landed on black 26 times in a row. Gamblers lost millions betting on red, sure that the streak had to end. Each spin was still close to 50:50.

Not all events are independent. Drawing cards without putting them back changes what is left. Whether it rains today and tomorrow are linked. Always ask: does the first event change the second?

### "And": multiply

For independent events, the chance that both happen is the product of their chances:

P(A **and** B) = P(A) × P(B)

Worked example: what is the chance of two heads in two flips? 0.5 × 0.5 = 0.25. Of ten heads in a row? 0.5¹⁰, about 1 in 1,000.

Because you **multiply** numbers less than 1, "and" chances shrink fast. A plan that needs five independent steps, each 90% likely, succeeds only 0.9⁵ ≈ 59% of the time. This is one reason why complex projects often run late.

### "Or": add (with care)

If two events are **mutually exclusive**, meaning they cannot both happen, the chance that one **or** the other happens is the sum:

P(A or B) = P(A) + P(B)

Worked example: the chance of rolling a 1 or a 6 on one die is 1/6 + 1/6 = 1/3.

If the events can both happen, you must not count the overlap twice. The chance of drawing a heart or a king from a deck is 13/52 + 4/52 − 1/52 = 16/52, because the king of hearts is in both groups. So you **add** the chances and take away the overlap.

### "At least one": use the complement

The **complement** of an event is "it does not happen". Its probability is 1 minus the event's probability. This gives a neat trick for "**at least one**" questions.

Worked example: you roll a die four times. What is the chance of at least one six? It is hard to count directly. Instead, find the chance of no sixes at all: (5/6)⁴ ≈ 0.48. So the chance of at least one six is 1 − 0.48 = 0.52. This was a famous bet in 17th-century France, and the gambler Chevalier de Méré's questions about it helped start probability theory, in letters between Blaise Pascal and Pierre de Fermat in 1654.

---

## III. Conditional Probability

### The chance of A, given B

A **conditional** probability is the chance of one event **given** that another has happened. It is written P(A | B).

The chance that a randomly chosen person is over 1.9 m tall is low. The chance that a person is over 1.9 m tall, given that they play professional basketball, is high. The extra information changes the probability.

The order matters. P(A | B) is usually not the same as P(B | A). Most professional basketball players are tall, but very few tall people are professional basketball players. Mixing these up is one of the most common and costly errors in reasoning, in medicine and in courts.

### Base rates and false positives

How common something is before you look at any evidence is its **base rate**. Ignoring it leads to large errors with tests.

Worked example: a disease affects 1 in 100 people. A test catches 90% of real cases. It also wrongly flags 9% of healthy people: a **false positive**. You test positive. How likely is it that you have the disease?

Think of 1,000 people:

```mermaid
flowchart TD
  P["1,000 people"] --> D["10 have the disease (1%)"]
  P --> H["990 do not"]
  D --> DP["9 test positive (90%)"]
  D --> DN["1 tests negative"]
  H --> HP["89 test positive (9%)"]
  H --> HN["901 test negative"]
```

In total, 9 + 89 = 98 people test positive. Only 9 of them have the disease. So the chance that you have it, given a positive test, is 9/98, about 9%. Not 90%.

When doctors were given a problem like this as percentages, most got it badly wrong. Given as natural frequencies, as in the tree above, most got it right (Gigerenzer et al. 2007). When a condition is rare, most positive results are false, even for a good test. That is why screening results are usually followed by a second test.

The formal version of this reasoning is **Bayes' theorem**, from an essay by Thomas Bayes published in 1763: P(A | B) = P(B | A) × P(A) ÷ P(B). The tree of frequencies does the same calculation in a form people can follow.

---

## IV. Chance and Choices

### Expected value

The **expected value** of a bet is its average result over the long run: each possible result times its probability, added up.

Worked example: a raffle ticket costs $5. There is a 1 in 1,000 chance of winning $2,000, and otherwise you win nothing. Expected value of the prize: 1/1,000 × $2,000 = $2. You pay $5 for an expected $2, so on average you lose $3 per ticket. (The raffle may still be worth it if you want to support the cause.)

Casinos and lotteries are designed so that the expected value is negative for players. On a European roulette wheel, a $1 bet on red has an expected value of about −2.7 cents. Over thousands of bets, the house always wins. Insurance also has a negative expected value for the buyer, but it can still be a good choice: it swaps a small, certain loss for protection against a large loss you could not afford.

### Comparing everyday risks

Probability helps compare risks that feel very different. One unit for this is the **micromort**: a one-in-a-million chance of death. In England and Wales, a day of ordinary life carries about one micromort from accidents and violence. Skydiving is about 8 micromorts per jump, and riding a motorbike about 1 micromort per 10 km (Blastland & Spiegelhalter 2013).

People tend to fear rare, dramatic, uncontrollable **risks** (plane crashes, terrorism) more than common, familiar ones (car travel, poor diet), even when the numbers say the reverse. Putting risks in the same unit helps you decide with your head as well as your gut.

---

## V. Variation and the Bell Curve

### Random variation

Results that depend on chance vary, even when nothing has changed. This random **variation** explains many patterns people read meaning into.

A **small sample** varies more than a large one. Small schools appear at both the top and the bottom of league tables. Rural counties have both the highest and the lowest rates of some cancers. In both cases, the cause is mostly that small groups swing more by chance, not that small places are special (Wainer 2007). Before you explain a striking result, ask: how many cases is it based on?

### The bell curve

Many measurements, such as heights, test scores and measurement errors, follow a bell-shaped pattern called the **normal distribution**. Most values are near the middle, and fewer and fewer are far out.

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#15803d"
---
xychart-beta
  title "The normal distribution"
  x-axis "Standard deviations from the mean" ["-3", "-2", "-1", "0", "+1", "+2", "+3"]
  y-axis "How common (relative)" 0 --> 45
  line [0.4, 5.4, 24.2, 39.9, 24.2, 5.4, 0.4]
```

The **standard deviation** measures the spread: how far values typically are from the mean. For a normal distribution, about 68% of values lie within 1 standard deviation of the mean, about 95% within 2, and about 99.7% within 3. Adult male height in many countries has a mean around 175 cm and a standard deviation of about 7 cm. So about 95% of men are between about 161 and 189 cm.

Why is the bell curve so common? The central limit theorem says that when many small, independent effects add up, their total tends toward a normal distribution, whatever the shape of each effect. Height, for example, depends on many genes and many environmental factors. Not everything is normal: incomes, city sizes and earthquake sizes have long tails with rare, very large values.

---

## VI. Where Intuition Fails

### Coincidences are common

How many people must be in a room for a better-than-even chance that two share a **birthday**? Most people guess around 180. The answer is 23.

The reason: you are not asking whether someone shares *your* birthday. You are asking about any pair. With 23 people there are 253 pairs, and each pair has a small chance of a match. The chance that no pair matches falls below 50% at 23 people.

The same logic explains many "amazing" coincidences. With billions of people and many events each day, one-in-a-million things happen to thousands of people. A **coincidence** that seems impossible for one person is almost certain somewhere. The statisticians Persi Diaconis and Frederick Mosteller called this the "law of truly large numbers" (Diaconis & Mosteller 1989).

### What randomness looks like

Ask people to write a "random" string of heads and tails, and they switch too often and avoid long runs. Real randomness has more **streaks** and more clumps than people expect. In 20 fair flips, there is about a 50% chance of a run of at least five heads or five tails in a row.

The same mistake makes people see patterns in random scatter. During the bombing of London in the Second World War, people believed some districts were being targeted, because hits came in **clusters**. An analysis of the hits found that the pattern matched what pure chance would produce (Clarke 1946). Before looking for a cause of a cluster, check whether chance would produce one anyway.

### The Monty Hall problem

A game show has three doors. Behind one is a car; behind the others, goats. You pick door 1. The host, who knows where the car is, opens another door to show a goat, and offers you the chance to switch. Should you?

Yes. Switching wins two times in three. Your first pick has a 1/3 chance of being right, and the host's choice does not change that. The other 2/3 of the chance now sits on the one unopened door. When the **Monty Hall** problem appeared in a magazine column in 1990, thousands of readers, including many with PhDs, wrote in to say the answer was wrong. It is right, and simulations confirm it.

---

## VII. How We Know

- **Mathematics.** The rules of probability follow from a small set of axioms, set out by Andrey Kolmogorov in 1933. Everything in this primer can be proved from them.
- **Experiment and simulation.** The law of large numbers, the birthday problem and the Monty Hall answer can all be checked by running a simulation many times.
- **Studies of judgement.** Psychologists have measured how people misjudge chance: the gambler's fallacy, ignoring base rates (Kahneman & Tversky 1973), and seeing patterns in noise.
- **Real-world records.** Casino results, insurance claims and medical test data show that the predicted frequencies hold over many cases.

---

## VIII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "After five reds, black is due." | Each spin is independent. The wheel has no memory. |
| "A 90% accurate test means a positive result is 90% likely to be right." | It depends on the base rate. For a rare condition, most positives can be false. |
| "If there are two outcomes, each is 50%." | Only if they are equally likely. Winning the lottery is not a coin flip. |
| "A 70% chance of rain that ends dry means the forecast was wrong." | A 70% forecast should be dry on about 30% of such days. Only many forecasts can be judged. |
| "Rare events should not happen to me." | With enough people and chances, rare events happen all the time to someone. |
| "A random sequence should not have long streaks." | Random sequences have more streaks than people expect. |

---

## IX. Open Questions

- **What probability means.** Frequentists treat probability as long-run frequency. Bayesians treat it as a degree of belief. Both are used, and the debate shapes how evidence is weighed in science.
- **Rare, extreme events.** How to estimate the chance of events that have never happened, such as new pandemics or financial crashes, is hard and unsettled.
- **Teaching intuition.** Can people be trained to reason better about chance, and does the training last?
- **Probability and AI.** How well AI systems express their own uncertainty, and how people should read it, is an active question.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz thinking.probability-and-chance` to record how you did and schedule reviews.

1. [recall] What do probabilities of 0 and 1 mean?
   <details><summary>Answer</summary>

   0 means impossible, and 1 means certain.
   </details>

2. [apply] What is the chance of getting heads three times in a row with a fair coin?
   <details><summary>Answer</summary>

   0.5 × 0.5 × 0.5 = 0.125, or 1 in 8. The flips are independent, so you multiply.
   </details>

3. [misconception] A roulette wheel has landed on black eight times in a row. A friend says, "Bet on red, it's due." What is wrong?
   <details><summary>Answer</summary>

   Each spin is independent. The wheel has no memory, so red is no more likely than before. This is the gambler's fallacy.
   </details>

4. [apply] What is the chance of at least one six in three rolls of a die?
   <details><summary>Answer</summary>

   Find the complement. The chance of no six is (5/6)³ ≈ 0.58. So the chance of at least one six is 1 − 0.58 ≈ 0.42.
   </details>

5. [explain] A disease affects 1 in 1,000 people. A test is right 99% of the time for both sick and healthy people. Why is a positive result still most likely a false alarm?
   <details><summary>Answer</summary>

   Of 100,000 people, 100 are sick and about 99 test positive. Of the 99,900 healthy people, 1% (about 999) also test positive. So only about 99 of 1,098 positives are real, about 9%. The low base rate means false positives outnumber true ones.
   </details>

6. [apply] A game costs $2. You roll a die; if you get a six, you win $10. What is the expected value of playing?
   <details><summary>Answer</summary>

   Expected winnings: 1/6 × $10 ≈ $1.67. Minus the $2 cost: about −$0.33 per game. On average you lose 33 cents.
   </details>

7. [explain] Why do small schools appear at both the top and the bottom of school rankings?
   <details><summary>Answer</summary>

   Small samples vary more by chance. A few strong or weak students move a small school's average a lot, so small schools land at both extremes more often than large ones.
   </details>

8. [explain] Why is a shared birthday likely in a group of only 23?
   <details><summary>Answer</summary>

   Any pair can match, not just one person with you. 23 people make 253 pairs. With so many pairs, the chance that none match falls below 50%.
   </details>

---

## Key References

- **Illowsky, B., & Dean, S.** *Introductory Statistics 2e.* OpenStax, Rice University, 2023. https://openstax.org/books/introductory-statistics-2e/pages/preface
- **Spiegelhalter, D.** *The Art of Statistics: Learning from Data.* Pelican, 2019.
- **Blastland, M., & Spiegelhalter, D.** *The Norm Chronicles: Stories and Numbers about Danger.* Profile Books, 2013.
- **Gigerenzer, G., Gaissmaier, W., Kurz-Milcke, E., Schwartz, L. M., & Woloshin, S.** "Helping Doctors and Patients Make Sense of Health Statistics." *Psychological Science in the Public Interest* 8, 2007. https://doi.org/10.1111/j.1539-6053.2008.00033.x
- **Kahneman, D., & Tversky, A.** "On the Psychology of Prediction." *Psychological Review* 80, 1973. https://doi.org/10.1037/h0034747
- **Bayes, T.** "An Essay towards Solving a Problem in the Doctrine of Chances." *Philosophical Transactions of the Royal Society of London* 53, 1763. https://doi.org/10.1098/rstl.1763.0053
- **Kolmogorov, A. N.** *Grundbegriffe der Wahrscheinlichkeitsrechnung.* Springer, 1933. English: *Foundations of the Theory of Probability,* 1950.
- **Diaconis, P., & Mosteller, F.** "Methods for Studying Coincidences." *Journal of the American Statistical Association* 84, 1989. https://doi.org/10.1080/01621459.1989.10478847
- **Clarke, R. D.** "An Application of the Poisson Distribution." *Journal of the Institute of Actuaries* 72, 1946. https://doi.org/10.1017/S0020268100035435
- **Wainer, H.** "The Most Dangerous Equation." *American Scientist* 95, 2007.
- **Mauboussin, A., & Mauboussin, M. J.** "If You Say Something Is 'Likely,' How Likely Do People Think It Is?" *Harvard Business Review,* July 2018.
- **Selvin, S.** "A Problem in Probability." Letter, *The American Statistician* 29, 1975. The first published statement of the Monty Hall problem.

---

## Glossary

| Term | Definition |
|------|------------|
| **Probability** | A number from 0 to 1 that measures how likely an event is. |
| **Outcome** | One possible result of a random process. |
| **Equally likely** | Describes outcomes that have the same chance. |
| **Law of large numbers** | Over many trials, the share of each outcome approaches its probability. |
| **Independent** | Describes events where one does not change the chance of the other. |
| **Gambler's fallacy** | The false belief that a result is "due" after a run of other results. |
| **Mutually exclusive** | Describes events that cannot both happen. |
| **Complement** | The event that something does not happen; its probability is 1 minus the event's. |
| **Conditional probability** | The chance of one event given that another has happened. |
| **Base rate** | How common something is before any test or evidence. |
| **False positive** | A test result that says yes when the true answer is no. |
| **Bayes' theorem** | A rule for updating a probability when new evidence arrives. |
| **Expected value** | The long-run average result of a bet or choice. |
| **Micromort** | A one-in-a-million chance of death, used to compare risks. |
| **Variation** | Differences in results caused by chance. |
| **Normal distribution** | The bell-shaped pattern that many measurements follow. |
| **Standard deviation** | A measure of how spread out values are from the mean. |
| **Central limit theorem** | Sums of many small independent effects tend toward a normal distribution. |
| **Coincidence** | A surprising match of events with no causal link. |
| **Monty Hall problem** | A puzzle showing that switching doors wins two times in three. |
