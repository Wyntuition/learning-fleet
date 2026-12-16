---
type: concept-primer
title: Return, Risk and the Time Value of Money
status: stable
node: equity-investing.return-and-risk
written: 2026-12-14
reviews:
  - date: 2026-12-14
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-14; arithmetic recomputed. 0 fixed, items
      left for a person; see reports/fact-check/return-and-risk.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Return, Risk and the Time Value of Money

Every investment decision trades three things against each other: how much you expect to earn, how sure you are to earn it, and when you get the money. A professional needs exact words and simple formulas for all three, because every later tool on this shelf, from a cost of capital to a discounted cash flow model to a portfolio, is built from them. This primer explains how to measure a return, how compounding works, why money today is worth more than money later, how to measure risk, why investors demand more return for more risk, and how diversification removes some risk for free.

This primer teaches. It is not investment advice. The historical figures are US figures and describe the past, not the future.

Sister primers: [How Stock Markets Work](how-stock-markets-work.md), [Personal Finance](../society/personal-finance.md), [Probability and Chance](../thinking/probability-and-chance.md), [Financial Ratios and Analysis](ratio-analysis.md), [How Bonds Work](../fixed-income/how-bonds-work.md), [What Derivatives Are](../derivatives/what-derivatives-are.md), [Sustainable and ESG Investing](../portfolio-management/sustainable-investing.md), [Trading, Rebalancing and Tax Management](../portfolio-management/trading-and-rebalancing.md), [Institutional Investors and Liability-Driven Investing](../portfolio-management/institutional-investors.md), [Managing Private Wealth](../portfolio-management/private-wealth.md), [Selecting Investment Managers](../portfolio-management/manager-selection.md), [Alternative Investments](../portfolio-management/alternative-investments.md), [Private Equity, Private Credit and Private Markets](../portfolio-management/private-markets.md), [Global Investing and Currency Management](../portfolio-management/global-investing.md), [Building an Equity Portfolio](portfolio-construction.md), [Factor Investing and Investment Styles](../portfolio-management/factor-investing.md), [Derivative Risks, Margin and Rules](../derivatives/derivatives-risks-and-rules.md), [Option Pricing and the Greeks](../derivatives/option-pricing.md), [Managing Bond Portfolios](../fixed-income/bond-portfolios.md), [Duration, Convexity and Interest Rate Risk](../fixed-income/interest-rate-risk.md), [Market Efficiency and Investor Behavior](market-efficiency.md), [Dividend and Residual Income Models](dividend-and-residual-income.md), [Portfolio Theory and Asset Pricing](../portfolio-management/portfolio-theory.md), [Capital Market Expectations](../portfolio-management/capital-market-expectations.md), [Portfolio Risk Management](../portfolio-management/risk-management.md), [The Yield Curve and Interest Rates](../fixed-income/yield-curve.md), [Forwards and Futures](../derivatives/forwards-and-futures.md), [Hedging with Derivatives](../derivatives/hedging.md), [Margin Accounts](../securities-practice/margin-accounts.md), [Cost of Capital](cost-of-capital.md), [Discounted Cash Flow Valuation](discounted-cash-flow.md), [Technical Indicators, Breadth and Sentiment](technical-indicators.md), [Bond Prices and Yields](../fixed-income/bond-pricing-and-yield.md), [Clients, Objectives and the Investment Policy Statement](../portfolio-management/investment-policy.md), [Asset Allocation](../portfolio-management/asset-allocation.md), [Performance Measurement, Attribution and GIPS](../portfolio-management/performance-evaluation.md)

---

## I. Measuring Return

### Holding period return

The simplest measure is the **holding period return**: what you gained over the whole time you held an asset, as a share of what you paid (CFA Institute 2026a).

> holding period return = (end value − start value + income) ÷ start value

Income is dividends for a share and interest for a bond.

**Worked example.** You buy a share at $50, receive $1 of dividends, and sell it two years later at $56.

1. Gain = $56 − $50 + $1 = $7.
2. Holding period return = $7 ÷ $50 = 14%.

The 14% is for two years. It cannot be compared directly with a one-year return. For that you need to annualize it.

### Compounding and annualized returns

When gains stay invested, the next period's return is earned on the gains too. This is **compounding**. $100 that earns 10% a year becomes $110 after one year and $121 after two, not $120, because the second year's 10% is earned on $110.

Compounding makes growth speed up over time, and small differences in the rate become large differences in the end:

```mermaid
---
config:
  xyChart:
    width: 340
    height: 300
  themeVariables:
    xyChart:
      plotColorPalette: "#dc2626, #2563eb"
---
xychart-beta
  title "$100 growing at 4% and 8% a year"
  x-axis "Years" ["0", "10", "20", "30", "40"]
  y-axis "Value ($)" 0 --> 2300
  line [100, 148, 219, 324, 480]
  line [100, 216, 466, 1006, 2172]
```

The red line is 4% and the blue line is 8%. After 40 years, 8% a year gives about 4.5 times as much as 4% a year, although the rate is only twice as high.

An **annualized return** is the constant yearly rate that would give the same total result. For a holding period return R over n years:

> annualized return = (1 + R)^(1/n) − 1

For the example above, (1.14)^(1/2) − 1 = 6.8% a year. Annualizing lets you compare a 14% gain over two years with, say, a 9% gain over one year.

### The rule of 72

The **rule of 72** is a quick way to estimate how long money takes to double: divide 72 by the yearly rate in percent. At 8%, money doubles in about 72 ÷ 8 = 9 years. At 4%, it takes about 18 years. The rule is close for rates between about 2% and 15%. It also works for costs: at 3% inflation, prices double in about 24 years.

### Arithmetic and geometric mean returns

Two kinds of average describe a series of yearly returns, and they give different answers (CFA Institute 2026a):

- The **arithmetic mean** adds the yearly returns and divides by the number of years.
- The **geometric mean** is the constant yearly rate that turns the start value into the end value: the compound rate.

**Worked example.** $100 rises 50% in year 1 and falls 50% in year 2.

| Measure | Calculation | Result |
|---|---|---|
| Arithmetic mean | (+50% − 50%) ÷ 2 | 0% |
| Value after 2 years | $100 × 1.50 × 0.50 | $75 |
| Geometric mean | (75 ÷ 100)^(1/2) − 1 | −13.4% a year |

The arithmetic mean says "no change", but the investor lost a quarter of their money. The geometric mean is always equal to or lower than the arithmetic mean, and the gap grows with volatility. For what a buy-and-hold investor actually earned over many years, use the geometric mean. The arithmetic mean is the better estimate of the expected return for one single future year.

### Nominal and real returns

A **nominal return** is measured in dollars. But if prices rise, each dollar buys less. **Inflation** is the rate at which prices in general rise. The **real return** is the gain in buying power:

> real return = (1 + nominal return) ÷ (1 + inflation) − 1, roughly nominal return − inflation

**Example.** From 1900 to 2025, US shares returned 9.8% a year in nominal terms and 6.6% a year in real terms (Dimson et al. 2026). The gap is inflation of about 3% a year: 1.098 ÷ 1.030 − 1 ≈ 6.6%. Over long periods, the real return is the one that matters, because the purpose of investing is to buy things later.

### Time-weighted and money-weighted returns

When an investor adds or takes out money, there are two ways to measure the return:

- The **time-weighted return** links the returns of each sub-period, whatever the amount invested. It measures how the investments performed, so it is the standard for judging a fund manager, who does not control when clients add money.
- The **money-weighted return** is the single rate that makes all the investor's cash flows add up (an internal rate of return). It measures the investor's own experience, including their timing.

**Worked example.** An investor puts $100 in a fund. The fund rises 20% in year 1, to $120. The investor then adds $1,000. The fund falls 10% in year 2, so the account ends at $1,120 × 0.90 = $1,008.

1. Time-weighted: 1.20 × 0.90 − 1 = +8% over two years. The fund did well.
2. Money-weighted: the investor put in $1,100 and ended with $1,008. The rate r that solves 100(1 + r)² + 1,000(1 + r) = 1,008 is about −7.7% a year. The investor lost money, because they added most of it just before the fall.

Both numbers are correct. They answer different questions.

---

## II. The Time Value of Money

### Future value, present value and the discount rate

A dollar today is worth more than a dollar in a year. You could invest today's dollar and have more than a dollar in a year. Also, a future payment is less certain, and you must wait for it. This is the **time value of money** (CFA Institute 2026b).

The **future value** of an amount today, after n years at rate r:

> future value = present value × (1 + r)^n

The **present value** of an amount to be received in n years is the reverse:

> present value = future value ÷ (1 + r)^n

Here r is called the **discount rate**: the return you could earn elsewhere on an investment of similar risk. Finding a present value is called discounting.

**Worked examples.**

1. Future value: $500 invested for 10 years at 7% grows to $500 × 1.07^10 = $500 × 1.967 = $983.58.
2. Present value: $1,000 to be received in 5 years, at a 6% discount rate, is worth $1,000 ÷ 1.06^5 = $1,000 ÷ 1.338 = $747.26 today.

The higher the discount rate, and the further away the payment, the lower its present value. This one fact explains much of finance. For example, it is why rising interest rates push down the prices of bonds and of shares whose profits are far in the future.

### Annuities and perpetuities

Many investments pay a stream of equal amounts. An **annuity** pays a fixed amount each year for a fixed number of years. Its present value at rate r for n years is:

> present value of an annuity = payment × [1 − (1 + r)^−n] ÷ r

A **perpetuity** pays a fixed amount every year forever. Its present value is simply:

> present value of a perpetuity = payment ÷ r

**Worked examples.**

1. $100 a year for 3 years at 5%: $100 × [1 − 1.05^−3] ÷ 0.05 = $100 × 2.723 = $272.32. Check: $95.24 + $90.70 + $86.38 = $272.32.
2. $5 a year forever at 4%: $5 ÷ 0.04 = $125.

The perpetuity looks like a curiosity, but it is the base of the dividend discount model and of the "terminal value" in a discounted cash flow valuation, which later primers teach.

### Net present value

To decide whether an investment is worth its cost, compare the present value of what you will receive with what you pay now. The difference is the **net present value** (NPV):

```mermaid
flowchart TD
  A["List the cash flows:<br/>cost now, receipts later"] --> B["Choose a discount rate<br/>for that level of risk"]
  B --> C["Discount each future<br/>cash flow to today"]
  C --> D["NPV = sum of present values<br/>− cost today"]
  D --> E["NPV > 0: it earns more<br/>than the discount rate"]
```

**Worked example.** A project costs $1,000 now and pays $400 at the end of each of the next 3 years. The discount rate is 8%.

1. Present value of the receipts: $400 × [1 − 1.08^−3] ÷ 0.08 = $400 × 2.577 = $1,030.84.
2. NPV = $1,030.84 − $1,000 = $30.84.

The NPV is positive, so the project earns more than 8% and adds value. At a 12% discount rate the present value would be $960.73, and the NPV would be negative. The decision depends on the discount rate, which depends on risk. Valuing a share is the same calculation, with the company's future cash flows in place of the $400.

---

## III. Measuring Risk

### Volatility and standard deviation

In finance, risk means that the outcome is uncertain: the return can be higher or lower than expected. The most common measure is the **standard deviation** of returns, also called **volatility**. It measures how widely returns spread around their average (CFA Institute 2026c).

**Worked example.** A share returns 10%, −5%, 20%, 15% and 0% in five years.

1. Mean = (10 − 5 + 20 + 15 + 0) ÷ 5 = 8%.
2. Deviations from the mean: +2, −13, +12, +7, −8.
3. Squared: 4, 169, 144, 49, 64. Sum = 430.
4. Variance (sample) = 430 ÷ (5 − 1) = 107.5.
5. Standard deviation = √107.5 = 10.4%.

If returns follow a bell-shaped (normal) distribution, about two years in three fall within one standard deviation of the mean, and about 19 in 20 within two. US shares from 1928 to 2025 had an average yearly return of about 12% and a standard deviation of about 20% (Damodaran 2026). So in about two years out of three, the return was between about −8% and +32%.

### Fat tails and downside risk

Standard deviation treats gains and losses the same, and it assumes the normal distribution. Real returns have **fat tails**: very large moves happen much more often than the normal distribution predicts. On 19 October 1987, the Dow Jones Industrial Average fell 22.6% in one day. With typical daily volatility of about 1%, a normal distribution says such a day should almost never happen.

So professionals also use measures of **downside risk**:

- Maximum drawdown: the largest fall from a peak to a low. US shares lost 43.8% in 1931 alone (Damodaran 2026), and more than 80% from 1929 to 1932.
- Downside deviation: like standard deviation, but counting only returns below a target.
- Value at risk: a loss that is exceeded only with a small probability, such as 5%, in a given period. The Portfolio Management shelf teaches it.

### What history shows about the trade-off

US data from 1928 to 2025 show the basic pattern of return and risk (Damodaran 2026):

| Asset | Average yearly return (geometric) | Standard deviation of yearly returns |
|---|---|---|
| Shares (S&P 500 with dividends) | about 10% | about 20% |
| 10-year Treasury bonds | about 4.5% | about 8.5% |
| 3-month Treasury bills | about 3.4% | about 3% |

These are **historical returns**, in nominal terms. The asset with the highest return also had the widest swings. Bills, which are almost riskless over a few months, earned least. The pattern holds in most countries over long periods (Dimson et al. 2026), but the exact numbers depend on the country and the period.

---

## IV. Risk and Return

### Risk aversion and the risk premium

Most investors are **risk averse**: offered two investments with the same expected return, they choose the less risky one. To hold a riskier asset, they want a higher expected return. The extra expected return is the **risk premium**:

> expected return = risk-free rate + risk premium

Risk aversion is a statement about expected returns, not results. A risky asset must offer a higher expected return, or no one would buy it at its price. Its actual return may still be lower, sometimes for many years. If risky assets always paid more, they would not be risky.

The equity risk premium is the extra return expected from shares over safe government assets. From the historical data above, US shares earned about 6 percentage points a year more than bills from 1900 to 2025 (Dimson et al. 2026). Whether investors expect as much today is one of the most debated numbers in finance.

### Correlation and diversification

**Correlation** measures how two returns move together, from +1 (always move together) to −1 (always move opposite). When you combine assets that are not perfectly correlated, some of their ups and downs cancel. The portfolio's risk is lower than the average risk of its parts, while its expected return is the average of their expected returns. This is **diversification**, and it is the closest thing to a free gain in finance (Bodie et al. 2024).

How fast does risk fall as you add shares? Statman (1987) used data on US shares:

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
  title "Risk of a portfolio of randomly chosen US shares"
  x-axis "Number of shares" ["1", "2", "4", "10", "20", "50", "100", "1000"]
  y-axis "Standard deviation (%)" 0 --> 50
  line [49.2, 37.4, 29.7, 23.9, 21.7, 20.2, 19.7, 19.2]
```

The first few shares remove most of the risk that can be removed. After about 20 to 30 shares, adding more helps only a little. The curve never reaches zero.

### Systematic and unsystematic risk

The chart shows that risk has two parts:

- **Unsystematic risk** (company-specific risk) comes from events that affect one company: a failed product, a factory fire, a lawsuit, a new CEO. Across many companies these events cancel out, so diversification removes this risk.
- **Systematic risk** (market risk) comes from events that affect almost all companies: recessions, changes in interest rates, inflation, wars and pandemics. Diversification across shares cannot remove it. That is why the curve levels off.

This leads to a central idea of finance: investors are rewarded only for systematic risk. Company-specific risk can be removed for free by diversifying, so the market does not pay a premium for bearing it. A share's systematic risk is measured by its beta, which the Cost of Capital primer explains.

### Risk-adjusted return and the Sharpe ratio

A higher return is not better if it came from taking much more risk. The **Sharpe ratio** measures the excess return per unit of risk:

> Sharpe ratio = (portfolio return − risk-free rate) ÷ standard deviation of the portfolio

The **risk-free rate** is the return on a safe asset, usually short-term government bills.

**Worked example.** The risk-free rate is 3%. Fund A returned 9% with a standard deviation of 15%. Fund B returned 7% with a standard deviation of 8%.

1. Fund A: (9 − 3) ÷ 15 = 0.40.
2. Fund B: (7 − 3) ÷ 8 = 0.50.

Fund B earned less, but it earned more per unit of risk. With some borrowing, an investor could scale Fund B up to Fund A's risk and earn more than Fund A. William Sharpe introduced the measure in 1966.

### Time horizon

How does risk change with the **time horizon**? Over longer periods, good and bad years partly cancel, so the range of average yearly returns narrows. Over one year, US shares have lost more than 40%. Over 20-year periods, their average yearly real return has been positive in the US record since 1802, as Siegel (2014) shows.

But the range of total wealth does not narrow: over long periods, the gap between a good and a bad outcome, in dollars, grows. And some countries have had very long bad periods. Japanese shares did not regain their 1989 high until 2024. So "shares are safe in the long run" is too strong. A better statement is: over long periods, shares have usually beaten safer assets, but not always, and the cost of the exceptions can be large.

---

## V. How We Know

- **Long return histories.** Databases of US prices from 1926 (CRSP) and 1928 (Damodaran 2026), and of many countries from 1900 (Dimson et al. 2026), show the long-run pattern of return and risk.
- **Mathematics.** Compounding, present value and the effect of correlation on portfolio risk follow from arithmetic and statistics, and appear in every finance text (Bodie et al. 2024; CFA Institute 2026b).
- **Diversification studies.** Evans and Archer (1968) and Statman (1987) measured how portfolio risk falls with the number of shares.
- **Experiments and surveys.** Studies of choices under uncertainty, such as those of Kahneman and Tversky, confirm that most people are risk averse for gains.
- **Limits.** History is one path out of many that could have happened, and it includes survivors: markets that closed are often left out. Standard deviation misses fat tails. Expected returns cannot be observed; they are inferred.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A gain of 50% then a loss of 50% leaves me where I started." | You end with 75% of your money. Losses need larger gains to recover. |
| "The average return is what I will earn each year." | Returns vary widely around the average. The compound (geometric) return is lower than the arithmetic average. |
| "Higher risk means higher returns." | Higher risk means higher *expected* returns. Actual returns can be lower, sometimes for many years. |
| "Owning 5 shares is diversified." | Most removable risk is gone after about 20–30 shares across industries. Five shares still carry a lot of company risk. |
| "Diversification removes all risk." | It removes company-specific risk only. Market risk remains. |
| "A 10% nominal return means I am 10% richer." | Subtract inflation. At 3% inflation, your buying power grows by about 7%. |
| "Shares are always safe over the long run." | Over long periods they have usually beaten bonds, but some markets lost value for decades. |

---

## VII. Open Questions

- **The size of the equity risk premium.** Historical premiums of about 5–6% a year may overstate what investors expect today. Estimates from current prices are often lower. The number drives every valuation.
- **Is volatility the right measure of risk?** Investors care most about losses, drawdowns and not meeting their goals. Whether to replace standard deviation with downside measures is debated.
- **Do correlations hold in a crisis?** In crashes, correlations between assets often rise toward 1, just when diversification is needed most.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz equity-investing.return-and-risk` to record how you did and schedule reviews.

1. [apply] You buy a share at $40, receive $2 in dividends, and sell it after 3 years at $50. What are the holding period return and the annualized return?
   <details><summary>Answer</summary>

   Holding period return = (50 − 40 + 2) ÷ 40 = 30%. Annualized = 1.30^(1/3) − 1 ≈ 9.1% a year.
   </details>

2. [explain] Why is the geometric mean return lower than the arithmetic mean when returns vary?
   <details><summary>Answer</summary>

   Losses reduce the base on which later gains are earned, so a loss needs a larger gain to recover. The geometric mean shows this compound effect; the arithmetic mean ignores it.
   </details>

3. [apply] What is the present value of $2,000 to be received in 4 years at a 5% discount rate?
   <details><summary>Answer</summary>

   $2,000 ÷ 1.05^4 = $2,000 ÷ 1.2155 = $1,645.40.
   </details>

4. [apply] A perpetuity pays $3 a year. The discount rate is 6%. What is it worth?
   <details><summary>Answer</summary>

   $3 ÷ 0.06 = $50.
   </details>

5. [recall] What is the difference between systematic and unsystematic risk?
   <details><summary>Answer</summary>

   Unsystematic risk is specific to one company and can be removed by diversifying. Systematic risk affects almost all companies (recessions, interest rates) and cannot be diversified away.
   </details>

6. [explain] Why does the market pay a premium only for systematic risk?
   <details><summary>Answer</summary>

   Company-specific risk can be removed for free by holding many shares. Investors who diversify do not bear it, so prices do not reward it.
   </details>

7. [apply] The risk-free rate is 2%. Fund X returned 10% with 16% standard deviation. Fund Y returned 8% with 10%. Which has the higher Sharpe ratio?
   <details><summary>Answer</summary>

   X: (10 − 2) ÷ 16 = 0.50. Y: (8 − 2) ÷ 10 = 0.60. Fund Y.
   </details>

8. [misconception] "Shares are riskier than bills, so shares are certain to earn more over 10 years." What is wrong?
   <details><summary>Answer</summary>

   Risk means the outcome is uncertain. Shares have a higher expected return, but over 10 years they can and sometimes did earn less than bills.
   </details>

---

## Key References

- **CFA Institute (2026a).** *Rates and Returns*. CFA Program Level I reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **CFA Institute (2026b).** *The Time Value of Money in Finance*. CFA Program Level I reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **CFA Institute (2026c).** *Portfolio Risk and Return: Part I*. CFA Program Level I reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **Bodie, Z., Kane, A. and Marcus, A.** *Investments*, 13th ed., chapters 5–7. McGraw Hill, 2024.
- **Damodaran, A.** "Historical Returns on Stocks, Bonds and Bills: 1928–2025." NYU Stern, updated January 2026. https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html
- **Dimson, E., Marsh, P. and Staunton, M.** *UBS Global Investment Returns Yearbook 2026*. UBS, 2026. https://www.ubs.com/global/en/investment-bank/insights-and-data/articles/global-investment-returns-yearbook-2026.html
- **Statman, M.** "How Many Stocks Make a Diversified Portfolio?" *Journal of Financial and Quantitative Analysis* 22(3), 353–363, 1987. https://doi.org/10.2307/2330969
- **Evans, J. and Archer, S.** "Diversification and the Reduction of Dispersion: An Empirical Analysis." *Journal of Finance* 23(5), 761–767, 1968.
- **Siegel, J.** *Stocks for the Long Run*, 5th ed. McGraw Hill, 2014.
- **Sharpe, W.** "Mutual Fund Performance." *Journal of Business* 39(1), 119–138, 1966.

---

## Glossary

| Term | Definition |
|------|------------|
| **Holding period return** | The gain over the whole holding period, including income, as a share of the start value. |
| **Compounding** | Earning returns on earlier returns, so growth speeds up. |
| **Annualized return** | The constant yearly rate that gives the same total result. |
| **Rule of 72** | 72 ÷ the yearly rate ≈ years to double. |
| **Arithmetic mean** | The simple average of the yearly returns. |
| **Geometric mean** | The compound yearly rate that turns the start value into the end value. |
| **Nominal return** | A return measured in money, before inflation. |
| **Real return** | A return after inflation: the gain in buying power. |
| **Inflation** | The rate at which prices in general rise. |
| **Time-weighted return** | A return that links sub-period returns and ignores the size of cash flows; it judges a manager. |
| **Money-weighted return** | The internal rate of return of an investor's own cash flows. |
| **Present value** | What a future amount is worth today, after discounting. |
| **Discount rate** | The return used to discount future cash flows, set by their risk. |
| **Annuity** | A fixed payment each period for a fixed number of periods. |
| **Perpetuity** | A fixed payment each period forever; worth payment ÷ rate. |
| **Net present value** | Present value of what you receive minus what you pay now. |
| **Standard deviation** | A measure of how widely returns spread around their mean; volatility. |
| **Fat tails** | Extreme returns that happen more often than a normal distribution predicts. |
| **Downside risk** | Risk measured by losses only, such as drawdown or downside deviation. |
| **Risk aversion** | Preferring less risk when expected returns are equal. |
| **Risk premium** | The extra expected return that investors demand for bearing risk. |
| **Correlation** | How two returns move together, from −1 to +1. |
| **Systematic risk** | Market-wide risk that diversification cannot remove. |
| **Unsystematic risk** | Company-specific risk that diversification removes. |
| **Sharpe ratio** | Excess return over the risk-free rate, divided by standard deviation. |
