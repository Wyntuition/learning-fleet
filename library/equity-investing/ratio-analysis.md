---
type: concept-primer
title: Financial Ratios and Analysis
status: stable
node: equity-investing.ratio-analysis
written: 2026-12-14
reviews:
  - date: 2026-12-14
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-14; arithmetic recomputed. 0 fixed, items
      left for a person; see reports/fact-check/ratio-analysis.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Financial Ratios and Analysis

Financial statements give hundreds of numbers. On their own, most of them say little: is $135,000 of profit good? It depends on the sales, the assets and the debt behind it, on last year's figure, and on what competitors earn. Ratios turn raw numbers into answers to specific questions. How profitable is each sale? How well does the company use its assets? Can it pay its bills and carry its debt? Is its profit turning into cash? This primer explains the main families of ratios that analysts use, shows how DuPont analysis breaks down return on equity, and works every ratio for one company, compared with a peer. It ends with the limits of ratios, because a ratio raises a question more often than it answers one.

This primer teaches. It is not investment advice. Read [Reading Financial Statements](financial-statements.md) first: this primer uses its Harbor Coffee Co. example.

Sister primers: [Reading Financial Statements](financial-statements.md), [Return, Risk and the Time Value of Money](return-and-risk.md), [How Stock Markets Work](how-stock-markets-work.md), [The Analyst's Workflow](analyst-workflow.md), [Building an Investment Thesis](investment-thesis.md), [Forecasting and Financial Models](financial-modeling.md), [Credit Risk and Credit Analysis](../fixed-income/credit-analysis.md), [Earnings Quality and Accounting Red Flags](earnings-quality.md), [Dividend and Residual Income Models](dividend-and-residual-income.md), [Business and Industry Analysis](business-and-industry-analysis.md), [Discounted Cash Flow Valuation](discounted-cash-flow.md), [Valuation with Multiples](multiples-valuation.md)

---

## I. Why Ratios

### Scaling numbers to compare them

A **ratio** divides one number by another, so that the result does not depend on the size of the company. A large company and a small one can then be compared, and so can this year and five years ago (CFA Institute 2026).

A ratio means little alone. It must be compared with a **benchmark**: the company's own past, its competitors, an industry average, a lender's covenant or the analyst's own forecast. An operating margin of 20% is excellent for a supermarket and weak for a software company.

The figures below use Harbor Coffee Co., the invented company from [Reading Financial Statements](financial-statements.md). In thousands of dollars: revenue 1,000; gross profit 600; operating income (EBIT) 200; depreciation 50; interest 20; pre-tax income 180; net income 135; dividends 35; cash from operations 170; capex 80. At the start and end of the year: total assets 710 and 775; equity 370 and 470; receivables 50 and 70; inventory 60 and 70; payables 40 and 55; debt 300 and 250; cash 100 and 105. Where a ratio compares an income statement figure (one year) with a balance sheet figure (one date), analysts use the average of the start and end balances.

### Common-size statements

A **common-size statement** shows each line as a percentage of one base: revenue for the income statement, total assets for the balance sheet. It shows the structure of a company at a glance and makes companies of different size comparable.

| Income statement line | Harbor ($000) | % of revenue |
|---|---|---|
| Revenue | 1,000 | 100% |
| Cost of goods sold | 400 | 40% |
| SG&A | 350 | 35% |
| Depreciation | 50 | 5% |
| Operating income | 200 | 20% |
| Interest | 20 | 2% |
| Tax | 45 | 4.5% |
| Net income | 135 | 13.5% |

The same can be done for the balance sheet at year end: cash 14% of total assets, receivables 9%, inventory 9%, equipment 68%; payables 7%, debt 32%, equity 61%. Harbor is an asset-heavy business: most of its assets are equipment.

### Trends and peers

Two comparisons give a ratio its meaning:

- **Trend analysis** compares the company with itself over time, usually five years or more. A falling margin raises questions even if it is still high.
- A **peer group** is a set of similar companies: same industry, similar products, size and customers. Choosing the peer group is a judgment, and a poor choice leads to wrong conclusions.

Here Harbor is compared with an invented peer, Bay Roasters, a larger coffee chain that sells mostly to consumers for cash:

| Ratio | Harbor | Bay Roasters |
|---|---|---|
| Gross margin | 60% | 45% |
| Operating margin | 20% | 12% |
| Asset turnover | 1.35× | 1.80× |
| Days sales outstanding | 22 days | 10 days |
| Current ratio | 4.5× | 1.2× |
| Debt-to-equity | 0.53× | 0.30× |
| Return on equity | 32% | 20% |

The rest of this primer explains each ratio. The last section comes back to what the comparison shows.

---

## II. Profitability

### Margins

Margins show how much of each dollar of sales is left at each step of the income statement:

- **Gross margin** = gross profit ÷ revenue. Harbor: 600 ÷ 1,000 = 60%. It shows pricing power and production cost.
- **Operating margin** = operating income ÷ revenue. Harbor: 200 ÷ 1,000 = 20%. It shows how profitable the whole business is, before financing and tax.
- **Net margin** = net income ÷ revenue. Harbor: 135 ÷ 1,000 = 13.5%. It is what is left for shareholders.

Margins differ a lot by industry. Supermarkets often earn operating margins of a few percent but sell large volumes. Software companies can earn 30% or more. Compare margins within an industry, and watch the trend: a margin that falls while sales grow can mean that the company is cutting prices to win sales.

### Return on assets and return on equity

Margins ignore how much capital the company needs to earn its profit. Two ratios add it:

- **Return on assets** (ROA) = net income ÷ average total assets. Harbor: 135 ÷ 742.5 = 18.2%.
- **Return on equity** (ROE) = net income ÷ average shareholders' equity. Harbor: 135 ÷ 420 = 32.1%.

ROE is the return earned on the shareholders' money, at book value. It is the most watched profitability ratio. But it can be raised by borrowing, as the DuPont breakdown shows, so a high ROE is not always a sign of a good business.

### Return on invested capital

Professional analysts often prefer **return on invested capital** (ROIC), because it measures the business itself, whatever its mix of debt and equity (Koller et al. 2020):

> ROIC = NOPAT ÷ invested capital

**NOPAT** (net operating profit after tax) = operating income × (1 − tax rate). Invested capital is the money put into the operations: roughly debt + equity − excess cash.

**Worked example (Harbor, year-end capital).**

1. NOPAT = 200 × (1 − 0.25) = 150.
2. Invested capital = 250 debt + 470 equity − 105 cash = 615.
3. ROIC = 150 ÷ 615 = 24.4%.

ROIC is compared with the company's cost of capital: the return its investors require. A company whose ROIC is above its cost of capital creates value when it grows. One whose ROIC is below destroys value when it grows. This is one of the most important ideas in valuation, and the Cost of Capital and Discounted Cash Flow primers build on it.

### DuPont analysis

**DuPont analysis**, developed at the DuPont company about a century ago, splits ROE into three parts (CFA Institute 2026):

```mermaid
flowchart TD
  ROE["Return on equity<br/>32.1%"] --> NM["Net margin<br/>net income ÷ revenue<br/>13.5%"]
  ROE --> AT["Asset turnover<br/>revenue ÷ assets<br/>1.35×"]
  ROE --> EM["Equity multiplier<br/>assets ÷ equity<br/>1.77×"]
```

> ROE = net margin × **asset turnover** × **equity multiplier**

- Net margin: how much profit each dollar of sales earns.
- Asset turnover = revenue ÷ average total assets: how many dollars of sales each dollar of assets produces. Harbor: 1,000 ÷ 742.5 = 1.35.
- Equity multiplier = average total assets ÷ average equity: how much of the assets is paid for with borrowed money. Harbor: 742.5 ÷ 420 = 1.77.

Check: 13.5% × 1.35 × 1.77 = 32.1%.

The breakdown shows where ROE comes from. Two companies with the same ROE can be very different: one earns high margins on few sales, another earns thin margins on many sales, and a third uses a lot of debt. Bay Roasters' lower ROE comes from a lower margin, partly made up by a higher turnover. Only the first two parts come from running the business well. ROE that comes from the equity multiplier comes from debt, which adds risk.

### The five-part DuPont

The net margin can be split further, into the effects of tax and interest:

> ROE = **tax burden** × **interest burden** × EBIT margin × asset turnover × equity multiplier

- Tax burden = net income ÷ pre-tax income. Harbor: 135 ÷ 180 = 0.75 (it keeps 75% after tax).
- Interest burden = pre-tax income ÷ EBIT. Harbor: 180 ÷ 200 = 0.90 (interest takes 10% of operating profit).
- EBIT margin = EBIT ÷ revenue = 20%.

Check: 0.75 × 0.90 × 0.20 × 1.35 × 1.77 = 32.1%. The five-part form shows, for example, whether a rise in ROE came from a lower tax rate, which may not last, or from better operations.

---

## III. Efficiency

### Turnover and days

Activity (efficiency) ratios measure how fast the company turns its assets into sales and cash:

- **Receivables turnover** = revenue ÷ average receivables. Harbor: 1,000 ÷ 60 = 16.7 times a year.
- **Days sales outstanding** (DSO) = 365 ÷ receivables turnover = 22 days. On average, customers take 22 days to pay.
- **Inventory turnover** = cost of goods sold ÷ average inventory. Harbor: 400 ÷ 65 = 6.2 times a year.
- Days inventory on hand (DIO) = 365 ÷ 6.2 = 59 days. Coffee sits in the warehouse about two months before it is sold.

Rising days are a warning. If DSO rises from 22 to 40 days while sales grow, customers may be paying more slowly, or the company may be booking sales too early. If inventory days rise, products may not be selling.

### The cash conversion cycle

The **cash conversion cycle** measures how many days cash is tied up between paying suppliers and collecting from customers:

```mermaid
flowchart TD
  A["Buy coffee beans<br/>(inventory)"] -->|"days inventory on hand<br/>59 days"| B["Sell coffee<br/>(receivable)"]
  B -->|"days sales outstanding<br/>22 days"| C["Collect cash"]
  A -->|"days payables outstanding<br/>43 days"| D["Pay the supplier"]
  D --> E["Cash conversion cycle<br/>= 59 + 22 − 43 = 38 days"]
```

> cash conversion cycle = days inventory + days sales outstanding − **days payables outstanding**

Days payables outstanding (DPO) = 365 ÷ (cost of goods sold ÷ average payables). Harbor: 365 ÷ (400 ÷ 47.5) = 43 days.

Harbor's cycle is 59 + 22 − 43 = 38 days: each dollar spent on beans comes back as cash 38 days later. The shorter the cycle, the less cash a company needs to grow. Some companies have a negative cycle: they collect from customers before they pay suppliers, so growth brings in cash. Large online retailers and supermarkets often work this way.

---

## IV. Liquidity and Solvency

### Liquidity: paying near-term bills

Liquidity ratios ask whether the company can pay what falls due in the next year:

- **Current ratio** = current assets ÷ current liabilities. Harbor: (105 + 70 + 70) ÷ 55 = 4.5.
- **Quick ratio** = (cash + short-term investments + receivables) ÷ current liabilities. It leaves out inventory, which may be hard to sell fast. Harbor: (105 + 70) ÷ 55 = 3.2.
- Cash ratio = cash ÷ current liabilities. Harbor: 105 ÷ 55 = 1.9.

Higher is safer, but not always better. Harbor's current ratio of 4.5 means it holds much more cash and inventory than its short-term bills, which can be a sign of idle capital. A current ratio below 1 is not always a danger: Bay Roasters collects cash at once and can run with little working capital.

### Solvency: carrying debt

Solvency ratios ask whether the company can carry its debt over the long term:

- **Debt-to-equity** = total debt ÷ total equity. Harbor: 250 ÷ 470 = 0.53. For every dollar of equity, there is 53 cents of debt.
- Debt-to-capital = debt ÷ (debt + equity). Harbor: 250 ÷ 720 = 35%.
- **Interest coverage** = EBIT ÷ interest expense. Harbor: 200 ÷ 20 = 10 times. Operating profit could fall by 90% before it failed to cover the interest.

Interest coverage tells you more than debt levels alone, because it shows how much room the company has before it cannot pay. Lenders often set a minimum coverage, and a fall toward 2 or 3 times is a serious warning. Debt should include lease liabilities, which since 2019 are on the balance sheet under both US GAAP (ASC 842) and IFRS (IFRS 16).

### Net debt to EBITDA

The leverage measure that lenders and credit analysts use most is:

> **net debt** ÷ **EBITDA**

Net debt = total debt − cash. EBITDA = operating income + depreciation and amortization, a rough measure of operating cash profit.

**Worked example (Harbor).** Net debt = 250 − 105 = 145. EBITDA = 200 + 50 = 250. Net debt ÷ EBITDA = 0.6 times.

The ratio says how many years of EBITDA it would take to repay the debt. Below 1–2 times is conservative for most companies. Leveraged buyouts often run at 5 times or more. Loan agreements often set a maximum. Remember that EBITDA ignores capex, interest and tax, so it overstates the cash available to repay debt.

---

## V. Cash Flow and Per Share

### Is profit turning into cash?

Two cash-based ratios check the quality of the profit:

- **Cash flow to net income** = cash from operations ÷ net income. Harbor: 170 ÷ 135 = 1.26. A ratio above 1 over several years is normal, because depreciation is a non-cash cost. A ratio that stays well below 1 means profit is not turning into cash, which can be a sign of aggressive accounting.
- **Free cash flow margin** = free cash flow ÷ revenue. Harbor: (170 − 80) ÷ 1,000 = 9%. It shows how much cash each dollar of sales leaves after the investment the business needs.

Analysts look at these ratios over several years, because one year's working capital or capex can swing them.

### Payout and sustainable growth

The **payout ratio** = dividends ÷ net income. Harbor: 35 ÷ 135 = 26%. The other 74% is retained in the business (the retention ratio).

If a company keeps its ROE, its margins and its debt ratio the same, its equity, and so its profit, can grow at the **sustainable growth rate**:

> sustainable growth rate = ROE × retention ratio

Harbor: 32.1% × 0.74 = 24%. To grow faster, Harbor would need to raise its ROE, keep more of its profit, borrow more, or issue shares. This simple formula links profitability, dividend policy and growth, and it is a useful check on a forecast that assumes fast growth with no new funding.

### Per-share and valuation ratios

Per-share figures link the accounts to the share price. Suppose Harbor has 100,000 shares and the share price is $20.

- Earnings per share (EPS) = $135,000 ÷ 100,000 = $1.35.
- **Book value per share** = equity ÷ shares = $470,000 ÷ 100,000 = $4.70.
- **Price-to-earnings** (P/E) = share price ÷ EPS = $20 ÷ $1.35 = 14.8.
- Price-to-book (P/B) = $20 ÷ $4.70 = 4.3.

The P/E says that investors pay $14.80 for each dollar of this year's earnings. Whether that is cheap or expensive depends on growth, risk and returns, which the planned primer Valuation with Multiples explains.

---

## VI. Using Ratios Well

### Industry key performance indicators

General ratios are not enough. Each industry has its own **key performance indicator** (KPI), and analysts who cover an industry track them closely:

| Industry | Common key ratios |
|---|---|
| Retail and restaurants | **Same-store sales** growth (sales at stores open more than a year), sales per square foot |
| Banks | Net interest margin, loan losses, capital ratios (CET1) |
| Software (SaaS) | Annual recurring revenue, net revenue retention, customer acquisition cost |
| Airlines | Revenue and cost per available seat-mile, load factor |
| Hotels | Revenue per available room (RevPAR), occupancy |
| Telecoms | Average revenue per user (ARPU), churn |

Same-store sales show growth from existing stores, separate from growth by opening new ones, which costs capital. Many KPIs are not audited and are defined by the company. Check the definition and keep it the same across years.

### The limits of ratios

Ratios are tools for asking questions, not answers (CFA Institute 2026). Their limits:

- **Accounting choices.** Depreciation methods, inventory methods (LIFO or FIFO), lease and revenue policies all change ratios. Two companies with the same economics can show different numbers.
- **Seasons and timing.** A balance sheet is a picture at one date. A retailer's inventory is highest before the holidays. Averages help.
- **Window dressing.** Companies can make year-end ratios look better: for example, by collecting receivables early, delaying payments to suppliers, or repaying a loan just before the year end and borrowing again just after.
- **Mixed businesses.** A company with several businesses has ratios that are averages of very different parts. Use segment data.
- **No single right value.** Each ratio must be read against the industry, the trend and the company's strategy.

Back to Harbor and Bay Roasters. Harbor earns higher margins and a higher ROE, but it turns its assets more slowly, waits longer to be paid, holds much more inventory and cash, and uses more debt. Good questions follow. Why are Harbor's margins higher: better products, a different customer mix, or costs that will rise? Why do its customers take 22 days to pay: does it sell wholesale on credit? Could it return its spare cash to shareholders? Ratios point an analyst to where to look next.

---

## VII. How We Know

- **The profession's method.** The CFA Program's Financial Analysis Techniques reading sets out the standard ratio families and DuPont analysis (CFA Institute 2026).
- **Valuation research.** Koller et al. (2020), using decades of company data, show that ROIC and growth together drive value, which is why analysts focus on them.
- **Accounting research.** Nissim and Penman (2001) showed that breaking ROE into its drivers, such as operating margin, asset turnover and leverage, helps forecast future profitability better than ROE alone.
- **Credit practice.** Lenders and rating agencies such as Moody's and S&P publish the ratios, such as debt to EBITDA and interest coverage, that they use to rate companies.
- **Limits.** Ratios are built from accounting numbers, which depend on estimates and choices. They describe the past. They are only as good as the benchmark used.

---

## VIII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A high ROE means a great business." | ROE can be raised by debt. Check the DuPont parts and compare ROIC with the cost of capital. |
| "A current ratio above 2 is always good." | It can mean idle cash or slow-moving inventory. Some strong businesses run below 1. |
| "Higher margins are always better." | A low-margin business with fast asset turnover can earn a higher return. |
| "A ratio tells you whether to buy the share." | Ratios describe the business. Whether the share is cheap depends on its price and on the future. |
| "EBITDA is cash flow." | It ignores capex, working capital, interest and tax. |
| "Ratios of companies in different industries can be compared directly." | Industry economics differ. Compare within an industry and against trends. |

---

## IX. Open Questions

- **Intangible-heavy companies.** When research, software and brands are expensed, assets and equity are understated and ROE and ROIC look very high. How to adjust ratios for these companies is debated.
- **Adjusted figures.** Companies report many adjusted ratios and KPIs. How much to trust non-audited measures is a judgment in every analysis.
- **Automation.** Data providers and AI tools now compute ratios for thousands of companies at once. Whether ratio analysis still gives an edge, or the edge moves to judgment about the numbers, is open.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz equity-investing.ratio-analysis` to record how you did and schedule reviews.

1. [recall] What are the three parts of the basic DuPont analysis?
   <details><summary>Answer</summary>

   Net margin (net income ÷ revenue) × asset turnover (revenue ÷ assets) × equity multiplier (assets ÷ equity).
   </details>

2. [apply] A company has a net margin of 5%, asset turnover of 2 and an equity multiplier of 3. What is its ROE, and what drives it?
   <details><summary>Answer</summary>

   5% × 2 × 3 = 30%. Much of it comes from leverage (the equity multiplier of 3), which adds risk.
   </details>

3. [apply] Days inventory is 40, days sales outstanding 30, and days payables outstanding 50. What is the cash conversion cycle?
   <details><summary>Answer</summary>

   40 + 30 − 50 = 20 days.
   </details>

4. [explain] Why might an analyst prefer ROIC to ROE?
   <details><summary>Answer</summary>

   ROIC measures the return of the business itself, whatever its mix of debt and equity. ROE can be raised by borrowing. ROIC can be compared directly with the cost of capital.
   </details>

5. [apply] EBIT is $80 million and interest expense is $20 million. Debt is $300 million, cash $60 million, depreciation $40 million. What are interest coverage and net debt to EBITDA?
   <details><summary>Answer</summary>

   Interest coverage = 80 ÷ 20 = 4 times. Net debt = 300 − 60 = 240; EBITDA = 80 + 40 = 120; net debt ÷ EBITDA = 2 times.
   </details>

6. [explain] Days sales outstanding rose from 30 to 55 while sales grew 20%. What might this mean?
   <details><summary>Answer</summary>

   Customers may be paying more slowly, or the company may be recording sales too early or offering easy credit to win sales. Profit is not turning into cash as fast.
   </details>

7. [misconception] "Company A's current ratio is 0.8, so it is about to run out of money." What is wrong?
   <details><summary>Answer</summary>

   Not always. Companies that collect cash from customers before paying suppliers, such as supermarkets, can safely run below 1. Read it with cash flow and the business model.
   </details>

8. [apply] ROE is 15% and the payout ratio is 40%. What is the sustainable growth rate?
   <details><summary>Answer</summary>

   15% × (1 − 0.40) = 9%.
   </details>

---

## Key References

- **CFA Institute (2026).** *Financial Analysis Techniques*. CFA Program Level I reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **Penman, S.** *Financial Statement Analysis and Security Valuation*, 5th ed., chapters 11–12. McGraw Hill, 2013.
- **Koller, T., Goedhart, M. and Wessels, D.** *Valuation: Measuring and Managing the Value of Companies*, 7th ed. McKinsey & Company and Wiley, 2020.
- **Nissim, D. and Penman, S.** "Ratio Analysis and Equity Valuation: From Research to Practice." *Review of Accounting Studies* 6, 109–154, 2001.
- **Wahlen, J., Baginski, S. and Bradshaw, M.** *Financial Reporting, Financial Statement Analysis and Valuation*, 10th ed. Cengage, 2022.
- **FASB.** *ASC 842: Leases*. Financial Accounting Standards Board, 2016 (effective 2019). https://www.fasb.org/
- **IFRS Foundation.** *IFRS 16 Leases*. IASB, 2016 (effective 2019). https://www.ifrs.org/issued-standards/list-of-standards/ifrs-16-leases/

---

## Glossary

| Term | Definition |
|------|------------|
| **Ratio** | One number divided by another, so that size does not matter. |
| **Benchmark** | What a ratio is compared with: the past, peers, an industry or a covenant. |
| **Common-size statement** | A statement with each line as a percentage of revenue or total assets. |
| **Trend analysis** | Comparing a company's ratios across years. |
| **Peer group** | Similar companies used for comparison. |
| **Gross margin** | Gross profit ÷ revenue. |
| **Operating margin** | Operating income ÷ revenue. |
| **Net margin** | Net income ÷ revenue. |
| **Return on assets** | Net income ÷ average total assets. |
| **Return on equity** | Net income ÷ average shareholders' equity. |
| **Return on invested capital** | NOPAT ÷ invested capital; the return of the business itself. |
| **NOPAT** | Net operating profit after tax: operating income × (1 − tax rate). |
| **DuPont analysis** | Splitting ROE into net margin, asset turnover and equity multiplier. |
| **Asset turnover** | Revenue ÷ average total assets. |
| **Equity multiplier** | Average total assets ÷ average equity; a measure of leverage. |
| **Days sales outstanding** | 365 ÷ receivables turnover; average days to collect from customers. |
| **Inventory turnover** | Cost of goods sold ÷ average inventory. |
| **Cash conversion cycle** | Days inventory + days sales outstanding − days payables outstanding. |
| **Current ratio** | Current assets ÷ current liabilities. |
| **Quick ratio** | (Cash + short-term investments + receivables) ÷ current liabilities. |
| **Debt-to-equity** | Total debt ÷ total equity. |
| **Interest coverage** | EBIT ÷ interest expense. |
| **Net debt** | Total debt minus cash. |
| **Sustainable growth rate** | ROE × retention ratio. |
| **Window dressing** | Actions that make year-end ratios look better than the business is. |
