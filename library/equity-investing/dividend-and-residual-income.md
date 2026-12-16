---
type: concept-primer
title: Dividend and Residual Income Models
status: stable
node: equity-investing.dividend-and-residual-income
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/dividend-and-residual-income.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Dividend and Residual Income Models

A share gives its owner a claim on what the company pays out, now and forever. The oldest valuation method follows from that: a share is worth the present value of the dividends it will pay. From that idea come the Gordon growth model, which every analyst can do on the back of an envelope, and the justified P/E ratio. A second method, residual income, values a company from its book value and from how much its returns beat its cost of equity. It reaches the same answer when the assumptions match, but it works where dividend models struggle, such as for banks or companies that pay no dividends. This primer explains both models, how growth adds value only when returns beat the cost of capital, and when to use each.

This primer teaches. It is not investment advice. The numbers in the examples are made up for teaching.

Sister primers: [Financial Ratios and Analysis](ratio-analysis.md), [Return, Risk and the Time Value of Money](return-and-risk.md), [Reading Financial Statements](financial-statements.md), [Earnings Quality and Accounting Red Flags](earnings-quality.md)

---

## I. Dividend Discount Models

### Value as the present value of dividends

The **dividend discount model** (DDM), set out by John Burr Williams (1938), says a share's value is the present value of all expected future dividends, discounted at the required return on equity r:

- Value = D₁ ÷ (1 + r) + D₂ ÷ (1 + r)² + D₃ ÷ (1 + r)³ + …

Even an investor who plans to sell in five years is valued the same way, because the sale price itself depends on the dividends the next owner expects. The required return usually comes from the CAPM or a build-up method (see Cost of Capital on this shelf).

### The Gordon growth model

If dividends grow at a constant rate g forever, and g is below r, the sum simplifies to the **Gordon growth model** (Gordon 1959):

- Value = D₁ ÷ (r − g), where D₁ = D₀ × (1 + g) is next year's dividend.

Worked example: a utility just paid a dividend of $2.00. Dividends are expected to grow 4% a year, and the required return is 9%. D₁ = $2.08, so value = 2.08 ÷ (0.09 − 0.04) = $41.60.

The model can also be turned around. If the stock trades at $40, the **implied required return** is D₁ ÷ P + g = 2.08 ÷ 40 + 4% = 9.2%: the dividend yield plus growth.

The model is very sensitive to the gap between r and g. The chart shows the value of the example share, in dollars, as the growth rate rises from 2% to 7% with r fixed at 9%. A change of one point in g moves the value by 20% or more, and as g nears r the value shoots up.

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
  title "Gordon value as growth rises (r = 9%)"
  x-axis "Growth rate (%)" ["2", "3", "4", "5", "6", "7"]
  y-axis "Value ($)" 0 --> 110
  line [29.14, 34.33, 41.60, 52.50, 70.67, 107.00]
```

The Gordon model suits mature companies with steady dividends. Long-run g should not exceed the long-run growth of the economy, because no company can outgrow the economy forever.

### Multistage models

Most companies do not grow at one steady rate. A **multistage dividend discount model** forecasts dividends year by year through a high-growth period, then uses a **terminal value**, usually a Gordon value, for everything after.

```mermaid
flowchart TD
  A["Forecast dividends in the high-growth stage: D1, D2, D3"] --> B["At the end of the stage, find the terminal value: D4 ÷ (r − g stable)"]
  B --> C["Discount each dividend and the terminal value to today"]
  C --> D["Add them up: value today"]
```

Worked example: the same company's dividends grow 10% a year for three years, then 4% forever, with r = 9%.

1. Dividends: D₁ = $2.20, D₂ = $2.42, D₃ = $2.662.
2. D₄ = 2.662 × 1.04 = $2.768, so the terminal value at year 3 = 2.768 ÷ 0.05 = $55.37.
3. Value = 2.20 ÷ 1.09 + 2.42 ÷ 1.09² + (2.662 + 55.37) ÷ 1.09³ = $48.87.

Three years of faster growth add about $7 to the value. As in a DCF, the terminal value is most of the total, so its assumptions deserve the most care.

---

## II. Growth and Value

### Where growth comes from, and when it adds value

A company can grow its dividends from earnings it keeps and reinvests. The **retention ratio** b is the share of earnings kept (1 minus the payout ratio). The **sustainable growth rate** is the growth a company can fund without new shares or a change in leverage:

- g = b × ROE.

Growth adds value only if the money reinvested earns more than investors require. Value can be split into the value of current earnings, if all were paid out with no growth, and the **present value of growth opportunities** (PVGO):

- Value = E₁ ÷ r + PVGO.

Worked example: the company earns a 12% return on equity and keeps one third of its earnings, so g = 1/3 × 12% = 4%, which matches the example above. With D₁ = $2.08, next year's earnings are E₁ = $3.12. Value without growth = 3.12 ÷ 0.09 = $34.67, so PVGO = 41.60 − 34.67 = $6.93. Growth adds value because ROE (12%) is above r (9%).

If ROE were only 6%, keeping earnings would earn less than shareholders could get elsewhere, and growth would destroy value: PVGO would be negative, and the company should pay out more.

### The justified P/E

Dividing the Gordon model by next year's earnings gives the **justified P/E**: the P/E a stock deserves given its fundamentals.

- Justified forward P/E = payout ratio ÷ (r − g).

In the example: (2/3) ÷ (0.09 − 0.04) = 13.3, and 13.3 × $3.12 = $41.60. A stock trading well above its justified P/E either has better prospects than assumed, or is expensive. The formula also shows what drives P/E: a higher payout, lower required return or higher growth each raise it.

---

## III. Residual Income

### Valuing from book value

**Residual income** is the profit left after charging for the cost of the equity capital used:

- Residual income in year t = earnings in year t − r × book value at the start of year t.

A company that earns exactly its cost of equity has zero residual income. The residual income model, developed in modern form by Ohlson (1995), says:

- Value = current book value + present value of all future residual income.

The model relies on the **clean surplus relation**: book value at the end of a year equals book value at the start plus earnings minus dividends. When that holds, the residual income model gives the same value as the dividend discount model.

Worked example: the same company has book value of $26 a share. ROE is 12% and r is 9%, so residual income next year is (0.12 − 0.09) × 26 = $0.78. Book value grows at 4% because one third of earnings is kept, so residual income also grows at 4%. Its present value is 0.78 ÷ (0.09 − 0.04) = $15.60. Value = $26 + $15.60 = $41.60, the same as the Gordon model.

With constant ROE and growth, this gives the **justified P/B**:

- Justified P/B = 1 + (ROE − r) ÷ (r − g) = 1 + 0.03 ÷ 0.05 = 1.6, and 1.6 × $26 = $41.60.

| | Dividend discount model | Residual income model |
|---|---|---|
| Starts from | Future dividends | Current book value |
| Value mostly from | Distant dividends and terminal value | Book value already on the balance sheet |
| Works when | Dividends are stable and tied to profit | No dividends, negative free cash flow, or banks and insurers |
| Main weakness | Dividend policy may not reflect value | Depends on accounting quality and clean surplus |
| Key ratio | Justified P/E | Justified P/B |

### Fading residual income

Competition usually drives returns toward the cost of capital over time: high returns attract rivals. Rather than assume residual income lasts forever, analysts often apply a **persistence factor** ω between 0 and 1, so residual income shrinks each year after the forecast period. A value near 1 suits a company with a strong, lasting advantage; a value near 0 suits one in a competitive industry.

**Economic value added** (EVA), a trademarked version popularized by the consulting firm Stern Stewart, applies the same idea to the whole company: net operating profit after tax minus a charge for all capital at the weighted average cost of capital. Many companies use it to set managers' pay.

---

## IV. Choosing a Model

### Which model fits which company

**Model selection** depends on the company and on which inputs can be forecast best:

- Dividend models fit companies with a long record of dividends tied to earnings, such as utilities, consumer staples and many banks, and minority investors who receive only dividends.
- Residual income fits companies that pay no dividends, have negative free cash flow for years, or hold mostly financial assets measured near market value, such as banks and insurers. Because most value comes from book value, it depends less on a distant terminal value.
- Free cash flow models (see Discounted Cash Flow Valuation on this shelf) fit companies whose dividends do not reflect their capacity to pay, and buyers who would control the company.

Professionals often use two models and investigate any large difference: it usually points to an inconsistent assumption, such as growth that does not match ROE and retention.

---

## V. How We Know

- The models are present value mathematics: given the same forecasts and the clean surplus relation, the dividend, free cash flow and residual income models give the same value.
- Studies comparing models, such as Francis, Olsson and Oswald (2000), found that residual income values explained stock prices better than dividend or free cash flow values built from the same analyst forecasts, mainly because less of the value depends on terminal values.
- Implied required returns from these models are used by researchers and practitioners to estimate the market's equity risk premium.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Companies that pay no dividends are worth nothing under a DDM." | Value comes from dividends expected in the future, even far in the future; residual income is easier for such firms. |
| "More growth always means more value." | Growth adds value only when ROE exceeds the required return. |
| "The Gordon model works for any growth rate." | It needs g below r, and long-run g should not exceed economic growth. |
| "Residual income is just accounting profit." | It subtracts a charge for the cost of equity on book value. |
| "A high P/E means a stock is overvalued." | It may be justified by high payout, growth or a low required return. |
| "Different models should give different values." | With consistent assumptions they give the same value. |

---

## VII. Open Questions

- **Buybacks versus dividends.** Many US companies now return more cash through buybacks than dividends, which makes dividend-only models harder to apply. How best to include buybacks is debated.
- **Intangible assets.** When much of a company's value is in assets that accounting expenses, such as research and brands, book value is understated and residual income must carry more of the value.
- **How long excess returns last.** Persistence factors are hard to estimate, and some large technology firms have sustained high returns longer than models predicted.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz equity-investing.dividend-and-residual-income` to record how you did and schedule reviews.

1. [apply] D₀ = $1.50, g = 5%, r = 10%. What is the Gordon value?
   <details><summary>Answer</summary>

   D₁ = $1.575, so value = 1.575 ÷ 0.05 = $31.50.
   </details>

2. [apply] A stock trades at $50, D₁ is $1.50 and expected growth is 6%. What is the implied required return?
   <details><summary>Answer</summary>

   1.50 ÷ 50 + 6% = 3% + 6% = 9%.
   </details>

3. [explain] Why is the Gordon model so sensitive to its inputs?
   <details><summary>Answer</summary>

   Value depends on the gap r − g in the denominator. When the gap is small, a small change in either one changes value by a large percentage.
   </details>

4. [apply] ROE is 15% and the payout ratio is 40%. What is the sustainable growth rate?
   <details><summary>Answer</summary>

   Retention 60% × 15% = 9%.
   </details>

5. [explain] When does growth destroy value?
   <details><summary>Answer</summary>

   When reinvested earnings earn a return on equity below the required return, so PVGO is negative.
   </details>

6. [apply] Payout is 50%, r = 8% and g = 3%. What is the justified forward P/E?
   <details><summary>Answer</summary>

   0.50 ÷ 0.05 = 10.
   </details>

7. [apply] Book value is $40 a share, ROE is 10%, r = 8% and g = 4%. What is the justified P/B and the value?
   <details><summary>Answer</summary>

   P/B = 1 + (0.10 − 0.08) ÷ (0.08 − 0.04) = 1.5, so value = 1.5 × $40 = $60.
   </details>

8. [misconception] "This bank's ROE is 8% and its cost of equity is 10%, but it grows fast, so it should trade above book value." What is wrong?
   <details><summary>Answer</summary>

   With ROE below the cost of equity, residual income is negative, and faster growth makes value worse. The justified P/B is below 1.
   </details>

---

## Key References

- **Williams, J. B.** *The Theory of Investment Value*. Harvard University Press, 1938.
- **Gordon, M.** "Dividends, Earnings, and Stock Prices." *Review of Economics and Statistics* 41(2), 99–105, 1959. https://doi.org/10.2307/1927792
- **Ohlson, J.** "Earnings, Book Values, and Dividends in Equity Valuation." *Contemporary Accounting Research* 11(2), 661–687, 1995. https://doi.org/10.1111/j.1911-3846.1995.tb00461.x
- **Francis, J., Olsson, P. and Oswald, D.** "Comparing the Accuracy and Explainability of Dividend, Free Cash Flow, and Abnormal Earnings Equity Value Estimates." *Journal of Accounting Research* 38(1), 45–70, 2000. https://doi.org/10.2307/2672922
- **CFA Institute (2026).** *Discounted Dividend Valuation* and *Residual Income Valuation*. CFA Program Level II readings, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings

---

## Glossary

| Term | Definition |
|------|------------|
| **Dividend discount model** | Value as the present value of expected dividends. |
| **Gordon growth model** | Value = next dividend ÷ (required return − growth). |
| **Implied required return** | The return that makes the model value equal the price: D₁ ÷ P + g. |
| **Multistage dividend discount model** | A DDM with a high-growth period and then stable growth. |
| **Terminal value** | The value at the end of a forecast period of all later cash flows. |
| **Retention ratio** | The share of earnings kept: 1 minus the payout ratio. |
| **Sustainable growth rate** | Retention ratio × ROE. |
| **Present value of growth opportunities** | Value beyond what current earnings would be worth with no growth. |
| **Justified P/E** | Payout ratio ÷ (required return − growth). |
| **Residual income** | Earnings minus the cost of equity times starting book value. |
| **Clean surplus relation** | Ending book value = starting book value + earnings − dividends. |
| **Justified P/B** | 1 + (ROE − required return) ÷ (required return − growth). |
| **Persistence factor** | How much of residual income carries into the next year as competition erodes it. |
| **Economic value added** | Operating profit after tax minus a charge for all capital. |
| **Model selection** | Choosing a valuation model that fits the company and the data. |
