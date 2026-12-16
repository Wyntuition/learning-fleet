---
type: concept-primer
title: Cost of Capital
status: stable
node: equity-investing.cost-of-capital
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/cost-of-capital.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Cost of Capital

Every valuation needs a discount rate, and every investment decision a company makes needs a hurdle rate. Both come from the same idea: the cost of capital, the return that investors require for the risk of a business. A small change in it moves a valuation a great deal, so analysts must know how it is built and where its weak points are. This primer explains what the cost of capital is, how to estimate the cost of equity with the CAPM and other models, how to find the cost of debt, how to combine them into the weighted average cost of capital (WACC), and how debt changes the picture.

This primer teaches. It is not investment advice. Market inputs below, such as the risk-free rate and the equity risk premium, are round numbers for teaching; check current values before using them.

Sister primers: [Return, Risk and the Time Value of Money](return-and-risk.md), [Discounted Cash Flow Valuation](discounted-cash-flow.md), [Business and Industry Analysis](business-and-industry-analysis.md), [How Bonds Work](../fixed-income/how-bonds-work.md)

---

## I. What the Cost of Capital Is

### An opportunity cost

When investors put money into a company, they give up the chance to put it somewhere else with the same risk. The return they could earn there is their **opportunity cost**. The **cost of capital** is that required return: what a company must earn on its investments to satisfy the people who fund it (CFA Institute 2026a).

It has two uses:

- For an analyst, it is the discount rate that turns a company's future cash flows into a value today.
- For the company, it is the **hurdle rate**: a new project creates value only if it is expected to earn more than its cost of capital.

The cost of capital is set by risk, not by what the company happens to pay. A company that borrowed cheaply years ago still has a cost of capital set by what investors require now.

---

## II. The Cost of Equity

### The CAPM

Shareholders are not promised any return, so the **cost of equity** cannot be read from a contract. It must be estimated. The most used method is the **CAPM** (capital asset pricing model), from William Sharpe and others in the 1960s (Sharpe 1964):

> Cost of equity = risk-free rate + beta × equity risk premium

- The **risk-free rate** is the return on a government bond with no default risk. For US companies, analysts usually use the 10-year Treasury yield.
- **Beta** measures how much a share moves with the market. A beta of 1.0 moves with the market on average; 1.5 moves 50% more; 0.7 moves 30% less. Only this market risk earns a premium, because company-specific risk can be diversified away (see the Return, Risk and the Time Value of Money primer).
- The **equity risk premium** (ERP) is the extra return investors require for holding the whole stock market instead of risk-free bonds.

**Worked example.** Harbor Coffee Co. (from Reading Financial Statements) has a beta of 1.1. The 10-year Treasury yields 4.2%, and the analyst uses an equity risk premium of 5.0%.

> Cost of equity = 4.2% + 1.1 × 5.0% = 4.2% + 5.5% = 9.7%

### Estimating beta

Beta is usually estimated by regressing the share's past returns on the market's returns, for example over five years of monthly returns. The estimate is noisy: the same company can show a beta of 0.8 or 1.3 depending on the period and the index (Koller et al. 2020). Analysts deal with this in two ways:

- An **adjusted beta** pulls the raw estimate toward 1.0, because extreme betas tend to move toward the average over time. A common formula is 0.67 × raw beta + 0.33 × 1.0 (Blume 1971).
- Use peers. Debt makes a company's shares riskier, so analysts first remove the effect of each peer's debt to get an **unlevered beta** (the beta of the business alone), average these, and then add back the effect of the target company's own debt:

> unlevered beta = levered beta ÷ [1 + (1 − tax rate) × debt/equity]

**Worked example.** Harbor's peers have an average beta of 1.25 and a debt-to-equity ratio of 0.40. With a 25% tax rate, their unlevered beta is 1.25 ÷ (1 + 0.75 × 0.40) = 0.96. Harbor's own debt-to-equity is 250 ÷ 2,000 = 0.125, so its relevered beta is 0.96 × (1 + 0.75 × 0.125) = 1.05. That is close to the 1.1 from its own regression, which gives the analyst more confidence.

### The equity risk premium

The equity risk premium is the input that matters most and is hardest to know. There are two main ways to estimate it (Damodaran 2026):

- Historical: the average past return of shares over government bonds. For the US since 1928, this has been about 5–7% a year, depending on the period and the type of average. But the past may not repeat, and the US market's history has been unusually good.
- **Implied equity risk premium**: work out what return investors must expect today, given current share prices and expected cash flows to shareholders. Implied estimates for the US have mostly been in the range of about 4–6% in recent years.

Most practitioners use a figure between about 4% and 6%. The choice alone can move a cost of equity by two percentage points.

### Other models

The CAPM is simple and widely used, but its single factor does not explain returns well. Other approaches (CFA Institute 2026b):

- The **Fama-French model** adds factors for company size and value (book-to-market), and later profitability and investment (Fama and French 1993, 2015). Each factor has its own beta and premium.
- Build-up methods start from the risk-free rate and add premiums for the market, size and company-specific risk. They are common for valuing private companies, where no beta can be measured.
- The **dividend growth model** turns the Gordon growth formula around: cost of equity = next year's dividend ÷ price + long-term growth. It suits steady dividend payers such as utilities.

Using two or three methods and comparing the results is good practice.

---

## III. The Cost of Debt

### Pre-tax and after-tax

The **cost of debt** is the rate the company would pay to borrow today, for a similar term. It is not the coupon on old debt (CFA Institute 2026a):

- If the company has traded bonds, use their yield to maturity.
- If not, use the yield on bonds with the same credit rating, or estimate a rating from ratios such as interest cover and add the typical credit spread for that rating to the risk-free rate.

In the US, interest is a tax-deductible expense, so the government pays part of it. The **after-tax cost of debt** is:

> after-tax cost of debt = pre-tax cost of debt × (1 − tax rate)

**Worked example.** Harbor could borrow today at 7.0%. Its tax rate is 25%. After-tax cost of debt = 7.0% × 0.75 = 5.25%.

The cost of debt is lower than the cost of equity because lenders are paid first and are promised fixed payments, and because of the tax deduction.

---

## IV. The Weighted Average Cost of Capital

### Putting the costs together

Most companies use both equity and debt. The **WACC** is the average of their costs, weighted by how much of each the company uses (Koller et al. 2020):

> WACC = (E ÷ V) × cost of equity + (D ÷ V) × after-tax cost of debt

where E is the market value of equity, D the market value of debt, and V = E + D.

The weights should be **market value weights**, not book values, because investors require a return on what their stake is worth today. Many analysts use a target **capital structure**, the mix the company aims for over time, if it differs from today's mix.

```mermaid
flowchart TD
  A["Risk-free rate + beta × equity risk premium"] --> B["Cost of equity: 9.7%"]
  C["Borrowing rate × (1 − tax rate)"] --> D["After-tax cost of debt: 5.25%"]
  B --> E["Weight by market values: 88.9% equity, 11.1% debt"]
  D --> E
  E --> F["WACC: about 9.2%"]
```

**Worked example.** Harbor has 100,000 shares at $20, so its equity is worth $2,000,000. Its debt is $250,000. V = $2,250,000.

1. Equity weight = 2,000 ÷ 2,250 = 88.9%. Debt weight = 11.1%.
2. WACC = 0.889 × 9.7% + 0.111 × 5.25% = 8.62% + 0.58% = 9.2%.

The WACC is the discount rate for cash flows that belong to all of the company's investors, the free cash flow to the firm used in the Discounted Cash Flow Valuation primer. Cash flows that belong only to shareholders are discounted at the cost of equity.

### Does more debt lower the WACC?

Debt is cheaper than equity, so it seems that borrowing more would lower the WACC. In 1958, Franco Modigliani and Merton Miller showed that in a perfect market without taxes, it would not: as a firm borrows more, its shares become riskier, and the cost of equity rises by exactly enough to keep the WACC the same (Modigliani and Miller 1958). The **Modigliani-Miller** result says that the value of a business comes from its assets, not from how it is financed.

In the real world, two things change this:

- Taxes: interest is deductible, so some debt lowers the WACC and adds value.
- **Financial distress**: too much debt raises the chance of default, with its legal costs, lost customers and forced asset sales. Lenders then charge more, and the cost of equity rises fast.

The result is a WACC that falls at first as debt is added, then rises. The chart below is illustrative:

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
  title "WACC as debt rises (illustrative)"
  x-axis "Debt as % of capital" ["0", "10", "20", "30", "40", "50", "60"]
  y-axis "WACC (%)" 8 --> 10.5
  line [9.6, 9.3, 9.0, 8.8, 8.8, 9.1, 9.7]
```

The curve is flat near its lowest point, so small changes in debt matter less than they seem. Most of a company's value comes from its business, not its financing.

---

## V. Using the Cost of Capital

### Matching rate to risk

A discount rate must match the risk of the cash flows it discounts (Koller et al. 2020):

- **Project risk**: a company that runs a safe utility and a risky technology arm should not use one WACC for both. Each division, or a project very different from the core business, needs its own rate, often based on the betas of companies in that business.
- Currency and inflation: discount dollar cash flows at a dollar rate, and real cash flows at a real rate.
- Country risk: for businesses in emerging markets, analysts often add a country risk premium.

Because the cost of capital is uncertain, analysts always show how the value changes with it. In the Discounted Cash Flow Valuation primer, moving Harbor's WACC from 9.2% to 8.2% raises its value per share by about 19%.

---

## VI. How We Know

- The CAPM follows from theory: if investors hold diversified portfolios, only market risk should be priced. Tests since the 1970s find that the relation between beta and return is flatter than the CAPM predicts, and that other factors, such as size and value, also explain returns (Fama and French 1992).
- The equity risk premium is estimated, not observed. Historical estimates depend on the period and the market chosen, and implied estimates depend on forecasts of cash flows.
- The cost of debt is the most observable input: bond yields and credit spreads are traded prices.
- Surveys of companies find that most US firms use the CAPM to set their cost of equity, despite its weaknesses (Graham and Harvey 2001).

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "The cost of debt is the coupon on our bonds." | It is what the company would pay to borrow today, after tax. |
| "Equity is free, because there is no interest." | Shareholders require the highest return of all, because they bear the most risk. |
| "More debt always lowers the WACC." | It lowers it at first through the tax benefit, but distress costs and a rising cost of equity push it back up. |
| "Use book values to weight the WACC." | Use market values (or a target structure), because investors require a return on today's value. |
| "One WACC fits every project." | Each project should be discounted at a rate that matches its own risk. |
| "Beta is a precise number." | Beta estimates are noisy and depend on the period and index used. |

---

## VIII. Open Questions

- **Is the CAPM good enough?** Its beta explains returns poorly in tests, yet it remains the standard because the alternatives have their own problems and no clear winner.
- **The right equity risk premium.** Estimates range from about 3% to 7%. No one can measure investors' expectations directly.
- **Which risk-free rate?** Long-term Treasury yields have swung widely, from below 1% in 2020 to near 5% in 2023. Whether to use today's yield or a "normal" one in a valuation is debated.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz equity-investing.cost-of-capital` to record how you did and schedule reviews.

1. [recall] What is the CAPM formula for the cost of equity?
   <details><summary>Answer</summary>

   Cost of equity = risk-free rate + beta × equity risk premium.
   </details>

2. [apply] The risk-free rate is 4%, beta is 1.3 and the equity risk premium is 5.5%. What is the cost of equity?
   <details><summary>Answer</summary>

   4% + 1.3 × 5.5% = 4% + 7.15% = 11.15%.
   </details>

3. [apply] A company can borrow at 6% and pays 21% tax. What is its after-tax cost of debt?
   <details><summary>Answer</summary>

   6% × (1 − 0.21) = 4.74%.
   </details>

4. [apply] Equity is worth $800 million and debt $200 million. The cost of equity is 10% and the after-tax cost of debt 5%. What is the WACC?
   <details><summary>Answer</summary>

   0.8 × 10% + 0.2 × 5% = 8% + 1% = 9%.
   </details>

5. [explain] Why are market value weights used instead of book values?
   <details><summary>Answer</summary>

   Investors require a return on what their stake is worth today, not on historical accounting amounts.
   </details>

6. [explain] What did Modigliani and Miller show about debt, and what changes it in practice?
   <details><summary>Answer</summary>

   In a perfect market without taxes, more debt does not change the WACC, because the cost of equity rises to offset cheaper debt. In practice, the tax deduction lowers WACC at first, and distress costs raise it at high debt.
   </details>

7. [apply] A peer has a beta of 1.4 and a debt/equity of 0.6; the tax rate is 25%. What is its unlevered beta?
   <details><summary>Answer</summary>

   1.4 ÷ (1 + 0.75 × 0.6) = 1.4 ÷ 1.45 = 0.97.
   </details>

8. [misconception] "Our company borrowed at 3% in 2021, so our cost of debt is 3%." What is wrong?
   <details><summary>Answer</summary>

   The cost of debt is what the company would pay to borrow now for similar risk and term, not the rate on old debt.
   </details>

---

## Key References

- **CFA Institute (2026a).** *Cost of Capital: Foundational Topics*. CFA Program Level I reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **CFA Institute (2026b).** *Cost of Capital: Advanced Topics*. CFA Program Level II reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **Koller, T., Goedhart, M. and Wessels, D.** *Valuation: Measuring and Managing the Value of Companies*, 7th ed., chapters 15–16. McKinsey & Company, Wiley, 2020.
- **Damodaran, A. (2026).** "Equity Risk Premiums (ERP): Determinants, Estimation and Implications," 2026 edition, and implied ERP data. NYU Stern. https://pages.stern.nyu.edu/~adamodar/
- **Sharpe, W.** "Capital Asset Prices: A Theory of Market Equilibrium under Conditions of Risk." *Journal of Finance* 19(3), 425–442, 1964. https://doi.org/10.1111/j.1540-6261.1964.tb02865.x
- **Modigliani, F. and Miller, M.** "The Cost of Capital, Corporation Finance and the Theory of Investment." *American Economic Review* 48(3), 261–297, 1958.
- **Fama, E. and French, K.** "The Cross-Section of Expected Stock Returns." *Journal of Finance* 47(2), 427–465, 1992. https://doi.org/10.1111/j.1540-6261.1992.tb04398.x
- **Fama, E. and French, K.** "Common Risk Factors in the Returns on Stocks and Bonds." *Journal of Financial Economics* 33(1), 3–56, 1993. https://doi.org/10.1016/0304-405X(93)90023-5
- **Fama, E. and French, K.** "A Five-Factor Asset Pricing Model." *Journal of Financial Economics* 116(1), 1–22, 2015. https://doi.org/10.1016/j.jfineco.2014.10.010
- **Blume, M.** "On the Assessment of Risk." *Journal of Finance* 26(1), 1–10, 1971. https://doi.org/10.1111/j.1540-6261.1971.tb00584.x
- **Graham, J. and Harvey, C.** "The Theory and Practice of Corporate Finance: Evidence from the Field." *Journal of Financial Economics* 60(2–3), 187–243, 2001. https://doi.org/10.1016/S0304-405X(01)00044-7

---

## Glossary

| Term | Definition |
|------|------------|
| **Opportunity cost** | The return given up by not investing elsewhere at the same risk. |
| **Cost of capital** | The return investors require for the risk of a business. |
| **Hurdle rate** | The minimum return a project must be expected to earn to create value. |
| **Cost of equity** | The return shareholders require. |
| **CAPM** | Capital asset pricing model: risk-free rate + beta × equity risk premium. |
| **Risk-free rate** | The return on a default-free government bond. |
| **Beta** | How much a share moves with the market. |
| **Equity risk premium** | The extra return required for holding the stock market over risk-free bonds. |
| **Adjusted beta** | A beta pulled toward 1.0 to reduce estimation error. |
| **Unlevered beta** | The beta of the business with the effect of debt removed. |
| **Implied equity risk premium** | The premium implied by today's share prices and expected cash flows. |
| **Fama-French model** | A model that adds size, value and other factors to the market factor. |
| **Dividend growth model** | Cost of equity = next dividend ÷ price + growth. |
| **Cost of debt** | The rate a company would pay to borrow today. |
| **After-tax cost of debt** | Cost of debt × (1 − tax rate). |
| **WACC** | Weighted average cost of capital: costs of equity and debt weighted by market values. |
| **Market value weights** | Weights based on today's market values of equity and debt. |
| **Capital structure** | The mix of debt and equity a company uses. |
| **Modigliani-Miller** | The result that, in perfect markets, financing does not change firm value. |
| **Financial distress** | The costs and risks of having too much debt. |
| **Project risk** | The risk of a project's own cash flows, which sets its discount rate. |
