---
type: concept-primer
title: The Yield Curve and Interest Rates
status: stable
node: fixed-income.yield-curve
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/yield-curve.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# The Yield Curve and Interest Rates

The yield curve plots the yields of bonds from one issuer, usually the US Treasury, against how long they have until maturity. It is the most watched chart in finance. It sets the base rate for mortgages, company loans and every bond priced as "Treasuries plus a spread," it shows what the market expects central banks and inflation to do, and its shape has warned of recessions. This primer explains spot, par and forward rates, the shapes the curve takes and the theories behind them, what moves the curve, how inflation and real yields fit in, and how far the curve can be trusted as a forecast.

This primer teaches. It is not investment advice. Market figures are as of mid-December 2026.

Sister primers: [How Bonds Work](how-bonds-work.md), [Bond Markets and Issuers](bond-markets-and-issuers.md), [Money Markets and Short-Term Debt](money-markets.md), [Return, Risk and the Time Value of Money](../equity-investing/return-and-risk.md)

---

## I. Spot, Par and Forward Rates

### Three ways to draw the curve

A **yield curve** shows yields for bonds that differ only in maturity, so that credit risk, taxes and other features are the same. The US Treasury curve is the benchmark. There are three related versions (CFA Institute 2026):

- The **par curve** shows the coupon rate at which a bond of each maturity would sell at exactly par. The Treasury publishes a daily par yield curve built from the most recently issued notes and bonds.
- The spot curve shows **spot rates**: the yield on a zero-coupon bond of each maturity. A spot rate is the right rate to discount a single cash flow on that date.
- A third version shows rates for future periods, covered in the next bite.

Spot rates are found from par yields by **bootstrapping**: start with the shortest maturity, then use each spot rate already found to solve for the next.

Worked example: the one-year par yield is 4.00% and the two-year par yield (annual coupons) is 4.39%. The one-year spot rate is 4.00%. A two-year bond with a 4.39 coupon sells at par, so 100 = 4.39 ÷ 1.04 + 104.39 ÷ (1 + s₂)². Solving gives s₂ = 4.40%.

### Forward rates

A **forward rate** is a rate for borrowing in the future that is locked in by today's spot rates. Investing for two years at the two-year spot rate must give the same result as investing for one year and then rolling into a one-year rate one year from now; otherwise there would be an arbitrage. So:

- (1 + s₂)² = (1 + s₁) × (1 + f₁,₁), where f₁,₁ is the one-year rate starting in one year.

```mermaid
flowchart TD
  A["Spot rates today: s1 = 4.0%, s2 = 4.4%, s3 = 4.5%"] --> B["Two years at 4.4% must equal one year at 4.0% then one year at f"]
  B --> C["f(1,1) = 1.044² ÷ 1.04 − 1 = 4.80%"]
  A --> D["Three years at 4.5% must equal two years at 4.4% then one year at f"]
  D --> E["f(2,1) = 1.045³ ÷ 1.044² − 1 = 4.70%"]
  C --> F["When spot rates rise with maturity, forward rates are above them"]
  E --> F
```

Forward rates are used to price forward rate agreements, futures and swaps, and to read what the market implies about future rates. They are not pure forecasts, because they include a premium for risk (see Section III).

---

## II. Shapes

### Normal, inverted, flat and humped

- A **normal yield curve** slopes upward: longer bonds yield more. This is the usual shape, because investors want extra yield for tying up money longer and bearing more rate risk.
- An **inverted yield curve** slopes downward: short-term yields are above long-term ones. This usually happens when the central bank has raised short rates high and markets expect it to cut later.
- A flat curve has similar yields at all maturities, often during a change from one shape to the other.
- A humped curve rises and then falls, with medium-term yields highest.

The chart shows two example curves, in percent, for maturities from three months to 30 years. The red line is a normal curve and the blue line an inverted one, like the US curve in 2023. These numbers are illustrations, not market data.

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
  title "Normal and inverted curves (illustrative)"
  x-axis "Maturity (years)" ["0.25", "1", "2", "5", "10", "30"]
  y-axis "Yield (%)" 3 --> 6
  line [3.5, 3.8, 4.0, 4.3, 4.6, 4.9]
  line [5.4, 5.1, 4.7, 4.2, 4.0, 4.1]
```

In mid-December 2026, the curve was nearly flat with a slight upward slope: the two-year Treasury yielded 4.74% and the ten-year 4.88%, just after the Federal Reserve raised its target range to 4.00% to 4.25% (Federal Reserve 2026).

---

## III. Why the Curve Has Its Shape

### Three theories

| Theory | What it says | What it explains | What it misses |
|---|---|---|---|
| **Expectations theory** | Long rates are the average of expected future short rates | Why the curve inverts when cuts are expected | Why the curve slopes up most of the time |
| Liquidity preference | Investors want a **term premium** for holding longer, riskier bonds | The usual upward slope | Changes in slope driven by policy expectations |
| Segmented markets and **preferred habitat** | Investors prefer certain maturities and need a premium to move | Effects of supply and demand at one maturity, such as pension demand for long bonds | Why rates at different maturities move together |

In practice, economists combine them: a long-term yield is the average expected short rate over the bond's life, plus a term premium that changes with uncertainty about inflation and policy, plus supply and demand effects. The term premium cannot be seen directly. Models such as the New York Fed's estimate it, and they found it near zero or negative for much of the 2010s and positive again after 2022.

---

## IV. What Moves the Curve

### Policy, inflation and supply

- **Monetary policy** anchors the short end. The Federal Reserve's target for the federal funds rate sets overnight rates, and two-year yields move closely with what markets expect the Fed to do over the next two years.
- Expected inflation and growth drive the long end. Investors demand higher long yields when they expect higher inflation or stronger growth.
- The term premium rises when the path of inflation or policy is uncertain.
- Supply and demand matter: more Treasury borrowing can raise long yields, and big buyers can lower them. Under **quantitative easing**, the Fed bought long Treasuries and mortgage securities to push long rates down (2008 to 2014 and 2020 to 2022); under quantitative tightening, it let them run off.

### Level, slope and curvature

Research by Litterman and Scheinkman (1991) found that three factors explain most moves in the Treasury curve:

- Level: all yields move up or down together, close to a **parallel shift**. This explains most of the variation.
- Slope: the gap between short and long yields widens or narrows.
- Curvature: medium-term yields move relative to both ends.

Traders name slope moves by direction and by whether yields rose (bear) or fell (bull):

- A **steepener** widens the gap. A bull steepener comes from short yields falling, often when rate cuts are expected; a bear steepener comes from long yields rising.
- A **flattener** narrows the gap. A bear flattener comes from short yields rising, often when the central bank is raising rates; a bull flattener comes from long yields falling.

---

## V. Inflation and Real Yields

### Real yields and breakeven inflation

A nominal yield pays for two things: a **real yield**, the return after inflation, and expected inflation. This relation is the **Fisher effect**:

- (1 + nominal yield) = (1 + real yield) × (1 + expected inflation), or roughly nominal ≈ real + expected inflation.

Treasury Inflation-Protected Securities (TIPS) pay a real yield, because their principal rises with the consumer price index. Comparing them with nominal Treasuries of the same maturity gives the **breakeven inflation rate**: the inflation rate at which both would earn the same.

- Breakeven inflation ≈ nominal yield − TIPS real yield.

Worked example: suppose the ten-year Treasury yields 4.88% and the ten-year TIPS has a real yield of 2.30%. The breakeven is about 4.88% − 2.30% = 2.58%. An investor who expects inflation above 2.58% a year should prefer TIPS. The breakeven is a market measure of expected inflation, but it also includes an inflation risk premium and the lower liquidity of TIPS, so it is not a pure forecast.

---

## VI. The Curve as a Signal

### Inversions and recessions

The gap between the ten-year Treasury yield and the three-month bill yield has been one of the best single predictors of US recessions. Every US recession since the late 1960s was preceded by an inversion of this gap, usually by six to eighteen months, and the New York Fed publishes a recession probability model based on it (Estrella and Mishkin 1996; Federal Reserve Bank of New York 2026).

The reasons are plausible: an inverted curve shows that markets expect the central bank to cut rates, which it does when the economy weakens, and inversion squeezes banks that borrow short and lend long, which can reduce lending.

But the **recession signal** is not perfect. The curve inverted in late 2022 and stayed inverted for about two years, the longest stretch on record, without a recession following in the usual time. Some argue the term premium, distorted by central bank bond buying, made the signal less reliable; others say the lags were simply longer. Analysts now treat the curve as one sign among many.

---

## VII. How We Know

- The Treasury publishes daily par yield curve rates and real yield curve rates from market prices; the Federal Reserve Board and the New York Fed publish fitted spot, forward and term premium estimates.
- Theories are tested against data: studies find that forward rates predict future short rates only partly, which is evidence of a changing term premium against pure expectations theory.
- The recession record is checked against the NBER's dating of US business cycles.

---

## VIII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Forward rates are the market's forecast of future rates." | They include a term premium, so they are biased forecasts. |
| "The Fed sets long-term interest rates." | It sets the short-term policy rate; long rates are set by markets, though Fed bond buying can push them. |
| "An inverted curve means a recession will start soon." | Inversions have preceded recessions, but with long and varying lags, and the 2022 to 2024 inversion broke the pattern. |
| "Par yields and spot rates are the same thing." | They differ when the curve is not flat; spot rates are zero-coupon yields. |
| "Breakeven inflation is the expected inflation rate." | It also includes risk and liquidity premiums. |
| "When the Fed cuts, all yields fall." | Long yields can rise if markets expect more inflation, steepening the curve. |

---

## IX. Open Questions

- **The term premium.** It cannot be observed, and models disagree on its size. How much it explains recent moves in long yields is debated.
- **The neutral rate.** Economists disagree on the level of interest rates that neither speeds up nor slows down the economy, which matters for where long yields should settle.
- **Debt and long yields.** Whether rising government debt is lifting long-term yields worldwide is an active question.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz fixed-income.yield-curve` to record how you did and schedule reviews.

1. [recall] What is a spot rate, and how is it different from a par yield?
   <details><summary>Answer</summary>

   A spot rate is the yield on a zero-coupon bond of a given maturity. A par yield is the coupon at which a coupon bond of that maturity sells at par.
   </details>

2. [apply] The one-year spot rate is 3% and the two-year spot rate is 3.5%. What is the one-year rate one year forward?
   <details><summary>Answer</summary>

   1.035² ÷ 1.03 − 1 = 4.00%.
   </details>

3. [explain] Why does pure expectations theory struggle to explain why the curve usually slopes up?
   <details><summary>Answer</summary>

   It would require markets to expect rising short rates most of the time, which is not true. A term premium for holding longer bonds explains the usual upward slope better.
   </details>

4. [recall] Name the three factors that explain most yield curve moves.
   <details><summary>Answer</summary>

   Level, slope and curvature.
   </details>

5. [apply] The Fed raises rates and two-year yields jump while ten-year yields barely move. What is this move called?
   <details><summary>Answer</summary>

   A bear flattener: yields rose, led by the short end, so the curve flattened.
   </details>

6. [apply] The ten-year Treasury yields 4.5% and ten-year TIPS yield 2.0%. What is the breakeven inflation rate, and what should an investor who expects 3% inflation prefer?
   <details><summary>Answer</summary>

   About 2.5%. With expected inflation of 3%, above the breakeven, the investor should prefer TIPS.
   </details>

7. [explain] Why might an inverted curve predict a recession?
   <details><summary>Answer</summary>

   It shows markets expect rate cuts, which come when the economy weakens, and it squeezes banks that borrow short and lend long, which can reduce lending.
   </details>

8. [misconception] "The Fed cut rates, so my 30-year mortgage rate must fall." What is wrong?
   <details><summary>Answer</summary>

   Mortgage rates follow long-term yields, which depend on inflation expectations, the term premium and supply, not just the Fed's short rate. Long yields can even rise after a cut.
   </details>

---

## Key References

- **CFA Institute (2026).** *The Term Structure and Interest Rate Dynamics*. CFA Program Level II reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **US Treasury (2026).** "Daily Treasury Par Yield Curve Rates" and "Daily Treasury Par Real Yield Curve Rates." https://home.treasury.gov/resource-center/data-chart-center/interest-rates
- **Federal Reserve (2026).** "Federal Reserve issues FOMC statement." Press release, December 9, 2026. https://federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm
- **Advisor Perspectives (2026).** "Treasury Yields Snapshot: December 11, 2026." https://www.advisorperspectives.com/dshort/updates/2026/12/11/treasury-yields-snapshot-december-11-2026
- **Federal Reserve Bank of New York (2026).** "The Yield Curve as a Leading Indicator." https://www.newyorkfed.org/research/capital_markets/ycfaq
- **Estrella, A. and Mishkin, F.** "The Yield Curve as a Predictor of U.S. Recessions." *Current Issues in Economics and Finance* 2(7), Federal Reserve Bank of New York, 1996. https://www.newyorkfed.org/research/current_issues/ci2-7.html
- **Litterman, R. and Scheinkman, J.** "Common Factors Affecting Bond Returns." *Journal of Fixed Income* 1(1), 54–61, 1991. https://doi.org/10.3905/jfi.1991.692347

---

## Glossary

| Term | Definition |
|------|------------|
| **Yield curve** | A plot of yields against maturity for bonds from one issuer. |
| **Par curve** | Coupon rates at which bonds of each maturity sell at par. |
| **Spot rate** | The yield on a zero-coupon bond of a given maturity. |
| **Bootstrapping** | Finding spot rates one maturity at a time from par yields. |
| **Forward rate** | A future borrowing rate implied by today's spot rates. |
| **Normal yield curve** | A curve in which longer maturities yield more. |
| **Inverted yield curve** | A curve in which shorter maturities yield more. |
| **Expectations theory** | The view that long rates average expected future short rates. |
| **Term premium** | Extra yield demanded for holding longer bonds. |
| **Preferred habitat** | The view that investors favor certain maturities and need a premium to move. |
| **Monetary policy** | A central bank's management of interest rates and money. |
| **Quantitative easing** | Central bank purchases of long-term bonds to lower long rates. |
| **Parallel shift** | All yields on the curve moving by about the same amount. |
| **Steepener** | A move that widens the gap between long and short yields. |
| **Flattener** | A move that narrows the gap between long and short yields. |
| **Real yield** | The yield after inflation. |
| **Fisher effect** | The relation: nominal yield ≈ real yield + expected inflation. |
| **Breakeven inflation rate** | Nominal yield minus TIPS real yield of the same maturity. |
| **Recession signal** | The tendency of yield curve inversions to come before recessions. |
