---
type: concept-primer
title: Selecting Investment Managers
status: stable
node: portfolio-management.manager-selection
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/manager-selection.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Selecting Investment Managers

Most institutions and many wealthy families do not pick stocks and bonds themselves. They decide the asset allocation and then hire investment managers to run each part: a US large-cap equity manager, an emerging-market debt manager, a private equity fund. Choosing, paying, watching and sometimes firing these managers is a profession of its own, practiced by consultants, outsourced CIOs, fund-of-funds teams and institutional staff. It is hard because good past returns are a poor guide to good future returns, because fees are certain while skill is not, and because some of the worst losses in finance came from managers who were not what they seemed. This primer explains the selection process, how to think about active versus passive, how to separate skill from luck, investment and operational due diligence, fees and vehicles, and how to build and monitor a line-up of managers.

This primer teaches. It does not qualify anyone to manage money or select managers, and it is not investment advice.

Sister primers: [Return and Risk](../equity-investing/return-and-risk.md), [Institutional Investors and Liability-Driven Investing](institutional-investors.md), [Managing Private Wealth](private-wealth.md)

---

## I. Choosing Managers

### The selection process

**Manager selection** follows a set sequence:

```mermaid
flowchart TD
    A[Define the need: asset class, role, benchmark, active risk budget, fee budget] --> B[Screen the manager universe: databases, consultants, peers]
    B --> C[Short list: a few candidates that fit]
    C --> D[Investment due diligence: philosophy, process, people, portfolio, performance]
    C --> E[Operational due diligence: custody, valuation, compliance, service providers]
    D --> F[Negotiate fees and terms; choose vehicle]
    E --> F
    F --> G[Hire, fund and monitor against agreed expectations]
```

The first step matters most and is often skipped. The investor should know what role the manager will play (core exposure, diversifier, return enhancer), which benchmark it will be judged against, how much active risk (tracking error) is acceptable, and what it is willing to pay. Then it screens the **manager universe**, the set of managers in that asset class in databases such as eVestment or Morningstar, by size, track record length, style, fees and ownership. Screening on past returns alone is a common mistake, for reasons below.

### Active or passive

Before choosing an active manager, the investor must decide whether **active management** (trying to beat a benchmark through security selection and timing) is worth paying for, or whether **passive management** (tracking an index at very low cost) is better.

The evidence for liquid, efficient markets is clear. In 2025, 79% of active US large-cap equity funds lagged the S&P 500, and in the first half of 2026, 67% did (SPIVA 2026). Over longer periods the share that lags is higher, because fees add up and the few managers who win in one period are rarely the same in the next. Active management is a zero-sum game before costs: the average active dollar must earn the market return, so after fees the average active dollar must lag (Sharpe 1991).

Active managers have a better case where markets are less efficient or where indexes are hard to own: small-cap and emerging-market stocks, some bond sectors where index rules force bad trades, and private markets, which have no investable index at all. Many investors therefore index the most efficient parts of the portfolio and spend their active risk and fee budget where skill is more likely to pay.

### Skill or luck

A manager's past returns mix **skill**, the repeatable ability to beat a benchmark, with luck. Luck is large. A key measure is the **information ratio** (IR): active return divided by tracking error. A manager with a true IR of 0.5, which is very good, needs about 16 years of results to show skill with standard 95% statistical confidence, because the t-statistic is about IR × √(years), and (2 ÷ 0.5)² = 16. Most track records are far shorter.

Persistence data confirm how weak past results are as a guide. Of 505 US equity funds in the top quarter of their peers in the 12 months to December 2021, 35.05% stayed in the top quarter in the next 12 months, 0.40% stayed there for two more years in a row, and none stayed for all four years to December 2025 (S&P Dow Jones Indices 2026). The chart shows the share still in the top quarter each year (blue bars):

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
  title "Top-quartile US equity funds staying on top"
  x-axis "December of year" ["2021", "2022", "2023", "2024", "2025"]
  y-axis "% still in top quartile" 0 --> 100
  bar [100, 35.05, 0.40, 0, 0]
```

So selectors look for evidence beyond returns: whether results came from the stated sources (for example stock picking rather than an unplanned sector bet), whether they were consistent across many decisions rather than a few big ones, whether the process is sound and repeatable, and whether the people who produced them are still there.

---

## II. Due Diligence

### Investment due diligence

**Investment due diligence** asks whether the manager has an edge that will last. Selectors often organize it around the "Ps":

- **Philosophy**: what market inefficiency does the manager exploit, and why should it persist?
- **Process**: how ideas are found, researched, sized and sold; how risk is controlled; whether the process is written and followed.
- **People**: the quality, experience and stability of the team; who makes decisions; how they are paid; whether they own part of the firm and invest in their own fund.
- **Portfolio**: whether current holdings match the stated approach.
- **Performance**: returns, risk, attribution (where the returns came from) and behavior in different markets.

Two common warnings are **style drift** and limits on **capacity**. Style drift is a manager moving away from its stated style, for example a value manager buying growth stocks after value lagged, which leaves the investor with exposures it did not choose. Capacity is the amount of money a strategy can manage before its returns suffer; small-cap and less liquid strategies have less. A manager whose assets grow quickly after good results may pass its capacity, and many investors look for managers willing to close a strategy to new money.

### Operational due diligence

**Operational due diligence** (ODD) asks whether the firm is run safely: whether the assets exist, are valued fairly and cannot be stolen. Many of the largest manager losses were operational, not investment, failures. Bernard Madoff ran a fraud uncovered in December 2008 in which client statements showed about $65 billion that did not exist; his firm acted as its own broker and **custodian**, the institution that holds the assets, and used a tiny auditor. Basic ODD would have flagged both.

ODD checks include:

- Independent custody of assets at a reputable bank or prime broker.
- Valuation: who prices hard-to-value assets, and whether an independent administrator checks it.
- Auditor, administrator and legal counsel: reputable and independent.
- Compliance: regulatory registration, a code of ethics, trading controls, conflict policies, past regulatory issues.
- Technology, cybersecurity, business continuity and key-person risk.

ODD often has the power to veto a hire even when the investment team wants the manager. For hedge funds and private funds, where the investor cannot see or control the assets, it is essential.

---

## III. Fees and Terms

### Fees and fee structures

Fees are the one certain part of a manager's return, so selectors negotiate them closely. The main structures are:

| Structure | How it works | For the investor | Watch for |
|---|---|---|---|
| Asset-based (ad valorem) | A fixed percentage of assets, often lower for larger accounts (fee breakpoints) | Simple, predictable | Paid whether or not the manager adds value |
| **Performance fee** | A share of returns, often above a benchmark or hurdle, usually with a lower base fee | Pays more when the manager does well | Acts like a free option for the manager; may encourage risk-taking |
| Fulcrum fee | Rises and falls symmetrically around a base fee with performance against a benchmark | Shares both good and bad results | Required form for US mutual funds that use performance fees |

A performance fee is like a call option given to the manager: the manager gains from good results but does not pay back for bad ones. Two protections limit this. A **high-water mark** means a performance fee is paid only on gains above the fund's previous peak value, so a fund that falls from 100 to 90 earns no performance fee until it is back above 100. A hurdle means the fee is paid only on returns above a set rate or benchmark. Long measurement periods and clawbacks also help.

Example: on a $100 million account, a manager charges 0.5% plus 20% of returns above the benchmark. If it returns 12% while the benchmark returns 8%, the fee is $0.5 million + 20% × 4% × $100 million = $1.3 million. If it returns 6%, below the benchmark, the fee is $0.5 million.

### Vehicles and terms

Investors can hold a manager in different ways:

- A **separately managed account** (SMA): the investor owns the securities directly in its own account, managed by the manager. It gives full transparency, control over custody and the ability to set guidelines (for example excluding certain stocks) and to harvest taxes, but usually needs a larger minimum.
- A **commingled fund**: a pooled vehicle such as a mutual fund, collective investment trust, ETF or limited partnership. It is simpler and cheaper for smaller amounts, but the investor shares the fund with others, cannot customize it, and may face redemption limits, gates or lock-ups in private and hedge funds.

Terms to negotiate include fees, liquidity and notice periods, most-favored-nation clauses (the right to the best terms given to similar investors), transparency and reporting, and key-person clauses that let investors leave if named managers depart.

---

## IV. Building and Monitoring the Line-up

### Building a manager line-up

Hiring many active managers in the same asset class can backfire: their bets may cancel out, leaving an expensive portfolio that behaves like the index. A **core-satellite** structure avoids this: a low-cost index fund or enhanced-index manager forms the core, and a few higher-conviction active managers form satellites where skill is more likely. Investors also combine managers with different styles, such as value and growth, so the total portfolio does not have unintended tilts, and they check the combined portfolio's exposures, not just each manager's.

### Monitoring and firing

Once hired, managers are monitored against the expectations set at hiring: return and risk relative to the benchmark, style consistency, changes in people, assets, ownership or process, and compliance. A manager with a concerning change is put on a **watch list** for closer review, and may be fired if the concern is confirmed.

Firing is costly: there are transition costs, the replacement may underperform, and the evidence is that investors often fire at the wrong time. Goyal and Wahal (2008) studied thousands of hiring and firing decisions by US plan sponsors and found that sponsors hired managers after strong excess returns that then disappeared, and fired managers after poor results, after which the fired managers did about as well as or better than their replacements. Good practice is to fire for reasons that predict the future (a broken process, departed team, style drift, operational concerns, a breach of guidelines) rather than for a few years of poor returns alone.

---

## V. How We Know

- SPIVA scorecards compare active funds with their benchmarks, correcting for funds that close or merge (survivorship bias), which otherwise makes active managers look better.
- Persistence studies (Carhart 1997; the S&P Persistence Scorecard) track whether top performers stay on top.
- Goyal and Wahal (2008) used plan sponsor data on hiring and firing decisions and the managers' returns before and after.
- Operational failures are documented in court cases and regulators' reports, such as the SEC Inspector General's 2009 report on the agency's failure to detect Madoff's fraud.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Pick the manager with the best five-year record." | Top-quartile results rarely persist; look at process, people and the sources of return. |
| "More managers means more diversification." | Too many active managers can add up to an expensive index fund. |
| "Due diligence is about investment skill." | Operational failures, not bad stock picks, caused many of the largest losses. |
| "Performance fees always align interests." | They act like an option for the manager and can encourage risk without high-water marks and hurdles. |
| "Fire a manager after three bad years." | Fired managers have often done as well as their replacements; fire for reasons that predict the future. |
| "Active management is always a bad deal." | It is hard in efficient markets but can pay in less efficient ones and in private markets. |

---

## VII. Open Questions

- **Can skill be identified in advance?** Researchers disagree on how far process and qualitative factors predict future results.
- **Concentration of indexes.** As a few large companies dominate indexes, active managers argue the case for active has grown; results so far are mixed.
- **Fee pressure.** As fees fall, managers are consolidating; whether lower fees reduce the quality of research is debated.
- **AI in selection.** Machine learning is being tried for screening and monitoring managers; whether it beats human judgment is untested.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz portfolio-management.manager-selection` to record how you did and schedule reviews.

1. [recall] What should an investor define before screening managers?
   <details><summary>Answer</summary>

   The manager's role, the benchmark, the acceptable active risk (tracking error) and the fee budget.
   </details>

2. [explain] Why must the average active dollar lag the market after fees?
   <details><summary>Answer</summary>

   Before costs, active management is zero-sum: the average active dollar earns the market return. Fees then make it lag (Sharpe 1991).
   </details>

3. [apply] A manager has an information ratio of 0.4. Roughly how many years of results are needed for a t-statistic of 2?
   <details><summary>Answer</summary>

   (2 ÷ 0.4)² = 25 years.
   </details>

4. [recall] What is style drift?
   <details><summary>Answer</summary>

   A manager moving away from its stated style, leaving the investor with exposures it did not choose.
   </details>

5. [explain] Why did Madoff's arrangement fail basic operational due diligence?
   <details><summary>Answer</summary>

   His firm acted as its own broker and custodian, so no independent party confirmed the assets existed, and it used a tiny auditor.
   </details>

6. [apply] A fund with a high-water mark falls from 100 to 85, then rises to 95. Is a performance fee due on the rise?
   <details><summary>Answer</summary>

   No. The fund is still below its previous peak of 100, so no performance fee is paid until it goes above 100.
   </details>

7. [misconception] "Firing managers after poor results improves returns." True or false?
   <details><summary>Answer</summary>

   Usually false. Goyal and Wahal (2008) found fired managers did about as well as or better than their replacements afterward.
   </details>

8. [explain] What does a core-satellite structure avoid?
   <details><summary>Answer</summary>

   Paying active fees for many managers whose bets cancel out into an index-like total; the core is low-cost and active risk is concentrated in a few satellites.
   </details>

---

## Key References

- **Goyal, A., and S. Wahal (2008).** "The Selection and Termination of Investment Management Firms by Plan Sponsors." *Journal of Finance* 63(4): 1805–1847.
- **Sharpe, W. F. (1991).** "The Arithmetic of Active Management." *Financial Analysts Journal* 47(1): 7–9.
- **Carhart, M. M. (1997).** "On Persistence in Mutual Fund Performance." *Journal of Finance* 52(1): 57–82.
- **S&P Dow Jones Indices (2026).** *U.S. Persistence Scorecard Year-End 2025.* https://www.spglobal.com/spdji/en/documents/spiva/persistence-scorecard-year-end-2025.pdf
- **S&P Dow Jones Indices (2026).** *SPIVA U.S. Mid-Year 2026*, as reported by Advisor Perspectives. https://www.advisorperspectives.com/commentaries/2026/09/21/active-managers-struggle-market-expands-spiva
- **SEC Office of Inspector General (2009).** *Investigation of Failure of the SEC to Uncover Bernard Madoff's Ponzi Scheme.* Report OIG-509.
- **CFA Institute (2026).** CFA Program Level III curriculum: "Investment Manager Selection". https://www.cfainstitute.org/programs/cfa-program

---

## Glossary

| Term | Definition |
|------|------------|
| **Manager selection** | Choosing, hiring and monitoring external investment managers. |
| **Manager universe** | The set of managers available in an asset class. |
| **Active management** | Trying to beat a benchmark through selection and timing. |
| **Passive management** | Tracking an index at low cost. |
| **Skill** | A repeatable ability to beat a benchmark. |
| **Information ratio** | Active return divided by tracking error. |
| **Investment due diligence** | Assessing a manager's philosophy, process, people, portfolio and performance. |
| **Style drift** | A manager moving away from its stated investment style. |
| **Capacity** | How much money a strategy can manage before returns suffer. |
| **Operational due diligence** | Assessing whether a manager's operations keep assets safe and fairly valued. |
| **Custodian** | An institution that holds investors' assets. |
| **Performance fee** | A fee based on returns, often above a benchmark or hurdle. |
| **High-water mark** | A rule that performance fees are paid only on gains above the previous peak value. |
| **Separately managed account** | An account owned by the investor and run by a manager. |
| **Commingled fund** | A pooled vehicle shared by many investors. |
| **Core-satellite** | A low-cost index core with a few active satellite managers. |
| **Watch list** | A list of managers under closer review because of concerns. |
