---
type: concept-primer
title: Building an Equity Portfolio
status: stable
node: equity-investing.portfolio-construction
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/portfolio-construction.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Building an Equity Portfolio

A list of good ideas is not a portfolio. A portfolio manager must decide how many shares to hold, how much of each, how far to stray from the benchmark, how to keep sector and other risks in check, when to trade, and how to tell afterward whether the decisions added value. Two managers with the same ideas can get very different results from how they size and combine them. Most professional equity portfolios are judged against a benchmark index, and most active managers fail to beat theirs after costs over long periods, so these decisions matter. This primer explains what portfolio construction is for, how active portfolios are measured against benchmarks, the main ways to size positions, how much diversification is enough, the link between skill and breadth, how constraints and process shape a portfolio, and how rebalancing and attribution keep it on track.

This primer teaches. It is not investment advice. Examples use round numbers to show methods.

Sister primers: [Return and Risk](return-and-risk.md), [Analyst Workflow](analyst-workflow.md), [Personal Finance](../society/personal-finance.md), [Factor Investing and Investment Styles](../portfolio-management/factor-investing.md)

---

## I. What Portfolio Construction Is

### Turning ideas into weights

Portfolio construction is the step that turns research into holdings: which securities, in what weights. It must satisfy the **mandate**, the written instructions from the client or the fund's prospectus, which set the objective, the investment universe (for example, US large companies), the risk limits and any restrictions.

Most professional mandates name a **benchmark**: an index the portfolio is measured against, such as the S&P 500 for US large companies or the MSCI World for global developed-market shares. The benchmark defines what "doing well" means. A good benchmark is investable, matches the manager's universe and style, is specified in advance, and is widely known. A manager of small value companies measured against the S&P 500 would be judged on the wrong thing.

Portfolio construction balances four things:

- **Expected return** from the manager's ideas.
- **Risk**, both total and relative to the benchmark.
- **Costs**: trading costs, market impact and taxes.
- **Constraints** from the mandate and from practical limits such as liquidity.

### Passive and active

There are two broad approaches:

- A **passive** portfolio holds the benchmark's securities in the benchmark's weights, or close to them. Its aim is to match the benchmark at very low cost. Index funds and most ETFs are passive.
- An **active** portfolio differs from the benchmark on purpose, holding more of what the manager likes (overweight) and less or none of what they dislike (underweight), in the hope of beating it.

Three numbers describe how active a portfolio is and how well its activity pays:

- **Active share** is the share of the portfolio that differs from the benchmark: half the sum of the absolute differences between portfolio and benchmark weights. An index fund has an active share near 0%; a portfolio with none of the benchmark's shares has 100%. Cremers and Petajisto (2009) found that many funds marketed as active had active shares below 60%, behaving much like their index while charging active fees ("closet indexers").
- **Tracking error** is the standard deviation of the difference between the portfolio's and the benchmark's returns. It measures how much the active return varies. Many active equity funds run tracking errors of 2% to 8% a year.
- The **information ratio** is the average active return divided by tracking error. A manager who beats the benchmark by 1.2% a year with a tracking error of 4% has an information ratio of 0.3. It measures active return per unit of active risk; a ratio of 0.5 sustained over many years is considered very good.

Being active is a means, not a goal. S&P's SPIVA reports show that about 90% of US large-cap active funds lagged the S&P 500 over the 15 years to mid-2026 (S&P Dow Jones Indices 2026). Active management must earn back its higher fees and trading costs to be worth paying for.

---

## II. Position Sizing

### How much of each holding

**Position sizing** is how much of the portfolio each holding gets. It can matter as much as picking the holdings. The main methods are:

| Method | How it works | Strength | Weakness |
|---|---|---|---|
| Equal weight | Same weight for each holding, for example 3% for 33 shares | Simple; avoids overconfidence in any one idea | Ignores differences in conviction and risk |
| Conviction weight | Larger weights for the best ideas, for example 5% for top ideas and 2% for others | Puts more money behind the strongest theses | Analysts are often overconfident; mistakes in big positions hurt |
| Risk-based weight | Weights set so each holding adds a similar amount of risk, for example in inverse proportion to volatility | Stops volatile shares dominating risk | Needs good risk estimates; may underweight exciting ideas |
| Benchmark-relative | Start from benchmark weights and over- or underweight by conviction | Controls tracking error | Can drift toward the index |

Example of risk-based weights: three shares with volatilities of 20%, 30% and 40%. Weighting in inverse proportion to volatility gives weights of about 46%, 31% and 23%, so each contributes a similar amount of stand-alone risk.

Two practical limits apply to any method:

- **The possible loss.** A position should never be so large that a plausible bad outcome, such as a 50% fall after a failed drug trial or a fraud, would do more damage than the portfolio can bear. Many managers cap single positions at 5% to 10%.
- **Liquidity.** A position must be possible to buy and sell without moving the price too much. A common rule is to trade no more than 20% of a share's average daily volume. A $50 million position in a share that trades $20 million a day would take about $50 million ÷ ($20 million × 20%) = 12.5 days to exit, which may be too long in a crisis.

---

## III. Diversification and Concentration

### How many holdings

Adding shares removes specific (company) risk. Classic studies found that portfolios of about 20 to 30 randomly chosen shares remove most of the risk that diversification can remove; the rest is market risk, which cannot be diversified away. Later studies, as individual share volatility rose, suggested more shares are needed for the same effect.

Most active equity funds hold 30 to 150 shares. A portfolio with few holdings has high **concentration**: each position matters more, which raises both the chance of beating the benchmark and the chance of trailing it badly. Concentrated funds need very high conviction and strong risk control.

Counting holdings is not enough. A portfolio of 40 shares that are all banks, or all highly indebted companies, is not diversified. Managers check their **factor exposure**: how much the portfolio leans toward sectors, countries, size, value or growth, momentum, interest rates and other common drivers of returns. Risk models estimate these exposures and show how much of the tracking error comes from each. Often, a manager who believes they are picking individual shares turns out to be making one large bet on a factor, such as small companies or cheap shares, without meaning to.

### Skill and breadth

How much can an active manager hope to add? Grinold's **fundamental law of active management** gives a guide:

> Information ratio ≈ information coefficient × √breadth

- The information coefficient (IC) measures skill: the correlation between the manager's forecasts and what actually happens. Even skilled managers have small ICs, around 0.05 to 0.10.
- Breadth is the number of independent bets made each year.

A manager with an IC of 0.05 who makes 100 independent bets a year can expect an information ratio of about 0.05 × 10 = 0.5. The same skill applied to 400 bets gives about 1.0. The law explains why quantitative managers make many small bets, and why a concentrated manager with few positions needs much more skill per bet. Its limits: bets are rarely independent, and skill is hard to measure in advance (Grinold and Kahn 2000).

---

## IV. Constraints and Process

### Limits and the construction process

Mandates and firms set constraints to keep a portfolio within its purpose:

- Maximum weight per holding, and per sector or country, often expressed relative to the benchmark (for example, within ±5 percentage points of the sector's benchmark weight).
- A tracking error range or limit.
- Limits on cash, leverage, derivatives and holdings outside the benchmark.
- Liquidity rules, turnover limits, and lists of excluded companies (for example, on ethical grounds).

Many managers think in terms of a **risk budget**: the total tracking error they are allowed, spread across their bets. If the budget is 4% and one sector bet uses half of it, too much of the result depends on one view. A risk budget makes sure that the risk taken comes from the bets the manager intends to make.

A typical construction process looks like this:

```mermaid
flowchart TD
    A[Ideas from research with expected returns or ratings] --> B[Draft weights by the chosen sizing method]
    B --> C[Risk check: factor exposures, tracking error, concentration, liquidity]
    C --> D{Within constraints and risk budget?}
    D -->|No| E[Adjust weights: trim unintended bets, cut oversized positions]
    E --> C
    D -->|Yes| F[Estimate trading costs and taxes; plan trades]
    F --> G[Trade, then monitor and review]
```

Some managers use an optimizer, a program that finds the weights with the best expected return for a given risk subject to all constraints. Optimizers are sensitive to small errors in expected returns and can produce extreme weights, so they are usually used with tight constraints or as a check rather than the final word.

---

## V. Keeping It on Track

### Rebalancing and turnover

As prices move, weights drift. A share that doubles becomes twice as large a part of the portfolio, which may be more than the manager intended. **Rebalancing** brings weights back toward their targets. The common rules are:

- **Calendar rebalancing**: at set intervals, such as each quarter.
- **Range rebalancing**: whenever a weight moves outside a band, for example more than 1.5 percentage points above its target.

Rebalancing too often wastes money on trading costs and, in taxable accounts, on taxes on gains. Rebalancing too rarely lets risk drift. Range rules usually do better than calendar rules because they trade only when needed.

**Turnover** measures how much of the portfolio is traded in a year, usually the lesser of purchases and sales divided by average assets. A turnover of 100% means the portfolio was, in effect, replaced once. High turnover means high trading costs, which are not shown in a fund's expense ratio but reduce its return. Many studies have found that high-turnover funds do worse on average after costs.

### Measuring results

At the end of each period, the manager compares the portfolio's return with the benchmark's and asks where the difference came from. **Performance attribution** splits the active return into parts. The most common method, from Brinson, Hood and Beebower (1986), splits it by sector:

- **Allocation**: did the manager overweight sectors that beat the benchmark? Example: the portfolio held 30% in technology against 25% in the benchmark; technology returned 10% against 6% for the whole benchmark. Allocation effect = (30% − 25%) × (10% − 6%) = 0.2 percentage point.
- **Selection**: did the manager pick better shares within each sector? If the portfolio's technology shares returned 12% against the sector's 10%, the selection effect (on the benchmark weight) = 25% × (12% − 10%) = 0.5 point.
- **Interaction**: the combined effect of overweighting a sector where selection was good: (30% − 25%) × (12% − 10%) = 0.1 point.

Attribution shows whether the results came from the skills the manager claims. A stock picker whose active return came mostly from a sector bet, or from a factor such as small size, has learned something about their process. Factor-based attribution, which splits returns by exposures to market, size, value, momentum and other factors, is also widely used.

---

## VI. How We Know

- Benchmark returns, fund returns and holdings are public, so studies such as SPIVA can compare active funds with their benchmarks over long periods.
- Research on active share and tracking error (Cremers and Petajisto 2009, and later studies) measured how active funds really are and debated whether higher active share predicts better results; later work found the link weaker once style is controlled for.
- The diversification results come from simulations of random portfolios using historical returns, beginning with Evans and Archer (1968), and later updates.
- The fundamental law is a mathematical relation under stated assumptions; how well it holds in practice is studied with managers' forecasts and results.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "More holdings always means less risk." | Beyond 20 to 30 shares, extra holdings add little, and 40 shares in one sector or factor are not diversified. |
| "Picking good shares is all that matters." | Position sizing, factor exposures and costs can matter as much as the picks. |
| "An active fund is different from its index." | Many "active" funds have low active share and behave like closet index funds. |
| "Beating the benchmark proves skill." | One period can be luck; the information ratio and attribution over many years tell more. |
| "Rebalancing often is prudent." | Frequent rebalancing adds trading costs and taxes; range rules trade only when needed. |
| "An optimizer gives the best portfolio." | It is very sensitive to errors in expected returns and needs constraints and judgment. |

---

## VIII. Open Questions

- **Does active share predict outperformance?** Early research said yes; later studies found the effect largely disappears after controlling for the funds' styles and benchmarks. The debate continues.
- **Concentrated or diversified?** Some evidence suggests managers' best ideas do better than the rest of their portfolios, which argues for concentration, but concentration raises the chance of large underperformance.
- **Benchmark concentration.** In the mid-2020s a few very large companies made up a record share of the S&P 500. How active managers should handle positions that the benchmark itself has concentrated is an open question.
- **Costs of trading.** Measuring true trading costs, including market impact, is hard, and estimates differ widely.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz equity-investing.portfolio-construction` to record how you did and schedule reviews.

1. [recall] What does active share measure?
   <details><summary>Answer</summary>

   The share of the portfolio that differs from the benchmark: half the sum of the absolute differences between portfolio and benchmark weights.
   </details>

2. [apply] A manager beats the benchmark by 2% a year with a tracking error of 5%. What is the information ratio?
   <details><summary>Answer</summary>

   2% ÷ 5% = 0.4.
   </details>

3. [apply] A $30 million position in a share that trades $10 million a day. At 20% of daily volume, how many days would it take to sell?
   <details><summary>Answer</summary>

   $30 million ÷ ($10 million × 20%) = 15 days.
   </details>

4. [explain] Why is a portfolio of 40 bank shares not well diversified?
   <details><summary>Answer</summary>

   The shares share the same sector and factor exposures, so they tend to move together; holding many of them removes little risk.
   </details>

5. [apply] Using the fundamental law, what information ratio can a manager with an IC of 0.08 and 64 independent bets a year expect?
   <details><summary>Answer</summary>

   0.08 × √64 = 0.08 × 8 = 0.64.
   </details>

6. [explain] What is a risk budget, and why use one?
   <details><summary>Answer</summary>

   The total tracking error allowed, spread across bets. It makes sure risk comes from the bets the manager intends, and that no single view dominates.
   </details>

7. [apply] A portfolio holds 10% in energy against 15% in the benchmark. Energy returned 2% and the benchmark 6%. What is the allocation effect?
   <details><summary>Answer</summary>

   (10% − 15%) × (2% − 6%) = (−5%) × (−4%) = +0.2 percentage point. Underweighting a lagging sector added value.
   </details>

8. [misconception] "I beat the benchmark last year, so my process works." What is wrong?
   <details><summary>Answer</summary>

   One year can be luck. A track record over many years, the information ratio, and attribution showing the returns came from the intended skills are needed.
   </details>

---

## Key References

- **Grinold, R. C., and R. N. Kahn (2000).** *Active Portfolio Management*, 2nd ed. McGraw-Hill.
- **Cremers, K. J. M., and A. Petajisto (2009).** "How Active Is Your Fund Manager? A New Measure That Predicts Performance." *Review of Financial Studies* 22(9): 3329–3365. https://doi.org/10.1093/rfs/hhp057
- **Brinson, G. P., L. R. Hood and G. L. Beebower (1986).** "Determinants of Portfolio Performance." *Financial Analysts Journal* 42(4): 39–44. https://doi.org/10.2469/faj.v42.n4.39
- **Evans, J. L., and S. H. Archer (1968).** "Diversification and the Reduction of Dispersion: An Empirical Analysis." *Journal of Finance* 23(5): 761–767. https://doi.org/10.1111/j.1540-6261.1968.tb00315.x
- **S&P Dow Jones Indices (2026).** *SPIVA U.S. Mid-Year 2026 Scorecard.* https://www.spglobal.com/spdji/en/research-insights/spiva/
- **CFA Institute (2026).** CFA Program curriculum, Level III: "Active Equity Investing: Portfolio Construction". https://www.cfainstitute.org/programs/cfa-program

---

## Glossary

| Term | Definition |
|------|------------|
| **Mandate** | The written instructions that set a portfolio's objective, universe, limits and restrictions. |
| **Benchmark** | The index a portfolio is measured against. |
| **Active share** | The share of a portfolio that differs from its benchmark. |
| **Tracking error** | The standard deviation of the difference between portfolio and benchmark returns. |
| **Information ratio** | Average active return divided by tracking error. |
| **Position sizing** | Deciding how much of the portfolio each holding gets. |
| **Liquidity** | How easily a position can be traded without moving its price. |
| **Concentration** | How much a portfolio depends on few holdings, sectors or factors. |
| **Factor exposure** | How much a portfolio leans toward common drivers of returns, such as sectors, size or value. |
| **Fundamental law of active management** | Information ratio ≈ information coefficient × √breadth. |
| **Information coefficient** | The correlation between a manager's forecasts and outcomes; a measure of skill. |
| **Risk budget** | The total active risk allowed, spread across bets. |
| **Rebalancing** | Trading to bring weights back toward targets. |
| **Turnover** | The share of a portfolio traded in a year. |
| **Performance attribution** | Splitting active return into parts such as allocation and selection. |
