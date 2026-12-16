---
type: concept-primer
title: Forecasting and Financial Models
status: stable
node: equity-investing.financial-modeling
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/financial-modeling.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Forecasting and Financial Models

A share's value depends on the cash the company will produce in the future, and nobody can see the future. What an analyst can do is turn their understanding of a business into explicit, testable forecasts: how many units it will sell and at what price, what it will cost to make them, how much cash will be tied up in stock and unpaid bills, and how much it must invest to grow. The tool for this is the financial model, usually a spreadsheet that forecasts the income statement, balance sheet and cash flow statement for several years. Building and maintaining models is a large part of the daily work of equity analysts, on both the sell side and the buy side. This primer explains what a model is for, how the three statements link, how to forecast revenue, costs, working capital, capital spending and debt, how to use scenarios and sensitivity tables, and how to check a model so it can be trusted.

This primer teaches. It is not investment advice. The company in the examples is made up, with round numbers, to show the method.

Sister primers: [Financial Statements](financial-statements.md), [Ratio Analysis](ratio-analysis.md), [Analyst Workflow](analyst-workflow.md)

---

## I. What a Model Is For

### From understanding to numbers

A **financial model** is a set of linked forecasts of a company's financial statements, built from explicit **assumptions** about how the business works. It does three jobs:

- **It disciplines thinking.** A story such as "the company will grow fast and become more profitable" must become numbers: how fast, how profitable, and what it costs. Many attractive stories fail once their numbers are written down.
- **It feeds valuation.** A discounted cash flow valuation needs forecasts of free cash flow; a multiples valuation needs forecast earnings. The model produces both.
- **It shows what matters.** By changing one assumption at a time, the analyst learns which few assumptions drive the value. Those become the focus of research, and of the investment thesis.

A model is not a prediction machine. Its forecasts will be wrong; its value is in making assumptions visible, consistent and easy to test. A model that nobody else can follow, or that hides its assumptions deep in formulas, defeats its purpose.

Most analysts forecast three to five years in detail, using annual or quarterly periods. Beyond that, a valuation usually assumes steady growth in a terminal value.

---

## II. How the Three Statements Link

### The links that make a model work

A **three-statement model** forecasts the income statement, the balance sheet and the cash flow statement together, linked so that a change in any assumption flows through all three:

```mermaid
flowchart TD
    A[Assumptions: growth, margins, days, capex, rates] --> B[Income statement: revenue down to net income]
    B --> C[Net income goes to retained earnings on the balance sheet]
    B --> D[Net income starts the cash flow statement]
    E[Balance sheet changes: working capital, fixed assets, debt] --> D
    D --> F[Ending cash goes to the balance sheet]
    C --> G{Assets = liabilities + equity?}
    F --> G
    G -->|Yes| H[Model balances]
    G -->|No| I[Find the broken link]
```

The key links are:

- Net income from the income statement is added to retained earnings on the balance sheet (minus dividends).
- The cash flow statement starts with net income, adds back non-cash costs such as depreciation, and adjusts for changes in balance sheet items: more receivables or inventory uses cash, more payables provides cash.
- Capital spending adds to fixed assets on the balance sheet; depreciation subtracts from them and appears as a cost on the income statement.
- Borrowing and repaying debt change debt on the balance sheet and appear in financing cash flows; interest on the debt is a cost on the income statement.
- The ending cash from the cash flow statement becomes cash on the balance sheet.

If every link is right, the balance sheet balances by itself. A balance sheet that does not balance means a link is broken, which is why the balance check is the first test of any model. Analysts do not "plug" the difference: they find it.

---

## III. Forecasting the Income Statement

### Revenue from drivers

Revenue is the most important forecast, because almost everything else is linked to it. A weak model simply grows last year's revenue by a guessed rate. A good model builds revenue from **revenue drivers**, the underlying quantities that produce it:

- **Volume × price**: units sold times average price, for a manufacturer or retailer. A retailer might use number of stores × sales per store, with sales per store split into same-store growth and new-store ramp-up.
- **Segments**: separate forecasts for each business line or region, each with its own growth drivers.
- **Market size × market share**: useful when the analyst can estimate the market's growth and the company's position.
- **Customers × revenue per customer**: subscribers × average revenue per user for a subscription or telecom business; users × engagement × ad price for an advertising business.

Drivers make the assumptions concrete and testable. "Revenue grows 8%" is hard to judge; "volumes grow 5% as the company opens 20 new stores, and prices rise 3%" can be checked against store plans, industry data and price trends. Drivers should come from the industry analysis: market growth, competition, pricing power.

In the example, a company had revenue of $1,000 million last year. The analyst forecasts growth of 8%, 7% and 6% over the next three years, built from volume and price assumptions, giving revenue of $1,080 million, $1,156 million and $1,225 million.

### Costs and operating leverage

Costs are forecast in relation to their drivers:

- **Variable costs**, such as materials and sales commissions, move with revenue. They are often forecast as a percentage of revenue, or per unit.
- **Fixed costs**, such as rent, salaries of central staff and some research spending, do not move with revenue in the short run. They are forecast in dollars, growing with inflation and expansion plans.

The mix of fixed and variable costs decides a company's **operating leverage**: how much operating profit changes when revenue changes. A company with high fixed costs (an airline, a software firm, a chip factory) sees profit rise much faster than revenue in good times, and fall much faster in bad times. A model that forecasts every cost as a fixed share of revenue hides this and gives a false sense of stability.

In the example, the analyst keeps the gross margin at 40% and selling, general and administrative costs (SG&A) at 20% of revenue, with depreciation at 4% of revenue. Operating profit (EBIT) is 16% of revenue: $172.8 million, $184.9 million and $196.0 million. With interest of $15 million on debt of $300 million and a 21% tax rate, net income grows from $114.5 million to $143.0 million, and earnings per share (100 million shares) from $1.15 to $1.43.

The tax rate should be the rate the company actually pays, which can differ from the legal rate because of foreign earnings, credits and deferred taxes. The share count should include expected buybacks and dilution from stock-based pay.

---

## IV. Forecasting the Balance Sheet and Cash Flow

### Working capital

**Working capital** (here, receivables plus inventory minus payables) is the cash tied up in running the business day to day. Models forecast it with "days" ratios, which link each item to the flow that drives it:

- **Days sales outstanding** (DSO) = receivables ÷ revenue × 365: how many days customers take to pay.
- Days inventory outstanding (DIO) = inventory ÷ cost of goods sold × 365: how many days goods sit in stock.
- Days payable outstanding (DPO) = payables ÷ cost of goods sold × 365: how many days the company takes to pay its suppliers.

In the example, the analyst assumes DSO of 45 days, DIO of 60 days and DPO of 40 days. Last year, net working capital was $156 million; as revenue grows, it rises to $169 million, $181 million and $191 million. Each increase, about $11 million to $13 million a year, is cash the business must find. Growth eats cash: a fast-growing company can report rising profits and still run short of cash. Changes in these days ratios are also warning signs: rising DSO can mean customers are struggling or that sales are being booked aggressively.

### Capital spending and debt

**Capital expenditure** (capex) is spending on long-lived assets such as factories, equipment and software. It is forecast in a fixed-asset schedule (a "PP&E roll-forward"):

> Ending fixed assets = opening fixed assets + capex − depreciation

Capex has two parts: maintenance capex, needed to keep existing capacity working, and growth capex, needed to expand. Over time, a company that is not growing should spend about as much as its depreciation; a growing one spends more. In the example, capex is 6% of revenue and depreciation 4%, so fixed assets grow, as expected for a growing business.

A **debt schedule** tracks each borrowing: opening balance, new borrowing, repayments, ending balance and interest. If interest is calculated on the average balance and the debt balance depends on cash flow after interest, the model becomes circular (interest depends on debt, which depends on interest). Analysts avoid this by calculating interest on the opening balance, or allow it with care. In the example, debt stays at $300 million and interest is 5% of the opening balance.

### Free cash flow

The model's most important output for valuation is **free cash flow**: the cash the business generates after the investment it needs to keep running and growing. A common definition is:

> Free cash flow = cash from operations − capital expenditure

In the example:

| Year | Net income | + Depreciation | − Increase in working capital | = Cash from operations | − Capex | = Free cash flow |
|---|---|---|---|---|---|---|
| 1 | 124.7 | 43.2 | 12.5 | 155.4 | 64.8 | **90.6** |
| 2 | 134.2 | 46.2 | 11.8 | 168.6 | 69.3 | **99.3** |
| 3 | 143.0 | 49.0 | 10.8 | 181.2 | 73.5 | **107.7** |

(Millions of dollars.) Free cash flow is well below net income, because growth needs working capital and capex beyond depreciation. A company whose free cash flow stays far below its profits for years deserves scrutiny: either it is investing heavily for growth, or its profits are not turning into cash. For valuation, analysts often use free cash flow to the firm, which adds back after-tax interest, so that it can be discounted at the cost of capital.

---

## V. Scenarios and Checks

### Scenarios and sensitivity

A single forecast hides uncertainty. Two tools show it:

- **Scenario analysis** builds a few complete, internally consistent cases, usually bear, base and bull, each with its own set of assumptions.
- **Sensitivity analysis** changes one or two assumptions at a time, often in a table, to show how a result such as EPS or value per share responds.

In the example, the bear case has revenue growth of 2% a year and a gross margin of 38%; the base case is the forecast above; the bull case has growth of 12% a year and a gross margin of 42%. The chart shows earnings per share in each case: red for bear, blue for base and green for bull.

```mermaid
---
config:
  xyChart:
    width: 340
    height: 300
  themeVariables:
    xyChart:
      plotColorPalette: "#dc2626, #2563eb, #16a34a"
---
xychart-beta
  title "EPS by scenario ($)"
  x-axis "Year" ["0", "1", "2", "3"]
  y-axis "EPS ($)" 0.8 --> 2.0
  line [1.15, 1.01, 1.03, 1.06]
  line [1.15, 1.25, 1.34, 1.43]
  line [1.15, 1.47, 1.67, 1.88]
```

By year 3, EPS ranges from $1.06 to $1.88, a difference of almost 80%, from changes of a few points in growth and two points in gross margin. The gross margin matters a lot here because of operating leverage: each point of gross margin on $1,225 million of revenue is $12 million of operating profit. Learning which assumptions move the answer this much tells the analyst where to spend research time.

Scenarios must be consistent: a recession case should combine lower volumes, weaker prices, lower margins, higher DSO and perhaps lower capex, not just one change.

### Checking a model

Models have errors. Studies of real-world spreadsheets have found errors in most large ones. Good practice reduces them:

- **Separate inputs from calculations.** Put all assumptions in one clearly marked place, in one color, and never type numbers into formulas.
- **Build in a model check**: the balance sheet balances; cash on the balance sheet equals cash from the cash flow statement; sub-totals add up. Make every check visible, so a broken one is noticed at once.
- **Keep it simple and consistent**: one formula per row, flowing left to right; no hidden rows; clear labels and units. Standards such as the FAST Standard set out rules for this.
- **Compare with history**: forecast margins, growth and days ratios should make sense next to the company's own past. A forecast that breaks sharply from history needs a reason.
- **Compare with peers and with consensus**: **consensus** is the average of other analysts' forecasts. A forecast far from consensus is either an insight or a mistake, and the analyst must know which. Differing from consensus on the right assumption, for the right reason, is how analysts add value.

Finally, a model must be kept up to date. After each quarterly report, analysts put in the actual results, compare them with their forecasts, and ask what they got wrong before updating the assumptions.

---

## VI. How We Know

- The accounting links between the three statements follow from double-entry bookkeeping and accounting standards; a model that balances is consistent by construction.
- How accurate analysts' forecasts are has been studied for decades. Studies find that forecasts are on average too optimistic, especially for long horizons, and that errors are larger for small, volatile and loss-making companies.
- Research on spreadsheets, such as Panko's surveys (2008), found errors in a large share of operational spreadsheets, which is why checks and standards matter.
- Whether models improve investment results is harder to show, but analysts whose forecasts are more accurate tend to make more profitable recommendations, according to several academic studies.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A detailed model is an accurate model." | Detail does not create accuracy. The value is in clear, testable assumptions about the few things that matter. |
| "Revenue is best forecast with a growth rate." | A rate hides the reasoning. Drivers such as volume, price and market share make it testable. |
| "Costs can be forecast as a percentage of sales." | Fixed costs do not move with sales; ignoring operating leverage understates how profits swing. |
| "Rising profits mean rising cash." | Growth ties up cash in working capital and capex; free cash flow can lag profit for years. |
| "If the balance sheet doesn't balance, add a plug." | The gap means a link is broken. Find and fix it. |
| "Agreeing with consensus is safe." | It adds no information. Value comes from being right where consensus is wrong, for a clear reason. |

---

## VIII. Open Questions

- **How far to forecast.** Detailed forecasts beyond a few years are guesses, yet most of a company's value lies in the distant future. How to model the long run, through fade rates or terminal values, is a matter of judgment.
- **Probabilities for scenarios.** Analysts often weight bear, base and bull cases, but the weights are rarely more than educated guesses.
- **AI in modeling.** AI tools can now build and update models from filings in minutes. Whether that frees analysts to focus on judgment, or leads to more similar forecasts across the market, is not yet clear.
- **Intangible investment.** For companies that invest mainly in software, brands and research, which accounting treats as expenses, the model's capex and profits can mislead. How to adjust is debated.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz equity-investing.financial-modeling` to record how you did and schedule reviews.

1. [recall] What are the three main jobs of a financial model?
   <details><summary>Answer</summary>

   To discipline thinking by turning a story into numbers, to feed valuation, and to show which assumptions matter most.
   </details>

2. [explain] Why does a balance sheet that does not balance signal an error?
   <details><summary>Answer</summary>

   If all links between the statements are right, net income, cash flows and balance sheet changes stay consistent, and the balance sheet balances by itself. A gap means a link is broken.
   </details>

3. [apply] A retailer has 200 stores with sales of $5 million each. It will open 20 stores, and same-store sales will rise 3%. Ignoring new-store ramp-up, what is next year's revenue?
   <details><summary>Answer</summary>

   220 stores × $5 million × 1.03 = $1,133 million.
   </details>

4. [explain] What is operating leverage, and why does it matter in a model?
   <details><summary>Answer</summary>

   The effect of fixed costs that makes operating profit change faster than revenue. Forecasting every cost as a share of revenue hides it and understates how much profit can swing.
   </details>

5. [apply] Revenue is $730 million and receivables are $90 million. What is DSO?
   <details><summary>Answer</summary>

   $90 ÷ $730 × 365 = 45 days.
   </details>

6. [apply] Opening fixed assets are $500 million, capex is $80 million and depreciation is $50 million. What are ending fixed assets?
   <details><summary>Answer</summary>

   $500 + $80 − $50 = $530 million.
   </details>

7. [explain] Why is free cash flow often below net income for a growing company?
   <details><summary>Answer</summary>

   Growth needs more working capital and capex above depreciation, both of which use cash without reducing net income.
   </details>

8. [misconception] "My model has 40 tabs and 3,000 rows, so it must be accurate." What is wrong?
   <details><summary>Answer</summary>

   Detail does not make forecasts right. A model is useful when its few key assumptions are clear, tested against history, peers and consensus, and checked for errors.
   </details>

---

## Key References

- **CFA Institute (2026).** CFA Program curriculum, Level II Equity: "Industry and Company Analysis". https://www.cfainstitute.org/programs/cfa-program
- **Koller, T., M. Goedhart and D. Wessels (2020).** *Valuation: Measuring and Managing the Value of Companies*, 7th ed. McKinsey & Company, Wiley.
- **Benninga, S. (2022).** *Financial Modeling*, 5th ed. MIT Press.
- **FAST Standard Organisation (2026).** *The FAST Standard* (Flexible, Appropriate, Structured, Transparent). https://www.fast-standard.org/
- **Panko, R. R. (2008).** "What We Know About Spreadsheet Errors." *Journal of End User Computing* 10(2), revised 2008. https://arxiv.org/abs/0802.3457
- **Bradshaw, M. T. (2011).** "Analysts' Forecasts: What Do We Know After Decades of Work?" Working paper, Boston College. https://doi.org/10.2139/ssrn.1880339

---

## Glossary

| Term | Definition |
|------|------------|
| **Financial model** | Linked forecasts of a company's financial statements built from explicit assumptions. |
| **Assumptions** | The inputs, such as growth, margins and days ratios, that drive a model. |
| **Three-statement model** | A model that forecasts the income statement, balance sheet and cash flow statement together, linked. |
| **Revenue driver** | An underlying quantity, such as volume, price or customers, from which revenue is built. |
| **Variable costs** | Costs that move with revenue or volume. |
| **Fixed costs** | Costs that do not move with revenue in the short run. |
| **Operating leverage** | The effect of fixed costs that makes operating profit move more than revenue. |
| **Working capital** | Here, receivables plus inventory minus payables: cash tied up in daily operations. |
| **Days sales outstanding** | Receivables ÷ revenue × 365: how many days customers take to pay. |
| **Capital expenditure** | Spending on long-lived assets such as plant, equipment and software. |
| **Debt schedule** | The part of a model that tracks each borrowing, its repayments and its interest. |
| **Free cash flow** | Cash from operations minus capital expenditure. |
| **Scenario analysis** | Building a few complete, consistent cases, such as bear, base and bull. |
| **Sensitivity analysis** | Changing one or two assumptions to see how a result responds. |
| **Model check** | A built-in test, such as the balance sheet balancing, that flags errors. |
| **Consensus** | The average of other analysts' forecasts. |
