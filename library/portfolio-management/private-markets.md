---
type: concept-primer
title: Private Equity, Private Credit and Private Markets
status: stable
node: portfolio-management.private-markets
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/private-markets.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Private Equity, Private Credit and Private Markets

A growing share of the economy is owned and financed away from stock exchanges. Private equity firms buy whole companies, venture capitalists back start-ups, and private credit funds lend to mid-sized businesses that once borrowed from banks. Companies stay private longer, and many investors, from pension funds to wealthy families and now ordinary savers, put money into private funds in search of higher returns. Private markets work differently from public ones: money is committed for a decade, it is drawn and returned on the manager's timetable, values are estimates, and results vary enormously between managers. This primer explains how private funds are structured and paid, the J-curve, the main strategies (buyouts, venture capital, secondaries and private credit), how returns are measured and why reported values mislead, and what investors must do to invest well.

This primer teaches. It does not qualify anyone to manage money, and it is not investment advice. Private funds are illiquid, often available only to accredited or qualified investors, and can lose much or all of the money committed.

Sister primers: [Alternative Investments](alternative-investments.md), [Return and Risk](../equity-investing/return-and-risk.md), [Financial Statements](../equity-investing/financial-statements.md)

---

## I. How Private Funds Work

### Partners, commitments and capital calls

Most private investment funds are limited partnerships with two kinds of partners:

- The **general partner** (GP) is the private equity or credit firm. It raises the fund, finds and manages investments, and makes all decisions. It usually puts in a small share of the money itself (often 1% to 3%).
- The **limited partners** (LPs) are the investors: pension funds, endowments, insurers, sovereign wealth funds, family offices and, increasingly, wealthy individuals through feeder funds. They have limited liability and no say in individual investments.

An LP does not hand over its money at the start. It makes a **commitment**, a promise to provide up to a set amount. The fund's life runs roughly as follows:

```mermaid
flowchart TD
    A[Fundraising: LPs sign commitments, e.g. $10 million each] --> B[Investment period, years 1 to 5: GP issues capital calls as it finds deals]
    B --> C[Holding period: GP manages and improves portfolio companies]
    C --> D[Exits, years 4 to 10: sales, IPOs, refinancings]
    D --> E[Distributions: cash returned to LPs, split with the GP by the waterfall]
    E --> F[Fund ends around year 10, often with extensions]
```

When the GP finds a deal, it issues a **capital call** and the LPs must send their share within days. An LP that cannot pay faces heavy penalties, so LPs must keep enough liquid assets ready. Over a typical fund's life, LPs pay in perhaps 85% to 95% of their commitments, and receive distributions as investments are sold.

### Fees, carry and the waterfall

GPs are paid in two ways:

- A **management fee**, traditionally about 2% a year of committed capital during the investment period, and lower afterward, often on invested capital.
- **Carried interest** ("carry"), a share of the profits, traditionally 20%. It is usually paid only after LPs have received their money back plus a **hurdle rate** (a "preferred return"), commonly 8% a year.

The **distribution waterfall** sets the order in which cash is paid. A common US "whole fund" waterfall gives LPs all distributions until they have their contributions back, then until they have the 8% preferred return; then a "catch-up" gives the GP most of the next cash until it has 20% of profits so far; after that, profits are split 80/20. "Deal-by-deal" waterfalls pay carry earlier, which favors the GP; clawback clauses require GPs to return carry if later losses mean they were overpaid.

Fees and carry are large. Studies estimate that for a typical buyout fund, fees and carry take several percentage points a year of gross return. LP groups such as the Institutional Limited Partners Association (ILPA) publish principles on fee transparency and alignment of interest.

### The J-curve

Early in a fund's life, LPs pay management fees and capital calls while the investments are new and have not yet grown. Cumulative cash flows are negative. As investments mature and are sold, distributions flow back. Plotted over time, LPs' cumulative net cash flow (as a share of commitment) dips and then rises, the **J-curve**. The chart shows an illustrative fund (blue line):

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
  title "Illustrative J-curve: cumulative net cash flow"
  x-axis "Fund year" ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]
  y-axis "% of commitment" -60 --> 70
  line [0, -20, -38, -50, -52, -40, -20, 5, 30, 50, 60]
```

In this example, the LP is most out of pocket, about 52% of commitment, in year 4, breaks even around year 7, and ends with net cash of 60% of commitment above what it paid in. Reported returns follow a similar pattern: a fund's IRR is usually negative in its first years and judging a fund too early is a common mistake.

---

## II. Private Market Strategies

### Buyouts

A **leveraged buyout** (LBO) buys a mature company, often taking it private, with a large amount of borrowed money, typically 40% to 60% of the price. The fund then aims to raise the company's value and sell it in three to seven years. Returns come from three levers:

- **Earnings growth**: raising revenue and margins through operational changes, add-on acquisitions and better management.
- **Debt paydown**: using the company's cash flow to repay debt, so more of the company's value belongs to the equity.
- **Multiple expansion**: selling at a higher multiple of earnings than the purchase multiple, because the company is better, bigger or markets are higher.

Example: a fund buys a company with EBITDA of $100 million at 10 times EBITDA, a price of $1,000 million, using $600 million of debt and $400 million of equity. Five years later, EBITDA has grown to $150 million and debt has been paid down to $400 million. At the same 10 times multiple, the company is worth $1,500 million, and the equity is worth $1,500 − $400 = $1,100 million. The fund's multiple of money is $1,100 ÷ $400 = 2.75 times, and its IRR is about 22% a year (2.75^(1/5) − 1), before fees. Without the debt, the same growth would have turned $1,000 million into $1,500 million, a multiple of only 1.5.

Leverage magnifies losses too: if EBITDA had fallen, the equity could have been wiped out. Since rates rose from 2022, buyouts have faced higher borrowing costs and fewer exits, and **multiple expansion**, a big source of returns in the years of low rates, has been harder to count on.

### Venture capital, growth equity and secondaries

**Venture capital** (VC) invests in young companies, often before they make a profit, in stages: seed, Series A, B, C and later. Each stage is priced higher if the company progresses. Most start-ups fail or return little; a few return 10 to 100 times or more. Returns follow a "power law": a fund's result often depends on one or two investments. Because of this, access to the best deals and the best managers matters even more in venture capital than in buyouts.

Growth equity sits between the two: minority stakes in fast-growing companies that are already profitable or close to it, usually with little debt.

**Secondaries** are trades in existing private fund interests. An LP that needs cash or wants to rebalance can sell its stake in a fund, usually at a discount to its reported value, to a secondary fund. GPs also run "continuation funds", moving a company they want to keep from an old fund into a new one, giving existing LPs the choice to sell or roll over. Secondaries now provide much of the liquidity in private markets, and continuation funds have raised questions about conflicts, since the GP is on both sides of the price.

### Private credit

**Private credit** is lending by non-bank funds, mostly to companies too small or too indebted for public bond markets. Its largest part is **direct lending**: a fund lends directly to a mid-sized company, usually one owned by a private equity firm, with a senior secured, floating-rate loan. Lenders get higher interest than in public markets and tighter covenants, in return for illiquidity and concentration. Other strategies include mezzanine debt, distressed debt, asset-based lending and specialty finance.

Private credit grew rapidly after 2008, as banks pulled back under new capital rules, to well over a trillion dollars. Floating rates made its returns attractive when rates rose from 2022. But higher rates also strained borrowers, and in 2026 several large semi-liquid private credit funds sold to individuals faced withdrawal requests above their quarterly limits and had to limit redemptions (FactSet 2026). How private credit loans will perform through a full recession, and whether their reported values are accurate, are open questions.

---

## III. Measuring Returns

### IRR, multiples and public market equivalents

Because money goes in and out at different times, chosen by the GP, private funds are measured with special tools:

| Measure | What it shows | Strength | Weakness |
|---|---|---|---|
| **Internal rate of return** (IRR) | The discount rate that makes the present value of all cash flows (and remaining value) zero | Accounts for timing | Can be raised by returning cash early or delaying calls (for example with subscription credit lines); says nothing about how much money was made |
| **TVPI** (total value to paid-in) | (Distributions + remaining value) ÷ money paid in | Simple: "how many times the money" | Ignores time |
| DPI (distributions to paid-in) | Cash actually returned ÷ money paid in | Counts only real cash | Low early in a fund's life |
| **Public market equivalent** (PME) | Compares the fund with investing the same cash flows in a public index at the same times | Answers "did it beat the index?" | Depends on which index is chosen |

A fund with an IRR of 25% that returned cash after one year may have made far less money than a fund with an IRR of 15% held for seven years. Investors should look at multiples and DPI as well as IRR, and compare with public markets using a PME. Kaplan and Schoar (2005) introduced a widely used PME; on that measure, US buyout funds have beaten public equities on average over long periods, by a margin that has narrowed in recent decades (Harris, Jenkinson and Kaplan 2014).

### Valuation and reported risk

Between investment and sale, a fund reports its holdings at **net asset value** (NAV), estimated by the GP each quarter using comparable company multiples, discounted cash flows or recent transactions, and audited once a year. These values lag public markets and tend to be smoothed: in 2022, when public shares fell about 20%, many private equity funds reported much smaller declines.

This has two effects. Reported volatility and correlation with public markets understate true risk, so private assets look like better diversifiers than they are. And GPs have discretion over values, which matters when they are raising their next fund. Investors therefore treat reported NAVs as estimates, unsmooth reported returns when building portfolios, and pay attention to DPI, which cannot be estimated.

---

## IV. Investing in Private Markets

### Selection, pacing and access

The gap between the best and worst private funds is far larger than in public markets. The difference between top-quartile and bottom-quartile buyout funds has often been more than 10 percentage points a year of IRR, and wider still in venture capital. Some studies found that top managers tended to stay on top, though this persistence has weakened for buyouts. So manager selection and access to top funds dominate results. Investors do detailed due diligence on the GP's team, strategy, track record (checking whether success came from a few deals or from many), alignment (how much the GP invests itself), terms and operations.

Because capital is called and returned over years, an investor that wants a steady allocation, say 15% of its portfolio in private equity, must commit more than 15% and spread commitments across years ("vintage years"). **Commitment pacing** plans how much to commit each year, using models of when capital will be called and returned. Committing too much risks running short of cash when calls come, as some endowments did in 2008 and 2009 when public assets fell and distributions stopped while calls continued.

Private markets are opening up to individuals. Interval funds, tender offer funds, non-traded BDCs and "evergreen" private equity funds offer periodic liquidity; in 2025 the US government moved to make it easier for 401(k) plans to include private assets. These products bring access, but also high fees, limits on withdrawals and valuation issues that retail investors may not fully understand.

---

## V. How We Know

- Fund-level cash flow data from LPs and data providers (Burgiss, Preqin, PitchBook, Cambridge Associates) let researchers compute IRRs, multiples and PMEs for thousands of funds.
- Studies such as Kaplan and Schoar (2005) and Harris, Jenkinson and Kaplan (2014) compared private equity with public markets and studied persistence; later work tested how much of buyout returns come from leverage and exposure to small, cheap companies.
- Valuation lags were measured by comparing reported NAVs with later sale prices and with public market moves over the same period.
- Private credit performance data are thinner, because the market is newer and loans are not traded; much of what is known comes from manager reports and BDC filings.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "My $10 million commitment is invested on day one." | It is called over several years as the GP finds deals; meanwhile the LP must hold liquid assets. |
| "A high IRR means a lot of money was made." | IRR can be high on a small, quick gain. Look at TVPI, DPI and a public market equivalent too. |
| "Private equity is less volatile than public shares." | Reported values are smoothed and lag; underlying risk is similar or higher because of leverage. |
| "Private equity always beats public markets." | On average buyouts have, but the margin has narrowed, and the gap between good and bad funds is very large. |
| "Private credit is like a safe bond fund." | It is illiquid, concentrated, lends to leveraged mid-sized firms, and its values are estimates. |
| "A fund that looks bad in year 2 is a bad fund." | The J-curve makes early returns negative; judge funds later in their life. |

---

## VII. Open Questions

- **Do private equity returns still beat public markets?** After costs and adjusting for leverage and style, many researchers find the recent advantage small or absent; others disagree.
- **Private credit in a recession.** The market has grown enormously without facing a deep downturn at its current size.
- **Retail access.** Whether bringing private funds to individuals and 401(k) plans helps savers or mainly raises fees and risks is debated.
- **Valuation and conflicts.** Continuation funds and NAV-based loans give GPs more ways to set prices on both sides of a deal; how to protect LPs is an active topic for regulators and LPs.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz portfolio-management.private-markets` to record how you did and schedule reviews.

1. [recall] What are the roles of the general partner and the limited partners?
   <details><summary>Answer</summary>

   The GP raises and runs the fund and makes all decisions. The LPs are the investors, who commit capital and have limited liability and no say in individual deals.
   </details>

2. [explain] Why must an LP keep liquid assets after making a commitment?
   <details><summary>Answer</summary>

   Capital is called over several years whenever the GP finds deals, and LPs must pay within days or face heavy penalties.
   </details>

3. [explain] What causes the J-curve?
   <details><summary>Answer</summary>

   Early in the fund, LPs pay fees and capital calls while investments are new, so cumulative cash flows are negative; later, distributions from sold investments turn them positive.
   </details>

4. [apply] A fund buys a company for $800 million with $500 million of debt. Five years later it sells for $1,200 million, and debt is $300 million. What is the multiple of money on equity?
   <details><summary>Answer</summary>

   Equity in: $300 million. Equity out: $1,200 − $300 = $900 million. Multiple: 3.0 times.
   </details>

5. [recall] Name the three levers of buyout returns.
   <details><summary>Answer</summary>

   Earnings growth, debt paydown and multiple expansion.
   </details>

6. [apply] A fund has paid in $50 million, distributed $40 million and holds investments valued at $35 million. What are its TVPI and DPI?
   <details><summary>Answer</summary>

   TVPI = ($40 + $35) ÷ $50 = 1.5. DPI = $40 ÷ $50 = 0.8.
   </details>

7. [explain] Why can IRR mislead?
   <details><summary>Answer</summary>

   It can be raised by returning cash early or delaying capital calls (for example with credit lines), and it does not show how much money was made.
   </details>

8. [misconception] "Our private equity portfolio fell only 5% in 2022 while shares fell 20%, so it is a great diversifier." What is wrong?
   <details><summary>Answer</summary>

   Reported NAVs are estimates that lag and smooth public market moves. The true decline was probably larger, and the diversification benefit is overstated.
   </details>

---

## Key References

- **Kaplan, S. N., and A. Schoar (2005).** "Private Equity Performance: Returns, Persistence, and Capital Flows." *Journal of Finance* 60(4): 1791–1823. https://doi.org/10.1111/j.1540-6261.2005.00775.x
- **Harris, R. S., T. Jenkinson and S. N. Kaplan (2014).** "Private Equity Performance: What Do We Know?" *Journal of Finance* 69(5): 1851–1882. https://doi.org/10.1111/jofi.12154
- **Institutional Limited Partners Association (2019).** *ILPA Principles 3.0.* https://ilpa.org/industry-guidance/ilpa-principles/
- **CAIA Association (2026).** CAIA Level I and II curriculum: private equity and private credit. https://caia.org/programs/caia
- **CFA Institute (2026).** CFA Program curriculum: "Private Capital" and "Private Equity Investments". https://www.cfainstitute.org/programs/cfa-program
- **FactSet (2026).** "Credit Crunched: Surveying the State of Private Credit in 2026." FactSet Insight, April 7, 2026. https://insight.factset.com/credit-crunched-surveying-the-state-of-private-credit-in-2026
- **Metrick, A., and A. Yasuda (2010).** "The Economics of Private Equity Funds." *Review of Financial Studies* 23(6): 2303–2341. https://doi.org/10.1093/rfs/hhq020

---

## Glossary

| Term | Definition |
|------|------------|
| **General partner** | The firm that raises and runs a private fund and makes its decisions. |
| **Limited partner** | An investor in a private fund with limited liability and no say in individual deals. |
| **Commitment** | An LP's promise to provide up to a set amount of capital when called. |
| **Capital call** | A GP's demand for part of the LPs' commitments to fund an investment or fees. |
| **Management fee** | A yearly fee paid to the GP, often about 2% of commitments during the investment period. |
| **Carried interest** | The GP's share of profits, traditionally 20%, usually above a hurdle. |
| **Hurdle rate** | The return LPs must receive before carry is paid; often 8% a year. |
| **Distribution waterfall** | The order in which fund cash is paid to LPs and the GP. |
| **J-curve** | The pattern of negative early and positive later cumulative cash flows in a private fund. |
| **Leveraged buyout** | Buying a company with a large amount of borrowed money. |
| **Multiple expansion** | Selling at a higher valuation multiple than the purchase multiple. |
| **Venture capital** | Investment in young companies in stages, with returns dominated by a few winners. |
| **Secondaries** | Trades in existing private fund interests or continuation vehicles. |
| **Private credit** | Lending by non-bank funds, mostly to mid-sized companies. |
| **Direct lending** | A fund lending directly to a company, usually senior secured and floating rate. |
| **Internal rate of return** | The discount rate that makes the present value of a fund's cash flows zero. |
| **TVPI** | Total value (distributions plus remaining value) divided by paid-in capital. |
| **Public market equivalent** | A comparison of a fund with investing its cash flows in a public index. |
| **Net asset value** | The GP's estimate of the value of a fund's holdings. |
| **Commitment pacing** | Planning yearly commitments to reach and keep a target allocation. |
