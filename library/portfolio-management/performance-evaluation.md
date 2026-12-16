---
type: concept-primer
title: Performance Measurement, Attribution and GIPS
status: stable
node: portfolio-management.performance-evaluation
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/performance-evaluation.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Performance Measurement, Attribution and GIPS

After a portfolio is built, someone must ask: how did it do, why, and was it skill or luck? Clients, pension boards and regulators all need fair answers, and managers have every reason to present their results in the best light. Performance evaluation is the discipline that gives honest answers. This primer explains how returns are measured, what makes a good benchmark, the main risk-adjusted measures, how attribution splits a manager's result into its sources, how hard it is to tell skill from luck, and the standards for presenting performance: GIPS and the SEC Marketing Rule.

This primer teaches. It is not investment advice. The fund figures in the examples are made up for teaching.

Sister primers: [Return, Risk and the Time Value of Money](../equity-investing/return-and-risk.md), [Clients, Objectives and the Investment Policy Statement](investment-policy.md), [Asset Allocation](asset-allocation.md)

---

## I. What Performance Evaluation Is

### Measurement, attribution and appraisal

Performance evaluation has three parts (CFA Institute 2026a):

```mermaid
flowchart TD
  A["Measurement: what was the return?"] --> B["Attribution: where did the return come from?"]
  B --> C["Appraisal: was it skill, and was it worth the risk and fees?"]
  C --> D["Decision: keep, change or replace the manager or strategy"]
```

1. **Performance measurement** calculates the return and risk.
2. **Attribution** explains the return: which decisions added or lost value compared with the benchmark.
3. **Appraisal** judges whether the result shows skill, after adjusting for risk, and whether it was worth the fees.

The CFA Institute's Certificate in Investment Performance Measurement (CIPM) is the professional qualification for this work.

---

## II. Measuring Return

### Time-weighted returns and fees

When a client adds or withdraws money, there are two ways to measure a return (see the Return, Risk and the Time Value of Money primer):

- The **time-weighted return** links the returns of each period between cash flows, so the size and timing of the client's cash flows do not affect it.
- The **money-weighted return** is the internal rate of return of the client's actual cash flows, so timing matters.

Managers are judged by time-weighted returns, because the client, not the manager, decides when money comes in and goes out. To be accurate, the portfolio must be valued at each large cash flow. The GIPS standards require valuations at least monthly and on the date of any large cash flow. The money-weighted return is still the right measure of the client's own experience, and it is the standard for private equity, where the manager does control when money is called and returned.

Returns are shown gross of fees (before the management fee) and **net of fees** (after it). A client receives the net return, so net returns are what matter for the client. Gross returns are useful for comparing managers who charge different fees.

---

## III. Benchmarks

### What makes a good benchmark

A return means little alone. A **benchmark** is the standard it is compared with. A valid benchmark should be (CFA Institute 2026a):

- **Specified in advance**: chosen before the period starts, not after.
- **Appropriate**: matching the manager's style and universe; a small-company manager is not judged against a large-company index.
- **Measurable**: its return can be calculated often.
- **Unambiguous**: its holdings and weights are clearly known.
- **Reflective of the manager's current views**: the manager knows and can form views on its holdings.
- **Owned**: the manager accepts it as the right standard.
- **Investable**: a client could hold it instead, for example through an index fund.

Common benchmarks are broad market indexes (such as the S&P 500), style indexes (such as a value or growth index), custom blends (such as 60% of a share index and 40% of a bond index for a balanced fund) and, for pension funds, the liabilities.

A **peer group**, the median of similar managers, is widely used but fails several tests. It is not investable, its members are not known in advance, and it suffers from survivorship bias: managers who did badly close their funds and drop out, which makes the median look better than it was.

---

## IV. Risk-Adjusted Measures

### Sharpe, Treynor and Jensen's alpha

A higher return may just come from taking more risk. Risk-adjusted measures correct for that (Bacon 2023).

**Worked example.** Over one year, the risk-free rate was 3%.

| | Fund A | Benchmark |
|---|---|---|
| Return | 10% | 8% |
| Standard deviation | 15% | 14% |
| **Beta** (sensitivity to the market) | 1.1 | 1.0 |

1. **Sharpe ratio** = (return − risk-free) ÷ standard deviation. Fund A: (10 − 3) ÷ 15 = 0.47. Benchmark: (8 − 3) ÷ 14 = 0.36. Fund A earned more excess return per unit of total risk.
2. **Treynor ratio** = (return − risk-free) ÷ beta. Fund A: 7 ÷ 1.1 = 6.4. Benchmark: 5 ÷ 1.0 = 5.0. It uses only market risk, so it suits a fund that is one part of a diversified portfolio.
3. **Jensen's alpha** = actual return − the return the CAPM predicts for its beta. Predicted: 3 + 1.1 × (8 − 3) = 8.5%. Alpha = 10 − 8.5 = 1.5%. The fund beat what its market risk alone would explain.

| Measure | Risk used | Best for |
|---|---|---|
| Sharpe ratio | Total risk (standard deviation) | A portfolio that is the client's whole wealth |
| Treynor ratio | Market risk (beta) | One part of a diversified portfolio |
| Jensen's alpha | Market risk (beta) | Return above what market exposure explains |
| Information ratio | Active risk (tracking error) | Judging an active manager against a benchmark |

### Active return and the information ratio

**Active return** is the portfolio's return minus the benchmark's: 10% − 8% = 2% for Fund A. **Tracking error** is the standard deviation of active return: how much the portfolio's return differs from the benchmark's from period to period. An index fund has a tracking error near zero; a concentrated active fund may have 5–10%.

The **information ratio** = active return ÷ tracking error. If Fund A's tracking error was 4%, its information ratio is 2 ÷ 4 = 0.5. It measures how much extra return the manager earned for each unit of risk taken away from the benchmark. It is the main measure of active skill. An information ratio of 0.5 sustained over many years is considered very good.

### Downside measures

Investors fear losses more than they like gains, so some measures focus on the downside:

- The **Sortino ratio** is like the Sharpe ratio but divides by downside deviation, which counts only returns below a target.
- **Maximum drawdown** is the largest fall from a peak to a later low. The S&P 500's drawdown from October 2007 to March 2009 was about 57%. A client who cannot bear a large drawdown may sell at the bottom.

---

## V. Attribution

### Allocation and selection

Attribution explains where active return came from. The most common method, from Brinson and colleagues, splits it into three effects (Brinson and Fachler 1985; Brinson, Hood and Beebower 1986):

- The **allocation effect**: value from holding more or less of each sector or asset class than the benchmark.
- The **selection effect**: value from choosing better or worse securities within each sector.
- The **interaction effect**: the joint effect of the two.

**Worked example.** A balanced fund and its benchmark hold shares and bonds:

| | Benchmark weight | Benchmark return | Fund weight | Fund return |
|---|---|---|---|---|
| Shares | 70% | 10% | 80% | 12% |
| Bonds | 30% | 4% | 20% | 3% |
| Total | | 8.2% | | 10.2% |

Active return = 10.2% − 8.2% = 2.0%. Split:

1. Allocation = (fund weight − benchmark weight) × (sector benchmark return − total benchmark return). Shares: 0.10 × (10 − 8.2) = 0.18. Bonds: −0.10 × (4 − 8.2) = 0.42. Total 0.60%. Overweighting the sector that beat the benchmark added value.
2. Selection = benchmark weight × (fund sector return − benchmark sector return). Shares: 0.70 × 2 = 1.40. Bonds: 0.30 × (−1) = −0.30. Total 1.10%. The share picks were good; the bond picks lagged.
3. Interaction = (fund weight − benchmark weight) × (fund sector return − benchmark sector return). Shares: 0.10 × 2 = 0.20. Bonds: −0.10 × −1 = 0.10. Total 0.30%.

0.60 + 1.10 + 0.30 = 2.00%, the whole active return. The client now knows that the manager's security selection in shares was the largest source of value. Other methods attribute returns to factors (value, size, momentum) or, for bonds, to yield curve and credit spread changes.

---

## VI. Skill or Luck

### What the evidence shows

Most active managers do not beat their benchmarks after fees. S&P's SPIVA scorecards compare active funds with indexes every half year. In 2025, 79% of actively managed US large-company share funds returned less than the S&P 500 (S&P Dow Jones Indices 2026). Over periods of 10 years or more, the share that falls short is usually higher, often around 85–90%.

**Persistence** is the question of whether past winners keep winning. S&P's persistence scorecards find that few top-quarter funds stay in the top quarter for several years in a row, often fewer than would be expected by chance. Studies of mutual funds since the 1960s reach a similar result: after fees, there is little evidence of persistent skill among the average fund, though a small number of managers do seem to have it (Carhart 1997; Fama and French 2010).

Proving skill takes time. With an information ratio of 0.5, a manager needs about 16 years of results before the result is statistically clear (two standard errors), because the t-statistic is roughly the information ratio times the square root of the number of years: 0.5 × √16 = 2. Most clients judge managers over three years or less.

---

## VII. Presenting Performance

### The GIPS standards

Managers choose what to show, so performance claims can mislead: showing only the best accounts, the best periods, or results of funds that were later closed. The **GIPS** (Global Investment Performance Standards), created by the CFA Institute and first published in 1999, are voluntary, global standards for fair and full presentation of performance. The 2020 edition took effect on 1 January 2020. In 2019, more than 1,700 organizations claimed compliance (CFA Institute 2019, 2020). Key rules:

- Compliance is firm-wide: a firm cannot claim GIPS compliance for only some of its products.
- Every actual, fee-paying, discretionary portfolio must be in at least one **composite**, a group of portfolios managed to the same strategy. This stops firms from showing only their best accounts.
- Firms must show at least five years of GIPS-compliant history (or since inception), building to ten.
- Presentations must show composite returns, benchmark returns, measures of dispersion and risk, and the number of portfolios and assets.
- A firm may hire an independent **verification** firm to test that its policies and procedures meet GIPS firm-wide.

### The SEC Marketing Rule

In the US, the SEC's **Marketing Rule** for registered investment advisers was adopted in 2020, and advisers had to comply from November 2022 (SEC 2020). For performance in advertisements it requires, among other things:

- Net-of-fee performance must be shown whenever gross performance is shown, with equal prominence.
- Performance of a portfolio must be shown for 1-, 5- and 10-year periods (or since inception, if shorter).
- Hypothetical performance, such as back-tests, may be shown only with policies that make sure it suits the audience.
- No cherry-picking: related portfolios with similar strategies must be included.

FINRA has its own rules for broker-dealer communications, covered in the Communications with the Public primer.

---

## VIII. How We Know

- Return and risk calculations are standard formulas, defined in GIPS and in textbooks, so any two professionals should get the same number from the same data.
- Evidence on active management comes from large databases of fund returns, such as CRSP's survivorship-bias-free mutual fund database, used in SPIVA and academic studies.
- Survivorship bias is the main trap: databases that leave out closed funds make the average fund look better. SPIVA adjusts for it by counting funds that closed or merged.
- Statistics limits what we can know: short records cannot separate skill from luck, and the benchmark choice can change the answer.

---

## IX. Common Misconceptions

| Misconception | What is true |
|---|---|
| "The fund beat its benchmark, so the manager is skilled." | It may be luck or extra risk. Adjust for risk, and look at many years. |
| "Last year's top fund is the best choice for next year." | Persistence of top performance is weak. Past returns are a poor guide to future ones. |
| "Beating the peer-group median is a good test." | Peer groups are not investable and are biased upward by funds that closed. |
| "Gross returns show what I earned." | Clients earn net returns, after fees. |
| "GIPS compliance means the manager is good." | GIPS is about honest presentation, not about skill. |
| "A high Sharpe ratio means low risk." | It means high return per unit of risk. The fund may still be very volatile. |

---

## X. Open Questions

- **Benchmarks for private and alternative assets.** Private equity and hedge funds have no investable index of the same assets, so fair comparison is hard and debated.
- **Factor or skill?** Much of what looked like manager skill is now explained by exposure to factors such as value and momentum, which can be bought cheaply. How much "alpha" is left is argued.
- **Fees and luck.** With most funds trailing their benchmark, whether investors should pay for active management at all, and for which asset classes, remains contested.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz portfolio-management.performance-evaluation` to record how you did and schedule reviews.

1. [recall] What are the three parts of performance evaluation?
   <details><summary>Answer</summary>

   Measurement (the return and risk), attribution (where the return came from) and appraisal (whether it shows skill after risk and fees).
   </details>

2. [explain] Why are managers judged on time-weighted rather than money-weighted returns?
   <details><summary>Answer</summary>

   The client controls when money comes in and goes out. The time-weighted return removes the effect of those cash flows.
   </details>

3. [explain] Why is a peer-group median a weak benchmark?
   <details><summary>Answer</summary>

   It is not investable, its members are not known in advance, and survivorship bias pushes it up as poor funds close.
   </details>

4. [apply] A fund returned 12% with a standard deviation of 18% and a beta of 1.2. The risk-free rate was 2% and the market returned 9%. Find its Sharpe ratio and Jensen's alpha.
   <details><summary>Answer</summary>

   Sharpe = (12 − 2) ÷ 18 = 0.56. CAPM return = 2 + 1.2 × (9 − 2) = 10.4%. Alpha = 12 − 10.4 = 1.6%.
   </details>

5. [apply] A manager's active return is 1.5% a year with a tracking error of 5%. What is the information ratio?
   <details><summary>Answer</summary>

   1.5 ÷ 5 = 0.3.
   </details>

6. [apply] A fund holds 50% shares (benchmark 40%). Shares returned 10% in the benchmark, and the whole benchmark returned 6%. What is the allocation effect for shares?
   <details><summary>Answer</summary>

   (0.50 − 0.40) × (10 − 6) = 0.40%.
   </details>

7. [recall] Why must every fee-paying discretionary portfolio be in a composite under GIPS?
   <details><summary>Answer</summary>

   So the firm cannot show only its best accounts. Composites include all portfolios run to a strategy.
   </details>

8. [misconception] "This manager is GIPS-compliant, so they will beat the market." What is wrong?
   <details><summary>Answer</summary>

   GIPS is about fair and full presentation of results, not about skill. A compliant manager may still underperform.
   </details>

---

## Key References

- **CFA Institute (2026a).** *Portfolio Performance Evaluation* and the CIPM curriculum. 2026. https://www.cfainstitute.org/programs/cipm
- **CFA Institute (2020).** *Global Investment Performance Standards (GIPS) for Firms*, 2020 edition. https://www.gipsstandards.org/
- **CFA Institute (2019).** "CFA Institute Releases 2020 Global Investment Performance Standards." Press release, July 2019. https://www.cfainstitute.org/about/press-room/2019/cfa-institute-releases-2020-global-investment-performance-standards
- **Bacon, C.** *Practical Portfolio Performance Measurement and Attribution*, 3rd ed. Wiley, 2023.
- **Brinson, G. and Fachler, N.** "Measuring Non-US Equity Portfolio Performance." *Journal of Portfolio Management* 11(3), 73–76, 1985. https://doi.org/10.3905/jpm.1985.409005
- **Brinson, G., Hood, L. and Beebower, G.** "Determinants of Portfolio Performance." *Financial Analysts Journal* 42(4), 39–44, 1986. https://doi.org/10.2469/faj.v42.n4.39
- **Carhart, M.** "On Persistence in Mutual Fund Performance." *Journal of Finance* 52(1), 57–82, 1997. https://doi.org/10.1111/j.1540-6261.1997.tb03808.x
- **Fama, E. and French, K.** "Luck versus Skill in the Cross-Section of Mutual Fund Returns." *Journal of Finance* 65(5), 1915–1947, 2010. https://doi.org/10.1111/j.1540-6261.2010.01598.x
- **S&P Dow Jones Indices (2026).** *SPIVA U.S. Scorecard, Year-End 2025*. https://www.spglobal.com/spdji/en/spiva/article/spiva-us-year-end-2025/
- **SEC (2020).** "Investment Adviser Marketing." Final rule, Release No. IA-5653, December 2020. https://www.sec.gov/rules-regulations/2020/12/investment-adviser-marketing

---

## Glossary

| Term | Definition |
|------|------------|
| **Performance measurement** | Calculating a portfolio's return and risk. |
| **Attribution** | Explaining where active return came from. |
| **Appraisal** | Judging whether results show skill after risk and fees. |
| **Time-weighted return** | A return that removes the effect of client cash flows; used to judge managers. |
| **Money-weighted return** | The internal rate of return of actual cash flows; the client's experience. |
| **Net of fees** | Return after the management fee. |
| **Benchmark** | The standard a portfolio's return is compared with. |
| **Peer group** | A group of similar managers used for comparison; not investable. |
| **Beta** | A portfolio's sensitivity to market moves. |
| **Sharpe ratio** | Excess return ÷ standard deviation. |
| **Treynor ratio** | Excess return ÷ beta. |
| **Jensen's alpha** | Return above what the CAPM predicts for the portfolio's beta. |
| **Active return** | Portfolio return minus benchmark return. |
| **Tracking error** | The standard deviation of active return. |
| **Information ratio** | Active return ÷ tracking error. |
| **Sortino ratio** | Excess return ÷ downside deviation. |
| **Maximum drawdown** | The largest fall from a peak to a later low. |
| **Allocation effect** | Active return from over- or underweighting sectors. |
| **Selection effect** | Active return from security choice within sectors. |
| **Interaction effect** | The joint effect of allocation and selection. |
| **Persistence** | Whether past winners keep winning. |
| **GIPS** | Global Investment Performance Standards for fair presentation of performance. |
| **Composite** | A group of all portfolios managed to the same strategy. |
| **Verification** | An independent test that a firm's procedures meet GIPS firm-wide. |
| **Marketing Rule** | The SEC rule for investment adviser advertisements, including performance. |
