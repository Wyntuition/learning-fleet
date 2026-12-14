---
type: concept-primer
title: Numbers and Algebra
status: review
node: thinking.numbers-and-algebra
written: 2026-12-12
reviews:
  - date: 2026-12-14
    by: agent:fact-checker
    scope: facts
    notes: "Fact check of the body, quiz answers, references and cards. Checked: All
      worked algebra and arithmetic, 8 quiz answers, cards. No errors found. 0
      fixed, 0 left for a person; see
      reports/fact-check/numbers-and-algebra.md."
---
# Numbers and Algebra

Algebra has a bad name. Many adults remember it as rules for moving letters around for no reason. But algebra is a simple and powerful idea: use a letter for a number you do not know yet, write down what you do know, and then work out the unknown step by step. It is how a spreadsheet formula works, how a loan payment is calculated, and how physics describes the world. This primer starts with the kinds of numbers and the rules for working with them, then shows how to solve equations, read graphs and think in functions.

Sister primers: [Everyday Numbers, Percentages and Estimates](everyday-numbers.md), [Probability and Chance](probability-and-chance.md), [Reading Charts and Data](reading-charts-and-data.md)

---

## I. Kinds of Numbers

### From counting to the real numbers

Numbers came in stages, each one added to solve a problem the earlier ones could not.

```mermaid
flowchart TD
  R["Real numbers<br/>every point on the number line"] --> Q["Rational numbers<br/>fractions: 1/2, −3/4, 0.25"]
  R --> I["Irrational numbers<br/>cannot be written as a fraction: √2, π"]
  Q --> Z["Integers<br/>whole numbers and their negatives: −2, −1, 0, 1, 2"]
  Z --> N["Natural numbers<br/>counting numbers: 1, 2, 3, …"]
```

- Natural numbers (1, 2, 3, …) count things.
- An **integer** is a whole number, positive, negative or zero. Negatives are needed for debts and temperatures below zero.
- A **rational** number can be written as a fraction of two integers, such as 3/4 or −5/2. All terminating or repeating decimals are rational.
- An **irrational** number cannot be written as a fraction. Its decimal goes on forever with no repeating pattern. √2 (about 1.41421…) and π (about 3.14159…) are examples.
- Together, rational and irrational numbers make up the **real numbers**.

The Greeks were shocked to find that √2 is irrational. A square with sides of 1 has a diagonal of √2, so a simple shape has a length that no fraction can give exactly. Euclid's *Elements* (about 300 BCE) contains a proof.

### The number line and negatives

The **number line** puts every real number at a point: zero in the middle, positive numbers to the right, **negative** numbers to the left. It makes size and order visible. −5 is less than −2, because it is further left, even though 5 is bigger than 2.

Negative numbers took a long time to be accepted. Chinese mathematicians used them by about 200 BCE, with red and black counting rods. The Indian mathematician Brahmagupta gave rules for them in 628 CE, treating them as debts. Many European mathematicians still called them "absurd" in the 1500s.

A number's distance from zero, ignoring its sign, is its absolute value: |−5| = 5.

### Rules for negatives

The rules for negatives follow from keeping the usual laws of arithmetic working.

- Adding a negative is like subtracting: 7 + (−3) = 4.
- Subtracting a negative is like adding: 7 − (−3) = 10. (Removing a debt of 3 makes you 3 richer.)
- A positive times a negative is negative: 3 × (−2) = −6. (Three debts of 2 are a debt of 6.)
- A **negative times a negative** is positive: (−3) × (−2) = 6.

Why is the last one true? Look at the pattern: (−3) × 2 = −6, (−3) × 1 = −3, (−3) × 0 = 0. Each time the second number drops by 1, the answer goes up by 3. Continue: (−3) × (−1) = 3, (−3) × (−2) = 6. Any other rule would break the pattern, and the distributive law with it.

---

## II. Doing Arithmetic in the Right Order

### Order of operations

What is 2 + 3 × 4? If you add first, you get 20. If you multiply first, you get 14. To make every calculation have one answer, mathematicians agree on an **order of operations**:

1. **Brackets** (parentheses) first.
2. Powers and roots.
3. Multiplication and division, from left to right.
4. Addition and subtraction, from left to right.

So 2 + 3 × 4 = 2 + 12 = 14. If you want the addition first, use brackets: (2 + 3) × 4 = 20. Spreadsheets and calculators follow the same rules. Many spreadsheet errors come from a missing bracket.

### Powers and roots

An **exponent** says how many times to multiply a number by itself. 2⁵ = 2 × 2 × 2 × 2 × 2 = 32. The rules of exponents follow from that meaning:

- Multiply powers of the same base by adding exponents: 2³ × 2⁴ = 2⁷.
- Divide by subtracting: 2⁷ ÷ 2³ = 2⁴.
- Any number to the power 0 is 1 (except 0⁰, which is a special case). This keeps the divide rule working: 2³ ÷ 2³ = 2⁰ = 1.
- A negative exponent means "one over": 2⁻³ = 1/8.

A **square root** undoes squaring. √49 = 7, because 7² = 49. Most square roots of whole numbers are irrational: √2, √3, √5.

---

## III. Algebra: Letters for Numbers

### Variables and expressions

A **variable** is a letter that stands for a number. It can stand for an unknown ("the number of tickets I can buy") or for a quantity that can change ("the time since I left home").

An **expression** combines numbers, variables and operations, such as 3x + 5. It has no equals sign. You can work out its value when you know x: if x = 4, then 3x + 5 = 17.

Variables let you state a rule once for every case. "A taxi charges $3 plus $2 per km" becomes: cost = 3 + 2k, where k is the number of kilometres. The expression holds for 1 km, 10 km or 37.5 km. Writing a rule in algebra is like writing a formula in a spreadsheet cell: you describe the calculation, not one result.

### Solving equations

An **equation** says that two expressions are equal: 3x + 5 = 20. Solving it means finding the value of x that makes it true.

The key rule: you can do the same thing to **both sides**, and the equation stays true. Think of a balance scale. If you take 5 from both pans, it stays balanced.

```mermaid
flowchart LR
  A["3x + 5 = 20"] -->|"take 5 from both sides"| B["3x = 15"]
  B -->|"divide both sides by 3"| C["x = 5"]
  C -->|"check: 3 × 5 + 5 = 20 ✓"| D["Done"]
```

Worked example: a phone plan costs $15 a month plus $0.10 per minute. Your bill is $27. How many minutes did you use?

1. Let m = minutes. Then 15 + 0.10m = 27.
2. Take 15 from both sides: 0.10m = 12.
3. Divide both sides by 0.10: m = 120.
4. Check: 15 + 0.10 × 120 = 15 + 12 = 27. ✓

You used 120 minutes. The aim at each step is to get the variable alone on one side.

### From words to an equation

Most real uses of algebra start as a **word problem**. The skill is to **translate** words into symbols.

Worked example: "Ana is 4 years older than twice Ben's age. Ana is 30. How old is Ben?"

1. Name the unknown: let b = Ben's age.
2. Translate: "twice Ben's age" is 2b; "4 years older than that" is 2b + 4; "Ana is 30" gives 2b + 4 = 30.
3. Solve: 2b = 26, so b = 13.
4. Check in words: twice 13 is 26, plus 4 is 30. ✓

Useful translations: "is" means =; "of" often means ×; "more than" means +; "per" means ÷.

### Formulas

A **formula** is an equation that links several quantities. Distance = speed × time, or d = st. Area of a circle = πr².

You can **rearrange** a formula to find any of its quantities, using the same both-sides rule. If d = st and you want t, divide both sides by s: t = d/s. Worked example: how long does a 240 km trip take at 80 km/h? t = 240 ÷ 80 = 3 hours.

---

## IV. Graphs

### The coordinate plane

The **coordinate** plane has two number lines at right angles: the horizontal **x-axis** and the vertical **y-axis**. They cross at the origin, (0, 0). Every point has a pair of coordinates (x, y): how far across, then how far up. The point (3, 2) is 3 to the right and 2 up.

René Descartes linked algebra and geometry in this way in 1637. Every equation in x and y becomes a picture: the set of all points that make it true. Every curve becomes an equation. This idea made much of later mathematics and physics possible.

### Straight lines

An equation of the form y = mx + b gives a straight line. It is called **linear**.

- m is the **slope**: how much y goes up for each step of 1 in x. A slope of 2 means steep; a slope of 0 means flat; a negative slope goes down.
- b is the **intercept**: the value of y where the line crosses the y-axis (where x = 0).

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#3b6fd8"
---
xychart-beta
  title "Taxi cost: y = 2x + 3"
  x-axis "Distance (km)" ["0", "1", "2", "3", "4", "5", "6"]
  y-axis "Cost ($)" 0 --> 16
  line [3, 5, 7, 9, 11, 13, 15]
```

In the taxi example, cost = 2k + 3. The intercept, 3, is the fixed charge. The slope, 2, is the price per km. Many everyday relations are linear: a fixed fee plus a rate. The graph lets you read off the cost for any distance, and compare two plans: where their lines cross, they cost the same.

---

## V. Functions

### Input, output

A **function** is a rule that gives exactly one **output** for each **input**. You put in a number, and the rule gives back one number.

```mermaid
flowchart LR
  I["Input: x = 4"] --> F["Function f:<br/>multiply by 2, add 3"]
  F --> O["Output: f(4) = 11"]
```

We write f(x) = 2x + 3. Then f(4) = 11 and f(0) = 3. The same idea is in a spreadsheet column (each row's result depends on its input), in a vending machine (button in, snack out), and in a computer program.

Functions are the language of change. How does the cost depend on distance? How does a population depend on time? How does braking distance depend on speed? Each answer is a function, and its graph shows the shape of the relation.

### Exponential functions

Not all change is linear. In an exponential function, such as f(x) = 2ˣ, the input is in the exponent, so the output multiplies by a fixed factor at each step: 1, 2, 4, 8, 16, 32… Such functions model compound interest, the early spread of an epidemic, and population growth (see [Everyday Numbers, Percentages and Estimates](everyday-numbers.md)). They grow slowly at first and then very fast, much faster than any straight line in the end.

---

## VI. More Tools

### Inequalities

An **inequality** compares two expressions with < (less than), > (greater than), ≤ or ≥. Many real questions are inequalities: "How many hours can I work and still earn under the tax limit?"

You solve an inequality like an equation, with one extra rule: if you multiply or divide both sides by a negative number, flip the sign. Worked example: −2x > 6. Divide both sides by −2 and flip: x < −3. (Check with x = −4: −2 × −4 = 8, and 8 > 6. ✓)

### Two equations at once

Sometimes there are two unknowns and two facts. A **system of equations** solves them together. Worked example: 3 coffees and 2 muffins cost $17; 1 coffee and 2 muffins cost $11. Subtract the second from the first: 2 coffees cost $6, so a coffee is $3. Then 3 + 2 muffins = 11, so a muffin is $4. On a graph, the solution is where the two lines cross.

### Curves: quadratics

A **quadratic** equation has a squared term, such as y = x² − 4. Its graph is a U-shaped curve, a **parabola**. The path of a thrown ball is close to a parabola. The quadratic formula, known in forms since Babylonian and Indian mathematics, solves any equation ax² + bx + c = 0.

---

## VII. Why Algebra Matters

### Proof, not just examples

Algebra lets you **prove** that something is true in **general**, for every number, not just check a few cases.

Worked example: is the sum of any two odd numbers always even? Try examples: 3 + 5 = 8, 7 + 9 = 16. That suggests yes, but examples cannot cover every case. Algebra can. Any odd number can be written as 2a + 1, where a is an integer. So two odd numbers are 2a + 1 and 2b + 1. Their sum is 2a + 2b + 2 = 2(a + b + 1), which is 2 times an integer: always even. ✓

This is the deeper power of algebra: it turns a pattern into a certainty.

---

## VIII. How We Know

Mathematics is not tested by experiment, as science is. A mathematical statement is known when it is proved from agreed starting points (axioms) by logical steps. The rules in this primer, such as the rules for negatives and exponents, follow from the basic laws of arithmetic: for example, that a × (b + c) = ab + ac.

The history shows how the ideas grew. The Babylonians solved quadratic problems about 4,000 years ago. Muhammad ibn Musa al-Khwarizmi wrote a book around 820 CE whose title gave us the word "algebra" (*al-jabr*, "restoring"), and his name gave us "algorithm". François Viète used letters for unknowns in the 1590s, and Descartes joined algebra and geometry in 1637.

On learning: studies show that worked examples help beginners learn algebra faster than solving problems alone (Sweller & Cooper 1985).

---

## IX. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A variable is a label, like 'a' for apples." | A variable stands for a number, such as the number of apples. |
| "Two negatives make a positive in addition too." | Only in multiplication and division. −3 + (−2) = −5. |
| "x² and 2x are the same." | x² is x × x; 2x is x + x. For x = 5, they are 25 and 10. |
| "The equals sign means 'the answer is'." | It means both sides are equal. 15 = 3x is as valid as 3x = 15. |
| "Checking many examples proves a rule." | Only a general argument proves it. One counterexample disproves it. |
| "√(a + b) = √a + √b." | Not true. √(9 + 16) = √25 = 5, but √9 + √16 = 7. |

---

## X. Open Questions

Algebra itself is settled. The open questions here are about learning and teaching it.

- **Why do so many people struggle?** Researchers debate how much is due to gaps in earlier number skills, to how algebra is taught, and to anxiety about maths.
- **Maths anxiety.** How to reduce it, and how much it causes poor performance rather than results from it.
- **Tools.** How calculators, spreadsheets and AI tools should change what people learn to do by hand.
- **Algebra for all.** Debates continue on when, and for whom, formal algebra should be required in school.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz thinking.numbers-and-algebra` to record how you did and schedule reviews.

1. [recall] Is 0.75 rational or irrational? What about π?
   <details><summary>Answer</summary>

   0.75 is rational: it equals 3/4. π is irrational: it cannot be written as a fraction, and its decimal never ends or repeats.
   </details>

2. [apply] Work out 10 − 2 × (3 + 1)².
   <details><summary>Answer</summary>

   Brackets first: 3 + 1 = 4. Power: 4² = 16. Multiply: 2 × 16 = 32. Subtract: 10 − 32 = −22.
   </details>

3. [apply] Solve 5x − 7 = 18.
   <details><summary>Answer</summary>

   Add 7 to both sides: 5x = 25. Divide by 5: x = 5. Check: 5 × 5 − 7 = 18. ✓
   </details>

4. [apply] A gym charges $40 to join plus $25 a month. Write the cost for m months. After how many months have you paid $240?
   <details><summary>Answer</summary>

   Cost = 40 + 25m. 40 + 25m = 240, so 25m = 200, and m = 8 months.
   </details>

5. [explain] In y = 3x − 2, what do the 3 and the −2 mean on a graph?
   <details><summary>Answer</summary>

   3 is the slope: y rises 3 for each step of 1 in x. −2 is the intercept: the line crosses the y-axis at −2.
   </details>

6. [explain] Why is a negative times a negative positive?
   <details><summary>Answer</summary>

   It keeps the laws of arithmetic consistent. In the pattern (−3) × 2 = −6, (−3) × 1 = −3, (−3) × 0 = 0, the answer goes up by 3 each step. Continuing gives (−3) × (−1) = 3. Any other rule would break the distributive law.
   </details>

7. [misconception] A student says "x² + x² = x⁴". What is wrong?
   <details><summary>Answer</summary>

   Adding like terms adds their counts: x² + x² = 2x². Exponents add when you multiply powers: x² × x² = x⁴.
   </details>

8. [explain] Why does algebra give more certainty than checking examples?
   <details><summary>Answer</summary>

   A variable stands for every number at once, so an algebraic argument covers all cases. Examples cover only the cases you tried, and the next one might fail.
   </details>

---

## Key References

- **Marecek, L., Anthony-Smith, M., & Honeycutt Mathis, A.** *Elementary Algebra 2e.* OpenStax, Rice University, 2020. https://openstax.org/books/elementary-algebra-2e/pages/preface
- **Marecek, L., & Honeycutt Mathis, A.** *Prealgebra 2e.* OpenStax, Rice University, 2020. https://openstax.org/books/prealgebra-2e/pages/preface
- **Common Core State Standards Initiative.** *High School: Algebra.* 2010. https://www.thecorestandards.org/Math/Content/HSA/
- **Al-Khwarizmi, M. ibn M.** *The Compendious Book on Calculation by Completion and Balancing* (*al-Kitāb al-mukhtaṣar fī ḥisāb al-jabr wal-muqābala*). Baghdad, about 820 CE.
- **Descartes, R.** *La Géométrie.* Appendix to *Discours de la méthode,* Leiden, 1637.
- **Euclid.** *Elements,* Book X. About 300 BCE.
- **Sweller, J., & Cooper, G. A.** "The Use of Worked Examples as a Substitute for Problem Solving in Learning Algebra." *Cognition and Instruction* 2, 1985. https://doi.org/10.1207/s1532690xci0201_3
- **Stewart, I.** *Taming the Infinite: The Story of Mathematics.* Quercus, 2008.
- **Ramirez, G., Shaw, S. T., & Maloney, E. A.** "Math Anxiety: Past Research, Promising Interventions, and a New Interpretation Framework." *Educational Psychologist* 53, 2018. https://doi.org/10.1080/00461520.2018.1447384

---

## Glossary

| Term | Definition |
|------|------------|
| **Integer** | A whole number, positive, negative or zero. |
| **Rational** | Describes a number that can be written as a fraction of two integers. |
| **Irrational** | Describes a number that cannot be written as a fraction, such as √2 or π. |
| **Real numbers** | All rational and irrational numbers: every point on the number line. |
| **Number line** | A line on which every real number has a point. |
| **Negative** | Less than zero. |
| **Order of operations** | The agreed order: brackets, powers, multiply and divide, add and subtract. |
| **Exponent** | A small raised number that says how many times to multiply a base by itself. |
| **Square root** | A number that, multiplied by itself, gives the original number. |
| **Variable** | A letter that stands for a number. |
| **Expression** | A combination of numbers, variables and operations, with no equals sign. |
| **Equation** | A statement that two expressions are equal. |
| **Formula** | An equation that links several quantities. |
| **Coordinate** | One of the numbers that locate a point, such as x and y. |
| **Slope** | How much y changes for each step of 1 in x on a line. |
| **Intercept** | Where a line crosses an axis; in y = mx + b, the value b. |
| **Linear** | Describes a relation whose graph is a straight line. |
| **Function** | A rule that gives exactly one output for each input. |
| **Inequality** | A statement that one expression is less or greater than another. |
| **Quadratic** | Describes an equation with a squared term; its graph is a parabola. |
| **Parabola** | The U-shaped graph of a quadratic. |
