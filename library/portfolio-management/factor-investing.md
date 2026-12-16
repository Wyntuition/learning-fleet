---
type: concept-primer
title: Factor Investing and Investment Styles
status: stable
node: portfolio-management.factor-investing
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/factor-investing.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Factor Investing and Investment Styles

For decades, investors described their approach in words: "value", "growth", "quality", "small companies". From the 1990s, academic research turned these words into measurable factors, showed that some of them had earned extra returns over long periods, and gave investors a way to check whether a fund manager's results came from skill or simply from leaning toward a known factor. Today factors shape how professionals build portfolios, classify managers, measure performance and design low-cost "smart beta" funds. This primer explains what factors are, the main equity factors and their evidence, the debate over why they pay, how factor models break returns into parts, how investment styles are classified, and the limits of factor investing.

This primer teaches. It does not qualify anyone to manage money, and it is not investment advice. Past factor returns do not guarantee future ones; every factor has had long periods of losses.

Sister primers: [Return and Risk](../equity-investing/return-and-risk.md), [Building an Equity Portfolio](../equity-investing/portfolio-construction.md)

---

## I. What Factors Are

### Common drivers of return

A **factor** is a characteristic shared by many securities that helps explain why their returns differ. Shares that are cheap, or small, or have risen recently, tend to move together and, over long periods, have earned different average returns from shares without those traits.

The first factor is the market itself. The capital asset pricing model (CAPM) says that a share's expected return depends only on its beta, its sensitivity to the whole market. From the 1970s onward, researchers found patterns that beta did not explain: small companies and cheap companies earned more than their betas predicted. In 1992 and 1993, Eugene Fama and Kenneth French showed that adding size and value factors to the market explained these returns much better (Fama and French 1993). Their three-factor model, later extended, became the standard way to describe equity returns.

A **factor premium** is the average extra return a factor has earned, usually measured by a long-short portfolio: for example, buying the cheapest 30% of shares and selling short the most expensive 30%. Researchers publish these factor returns, back to 1926 for the US, in sources such as Kenneth French's data library.

---

## II. The Main Equity Factors

### Value, size, momentum, quality and low volatility

Hundreds of factors have been proposed, but five are the best documented, have worked in many countries and time periods, and are widely used in practice:

| Factor | Buys | Sells (or avoids) | Typical measure | Notes |
|---|---|---|---|---|
| **Value** | Cheap shares | Expensive shares | Book-to-price, earnings yield, cash flow yield | Earned a premium over the long run, but lagged badly from about 2007 to 2020 |
| **Size** | Small companies | Large companies | Market value | Premium weaker since its discovery in 1981, and mostly among the smallest, least liquid shares |
| **Momentum** | Recent winners | Recent losers | Return over the past 12 months, skipping the last month | Strong long-run premium; prone to sudden "crashes" after market rebounds, as in 2009 |
| **Quality** | Profitable, stable, low-debt firms | Unprofitable, unstable, indebted firms | Return on equity, profitability, earnings stability, leverage | Added to the Fama-French model in 2015 as profitability |
| **Low volatility** | Low-volatility or low-beta shares | High-volatility shares | Past volatility or beta | Has earned returns similar to the market with less risk, against CAPM |

- The **value factor** buys shares that are cheap compared with their book value, earnings or cash flow. It is the oldest idea in investing, going back to Graham and Dodd in the 1930s.
- The **size factor** buys small companies. Banz (1981) first documented it in the US.
- The **momentum factor** buys shares that have risen most over the past year and sells those that have fallen most (Jegadeesh and Titman 1993). Carhart (1997) added it to the Fama-French model to explain mutual fund returns.
- The **quality factor** buys profitable, stable companies with strong balance sheets. Fama and French added profitability and investment (conservative versus aggressive asset growth) factors in their five-factor model of 2015; Asness, Frazzini and Pedersen (2019) defined a broader "quality minus junk" factor.
- The **low volatility factor** buys shares with low past volatility or beta. Under CAPM, they should earn less; in practice they have earned about as much as the market with less risk (Frazzini and Pedersen 2014).

Factors also exist in other markets: carry and momentum in currencies and commodities, term and credit factors in bonds.

---

## III. Why Factors Might Pay

### Risk, behavior or constraints

Why would a factor earn extra return year after year? There are three kinds of explanation, and which is right matters for whether the premium will last.

- **A risk premium**: factor investors are paid for bearing a risk that others want to avoid. Cheap companies are often in trouble and may do especially badly in recessions, so investors demand a higher return to hold them. If this is the reason, the premium should last, because the risk is real, but investors will sometimes suffer just when losses hurt most.
- **A behavioral explanation**: investors make systematic errors. They may extrapolate past growth too far, overpaying for glamorous growth shares and underpaying for dull value shares; or they may react slowly to news, which creates momentum. If this is the reason, the premium may shrink as more investors exploit it, unless the errors are deep and lasting.
- **Constraints**: some investors cannot use leverage, so they buy high-beta shares to get more market exposure, which bids up their prices and lowers their returns. This is one explanation for the low volatility factor. Benchmarks and career risk also push managers away from shares that might make them look bad.

The debate is unsettled. Most researchers think the answer differs by factor, and that several explanations work at once.

---

## IV. Factor Models

### Breaking returns into parts

A **factor model** explains a portfolio's returns as the sum of its exposures to factors plus a remainder. It is estimated by regressing the portfolio's excess returns (over the risk-free rate) on the returns of the factors:

> Excess return = alpha + b₁ × market factor + b₂ × size factor + b₃ × value factor + … + noise

Each coefficient is a **factor loading**: how much the portfolio leans toward that factor. **Alpha** is what is left: the part of the return not explained by the factors, often read as the manager's skill.

Example: a fund has earned 9% a year above the risk-free rate. A regression finds a market loading of 1.0, a value loading of 0.5 and a size loading of 0.3. Over the same period, the market factor earned 6% a year, value 4% and size 1%. The factors explain 1.0 × 6% + 0.5 × 4% + 0.3 × 1% = 8.3%, and alpha is 9% − 8.3% = 0.7%. The chart shows the parts in blue bars:

```mermaid
---
config:
  xyChart:
    width: 340
    height: 300
  themeVariables:
    xyChart:
      plotColorPalette: "#2563eb"
---
xychart-beta
  title "Where the fund's 9% came from"
  x-axis ["Market", "Value", "Size", "Alpha"]
  y-axis "Return (% a year)" 0 --> 7
  bar [6.0, 2.0, 0.3, 0.7]
```

Most of the fund's return came from the market and from leaning toward cheap shares, which an investor could get far more cheaply from index and value funds. Only 0.7% might be skill, and with a few years of data, that may not be statistically different from zero. This is why factor models changed how managers are judged: much of what was once called skill turned out to be factor exposure.

Factor models are also used for risk. Commercial risk models estimate a portfolio's loadings on dozens of factors (industries, countries, styles) and show how much of its risk comes from each.

---

## V. Investment Styles

### Growth, value and the style box

An **investment style** is a manager's consistent approach to choosing shares. The two main style dimensions are:

- **Value versus growth**: value managers buy shares that look cheap on current earnings or assets; growth managers buy companies with fast-growing sales and earnings, accepting higher valuations. A "blend" or "core" manager mixes both.
- **Size**: large, mid and small companies.

The **style box**, made popular by Morningstar, arranges these in a 3 × 3 grid (large, mid, small by value, blend, growth). Index providers publish style indexes, such as the Russell 1000 Value and Russell 1000 Growth, by splitting the market on valuation and growth measures. Consultants use styles to classify managers, to choose benchmarks, and to build portfolios that do not overlap.

Style matters for evaluation. A value manager will look bad in a decade when growth shares lead, as in the 2010s, and good when value leads, as in 2022. Comparing that manager with a growth benchmark, or with the broad market, mixes up skill with style. The right comparison is with a value benchmark or peers. Managers who drift from their stated style ("style drift") make this harder and can leave clients with unintended exposures.

---

## VI. Using Factors

### Smart beta and multi-factor funds

**Smart beta** funds (also called factor or strategic beta funds) are index-like funds that weight shares by factor characteristics instead of by market value. They follow published rules, charge less than active funds, and give investors deliberate factor exposure. Examples include value and growth index funds, equal-weight funds, minimum volatility funds, momentum funds, quality funds and dividend funds.

Because single factors can lag for years, many investors use multi-factor funds that combine several factors, such as value, momentum and quality. Value and momentum tend to work at different times, so combining them gives a smoother result than either alone (Asness, Moskowitz and Pedersen 2013).

Factors are also used in other ways: as tilts in a portfolio's strategic allocation; to explain and hedge a manager's exposures; and by quantitative managers who combine many factor signals to pick shares.

### Limits of factor investing

Factor investing has real limits:

- **Data mining.** Researchers have tested thousands of possible signals on the same historical data, so some will look profitable by chance. Harvey, Liu and Zhu (2016) counted more than 300 published factors and argued that a new factor should need much stronger statistical evidence (a t-statistic above about 3). Hou, Xue and Zhang (2020) could not reproduce many published anomalies when they applied consistent methods.
- **Decay after publication.** McLean and Pontiff (2016) found that anomaly returns were about a quarter lower out of sample and about 58% lower after publication, as investors traded on them.
- **Factor crowding.** When many investors chase the same factor, prices of factor shares can be pushed up and future returns down, and a rush for the exit can cause sudden losses, as in the "quant quake" of August 2007.
- **Long droughts.** Every factor has had long periods of underperformance. US value lagged growth for most of 2007 to 2020. An investor who cannot hold through such periods may sell at the worst time.
- **Costs.** Factors that trade often, such as momentum, lose part of their premium to trading costs; factors concentrated in small shares are costly to trade at scale.

---

## VII. How We Know

- Factor returns are measured from historical prices and accounting data, now going back to 1926 in the US and decades in other markets; anyone can download them from public data libraries.
- The evidence that the main factors work in many countries, asset classes and time periods, including periods before they were discovered, makes data mining a less likely explanation for them than for obscure factors.
- Out-of-sample tests after publication, and attempts to replicate published results, measure how much of the evidence holds up.
- Whether factor premiums are pay for risk or come from mistakes is studied by looking at when factors lose money (in bad economic times, or not) and at the forecasts and behavior of investors.

---

## VIII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A fund that beats the market has skill." | Its return may come from factor exposure, such as value or small size, that is available cheaply. Alpha is what is left after factors. |
| "Factors earn their premium every year." | Every factor has had long periods of losses; US value lagged for over a decade. |
| "The more factors, the better." | Many published factors are products of data mining and fail out of sample. |
| "Low-volatility shares should earn less." | CAPM says so, but in practice they have earned about as much as the market with less risk. |
| "Smart beta is active management." | It is rules-based and index-like; it gives factor exposure but does not try to pick individual winners. |
| "Once published, a factor stops working." | Returns have fallen after publication on average, but the main factors have kept some premium. |

---

## IX. Open Questions

- **The value drought.** Whether value's long underperformance from 2007 to 2020 reflected bad luck, intangible assets not on balance sheets, or a lasting change, is debated. Some researchers argue that book value should include intangible investment.
- **Risk or behavior.** Which explanation fits each factor is still argued, and the answer decides whether premiums will last.
- **The factor zoo.** How many genuinely different factors exist, and how to tell them apart from data mining, is an active research question.
- **Crowding.** With large amounts now invested in factor strategies, whether future premiums will be smaller is unknown.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz portfolio-management.factor-investing` to record how you did and schedule reviews.

1. [recall] What is a factor?
   <details><summary>Answer</summary>

   A characteristic shared by many securities that helps explain why their returns differ, such as value, size or momentum.
   </details>

2. [recall] What does the momentum factor buy and sell?
   <details><summary>Answer</summary>

   It buys shares that have risen most over the past year (skipping the last month) and sells those that have fallen most.
   </details>

3. [explain] Why does it matter whether a factor premium is a risk premium or comes from investor errors?
   <details><summary>Answer</summary>

   A risk premium should last because the risk is real. A premium from errors may shrink as investors exploit it, unless the errors are deep and lasting.
   </details>

4. [apply] A fund earned 7% a year above the risk-free rate. Its market loading is 0.9 and its momentum loading 0.4. The market factor earned 5% and momentum 3%. What is its alpha?
   <details><summary>Answer</summary>

   Factors explain 0.9 × 5% + 0.4 × 3% = 4.5% + 1.2% = 5.7%. Alpha = 7% − 5.7% = 1.3%.
   </details>

5. [explain] Why should a value manager be compared with a value benchmark?
   <details><summary>Answer</summary>

   Value and growth lead in different periods. Comparing a value manager with a growth or broad benchmark mixes up skill with style.
   </details>

6. [recall] Why do many investors combine value and momentum?
   <details><summary>Answer</summary>

   They tend to work at different times, so together they give a smoother result than either alone.
   </details>

7. [recall] What did McLean and Pontiff (2016) find about anomalies after publication?
   <details><summary>Answer</summary>

   Their returns were about 58% lower after publication (and about a quarter lower out of sample), as investors traded on them.
   </details>

8. [misconception] "This smart beta value fund will beat the market every year because value has a premium." What is wrong?
   <details><summary>Answer</summary>

   The premium is a long-run average. Value has had long periods of underperformance, such as most of 2007 to 2020, and may again.
   </details>

---

## Key References

- **Fama, E. F., and K. R. French (1993).** "Common Risk Factors in the Returns on Stocks and Bonds." *Journal of Financial Economics* 33(1): 3–56. https://doi.org/10.1016/0304-405X(93)90023-5
- **Fama, E. F., and K. R. French (2015).** "A Five-Factor Asset Pricing Model." *Journal of Financial Economics* 116(1): 1–22. https://doi.org/10.1016/j.jfineco.2014.10.010
- **Jegadeesh, N., and S. Titman (1993).** "Returns to Buying Winners and Selling Losers." *Journal of Finance* 48(1): 65–91. https://doi.org/10.1111/j.1540-6261.1993.tb04702.x
- **Carhart, M. M. (1997).** "On Persistence in Mutual Fund Performance." *Journal of Finance* 52(1): 57–82. https://doi.org/10.1111/j.1540-6261.1997.tb03808.x
- **Asness, C. S., T. J. Moskowitz and L. H. Pedersen (2013).** "Value and Momentum Everywhere." *Journal of Finance* 68(3): 929–985. https://doi.org/10.1111/jofi.12021
- **Frazzini, A., and L. H. Pedersen (2014).** "Betting Against Beta." *Journal of Financial Economics* 111(1): 1–25. https://doi.org/10.1016/j.jfineco.2013.10.005
- **Harvey, C. R., Y. Liu and H. Zhu (2016).** "… and the Cross-Section of Expected Returns." *Review of Financial Studies* 29(1): 5–68. https://doi.org/10.1093/rfs/hhv059
- **McLean, R. D., and J. Pontiff (2016).** "Does Academic Research Destroy Stock Return Predictability?" *Journal of Finance* 71(1): 5–32. https://doi.org/10.1111/jofi.12365
- **Ang, A. (2014).** *Asset Management: A Systematic Approach to Factor Investing.* Oxford University Press.
- **French, K. R. (2026).** Data Library. https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html

---

## Glossary

| Term | Definition |
|------|------------|
| **Factor** | A shared characteristic that helps explain differences in securities' returns. |
| **Factor premium** | The average extra return a factor has earned, often from a long-short portfolio. |
| **Value factor** | Buying cheap shares and selling expensive ones, by book, earnings or cash flow. |
| **Size factor** | Buying small companies and selling large ones. |
| **Momentum factor** | Buying recent winners and selling recent losers. |
| **Quality factor** | Buying profitable, stable, low-debt companies. |
| **Low volatility factor** | Buying shares with low past volatility or beta. |
| **Risk premium** | Extra return paid for bearing a risk others want to avoid. |
| **Behavioral explanation** | The view that a premium comes from systematic investor errors. |
| **Factor model** | A regression that explains returns by exposures to factors. |
| **Factor loading** | A portfolio's sensitivity to a factor in a factor model. |
| **Alpha** | The part of return not explained by factor exposures. |
| **Investment style** | A manager's consistent approach, such as value or growth, large or small. |
| **Style box** | A 3 × 3 grid of size (large, mid, small) by style (value, blend, growth). |
| **Style drift** | A manager moving away from their stated style. |
| **Smart beta** | Rules-based funds that weight shares by factor traits instead of market value. |
| **Data mining** | Finding patterns by chance through many tests on the same data. |
| **Factor crowding** | Many investors chasing the same factor, raising prices and the risk of sudden losses. |
