---
type: concept-primer
title: Discounted Cash Flow Valuation
status: stable
node: equity-investing.discounted-cash-flow
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/discounted-cash-flow.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Discounted Cash Flow Valuation

A company is worth the cash it will produce for its investors over its whole life, valued in today's money. A discounted cash flow (DCF) model puts that idea into numbers: forecast the cash, discount it at the cost of capital, and add it up. It is the most complete valuation method, because it makes every assumption visible: growth, margins, investment and risk. It is also easy to abuse, because small changes in those assumptions move the answer a great deal. This primer explains free cash flow, how to build a forecast, how to estimate terminal value, how to get from enterprise value to a value per share, and how to test the result.

This primer teaches. It is not investment advice. It values Harbor Coffee Co., the invented company from [Reading Financial Statements](financial-statements.md). The result is a teaching example, not a view on any real share.

Sister primers: [Cost of Capital](cost-of-capital.md), [Financial Ratios and Analysis](ratio-analysis.md), [Return, Risk and the Time Value of Money](return-and-risk.md), [Business and Industry Analysis](business-and-industry-analysis.md), [Valuation with Multiples](multiples-valuation.md)

---

## I. The Idea

### Value is the present value of future cash

In 1938, John Burr Williams wrote that a share is worth the present value of all the cash it will ever pay its owners (Williams 1938). A **discounted cash flow** valuation applies this: the **intrinsic value** of a business is the sum of its future cash flows, each discounted back to today at a rate that reflects their risk (CFA Institute 2026).

```mermaid
flowchart TD
  A["Study the business and its past results"] --> B["Forecast free cash flow for 5 to 10 years"]
  B --> C["Estimate a terminal value for the years after"]
  C --> D["Discount all cash flows at the WACC"]
  D --> E["Enterprise value"]
  E --> F["Subtract net debt and other claims: equity value"]
  F --> G["Divide by diluted shares: value per share"]
  G --> H["Test: sensitivity, scenarios, reverse DCF"]
```

Intrinsic value is an estimate, not a fact. The DCF's strength is that it forces the analyst to write down what must be true for a value to hold, so those beliefs can be checked and argued about.

---

## II. Free Cash Flow

### Free cash flow to the firm

Profits are not cash. A company must spend on equipment and on working capital to grow. **Free cash flow to the firm** (FCFF) is the cash left over for all investors, lenders and shareholders, after the business has paid its costs, its taxes and its investment needs (Koller et al. 2020):

> FCFF = EBIT × (1 − tax rate) + depreciation − capital expenditure − increase in working capital

- **Capital expenditure** (capex) is spending on long-lived assets, such as equipment and buildings.
- **Working capital** here is operating working capital: receivables plus inventory minus payables. When it grows, cash is tied up.

**Worked example.** Harbor's figures last year, in thousands of dollars: EBIT 200, tax rate 25%, depreciation 50, capex 80. Receivables rose by 20 and inventory by 10, and payables rose by 15, so working capital rose by 15.

> FCFF = 200 × 0.75 + 50 − 80 − 15 = 150 + 50 − 80 − 15 = 105

As a check: cash from operations was 170. Add back after-tax interest (20 × 0.75 = 15), because FCFF is before paying lenders, and subtract capex: 170 + 15 − 80 = 105.

### Free cash flow to equity

**Free cash flow to equity** (FCFE) is what is left for shareholders after lenders are paid:

> FCFE = FCFF − interest × (1 − tax rate) + net borrowing

Harbor repaid 50 of debt, so FCFE = 105 − 15 − 50 = 40. It paid 35 in dividends. FCFF is discounted at the WACC to value the whole firm. FCFE is discounted at the cost of equity to value the shares directly. Done consistently, both give the same answer; most professionals use FCFF, because it is not affected by changes in debt.

---

## III. The Forecast

### Building the explicit forecast

The **explicit forecast period** is usually 5 to 10 years, long enough for the company to reach a steady state. Each year's free cash flow is built from drivers (CFA Institute 2026; Koller et al. 2020):

1. Revenue: from volume and price drivers (see the Business and Industry Analysis primer).
2. Operating margin: from cost structure and competitive position.
3. Tax rate.
4. Reinvestment: capex and working capital needed to support the growth.

**Worked example.** The analyst expects Harbor's free cash flow to grow 8% next year, slowing by one point a year to 4% in year 5, as the business matures. The WACC is 9.2% (from the Cost of Capital primer).

| Year | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Growth | 8% | 7% | 6% | 5% | 4% |
| FCFF | 113.4 | 121.3 | 128.6 | 135.0 | 140.5 |
| Discount factor at 9.2% | 0.916 | 0.839 | 0.768 | 0.703 | 0.644 |
| Present value | 103.8 | 101.8 | 98.8 | 95.0 | 90.5 |

The present value of the five years is 489.9. A real model forecasts revenue, margins and reinvestment line by line; this example grows free cash flow directly to keep the arithmetic clear.

### Growth needs reinvestment

A forecast must be consistent. A company cannot grow without investing, and how much it must invest depends on its return on new capital (Koller et al. 2020):

> growth = **reinvestment rate** × return on new invested capital

The reinvestment rate is the share of after-tax operating profit put back into the business. If Harbor earns 20% on new capital and wants to grow 6% a year, it must reinvest 6 ÷ 20 = 30% of its profit. A model that shows fast growth with almost no reinvestment is assuming an impossibly high return on new capital.

---

## IV. Terminal Value

### Valuing the years after the forecast

A business can last for decades, but no one can forecast each year. The **terminal value** captures the value of all cash flows after the explicit period. The usual method is the Gordon growth formula, which assumes cash flows grow at a constant **perpetual growth rate** g for ever:

> terminal value at year n = FCFF in year n+1 ÷ (WACC − g)

The perpetual growth rate must be modest. No company can grow faster than the whole economy for ever, so g is usually set at or below expected long-term inflation plus real growth: in the US, often 2–3% in nominal terms.

**Worked example.** Harbor's year 5 FCFF is 140.5. With g = 2.5%:

1. Year 6 FCFF = 140.5 × 1.025 = 144.0.
2. Terminal value at year 5 = 144.0 ÷ (0.092 − 0.025) = 2,148.7.
3. Present value = 2,148.7 × 0.644 = 1,383.8.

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
  title "Harbor: present value by source ($000)"
  x-axis ["Y1", "Y2", "Y3", "Y4", "Y5", "Terminal"]
  y-axis "Present value" 0 --> 1500
  bar [103.8, 101.8, 98.8, 95.0, 90.5, 1383.8]
```

The terminal value is 74% of Harbor's total value. This is normal: in most DCFs, half or more of the value comes from beyond the forecast. It is why the long-run assumptions deserve the most care.

The other method is an **exit multiple**: terminal value = a multiple, such as enterprise value to EBITDA, times the final year's figure. It is quick and ties the value to the market, but it brings in today's market pricing, which the DCF was meant to test. Many analysts calculate both and check that they roughly agree.

---

## V. From Enterprise Value to Share Price

### The equity bridge

Discounting FCFF at the WACC gives the **enterprise value**: the value of the operating business to all investors. To get to the shares (CFA Institute 2026):

> equity value = enterprise value − net debt − other claims + non-operating assets

- **Net debt** is debt minus cash.
- Other claims include preferred shares, minority interests, pension deficits and leases if not already counted.
- Non-operating assets include investments not used in the business.

Then divide by **diluted shares**: the shares outstanding plus those that options, warrants and convertible bonds could create.

**Worked example.**

1. Enterprise value = 489.9 + 1,383.8 = 1,873.6 (thousand).
2. Net debt = debt 250 − cash 105 = 145.
3. **Equity value** = 1,873.6 − 145 = 1,728.6.
4. Value per share = $1,728,600 ÷ 100,000 shares = $17.29.

Harbor trades at $20. On these assumptions, the shares look about 14% overvalued. But before calling the shares expensive, an analyst must test the assumptions.

---

## VI. Testing the Result

### Sensitivity and scenarios

A DCF gives one number, but the inputs are uncertain. **Sensitivity analysis** shows how the value changes when one or two inputs change. Harbor's value per share:

| WACC ↓ / perpetual growth → | 2.0% | 2.5% | 3.0% |
|---|---|---|---|
| 8.2% | $19.16 | $20.61 | $22.34 |
| 9.2% | $16.26 | $17.29 | $18.47 |
| 10.2% | $14.07 | $14.82 | $15.68 |

One point on the WACC moves the value by about 14–19%. Half a point on perpetual growth moves it by about 6–7%. The analyst's "overvalued" view holds across most of the table, but not if the WACC is at the low end.

**Scenario analysis** changes several inputs together to tell a consistent story: a bull case (new cafés succeed, margins hold), a base case and a bear case (a large chain opens nearby, margins fall). Each scenario gets a value, and sometimes a probability. The Building an Investment Thesis primer uses scenarios to set a target price.

### Reverse DCF

A **reverse DCF** turns the question around: what must be true for today's price to be right? Keeping the five-year forecast and the 9.2% WACC, Harbor's $20 price requires a perpetual growth rate of about 3.5%. The analyst can then ask whether a café chain can grow at 3.5% a year for ever, or whether the market is instead expecting faster growth in the next five years. A reverse DCF starts from what the market believes, so it is a good way to find where the analyst's view differs.

### Common errors

Many DCF models fail in the same ways (Damodaran 2012; Koller et al. 2020):

- The **hockey stick**: a few flat years, then sharp growth "next year", every year.
- Growth without reinvestment, implying impossible returns on capital.
- A perpetual growth rate above the economy's long-run growth, or close to the WACC, which makes the terminal value explode.
- Mixing nominal cash flows with a real discount rate, or the other way round.
- Counting the same thing twice, such as cash in both the cash flows and the equity bridge.
- Precision without accuracy: a value shown to the cent from inputs that are guesses.

---

## VII. How We Know

- The DCF follows directly from the time value of money: if investors require a given return, a stream of cash is worth its present value at that return. This is accepted across finance.
- What is not known are the inputs. Studies of analyst forecasts find that long-term growth forecasts are on average too high (Chan, Karceski and Lakonishok 2003), so DCF values built on them tend to be too high.
- Market prices can be compared with DCF values, but prices can be wrong and so can models. A DCF that differs from the price is a question to investigate, not proof of a mispricing.

---

## VIII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A DCF gives the true value." | It gives the value that follows from the assumptions. Change the assumptions and the value changes. |
| "Most of the value is in the forecast years." | Often half or more of the value is in the terminal value. |
| "Higher growth always means higher value." | Only if the return on new investment is above the cost of capital. Growth needs reinvestment. |
| "Profit is the cash flow to discount." | Discount free cash flow, after capital spending and working capital. |
| "A precise number means a reliable number." | Show ranges and scenarios. A value to the cent hides how uncertain it is. |
| "If my DCF says $17 and the price is $20, the market is wrong." | Maybe. First ask what the price implies with a reverse DCF, and why the market might believe it. |

---

## IX. Open Questions

- **Valuing young companies.** Firms with losses today and uncertain futures, such as new technology companies, are hard to value with a DCF. Scenario-weighted DCFs and real options are used, with mixed results.
- **Intangible investment.** Research, software and brand spending are expensed, not capitalized, which distorts free cash flow and ROIC for many modern firms. How best to adjust is debated.
- **Long-run growth.** What perpetual growth rate fits an economy whose long-run growth and inflation are uncertain is a matter of judgment.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz equity-investing.discounted-cash-flow` to record how you did and schedule reviews.

1. [recall] What is the formula for free cash flow to the firm?
   <details><summary>Answer</summary>

   EBIT × (1 − tax rate) + depreciation − capital expenditure − increase in working capital.
   </details>

2. [apply] EBIT is 400, the tax rate 25%, depreciation 60, capex 100, and working capital rises by 20. What is FCFF?
   <details><summary>Answer</summary>

   400 × 0.75 + 60 − 100 − 20 = 300 + 60 − 100 − 20 = 240.
   </details>

3. [apply] Next year's FCFF after the forecast is 150, the WACC is 9% and g is 3%. What is the terminal value?
   <details><summary>Answer</summary>

   150 ÷ (0.09 − 0.03) = 2,500.
   </details>

4. [explain] Why must the perpetual growth rate be modest?
   <details><summary>Answer</summary>

   No company can grow faster than the whole economy for ever, and a g close to the WACC makes the terminal value explode.
   </details>

5. [apply] Enterprise value is 5,000, debt 1,200, cash 200, and there are 100 diluted shares. What is value per share?
   <details><summary>Answer</summary>

   Equity = 5,000 − (1,200 − 200) = 4,000. Per share = 40.
   </details>

6. [apply] A company earns 15% on new capital and plans to grow 6% a year. What share of its after-tax operating profit must it reinvest?
   <details><summary>Answer</summary>

   6 ÷ 15 = 40%.
   </details>

7. [explain] What does a reverse DCF tell an analyst?
   <details><summary>Answer</summary>

   What assumptions, such as growth, today's price implies, so the analyst can judge whether they are realistic and where their own view differs.
   </details>

8. [misconception] "My model gives $17.29, so the share is worth exactly $17.29." What is wrong?
   <details><summary>Answer</summary>

   The value depends on uncertain inputs. A one-point change in WACC moves it about 14–19%. Show a range and scenarios.
   </details>

---

## Key References

- **CFA Institute (2026).** *Free Cash Flow Valuation*. CFA Program Level II reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **Koller, T., Goedhart, M. and Wessels, D.** *Valuation: Measuring and Managing the Value of Companies*, 7th ed. McKinsey & Company, Wiley, 2020.
- **Damodaran, A.** *Investment Valuation: Tools and Techniques for Determining the Value of Any Asset*, 3rd ed. Wiley, 2012.
- **Williams, J. B.** *The Theory of Investment Value*. Harvard University Press, 1938.
- **Chan, L., Karceski, J. and Lakonishok, J.** "The Level and Persistence of Growth Rates." *Journal of Finance* 58(2), 643–684, 2003. https://doi.org/10.1111/1540-6261.00540
- **Gordon, M.** "Dividends, Earnings, and Stock Prices." *Review of Economics and Statistics* 41(2), 99–105, 1959. https://doi.org/10.2307/1927792

---

## Glossary

| Term | Definition |
|------|------------|
| **Discounted cash flow** | Valuing an asset as the present value of its future cash flows. |
| **Intrinsic value** | The value an analyst estimates from the cash an asset will produce. |
| **Free cash flow to the firm** | Cash left for all investors after taxes and investment needs. |
| **Capital expenditure** | Spending on long-lived assets such as equipment and buildings. |
| **Working capital** | Receivables plus inventory minus payables. |
| **Free cash flow to equity** | Cash left for shareholders after lenders are paid. |
| **Explicit forecast period** | The years forecast one by one, usually 5 to 10. |
| **Reinvestment rate** | The share of after-tax operating profit put back into the business. |
| **Terminal value** | The value of all cash flows after the explicit forecast. |
| **Perpetual growth rate** | The constant growth rate assumed after the forecast. |
| **Exit multiple** | A terminal value set as a multiple of the final year's figure. |
| **Enterprise value** | The value of the operating business to all investors. |
| **Net debt** | Debt minus cash. |
| **Equity value** | Enterprise value minus net debt and other claims. |
| **Diluted shares** | Shares outstanding plus those that options and convertibles could create. |
| **Sensitivity analysis** | Showing how value changes when one or two inputs change. |
| **Scenario analysis** | Valuing consistent sets of assumptions, such as bull, base and bear cases. |
| **Reverse DCF** | Working out what assumptions today's price implies. |
| **Hockey stick** | A forecast with flat years followed by sharp, always-delayed growth. |
