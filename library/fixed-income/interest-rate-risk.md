---
type: concept-primer
title: Duration, Convexity and Interest Rate Risk
status: stable
node: fixed-income.interest-rate-risk
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/interest-rate-risk.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Duration, Convexity and Interest Rate Risk

In 2022 the Federal Reserve raised interest rates faster than at any time in four decades, and the broad US investment-grade bond market lost about 13%, its worst year on record. Long-term Treasury bonds lost about 30%. The next March, Silicon Valley Bank failed, largely because it held long-term bonds whose value had fallen with rising rates. Bonds are often called safe, and their payments may be certain, but their prices are not. This primer explains how much a bond's price moves when rates change, and the tools professionals use to measure it: Macaulay and modified duration, money duration and DV01, convexity, effective and key rate durations, and how reinvestment risk works against price risk. These tools let a manager say exactly how much risk a bond portfolio takes, and change it on purpose.

This primer teaches. It is not investment advice. The examples use round numbers to show the method; real bonds pay coupons twice a year, which changes the figures slightly.

Sister primers: [How Bonds Work](how-bonds-work.md), [Return and Risk](../equity-investing/return-and-risk.md)

---

## I. Why Prices Move With Rates

### Fixed cash flows, changing discount rates

A bond's price is the present value of its coupons and principal, discounted at the market yield for bonds like it. The cash flows are fixed by the contract. When market yields change, the same cash flows are discounted at a new rate, and the price must move:

- When yields rise, each future payment is worth less today, so the price falls.
- When yields fall, the price rises.

This is **interest rate risk**: the risk that a bond's price falls because market yields rise. It is the largest risk for high-quality bonds such as Treasuries, which have almost no risk of default.

Not all bonds move the same amount. Two features matter most:

- **Maturity.** Payments far in the future are discounted over many years, so a change in the rate compounds many times. A 30-year bond moves far more than a 2-year bond.
- **Coupon.** A bond with a low coupon gets most of its value from the principal at the end, which is far away. A high-coupon bond gets more value early. So, for the same maturity, a low-coupon bond moves more.

A rule such as "long bonds are risky" is too rough to manage money. A manager needs one number that combines maturity, coupon and yield, and says how much the price will move. That number is duration.

---

## II. Duration

### Macaulay duration

In 1938 the economist Frederick Macaulay proposed measuring a bond's length not by its final maturity, but by the average time until its cash flows arrive, with each time weighted by the share of the bond's value paid then. This is **Macaulay duration**.

Take a 5-year bond with a 5% annual coupon, priced to yield 5% (so its price is 100):

| Year | Cash flow | Present value at 5% | Share of price | Year × share |
|---|---|---|---|---|
| 1 | 5 | 4.76 | 4.8% | 0.048 |
| 2 | 5 | 4.54 | 4.5% | 0.091 |
| 3 | 5 | 4.32 | 4.3% | 0.130 |
| 4 | 5 | 4.11 | 4.1% | 0.165 |
| 5 | 105 | 82.27 | 82.3% | 4.114 |
| Total | | 100.00 | 100% | **4.55 years** |

Most of the value comes at year 5, but the coupons pull the average forward, so the Macaulay duration is 4.55 years, not 5. A **zero-coupon bond** pays only at maturity, so its Macaulay duration equals its maturity. Every coupon bond has a Macaulay duration shorter than its maturity.

### Modified duration

Macaulay duration is measured in years, but a manager wants to know the price change. **Modified duration** gives it:

> Modified duration = Macaulay duration ÷ (1 + yield per period)

> Percentage price change ≈ − modified duration × change in yield

For the 5-year bond, modified duration is 4.55 ÷ 1.05 = 4.33. If its yield rises by 1 percentage point, from 5% to 6%, its price should fall by about 4.33%. The true fall, from repricing the bond at 6%, is 4.21%: the estimate is close, but not exact (section III explains why).

Modified duration is the main number for interest rate risk. A bond fund that reports a duration of 6 years is saying that a 1-point rise in yields should cost it about 6% of its value. The Bloomberg US Aggregate Bond Index, the main benchmark for US investment-grade bonds, has had a duration of about 6 years in recent years.

### Money duration and DV01

Percentages are not enough to hedge or to set limits: a trader needs dollars.

- **Money duration** is modified duration times the market value. A $10 million holding of the 5-year bond has a money duration of 4.33 × $10 million = $43.3 million: a 1-point rise in yield loses about $433,000.
- **DV01** (dollar value of one basis point, also called PVBP) is the price change for a 0.01 percentage point (one basis point) change in yield. For the $10 million holding it is $10 million × 4.33 × 0.0001 = about $4,330.

DV01 adds up across positions, so a desk can sum the DV01 of all its bonds and hedges to see its total exposure. To hedge, a trader takes a position with the opposite DV01: for example, enough Treasury futures to lose $4,330 for each basis point the bonds gain.

### What makes duration longer or shorter

Duration follows from the features that make prices move:

- **Longer maturity → longer duration.** The 30-year version of the same 5% bond has a Macaulay duration of about 16.1 years and a modified duration of about 15.4.
- **Higher coupon → shorter duration**, because more value arrives early.
- **Higher yield → shorter duration**, because distant payments are discounted more heavily and weigh less.
- **Zero-coupon bonds** have the longest duration for their maturity. A 10-year zero at 5% has a modified duration of 10 ÷ 1.05 = 9.5.

Floating-rate notes reset their coupon to market rates every few months, so their duration is only the time to the next reset, close to zero. That is why they are used to avoid interest rate risk.

---

## III. Convexity

### The curve in the price-yield line

Duration treats the link between price and yield as a straight line. It is really a curve that bends upward: as yields fall, prices rise faster and faster; as yields rise, prices fall more and more slowly. This bend is **convexity**.

The chart shows the 30-year 5% bond. The red line is its true price at each yield. The blue line is the straight-line estimate from its modified duration of 15.4.

```mermaid
---
config:
  xyChart:
    width: 340
    height: 300
  themeVariables:
    xyChart:
      plotColorPalette: "#dc2626, #2563eb"
---
xychart-beta
  title "30-year 5% bond: true price vs duration estimate"
  x-axis "Yield (%)" ["2", "3", "4", "5", "6", "7", "8"]
  y-axis "Price" 40 --> 180
  line [167.2, 139.2, 117.3, 100.0, 86.2, 75.2, 66.2]
  line [146.1, 130.7, 115.4, 100.0, 84.6, 69.3, 53.9]
```

The red line is above the blue line everywhere except at 5%. So duration alone underestimates the gain when yields fall, and overstates the loss when yields rise. For small moves the gap is tiny; for large moves it is big. At 8%, duration says the bond would be worth 53.9; it is really worth 66.2.

### Correcting with convexity

Adding a convexity term fixes most of the error:

> Percentage price change ≈ − modified duration × Δy + ½ × convexity × (Δy)²

The second term is always positive for an ordinary bond, because (Δy)² is positive whichever way yields move. For the 5-year bond, convexity is about 23.9:

| Yield change | True price change | Duration only | Duration + convexity |
|---|---|---|---|
| +1 point | −4.21 | −4.33 | −4.21 |
| −1 point | +4.45 | +4.33 | +4.45 |
| +3 points | −11.98 | −12.99 | −11.91 |
| −3 points | +14.14 | +12.99 | +14.07 |

With the convexity term, the estimates are close even for a 3-point move. Convexity is good for the holder: of two bonds with the same duration and yield, the one with more convexity gains more when yields fall and loses less when they rise. Markets know this, so bonds with more convexity usually have slightly lower yields.

### Negative convexity and effective duration

Some bonds have cash flows that change when rates change, and for them the formulas above do not work.

- A **callable bond** can be repaid early by the issuer. When yields fall well below its coupon, the issuer will likely call it, so its price stops rising near the call price.
- A **mortgage-backed security** passes on homeowners' payments. When rates fall, homeowners refinance and repay early; when rates rise, they stay, and the security gets longer just when that hurts.

These securities have **negative convexity**: over some range of yields their price curve bends the wrong way, so they gain less when yields fall than they lose when yields rise. Investors are paid for this with higher yields.

To measure them, analysts use **effective duration**. They model the bond's cash flows (including calls or prepayments) at a yield a little higher and a little lower, price it both ways, and compute:

> Effective duration = (price if yields fall − price if yields rise) ÷ (2 × starting price × change in yield)

Effective duration is the right measure for any bond with options. For a plain bond it gives the same answer as modified duration.

---

## IV. Yield Curve Risk

### Parallel shifts and key rate durations

Duration assumes a **parallel shift**: every yield, short and long, moves by the same amount. Real yield curves rarely do that. In a "steepener", long yields rise more than short ones; in a "flattener", the opposite. From 2022 to 2023, short yields rose far more than long ones, and the curve inverted.

Two portfolios with the same duration can react very differently to a twist:

- A **bullet** portfolio holds bonds that all mature around one date, say 7 years.
- A **barbell** portfolio holds very short and very long bonds, say 2 years and 20 years, in amounts that give the same average duration.

If long yields rise and short yields stay put, the barbell loses more. To see these exposures, analysts use **key rate durations**: the price change for a 1-point move in the yield at one maturity (such as 2, 5, 10 or 30 years) with all other yields unchanged. The key rate durations of a portfolio add up to about its total duration, and show where along the curve its risk sits. Managers can then hedge or bet on the shape of the curve, not just its level.

---

## V. Reinvestment and the Investment Horizon

### Price risk against reinvestment risk

Rising rates are not all bad for a bond holder. Interest rate risk has two parts that pull against each other:

- **Price risk**: when yields rise, the bond's market price falls.
- **Reinvestment risk**: when yields fall, coupons (and principal that comes back early) must be reinvested at lower rates, so the total return falls.

A holder who must sell soon cares most about price risk. A holder who will keep the bond for many years and reinvest every coupon cares most about reinvestment risk. When yields rise, a long-term holder loses on price now but earns more on every reinvested coupon later.

At one horizon, the two effects roughly cancel: when the investment horizon equals the bond's Macaulay duration. For the 5-year 5% bond, an investor who holds for about 4.55 years earns close to the original 5% yield whether yields then rise or fall by a moderate amount (for a single shift soon after purchase). A zero-coupon bond has no coupons to reinvest, so holding it to maturity locks in its yield exactly; that is why zeros are used to fund known future payments.

### Immunization

**Immunization** uses this idea to protect a known future payment from rate changes. A pension fund that must pay $100 million in 10 years can buy bonds whose present value equals the present value of that payment and whose Macaulay duration is 10 years. If rates move in parallel, the gains and losses on price and reinvestment offset, and the money will be there.

Immunization needs care:

- Duration changes as time passes and as rates move, so the portfolio must be **rebalanced** to keep its duration matched.
- It protects only against parallel shifts. Matching each payment with a zero-coupon bond of the same date (cash-flow matching) removes even curve risk, but costs more.
- Liability-driven investing by pension funds and insurers extends the idea to whole sets of future payments.

---

## VI. Using Duration in Practice

### Setting and changing duration

Professional bond managers think in duration. A manager benchmarked to an index with a duration of 6 years sets a **duration target**: for example, 6.5 years if they expect yields to fall, or 5.5 if they expect them to rise. Moving duration away from the benchmark is one of the main active bets in bond management. The ways to change duration are:

- **Buying and selling bonds** of different maturities and coupons.
- **Treasury futures**: buying futures adds duration, selling them removes it, without moving the bonds themselves.
- **Interest rate swaps**: receiving a fixed rate adds duration; paying a fixed rate removes it.

Banks and insurers measure duration on both sides of the balance sheet. A bank funded with short-term deposits and holding long-term bonds or loans has a duration gap: if rates rise, its assets lose more value than its liabilities. Silicon Valley Bank had a large such gap in 2023; when depositors fled, it had to sell bonds at a loss, and it failed.

Duration has limits. It assumes all yields move in parallel, works well only for small moves, and, for credit bonds, ignores changes in credit spreads, which analysts measure separately with "spread duration".

---

## VII. How We Know

- Duration and convexity are mathematics: they follow from the present value formula, and anyone can check them by repricing a bond at a new yield, as the tables here do.
- How well they predict real price changes is tested against market data every day. For high-quality bonds and small moves, duration plus convexity explains most of the change; the rest comes from curve twists and spread changes.
- Effective durations for callable and mortgage securities depend on models of borrower behavior, so different firms report different numbers for the same bond. Model risk is real.
- Bank failures such as Silicon Valley Bank's were studied in official reviews (Federal Reserve 2023), which described the interest rate risk the bank took and how supervisors missed it.

---

## VIII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Treasuries are risk-free, so their prices are safe." | They have almost no default risk, but long Treasuries lost about 30% in 2022 when yields rose. |
| "Duration is the same as maturity." | Only for zero-coupon bonds. Coupon bonds have durations shorter than their maturities. |
| "A bond fund with a 6-year duration will lose 6% if rates rise." | About 6% for a 1-point rise in yields that are spread across the curve in parallel; other moves give other results. |
| "Rising rates are always bad for bond holders." | Prices fall, but coupons are reinvested at higher rates. Over a horizon near the duration, the effects roughly cancel. |
| "Duration gives the exact price change." | It is a straight-line estimate. Convexity makes the true change better than duration predicts. |
| "A callable bond behaves like a plain bond of the same maturity." | Its price stops rising near the call price, so it has negative convexity and needs effective duration. |

---

## IX. Open Questions

- **Bank regulation.** After 2023, regulators debated whether banks should mark more of their bonds to market and hold capital against interest rate risk in their banking book.
- **Correlation of bonds and stocks.** For about 20 years before 2022, bond prices tended to rise when stocks fell, so duration hedged equity risk. In 2022 both fell together. Whether that hedge will return depends on whether inflation stays the main driver of rates.
- **Model risk.** Effective duration for mortgage securities depends on how homeowners will refinance, which changes with technology and lending rules.
- **Term premium.** How much extra yield investors demand for holding long bonds, and why it rose after 2023, is still debated.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz fixed-income.interest-rate-risk` to record how you did and schedule reviews.

1. [recall] What does Macaulay duration measure?
   <details><summary>Answer</summary>

   The weighted average time to receive a bond's cash flows, weighted by the share of the bond's present value paid at each time.
   </details>

2. [apply] A bond has a modified duration of 7. About how much does its price change if yields rise by 0.5 percentage point?
   <details><summary>Answer</summary>

   About −7 × 0.5% = −3.5%. (Convexity would make the true fall a little smaller.)
   </details>

3. [apply] A $20 million position has a modified duration of 4. What is its DV01?
   <details><summary>Answer</summary>

   $20,000,000 × 4 × 0.0001 = $8,000 per basis point.
   </details>

4. [explain] Why does a zero-coupon bond have a longer duration than a coupon bond of the same maturity?
   <details><summary>Answer</summary>

   All its value comes at maturity, so the weighted average time to its cash flow is the full maturity. A coupon bond gets part of its value earlier, which shortens its duration.
   </details>

5. [explain] Why does duration alone underestimate the gain when yields fall?
   <details><summary>Answer</summary>

   The price-yield curve bends upward (convexity), so prices rise faster than the straight-line duration estimate as yields fall.
   </details>

6. [recall] Which measure should be used for a callable bond or a mortgage-backed security, and why?
   <details><summary>Answer</summary>

   Effective duration, because their cash flows change when rates change. It is computed by repricing the bond with modelled cash flows at higher and lower yields.
   </details>

7. [explain] At what horizon do price risk and reinvestment risk roughly cancel, and how is this used?
   <details><summary>Answer</summary>

   At a horizon equal to the bond's Macaulay duration. Immunization sets a portfolio's duration equal to the date of a known future payment to protect it from parallel rate moves.
   </details>

8. [misconception] "Two portfolios with the same duration have the same interest rate risk." What is wrong?
   <details><summary>Answer</summary>

   Only for parallel shifts. A barbell and a bullet with the same duration react differently when the curve twists; key rate durations show the difference.
   </details>

---

## Key References

- **Macaulay, F. R. (1938).** *Some Theoretical Problems Suggested by the Movements of Interest Rates, Bond Yields and Stock Prices in the United States since 1856.* National Bureau of Economic Research. https://www.nber.org/books-and-chapters/some-theoretical-problems-suggested-movements-interest-rates-bond-yields-and-stock-prices-united-states-1856
- **Fabozzi, F. J. (2021).** *Bond Markets, Analysis, and Strategies*, 10th ed. Pearson.
- **CFA Institute (2026).** CFA Program curriculum, Fixed Income, Levels I and II: "Interest Rate Risk and Return" and "Yield-Based Bond Duration Measures and Properties". https://www.cfainstitute.org/programs/cfa-program
- **Redington, F. M. (1952).** "Review of the Principles of Life-Office Valuations." *Journal of the Institute of Actuaries* 78(3): 286–340.
- **Federal Reserve (2023).** *Review of the Federal Reserve's Supervision and Regulation of Silicon Valley Bank.* Board of Governors of the Federal Reserve System, April 2023. https://www.federalreserve.gov/publications/files/svb-review-20230428.pdf
- **FINRA (2026).** Series 7 content outline. https://www.finra.org/registration-exams-ce/qualification-exams/series7

---

## Glossary

| Term | Definition |
|------|------------|
| **Interest rate risk** | The risk that a bond's price falls because market yields rise. |
| **Macaulay duration** | The present-value-weighted average time to a bond's cash flows, in years. |
| **Zero-coupon bond** | A bond that pays no coupons, only its face value at maturity. |
| **Modified duration** | Macaulay duration ÷ (1 + yield per period); the approximate % price change for a 1-point yield change. |
| **Money duration** | Modified duration times market value; the approximate dollar change for a 1-point yield change. |
| **DV01** | The dollar price change for a one-basis-point change in yield. |
| **Convexity** | The curvature of the price-yield line; it makes true price changes better than duration predicts. |
| **Callable bond** | A bond the issuer can repay early, usually when rates fall. |
| **Negative convexity** | A price curve that bends the wrong way, as with callable bonds and mortgage securities. |
| **Effective duration** | Duration computed by repricing with modelled cash flows at higher and lower yields; used for bonds with options. |
| **Parallel shift** | A change in which all yields on the curve move by the same amount. |
| **Bullet** | A portfolio of bonds that mature around one date. |
| **Barbell** | A portfolio of very short and very long bonds. |
| **Key rate duration** | The price change for a move in the yield at one maturity, with other yields unchanged. |
| **Price risk** | The risk that a bond's market price falls when yields rise. |
| **Reinvestment risk** | The risk that cash flows must be reinvested at lower rates. |
| **Immunization** | Matching a portfolio's duration and present value to a future payment to protect it from rate moves. |
| **Duration target** | The duration a manager sets for a portfolio, often against a benchmark. |
| **Duration gap** | The difference between the durations of a firm's assets and liabilities. |
