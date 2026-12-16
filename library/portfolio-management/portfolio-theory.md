---
type: concept-primer
title: Portfolio Theory and Asset Pricing
status: stable
node: portfolio-management.portfolio-theory
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/portfolio-theory.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Portfolio Theory and Asset Pricing

In 1952, Harry Markowitz showed that the risk of a portfolio is not the average risk of what it holds: it depends on how the holdings move together. That idea turned investing from picking good stocks into building good portfolios. From it came the efficient frontier, the capital market line, the capital asset pricing model (CAPM) and the factor models that professionals use today to set expected returns, measure risk and judge managers. This primer works through mean-variance analysis, adding a risk-free asset, the CAPM and beta, multifactor models, and the practical limits that every user of these models must know.

This primer teaches. It is not investment advice, and it does not qualify anyone to manage money for others. All numbers in the examples are made up for teaching.

Sister primers: [Return, Risk and the Time Value of Money](../equity-investing/return-and-risk.md), [Probability and Chance](../thinking/probability-and-chance.md), [Capital Market Expectations](capital-market-expectations.md), [Portfolio Risk Management](risk-management.md)

---

## I. Mean-Variance Analysis

### Two assets

Markowitz's **mean-variance analysis** describes each asset by its expected return (mean), its risk (standard deviation, the square root of variance), and how it moves with every other asset (Markowitz 1952).

- A portfolio's expected return is the weighted average of its assets' expected returns.
- Its risk is not. For two assets A and B with weights w and 1 − w, **portfolio variance** is: w²σA² + (1 − w)²σB² + 2w(1 − w)Cov(A, B).

**Covariance** measures how two returns move together. It equals the correlation times the two standard deviations: Cov(A, B) = ρ × σA × σB. The lower the correlation, the more the third term cuts risk.

Worked example: asset A has an expected return of 10% and a standard deviation of 20%; asset B has 6% and 10%; their correlation is 0.3. A 50/50 portfolio has:

- Expected return = 0.5 × 10% + 0.5 × 6% = 8%.
- Variance = 0.25 × 0.04 + 0.25 × 0.01 + 2 × 0.25 × 0.3 × 0.20 × 0.10 = 0.0155, so standard deviation = 12.45%.

The weighted average of the two risks would be 15%. Diversification removed 2.55 points of risk at no cost in expected return.

### The efficient frontier

As the weight in A changes, return and risk trace a curve. The portfolio with the least risk is the **global minimum-variance portfolio**. For two assets, its weight in A is (σB² − Cov) ÷ (σA² + σB² − 2Cov). In the example: (0.01 − 0.006) ÷ (0.04 + 0.01 − 0.012) = 10.5% in A, giving a return of 6.42% and risk of 9.79%, less than either asset alone.

The **efficient frontier** is the upper part of the curve, from the minimum-variance portfolio upward: for each level of risk, no other portfolio has a higher expected return. A rational investor who cares only about mean and variance should hold a portfolio on it.

The chart shows the example as the weight in A rises from 0% to 100%. The red line is expected return and the blue line is risk, both in percent. Return rises steadily, but risk first falls, to its minimum near 10% in A, and only then rises.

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
  title "Return and risk by weight in asset A"
  x-axis "Weight in A (%)" [0, 10, 20, 40, 60, 80, 100]
  y-axis "Percent" 0 --> 22
  line [6.0, 6.4, 6.8, 7.6, 8.4, 9.2, 10.0]
  line [10.0, 9.79, 9.96, 11.35, 13.74, 16.71, 20.0]
```

### Many assets

With many assets, the covariances outnumber the variances. In an equally weighted portfolio of n assets, variance is the average variance ÷ n plus the average covariance × (n − 1) ÷ n. As n grows, the first term disappears and portfolio variance approaches the average covariance.

So the risk that belongs to single companies, **diversifiable risk**, can be removed by holding many assets, but the risk that comes from assets moving together cannot. This remaining risk is systematic, or market, risk (see Return, Risk and the Time Value of Money).

---

## II. Adding a Risk-Free Asset

### The capital allocation line

James Tobin (1958) added a risk-free asset, such as T-bills, which has no variance and no covariance with anything. Mixing it with any risky portfolio P gives a straight line, the **capital allocation line** (CAL):

- Expected return = risk-free rate + (expected return of P − risk-free rate) ÷ σP × portfolio risk.

The slope is P's Sharpe ratio. The best CAL is the steepest: the line from the risk-free rate that just touches the efficient frontier. The point where it touches is the **tangency portfolio**.

Worked example: with a risk-free rate of 4%, the tangency portfolio of A and B holds 52% A and 48% B, with an expected return of 8.09% and risk of 12.72%, a Sharpe ratio of 0.32. An investor who wants 10% risk holds 10 ÷ 12.72 = 79% in the tangency portfolio and 21% in T-bills, for an expected return of 4% + 0.79 × 4.09% = 7.2%. The best mix of A and B alone with about 10% risk returns only about 6.8%.

```mermaid
flowchart TD
  A["Estimate returns, risks and correlations"] --> B["Find the efficient frontier of risky assets"]
  B --> C["Draw the steepest line from the risk-free rate: find the tangency portfolio"]
  C --> D["Every investor holds the same tangency portfolio"]
  D --> E["Cautious investors add T-bills; bolder ones borrow to hold more"]
```

This is **two-fund separation**: the choice of risky portfolio is the same for everyone, and each investor's risk tolerance only decides how to split money between it and the risk-free asset.

### The capital market line and the market portfolio

If every investor has the same estimates and the same opportunities, they all hold the same tangency portfolio. Since all risky assets must be held by someone, that portfolio must be the **market portfolio**: every risky asset in proportion to its market value. The CAL through it is the **capital market line** (CML).

The CML gives the expected return of efficient portfolios only. In practice, investors use a broad index fund as a stand-in for the market portfolio, which is one reason the theory supports index investing.

---

## III. The Capital Asset Pricing Model

### Beta and the security market line

If investors hold the market portfolio, the risk of a single asset that matters is how much it adds to the market's risk. William Sharpe (1964), John Lintner (1965) and others showed that this gives the **capital asset pricing model**:

- Expected return = risk-free rate + β × (expected market return − risk-free rate).

**Beta** (β) measures an asset's sensitivity to the market: β = Cov(asset, market) ÷ market variance = ρ × σasset ÷ σmarket. The market has a beta of 1. A stock with a beta of 1.3 is expected to move 1.3% for each 1% market move.

Plotting expected return against beta gives a straight line, the **security market line** (SML). Unlike the CML, it applies to every asset and portfolio, efficient or not.

Worked example: the risk-free rate is 4% and the market risk premium is 5%. A stock with a beta of 1.3 has a required return of 4% + 1.3 × 5% = 10.5%. Companies use this as their cost of equity (see Cost of Capital on the Equity Investing shelf).

### Alpha

**Jensen's alpha** is the difference between an asset's actual or expected return and the return the SML requires:

| Stock | Beta | Required return (SML) | Analyst's expected return | Alpha | Reading |
|---|---|---|---|---|---|
| X | 1.3 | 10.5% | 12.0% | +1.5% | Above the SML: looks undervalued |
| Y | 0.8 | 8.0% | 7.0% | −1.0% | Below the SML: looks overvalued |
| Z | 1.0 | 9.0% | 9.0% | 0% | On the SML: fairly priced |

Measured after the fact, alpha is used to judge managers: a manager who earns more than beta alone explains has added value, if the result is not luck.

### What the tests show

The CAPM is elegant, but its predictions fit data poorly:

- Fama and French (1992) found that, for US stocks from 1963 to 1990, beta explained little of the differences in average returns once company size and book-to-market were taken into account.
- The SML is too flat: low-beta stocks have earned more, and high-beta stocks less, than the CAPM predicts. This **low-beta anomaly** has been found across many markets (Frazzini and Pedersen 2014).
- Roll (1977) pointed out that the true market portfolio, which includes all assets, cannot be observed, so the CAPM cannot really be tested.

Even so, the CAPM remains the most used model for the cost of equity, because it is simple and the alternatives also have problems.

---

## IV. Multifactor Models

### APT and factor models

Stephen Ross's **arbitrage pricing theory** (APT, 1976) says that if returns are driven by several common factors, then expected returns must be linear in the asset's sensitivities to those factors; otherwise investors could build riskless arbitrage profits. APT does not say what the factors are.

A **factor model** names them:

- Macroeconomic models use surprises in economic growth, inflation, interest rates and credit spreads.
- Fundamental models use company traits. The **Fama-French model** (1993) adds two factors to the market: size (small minus big) and value (high minus low book-to-market). Carhart (1997) added momentum, and Fama and French (2015) later added profitability and investment.

Expected return = risk-free rate + Σ (sensitivity to factor k × premium for factor k).

Worked example: a fund has a market beta of 1.0, a size loading of 0.4 and a value loading of 0.3. With a risk-free rate of 4% and factor premiums of 5%, 2% and 3%, its expected return is 4% + 5% + 0.8% + 0.9% = 10.7%. If the fund earned 10.7%, it has no alpha: its return came from known factors, not skill. Factor investing is covered in its own primer on this shelf.

---

## V. Using the Theory

### Estimation error and how practitioners cope

Mean-variance optimization is only as good as its inputs, and expected returns are very hard to estimate. Small changes in expected returns can swing the optimal weights wildly, and the optimizer puts the most money in assets whose returns were overestimated. Michaud (1989) called optimizers "error maximizers." This **estimation error** is the main practical problem.

Practitioners respond in several ways:

- Constraints, such as limits on any one asset or region.
- Resampling: run the optimizer on many simulated input sets and average the results.
- The **Black-Litterman model** (Black and Litterman 1992): start from the returns implied by market weights (the returns that would make the market portfolio optimal), then blend in the investor's own views, weighted by confidence. The result is more stable and closer to market weights.
- Risk-based methods that do not need expected returns at all, such as minimum variance or risk parity.

---

## VI. How We Know

- The models are mathematical results: given their assumptions, the efficient frontier, separation and the CAPM follow by proof.
- Their fit to data is tested with decades of returns, especially from the CRSP database of US stock prices since 1926; Ken French's data library publishes factor returns used in thousands of studies.
- Estimation error is shown by simulation: optimizing on samples drawn from known inputs reveals how far the estimated frontier strays from the true one.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A portfolio's risk is the average of its holdings' risks." | It is lower whenever correlations are below 1. |
| "Diversification removes all risk." | It removes company-specific risk; market risk remains. |
| "High-beta stocks always earn more." | The CAPM predicts it, but low-beta stocks have done better than predicted. |
| "The CML and SML are the same line." | The CML uses total risk and applies to efficient portfolios; the SML uses beta and applies to all assets. |
| "An optimizer gives the best portfolio." | It amplifies errors in its inputs, especially expected returns. |
| "Positive alpha proves skill." | It may be luck or exposure to factors the model leaves out. |

---

## VIII. Open Questions

- **How many factors?** Researchers have reported hundreds of factors; many are likely false discoveries from data mining. Which ones are real is disputed.
- **Why the low-beta anomaly?** Explanations include limits on borrowing and investors' taste for lottery-like stocks; none is settled.
- **Is mean-variance enough?** Returns have fat tails and correlations rise in crises. How to build portfolios for those facts, and whether investors should care about more than mean and variance, is still debated.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz portfolio-management.portfolio-theory` to record how you did and schedule reviews.

1. [apply] Two assets each have 20% risk and correlation 0. What is the risk of a 50/50 portfolio?
   <details><summary>Answer</summary>

   Variance = 0.25 × 0.04 + 0.25 × 0.04 + 0 = 0.02, so risk = 14.1%.
   </details>

2. [explain] Why does portfolio variance approach the average covariance as the number of assets grows?
   <details><summary>Answer</summary>

   Each asset's own variance gets a weight that shrinks with 1 ÷ n, while covariance terms dominate. Company-specific risk cancels out, but co-movement does not.
   </details>

3. [recall] What is the tangency portfolio, and what is two-fund separation?
   <details><summary>Answer</summary>

   The tangency portfolio is where the steepest line from the risk-free rate touches the efficient frontier. Two-fund separation says every investor holds that portfolio and adjusts risk only by mixing it with the risk-free asset.
   </details>

4. [apply] The risk-free rate is 3.5%, the market risk premium is 5.5% and a stock's beta is 0.9. What is its required return under the CAPM?
   <details><summary>Answer</summary>

   3.5% + 0.9 × 5.5% = 8.45%.
   </details>

5. [apply] Using question 4, an analyst expects the stock to return 7.5%. What is its alpha and what does it suggest?
   <details><summary>Answer</summary>

   7.5% − 8.45% = −0.95%. It plots below the SML and looks overvalued.
   </details>

6. [explain] How do the CML and the SML differ?
   <details><summary>Answer</summary>

   The CML plots return against total risk and applies only to efficient portfolios. The SML plots return against beta and applies to every asset and portfolio.
   </details>

7. [apply] A fund's loadings are market 1.1, size −0.2 and value 0.5. Premiums are 5%, 2% and 3%, and the risk-free rate is 4%. What return do the factors predict?
   <details><summary>Answer</summary>

   4% + 5.5% − 0.4% + 1.5% = 10.6%.
   </details>

8. [misconception] "The optimizer says to put 60% in emerging markets, so that must be the best portfolio." What is wrong?
   <details><summary>Answer</summary>

   Optimizers magnify errors in expected returns. An extreme weight often means that asset's return was overestimated; constraints or Black-Litterman give more stable results.
   </details>

---

## Key References

- **Markowitz, H.** "Portfolio Selection." *Journal of Finance* 7(1), 77–91, 1952. https://doi.org/10.1111/j.1540-6261.1952.tb01525.x
- **Tobin, J.** "Liquidity Preference as Behavior Towards Risk." *Review of Economic Studies* 25(2), 65–86, 1958. https://doi.org/10.2307/2296205
- **Sharpe, W.** "Capital Asset Prices: A Theory of Market Equilibrium under Conditions of Risk." *Journal of Finance* 19(3), 425–442, 1964. https://doi.org/10.1111/j.1540-6261.1964.tb02865.x
- **Ross, S.** "The Arbitrage Theory of Capital Asset Pricing." *Journal of Economic Theory* 13(3), 341–360, 1976. https://doi.org/10.1016/0022-0531(76)90046-6
- **Fama, E. and French, K.** "Common Risk Factors in the Returns on Stocks and Bonds." *Journal of Financial Economics* 33(1), 3–56, 1993. https://doi.org/10.1016/0304-405X(93)90023-5
- **Frazzini, A. and Pedersen, L.** "Betting Against Beta." *Journal of Financial Economics* 111(1), 1–25, 2014. https://doi.org/10.1016/j.jfineco.2013.10.005
- **Black, F. and Litterman, R.** "Global Portfolio Optimization." *Financial Analysts Journal* 48(5), 28–43, 1992. https://doi.org/10.2469/faj.v48.n5.28
- **CFA Institute (2026).** *Portfolio Risk and Return: Part I* and *Part II*. CFA Program Level I readings, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings

---

## Glossary

| Term | Definition |
|------|------------|
| **Mean-variance analysis** | Choosing portfolios by expected return and variance. |
| **Portfolio variance** | The variance of a portfolio's return, which depends on weights, variances and covariances. |
| **Covariance** | How two returns move together: correlation times both standard deviations. |
| **Global minimum-variance portfolio** | The portfolio of risky assets with the least risk. |
| **Efficient frontier** | Portfolios with the highest expected return for each level of risk. |
| **Diversifiable risk** | Company-specific risk that disappears in a large portfolio. |
| **Capital allocation line** | Mixes of a risk-free asset and one risky portfolio. |
| **Tangency portfolio** | The risky portfolio where the steepest capital allocation line touches the frontier. |
| **Two-fund separation** | Everyone holds the same risky portfolio and varies only the risk-free share. |
| **Market portfolio** | All risky assets in proportion to their market values. |
| **Capital market line** | The capital allocation line through the market portfolio. |
| **Capital asset pricing model** | Expected return = risk-free rate + beta × market risk premium. |
| **Beta** | An asset's sensitivity to market returns. |
| **Security market line** | The line of required return against beta. |
| **Jensen's alpha** | Return above what the security market line requires. |
| **Low-beta anomaly** | Low-beta stocks earning more than the CAPM predicts. |
| **Arbitrage pricing theory** | Ross's theory that expected returns are linear in factor sensitivities. |
| **Factor model** | A model explaining returns with several common factors. |
| **Fama-French model** | A factor model with market, size and value factors. |
| **Estimation error** | Error in inputs, especially expected returns, that distorts optimized portfolios. |
| **Black-Litterman model** | A method blending market-implied returns with an investor's views. |
