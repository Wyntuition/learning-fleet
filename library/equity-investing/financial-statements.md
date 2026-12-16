---
type: concept-primer
title: Reading Financial Statements
status: stable
node: equity-investing.financial-statements
written: 2026-12-14
reviews:
  - date: 2026-12-14
    by: agent:claude-opus
    scope: facts
    notes: "Checked against sources fetched 2026-12-14: IFRS Foundation IFRS 18
      press release (issued 9 April 2024, effective 1 January 2027,
      operating/investing/financing categories, operating profit, MPMs, replaces
      IAS 1); IFRS Foundation use-around-the-world page (more than 140
      jurisdictions); CFA Equity Research Report Essentials (auditor red flags).
      Worked example totals checked by hand (balance sheets balance at 710 and
      775). Other accounting rules (ASC 606, LIFO, goodwill impairment, PCAOB
      2002) from standard texts, not re-fetched."
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Reading Financial Statements

A share is a claim on a company's future profits and cash. To judge that claim, an analyst must first know what the company earns, what it owns, what it owes and how cash moves through it. Financial statements give these facts, in a standard form, every quarter. They are the raw material of every ratio, model and valuation on this shelf. This primer explains what the statements are and where to find them, the idea of accrual accounting, the income statement, the balance sheet, the cash flow statement, how the three link, and how a professional analyst reads them. A worked example follows one small company through one year.

This primer teaches. It is not investment advice. Examples use US GAAP and US filings, with notes where IFRS differs.

Sister primers: [How Stock Markets Work](how-stock-markets-work.md), [Personal Finance](../society/personal-finance.md), [How Organisations Work](../society/how-organisations-work.md), [Financial Ratios and Analysis](ratio-analysis.md), [The Analyst's Workflow](analyst-workflow.md), [Sustainable and ESG Investing](../portfolio-management/sustainable-investing.md), [Private Equity, Private Credit and Private Markets](../portfolio-management/private-markets.md), [Building an Investment Thesis](investment-thesis.md), [Forecasting and Financial Models](financial-modeling.md), [Credit Risk and Credit Analysis](../fixed-income/credit-analysis.md), [Earnings Quality and Accounting Red Flags](earnings-quality.md), [Dividend and Residual Income Models](dividend-and-residual-income.md), [Business and Industry Analysis](business-and-industry-analysis.md), [Valuation with Multiples](multiples-valuation.md)

---

## I. What Financial Statements Are

### Reports under a set of rules

**Financial statements** are a company's formal report of its performance over a period and its position at a date. There are four (CFA Institute 2026a):

- the **income statement**: what the company earned over the period;
- the **balance sheet**: what it owns and owes at the end of the period;
- the **cash flow statement**: how cash came in and went out over the period;
- the **statement of changes in equity**: why the owners' stake changed.

Statements are useful only if every company prepares them in the same way. So they follow a set of accounting rules. US companies use US **GAAP** (generally accepted accounting principles), set by the Financial Accounting Standards Board (FASB). Most other countries use **IFRS** (IFRS Accounting Standards), set by the International Accounting Standards Board (IASB); the IFRS Foundation says more than 140 jurisdictions require them for listed companies. The two sets of rules are similar in most areas, and differ in some details that section VII lists.

### Where to find them: the 10-K, the notes and the MD&A

A US listed company files its annual statements in its **10-K** and its quarterly statements in its **10-Q**, free on the SEC's EDGAR system (SEC Investor.gov). The statements are only a few pages. The rest of the filing matters as much:

- The **notes** to the financial statements explain the accounting policies and give the detail behind each number: what the debt is and when it is due, how revenue is recognized, the leases, the pension plans, the tax, the business segments, and legal cases. The notes are often longer than the statements.
- The **MD&A** (management's discussion and analysis) is management's own explanation of the results: what changed, why, and what trends and risks it sees.

A company also releases its earnings in a press release (filed on an 8-K) a few weeks before the 10-Q or 10-K. Analysts read the release first, then check it against the full filing.

### The auditor's opinion

The annual statements are checked by an independent **auditor**, a firm of certified public accountants. In the US, auditors of listed companies are overseen by the Public Company Accounting Oversight Board (PCAOB), set up by the Sarbanes-Oxley Act of 2002 after the Enron and WorldCom frauds.

The auditor gives an opinion. The normal, clean result is an **unqualified opinion**: the statements present the company fairly, in all material respects, under the rules. A qualified opinion (with an exception), an adverse opinion, or a warning about the company's ability to continue as a going concern is a serious red flag. So is a report of a material weakness in internal control (CFA Institute 2026c). An audit gives reasonable, not absolute, assurance: auditors test samples, and a clever fraud can pass.

---

## II. Accrual Accounting

### Earned, not received

Under **accrual accounting**, a company records revenue when it has earned it, and records an expense when it has used up the resource, whatever the date that cash moves (CFA Institute 2026a). The rule for when revenue is earned is called **revenue recognition**. Under the current standards (ASC 606 in US GAAP and IFRS 15), revenue is recognized when the company transfers the promised goods or services to the customer.

**Example.** A coffee wholesaler delivers $20,000 of coffee to a café in December. The café pays in January.

- In December, the wholesaler records $20,000 of revenue, because it delivered the coffee. It also records a $20,000 asset: accounts receivable (money owed to it).
- In January, the cash arrives. Revenue does not change. The receivable becomes cash.

The opposite also happens. A software company that sells a one-year subscription and is paid in advance records the cash at once, but recognizes the revenue month by month as it provides the service. Until then, the unearned part is a liability called deferred revenue.

Accrual accounting gives a better picture of a period's performance than counting cash. But it needs judgment and estimates, and so it can be bent. That is why analysts also read the cash flow statement.

### Depreciation and capital expenditure

When a company buys a long-lived asset, such as an oven, a truck or a factory, the payment is a **capital expenditure** (capex). It is not an expense in the year it is paid, because the asset will help earn revenue for many years. Instead, the company records the asset on the balance sheet, and then spreads its cost over its useful life as **depreciation**, an expense each year.

**Example.** A company buys a roasting machine for $100,000 that will last 5 years.

1. Year 0: cash falls by $100,000; a $100,000 asset appears. No expense.
2. Years 1–5: depreciation of $100,000 ÷ 5 = $20,000 is an expense each year, and the asset's carrying value falls by $20,000 each year.

Depreciation is a real cost (the machine wears out), but it is a non-cash expense: the cash left the company when the machine was bought. For intangible assets, such as patents, the same idea is called amortization.

---

## III. The Income Statement

### From revenue to net income

The **income statement** (also called the profit and loss statement, or P&L) shows the company's revenue for a period and the costs taken from it, step by step:

```mermaid
flowchart TD
  A["Revenue (sales)"] --> B["− Cost of goods sold"]
  B --> C["= Gross profit"]
  C --> D["− Operating expenses<br/>(selling, general, admin,<br/>R&D, depreciation)"]
  D --> E["= Operating income"]
  E --> F["− Interest expense<br/>+ other income"]
  F --> G["= Pre-tax income"]
  G --> H["− Income tax"]
  H --> I["= Net income"]
```

- **Revenue** (sales, the "top line") is what customers owe for goods and services delivered in the period.
- Cost of goods sold (COGS) is the direct cost of what was sold: materials and production labor. **Gross profit** = revenue − COGS.
- Operating expenses are the costs of running the business: selling, general and administrative (SG&A), research and development (R&D), and depreciation. **Operating income** (often close to EBIT, earnings before interest and taxes) = gross profit − operating expenses. It measures how profitable the business itself is, before the effects of debt and tax.
- Interest expense is the cost of the company's debt. Subtract it, then subtract income tax, to get **net income** (the "bottom line"): the profit that belongs to the shareholders.

Each step answers a different question. Gross profit asks: does the product sell for more than it costs to make? Operating income asks: does the whole business make money? Net income asks: what is left for the owners? Analysts often divide each line by revenue to get margins, such as gross margin and operating margin, so that companies of different sizes can be compared.

### Earnings per share

Shareholders want to know what the company earned for each share they own. **Earnings per share** (EPS) is:

> basic EPS = (net income − preferred dividends) ÷ weighted average number of common shares outstanding

The average is weighted by time, because the share count can change during the year. Many companies also have securities that can become shares later: employee stock options, restricted stock units and convertible bonds. **Diluted** EPS counts these as if they had become shares, so it is equal to or lower than basic EPS. Analysts usually use diluted EPS, because it shows the claim of all present and possible shareholders. The P/E ratio in a newspaper is the share price divided by EPS.

---

## IV. The Balance Sheet

### Assets, liabilities and equity

The **balance sheet** (statement of financial position) is a picture of the company at one date. It always balances, because of the accounting equation:

> **assets** = **liabilities** + **shareholders' equity**

- **Assets** are resources the company controls that are expected to bring future benefits: cash, money owed by customers, inventory, equipment, buildings, patents.
- **Liabilities** are obligations to others: money owed to suppliers, wages due, taxes due, loans and bonds, lease obligations.
- **Shareholders' equity** is what is left for the owners: assets minus liabilities. It is the residual claim, in accounting terms.

Every asset was paid for by someone: by lenders and suppliers (liabilities) or by the owners (equity). So the two sides must be equal.

| Assets (what the company has) | Liabilities and equity (who paid for it) |
|---|---|
| Cash | Accounts payable (owed to suppliers) |
| Accounts receivable (owed by customers) | Short-term debt and accrued expenses |
| Inventory | Long-term debt |
| Property, plant and equipment (net of depreciation) | Lease liabilities |
| Intangible assets and goodwill | Shareholders' equity: share capital + retained earnings |

### Current items and working capital

The balance sheet separates short-term and long-term items. **Current assets** are expected to become cash, or be used, within one year: cash, receivables and inventory. **Current liabilities** fall due within one year: payables, accrued wages and the part of debt due this year.

**Working capital** = current assets − current liabilities. It is the money tied up in running the business day to day. A growing retailer must buy more inventory before it sells it, so its working capital grows and uses cash. A company whose current liabilities are larger than its current assets may have trouble paying its bills, unless, like many supermarkets, it collects cash from customers before it pays its suppliers.

### Book value is not market value

Most assets are recorded at **historical cost**: what the company paid, minus depreciation. Some financial assets are at fair value (today's market price). So the balance sheet does not show what the company is worth.

**Book value** of equity (total equity on the balance sheet) usually differs a lot from market capitalization. A software company's main assets, its code, its brand and its people, are mostly not on the balance sheet, because the costs to build them were expensed. So its market value can be many times its book value. A bank's assets are mostly loans and securities near market value, so its market value is often closer to its book value.

**Goodwill** appears when a company buys another company for more than the fair value of its identifiable net assets. The extra amount is recorded as goodwill. It is not depreciated under US GAAP or IFRS, but it is tested each year, and written down (impaired) if the acquisition has lost value. A large goodwill write-down tells you that the company paid too much.

---

## V. The Cash Flow Statement

### Operating, investing and financing

Profit is an opinion; cash is a fact, as an old accounting saying goes. The **cash flow statement** shows every movement of cash in the period, in three groups (CFA Institute 2026a):

```mermaid
flowchart TD
  C["Change in cash<br/>over the period"] --> O["Operating activities:<br/>cash from customers,<br/>paid to suppliers, staff,<br/>tax (and interest, US GAAP)"]
  C --> I["Investing activities:<br/>capital expenditure,<br/>buying or selling businesses<br/>and investments"]
  C --> F["Financing activities:<br/>borrowing and repaying debt,<br/>issuing or buying back shares,<br/>paying dividends"]
```

- **Operating activities** show cash from the main business.
- **Investing activities** show cash spent on, or received from, long-term assets. Capex is here.
- **Financing activities** show cash from and to lenders and owners.

A healthy, mature company usually has positive operating cash flow that pays for its investing and its financing outflows (debt repayment, dividends and buybacks). A young company may have negative operating cash flow and rely on financing inflows. Patterns tell a story.

### The indirect method

Most companies present operating cash flow with the **indirect method**. It starts from net income and adjusts it to cash:

1. Add back **non-cash** expenses, such as depreciation and amortization, and stock-based compensation.
2. Subtract increases in current assets (more receivables or inventory means cash is tied up) and add decreases.
3. Add increases in current liabilities (paying suppliers later keeps cash in) and subtract decreases.

The result is cash flow from operations. The indirect method is useful because it shows exactly why profit and cash differ. If net income rises year after year but operating cash flow does not, receivables or inventory are growing faster than sales. That can be a sign of weak sales or aggressive revenue recognition, which the planned primer on earnings quality explains.

### Free cash flow

**Free cash flow** is the cash that the business produces after it pays for the investment it needs to keep and grow its assets:

> free cash flow = cash flow from operations − capital expenditure

It is called "free" because the company can use it to repay debt, pay dividends, buy back shares or make acquisitions, without harming the business. Free cash flow is the basis of the discounted cash flow valuation that a later primer teaches. (That primer uses a more exact form, free cash flow to the firm, which also adjusts for interest.)

---

## VI. How the Statements Link

### Retained earnings and the statement of changes in equity

Net income belongs to the shareholders. The company pays part of it as dividends and keeps the rest. What it keeps is added to **retained earnings**, a part of shareholders' equity:

> ending retained earnings = beginning retained earnings + net income − dividends

The **statement of changes in equity** shows every change in equity over the period: net income, dividends, new shares issued, shares bought back, and some gains and losses that go directly to equity (other comprehensive income).

### The three statements articulate

The statements are not separate reports. They **articulate**: numbers from one flow into the others, so that each check confirms the others.

```mermaid
flowchart TD
  IS["Income statement:<br/>net income"] -->|"− dividends"| RE["Balance sheet:<br/>retained earnings"]
  IS -->|"start of the<br/>indirect method"| CF["Cash flow statement"]
  CF -->|"change in cash"| EC["Balance sheet:<br/>ending cash"]
  BS0["Balance sheet:<br/>start of year"] -->|"changes in working<br/>capital, PP&E, debt"| CF
```

- Net income flows to retained earnings on the balance sheet.
- Net income is also the first line of the operating section of the cash flow statement.
- The change in each balance sheet item (receivables, inventory, equipment, debt) appears as a cash flow.
- Beginning cash plus the period's change in cash equals the **ending cash** on the balance sheet.

Analysts use these links to build forecasting models. If the model's balance sheet does not balance, there is an error somewhere.

### A worked example

This **worked example** follows Harbor Coffee Co., an invented company, through one year. Numbers are in thousands of dollars.

**Income statement for the year:**

| Line | $000 |
|---|---|
| Revenue | 1,000 |
| Cost of goods sold | (400) |
| **Gross profit** | 600 |
| SG&A | (350) |
| Depreciation | (50) |
| **Operating income** | 200 |
| Interest expense | (20) |
| Pre-tax income | 180 |
| Income tax (25%) | (45) |
| **Net income** | 135 |

Harbor has 100,000 shares, so EPS = $135,000 ÷ 100,000 = $1.35. Gross margin is 60% and operating margin is 20%.

**During the year:** it spent 80 on new equipment (capex), repaid 50 of debt, and paid 35 of dividends. Customers owed it 20 more at year end (receivables up), inventory rose by 10, and it owed suppliers 15 more (payables up).

**Cash flow statement (indirect method):**

| Line | $000 |
|---|---|
| Net income | 135 |
| + Depreciation | 50 |
| − Increase in receivables | (20) |
| − Increase in inventory | (10) |
| + Increase in payables | 15 |
| **Cash from operations** | 170 |
| Capital expenditure | (80) |
| **Cash from investing** | (80) |
| Debt repaid | (50) |
| Dividends paid | (35) |
| **Cash from financing** | (85) |
| **Change in cash** | 5 |

Free cash flow = 170 − 80 = 90.

**Balance sheets, start and end of the year:**

| | Start | End | Why it changed |
|---|---|---|---|
| Cash | 100 | 105 | + 5 change in cash |
| Receivables | 50 | 70 | + 20 |
| Inventory | 60 | 70 | + 10 |
| Equipment (net) | 500 | 530 | + 80 capex − 50 depreciation |
| **Total assets** | 710 | 775 | |
| Payables | 40 | 55 | + 15 |
| Debt | 300 | 250 | − 50 repaid |
| Share capital | 200 | 200 | no new shares |
| Retained earnings | 170 | 270 | + 135 net income − 35 dividends |
| **Total liabilities and equity** | 710 | 775 | |

Both balance sheets balance, and every change is explained by the income statement or the cash flow statement. Note that net income was 135, but cash rose by only 5: the company invested, repaid debt and paid dividends. Profit and cash are different things, and you need all three statements to see why.

---

## VII. How an Analyst Reads Them

### A professional reading order

An experienced analyst does not start with the numbers. A common order, based on the CFA Institute's guide to equity research reports (CFA Institute 2026c), is:

```mermaid
flowchart TD
  A["1. Business description<br/>and risk factors"] --> B["2. MD&A: management's<br/>view of the year"]
  B --> C["3. The statements:<br/>income, balance sheet,<br/>cash flow"]
  C --> D["4. The notes: policies,<br/>debt, leases, segments"]
  D --> E["5. Compare: past years,<br/>peers, and cash vs profit"]
```

1. Read the business description and the **risk factors** section of the 10-K, to know what the company does and what management says can go wrong.
2. Read the MD&A for management's explanation.
3. Read the statements, and compute growth and margins over several years.
4. Read the notes for the important details: revenue policy, debt terms, leases, and **segment** data. A segment is a part of the business, such as a product line or region, that management reports on its own. Segment data shows which parts grow and which parts earn the profit.
5. Compare the results with past years and with competitors, and compare profit with cash flow.

Questions guide the reading: How does this company make money? Is profit turning into cash? Can it pay its debts? What changed, and why?

### Non-GAAP measures and EBITDA

Many companies also report **non-GAAP** measures: numbers that are not defined by the accounting rules, such as "adjusted earnings" or "adjusted EBITDA". **EBITDA** is earnings before interest, taxes, depreciation and amortization. Analysts use it to compare companies with different debt and asset ages.

Non-GAAP numbers can help when they remove truly one-off items. But management chooses the adjustments, and the adjustments almost always make the result look better. Common examples are excluding stock-based compensation (a real cost to shareholders) and excluding "restructuring" costs that happen every year. SEC rules require the company to show the nearest GAAP measure with equal prominence and a reconciliation between the two. A careful analyst reads the reconciliation and decides which adjustments to accept. Under IFRS 18, such management-defined performance measures will have to be explained in an audited note (IFRS Foundation 2024).

### US GAAP and IFRS differences

US GAAP and IFRS give the same result in most areas, but an analyst who compares a US company with a European one must know the main differences:

| Area | US GAAP | IFRS |
|---|---|---|
| Inventory cost method | **LIFO** (last in, first out) is allowed | LIFO is not allowed |
| Development costs | Usually expensed | Capitalized when strict tests are met |
| Interest paid, in the cash flow statement | Operating activities | A choice until 2027; financing under IFRS 18 for most companies |
| Income statement subtotals | Few required | Operating profit and set categories required from 2027 under **IFRS 18** |

**IFRS 18**, issued in April 2024 and effective for years that begin on or after 1 January 2027, replaces IAS 1. It requires all IFRS companies to sort income and expenses into operating, investing and financing categories, to show an operating profit subtotal, and to explain their management-defined performance measures (IFRS Foundation 2024). It is the largest change to how IFRS income statements look in decades. Analysts who compare years across 2026 and 2027 must allow for it.

---

## VIII. How We Know

- **The standards.** FASB's Accounting Standards Codification and the IASB's IFRS standards define every rule in this primer, such as revenue recognition (ASC 606, IFRS 15) and presentation (IFRS 18; IFRS Foundation 2024).
- **The profession's curriculum.** The CFA Program's Financial Statement Analysis readings set out how investment professionals read statements (CFA Institute 2026a, 2026b).
- **Regulators.** The SEC sets what US companies must file and publishes its guides for investors (SEC Investor.gov).
- **Research.** Academic studies, collected in texts such as Penman (2013), show that accounting numbers, especially cash flows and accruals, help explain share prices and future profits.
- **Limits.** Statements depend on estimates (useful lives, bad debts, fair values) and on management's choices. An audit reduces but does not remove the risk of error or fraud.

---

## IX. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Net income is the cash the company made." | Net income uses accrual accounting. Cash can be much higher or lower; the cash flow statement shows why. |
| "The balance sheet shows what the company is worth." | Most assets are at historical cost, and many valuable assets (brands, code, people) are not on it. Book value usually differs from market value. |
| "Depreciation is cash going out each year." | It is a non-cash expense. The cash went out when the asset was bought (capex). |
| "Revenue is the cash received from customers." | Revenue is recognized when goods or services are delivered, whatever the payment date. |
| "Adjusted earnings are the real earnings." | Management chooses the adjustments. Read the reconciliation to GAAP and decide for yourself. |
| "An audited company cannot be a fraud." | An audit gives reasonable, not absolute, assurance. Enron and Wirecard both had audited statements. |
| "Equity on the balance sheet is cash the company has." | Equity is assets minus liabilities. It is a claim, not a pile of cash. |

---

## X. Open Questions

- **Intangible assets.** More and more of a company's value is in software, data, brands and research, which are mostly expensed, not recorded as assets. Researchers such as Lev and Gu argue that this makes statements less useful. Whether the rules should change is debated.
- **Non-GAAP growth.** Adjusted measures are now used in most US earnings releases. How to make them comparable and honest is open; IFRS 18 is one answer.
- **Sustainability reporting.** New rules (the ISSB standards and the EU's CSRD) add climate and other data next to the financial statements. How much this data will matter to valuation is not yet known.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz equity-investing.financial-statements` to record how you did and schedule reviews.

1. [recall] What is the accounting equation?
   <details><summary>Answer</summary>

   Assets = liabilities + shareholders' equity.
   </details>

2. [explain] Why can a company report a profit and still run out of cash?
   <details><summary>Answer</summary>

   Accrual accounting records revenue when earned, not when paid. Cash can be tied up in receivables and inventory, or spent on capex, debt repayment and dividends, none of which are expenses.
   </details>

3. [apply] A company buys a $600,000 machine that will last 6 years. What are the effects in the year of purchase and in each later year?
   <details><summary>Answer</summary>

   Year of purchase: cash falls by $600,000 and a $600,000 asset appears (capex in investing cash flow). No expense. Each year after: $100,000 depreciation expense, and the asset's carrying value falls by $100,000.
   </details>

4. [apply] Net income is $50 million, depreciation $10 million, receivables rose $8 million, payables rose $3 million, and capex was $20 million. What are cash from operations and free cash flow?
   <details><summary>Answer</summary>

   Cash from operations = 50 + 10 − 8 + 3 = $55 million. Free cash flow = 55 − 20 = $35 million.
   </details>

5. [recall] In which section of the cash flow statement are dividends paid, under US GAAP?
   <details><summary>Answer</summary>

   Financing activities.
   </details>

6. [explain] Why is diluted EPS equal to or lower than basic EPS?
   <details><summary>Answer</summary>

   It counts options, restricted stock units and convertibles as if they had become shares, which adds shares and spreads the same net income over more of them.
   </details>

7. [misconception] "This company has $5 billion of shareholders' equity, so it has $5 billion it could pay to shareholders." What is wrong?
   <details><summary>Answer</summary>

   Equity is assets minus liabilities, an accounting claim. The assets may be equipment, inventory or goodwill, not cash, and they are mostly at historical cost.
   </details>

8. [apply] Retained earnings were $300 at the start of the year. Net income was $80 and dividends were $30. What are retained earnings at the end?
   <details><summary>Answer</summary>

   300 + 80 − 30 = $350.
   </details>

---

## Key References

- **CFA Institute (2026a).** *Introduction to Financial Statement Analysis*. CFA Program Level I refresher reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **CFA Institute (2026b).** *Analyzing Income Statements*; *Analyzing Balance Sheets*; *Analyzing Statements of Cash Flows*. CFA Program Level I readings, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **CFA Institute (2026c).** *Equity Research Report Essentials*. CFA Institute Research Challenge, accessed 2026. https://www.cfainstitute.org/-/media/documents/support/research-challenge/challenge/rc-equity-research-report-essentials.pdf
- **Penman, S.** *Financial Statement Analysis and Security Valuation*, 5th ed. McGraw Hill, 2013.
- **SEC Investor.gov.** "Beginners' Guide to Financial Statements". US Securities and Exchange Commission, accessed 2026. https://www.investor.gov/introduction-investing/getting-started/researching-investments/beginners-guide-financial-statements
- **IFRS Foundation (2024).** "New IFRS Accounting Standard will aid investor analysis of companies' financial performance" (IFRS 18 issued). 9 April 2024. https://www.ifrs.org/news-and-events/news/2024/04/new-ifrs-accounting-standard-will-aid-investor-analysis-of-companies-financial-performance/
- **FASB.** *ASC 606: Revenue from Contracts with Customers*. Financial Accounting Standards Board, 2014. https://www.fasb.org/
- **Lev, B. and Gu, F.** *The End of Accounting and the Path Forward for Investors and Managers*. Wiley, 2016.

---

## Glossary

| Term | Definition |
|------|------------|
| **Financial statements** | A company's formal report of its performance and position. |
| **GAAP** | US generally accepted accounting principles, set by FASB. |
| **IFRS** | International accounting standards set by the IASB, used in most countries outside the US. |
| **Notes** | The detailed explanations that come with the statements. |
| **MD&A** | Management's discussion and analysis of the results, in the 10-K and 10-Q. |
| **Unqualified opinion** | An auditor's clean opinion that the statements are fair. |
| **Accrual accounting** | Recording revenue when earned and expenses when incurred, not when cash moves. |
| **Revenue recognition** | The rule for when revenue is recorded: when goods or services are delivered. |
| **Depreciation** | Spreading the cost of a long-lived asset over its useful life. |
| **Capital expenditure** | Cash spent on long-lived assets (capex). |
| **Income statement** | The report of revenue, costs and profit over a period. |
| **Gross profit** | Revenue minus cost of goods sold. |
| **Operating income** | Gross profit minus operating expenses; profit from the business before interest and tax. |
| **Net income** | Profit after all expenses, interest and tax; it belongs to shareholders. |
| **Earnings per share** | Net income for common shareholders ÷ weighted average shares. |
| **Balance sheet** | The report of assets, liabilities and equity at one date. |
| **Shareholders' equity** | Assets minus liabilities: the owners' residual claim. |
| **Working capital** | Current assets minus current liabilities. |
| **Book value** | Shareholders' equity as shown on the balance sheet. |
| **Goodwill** | The amount paid for an acquisition above the fair value of its net assets. |
| **Cash flow statement** | The report of cash in and out over a period: operating, investing, financing. |
| **Indirect method** | Starting from net income and adjusting for non-cash items and working capital to get operating cash flow. |
| **Free cash flow** | Cash from operations minus capital expenditure. |
| **Retained earnings** | Past net income kept in the company, not paid as dividends. |
| **Non-GAAP** | A measure not defined by the accounting rules, such as adjusted earnings. |
