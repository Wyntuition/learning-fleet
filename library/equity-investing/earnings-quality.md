---
type: concept-primer
title: Earnings Quality and Accounting Red Flags
status: stable
node: equity-investing.earnings-quality
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/earnings-quality.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Earnings Quality and Accounting Red Flags

Reported earnings are not a fact like a bank balance. They come from hundreds of choices and estimates: when to count a sale, how long a machine will last, how many customers will not pay, which costs are "one-off." Most of these choices are honest, but they leave room for managers to make results look better or smoother than the business really is, and at the far end lie frauds such as Enron, WorldCom and Wirecard. An analyst who takes earnings at face value will sooner or later be fooled. This primer explains what earnings quality means, why cash matters, how revenue and expenses can be shaped, how to read non-GAAP measures, where debt can hide, and the screens and warning signs professionals use.

This primer teaches. It is not investment advice. A red flag is a reason to look harder, not proof of wrongdoing.

Sister primers: [Reading Financial Statements](financial-statements.md), [Financial Ratios and Analysis](ratio-analysis.md), [The Analyst's Workflow](analyst-workflow.md), [Dividend and Residual Income Models](dividend-and-residual-income.md)

---

## I. What Quality Means

### A spectrum, from sound to fraud

**Earnings quality** has two parts: whether the reported numbers follow the accounting rules faithfully, and whether the earnings are sustainable, likely to recur and backed by cash. The CFA Institute describes a spectrum (CFA Institute 2026):

```mermaid
flowchart TD
  A["High quality: rules followed, decision-useful, sustainable earnings"] --> B["Rules followed, but earnings low quality: not sustainable or not cash-backed"]
  B --> C["Rules followed, but biased choices: aggressive or conservative"]
  C --> D["Within the rules but managed: timing of transactions, smoothing"]
  D --> E["Departs from the rules: misstatement"]
  E --> F["Fraud: fictitious transactions or hidden losses"]
```

Biased choices go both ways. Aggressive accounting raises current profit; conservative accounting lowers it now, often to make future periods look better.

When a company must correct past statements because they were materially wrong, it issues a **restatement**. Restatements, especially ones that reduce earnings, are among the strongest signs that reported numbers could not be trusted.

---

## II. Cash and Accruals

### Why cash backs good earnings

Profit under accrual accounting records revenue when earned and costs when incurred, not when cash moves. The difference between net income and cash flow is made of **accruals**: changes in receivables, inventory, payables, deferred items and non-cash charges. Accruals are necessary, but they depend on estimates, so they are where most manipulation happens.

A simple first check is **cash conversion**: operating cash flow divided by net income. Over several years, a healthy company usually converts at or above 1, because depreciation is added back.

Worked example: two companies each report net income of $100 million.

| | Company A | Company B |
|---|---|---|
| Net income | $100M | $100M |
| Operating cash flow | $130M | $40M |
| Cash conversion | 1.3 | 0.4 |
| Reading | Profit backed by cash | Profit sitting in receivables, inventory or estimates |

A broader measure is the **accruals ratio**, which scales accruals by the company's net operating assets (operating assets minus operating liabilities):

- Balance sheet version: (net operating assets at the end − at the start) ÷ average net operating assets.
- Cash flow version: (net income − operating cash flow − investing cash flow) ÷ average net operating assets.

Worked example: net operating assets rose from $800 million to $1,000 million, so the balance sheet accruals ratio is 200 ÷ 900 = 22%. Net income was $150 million, operating cash flow $60 million and investing cash flow −$40 million, so the cash flow version is (150 − 60 + 40) ÷ 900 = 14%. Both are high: much of profit is building up as assets, not cash.

Sloan (1996) found that companies with high accruals tended to have lower future earnings and lower stock returns, because investors did not see that accrual-based profit is less likely to last.

---

## III. Revenue

### Pulling sales forward

Revenue is the largest number in the income statement and the most common area of misstatement. Under **revenue recognition** rules (ASC 606 in US GAAP, IFRS 15 elsewhere, both in force since 2018), a company records revenue when it transfers control of goods or services to a customer, in five steps: identify the contract, identify the separate promises, set the price, split the price among the promises, and recognize revenue as each is met.

Ways to pull revenue forward include:

- **Channel stuffing**: shipping more goods to distributors than they can sell, often with generous return rights or extended payment terms, to book sales early.
- Bill-and-hold: billing a customer for goods the company still holds. It is allowed only under strict conditions.
- Recognizing long-term contract revenue too fast, or booking multi-year deals up front.
- Round-tripping: selling to a party that buys back or pays with the company's own money.

The main warning sign is receivables growing faster than sales, which raises **days sales outstanding** (DSO): receivables ÷ revenue × 365.

Worked example: last year, revenue was $1,000 million and receivables $123 million, so DSO was 45 days. This year, revenue rose 10% to $1,100 million but receivables rose 40% to $173 million, so DSO jumped to 57 days. Customers may be paying more slowly, or the sales may not be real.

---

## IV. Expenses and One-off Items

### Shifting costs between periods

- A **capitalized cost** is recorded as an asset and expensed over time, instead of all at once. Capitalizing software development, customer acquisition costs or maintenance raises profit now. It also raises operating cash flow, because the spending moves to investing cash flow. WorldCom capitalized billions of dollars of ordinary network costs, which it revealed in 2002.
- Changing estimates: longer depreciation lives, lower bad debt allowances, or higher assumed pension returns all lift profit without any change in the business. Changes are disclosed in the notes.
- A **cookie-jar reserve**: over-reserving in good years (setting aside too much for returns, warranties or bad debts) and releasing it in bad years to smooth earnings.
- A **big bath**: taking very large write-offs in one bad year, often when a new chief executive arrives, so that later years look better by comparison.

Watch for "non-recurring" restructuring charges that recur every year; they are a cost of doing business.

### Non-GAAP measures

Many companies highlight a **non-GAAP measure**, such as adjusted earnings or adjusted EBITDA, that leaves out some costs. These can help show the core business, but they often exclude real, recurring costs such as stock-based compensation, restructuring, or acquisition amortization.

SEC rules (Regulation G and Item 10(e) of Regulation S-K, since 2003) require companies to reconcile each non-GAAP measure to the nearest GAAP measure, and to present the GAAP measure with equal or greater prominence. The SEC staff has said a measure can be misleading if it excludes normal, recurring cash operating expenses (SEC 2022).

A practical test: compare adjusted and GAAP earnings over five years. If the gap is large and growing, and the "adjustments" recur, the adjusted figure is not a fair picture.

---

## V. Balance Sheet and Cash Flow

### Hidden debt and flattered cash flow

- **Off-balance-sheet financing** keeps obligations off the balance sheet. Enron used special purpose entities to hide debt and losses until it collapsed in 2001. Rules have tightened: since 2019, US GAAP (ASC 842) puts most leases on the balance sheet, and consolidation rules were rewritten after Enron.
- **Supplier finance**: a bank pays a company's suppliers early, and the company pays the bank later. Payables stay high and operating cash flow looks better, though the arrangement works like debt. Since 2023, US GAAP requires companies to disclose these programs (ASU 2022-04).
- Selling receivables (factoring) brings cash in early and can make operating cash flow look stronger than the business.
- Classification choices: putting items in investing rather than operating cash flow, or treating interest received as operating.

A rule of thumb: if operating cash flow improves while payables days rise sharply, or receivables fall because they were sold, ask how much of the cash flow will repeat.

---

## VI. Finding Red Flags

### Screens and warning signs

The **Beneish M-score** (Beneish 1999) combines eight ratios, such as growth in receivables relative to sales, falling gross margins, rising accruals and sales growth, into one score. In Beneish's sample, a score above about −1.78 signaled a higher chance that a company was manipulating earnings. It flags companies for closer study; it does not prove manipulation.

Analysts also read beyond the numbers:

- The auditor's report. Since 2019 for large companies, US auditors describe **critical audit matters**: areas that needed especially hard judgment, such as revenue on complex contracts or goodwill. A change of auditor, or an auditor resigning, is a serious warning.
- The notes: changes in accounting policies or estimates, related-party transactions, customer concentration, and large or growing "other" items.
- Governance: a dominant chief executive, a weak or unindependent board, pay tied closely to short-term earnings, or the departure of a chief financial officer.
- Results that are too smooth, or that always beat forecasts by a penny.

```mermaid
flowchart TD
  A["Run screens: cash conversion, accruals, DSO, M-score"] --> B["Read notes: policy changes, estimates, related parties"]
  B --> C["Read the auditor's report and critical audit matters"]
  C --> D["Check governance, insider selling and management changes"]
  D --> E{"Red flags confirmed?"}
  E -- "No" --> F["Use reported numbers with normal care"]
  E -- "Yes" --> G["Adjust the numbers, lower confidence, or avoid the stock"]
```

Recent frauds show the value of checking cash directly. In 2020, Wirecard admitted that €1.9 billion of cash it reported probably did not exist, and Luckin Coffee admitted that a large part of its 2019 sales had been fabricated.

---

## VII. How We Know

- Research such as Sloan (1996) and Beneish (1999) uses large samples of companies to link accruals and ratios to later earnings, returns and enforcement actions.
- The SEC publishes accounting enforcement releases, and studies of these cases show which accounts are most often manipulated: revenue first, then expenses and reserves.
- Restatement databases, such as those from Audit Analytics, track how often and why companies correct their statements.

---

## VIII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Audited statements can't be misleading." | Audits give reasonable, not absolute, assurance; legal choices can still mislead. |
| "Rising profit means a business is improving." | Profit can rise from estimate changes or accruals while cash falls. |
| "Adjusted earnings show the real business." | They often exclude recurring costs such as stock compensation. |
| "Strong operating cash flow is always good news." | It can be flattered by supplier finance, factoring or capitalizing costs. |
| "A high M-score proves fraud." | It flags a higher chance of manipulation for closer study. |
| "Conservative accounting is always safe." | Over-reserving can be used to smooth or inflate later results. |

---

## IX. Open Questions

- **Non-GAAP growth.** Adjusted measures have spread and grown further from GAAP. Whether rules should limit them more is debated.
- **Intangible-heavy companies.** Accounting expenses most spending on software, brands and research, so GAAP earnings may understate the value of such companies; how to adjust is unsettled.
- **Detecting fraud early.** Text analysis and AI tools promise earlier detection of manipulation, but whether they beat careful analysts is not yet clear.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz equity-investing.earnings-quality` to record how you did and schedule reviews.

1. [recall] What two things does earnings quality cover?
   <details><summary>Answer</summary>

   Whether the numbers follow the accounting rules faithfully, and whether the earnings are sustainable and backed by cash.
   </details>

2. [apply] Net income is $80 million and operating cash flow is $30 million, for the third year in a row. What does this suggest?
   <details><summary>Answer</summary>

   Cash conversion of about 0.4: much profit is in accruals such as receivables, inventory or estimates, so earnings quality may be low.
   </details>

3. [apply] Net operating assets rose from $500 million to $700 million. What is the balance sheet accruals ratio?
   <details><summary>Answer</summary>

   200 ÷ 600 = 33%.
   </details>

4. [apply] Revenue is flat at $2 billion, but receivables rose from $250 million to $350 million. What happened to DSO?
   <details><summary>Answer</summary>

   It rose from about 46 days to about 64 days (250 ÷ 2,000 × 365 and 350 ÷ 2,000 × 365), a warning sign.
   </details>

5. [explain] Why does capitalizing a cost raise both profit and operating cash flow?
   <details><summary>Answer</summary>

   Profit rises because the cost is spread over future years. Operating cash flow rises because the spending is counted in investing cash flow instead.
   </details>

6. [recall] What do SEC rules require when a company presents a non-GAAP measure?
   <details><summary>Answer</summary>

   A reconciliation to the nearest GAAP measure, with the GAAP measure given equal or greater prominence.
   </details>

7. [explain] How can supplier finance flatter operating cash flow?
   <details><summary>Answer</summary>

   A bank pays suppliers and the company pays the bank later, so payables stay high and operating cash flow looks better, though the arrangement works like debt.
   </details>

8. [misconception] "The company's adjusted EBITDA has grown every year, so its earnings quality is high." What is wrong?
   <details><summary>Answer</summary>

   Adjusted EBITDA excludes many costs. Quality depends on GAAP results, cash conversion and whether the adjustments recur.
   </details>

---

## Key References

- **CFA Institute (2026).** *Financial Reporting Quality* (Level I) and *Evaluating Quality of Financial Reports* (Level II). CFA Program readings, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **Sloan, R.** "Do Stock Prices Fully Reflect Information in Accruals and Cash Flows about Future Earnings?" *The Accounting Review* 71(3), 289–315, 1996. https://www.jstor.org/stable/248290
- **Beneish, M.** "The Detection of Earnings Manipulation." *Financial Analysts Journal* 55(5), 24–36, 1999. https://doi.org/10.2469/faj.v55.n5.2296
- **SEC (2022).** "Non-GAAP Financial Measures: Compliance and Disclosure Interpretations." Updated December 2022. https://www.sec.gov/rules-regulations/staff-guidance/compliance-disclosure-interpretations/non-gaap-financial-measures
- **PCAOB (2017).** AS 3101, "The Auditor's Report on an Audit of Financial Statements When the Auditor Expresses an Unqualified Opinion." https://pcaobus.org/oversight/standards/auditing-standards/details/AS3101
- **FASB (2022).** ASU 2022-04, "Liabilities—Supplier Finance Programs (Subtopic 405-50): Disclosure of Supplier Finance Program Obligations." September 2022.

---

## Glossary

| Term | Definition |
|------|------------|
| **Earnings quality** | How faithful, sustainable and cash-backed reported earnings are. |
| **Restatement** | A correction of previously issued financial statements. |
| **Accrual** | A difference between recorded profit and cash flow from timing or estimates. |
| **Cash conversion** | Operating cash flow divided by net income. |
| **Accruals ratio** | Accruals scaled by average net operating assets. |
| **Revenue recognition** | The rules for when and how much revenue to record. |
| **Channel stuffing** | Shipping excess goods to distributors to book sales early. |
| **Days sales outstanding** | Receivables ÷ revenue × 365: how long customers take to pay. |
| **Capitalized cost** | A cost recorded as an asset and expensed over time. |
| **Cookie-jar reserve** | An excess reserve released later to smooth earnings. |
| **Big bath** | Very large write-offs in one bad year to flatter later years. |
| **Non-GAAP measure** | A performance measure that departs from GAAP, such as adjusted EBITDA. |
| **Off-balance-sheet financing** | Obligations kept off the balance sheet. |
| **Supplier finance** | A bank pays suppliers early and the company repays later. |
| **Beneish M-score** | An eight-ratio screen for earnings manipulation. |
| **Critical audit matter** | An area of especially hard audit judgment described in the auditor's report. |
