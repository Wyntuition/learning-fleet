---
type: concept-primer
title: Valuation with Multiples
status: stable
node: equity-investing.multiples-valuation
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/multiples-valuation.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Valuation with Multiples

"It trades at 15 times earnings" is the most common sentence in equity research. A multiple compares a company's price with a measure of what it earns or owns, so it can be compared quickly with its peers and its own past. Multiples are fast, easy to explain and tied to the market, which is why almost every analyst uses them alongside a discounted cash flow. They are also easy to misuse. This primer explains the main price and enterprise value multiples, how to value a company against its peers, what drives a "fair" multiple, and when multiples mislead.

This primer teaches. It is not investment advice. It continues the Harbor Coffee Co. example from [Reading Financial Statements](financial-statements.md) and [Discounted Cash Flow Valuation](discounted-cash-flow.md). The peer figures are made up.

Sister primers: [Financial Ratios and Analysis](ratio-analysis.md), [Discounted Cash Flow Valuation](discounted-cash-flow.md), [Reading Financial Statements](financial-statements.md)

---

## I. What Multiples Are

### Valuing by comparison

A **multiple** is a price, or an enterprise value, divided by a measure of the business, such as earnings, cash flow, book value or sales. **Relative valuation** values a company by comparing its multiples with those of **comparables**: similar companies, or the same company in the past (CFA Institute 2026).

The idea is the law of one price: similar assets should sell at similar prices. If similar coffee chains trade at 18 times earnings and Harbor trades at 15, either Harbor is cheap or something about it is worse.

Multiples are different from a DCF in one important way. A DCF asks what a business is worth on its own cash flows. A multiple asks what it is worth compared with what the market pays for similar businesses. If the whole sector is overpriced, a multiple will say the company is fairly priced too.

---

## II. Price Multiples

### Price-to-earnings

The **P/E ratio** is the share price divided by earnings per share. It tells you how many dollars investors pay for one dollar of a year's earnings (CFA Institute 2026).

- The **trailing P/E** uses the last 12 months' earnings, which are known.
- The **forward P/E** uses forecast earnings for the next 12 months, which matter more for value but may be wrong.

**Worked example.** Harbor's share price is $20 and its EPS last year was $1.35.

1. Trailing P/E = $20 ÷ $1.35 = 14.8.
2. If earnings grow 8% next year, forward EPS = $1.35 × 1.08 = $1.46. Forward P/E = $20 ÷ $1.46 = 13.7.

High-growth companies usually have higher P/Es, because investors pay today for earnings that will be larger later. The **PEG ratio** divides the P/E by the expected growth rate in percent: Harbor's 14.8 ÷ 8 = 1.85. A PEG near 1 is often called reasonable, but the rule is rough: it ignores risk and how long growth lasts.

### Other price multiples

| Multiple | Formula | Best for | Harbor |
|---|---|---|---|
| **Price-to-book** (P/B) | Price ÷ book value per share | Banks, insurers, asset-heavy firms | $20 ÷ $4.70 = 4.3 |
| **Price-to-sales** (P/S) | Price ÷ sales per share | Firms with no or unstable profits | $20 ÷ $10.00 = 2.0 |
| Price-to-cash flow | Price ÷ operating cash flow per share | Firms where accruals distort earnings | $20 ÷ $1.70 = 11.8 |
| **Dividend yield** | Dividend per share ÷ price | Steady dividend payers | $0.35 ÷ $20 = 1.75% |

Price-to-book works well for banks, whose assets are mostly financial and carried near market value. It works poorly for companies whose main assets, such as brands and software, are not on the balance sheet. Harbor's P/B of 4.3 reflects its high return on equity, not hidden assets. Price-to-sales is useful for young companies without profits, but sales are not profits: a company with thin margins deserves a much lower P/S.

---

## III. Enterprise Value Multiples

### EV/EBITDA

Price multiples are affected by how much debt a company has. **Enterprise value** multiples avoid this by valuing the whole business, debt and equity together (Koller et al. 2020):

> enterprise value = market value of equity + debt − cash (+ preferred shares and minority interests)

The most used is **EV/EBITDA**. **EBITDA** is earnings before interest, taxes, depreciation and amortization: a rough measure of operating cash before investment. EV/EBIT is similar but deducts depreciation, which suits comparing firms with different capital needs.

**Worked example.** Harbor's equity is worth $2,000,000 (100,000 shares × $20). Debt is $250,000 and cash $105,000.

1. EV = 2,000 + 250 − 105 = $2,145 thousand.
2. EBITDA = EBIT 200 + depreciation 50 = $250 thousand.
3. EV/EBITDA = 2,145 ÷ 250 = 8.6.

The numerator and denominator must match. EV belongs to all investors, so it goes with a measure before interest, such as EBITDA, EBIT or sales. Price belongs to shareholders, so it goes with a measure after interest, such as EPS. Mixing them, such as EV ÷ net income, gives a meaningless number.

---

## IV. The Method

### Valuing against peers

Professionals follow these steps (CFA Institute 2026; Koller et al. 2020):

```mermaid
flowchart TD
  A["Choose true peers: same industry, similar growth, risk and margins"] --> B["Collect their multiples on the same basis (forward, same year end)"]
  B --> C["Take the median, not the mean, to limit outliers"]
  C --> D["Adjust for differences in growth, risk and returns"]
  D --> E["Apply the multiple to the company's own figure"]
  E --> F["Turn EV into equity value per share if needed"]
  F --> G["Cross-check with other multiples and a DCF"]
```

**Worked example.** Three listed coffee chains, chosen as Harbor's **peer group**:

| Peer | P/E | EV/EBITDA |
|---|---|---|
| A | 16 | 9 |
| B | 18 | 10 |
| C | 20 | 11 |
| **Median** | 18 | 10 |

The **median** is used rather than the mean, because one unusual peer can pull a mean far off.

1. P/E method: 18 × Harbor's EPS $1.35 = $24.30 per share.
2. EV/EBITDA method: 10 × EBITDA $250 thousand = EV $2,500 thousand. Less net debt $145 thousand = equity $2,355 thousand, or $23.55 per share.

Both say Harbor looks cheap against its peers, at $20. The DCF said $17.29. The analyst must now explain the gap: are the peers bigger, faster-growing or less risky? Is the whole sector expensive? Or are the DCF's assumptions too cautious? Reconciling methods is where the real analysis happens.

---

## V. What Drives a Multiple

### The justified P/E

A multiple is not arbitrary. It follows from the same things that drive a DCF: growth, risk and returns on capital. Using the constant-growth dividend discount model, a **justified P/E** is (CFA Institute 2026):

> justified forward P/E = payout ratio ÷ (required return − growth)

**Worked example.** A company pays out 50% of its earnings, its required return is 9%, and it is expected to grow 4% a year for ever. Justified forward P/E = 0.50 ÷ (0.09 − 0.04) = 10.

This shows what should raise or lower a multiple:

- Higher growth raises it, but only if the growth earns more than the cost of capital.
- A higher required return (more risk, or higher interest rates) lowers it.
- Higher returns on capital allow a higher payout for the same growth, which raises it.

So when a company trades at a higher multiple than its peers, an analyst asks which of these explains the difference. If none does, the company may be overpriced.

---

## VI. When Multiples Mislead

### Common pitfalls

Multiples are easy to compute and easy to get wrong (Damodaran 2012; Koller et al. 2020):

- Peers that are not comparable: same industry label, but different growth, risk, margins or business mix.
- One-off items: earnings that include a large gain or a write-down give a misleading P/E. Use normalized earnings.
- Cyclical earnings: at the top of a cycle, earnings are high and the P/E looks low, just when the shares are most at risk; at the bottom, the reverse. For the whole market, Robert Shiller's **cyclically adjusted P/E** (CAPE) divides price by the average of ten years of inflation-adjusted earnings to smooth the cycle (Campbell and Shiller 1998).
- Accounting differences: different depreciation, lease or revenue rules, or US GAAP against IFRS, make the same multiple mean different things.
- Negative earnings: a P/E for a loss-making firm has no meaning.
- Market-wide mispricing: if the whole sector is overpriced, "cheap versus peers" may still be expensive. In 1999–2000, many internet companies looked reasonable against each other.

---

## VII. How We Know

- Multiples are arithmetic from prices and reported figures, so they are easy to check. The judgment is in choosing peers and adjusting.
- Studies of valuation accuracy find that forward earnings multiples, using industry peers, value companies more accurately than multiples of book value, sales or cash flow (Liu, Nissim and Thomas 2002).
- Long histories of market multiples, such as Shiller's data back to 1871, show that the US market's P/E has varied widely around a long-run average in the mid-teens, and that high starting CAPEs have been followed, on average, by lower 10-year returns. The link is loose over shorter periods.

---

## VIII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A low P/E means a cheap share." | It may mean low growth, high risk, or earnings about to fall. |
| "Multiples avoid the assumptions of a DCF." | They hide them. A multiple implies views on growth, risk and returns. |
| "EV/EBITDA is cash flow." | EBITDA ignores capital spending, working capital and taxes. |
| "Average the peers' multiples." | Use the median and true peers; one outlier can distort a mean. |
| "Cheap versus peers means undervalued." | The whole peer group may be overpriced. |
| "Any multiple will do." | Match numerator and denominator: EV with pre-interest measures, price with per-share earnings. |

---

## IX. Open Questions

- **Multiples for intangible-heavy firms.** When research and marketing are expensed, earnings and book value understate what software and brand companies invest, distorting P/E and P/B. Whether to adjust, and how, is debated.
- **Does CAPE still work?** Changes in accounting, buybacks and the mix of companies may have raised the "normal" CAPE. Whether high readings still signal low future returns is argued.
- **Sector multiples and interest rates.** How much multiples should change when interest rates move, especially for long-duration growth shares, is a live question after the swings of 2020–2023.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz equity-investing.multiples-valuation` to record how you did and schedule reviews.

1. [apply] A share trades at $45 with trailing EPS of $3.00 and forecast EPS of $3.60. What are its trailing and forward P/Es?
   <details><summary>Answer</summary>

   Trailing 15.0; forward 12.5.
   </details>

2. [apply] A company's equity is worth $900 million, debt $300 million and cash $100 million. EBITDA is $110 million. What is its EV/EBITDA?
   <details><summary>Answer</summary>

   EV = 900 + 300 − 100 = $1,100 million. EV/EBITDA = 10.
   </details>

3. [explain] Why must EV be matched with EBITDA or EBIT, not net income?
   <details><summary>Answer</summary>

   EV belongs to all investors, so the measure must be before interest. Net income is after interest and belongs only to shareholders.
   </details>

4. [apply] Peers' median P/E is 16 and the company's EPS is $2.50. What value per share does this imply?
   <details><summary>Answer</summary>

   16 × $2.50 = $40.
   </details>

5. [apply] Payout ratio 40%, required return 10%, growth 5%. What is the justified forward P/E?
   <details><summary>Answer</summary>

   0.40 ÷ (0.10 − 0.05) = 8.
   </details>

6. [explain] Why can a cyclical company look cheapest just when it is riskiest?
   <details><summary>Answer</summary>

   At the top of the cycle its earnings are high, so its P/E is low, just before earnings fall.
   </details>

7. [recall] Which multiple suits banks, and which suits young firms without profits?
   <details><summary>Answer</summary>

   Price-to-book for banks; price-to-sales for firms without profits.
   </details>

8. [misconception] "This share trades at a lower P/E than its peers, so it is undervalued." What is wrong?
   <details><summary>Answer</summary>

   The lower P/E may reflect lower growth, higher risk or weaker returns, and the peers themselves may be overpriced.
   </details>

---

## Key References

- **CFA Institute (2026).** *Market-Based Valuation: Price and Enterprise Value Multiples*. CFA Program Level II reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **Koller, T., Goedhart, M. and Wessels, D.** *Valuation: Measuring and Managing the Value of Companies*, 7th ed., chapter on multiples. McKinsey & Company, Wiley, 2020.
- **Damodaran, A.** *Investment Valuation*, 3rd ed. Wiley, 2012.
- **Liu, J., Nissim, D. and Thomas, J.** "Equity Valuation Using Multiples." *Journal of Accounting Research* 40(1), 135–172, 2002. https://doi.org/10.1111/1475-679X.00042
- **Campbell, J. and Shiller, R.** "Valuation Ratios and the Long-Run Stock Market Outlook." *Journal of Portfolio Management* 24(2), 11–26, 1998. https://doi.org/10.3905/jpm.24.2.11
- **Shiller, R.** US stock market data (prices, earnings, CAPE since 1871). Yale University. http://www.econ.yale.edu/~shiller/data.htm

---

## Glossary

| Term | Definition |
|------|------------|
| **Multiple** | A price or enterprise value divided by a measure of the business. |
| **Relative valuation** | Valuing a company by comparing its multiples with similar companies. |
| **Comparables** | Similar companies used for relative valuation. |
| **P/E ratio** | Share price ÷ earnings per share. |
| **Trailing P/E** | P/E using the last 12 months' earnings. |
| **Forward P/E** | P/E using forecast earnings for the next 12 months. |
| **PEG ratio** | P/E ÷ expected growth rate in percent. |
| **Price-to-book** | Share price ÷ book value per share. |
| **Price-to-sales** | Share price ÷ sales per share. |
| **Dividend yield** | Dividend per share ÷ price. |
| **Enterprise value** | Equity value plus debt minus cash: the value of the whole business. |
| **EBITDA** | Earnings before interest, taxes, depreciation and amortization. |
| **EV/EBITDA** | Enterprise value ÷ EBITDA. |
| **Peer group** | The comparable companies chosen for a valuation. |
| **Median** | The middle value, used to limit the effect of outliers. |
| **Justified P/E** | The P/E implied by payout, required return and growth. |
| **Cyclically adjusted P/E** | Price ÷ 10-year average of inflation-adjusted earnings (CAPE). |
