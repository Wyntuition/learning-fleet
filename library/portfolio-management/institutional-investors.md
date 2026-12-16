---
type: concept-primer
title: Institutional Investors and Liability-Driven Investing
status: stable
node: portfolio-management.institutional-investors
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/institutional-investors.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Institutional Investors and Liability-Driven Investing

Most of the world's investable wealth is managed for institutions: pension funds that pay retirees, universities that live on their endowments, insurers that must pay claims, and governments that save oil or trade revenue for future generations. Norway's sovereign wealth fund alone held 22,683 billion kroner (well over 2 trillion dollars) at the end of June 2026 (NBIM 2026). These investors differ from individuals in one central way: each invests to meet a set of obligations, and those obligations decide what "risk" means for it. This primer explains the main kinds of institutional investors, how defined benefit pensions measure and hedge their promises with liability-driven investing, how endowments, insurers and sovereign funds invest, and how institutions govern and delegate their investments.

This primer teaches. It does not qualify anyone to manage money, and it is not investment advice.

Sister primers: [How Bonds Work](../fixed-income/how-bonds-work.md), [Return and Risk](../equity-investing/return-and-risk.md), [Managing Private Wealth](private-wealth.md), [Selecting Investment Managers](manager-selection.md)

---

## I. Who Institutional Investors Are

### Investing for what is owed

An **institutional investor** is an organization that invests large pools of money on behalf of others: pension members, a university, policyholders or a nation's citizens. Each has **liabilities**, payments it owes or plans to make, and the size, timing and certainty of those payments shape its whole portfolio.

| | Defined benefit pension | Endowment or foundation | Life insurer | Sovereign wealth fund |
|---|---|---|---|---|
| What it owes | Pensions to retirees, fixed by formula | Spending to support a university or charity | Claims and annuity payments | Varies: budget support, future generations |
| Time horizon | Long, but shortening as members age | Very long, often perpetual | Matched to policies | Very long for savings funds |
| Liquidity needs | Steady benefit payments | About 4% to 5% a year | Claims; must be met | Depends on purpose |
| Main constraints | Funding rules, accounting, sponsor's finances | Spending rule, donors, tax | Regulatory capital, ratings | Government mandate, politics |
| Typical portfolio | Bonds matched to liabilities plus growth assets | Equity-heavy, many alternatives | Mostly investment-grade bonds | Often mostly equities |

The same asset can be safe for one and risky for another. Cash is safe for an investor that must pay next month, but for a pension that owes payments in 30 years, cash is risky: if interest rates fall, the value of the pension's promises rises while cash earns less.

---

## II. Pension Funds

### Defined benefit pensions and the funded ratio

A **defined benefit plan** promises each member a pension set by a formula, often based on salary and years of service. The sponsor (an employer or government) bears the investment risk: if the assets fall short, it must add money. In a defined contribution plan such as a 401(k), by contrast, the member bears the risk.

The plan's liability is the present value of all the benefits it has promised. Actuaries project the payments and discount them at a **discount rate**. US corporate plans must use rates based on high-quality corporate bond yields for accounting. The **funded ratio** is assets divided by liabilities:

Funded ratio = market value of assets ÷ present value of liabilities

At the end of November 2026, the 100 largest US corporate pension plans had assets of $1.258 trillion and liabilities of $1.131 trillion, a funded ratio of 111.2%, using a discount rate of 6.21% (Milliman 2026). Many US public pension plans, which use different rules and an assumed rate of return rather than bond yields, are less well funded.

Because liabilities are long-dated, they behave like a long bond: when discount rates fall, liabilities rise. Example: a plan has $1,000 million of liabilities with a duration of 12, and $1,000 million of assets, 60% in equities and 40% in bonds with a duration of 6. If rates fall by 1 percentage point and equities do not move, liabilities rise about 12% to $1,120 million, while the bonds rise about 6%, or $24 million. Assets are $1,024 million and the funded ratio falls from 100% to about 91%. The plan lost ground although no asset fell. This is why pension funds measure risk against liabilities, not in isolation.

### Liability-driven investing

**Liability-driven investing** (LDI) builds the portfolio around the liabilities. Its key measure is the **surplus**: assets minus liabilities. The aim is to control the volatility of surplus, not of assets alone. LDI splits assets into two parts:

```mermaid
flowchart TD
    A[Measure liabilities: cash flows, present value, duration] --> B[Set a hedge ratio: how much rate risk to remove]
    B --> C[Hedging portfolio: long bonds, Treasury STRIPS, interest rate swaps]
    B --> D[Return-seeking portfolio: equities, credit, alternatives]
    C --> E[Monitor surplus and funded ratio]
    D --> E
    E --> B
```

The **hedging portfolio** matches the interest rate sensitivity of the liabilities, usually measured in dollars per basis point. In the example, liabilities of $1,000 million with a duration of 12 change by about $1.2 million for each basis point (1,000 × 12 × 0.0001). Long bonds with a duration of 15 change by $0.15 million per basis point for each $100 million, so $800 million of them would hedge the liabilities fully (1,000 × 12 ÷ 15). Because long corporate bonds also match the credit spread in the discount rate, they are a common choice. A plan that needs more hedging than it has bond assets can add interest rate swaps or Treasury futures, which hedge without using much cash.

The return-seeking portfolio aims to close any deficit or grow the surplus. A plan that hedges 100% of its rate risk but has a deficit still depends on its growth assets, or on contributions, to become fully funded.

### Glide paths and pension risk transfer

Many corporate plans follow a **glide path**: as the funded ratio rises, they shift money from return-seeking assets to the hedging portfolio and raise their hedge ratio. The chart shows an illustrative glide path (blue line): the share of interest rate risk hedged rises as the plan becomes better funded.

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
  title "Illustrative glide path"
  x-axis "Funded ratio %" ["80", "85", "90", "95", "100", "105", "110"]
  y-axis "Rate risk hedged %" 0 --> 100
  line [40, 45, 55, 65, 75, 85, 95]
```

At the end of the path, many sponsors stop bearing the risk at all through **pension risk transfer**: an insurer takes over the promised payments in return for a premium, either for all members (a buyout) or for retirees (often through annuities). Strong funding in recent years has made transfers common in the US and the UK. Another route is "hibernation": keeping the plan but fully hedged, with mostly bonds.

### When hedging goes wrong: the 2022 gilt crisis

LDI with derivatives has a weakness. Swaps and repos used for leverage require **collateral calls**: when rates rise, the hedges lose value and the plan must post cash or bonds within days, even though its liabilities have fallen by a similar amount. The hedge works on paper; the problem is liquidity.

In September 2022, after the UK government's "mini-budget", long-dated gilt yields rose by more than a full percentage point within days. Many UK pension funds held leveraged LDI funds and had to post collateral fast. To raise cash they sold gilts, which pushed yields higher and caused more calls. On 28 September the Bank of England stepped in, offering to buy up to £65 billion of long-dated gilts to restore order. UK regulators then told LDI funds to hold much larger buffers against rate moves. The lesson: a hedge that is right on paper still needs enough cash to survive the path.

---

## III. Endowments, Insurers and Sovereign Funds

### Endowments and foundations

An **endowment** is a fund given to a university, hospital or other non-profit, meant to support it permanently. Foundations are similar but usually give grants. Their horizon is effectively infinite, and their main liability is their own planned spending. Most use a **spending rule** that pays out a set share, often about 4% to 5%, of a smoothed asset value, such as the average of the last 12 quarters, so that the budget does not swing with markets. US private foundations must pay out at least about 5% of their assets each year.

The guiding idea is **intergenerational equity**: spending today should not come at the expense of future students or beneficiaries, so the fund must earn at least its spending rate plus inflation over time. With a 5% spending rate and 3% inflation, it needs about 8% a year before costs. That target, a perpetual horizon and modest liquidity needs led many large endowments to the "endowment model", with heavy weights in equities and illiquid alternatives (see Alternative Investments).

In fiscal 2025, 657 US college and university endowments managing $944.3 billion returned 10.9% on average, with an average 10-year return of 7.7% a year, and endowments funded on average 15.2% of their schools' operating budgets (NACUBO-Commonfund 2026). From 2026, a US excise tax on the net investment income of large university endowments rises from a flat 1.4% to up to 8% for the richest schools per student; it applies to schools with at least 3,000 tuition-paying students (Foley 2025).

### Insurance companies

Insurers collect premiums now and pay claims later, so they hold assets to cover their reserves. **Asset-liability management** (ALM) matches the size, timing and interest rate sensitivity of assets to policy liabilities. Life insurers and annuity writers have long, predictable liabilities and invest mostly in investment-grade bonds, private placements and commercial mortgages, matched by duration. Property and casualty insurers have shorter, less predictable claims, such as after a hurricane, and keep more liquidity; they also hold more equities.

Regulation shapes insurers' portfolios more than any other investor's. In the US, state regulators use **risk-based capital** (RBC) rules from the NAIC: riskier assets require more capital, which makes equities and low-rated bonds costly to hold. Europe uses Solvency II. In recent years, private equity-owned life insurers have moved more of their assets into private credit and structured credit, which regulators are watching closely.

### Sovereign wealth funds

A **sovereign wealth fund** (SWF) is a government-owned investment fund, usually built from commodity revenue or trade surpluses. Their purposes differ:

- **Stabilization funds** smooth the budget when commodity prices fall, so they hold liquid, low-risk assets.
- **Savings funds** turn non-renewable wealth into financial wealth for future generations, so they can take long-term risk. Norway's fund, built from oil revenue, held 72.1% equities at the end of June 2026 and returned 9.4% in the first half of 2026 (NBIM 2026). A fiscal rule limits government spending from it to about its expected real return.
- **Development funds** invest at home to build industries and infrastructure.

Because SWFs are owned by states, their investments can raise political questions in host countries. The Santiago Principles (2008), agreed by SWFs and their governments, set voluntary standards on governance, transparency and investing on commercial grounds.

---

## IV. Governance

### Boards, committees and delegation

Institutions invest through layers of governance. A board or trustees sets the investment policy and is bound by **fiduciary duty**: to act prudently and solely in the interest of beneficiaries. For US private pensions this duty comes from ERISA; for endowments, from state laws based on the Uniform Prudent Management of Institutional Funds Act (UPMIFA), adopted by nearly every state. An investment committee approves the asset allocation, managers and risk limits. Staff, consultants and managers carry out the work.

Large institutions such as big public pensions and sovereign funds employ their own investment teams, sometimes managing money in-house. Smaller ones often hire an **outsourced chief investment officer** (OCIO), a firm that takes on the CIO role, hiring managers and running the portfolio within the board's policy. Good governance means clear policy, clear roles and patience: studies of institutional decisions show that frequent changes of strategy and managers, often after poor short-term results, are a common cause of underperformance.

---

## V. How We Know

- Funded ratios and pension risk come from plan filings (US Form 5500 and company annual reports), compiled by actuarial firms such as Milliman.
- Endowment returns and asset allocations come from the annual NACUBO-Commonfund Study of Endowments, which surveys hundreds of US institutions.
- The 2022 gilt crisis is documented in Bank of England reports and Financial Policy Committee records, which describe the collateral spiral and the intervention.
- Sovereign wealth funds vary in disclosure; Norway's fund publishes every holding, while others publish little, so data for the sector are partly estimates.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Cash is the safest asset for a pension fund." | For long liabilities, long bonds are the low-risk asset; cash leaves the plan exposed to falling rates. |
| "If assets did not fall, the pension did not lose ground." | Falling discount rates raise liabilities, so the funded ratio can fall with no asset loss. |
| "LDI failed in 2022 because the hedges were wrong." | The hedges matched liabilities; the problem was the cash needed for collateral calls on leveraged positions. |
| "Endowments can spend their high returns freely." | Spending rules limit payout so future beneficiaries are treated fairly. |
| "Insurers can invest like endowments." | Regulatory capital rules and fixed liabilities push them toward investment-grade bonds. |
| "All sovereign wealth funds take long-term risk." | Stabilization funds must stay liquid; only savings funds can take much long-term risk. |

---

## VII. Open Questions

- **Public pension funding.** Many US public plans assume returns of about 7% a year; whether these assumptions are realistic, and who pays if they are not, is debated.
- **Private credit at insurers.** The growth of private and structured credit in life insurers' portfolios raises questions about valuation and liquidity in a downturn.
- **Endowment model after the tax change.** Higher excise taxes and political pressure may change how much risk and illiquidity the richest endowments take.
- **Pension risk transfer.** As more plans transfer risk to insurers, regulators and courts are examining whether members are as well protected as before.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz portfolio-management.institutional-investors` to record how you did and schedule reviews.

1. [recall] What is a pension plan's funded ratio?
   <details><summary>Answer</summary>

   Market value of assets divided by the present value of liabilities.
   </details>

2. [explain] Why does a fall in interest rates hurt an underhedged pension plan even if its assets do not fall?
   <details><summary>Answer</summary>

   Lower discount rates raise the present value of its long-dated liabilities, so liabilities grow faster than assets and the funded ratio falls.
   </details>

3. [apply] Liabilities are $500 million with a duration of 14. How much of a bond portfolio with a duration of 10 is needed to hedge them fully?
   <details><summary>Answer</summary>

   500 × 14 ÷ 10 = $700 million. The plan could also use swaps or futures if it does not want to hold that much in bonds.
   </details>

4. [recall] What are the two parts of an LDI portfolio?
   <details><summary>Answer</summary>

   A hedging portfolio that matches the rate sensitivity of liabilities, and a return-seeking portfolio that aims to grow the surplus.
   </details>

5. [explain] What caused the 2022 UK LDI crisis?
   <details><summary>Answer</summary>

   Long gilt yields jumped, and leveraged LDI funds faced large collateral calls. Selling gilts to raise cash pushed yields higher and caused more calls, until the Bank of England bought gilts.
   </details>

6. [apply] An endowment spends 5% a year and expects 3% inflation. What return does it need to keep its real value?
   <details><summary>Answer</summary>

   About 8% a year before costs (more exactly 1.05 × 1.03 − 1 = 8.15%).
   </details>

7. [misconception] "Insurers face few limits on what they can invest in." True or false?
   <details><summary>Answer</summary>

   False. Risk-based capital rules make riskier assets costly to hold, so insurers invest mainly in investment-grade bonds matched to their liabilities.
   </details>

8. [recall] What is an outsourced chief investment officer?
   <details><summary>Answer</summary>

   A firm hired to act as an institution's CIO, choosing managers and running the portfolio within the board's policy.
   </details>

---

## Key References

- **Milliman (2026).** "Milliman 100 Pension Funding Index", December 2026 (data to November 30, 2026). https://www.milliman.com/en/insight/pension-funding-index-december-2026
- **NACUBO and Commonfund (2026).** *2025 NACUBO-Commonfund Study of Endowments*, as reported in "In 'Turbulent Year,' University Endowments Report Average 10.9% Return", ai-CIO. https://www.ai-cio.com/news/turbulent-year-university-endowments-report-average-return/
- **Norges Bank Investment Management (2026).** *Half-year report 2026.* https://www.nbim.no/en/news-and-insights/reports/2026/half-year-report-2026/
- **Foley and Lardner (2025).** "Changes to the College and University Endowment Tax." July 2025. https://www.foley.com/insights/publications/2025/07/changes-to-the-college-and-university-endowment-tax/
- **Bank of England (2022).** Financial Stability Report, December 2022, on the LDI episode and the gilt market operation.
- **International Working Group of Sovereign Wealth Funds (2008).** *Generally Accepted Principles and Practices* (the Santiago Principles).
- **CFA Institute (2026).** CFA Program Level III curriculum: institutional investors and liability-driven investing. https://www.cfainstitute.org/programs/cfa-program

---

## Glossary

| Term | Definition |
|------|------------|
| **Institutional investor** | An organization that invests large pools of money on behalf of others. |
| **Liabilities** | Payments an investor owes or plans to make. |
| **Defined benefit plan** | A pension that promises benefits set by a formula, with the sponsor bearing investment risk. |
| **Discount rate** | The rate used to find the present value of future benefit payments. |
| **Funded ratio** | Pension assets divided by the present value of liabilities. |
| **Surplus** | Assets minus liabilities. |
| **Liability-driven investing** | Building a portfolio around liabilities to control surplus risk. |
| **Hedging portfolio** | Assets or derivatives chosen to match the rate sensitivity of liabilities. |
| **Glide path** | A plan to raise hedging and lower growth assets as funded status improves. |
| **Pension risk transfer** | Moving pension obligations to an insurer for a premium. |
| **Collateral call** | A demand to post cash or securities when a derivative or repo position loses value. |
| **Endowment** | A permanent fund given to support a non-profit institution. |
| **Spending rule** | A rule setting how much of an endowment is paid out each year. |
| **Intergenerational equity** | Treating present and future beneficiaries fairly in spending decisions. |
| **Asset-liability management** | Matching assets to the size, timing and rate sensitivity of liabilities. |
| **Risk-based capital** | Regulatory capital required in proportion to the riskiness of an insurer's assets. |
| **Sovereign wealth fund** | A government-owned investment fund, often built from commodity revenue. |
| **Fiduciary duty** | The duty to act prudently and solely in beneficiaries' interest. |
| **Outsourced chief investment officer** | A firm hired to run an institution's investment program. |
