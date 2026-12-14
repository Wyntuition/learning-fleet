---
type: concept-primer
title: Everyday Numbers, Percentages and Estimates
status: review
node: thinking.everyday-numbers
written: 2026-12-12
reviews:
  - date: 2026-12-14
    by: agent:fact-checker
    scope: facts
    notes: "Fact check of the body, quiz answers, references and cards. Checked:
      Percentages, compound growth, estimates, 8 quiz answers, cards. 0 fixed, 1
      left for a person; see reports/fact-check/everyday-numbers.md."
---
# Everyday Numbers, Percentages and Estimates

Numbers are everywhere in daily life: prices, pay rises, loan rates, medical risks, news about budgets and populations. You do not need advanced maths to handle them. You need number sense: a feel for how big numbers are, how percentages work, how to compare fairly, and how to estimate an answer in your head. In an OECD survey of adults in rich countries, about a quarter scored at or below the lowest level of numeracy (OECD 2019). This primer covers the tools that matter most, each with a worked example.

Sister primers: [Reading Charts and Data](reading-charts-and-data.md), [Probability and Chance](probability-and-chance.md), [Numbers and Algebra](numbers-and-algebra.md)

---

## I. How Big Is a Number?

### Thousand, million, billion

Big numbers are easy to write and hard to feel. A **thousand** is 1,000. A **million** is a thousand thousands (1,000,000). A **billion** is a thousand millions (1,000,000,000). The words sound alike, but the gaps are huge.

| Number | Written | As seconds |
|---|---|---|
| One thousand | 1,000 | About 17 minutes |
| One million | 1,000,000 | About 11.5 days |
| One billion | 1,000,000,000 | About 32 years |
| One trillion | 1,000,000,000,000 | About 32,000 years |

So when a news story mixes millions and billions, the difference is not small: it is a factor of a thousand. A city budget of $5 billion is a thousand times a project of $5 million. Converting to a familiar unit, such as seconds or "per person", makes big numbers easier to feel.

### Powers of ten

For very big and very small numbers, scientists use **powers of ten**. 10³ means 10 × 10 × 10 = 1,000. 10⁶ is a million. 10⁻³ is one thousandth (0.001).

**Scientific notation** writes a number as a value between 1 and 10 times a power of ten. The distance from Earth to the Sun is about 150,000,000 km, or 1.5 × 10⁸ km. A human cell is about 0.00001 m wide, or 1 × 10⁻⁵ m. The power of ten tells you the size at a glance. Each step up the power is ten times bigger, so 10⁸ is a hundred times 10⁶, not "two more".

---

## II. Parts of a Whole

### Fractions, decimals and percentages

A part of a whole can be written in three ways that mean the same thing.

| **Fraction** | **Decimal** | **Percent** |
|---|---|---|
| 1/2 | 0.5 | 50% |
| 1/4 | 0.25 | 25% |
| 1/5 | 0.2 | 20% |
| 1/10 | 0.1 | 10% |
| 3/4 | 0.75 | 75% |
| 1/3 | 0.333… | about 33% |

"Percent" means "per hundred". 25% is 25 out of 100, which is the same as 1 out of 4. To change a fraction to a percent, divide and multiply by 100: 3/8 = 0.375 = 37.5%.

People often understand frequencies ("1 in 5") more easily than percentages ("20%"), especially for risks (Gigerenzer & Hoffrage 1995). When you explain a number to someone else, "out of" is often clearer.

### Finding a percent of a number

To find a **percent of** a number, change the percent to a decimal and multiply.

Worked example: a jacket costs $80 and is 30% off. What is the saving, and the new price?

1. 30% = 0.30.
2. Saving: 0.30 × $80 = $24.
3. New price: $80 − $24 = $56. (Or: you pay 70%, and 0.70 × $80 = $56.)

A mental shortcut: 10% is easy (move the decimal point one place: 10% of $80 is $8). Then 30% is three times that, $24. And 5% is half of 10%. Tips, discounts and taxes all become quick.

---

## III. Change

### Percentage change

**Percentage change** compares a change to where you started:

percentage change = (new − old) ÷ old × 100

Worked example: rent goes from $1,200 to $1,320 a month. The **increase** is $120. $120 ÷ $1,200 = 0.10, so the rent rose by 10%.

A trap: an increase and a **decrease** of the same percent do not cancel. If a share price falls 50% from $100 to $50, it must then rise 100% to get back to $100. A 50% rise only takes it to $75. The base changes after each step. So "down 20% then up 20%" leaves you 4% below where you started (0.8 × 1.2 = 0.96).

### Points versus percent

When the thing that changes is itself a percentage, be careful. If an interest rate goes from 4% to 5%, it has gone up by one **percentage point**. But in percentage terms, it has gone up by 25%, because 1 is a quarter of 4.

Both statements are true, and they sound very different. News stories sometimes choose the bigger-sounding one. "Unemployment rose 50%" might mean it went from 2% to 3%: one percentage point. Always ask which is meant.

### Compound growth

When something grows by a fixed percent each period, the growth is **compound**: each period's growth is added to the base for the next. Money in a savings account, a population, or a debt on a credit card can all grow this way.

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#3b6fd8"
---
xychart-beta
  title "$1,000 growing at 7% a year, compounded"
  x-axis "Years" ["0", "10", "20", "30", "40"]
  y-axis "Value ($)" 0 --> 16000
  line [1000, 1967, 3870, 7612, 14974]
```

Compound growth looks slow at first and then fast. A handy shortcut is the **rule of 70**: divide 70 by the growth rate in percent to get the doubling time. At 7% a year, money doubles in about 10 years. At 2% a year, prices double in about 35 years. The rule works because of how exponential growth behaves; it is a good approximation for rates up to about 10%.

---

## IV. Fair Comparisons

### Ratios and rates

A **ratio** compares two amounts: a recipe with 2 cups of flour to 1 cup of sugar has a ratio of 2:1. A **rate** is a ratio with different units: kilometres per hour, dollars per litre, deaths per 100,000 people.

The **unit price** is a rate that makes shopping fair: the price per gram, per litre or per item. Worked example: a 500 g box of cereal costs $4.00, and a 750 g box costs $5.40. Per 100 g: $4.00 ÷ 5 = $0.80, and $5.40 ÷ 7.5 = $0.72. The big box is cheaper per gram. (Bigger is not always cheaper; checking the unit price is how you know.)

### Proportion and scale

Two amounts are in **proportion** when they change by the same factor. If a recipe for 4 people needs 300 g of rice, then for 6 people you need 300 × 6/4 = 450 g.

A map **scale** is a proportion too. On a 1:50,000 map, 1 cm stands for 50,000 cm, which is 500 m. So 4 cm on the map is 2 km on the ground. Proportions only work when things really grow together. Cooking time does not double when you double a recipe.

### Per person, not total

A **total** can mislead when groups differ in size. A large country has more of almost everything than a small one: more cars, more crimes, more doctors. To compare fairly, divide by the population to get a rate **per person** (per capita), or per 100,000 people.

Worked example: Country A has 10,000 road deaths and 300 million people. Country B has 3,000 and 50 million. Country A has more deaths, but per 100,000 people: A has 10,000 ÷ 3,000 = about 3.3, and B has 3,000 ÷ 500 = 6. Country B's roads are almost twice as deadly per person.

---

## V. Estimating

### Rounding

To **round** a number is to keep only the digits that matter. 4,872 rounded to the nearest thousand is 5,000. The number of **significant** figures says how many digits carry real information. A measurement of "1.50 m" claims more precision than "1.5 m".

A common mistake is false precision. If a survey of 1,000 people says "37.4826% agree", the extra digits mean nothing; the survey's margin of error is about 3 percentage points. Report "about 37%". Rounding also makes mental maths easy: $19.95 × 4 is about $20 × 4 = $80.

### Fermi estimation

The physicist Enrico **Fermi** was famous for good guesses at questions that seem impossible: how many piano tuners work in Chicago? The method: break the question into parts you can **estimate**, and multiply.

```mermaid
flowchart LR
  Q["How many piano tuners<br/>in a city of 3 million?"] --> A["Households: about 1 million<br/>(3 people each)"]
  A --> B["1 in 20 has a piano:<br/>50,000 pianos"]
  B --> C["Each tuned once a year:<br/>50,000 tunings a year"]
  C --> D["A tuner does 4 a day,<br/>250 days: 1,000 a year"]
  D --> E["50,000 ÷ 1,000<br/>≈ 50 tuners"]
```

Each guess may be off, but errors tend to cancel, and the answer is usually within a factor of a few of the truth. Fermi estimation is useful to check claims, plan projects, and decide if a number in the news makes sense.

### Is the answer the right size?

Before you trust a number, do a **sanity check**: is it about the right size? This means checking the **order of magnitude**: is it in the tens, thousands or millions?

Worked example: a story says a city of 500,000 people uses 2 billion litres of water a day. Per person, that is 2,000,000,000 ÷ 500,000 = 4,000 litres a day. A typical home use is about 150–300 litres per person per day. So either the number includes industry and farms, or someone has slipped a zero (or three). A quick per-person check catches many such errors.

---

## VI. Units

### Keep track of units

A number without a **unit** is meaningless. "Speed 100" could be km/h or miles per hour, which differ by about 60%. In 1999, NASA lost the Mars Climate Orbiter, a $125 million probe, because one team's software used pound-force seconds and another expected newton seconds. The probe flew too close to Mars and was destroyed (NASA 1999).

To **convert** units, multiply by a fraction that equals 1. Worked example: how many seconds in a day? 1 day × (24 hours / 1 day) × (60 minutes / 1 hour) × (60 seconds / 1 minute) = 86,400 seconds. The units cancel like numbers, which shows you set up the calculation correctly.

---

## VII. Summarising Numbers

### Mean, median and mode

An average summarises a set of numbers in one value. There are three common kinds.

| Kind | How to find it | Example: 2, 3, 3, 5, 37 |
|---|---|---|
| **Mean** | Add them up and divide by how many | (2 + 3 + 3 + 5 + 37) ÷ 5 = 10 |
| **Median** | The middle value when sorted | 3 |
| **Mode** | The most common value | 3 |

The mean is pulled by extreme values. Here, one value (37) lifts the mean to 10, though four of the five values are 5 or less. Incomes are like this: a few very high earners pull the mean far above what a typical person earns. So for income, house prices and wealth, the median is usually a better "typical" value. In the US in 2023, median household income was about $80,600, while the mean was about $114,900 (US Census Bureau 2024).

### Relative and absolute risk

Health news often reports **relative risk**: "Eating X raises your risk of disease Y by 50%." This sounds alarming. But you also need the **absolute risk**: how common the disease is to start with.

Worked example: if 2 in 1,000 people get a disease, a 50% rise takes it to 3 in 1,000. The absolute increase is 1 in 1,000. That may still matter, but it is very different from what "50% higher" suggests. Good reporting gives both numbers, ideally as "out of" frequencies.

### Logarithmic scales

Some scales go up by multiplying, not adding. On a logarithmic scale, each step means ten times more (or another fixed factor). Earthquake magnitude, sound in decibels and acidity in pH all work this way. A magnitude 7 earthquake shakes the ground 10 times more than a magnitude 6, and releases about 32 times more energy. A sound of 90 dB is 10 times more intense than 80 dB. Reading such a scale as if it went up by adding makes big differences look small.

---

## VIII. How We Know

- **Adult numeracy surveys.** The OECD Survey of Adult Skills (PIAAC) tests adults in many countries on everyday maths tasks such as reading a pay slip or a dosage table.
- **Risk communication research.** Gigerenzer and Hoffrage (1995) showed that people solve probability problems much better when the data are given as natural frequencies ("10 out of 1,000") than as percentages.
- **Number sense research.** Studies of how people judge large numbers find that we compress them: a billion "feels" much closer to a million than it is (Landy, Silbert & Goldin 2013).
- **Real errors.** Investigations such as the Mars Climate Orbiter report show the cost of unit mistakes.

---

## IX. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A 50% drop followed by a 50% rise gets you back to where you started." | You end at 75%. The base changes after each step. |
| "A million and a billion are close." | A billion is a thousand times a million: 11 days of seconds versus 32 years. |
| "The average income is what a typical person earns." | The mean is pulled up by high earners. The median is closer to typical. |
| "A rate going from 2% to 3% is a 1% rise." | It is a 1 percentage point rise, which is a 50% rise. |
| "More decimal places means a more accurate number." | Extra digits beyond the real precision are false precision. |
| "Bigger packs are always cheaper per gram." | Often, but not always. Check the unit price. |

---

## X. Open Questions

- **How to teach number sense.** Which methods best build adults' feel for numbers is still studied.
- **Communicating risk.** How to present risks so that the public understands them, without causing fear or false comfort, is an active field.
- **Why people misjudge large numbers.** Researchers debate how much comes from how numbers are named and how much from how the mind represents size.
- **Numeracy and decisions.** How strongly numeracy affects health, money and voting decisions, once education is accounted for, is not fully known.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz thinking.everyday-numbers` to record how you did and schedule reviews.

1. [recall] About how long is a million seconds, and a billion seconds?
   <details><summary>Answer</summary>

   A million seconds is about 11.5 days. A billion seconds is about 32 years.
   </details>

2. [apply] A $60 meal and you want to leave a 15% tip. How much is the tip? Do it in your head.
   <details><summary>Answer</summary>

   10% is $6, 5% is half of that ($3), so 15% is $9.
   </details>

3. [apply] A price drops 20%, then rises 20%. Is it back to the start? If not, where?
   <details><summary>Answer</summary>

   No. 0.8 × 1.2 = 0.96, so it is 4% below the start. The 20% rise is taken on a smaller base.
   </details>

4. [explain] Why can "a 33% rise" and "a 1 percentage point rise" describe the same change?
   <details><summary>Answer</summary>

   If a rate goes from 3% to 4%, it rises by 1 percentage point. That 1 point is a third of the starting 3, so in percentage terms it is a 33% rise.
   </details>

5. [apply] At 5% a year, about how long does it take an investment to double?
   <details><summary>Answer</summary>

   Rule of 70: 70 ÷ 5 = 14 years.
   </details>

6. [explain] Why is median household income usually lower than mean household income?
   <details><summary>Answer</summary>

   A few very high incomes pull the mean up. The median is the middle value, so it is not pulled by extremes.
   </details>

7. [misconception] "Drug X doubles your risk of a rare side effect, so it is dangerous." What else do you need to know?
   <details><summary>Answer</summary>

   The absolute risk. If the side effect affects 1 in 100,000 people, doubling it makes 2 in 100,000. That is a small absolute change, which must be weighed against the drug's benefits.
   </details>

8. [apply] Estimate how many litres of water a family of four uses in a year, if each person uses about 150 litres a day.
   <details><summary>Answer</summary>

   4 × 150 = 600 litres a day. 600 × 365 ≈ 600 × 400 = 240,000, minus a bit: about 220,000 litres a year.
   </details>

---

## Key References

- **OECD.** *Skills Matter: Additional Results from the Survey of Adult Skills.* OECD Publishing, 2019. https://doi.org/10.1787/1f029d8f-en
- **OECD.** *PIAAC Numeracy Framework.* OECD, 2012 and updates. https://www.oecd.org/en/about/programmes/piaac.html
- **Gigerenzer, G., & Hoffrage, U.** "How to Improve Bayesian Reasoning without Instruction: Frequency Formats." *Psychological Review* 102, 1995. https://doi.org/10.1037/0033-295X.102.4.684
- **Landy, D., Silbert, N., & Goldin, A.** "Estimating Large Numbers." *Cognitive Science* 37, 2013. https://doi.org/10.1111/cogs.12028
- **Spiegelhalter, D.** *The Art of Statistics: Learning from Data.* Pelican, 2019.
- **Blastland, M., & Dilnot, A.** *The Tiger That Isn't: Seeing Through a World of Numbers.* Profile Books, 2007.
- **NASA.** *Mars Climate Orbiter Mishap Investigation Board Phase I Report.* 1999. https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf
- **US Census Bureau.** *Income in the United States: 2023.* Report P60-282, 2024. https://www.census.gov/library/publications/2024/demo/p60-282.html
- **Common Core State Standards Initiative.** *Mathematics Standards: Ratios and Proportional Relationships.* 2010. https://www.thecorestandards.org/Math/
- **Paulos, J. A.** *Innumeracy: Mathematical Illiteracy and Its Consequences.* Hill and Wang, 1988.

---

## Glossary

| Term | Definition |
|------|------------|
| **Million** | A thousand thousands: 1,000,000. |
| **Billion** | A thousand millions: 1,000,000,000. |
| **Powers of ten** | Numbers such as 10³ = 1,000, written as 10 multiplied by itself. |
| **Scientific notation** | Writing a number as a value from 1 to 10 times a power of ten. |
| **Fraction** | A part of a whole written as one number over another, such as 3/4. |
| **Decimal** | A number written with a decimal point, such as 0.75. |
| **Percent** | Per hundred: 25% means 25 out of 100. |
| **Percentage change** | The change divided by the starting value, times 100. |
| **Percentage point** | The unit for the difference between two percentages. |
| **Compound** | Describes growth in which each period's growth adds to the base. |
| **Rule of 70** | Doubling time is about 70 divided by the growth rate in percent. |
| **Ratio** | A comparison of two amounts, such as 2:1. |
| **Rate** | A ratio of amounts with different units, such as km per hour. |
| **Unit price** | The price per unit of amount, such as per 100 g. |
| **Proportion** | A relation in which two amounts change by the same factor. |
| **Per capita** | Per person. |
| **Round** | To shorten a number to the digits that matter. |
| **Significant figures** | The digits of a number that carry real information. |
| **Fermi estimation** | Estimating a hard quantity by breaking it into parts you can guess. |
| **Order of magnitude** | The size of a number as a power of ten. |
| **Mean** | The sum of values divided by their count. |
| **Median** | The middle value when values are sorted. |
| **Relative risk** | How much a risk changes compared with the starting risk. |
| **Absolute risk** | The actual chance of an event, such as 3 in 1,000. |
| **Logarithmic scale** | A scale on which each step multiplies the value by a fixed factor. |
