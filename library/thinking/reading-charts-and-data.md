---
type: concept-primer
title: Reading Charts and Data
status: review
node: thinking.reading-charts-and-data
written: 2026-12-12
reviews:
  - date: 2026-12-14
    by: agent:fact-checker
    scope: facts
    notes: "Fact check of the body, quiz answers, references and cards. Checked:
      Chart arithmetic, margin of error, normal curve, 8 quiz answers, cards. 3
      fixed, 0 left for a person; see
      reports/fact-check/reading-charts-and-data.md."
---
# Reading Charts and Data

Charts are everywhere: in the news, at work, in health apps and in adverts. A good chart shows in a second what a page of numbers would hide. A bad or dishonest chart can make you believe something false just as fast. Reading data well is not about maths. It is a habit of asking a few questions every time: what is measured, how, compared with what, and who is missing? This primer gives that habit, the main chart types, the common tricks, and the difference between a pattern and a cause.

Sister primers: [Everyday Numbers, Percentages and Estimates](everyday-numbers.md), [Probability and Chance](probability-and-chance.md), [News and Media Literacy](news-and-media-literacy.md), [Numbers and Algebra](numbers-and-algebra.md), [Technical Analysis: Charts, Trends and Patterns](../equity-investing/technical-analysis.md)

---

## I. A Routine for Any Chart

### Read the frame before the picture

Before you look at the shape of a chart, read its frame. A routine:

```mermaid
flowchart LR
  T["1. Title:<br/>what does it claim<br/>to show?"] --> A["2. Axes and units:<br/>what is measured,<br/>on what scale?"]
  A --> S["3. Source:<br/>who made the data,<br/>and how?"]
  S --> P["4. Pattern:<br/>what changes,<br/>by how much?"]
  P --> Q["5. Question:<br/>compared with what?<br/>what is missing?"]
```

1. Read the **title**. Is it a neutral description, or a conclusion ("Crime soars")? A title that tells you what to see deserves a closer look.
2. Read the **axes**: what each one measures, its units, and where it starts. A rate per 100,000 people is not a count. Thousands are not millions.
3. Find the **source**. Who collected the data, and how? A national statistics office, a peer-reviewed study and an online poll differ in reliability.
4. Only then look at the pattern.
5. Ask what it is compared with, and what is left out.

This takes about ten seconds, and it prevents most misreadings.

---

## II. Data and Charts

### Two kinds of data

Data come in two broad kinds.

- **Categorical** data put things in groups: country, blood type, favourite brand, yes or no. You count how many are in each group.
- **Numerical** data are measured amounts: height, income, temperature, time. You can do arithmetic with them.

The kind of data decides which charts and summaries make sense. An "average blood type" means nothing. An average height does.

### Which chart for which job

Each common chart is good at one job.

| Chart | Best for | Watch out for |
|---|---|---|
| **Bar chart** | Comparing amounts across categories | Bars must start at zero |
| **Line chart** | Showing change over time | The time window chosen; uneven time steps |
| **Pie chart** | Showing parts of one whole (a few parts) | Hard to compare slices of similar size; slices must add to 100% |
| Histogram | Showing the distribution of one numerical variable | The width of the bins changes the look |
| **Scatter plot** | Showing the relationship between two numerical variables | A pattern is not proof of a cause |
| Table | Exact values; few items | Hard to see patterns in many numbers |

People judge positions along a common scale (as in bar and dot charts) more accurately than angles or areas (as in pie charts and bubbles). This was shown in experiments by William Cleveland and Robert McGill (1984). So when precise comparison matters, a bar chart usually beats a pie chart.

### Tables

A **table** is often the best choice for a few exact numbers. To read one, first read the title, then the **column** headings and the labels of each **row**, and check the units. Look for a total row or column, and check that parts add up. Then compare along a row or down a column, not at random. Check if the numbers are counts, percentages or rates, because a percent of a row and a percent of a column answer different questions.

### Maps

A **map** colours areas by a value, such as election results or disease rates. Maps mislead in a particular way: large areas catch the eye, even when few people live there. A US election map coloured by county looks mostly red, because many rural counties are large and thinly populated. A map scaled by population can tell a different story.

Maps of counts also mostly show where people live. A map of "number of coffee shops" and a map of "number of crimes" will both light up the cities. To compare places, the map should show rates (per 100,000 people), not counts, and you should remember that **land area** is not people.

---

## III. Common Tricks

### The axis that does not start at zero

In a bar chart, the length of each bar stands for the amount. If the y-axis starts above **zero**, the bars are **truncated**, and small differences look huge.

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#c2410c"
---
xychart-beta
  title "Same data, axis from 95: a 3-point gap looks like 4 times"
  x-axis ["Brand A", "Brand B"]
  y-axis "Satisfied customers (%)" 95 --> 99
  bar [96, 98.9]
```

In this chart, Brand B's bar looks about four times as tall as Brand A's. The real values are 96% and 98.9%: a gap of about 3 percentage points. With the axis from 0 to 100, the bars would look almost the same height.

For line charts, a non-zero axis is often fine, because a line shows change, not size. A chart of body temperature from 0 °C would hide a fever. But the chart should make the scale clear.

### Cherry-picked time windows

A line chart shows what happened in the time it covers. Choose the start and end with care and you can tell almost any story. A share price chart that starts at the lowest point of a crash shows a great "recovery". A temperature chart that starts in an unusually hot year can make warming seem to stop.

This is **cherry-picking**: choosing the data that suit a story and leaving out the rest. Ask why the chart starts and ends where it does. If you can, look at a longer **time window**.

### Log-scale charts

Some charts use a log scale on the y-axis: each step up is ten times bigger, not a fixed amount bigger. On a log scale, steady percentage growth is a straight line. This makes log charts good for comparing rates of growth, such as the early spread of an epidemic in different countries. But they can make big differences look small, and many readers do not notice the scale. Check the axis labels: 1, 10, 100, 1,000 in equal steps means a log scale.

---

## IV. Distributions

### Histograms and shape

A **histogram** shows how often each range of values occurs. It is a picture of a distribution.

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#3b6fd8"
---
xychart-beta
  title "Household income: a right-skewed distribution (illustrative)"
  x-axis "Income ($ thousands)" ["0-25", "25-50", "50-75", "75-100", "100-150", "150-200", "200+"]
  y-axis "Share of households (%)" 0 --> 25
  bar [17, 20, 17, 13, 16, 8, 9]
```

When you read a distribution, look at four things:

- Centre: where is the middle (the median or mean)?
- Spread: how wide is it?
- Shape: is it symmetric, like a bell, or lopsided?
- Unusual values: are there gaps or outliers?

A distribution with a long tail to the right, like income, is **skewed** right. In a right-skewed distribution, the mean is pulled above the median by the few large values. That is why "average income" can be well above what a typical household earns.

### Outliers

An **outlier** is a value far from the rest. It can be an error: a height of 17 m is a typo for 1.7 m. Or it can be the most important point in the data: the one patient who reacted badly to a drug, or the one month when sales fell. Do not delete outliers just because they are odd. Find out why they are there.

---

## V. Relationships

### Correlation

A scatter plot puts one variable on each axis, with one dot per case. If the dots slope upward, the two variables tend to rise together: a **positive** **correlation**. If they slope downward, one tends to fall as the other rises: a **negative** correlation. If they form a shapeless cloud, there is little correlation.

The correlation coefficient, r, runs from −1 to +1. Near +1 or −1 means the dots lie close to a straight line. Near 0 means no straight-line relationship. Height and weight in adults have a positive correlation of roughly 0.4 to 0.5: taller people tend to weigh more, with many exceptions. A strong correlation does not mean one variable changes the other by a lot; it means the dots are tight around a line.

### Correlation is not causation

Two things can move together without one causing the other. **Causation** is a stronger claim. There are three main reasons for a correlation without direct cause.

```mermaid
flowchart LR
  H["Hot weather<br/>(confounder)"] --> I["More ice cream sold"]
  H --> D["More drownings<br/>(more swimming)"]
  I -.->|"correlated, but<br/>no causal link"| D
```

1. A **confounder**: a third factor causes both. Ice cream sales and drownings rise together because hot weather causes both.
2. **Reverse** cause: the effect causes the "cause". People who use more sunscreen get more sunburn, because people who spend more time in strong sun use more sunscreen.
3. Chance: with enough variables, some will correlate by luck. US cheese consumption and deaths by becoming tangled in bedsheets moved together closely for a decade (Vigen 2015).

To show causation, the best evidence is an experiment where chance decides who gets the treatment (see [How Science Works](../science/how-science-works.md)). Without one, look for a dose-response pattern, a plausible mechanism, and the same result in many different studies.

### When combining groups reverses a trend

Sometimes a trend that holds in every group reverses when the groups are combined. This is **Simpson's paradox**. In a famous 1973 case, the University of California, Berkeley, admitted a smaller share of women than men overall. But in most departments, women were admitted at equal or higher rates. Women had applied more often to departments that admitted few applicants of either sex (Bickel, Hammel & O'Connell 1975). The overall number hid the real pattern. When a total and its parts disagree, look at the parts.

### Trend lines

A regression line is a straight line drawn through a scatter plot to summarise the trend. Its slope says how much one variable changes, on average, for each unit of the other. It is useful within the range of the data. Extending it far beyond that range is risky: a trend in children's growth from age 2 to 10 does not predict a 4-metre adult.

---

## VI. Samples and Polls

### Samples and populations

Most data come from a **sample**: a smaller group chosen to stand for a larger **population**. A poll of 1,000 voters stands for millions. A sample works only if it is chosen well. The best way is a **random sample**, where every member of the population has a known chance of being chosen. Then the sample tends to resemble the population in every way, including ways you did not think of.

The size of the population matters little. A well-chosen random sample of 1,000 gives about the same accuracy for a town of 50,000 as for a country of 300 million.

### Who is missing?

**Sampling bias** happens when the way a sample is chosen leaves some groups out or over-counts others. The most famous case: in 1936, the *Literary Digest* magazine mailed ballots to about ten million people, got over two million back, and predicted that Alf Landon would beat Franklin Roosevelt. Roosevelt won in a landslide. The magazine had drawn its sample largely from lists of car owners and telephone users, who were richer than average in the Depression, and only about a quarter of those it asked replied (Squire 1988). A huge biased sample is worse than a small random one.

A related trap is **survivorship** bias: looking only at those who survived a process. In the Second World War, the statistician Abraham Wald studied bullet holes on returning bombers. The planes that came back had few holes near the engines. Wald's point was that planes hit there did not come back, so those were the places that needed more armour.

### Margin of error

Even a perfect random sample varies by chance. A poll's **margin of error** says how far the result might be from the true value. For a random sample of 1,000 people, the margin of error is about ±3 percentage points, at 95% confidence. So a poll showing 48% for one candidate and 46% for another is consistent with either one leading.

The margin of error covers only random sampling error. It does not cover bias from who answers, how questions are worded, or people changing their minds. Real poll errors are often larger than the stated margin.

---

## VII. How We Know

- **Perception experiments.** Cleveland and McGill (1984) measured how accurately people read positions, lengths, angles and areas, and ranked chart types.
- **Statistics.** The behaviour of random samples and margins of error follows from probability theory and is confirmed by simulation.
- **Case studies of failures.** The *Literary Digest* poll (1936), the Berkeley admissions data (1975) and Wald's bomber analysis show how data mislead in practice.
- **Guidelines.** The American Statistical Association's GAISE report sets out what every school leaver should understand about data.

---

## VIII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A bigger sample is always better." | A huge biased sample is worse than a small random one. How the sample is chosen matters more. |
| "If two things are correlated, one causes the other." | A confounder, reverse cause or chance can explain a correlation. |
| "The margin of error covers all errors in a poll." | It covers only random sampling error, not bias or bad questions. |
| "A chart can't lie if the numbers are right." | Axis choices, time windows and chart type can give a false impression with true numbers. |
| "Outliers are mistakes to remove." | Some are errors, but some are the most important points. Find out why they are there. |
| "A national poll needs millions of people." | About 1,000 random people give a margin of about ±3 points, whatever the country's size. |

---

## IX. Open Questions

- **Falling poll response rates.** Fewer people answer polls than in the past. How well weighting fixes the resulting bias is debated.
- **Big data and bias.** Data from phones and websites cover millions of people, but not a random sample. How to correct for who is missing is an active field.
- **Chart literacy.** Which ways of teaching people to read charts work best, and for how long?
- **Uncertainty in charts.** How to show uncertainty (ranges, error bars) so that most readers understand it is not yet settled.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz thinking.reading-charts-and-data` to record how you did and schedule reviews.

1. [recall] What should you read before you look at the pattern in a chart?
   <details><summary>Answer</summary>

   The title, the axes and their units (and where they start), and the source.
   </details>

2. [apply] You want to show how the price of petrol changed each month over five years. Which chart, and why?
   <details><summary>Answer</summary>

   A line chart. It is the best chart for showing change over time.
   </details>

3. [explain] A bar chart shows two products at 96% and 98.9% satisfaction, but one bar looks about four times taller. What is going on?
   <details><summary>Answer</summary>

   The y-axis does not start at zero; it is truncated, perhaps at 95%. Bar length no longer matches the amount, so a 3-point gap looks huge.
   </details>

4. [explain] Towns with more churches have more crime. Give a better explanation than "churches cause crime".
   <details><summary>Answer</summary>

   A confounder: population. Bigger towns have more churches and more crime. Compare rates per person instead of counts.
   </details>

5. [misconception] "Our online poll of 200,000 readers proves most people agree with us." What is wrong?
   <details><summary>Answer</summary>

   The sample is not random. People who read the site and choose to answer differ from the population. A huge biased sample, like the 1936 Literary Digest poll, can be very wrong.
   </details>

6. [apply] A poll of 1,000 random voters shows 51% for A and 49% for B. Can you say A leads?
   <details><summary>Answer</summary>

   No. The margin of error is about ±3 points, so the race is too close to call. And other errors (who answers, wording) may add more.
   </details>

7. [explain] Why did Abraham Wald say to armour the parts of returning bombers that had few bullet holes?
   <details><summary>Answer</summary>

   Survivorship bias. Only planes that survived came back. Planes hit in those places did not return, so those were the most dangerous places to be hit.
   </details>

8. [explain] Why is the mean income higher than the median in a right-skewed distribution?
   <details><summary>Answer</summary>

   A few very large values in the long right tail pull the mean up. The median, the middle value, is not affected by how large the top values are.
   </details>

---

## Key References

- **American Statistical Association.** *GAISE II: Pre-K–12 Guidelines for Assessment and Instruction in Statistics Education.* ASA, 2020. https://www.amstat.org/education/guidelines-for-assessment-and-instruction-in-statistics-education-(gaise)-reports
- **Illowsky, B., & Dean, S.** *Introductory Statistics 2e.* OpenStax, Rice University, 2023. https://openstax.org/books/introductory-statistics-2e/pages/preface
- **Cleveland, W. S., & McGill, R.** "Graphical Perception: Theory, Experimentation, and Application to the Development of Graphical Methods." *Journal of the American Statistical Association* 79, 1984. https://doi.org/10.1080/01621459.1984.10478080
- **Bickel, P. J., Hammel, E. A., & O'Connell, J. W.** "Sex Bias in Graduate Admissions: Data from Berkeley." *Science* 187, 1975. https://doi.org/10.1126/science.187.4175.398
- **Squire, P.** "Why the 1936 Literary Digest Poll Failed." *Public Opinion Quarterly* 52, 1988. https://doi.org/10.1086/269085
- **Mangel, M., & Samaniego, F. J.** "Abraham Wald's Work on Aircraft Survivability." *Journal of the American Statistical Association* 79, 1984. https://doi.org/10.1080/01621459.1984.10478038
- **Cairo, A.** *How Charts Lie: Getting Smarter about Visual Information.* W. W. Norton, 2019.
- **Huff, D.** *How to Lie with Statistics.* W. W. Norton, 1954.
- **Tufte, E. R.** *The Visual Display of Quantitative Information,* 2nd edition. Graphics Press, 2001.
- **Vigen, T.** *Spurious Correlations.* Hachette, 2015. https://www.tylervigen.com/spurious-correlations
- **Spiegelhalter, D.** *The Art of Statistics: Learning from Data.* Pelican, 2019.

---

## Glossary

| Term | Definition |
|------|------------|
| **Axes** | The reference lines of a chart, with scales and units. |
| **Source** | Where the data came from and who collected them. |
| **Categorical** | Describes data that put things in groups. |
| **Numerical** | Describes data that are measured amounts. |
| **Bar chart** | A chart that compares amounts with bars of different lengths. |
| **Line chart** | A chart that shows change over time with a line. |
| **Pie chart** | A circle divided into slices that show parts of a whole. |
| **Histogram** | A chart that shows how often each range of values occurs. |
| **Scatter plot** | A chart with one dot per case, showing two numerical variables. |
| **Truncated** | Describes an axis that does not start at zero. |
| **Cherry-picking** | Choosing only the data that support a story. |
| **Skewed** | Describes a distribution with a long tail on one side. |
| **Outlier** | A value far from the others. |
| **Correlation** | How closely two variables move together. |
| **Causation** | One thing producing a change in another. |
| **Confounder** | A third factor that causes two things, making them correlate. |
| **Simpson's paradox** | A trend in every group that reverses when the groups are combined. |
| **Sample** | A smaller group chosen to stand for a larger population. |
| **Population** | The whole group that a study wants to learn about. |
| **Random sample** | A sample in which each member of the population has a known chance of being chosen. |
| **Sampling bias** | Error from a sample that leaves out or over-counts some groups. |
| **Survivorship bias** | Error from looking only at cases that survived a process. |
| **Margin of error** | How far a sample result may be from the true value because of random sampling. |
