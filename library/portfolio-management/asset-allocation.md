---
type: concept-primer
title: Asset Allocation
status: stable
node: portfolio-management.asset-allocation
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/asset-allocation.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Asset Allocation

How much of a portfolio goes into shares, bonds, cash and other assets is the most important decision a portfolio manager makes. It sets most of the portfolio's risk, and so most of its ups and downs. This primer explains what asset allocation is, the difference between strategic and tactical allocation, how mean-variance optimization works and where it fails, other ways to allocate (risk parity, liability-relative, goals-based and life-cycle), and how allocations are put into practice and rebalanced.

This primer teaches. It is not investment advice. The expected returns, volatilities and correlations below are round numbers for teaching, not forecasts.

Sister primers: [Clients, Objectives and the Investment Policy Statement](investment-policy.md), [Return, Risk and the Time Value of Money](../equity-investing/return-and-risk.md), [Performance Measurement, Attribution and GIPS](performance-evaluation.md)

---

## I. What Asset Allocation Is

### Dividing the portfolio among asset classes

**Asset allocation** is how a portfolio is divided among asset classes. An **asset class** is a group of investments that behave alike and differently from other groups (CFA Institute 2026a). A useful asset class:

- holds assets that are similar to each other (for example, US large-company shares);
- is not highly correlated with the other classes, so it adds diversification;
- is large and liquid enough to invest in at low cost.

Common asset classes are domestic shares, international shares, government bonds, corporate bonds, inflation-linked bonds, cash, real estate, and alternatives such as private equity, hedge funds and commodities.

The allocation sets the portfolio's risk. A portfolio of 90% shares will rise and fall far more than one of 30% shares, whatever securities are chosen inside each class.

### Strategic and tactical allocation

There are two levels of allocation decision:

| | Strategic asset allocation | Tactical asset allocation |
|---|---|---|
| What | The long-term policy mix | A short-term departure from the policy mix |
| Based on | The client's objectives and constraints, and long-term market expectations | A view that some asset class is cheap or dear now |
| Horizon | Years; reviewed about once a year | Weeks to months |
| Where written | In the IPS, with allowed ranges | Within the IPS ranges |
| Example | 60% shares, 40% bonds | 65% shares for a while, because shares look cheap |

The **strategic asset allocation** is also called the **policy portfolio**. The **tactical asset allocation** tries to add return by moving away from it for a time. Tactical moves are a form of active management: they add value only if the manager's short-term views are right more often than not, after costs.

### How much allocation matters

A famous study of 91 large US pension plans from 1974 to 1983 found that the policy allocation explained 93.6% of the variation of each plan's quarterly returns over time (Brinson, Hood and Beebower 1986). This finding is often misread as "allocation explains 94% of returns". A later study clarified what it means (Ibbotson and Kaplan 2000):

- Over time, about 90% of the ups and downs of a fund's returns come from its policy allocation, because all funds rise and fall with markets.
- Between funds, about 40% of the difference in returns comes from different policy allocations. The rest comes from timing, security selection and fees.
- On average, about 100% of the level of return comes from the policy allocation, because active management, on average, adds nothing before costs.

All three are true. The practical lesson is that the policy mix is the decision that matters most for a client's risk and long-term return.

---

## II. Mean-Variance Optimization

### The efficient frontier

In 1952, Harry Markowitz showed how to choose a mix of assets using only three kinds of input: expected returns, volatilities (standard deviations) and **correlations** between assets (Markowitz 1952). **Mean-variance optimization** finds, for each level of risk, the mix with the highest expected return. The set of these best mixes is the **efficient frontier**. A rational investor picks a point on the frontier that matches their risk tolerance.

**Worked example.** Suppose shares are expected to return 7% a year with a standard deviation of 16%, and bonds 4% with 6%, and their correlation is 0.2.

| Shares / bonds | Expected return | Standard deviation |
|---|---|---|
| 0 / 100 | 4.0% | 6.0% |
| 20 / 80 | 4.6% | 6.3% |
| 40 / 60 | 5.2% | 8.0% |
| 60 / 40 | 5.8% | 10.4% |
| 80 / 20 | 6.4% | 13.1% |
| 100 / 0 | 7.0% | 16.0% |

```mermaid
---
config:
  xyChart:
    width: 340
    height: 300
  themeVariables:
    xyChart:
      plotColorPalette: "#2563eb, #dc2626"
---
xychart-beta
  title "Return and risk by share of stocks"
  x-axis "Shares in portfolio (%)" ["0", "20", "40", "60", "80", "100"]
  y-axis "Percent a year" 0 --> 17
  line [4.0, 4.6, 5.2, 5.8, 6.4, 7.0]
  line [6.0, 6.3, 8.0, 10.4, 13.1, 16.0]
```

The blue line is expected return and the red line is standard deviation. Expected return rises in a straight line as shares are added. Risk does not: moving from 0% to 20% shares raises return by 0.6 points but risk by only 0.3 points, because the two assets are not perfectly correlated. This is diversification at work. With more asset classes and lower correlations, the benefit is larger.

The 60/40 mix here has an expected return of 5.8%, the number used in the Investment Policy primer's example.

### Why optimizers mislead

Mean-variance optimization is the starting point for most professional allocation, but used alone it gives poor results (Michaud 1989):

- **Estimation error.** Expected returns cannot be known, and small changes in them make the optimizer change the mix a great deal. Raising one asset's expected return by half a point can move its weight from 10% to 40%.
- **Extreme mixes.** The optimizer puts large weights in the assets whose returns were overestimated and little or nothing in others. It has been called an "error maximizer".
- **Unstable over time.** As estimates are updated, the "best" mix jumps around.

Professionals use several fixes:

- Constraints, such as "no asset class above 40%".
- **Black-Litterman**: start from the mix the whole market holds, work out the returns that mix implies, and adjust them only where the manager has a confident view (Black and Litterman 1992).
- Resampling: run the optimizer many times on slightly changed inputs and average the results.

A study of 14 optimization methods found that none beat a simple equal-weight (1/N) mix reliably out of sample, because the estimation errors cost more than optimization gained (DeMiguel, Garlappi and Uppal 2009). This does not mean optimization is useless, but it must be used with care.

---

## III. Other Ways to Allocate

### Risk budgets and risk parity

Money weights do not show where the risk is. Each asset's **risk contribution** is its share of the portfolio's total risk. In the 60/40 example above, shares are 60% of the money but about 90% of the risk, because they are so much more volatile than bonds. A "balanced" 60/40 portfolio is, in risk terms, mostly a share portfolio.

**Risk parity** allocates so that each asset class contributes the same amount of risk. That means much more in bonds, often with leverage to raise the expected return. Supporters say it is better diversified. Critics note that it depends on bonds staying a good hedge, and risk parity funds lost heavily in 2022, when shares and bonds fell together.

### Liability-relative allocation

A pension fund must pay pensions in the future. What matters is not the assets alone but the assets compared with what is owed. In a **liability-relative** approach, the manager measures the **surplus**: assets minus the present value of liabilities (CFA Institute 2026b).

Pension liabilities behave like long-term bonds: when interest rates fall, their present value rises. A fund that holds only shares can see its surplus shrink even in a year when its assets rise. So liability-relative allocation splits the portfolio into a hedging part (long bonds that move with the liabilities) and a return-seeking part. This is liability-driven investing, covered in the Institutional Investors primer.

### Goals-based allocation

Individuals often have several goals with different horizons and priorities: an emergency fund, a child's education, retirement, a gift to heirs. **Goals-based** allocation gives each goal its own sub-portfolio (CFA Institute 2026b):

- Near and essential goals: low-risk assets, such as cash and short bonds.
- Far and flexible goals: more shares.

The whole portfolio is the sum of the sub-portfolios. Clients often find this easier to understand than one risk number, and it can help them stay calm in a crash, because their near-term needs are safe.

### Life cycle and target-date funds

A young worker's largest asset is usually their **human capital**: the present value of their future earnings. For most people it behaves somewhat like a bond, with steady pay. As they age, human capital is used up and their savings grow. Theory suggests that financial portfolios should hold more shares when human capital is large and fewer as retirement nears (CFA Institute 2026b).

A **target-date fund** puts this into practice. It is a fund named for a retirement year, such as "2055", that holds mostly shares when retirement is far away and moves toward bonds over time along a set path called the **glide path**. Target-date funds are the default choice in many US 401(k) plans.

Simple rules of thumb, such as "hold 100 minus your age in shares", give a rough glide path but ignore everything else about the client.

---

## IV. Putting It into Practice

### Rebalancing

Markets move, so the actual mix drifts from the policy mix. **Rebalancing** brings it back.

**Worked example.** A $1,000,000 portfolio starts at 60% shares and 40% bonds. In one year shares rise 20% and bonds are flat.

1. Shares: $600,000 → $720,000. Bonds: $400,000. Total: $1,120,000.
2. Shares are now 64.3% of the portfolio.
3. To return to 60%, the target for shares is 60% × $1,120,000 = $672,000.
4. Sell $48,000 of shares and buy $48,000 of bonds.

```mermaid
flowchart TD
  A["Policy mix: 60% shares, 40% bonds"] --> B["Markets move: shares now 64.3%"]
  B --> C{"Outside the rebalancing range?"}
  C -->|"No"| D["Do nothing"]
  C -->|"Yes"| E["Sell what rose, buy what fell, back to the target"]
  E --> A
```

Rebalancing keeps risk where the client agreed, and it makes the portfolio sell what has risen and buy what has fallen. It also has costs: trading costs and, in taxable accounts, taxes. Common rules are:

- Calendar rebalancing: every quarter or year.
- Range rebalancing: only when a weight leaves a **rebalancing range**, such as 55–65% for shares. Wider ranges mean fewer trades and lower costs.
- Using new cash or withdrawals to rebalance, which avoids selling.

The Trading, Rebalancing and Tax Management primer covers this in depth.

### Real-world constraints

The final allocation must fit the real world (CFA Institute 2026c):

- Size: very large funds cannot easily put a large share in small markets; very small portfolios cannot reach some asset classes, such as private equity.
- Liquidity: private assets can be hard to sell, so a client with near-term needs cannot hold much of them.
- Taxes: after-tax returns differ by asset and account, so the mix and the location of assets are decided together.
- **Home bias**: most investors hold far more of their home country's shares than its share of the world market. US shares were about two-thirds of world stock market value in 2025, but investors in other countries also tend to favor their own market. Some home bias may be sensible (currency, costs, taxes), but much of it is simply habit.
- Client preferences, such as excluding some industries.

---

## V. How We Know

- The maths of diversification is certain: given volatilities and correlations, portfolio risk follows. The inputs are the problem. Expected returns in particular are estimates with large errors.
- Evidence on the importance of allocation comes from studies of real pension and mutual fund returns (Brinson et al. 1986; Ibbotson and Kaplan 2000).
- Evidence on optimization comes from out-of-sample tests: build the portfolio with past data and see how it does on later data (DeMiguel et al. 2009).
- Correlations change. Shares and government bonds were mostly negatively correlated from about 2000 to 2020 but positively correlated in the 1970s, 1980s and 2022. Allocations built on one period's correlations can fail in the next.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Asset allocation explains 94% of returns." | It explains about 90% of the variation of one fund's returns over time, not 94% of the level of return or of the difference between funds. |
| "The optimizer gives the best portfolio." | It gives the best portfolio for its inputs. With uncertain inputs, its answers are often extreme and unstable. |
| "60/40 is a balanced portfolio." | In money terms. In risk terms, about 90% of the risk comes from the shares. |
| "Rebalancing lowers returns." | It may lower return in a long bull market, but it keeps risk at the agreed level, which is its purpose. |
| "Diversification always works." | Correlations often rise in crises, and in 2022 shares and bonds fell together. |
| "A target-date fund fits everyone born in the same year." | It ignores each person's wealth, income, other assets and risk tolerance. |

---

## VII. Open Questions

- **The stock-bond correlation.** Whether bonds will again hedge shares, as they did for 20 years before 2022, depends on inflation. It matters for 60/40, risk parity and target-date funds.
- **How much in private markets.** Large endowments hold a lot in private equity and other illiquid assets. Whether ordinary investors should, and through what products, is debated.
- **Tactical allocation.** Whether anyone can time asset classes well enough to beat a fixed mix after costs is still argued, with most evidence against.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz portfolio-management.asset-allocation` to record how you did and schedule reviews.

1. [recall] What is the difference between strategic and tactical asset allocation?
   <details><summary>Answer</summary>

   Strategic is the long-term policy mix set from the client's objectives and long-term expectations. Tactical is a short-term departure from it, based on a view about current prices.
   </details>

2. [explain] What does the Brinson, Hood and Beebower finding of 93.6% actually measure?
   <details><summary>Answer</summary>

   How much of the variation of a fund's returns over time is explained by its policy allocation. It does not mean that allocation explains 94% of the difference between funds or of the level of return.
   </details>

3. [apply] Using the example's inputs, what are the expected return and risk of a 40/60 share/bond mix?
   <details><summary>Answer</summary>

   Expected return 0.4 × 7 + 0.6 × 4 = 5.2%. Standard deviation about 8.0%.
   </details>

4. [explain] Why do mean-variance optimizers often give extreme portfolios?
   <details><summary>Answer</summary>

   Expected returns are estimated with error, and the optimizer puts the most weight in assets whose returns are overestimated. Small input changes make large weight changes.
   </details>

5. [explain] Why is a 60/40 portfolio "mostly a share portfolio" in risk terms?
   <details><summary>Answer</summary>

   Shares are much more volatile than bonds, so they contribute about 90% of the portfolio's risk even though they are 60% of the money.
   </details>

6. [apply] A portfolio is 60/40. Shares rise 20% and bonds are flat. What is the new share weight, and what trade restores 60/40 on $1,000,000?
   <details><summary>Answer</summary>

   Shares $720,000 of $1,120,000 = 64.3%. Sell $48,000 of shares and buy $48,000 of bonds.
   </details>

7. [explain] Why does a pension fund allocate relative to its liabilities?
   <details><summary>Answer</summary>

   It must pay future pensions, so what matters is surplus (assets minus liabilities). Liabilities rise when rates fall, so the fund holds long bonds to hedge them plus a return-seeking part.
   </details>

8. [misconception] "Diversifying across shares and bonds means I can't lose much in a bad year." What is wrong?
   <details><summary>Answer</summary>

   Correlations change. In 2022 shares and bonds fell together, so balanced portfolios had large losses.
   </details>

---

## Key References

- **CFA Institute (2026a).** *Overview of Asset Allocation*. CFA Program Level III reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **CFA Institute (2026b).** *Principles of Asset Allocation*. CFA Program Level III reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **CFA Institute (2026c).** *Asset Allocation with Real-World Constraints*. CFA Program Level III reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **Markowitz, H.** "Portfolio Selection." *Journal of Finance* 7(1), 77–91, 1952. https://doi.org/10.1111/j.1540-6261.1952.tb01525.x
- **Brinson, G., Hood, L. and Beebower, G.** "Determinants of Portfolio Performance." *Financial Analysts Journal* 42(4), 39–44, 1986. https://doi.org/10.2469/faj.v42.n4.39
- **Ibbotson, R. and Kaplan, P.** "Does Asset Allocation Policy Explain 40, 90, or 100 Percent of Performance?" *Financial Analysts Journal* 56(1), 26–33, 2000. https://doi.org/10.2469/faj.v56.n1.2327
- **Michaud, R.** "The Markowitz Optimization Enigma: Is 'Optimized' Optimal?" *Financial Analysts Journal* 45(1), 31–42, 1989. https://doi.org/10.2469/faj.v45.n1.31
- **Black, F. and Litterman, R.** "Global Portfolio Optimization." *Financial Analysts Journal* 48(5), 28–43, 1992. https://doi.org/10.2469/faj.v48.n5.28
- **DeMiguel, V., Garlappi, L. and Uppal, R.** "Optimal Versus Naive Diversification: How Inefficient Is the 1/N Portfolio Strategy?" *Review of Financial Studies* 22(5), 1915–1953, 2009. https://doi.org/10.1093/rfs/hhm075

---

## Glossary

| Term | Definition |
|------|------------|
| **Asset allocation** | How a portfolio is divided among asset classes. |
| **Asset class** | A group of similar investments that behave differently from other groups. |
| **Strategic asset allocation** | The long-term policy mix, set from the client's objectives. |
| **Policy portfolio** | Another name for the strategic asset allocation. |
| **Tactical asset allocation** | A short-term departure from the policy mix to exploit a market view. |
| **Correlation** | How two assets' returns move together, from −1 to +1. |
| **Mean-variance optimization** | Finding the mix with the highest expected return for each level of risk. |
| **Efficient frontier** | The set of mixes with the highest expected return for each level of risk. |
| **Estimation error** | The gap between estimated and true inputs, which optimizers magnify. |
| **Black-Litterman** | A method that starts from market weights and adjusts only for confident views. |
| **Risk contribution** | An asset's share of the portfolio's total risk. |
| **Risk parity** | Allocating so each asset class contributes equal risk. |
| **Liability-relative** | Allocating to manage assets against what is owed. |
| **Surplus** | Assets minus the present value of liabilities. |
| **Goals-based** | Allocating a separate sub-portfolio to each goal. |
| **Human capital** | The present value of a person's future earnings. |
| **Target-date fund** | A fund that shifts from shares to bonds as a set retirement year nears. |
| **Glide path** | The planned change in a target-date fund's mix over time. |
| **Rebalancing** | Trading to bring the portfolio back to its policy mix. |
| **Rebalancing range** | The band around a target weight within which no trade is made. |
| **Home bias** | Holding more home-country assets than their share of the world market. |
