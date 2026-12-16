---
type: concept-primer
title: Bond Prices and Yields
status: stable
node: fixed-income.bond-pricing-and-yield
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/bond-pricing-and-yield.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Bond Prices and Yields

Every bond trade needs two numbers: a price and a yield. A bond trader quotes one and works out the other in seconds, and a registered representative must explain to a customer why a bond paying a 6% coupon may yield only 5%, or why the cheque they pay is larger than the quoted price. This primer explains how to price a bond from its cash flows, how prices are quoted, the main yield measures and how they relate, money market yields, accrued interest with clean and dirty prices, and how a bond's price moves toward par over time.

This primer teaches. It is not investment advice. Read [How Bonds Work](how-bonds-work.md) first; this primer builds on its examples.

Sister primers: [How Bonds Work](how-bonds-work.md), [Return, Risk and the Time Value of Money](../equity-investing/return-and-risk.md)

---

## I. Pricing a Bond

### Price is a present value

A bond's price is the **present value** of its future cash flows: each coupon and the final principal, discounted at the market **discount rate** for that bond, which is its yield (CFA Institute 2026a):

> price = C₁ ÷ (1 + r)¹ + C₂ ÷ (1 + r)² + … + (Cₙ + par) ÷ (1 + r)ⁿ

Most US bonds pay coupons twice a year, so professionals use six-month periods: half the coupon, half the yield, twice the number of years.

**Worked example.** A 10-year bond with a 5% coupon, paid semiannually, and par $1,000. Similar bonds yield 6%.

1. Coupon per period = $50 ÷ 2 = $25. Number of periods = 10 × 2 = 20. Rate per period = 6% ÷ 2 = 3%.
2. Present value of 20 coupons of $25 at 3% = $371.94.
3. Present value of $1,000 in 20 periods = $1,000 ÷ 1.03²⁰ = $553.68.
4. Price = $371.94 + $553.68 = $925.61.

(How Bonds Work used annual coupons and got $926.40. Semiannual payments give a slightly different answer.) Financial calculators and spreadsheets (the PRICE and YIELD functions) do this in one step.

### Spot rates and matrix pricing

Using one yield for every cash flow is a shortcut. In principle, each cash flow should be discounted at the **spot rate** for its own date: the yield on a zero-coupon bond maturing then (CFA Institute 2026a).

**Worked example.** A 3-year bond pays a 5% annual coupon. Spot rates are 3% for 1 year, 4% for 2 years and 5% for 3 years.

> price = 50 ÷ 1.03 + 50 ÷ 1.04² + 1,050 ÷ 1.05³ = 48.54 + 46.23 + 907.03 = $1,001.80

The single rate that gives this price, its yield to maturity, is 4.93%: a blend of the three spot rates. Pricing with spot rates is called arbitrage-free pricing, because if a bond's price differed, a trader could buy and sell zero-coupon pieces to make a riskless profit.

Many bonds, especially corporate and municipal bonds, trade rarely. To price them, dealers and pricing services use **matrix pricing**: they estimate the yield from bonds of the same issuer, rating, maturity and features that did trade, and then price the bond at that yield.

---

## II. Price Quotes

### Percent of par, 32nds and basis points

Bond prices are quoted as a percentage of par (FINRA 2026):

- A corporate bond at 98.25 costs $982.50 per $1,000 of par.
- Treasury notes and bonds are quoted in **thirty-seconds** of a point. A price of 99-16 means 99 and 16/32 = 99.5, or $995 per $1,000. A price of 101-08 means 101.25.
- Municipal bonds are often quoted by yield instead of price.

Yield changes are measured in **basis points**: one basis point is 0.01 percentage points. A yield rising from 4.50% to 4.75% has risen 25 basis points.

---

## III. Yield Measures

### Five yields

A bond has several yields, and each answers a different question (CFA Institute 2026b; FINRA 2026):

- The **nominal yield** (coupon rate) is the coupon as a percentage of par. It never changes.
- The **current yield** is the yearly coupon ÷ the current price. It shows the cash income for the price paid.
- The **yield to maturity** (YTM) is the discount rate that makes the present value of all cash flows to maturity equal the price. It includes the gain or loss as the price moves to par.
- The **yield to call** (YTC) is the same calculation, but assumes the bond is called on its first call date at the call price.
- The **yield to worst** is the lowest of the YTM and the yields to every possible call date. Customer confirmations generally show the lower of the yield to call and the yield to maturity (for municipal bonds this is required by MSRB Rule G-15), so the customer sees the worst case.

**Worked example.** A 10-year bond with a 6% coupon (semiannual) trades at $1,070. It is callable at par in 3 years.

| Yield | Calculation | Result |
|---|---|---|
| Nominal | $60 ÷ $1,000 | 6.00% |
| Current | $60 ÷ $1,070 | 5.61% |
| Yield to maturity | Rate that discounts 20 coupons of $30 + $1,000 to $1,070 | 5.10% |
| Yield to call | Rate that discounts 6 coupons of $30 + $1,000 to $1,070 | 3.52% |
| Yield to worst | Lowest of YTM and YTC | 3.52% |

The yield to call is far lower, because the buyer pays a $70 premium and may get only three years of high coupons before the bond is repaid at $1,000. When rates have fallen, as the premium price shows, the issuer is likely to call. The yield to worst is the honest measure.

### The yield seesaw

Series 7 candidates learn the order of yields as a seesaw:

| | Premium bond (price above par) | Discount bond (price below par) |
|---|---|---|
| Order | Coupon > current > YTM > YTC | Coupon < current < YTM < YTC |
| Why | The premium is lost by maturity, faster if called | The discount is gained by maturity, faster if called |

A **premium** bond's yields fall from left to right; a **discount** bond's rise. At par, all yields equal the coupon.

### What yield to maturity assumes

YTM is the standard measure, but it is the return the investor will actually earn only if (CFA Institute 2026b):

1. They hold the bond to maturity.
2. The issuer makes every payment on time.
3. They reinvest every coupon at the same yield.

If rates fall, coupons are reinvested at lower rates and the realized return falls below the YTM. This is **reinvestment risk**. It matters most for long bonds with high coupons, and not at all for zero-coupon bonds, which have no coupons to reinvest.

### Annual and semiannual yields

US bond yields are quoted as a **bond-equivalent yield**: the six-month rate times two. A bond yielding 3% per half-year is quoted at 6%. But because interest is earned on interest within the year, the **effective annual yield** is higher: 1.03² − 1 = 6.09%. When comparing a bond with an investment that compounds annually or monthly, put both on the same basis.

---

## IV. Money Market Yields

### Treasury bills and the discount yield

Treasury bills pay no coupon. They are sold below par and repaid at par. They are quoted on a **discount yield** (bank discount basis), which uses par and a 360-day year (TreasuryDirect 2026):

> discount yield = (par − price) ÷ par × 360 ÷ days to maturity

**Worked example.** A 180-day bill with $1,000 par costs $980.

1. Discount yield = $20 ÷ $1,000 × 360 ÷ 180 = 4.00%.
2. The investor actually earns $20 on $980, over 180 of 365 days. Investment yield (bond-equivalent) = $20 ÷ $980 × 365 ÷ 180 = 4.14%.

The discount yield understates the true return, because it divides by par instead of the price paid and uses a 360-day year. Commercial paper and bankers' acceptances are also quoted on a discount basis. The Money Markets primer covers these.

---

## V. Accrued Interest

### Paying the seller their share of the coupon

Coupons are paid on fixed dates, but bonds trade every day. When a bond is sold between coupon dates, the buyer will receive the whole next coupon, even though the seller held the bond for part of the period. So the buyer pays the seller **accrued interest**: the interest earned from the last coupon date up to, but not including, the **settlement date** (FINRA 2026).

The **day count** convention sets how days are counted:

- Corporate, municipal and agency bonds use 30/360: every month has 30 days and the year has 360.
- US Treasury notes and bonds use actual/actual: the actual days elapsed over the actual days in the coupon period.

Most US bond trades, like share trades, now settle one business day after the trade date (T+1).

**Worked example.** A $1,000 corporate bond with a 6% coupon pays on 1 January and 1 July. A trade settles on 16 March.

```mermaid
flowchart TD
  A["Last coupon: 1 January"] --> B["Count 30/360: January 30 days"]
  B --> C["February 30 days"]
  C --> D["March 1 to 15: 15 days (settlement day not counted)"]
  D --> E["Total 75 days"]
  E --> F["Accrued = $1,000 × 6% × 75 ÷ 360 = $12.50"]
```

The buyer pays the seller $12.50 on top of the price. On 1 July the buyer receives the full $30 coupon, so over the whole period they net $17.50 for the days they held the bond.

### Clean and dirty prices

Bond prices are quoted without accrued interest. This **clean price** does not jump on coupon dates, so it shows real changes in value. What the buyer actually pays is the **dirty price** (also called the full or invoice price):

> dirty price = clean price + accrued interest

If the bond above trades at a clean price of 101.00 ($1,010), the buyer pays $1,010 + $12.50 = $1,022.50, plus any commission.

Bonds in default, and some others such as income bonds, trade flat: without accrued interest.

---

## VI. Price over Time

### Pull to par

A bond is always repaid at par at maturity. So if market yields stay the same, a premium bond's price falls toward par and a discount bond's price rises toward par as maturity nears. This is the **pull to par**.

**Worked example.** Two bonds yield 5%. One has a 6% coupon (premium) and one a 4% coupon (discount). If the 5% yield never changes:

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
  title "Pull to par at a constant 5% yield"
  x-axis "Years to maturity" ["10", "8", "6", "4", "2", "0"]
  y-axis "Price ($)" 900 --> 1100
  line [1078, 1065, 1051, 1036, 1019, 1000]
  line [922, 935, 949, 964, 981, 1000]
```

The red line is the 6% coupon bond and the blue line the 4% coupon bond. Both investors earn 5% a year: the premium bondholder gets high coupons but a falling price; the discount bondholder gets low coupons and a rising price. Tax rules often treat these price changes differently from coupons, which matters for taxable investors (see How Investments Are Taxed).

---

## VII. How We Know

- Bond prices and yields are linked by arithmetic. Given the cash flows and a price, the yield follows exactly, and the reverse.
- The conventions (day counts, 32nds, discount yields, settlement cycles) are set by market practice and rules: SIFMA and MSRB rules for corporate, agency and municipal bonds, and the Treasury for its securities.
- Spot rates are not all directly traded. They are estimated from Treasury prices, including STRIPS (zero-coupon Treasuries), by methods such as bootstrapping and curve fitting. The Federal Reserve and Treasury publish estimated yield curves.
- Prices for bonds that rarely trade are estimates from matrix pricing, not actual trades.

---

## VIII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "The coupon is the bond's yield." | The coupon is fixed; the yield depends on the price paid. |
| "Yield to maturity is the return I will get." | Only if you hold to maturity, every payment is made, and coupons are reinvested at the same yield. |
| "A premium bond is a bad deal." | Its high coupons make up for the price falling to par. At the same yield, it earns the same. |
| "The quoted price is what I pay." | You also pay accrued interest (and any markup or commission). |
| "A Treasury bill's discount yield is its return." | The discount yield understates the return; the investment yield is higher. |
| "A callable bond's YTM is what matters." | For a premium callable bond, the yield to call (yield to worst) is the more realistic measure. |

---

## IX. Open Questions

- **Pricing illiquid bonds.** Matrix prices for corporate and municipal bonds can differ from what a bond would actually sell for, especially in stress such as March 2020. How funds that hold them, and promise daily redemptions, should value them is debated.
- **Which yield to show retail investors.** Yield to worst, YTM and current yield can tell very different stories. How best to present them so customers understand is an ongoing question for regulators.
- **Settlement speed.** US markets moved to T+1 in 2024. Whether to move further, toward same-day settlement, is under discussion.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz fixed-income.bond-pricing-and-yield` to record how you did and schedule reviews.

1. [apply] A 2-year bond pays a 4% annual coupon on $1,000 par. The market yield is 5%. What is its price?
   <details><summary>Answer</summary>

   40 ÷ 1.05 + 1,040 ÷ 1.05² = 38.10 + 943.31 = $981.41.
   </details>

2. [apply] What does a Treasury price of 98-24 mean in dollars per $1,000?
   <details><summary>Answer</summary>

   98 + 24/32 = 98.75, so $987.50.
   </details>

3. [apply] A bond with a 5% coupon trades at $950. What is its current yield, and is its YTM higher or lower?
   <details><summary>Answer</summary>

   Current yield = $50 ÷ $950 = 5.26%. It is a discount bond, so YTM is higher than the current yield.
   </details>

4. [recall] For a premium bond, put the coupon, current yield, YTM and YTC in order.
   <details><summary>Answer</summary>

   Coupon > current yield > YTM > YTC.
   </details>

5. [explain] What three assumptions must hold for an investor to earn exactly the YTM?
   <details><summary>Answer</summary>

   Hold to maturity, receive every payment on time, and reinvest every coupon at the same yield.
   </details>

6. [apply] A 90-day bill with $10,000 par costs $9,900. What is its discount yield?
   <details><summary>Answer</summary>

   $100 ÷ $10,000 × 360 ÷ 90 = 4.00%.
   </details>

7. [apply] A $1,000 corporate bond with an 8% coupon pays on 1 February and 1 August. The trade settles on 11 April. What is the accrued interest?
   <details><summary>Answer</summary>

   30/360: February 30 + March 30 + April 10 = 70 days. $1,000 × 8% × 70 ÷ 360 = $15.56.
   </details>

8. [misconception] "I bought a bond quoted at 100, so I paid $1,000." Why might that be wrong?
   <details><summary>Answer</summary>

   The buyer also pays accrued interest since the last coupon (the dirty price), plus any markup or commission.
   </details>

---

## Key References

- **CFA Institute (2026a).** *Fixed-Income Bond Valuation: Prices and Yields*. CFA Program Level I reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **CFA Institute (2026b).** *Yield and Yield Spread Measures for Fixed-Rate Bonds*. CFA Program Level I reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **Fabozzi, F.** *Bond Markets, Analysis, and Strategies*, 10th ed. Pearson, 2021.
- **FINRA (2026).** Series 7 content outline (debt securities). https://www.finra.org/registration-exams-ce/qualification-exams/series7
- **TreasuryDirect (2026).** "Treasury Bills." US Department of the Treasury. https://www.treasurydirect.gov/marketable-securities/treasury-bills/
- **MSRB.** Rule G-15, Confirmation, Clearance, Settlement and Other Uniform Practice Requirements. https://www.msrb.org/Rules-and-Interpretations/MSRB-Rules/General/Rule-G-15
- **MSRB.** Rule G-33, Calculations (accrued interest, yields, dollar price). https://www.msrb.org/Rules-and-Interpretations/MSRB-Rules/General/Rule-G-33

---

## Glossary

| Term | Definition |
|------|------------|
| **Present value** | The value today of a future payment, discounted at a rate. |
| **Discount rate** | The yield used to discount a bond's cash flows. |
| **Spot rate** | The yield on a zero-coupon bond for one date. |
| **Matrix pricing** | Estimating a bond's price from similar bonds that traded. |
| **Thirty-seconds** | The unit of Treasury price quotes: 99-16 = 99.5. |
| **Basis point** | 0.01 percentage points. |
| **Nominal yield** | The coupon rate as a percent of par. |
| **Current yield** | Yearly coupon ÷ price. |
| **Yield to maturity** | The rate that discounts all cash flows to maturity to the price. |
| **Yield to call** | The same calculation, assuming a call at the first call date. |
| **Yield to worst** | The lowest of the yield to maturity and the yields to call. |
| **Premium** | A price above par. |
| **Discount** | A price below par. |
| **Reinvestment risk** | The risk that coupons must be reinvested at lower rates. |
| **Bond-equivalent yield** | The semiannual rate times two. |
| **Effective annual yield** | The yield with compounding within the year. |
| **Discount yield** | A Treasury bill yield based on par and a 360-day year. |
| **Accrued interest** | Interest earned since the last coupon, paid by the buyer to the seller. |
| **Day count** | The convention for counting days: 30/360 or actual/actual. |
| **Settlement date** | The day cash and securities change hands; T+1 for most US bonds. |
| **Clean price** | The quoted price, without accrued interest. |
| **Dirty price** | Clean price plus accrued interest; what the buyer pays. |
| **Pull to par** | A bond's price moving toward par as maturity nears. |
