---
type: concept-primer
title: Managing Bond Portfolios
status: stable
node: fixed-income.bond-portfolios
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/bond-portfolios.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Managing Bond Portfolios

Knowing how one bond works is the start; managing many of them for a client is the job. A bond portfolio manager must decide what the bonds are for, how to measure success, how much interest rate and credit risk to take, how to spread maturities, whether to hold single bonds or funds, and when to try to beat the market. The answers differ for a retiree who needs income, a pension fund that must pay pensions for 50 years, and a fund that competes with an index. This primer explains why investors hold bonds, where bond returns come from, how benchmarks and index funds work, the main ways to structure a portfolio, how institutions invest against their liabilities, and the bets that active managers make.

This primer teaches. It is not investment advice. Examples use round numbers to show methods.

Sister primers: [How Bonds Work](how-bonds-work.md), [Return and Risk](../equity-investing/return-and-risk.md), [Analyst Workflow](../equity-investing/analyst-workflow.md)

---

## I. Why Hold Bonds

### The roles of a bond portfolio

Before choosing bonds, a manager must know what the portfolio is for. The main roles are:

- **Income**: a steady stream of interest to spend, as for many retirees.
- **Diversification**: high-quality bonds have often risen when shares fell, as in 2008 and early 2020, which steadies a mixed portfolio. That link is not reliable: in 2022, when inflation drove rates up, bonds and shares fell together.
- **Liability matching**: paying known amounts on known dates, such as pensions, insurance claims, or a child's tuition in eight years. Holding assets whose cash flows match future payments is called **liability matching**.
- **Liquidity and safety**: a reserve that keeps its value and can be sold quickly, such as short Treasuries.
- **Return**: some investors, especially in high yield or emerging-market debt, hold bonds mainly for return, accepting more credit risk.

The role decides the strategy. A diversifier should hold high-quality, fairly long bonds, because those rise most when shares fall in a recession. An income seeker may accept more credit risk. A liability matcher cares about matching dates and durations, not about beating an index.

---

## II. Where Bond Returns Come From

### The building blocks of return

A bond portfolio's return over a year can be split into parts:

```mermaid
flowchart TD
    A[Total bond return] --> B[Yield: coupon income and pull to par]
    A --> C[Roll-down: price gain as bonds age along an upward-sloping curve]
    A --> D[Rate change: about minus duration × change in yield]
    A --> E[Spread change: about minus spread duration × change in spread]
    A --> F[Credit losses: defaults and downgrades]
```

- **Yield**: if nothing else changes, a portfolio earns about its yield to maturity.
- **Roll-down**: when the yield curve slopes upward, a bond's yield falls as it gets closer to maturity, so its price rises. A 5-year bond yielding 4.0% becomes a 4-year bond a year later; if 4-year bonds yield 3.8%, its yield falls by 0.2 point, and with a duration of about 3.7 its price rises about 0.7%.
- **Rate changes**: a change in yields moves prices by about minus duration times the change.
- **Spread changes**: for corporate bonds, a change in credit spreads moves prices by about minus spread duration times the change.
- **Credit losses**: defaults and downgrades subtract from return.

Example: a portfolio yields 5.0% with a duration of 6. Over a year, Treasury yields rise by 0.5 point and corporate spreads narrow by 0.1 point, with a spread duration of 3. The return is about 5.0% − (6 × 0.5%) + (3 × 0.1%) = 5.0% − 3.0% + 0.3% = 2.3%. A rise of 5.0 ÷ 6 = 0.83 point in yields would wipe out a whole year's income; this "breakeven" shows how much cushion the yield gives.

### Starting yield predicts long-run returns

Over short periods, rate changes dominate bond returns. Over longer periods, yield dominates. For a high-quality bond index, the yield at the start has been a very good guide to the average return over the next five to ten years. When rates rise, prices fall, but coupons and maturing bonds are reinvested at higher yields, so over a horizon close to the portfolio's duration the two effects roughly offset.

This makes **starting yield** the single most useful number for setting expectations. When high-quality bond yields were near 2% in 2020 and 2021, investors could expect low returns for years. With yields of 4% to 5% in 2026, the long-run outlook for bonds was much better. It also means that the losses of 2022, painful as they were, raised the returns bond investors could expect afterward.

---

## III. Benchmarks and Indexing

### Bond benchmarks

A **bond benchmark** is an index that defines the market a manager invests in and is measured against. The most used benchmark for US investment-grade bonds is the Bloomberg US Aggregate Bond Index ("the Agg"). It holds more than 13,000 fixed-rate, taxable, investment-grade bonds: Treasuries, agency debt, agency MBS, corporate bonds and some others, each weighted by its market value. Its duration has been about 6 years in recent years. Other benchmarks cover Treasuries, short-term bonds, municipal bonds, high yield, inflation-linked bonds or global bonds.

Market-value weighting has a strange effect in bonds: the borrowers with the most debt get the biggest weights. In shares, a bigger weight means a more valuable company; in bonds, it means a more indebted one. And the Agg's mix shifts as borrowing shifts: as the US government borrowed more after 2008, Treasuries became a larger part of the index, and the index's duration lengthened. Investors who simply track the index take whatever risk borrowers choose to create, which is why some use custom benchmarks matched to their own needs.

### Index funds and tracking error

An index fund tries to earn the benchmark's return at low cost. With shares, a fund can buy every stock in the index. With bonds, it cannot: there are too many, most trade rarely, and buying small amounts of each would be costly. So bond index funds use **stratified sampling**: they divide the index into cells by sector, maturity, credit quality and other features, and hold a smaller set of bonds that matches each cell's weight, duration and other characteristics.

The result is close to the index but not identical. **Tracking error** is the standard deviation of the difference between the fund's return and the index's return. Good core bond index funds keep it low and charge very little (often 0.03% to 0.05% a year). Enhanced index funds take small, controlled bets to try to beat the index by a little, with somewhat higher tracking error.

---

## IV. Building a Portfolio

### Ladders, bullets and barbells

How maturities are spread changes how a portfolio behaves. Three structures are common:

| Structure | What it holds | Strengths | Used for |
|---|---|---|---|
| **Bond ladder** | Equal amounts maturing every year, for example 1 to 10 years | Steady cash each year, reinvestment spread over time, simple | Individuals seeking income |
| **Bullet** | Bonds maturing around one date | Matches a single future need | Saving for a known payment |
| **Barbell** | Very short and very long bonds, nothing in between | Liquidity from short bonds and high convexity from long ones | Bets on the curve flattening, or liquidity needs |

Example of a ladder: an investor puts $500,000 into ten "rungs" of $50,000 each, maturing in 1, 2, 3 and so on up to 10 years. Each year, one rung matures; the investor spends the money or reinvests it in a new 10-year bond at the top of the ladder. The ladder's yield moves toward current rates gradually, so the investor never has to guess the best moment to invest everything. Ladders are popular with individuals for Treasuries, CDs and municipal bonds.

A bullet and a barbell can have the same duration but react differently when the yield curve changes shape. If long rates fall more than short ones (the curve flattens), the barbell gains more. If the curve steepens, the bullet usually does better.

### Single bonds or funds

Individual investors can hold single bonds or funds, and each has a place:

- **Single bonds** mature on a known date for a known amount (if the issuer pays), which suits liability matching and ladders. But buying small amounts is costly, and diversifying across many corporate issuers needs a large portfolio.
- A **bond fund** (mutual fund or ETF) holds hundreds or thousands of bonds, is managed for the investor, and can be bought or sold any day. But a fund never matures: it keeps buying new bonds to keep its duration steady, so its value has no date on which it must return to a known amount. A fund with a duration of 6 behaves like a 6-year bond forever.
- Bond ETFs trade all day on exchanges. In calm markets their prices stay close to the value of their bonds. In March 2020, when bond markets froze, some large corporate bond ETFs traded several percent below the value of their holdings. Many analysts concluded that the ETFs were showing real prices faster than the illiquid bonds themselves.
- A **target-maturity ETF** (defined-maturity ETF) holds bonds that all mature in one year and then pays out its value and closes, giving fund diversification with a bond-like end date. Investors can build ladders from them.
- Separately managed accounts hold single bonds owned directly by the investor, chosen by a manager; they are common for wealthy investors in municipal bonds, where they allow tax management.

---

## V. Liability-Driven Investing

### Investing against what is owed

Pension funds and insurance companies must pay known or estimated amounts far into the future. For them, the right measure of risk is not the ups and downs of their assets alone, but the gap between their assets and their liabilities. Managing a portfolio to cover liabilities is **liability-driven investing** (LDI).

A defined benefit pension plan measures its **funded status**: the value of its assets divided by the present value of its promised pensions. The liabilities are discounted at a high-quality corporate bond yield, so they behave like a long bond with a duration often of 10 to 15 years. If rates fall, the value of the liabilities rises sharply. A plan that holds mostly shares and short bonds can see its funded status fall even in a year when its assets rise.

LDI uses three main tools:

- **Immunization**: match the duration and present value of the assets to those of the liabilities, and rebalance as both change, so that rate moves affect both sides equally.
- **Cash-flow matching**: buy bonds whose coupons and principal arrive exactly when each payment is due. It is the safest method and the most expensive, and it removes even yield curve risk.
- **Hedging funded status**: hold enough long bonds, often with interest rate swaps or Treasury futures added, to cover a chosen share (the hedge ratio) of the liabilities' rate sensitivity. Many corporate plans raise the hedge ratio as their funded status improves, shifting from shares to long bonds (a "glide path").

LDI has its own risks. In September 2022, UK pension funds that used borrowed money in LDI strategies were forced to sell long gilts when yields jumped, which pushed yields up further, and the Bank of England had to step in to buy gilts. The lesson was that leverage and margin calls can turn a hedge into a source of instability.

---

## VI. Active Strategies

### The bets active managers make

**Active management** tries to beat the benchmark by taking positions that differ from it. In bonds, the main bets are:

- **Duration**: holding a longer duration than the benchmark if the manager expects yields to fall, or shorter if they expect yields to rise.
- **Yield curve**: positioning for the curve to steepen or flatten, for example with a barbell or a bullet, or by holding more of the maturities the manager thinks are cheap.
- **Sector**: holding more corporate bonds or MBS than the benchmark when their spreads look attractive, and fewer when spreads look tight.
- **Security selection**: picking bonds whose issuers the manager's credit analysts think are better than their spreads suggest, and avoiding those likely to be downgraded.
- **Carry**: holding higher-yielding bonds to earn more income and roll-down, as long as prices do not move against the position.

Managers report and are judged on each bet's contribution, using the return building blocks above. Active bond funds have done better against their benchmarks in some periods than active equity funds, but S&P's SPIVA reports show that most still lag over long periods after fees, and studies find that much of the extra return the winners earn comes from holding more credit risk than the index. That means they tend to do worst exactly when credit spreads widen in a crisis, when investors most want bonds to be safe. An investor comparing a manager with an index should check whether the "skill" is just extra credit risk.

### Overlays with derivatives

Managers often change risk with derivatives instead of trading bonds:

- **Treasury futures** add or remove duration quickly and cheaply.
- **Interest rate swaps** change duration and are central to LDI.
- **Credit default swaps** and CDS indexes add or remove credit risk across many issuers at once.

A derivatives position laid on top of a portfolio of bonds to change its overall risk is an **overlay**. Overlays let a manager keep the bonds they have chosen while adjusting duration or credit exposure in minutes, but they add leverage, counterparty risk and margin calls, which must be managed carefully (as the 2022 UK pension crisis showed).

---

## VII. How We Know

- Index providers publish the holdings, rules and returns of their benchmarks, so anyone can measure what the market returned and how much risk it took.
- The link between starting yield and later returns has been tested on many decades of US bond index data; it is strong for high-quality bonds and weaker for high yield, where credit losses vary more.
- Studies of active bond funds, such as S&P's SPIVA reports and academic research, compare funds with their benchmarks and break down where their extra return came from; several found that much of it came from extra credit risk.
- The 2020 bond ETF discounts and the 2022 UK LDI crisis were studied in detail by central banks and regulators, which published reports on what happened.

---

## VIII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A bond fund will get back to its starting value like a bond at maturity." | A fund never matures. It keeps its duration constant, so it has no date on which it returns a known amount. |
| "Rising rates are a disaster for long-term bond investors." | Prices fall at first, but reinvestment at higher yields raises returns later; over a horizon near the duration the effects roughly offset. |
| "The Agg is a neutral, safe choice." | Its weights follow who borrows most, and its duration and mix shift with government and corporate borrowing. |
| "Active bond managers who beat the index are skilled." | Many beat the index by holding more credit risk, which shows up as losses when spreads widen. |
| "A ladder protects against all rate risk." | It spreads reinvestment over time, but the bonds still lose market value if rates rise before they mature. |
| "Liability hedging removes all risk for a pension fund." | It reduces rate risk, but leverage, collateral calls and longevity and credit risks remain. |

---

## IX. Open Questions

- **Bonds as diversifiers.** Whether high-quality bonds will again reliably rise when shares fall depends on whether inflation or growth drives markets. After 2022, many investors are less sure.
- **Index weighting.** Whether bond investors should keep using market-value-weighted benchmarks that reward the biggest borrowers, or move to weights based on fundamentals, is debated.
- **Liquidity in stress.** As more bonds are held in daily-liquid funds and ETFs, regulators debate whether funds can meet large redemptions in a crisis without forcing fire sales.
- **Private credit in fixed income.** More bond portfolios add private loans for higher yield. How to measure their risk, which is hidden by infrequent pricing, is still unsettled.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz fixed-income.bond-portfolios` to record how you did and schedule reviews.

1. [recall] Name four roles a bond portfolio can play.
   <details><summary>Answer</summary>

   Income, diversification against shares, liability matching, liquidity and safety (and, for some, return).
   </details>

2. [apply] A portfolio yields 4.0% with a duration of 5. Yields rise by 0.6 point over the year and spreads do not change. About what is the return?
   <details><summary>Answer</summary>

   About 4.0% − (5 × 0.6%) = 4.0% − 3.0% = 1.0%.
   </details>

3. [explain] Why is starting yield a good guide to long-run bond returns?
   <details><summary>Answer</summary>

   Over a horizon near the portfolio's duration, price losses from rising rates are offset by reinvesting at higher yields (and the reverse), so the return ends close to the starting yield.
   </details>

4. [recall] Why do bond index funds use stratified sampling instead of buying every bond?
   <details><summary>Answer</summary>

   There are too many bonds, most trade rarely, and buying small amounts of each would be costly. Sampling matches the index's characteristics with fewer bonds.
   </details>

5. [apply] An investor builds a 5-rung ladder with $200,000. How much goes in each rung, and what happens each year?
   <details><summary>Answer</summary>

   $40,000 per rung, maturing in 1 to 5 years. Each year one rung matures and is spent or reinvested in a new 5-year bond.
   </details>

6. [explain] Why can a pension plan's funded status fall in a year when its assets rise?
   <details><summary>Answer</summary>

   Its liabilities behave like a long bond. If rates fall, their present value can rise more than the assets, especially if the assets are mostly shares and short bonds.
   </details>

7. [explain] Why should an investor look closely at an active bond fund that has beaten its benchmark?
   <details><summary>Answer</summary>

   Much of the extra return may come from holding more credit risk than the index, which will hurt when spreads widen in a crisis.
   </details>

8. [misconception] "My bond fund lost 10% when rates rose, but it will come back to par at maturity like my bonds would." What is wrong?
   <details><summary>Answer</summary>

   A fund never matures. It keeps buying new bonds to hold its duration steady, so there is no date when it must return to a set value. (Its higher yield will raise future returns, though.)
   </details>

---

## Key References

- **CFA Institute (2026).** CFA Program curriculum, Level III: "Overview of Fixed-Income Portfolio Management", "Liability-Driven and Index-Based Strategies", "Yield Curve Strategies" and "Fixed-Income Active Management: Credit Strategies". https://www.cfainstitute.org/programs/cfa-program
- **Fabozzi, F. J. (2021).** *Bond Markets, Analysis, and Strategies*, 10th ed. Pearson.
- **Leibowitz, M. L., and S. Homer (2004).** *Inside the Yield Book*, revised ed. Bloomberg Press.
- **Bloomberg (2026).** "Bloomberg US Aggregate Index" factsheet and *Bloomberg Index Methodology*. https://www.bloomberg.com/professional/products/indices/
- **Bank of England (2022).** *Financial Stability Report*, December 2022, on the LDI episode. https://www.bankofengland.co.uk/financial-stability-report/2022/december-2022
- **S&P Dow Jones Indices (2026).** *SPIVA U.S. Scorecard*, Mid-Year 2026. https://www.spglobal.com/spdji/en/research-insights/spiva/

---

## Glossary

| Term | Definition |
|------|------------|
| **Liability matching** | Holding assets whose cash flows match known future payments. |
| **Roll-down** | The price gain as a bond's yield falls along an upward-sloping curve while it ages. |
| **Starting yield** | A portfolio's yield at the start of a period; a strong guide to its long-run return. |
| **Bond benchmark** | An index that defines a bond market and against which a manager is measured. |
| **Stratified sampling** | Matching an index's characteristics cell by cell with fewer bonds. |
| **Tracking error** | The standard deviation of the difference between a portfolio's and its benchmark's returns. |
| **Bond ladder** | Equal amounts of bonds maturing in successive years. |
| **Bullet** | A portfolio of bonds maturing around one date. |
| **Barbell** | A portfolio of very short and very long bonds. |
| **Bond fund** | A mutual fund or ETF holding many bonds; it never matures. |
| **Target-maturity ETF** | An ETF whose bonds all mature in one year, after which it pays out and closes. |
| **Liability-driven investing** | Managing assets to cover a set of future liabilities. |
| **Funded status** | A pension plan's assets divided by the present value of its liabilities. |
| **Immunization** | Matching asset and liability duration and present value so rate moves affect both alike. |
| **Cash-flow matching** | Buying bonds whose payments arrive exactly when each liability is due. |
| **Active management** | Taking positions different from the benchmark to try to beat it. |
| **Carry** | The return from holding higher-yielding bonds if prices do not change. |
| **Overlay** | A derivatives position on top of a bond portfolio that changes its overall risk. |
