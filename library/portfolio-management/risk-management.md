---
type: concept-primer
title: Portfolio Risk Management
status: stable
node: portfolio-management.risk-management
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/risk-management.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Portfolio Risk Management

Risk management is not the same as avoiding risk. A portfolio must take risk to earn more than cash; the job is to take the risks the client chose, in the amounts agreed, and to know what could go wrong. That means measuring risk in more than one way, because every measure misses something, testing the portfolio against crises the models do not foresee, watching liquidity and leverage, which turn losses into disasters, and having controls that act before it is too late. This primer explains the risk framework, volatility and tracking error, value at risk and expected shortfall, stress tests and drawdowns, liquidity and leverage, and the tools managers use to keep risk within limits.

This primer teaches. It is not investment advice, and it does not qualify anyone to manage money for others. The numbers in the examples are made up for teaching unless a source is given.

Sister primers: [Return, Risk and the Time Value of Money](../equity-investing/return-and-risk.md), [Probability and Chance](../thinking/probability-and-chance.md), [Capital Market Expectations](capital-market-expectations.md), [Portfolio Theory and Asset Pricing](portfolio-theory.md)

---

## I. The Risk Framework

### Deciding how much risk to take

**Risk governance** is the top-level structure: who decides how much risk the organization or client will take, who measures it, and who acts when limits are broken (CFA Institute 2026a). For a pension fund this is the board; for a private client, the investment policy statement.

From the agreed risk tolerance comes a **risk budget**: the total risk the portfolio may take, such as a volatility of 10% or a tracking error of 3%, divided among asset classes, managers or strategies, so that each is expected to earn enough to justify its share.

```mermaid
flowchart TD
  A["Set risk tolerance with the client or board"] --> B["Turn it into a risk budget and limits"]
  B --> C["Measure risk: volatility, tracking error, VaR, expected shortfall"]
  C --> D["Test beyond the models: stress tests and scenarios"]
  D --> E{"Within limits?"}
  E -- "Yes" --> F["Report and keep monitoring"]
  E -- "No" --> G["Act: reduce positions, hedge, or change the budget with approval"]
  G --> F
  F --> C
```

Good practice keeps the people who measure and report risk independent from those who take it, so that bad news is not hidden.

---

## II. Measuring Risk

### Volatility and tracking error

Absolute risk is usually measured by volatility, the standard deviation of returns. Many portfolios, though, are judged against a benchmark. For them, the key measure is **tracking error**: the standard deviation of the difference between the portfolio's return and the benchmark's, called active return.

Worked example: a fund's active returns over five years are +2%, −1%, +3%, 0% and +1%. Their average is 1% and their sample standard deviation is 1.58%. A tracking error near 1.6% means the fund is moderately active: in about two years out of three, its return should land within 1.6 points of the benchmark plus its average active return.

An index fund aims for a tracking error near zero; an active stock fund often runs 3% to 6%.

### Value at risk

**Value at risk** (VaR) answers: "What loss should not be exceeded, with a given probability, over a given period?" A one-day 95% VaR of $2 million means that on 95 days out of 100, the portfolio should lose less than $2 million (CFA Institute 2026b).

There are three ways to calculate it:

| Method | How it works | Strength | Weakness |
|---|---|---|---|
| Parametric (variance-covariance) | Assume normal returns; VaR = z × σ × value | Fast and simple | Understates fat tails; poor for options |
| **Historical simulation** | Revalue today's portfolio under each past day's market moves; read off the loss at the chosen percentile | No normality assumption | Only knows the past window |
| **Monte Carlo simulation** | Generate thousands of random scenarios from a model and revalue | Handles options and complex positions | Only as good as the model; heavy computing |

Worked example (parametric): a $100 million portfolio has a daily volatility of 1.2%. The one-day 95% VaR is 1.645 × 1.2% × $100 million = $1.97 million. The one-day 99% VaR is 2.326 × 1.2% × $100 million = $2.79 million. Scaled by the square root of time, the ten-day 99% VaR is $2.79 million × √10 = $8.83 million, assuming returns are independent from day to day.

VaR says nothing about how bad losses are beyond it. A 99% VaR of $2.79 million is consistent with a 1-in-100 day loss of $3 million or of $30 million.

### Expected shortfall

**Expected shortfall** (ES), also called conditional VaR, is the average loss on the days when losses exceed VaR. It measures **tail risk**: the risk of rare, large losses. For normal returns at 95%, ES is 2.063 × σ, so in the example the 95% ES is about $2.47 million, against a VaR of $1.97 million. For returns with fat tails, the gap is wider.

Expected shortfall is a better guide to tail risk and has better mathematical properties: unlike VaR, it never shows a combined portfolio as riskier than its parts added together. Bank regulators moved market risk capital from 99% VaR to 97.5% expected shortfall in the Basel Committee's 2019 market risk standard (Basel Committee 2019).

---

## III. Beyond the Models

### Stress tests and scenarios

Models built on recent data miss crises that have not happened lately. A **stress test** revalues the portfolio under a severe scenario:

- Historical scenarios replay real crises, such as the October 1987 crash, the 2008 financial crisis, March 2020, or 2022, when stocks and bonds fell together.
- Hypothetical scenarios imagine new ones, such as a sudden 2-point rise in long-term yields, the default of a large counterparty, or a currency devaluation.

Worked example: a 60/40 US stock and bond portfolio in 2022. The S&P 500 returned −18.1% and the US aggregate bond index −13.0%, so the portfolio lost about 0.6 × 18.1% + 0.4 × 13.0% = 16.1%. A risk model calibrated on the years before, when bonds rose as stocks fell, would have shown a much smaller loss.

A **reverse stress test** works backward: it asks what scenario would cause a loss the organization could not survive, such as breaking a funding limit, and then judges whether that scenario is plausible.

### Drawdowns

A drawdown is the fall from a portfolio's peak value to a later low. The **maximum drawdown** is the largest such fall over a period. It is the risk measure investors feel most, because it shows how much they could lose before recovering. The S&P 500 fell about 57% from its October 2007 peak to its March 2009 low.

Losses and gains are not symmetric: after a loss of L, a gain of L ÷ (1 − L) is needed to get back. The chart shows the gain needed, in percent, to recover from losses of 10%, 20%, 30%, 50% and 57%.

```mermaid
---
config:
  xyChart:
    width: 340
    height: 300
  themeVariables:
    xyChart:
      plotColorPalette: "#dc2626"
---
xychart-beta
  title "Gain needed to recover from a loss"
  x-axis "Loss (%)" ["10", "20", "30", "50", "57"]
  y-axis "Gain needed (%)" 0 --> 140
  bar [11.1, 25.0, 42.9, 100.0, 132.6]
```

---

## IV. Liquidity and Leverage

### When losses become forced selling

**Liquidity risk** has two sides:

- Asset liquidity: a position cannot be sold quickly without a large price cut.
- Funding liquidity: the investor cannot raise cash to meet margin calls, collateral calls or redemptions, and must sell.

**Leverage**, borrowing or using derivatives to hold more than the investor's capital, magnifies both gains and losses, and it creates funding needs exactly when prices fall. Together, leverage and illiquidity can turn a price fall into a spiral of forced sales:

- In 1998, the hedge fund Long-Term Capital Management, leveraged about 25 to 1 on its balance sheet, lost most of its capital in weeks after Russia defaulted; the New York Fed organized a rescue by its banks.
- In September 2022, UK gilt yields jumped after a government budget. Pension funds using leveraged liability-driven investment (LDI) strategies faced large collateral calls and had to sell gilts, which pushed yields higher still. The Bank of England bought gilts to stop the spiral (Bank of England 2022).

Risk managers measure liquidity by how many days it would take to sell each position without moving the price, and keep cash and credit lines to meet calls in a stress scenario.

---

## V. Controlling Risk

### Limits, risk contributions and overlays

Managers keep risk within budget with:

- Limits on positions, sectors, countries, VaR, tracking error and leverage, with clear actions when they are broken. Some funds also have drawdown limits that require cutting risk after a set loss.
- **Risk contribution**: each holding's share of total portfolio risk, equal to its weight times its covariance with the portfolio, divided by portfolio volatility. Risk contributions add up to total risk and often differ sharply from capital weights. In a 60/40 portfolio with stocks at 16% volatility and bonds at 6% (correlation 0.2), the portfolio's volatility is 10.35%, and stocks contribute about 90% of it.
- An **overlay**: a separate derivatives program on top of the portfolio that changes its exposures without trading the underlying assets. Examples are a currency overlay that hedges foreign exchange risk, index futures that cut equity beta during a rebalance, and put options that protect against crashes (see Hedging with Derivatives on the Derivatives shelf).

Tail hedges, such as buying out-of-the-money puts, protect in crashes but cost money in most years. Whether they are worth it depends on how much a deep loss would harm the client, not only on expected return.

---

## VI. How We Know

- Risk measures are checked by backtesting: a 99% one-day VaR should be exceeded on about 1% of days. Regulators count bank VaR exceptions, and too many lead to higher capital requirements.
- Crisis records, such as reports on LTCM, the 2008 crisis and the 2022 UK LDI episode, show where models and controls failed.
- Studies of return distributions since Mandelbrot in the 1960s show that market returns have fatter tails than the normal distribution, which is why parametric VaR understates tail risk.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "VaR is the most I can lose." | It is a threshold exceeded with a set probability; losses beyond it can be much larger. |
| "A 50% loss is undone by a 50% gain." | It takes a 100% gain to recover from a 50% loss. |
| "Low volatility means low risk." | Illiquid or leveraged positions can look calm until they collapse. |
| "Capital weights show where the risk is." | Risk contributions often differ; in a 60/40 portfolio stocks carry about 90% of the risk. |
| "Stress tests predict the next crisis." | They show what would happen in a scenario; they do not say which will come. |
| "Diversification works best in a crisis." | Correlations tend to rise in crises, when diversification is needed most. |

---

## VIII. Open Questions

- **Model risk.** Every risk model makes assumptions that fail sometimes. How much to rely on models versus judgment is a lasting debate.
- **Crowding.** When many funds hold the same positions and use the same risk models, they may all sell at once. How to measure crowding is unclear.
- **Liquidity in stressed markets.** Even Treasury markets seized up in March 2020. How much liquidity to assume in a stress test is hard to know.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz portfolio-management.risk-management` to record how you did and schedule reviews.

1. [recall] What is tracking error?
   <details><summary>Answer</summary>

   The standard deviation of active return: the portfolio's return minus the benchmark's.
   </details>

2. [apply] A $50 million portfolio has daily volatility of 1%. What is its one-day 95% parametric VaR?
   <details><summary>Answer</summary>

   1.645 × 1% × $50 million = $822,500.
   </details>

3. [apply] Scale a one-day VaR of $1 million to 25 days using the square-root rule.
   <details><summary>Answer</summary>

   $1 million × √25 = $5 million.
   </details>

4. [explain] Why is expected shortfall a better tail-risk measure than VaR?
   <details><summary>Answer</summary>

   VaR gives only the threshold, not the size of losses beyond it. Expected shortfall averages the losses beyond VaR, and never shows a combined portfolio as riskier than its parts.
   </details>

5. [recall] What is a reverse stress test?
   <details><summary>Answer</summary>

   A test that starts from a loss the organization could not survive and works back to the scenarios that would cause it, then judges how plausible they are.
   </details>

6. [apply] A fund falls 40%. What gain does it need to recover?
   <details><summary>Answer</summary>

   0.40 ÷ 0.60 = 66.7%.
   </details>

7. [explain] How did leverage and liquidity combine in the 2022 UK LDI episode?
   <details><summary>Answer</summary>

   A jump in gilt yields caused collateral calls on leveraged pension LDI strategies; funds sold gilts to raise cash, pushing yields higher and causing more calls, until the Bank of England bought gilts.
   </details>

8. [misconception] "Our 99% VaR is $3 million, so we can never lose more than $3 million in a day." What is wrong?
   <details><summary>Answer</summary>

   VaR is expected to be exceeded on about 1 day in 100, and it says nothing about how large losses are on those days.
   </details>

---

## Key References

- **CFA Institute (2026a).** *Introduction to Risk Management*. CFA Program Level I reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **CFA Institute (2026b).** *Measuring and Managing Market Risk*. CFA Program reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **Basel Committee on Banking Supervision (2019).** "Minimum Capital Requirements for Market Risk." Bank for International Settlements, January 2019. https://www.bis.org/bcbs/publ/d457.htm
- **Bank of England (2022).** "Financial Stability Report, December 2022." https://www.bankofengland.co.uk/financial-stability-report/2022/december-2022
- **Jorion, P.** *Value at Risk: The New Benchmark for Managing Financial Risk*, 3rd ed. McGraw-Hill, 2006.
- **Lowenstein, R.** *When Genius Failed: The Rise and Fall of Long-Term Capital Management*. Random House, 2000.
- **Artzner, P., Delbaen, F., Eber, J.-M. and Heath, D.** "Coherent Measures of Risk." *Mathematical Finance* 9(3), 203–228, 1999. https://doi.org/10.1111/1467-9965.00068

---

## Glossary

| Term | Definition |
|------|------------|
| **Risk governance** | Who decides, measures and acts on risk in an organization. |
| **Risk budget** | The total risk allowed, divided among assets, managers or strategies. |
| **Tracking error** | The standard deviation of a portfolio's return minus its benchmark's. |
| **Value at risk** | A loss exceeded only with a set probability over a set period. |
| **Historical simulation** | VaR from revaluing today's portfolio under past market moves. |
| **Monte Carlo simulation** | VaR from many randomly generated scenarios. |
| **Expected shortfall** | The average loss beyond VaR. |
| **Tail risk** | The risk of rare, large losses. |
| **Stress test** | Revaluing a portfolio under a severe scenario. |
| **Reverse stress test** | Finding scenarios that would cause an unsurvivable loss. |
| **Maximum drawdown** | The largest fall from a peak to a later low. |
| **Liquidity risk** | The risk of not being able to sell assets or raise cash when needed. |
| **Leverage** | Holding more exposure than one's capital, through borrowing or derivatives. |
| **Risk contribution** | A holding's share of total portfolio risk. |
| **Overlay** | A derivatives program that changes a portfolio's exposures without trading its assets. |
