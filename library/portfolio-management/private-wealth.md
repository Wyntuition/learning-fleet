---
type: concept-primer
title: Managing Private Wealth
status: stable
node: portfolio-management.private-wealth
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/private-wealth.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Managing Private Wealth

An institution has a board, a policy and a horizon that may never end. A person has a career that ends, a family that changes, taxes on every gain, an estate to pass on, and feelings that rise and fall with markets. Private wealth management is the work of advising individuals and families on all of this together: investing, but also taxes, retirement income, trusts and estates, and behavior. This primer explains how advisers understand a client (goals, life cycle, human capital and risk tolerance), how they invest with taxes in mind, the basics of trusts and estate planning, how they handle concentrated stock and retirement income, how wealthy families organize, and why coaching clients through hard markets may be the adviser's most valuable job.

This primer teaches. It does not qualify anyone to give financial, tax or legal advice, and it is not investment advice. Tax and estate rules are US federal rules for 2027 unless stated, change often, and differ by state.

Sister primers: [Return and Risk](../equity-investing/return-and-risk.md), [Institutional Investors and Liability-Driven Investing](institutional-investors.md), [Selecting Investment Managers](manager-selection.md)

---

## I. Knowing the Client

### Goals and the life cycle

People do not invest for "return". They invest for goals: a house, children's education, retirement, giving, leaving money to heirs. **Goals-based investing** builds the plan around these goals, each with its own amount, date and priority. Essential goals, such as basic retirement income, are funded with low-risk assets; aspirational goals, such as a large bequest, can take more risk.

Needs change across the **life cycle**. A young worker usually has few assets, a long horizon and a big future income. In mid-career, earnings and saving peak and goals such as education and housing compete with retirement. Near and in retirement, the client stops adding money and starts drawing it down, and the risk of running out becomes central. Events such as marriage, divorce, a business sale, an inheritance or the death of a spouse can change the plan at any age. Advisers record all this in an investment policy statement, as institutions do.

### Human capital

A person's largest asset early in life is usually not financial. **Human capital** is the present value of expected future earnings. **Total wealth** is human capital plus financial capital. As a person ages, human capital is turned into financial capital through saving, and shrinks to near zero at retirement. The chart shows an illustrative worker: human capital (blue line) falls with age, while financial capital (orange line) grows and then is drawn down.

```mermaid
---
config:
  xyChart:
    width: 340
    height: 300
  themeVariables:
    xyChart:
      plotColorPalette: "#2563eb, #f97316"
---
xychart-beta
  title "Illustrative human and financial capital"
  x-axis "Age" ["25", "35", "45", "55", "65", "75", "85"]
  y-axis "Thousands of dollars" 0 --> 2000
  line [1800, 1600, 1200, 700, 0, 0, 0]
  line [20, 150, 450, 900, 1400, 1100, 600]
```

Human capital acts like an asset in the portfolio (Ibbotson and others 2007). A tenured teacher's or civil servant's salary is steady and bond-like, so that person can hold more equities in the financial portfolio. A stockbroker's or start-up employee's income rises and falls with markets, so it is stock-like, and that person should hold more bonds and avoid owning more of their employer's stock. Because human capital is large for the young and small for the old, this logic supports holding more equities when young and fewer later, the idea behind target-date funds. Human capital also needs protection: life and disability insurance cover the risk that it is lost.

### Ability and willingness to take risk

Advisers assess two different things. **Risk capacity** is the ability to bear losses without harming essential goals: it depends on wealth, income, horizon, liquidity needs and how much of the goal is already funded. **Risk tolerance** in the narrow sense is the willingness to bear losses, a matter of personality and experience, usually measured with questionnaires and conversation.

The two can disagree. A wealthy client with a secure pension may have high capacity but low willingness; a young client keen on crypto may have high willingness but little capacity. When they conflict, advisers usually lean toward the lower of the two and explain why, because a plan the client abandons in a bad market does more harm than a slightly cautious plan the client keeps.

---

## II. Tax and Estate

### Tax-aware investing

Taxes are often a private investor's largest cost. Three tools reduce them:

- **Asset location**: putting each asset in the right type of account. Tax-inefficient assets, such as taxable bonds and REITs whose income is taxed at ordinary rates, often go in tax-deferred accounts (traditional IRAs, 401(k)s). Broad equity index funds, whose returns are mostly lightly taxed long-term gains and qualified dividends, often go in taxable accounts. Assets with the highest expected growth may go in Roth accounts, where growth is never taxed.
- **Tax-loss harvesting**: selling investments at a loss to realize losses that offset gains, then buying a similar but not identical investment to stay invested. Net capital losses can offset up to $3,000 of ordinary income a year, and the rest carries forward.
- **Deferral**: holding winners rather than selling, since gains are taxed only when realized, and holding more than a year for lower long-term rates.

The **wash sale** rule limits harvesting: if the investor buys a substantially identical security within 30 days before or after the sale, the loss is disallowed for now and added to the cost of the new shares (IRS Publication 550). Investors therefore switch, for example, from one S&P 500 fund to a total market fund, rather than straight back into the same fund.

### Trusts and estate planning

Estate planning decides who receives a person's assets, when and how, at the least cost in tax and delay. A will directs assets through probate, the court process of settling an estate, which is public and can be slow. Trusts are the main tool for doing better:

| | Revocable (living) trust | Irrevocable trust |
|---|---|---|
| Can the creator change it? | Yes, at any time | Generally no |
| Assets in creator's taxable estate? | Yes | Usually no, if properly set up |
| Avoids probate? | Yes, for assets placed in it | Yes |
| Protection from creditors | No | Often yes |
| Typical use | Privacy, managing assets if the creator becomes unable, smooth transfer | Moving future growth out of the estate, protecting heirs, special needs, life insurance |

A **revocable trust** is mainly about control and convenience. An **irrevocable trust** gives up control in return for tax and protection benefits; examples include grantor retained annuity trusts (GRATs), which pass future growth on an asset to heirs at little gift tax cost, and irrevocable life insurance trusts.

Two federal rules shape most US plans. First, the **estate tax exemption**: in 2027 each person can pass $15.48 million in lifetime gifts and at death free of federal estate and gift tax, and a surviving spouse can use the unused part of the other's ("portability"); amounts above it are taxed at up to 40%. Each person can also give $20,000 a year to any number of people in 2027 without using the exemption. Second, the **step-up in basis**: assets inherited at death take a cost basis equal to their value at death, so unrealized gains are never taxed. This often makes it better to give cash during life and keep highly appreciated assets until death, and it interacts with the decision to sell concentrated positions.

---

## III. Special Situations

### Concentrated positions

Many wealthy clients made their money in one company: a founder's shares, an executive's stock awards, an inherited family holding. A **concentrated position** (often defined as more than 10% to 20% of a portfolio in one stock) carries large company-specific risk that markets do not reward. Many once-great companies have lost most of their value. But selling triggers capital gains tax, and clients often feel attached to the stock.

Tools to reduce the risk include:

- Staged selling over several years, spreading the tax, often through a prearranged Rule 10b5-1 trading plan for company insiders, which needs a cooling-off period of at least 90 days for directors and officers before the first trade.
- A **collar**: buying a put option and selling a call option on the stock, which limits losses below the put's strike in return for giving up gains above the call's strike, often at little net cost.
- An **exchange fund**: contributing shares to a partnership with other investors' concentrated stocks; after at least seven years, each investor can take out a diversified basket without a taxable sale.
- A charitable remainder trust, which can sell the stock without immediate tax, pays the client income for years and leaves the rest to charity.
- Holding until death to get the step-up, when the client is older and can bear the risk.

### Turning wealth into income

In retirement the problem reverses: the client spends from the portfolio, and the order of returns matters. **Sequence-of-returns risk** is the risk that poor returns come early in retirement, while withdrawals are being made, which can do lasting damage. Example: a retiree with $1,000,000 withdraws $50,000 at the start of each year. If returns are −20% then +20%, the portfolio ends year 2 at $852,000; if they are +20% then −20%, at $872,000, although the returns are the same in a different order.

The planning process usually works like this:

```mermaid
flowchart TD
    A[Estimate spending: essential and discretionary] --> B[Count guaranteed income: Social Security, pensions]
    B --> C[Cover essential spending gap with safe sources: bonds, TIPS ladder, annuity]
    C --> D[Fund discretionary spending from a diversified portfolio]
    D --> E[Set a withdrawal rate and rules to adjust it]
    E --> F[Review yearly: markets, spending, health, taxes]
```

A **safe withdrawal rate** is a rate of spending that would have lasted through bad historical periods. Bengen (1994) found that 4% of the starting portfolio, raised each year for inflation, lasted at least 30 years in every US period he tested with a stock-and-bond mix; later work stresses that the safe rate depends on valuations, fees, flexibility and how long the retiree lives. An **annuity**, a contract with an insurer that pays income for life, removes the risk of outliving savings at the cost of liquidity and money left to heirs. Delaying Social Security from 67 (the full retirement age for people born in 1960 or later) to 70 raises the benefit by 8% for each year of delay, a form of inflation-protected annuity that many advisers consider good value for healthy clients.

### Families and family offices

Wealth that lasts for generations needs more than investing. Families face questions of governance (who decides, and how), education (preparing heirs to manage money and responsibility), philanthropy and keeping the family together. Many use family meetings, a written family constitution and foundations or donor-advised funds for giving.

Very wealthy families may set up a **family office**, a private firm that manages the family's investments, taxes, legal affairs, philanthropy and often personal administration. A single-family office serves one family and usually makes sense only for very large fortunes; multi-family offices share the cost among several families. Family offices often invest like endowments, with long horizons and many private investments.

---

## IV. The Adviser's Role

### Behavioral coaching

Clients make predictable mistakes: selling after markets fall, buying after they rise, chasing last year's winners, trading too much, and holding too much of what they know. These patterns cause a **behavior gap**, the difference between the returns funds earn and the returns their investors earn, because investors buy and sell at the wrong times. Morningstar's 2026 "Mind the Gap" study found that over the 10 years to the end of 2025, US fund investors earned 8.7% a year while their funds returned 9.9%, a gap of 1.2 percentage points a year (Morningstar 2026). A 2026 Financial Analysts Journal article argues that this measure overstates the cost of bad timing, so the size of the gap is debated.

**Behavioral coaching** is the adviser's work of preventing these mistakes: setting expectations in advance, agreeing rules for rebalancing, reminding clients of their plan and goals when markets fall, and framing decisions so that fear and excitement do less harm. Vanguard's "Adviser's Alpha" research estimates that good advice can add about 3% a year in net return, with coaching one of the largest and most variable parts, though such estimates depend on assumptions. Coaching is hardest to measure, and often most valuable, in the worst markets.

---

## V. How We Know

- Human capital models come from life-cycle economics (Merton, Samuelson and Bodie) and applied work such as Ibbotson and others (2007), which value future earnings and their correlation with markets.
- Safe withdrawal rates were found by testing spending rules against historical return sequences (Bengen 1994; the Trinity study, 1998) and with simulations.
- The behavior gap is measured by comparing funds' time-weighted returns with dollar-weighted (investor) returns, using monthly flows.
- Tax and estate rules come from the Internal Revenue Code and IRS guidance, which set limits that are indexed each year.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Young people should take risk because they are young." | It depends on human capital: a young person with volatile, market-linked income may need more bonds. |
| "Risk tolerance is one number from a questionnaire." | It has two parts, ability and willingness, which can disagree. |
| "Tax-loss harvesting means getting out of the market." | You buy a similar but not substantially identical investment, so you stay invested. |
| "A revocable trust saves estate tax." | Its assets stay in your taxable estate; its benefits are probate avoidance, privacy and management. |
| "Average returns decide whether retirement money lasts." | The order of returns matters too; early losses during withdrawals do lasting harm. |
| "An adviser's value is picking investments." | Much of the value is in planning, taxes and coaching clients through hard markets. |

---

## VII. Open Questions

- **The right withdrawal rate.** With different valuations and longer lives, is 4% too high or too low, and how much flexibility should retirees build in?
- **Annuities.** Many economists see annuities as valuable, yet few retirees buy them (the "annuity puzzle"); why, and should defaults change?
- **Step-up in basis.** Proposals to tax gains at death have come and gone; a change would reshape estate and concentrated stock planning.
- **Advice for everyone.** Whether robo-advisers and lower-cost models can deliver planning and coaching to people without large wealth is an open question.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz portfolio-management.private-wealth` to record how you did and schedule reviews.

1. [recall] What is human capital?
   <details><summary>Answer</summary>

   The present value of a person's expected future earnings.
   </details>

2. [explain] Why might a young stockbroker hold more bonds than a young tenured teacher?
   <details><summary>Answer</summary>

   The stockbroker's income is stock-like and moves with markets, so their total wealth already has a lot of equity risk; the teacher's steady income is bond-like.
   </details>

3. [explain] What is the difference between risk capacity and risk tolerance?
   <details><summary>Answer</summary>

   Capacity is the ability to bear losses without harming essential goals; tolerance (willingness) is how much loss the client is willing to accept.
   </details>

4. [apply] An investor sells a fund at a $10,000 loss and buys back the same fund 20 days later. What happens to the loss?
   <details><summary>Answer</summary>

   It is a wash sale: the loss is disallowed for now and added to the cost basis of the new shares.
   </details>

5. [recall] What is the step-up in basis?
   <details><summary>Answer</summary>

   Inherited assets take a cost basis equal to their value at death, so gains before death are never taxed.
   </details>

6. [apply] A retiree has $1,000,000 and withdraws $50,000 at the start of each year. Returns are −20% in year 1 and +20% in year 2. What is the portfolio worth at the end of year 2?
   <details><summary>Answer</summary>

   (1,000,000 − 50,000) × 0.8 = 760,000; (760,000 − 50,000) × 1.2 = $852,000.
   </details>

7. [misconception] "A revocable living trust removes assets from my taxable estate." True or false?
   <details><summary>Answer</summary>

   False. Assets in a revocable trust stay in the creator's estate; an irrevocable trust is needed for that.
   </details>

8. [explain] What is the behavior gap, and how does coaching address it?
   <details><summary>Answer</summary>

   It is the shortfall of investors' returns below their funds' returns, caused by buying and selling at the wrong times. Coaching sets expectations and rules in advance and keeps clients on their plan in bad markets.
   </details>

---

## Key References

- **Ibbotson, R. G., M. A. Milevsky, P. Chen and K. X. Zhu (2007).** *Lifetime Financial Advice: Human Capital, Asset Allocation, and Insurance.* CFA Institute Research Foundation.
- **Bengen, W. P. (1994).** "Determining Withdrawal Rates Using Historical Data." *Journal of Financial Planning* 7(4): 171–180.
- **Internal Revenue Service (2026).** Publication 550, *Investment Income and Expenses.* https://www.irs.gov/publications/p550
- **Internal Revenue Service (2026).** Inflation adjustments for tax year 2027 (estate tax exclusion $15.48 million; annual gift exclusion $20,000).
- **Securities and Exchange Commission (2022).** Final rule, "Insider Trading Arrangements and Related Disclosures" (Rule 10b5-1 amendments).
- **Morningstar (2026).** *Mind the Gap 2026*, study of US investor returns to December 31, 2025, as summarized by Advisor Perspectives. https://www.advisorperspectives.com/commentaries/2026/08/21/what-advisors-can-learn-from-the-investor-return-gap
- **Vanguard (2022).** "Putting a Value on Your Value: Quantifying Adviser's Alpha."
- **CFA Institute (2026).** CFA Program Level III curriculum: Private Wealth pathway. https://www.cfainstitute.org/programs/cfa-program

---

## Glossary

| Term | Definition |
|------|------------|
| **Goals-based investing** | Building a plan around specific goals, each with an amount, date and priority. |
| **Life cycle** | The stages of a person's financial life, from building wealth to drawing it down. |
| **Human capital** | The present value of a person's expected future earnings. |
| **Total wealth** | Human capital plus financial capital. |
| **Risk capacity** | The ability to bear losses without harming essential goals. |
| **Risk tolerance** | The willingness to bear losses. |
| **Asset location** | Choosing which type of account holds each asset to reduce tax. |
| **Tax-loss harvesting** | Realizing losses to offset gains while staying invested. |
| **Wash sale** | A sale at a loss with a substantially identical purchase within 30 days, so the loss is deferred. |
| **Revocable trust** | A trust its creator can change; assets stay in the creator's estate. |
| **Irrevocable trust** | A trust that generally cannot be changed, used to remove assets from an estate. |
| **Estate tax exemption** | The amount a person can pass free of federal estate and gift tax. |
| **Step-up in basis** | Resetting an inherited asset's cost basis to its value at death. |
| **Concentrated position** | A large share of a portfolio in one stock. |
| **Collar** | A bought put and sold call that limit losses and gains on a stock. |
| **Exchange fund** | A partnership that pools concentrated stocks so investors can diversify without a taxable sale. |
| **Sequence-of-returns risk** | The risk that poor returns early in retirement do lasting harm. |
| **Safe withdrawal rate** | A spending rate that would have lasted through bad historical periods. |
| **Annuity** | An insurance contract that pays income, often for life. |
| **Family office** | A private firm that manages a wealthy family's investments and affairs. |
| **Behavior gap** | The shortfall of investors' returns below their funds' returns. |
| **Behavioral coaching** | Helping clients avoid costly emotional investment decisions. |
