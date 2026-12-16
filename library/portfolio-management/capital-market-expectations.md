---
type: concept-primer
title: Capital Market Expectations
status: stable
node: portfolio-management.capital-market-expectations
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/capital-market-expectations.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Capital Market Expectations

Every asset allocation rests on forecasts: how much stocks, bonds, cash and other assets will return over the next five to ten years, how much they will swing, and how they will move together. These forecasts are called capital market expectations. They cannot be known, but they can be made with discipline, using what the economy, interest rates and valuations tell us, and checked against history and against what other firms publish. This primer explains the forecasting job and its traps, the building-block approach, how to forecast equity and bond returns, how the economy and the business cycle shape returns, how to forecast risk and correlations, and how to use forecasts that are certain to be wrong in detail.

This primer teaches. It is not investment advice, and it does not qualify anyone to manage money for others. The numbers in the examples are made up for teaching unless a source is given; they are not forecasts.

Sister primers: [Return, Risk and the Time Value of Money](../equity-investing/return-and-risk.md), [How Bonds Work](../fixed-income/how-bonds-work.md), [Portfolio Theory and Asset Pricing](portfolio-theory.md), [Portfolio Risk Management](risk-management.md)

---

## I. The Forecasting Job

### What is being forecast

**Capital market expectations** (CME) are forecasts of the expected returns, risks (volatilities) and correlations of asset classes over a set horizon. They are the inputs to strategic asset allocation (CFA Institute 2026). A long-term investor needs them for five to ten years or more; a tactical manager may need them for months.

```mermaid
flowchart TD
  A["Set the purpose and horizon"] --> B["Gather history and current data: yields, valuations, growth, inflation"]
  B --> C["Choose methods: building blocks, models, judgment"]
  C --> D["Forecast returns, volatilities and correlations"]
  D --> E["Check for consistency across asset classes and against published views"]
  E --> F["Use in asset allocation; review and revise as conditions change"]
```

Consistency matters: if the forecast says interest rates will rise, it should also show lower bond returns in the near term and perhaps lower stock valuations. A set of forecasts made separately for each asset class often contradicts itself.

### Traps in forecasting

- Short or biased data. Many series are short, and indexes may drop failed companies or funds, which is **survivorship bias**: the record shows only the survivors, so it overstates returns.
- **Regime change**: relations that held in one period can break in another, such as the link between stock and bond returns, which was usually negative from about 2000 to 2020 and turned positive when inflation rose in 2022.
- Using history without thinking: the past 30 years of falling interest rates lifted bond and stock returns in a way that cannot repeat from today's starting point.
- Behavioral biases: **anchoring** on the first number seen, putting too much weight on recent events, overconfidence in narrow ranges, and looking only for evidence that supports a view.

---

## II. Forecasting Returns

### Building blocks

The **building-block approach** starts with the risk-free rate and adds premiums for each kind of risk:

- Cash: the expected short-term rate.
- Government bonds: the short rate plus a term premium.
- Corporate bonds: plus a credit premium and a liquidity premium.
- Equities: the risk-free rate plus the **equity risk premium**, the extra return investors expect for owning stocks rather than safe bonds.

The equity risk premium is the most important and most argued number in finance. It can be estimated from history (US stocks have beaten Treasury bills by roughly 5 to 7 percentage points a year since 1926, depending on the method), from surveys, or from current prices, as in the next bite.

### Equity returns from fundamentals

The **Grinold-Kroner model** splits the expected return on a stock market into parts that can each be estimated (Grinold and Kroner 2002):

- Expected return ≈ dividend yield + expected inflation + real earnings growth − change in shares outstanding + change in the price-to-earnings ratio.

A fall in shares outstanding (net buybacks) adds to return. The last term, the **repricing return**, is how much the market's valuation is expected to rise or fall each year over the horizon.

Worked example: a market has a dividend yield of 1.2%. Expected inflation is 2.5% and real earnings growth 2.0%. Net buybacks reduce shares by 0.5% a year. Valuations are high, so the analyst expects the P/E ratio to fall by about 1% a year over ten years. The expected return is 1.2% + 2.5% + 2.0% + 0.5% − 1.0% = 5.2% a year.

The chart shows the parts of this example, in percent a year. Income, inflation, real growth and buybacks add to return; repricing subtracts.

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
  title "Building blocks of expected equity return"
  x-axis ["Dividend", "Inflation", "Real growth", "Buybacks", "Repricing"]
  y-axis "% a year" -2 --> 3
  bar [1.2, 2.5, 2.0, 0.5, -1.0]
```

The repricing term is where valuation enters. A widely used valuation measure is the **CAPE ratio** (cyclically adjusted P/E): price divided by the average of ten years of inflation-adjusted earnings. Campbell and Shiller (1998) showed that high CAPE ratios have been followed by low ten-year returns, on average. The signal is useful over a decade but nearly useless for timing the next year.

### Bond returns from yields

For high-quality bonds, the best single guide to long-run return is the **starting yield**: the yield to maturity today. If an investor holds a bond portfolio for about as long as its duration, its annual return comes close to the starting yield, whatever rates do in between, because price losses from rising rates are made up by reinvesting at higher yields.

For corporate bonds, subtract the **expected credit loss**: the yearly default rate times the share lost in default.

| Bond | Starting yield | Default rate | Recovery | Expected loss | Expected return |
|---|---|---|---|---|---|
| Ten-year Treasury | 4.88% | 0% | | 0% | about 4.9% |
| Investment grade corporate | 5.6% | 0.2% | 40% | 0.12% | about 5.5% |
| High yield corporate | 7.5% | 3.5% | 40% | 2.1% | about 5.4% |

The Treasury yield is the market rate on December 11, 2026; the corporate figures are made up for teaching. The table shows why a high yield bond's extra yield can largely vanish after defaults.

---

## III. The Economy

### Growth, inflation and the business cycle

Returns depend on the economy, at two speeds:

- **Trend growth**: the long-run growth rate of the economy, from growth in the labor force and in productivity. It supports long-run earnings growth and real interest rates.
- The **business cycle**: the swings around trend. The **output gap** is the difference between actual and potential output; a positive gap tends to raise inflation, and a negative gap to lower it.

| Phase | Economy | Policy and rates | Stocks | Bonds |
|---|---|---|---|---|
| Recovery | Growth picks up from a low; output gap negative | Rates low, curve steep | Often strongest returns | Yields start to rise |
| Early expansion | Growth above trend | Central bank starts to raise | Good, led by cyclical sectors | Short yields rise |
| Late expansion | Output gap positive; inflation rising | Tightening; curve flattens | Volatile | Yields rise; weak returns |
| Slowdown | Growth slows; inflation peaks | Rates peak; curve may invert | Weak | Long bonds start to rally |
| Contraction | Output falls | Rates cut | Fall, then bottom before the economy | Strong, as yields fall |

Real cycles rarely follow the table neatly, and turning points are hard to see in real time. But the table explains why bonds usually help in recessions and why stocks often turn up before the economy does.

Inflation matters most of all for the stock-bond relation. When inflation is low and stable, bad growth news lowers both stock prices and yields, so bonds hedge stocks. When inflation is high or uncertain, rising inflation can hurt both, as in 2022, when US stocks and bonds both fell sharply.

---

## IV. Forecasting Risk

### Volatility and correlation

Risk forecasts are more reliable than return forecasts, because volatility persists: calm periods tend to follow calm periods and turbulent ones follow turbulent ones. This **volatility clustering** means recent data should count more. A common method is an exponentially weighted average of squared returns, in which each day's weight shrinks by a set factor (often 0.94 a day, the RiskMetrics standard).

Correlations are harder. They change with regimes and tend to rise in crises, just when diversification is needed. Estimating a full correlation matrix from limited data gives noisy results, so forecasters use a **shrinkage estimator**, which pulls each estimated correlation toward a simple target, such as the average correlation, weighting each by how reliable it is (Ledoit and Wolf 2004).

---

## V. Using Forecasts

### Ranges, scenarios and checks

A good forecast states its uncertainty. Ten-year expected returns have wide ranges: even a well-reasoned 5% forecast for stocks could easily turn out as 0% or 10% a year. Professionals:

- Give ranges and scenarios, not single numbers, and test the asset allocation against each.
- Lean on **mean reversion** with care: valuations, profit margins and volatility have tended to drift back toward long-run averages, but the average itself can change.
- Compare their numbers with the long-term capital market assumptions published each year by large managers such as Vanguard, J.P. Morgan and BlackRock, and with survey and market-implied estimates.
- Revise forecasts when the inputs change, such as a big move in yields or valuations, but not in response to every headline.

---

## VI. How We Know

- Long return histories come from databases such as CRSP (US stocks since 1926) and the Dimson, Marsh and Staunton global returns yearbook, which covers many countries since 1900 and corrects for survivorship.
- Tests of forecasting methods compare past forecasts with what happened: starting yields explain most of the ten-year returns of high-quality bond indexes, and valuation ratios explain part of ten-year stock returns.
- Published long-term assumptions and surveys of economists and CFOs show how widely professional forecasts differ.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "The best forecast is the historical average." | History reflects past starting conditions, such as falling rates, that may not repeat. |
| "Rising rates mean bonds will lose money over ten years." | Over about the duration, reinvesting at higher yields makes returns close to the starting yield. |
| "A high CAPE means stocks will fall soon." | High CAPE has predicted lower ten-year returns, not short-term falls. |
| "High yield bonds return their yield." | Expected default losses reduce the return. |
| "Correlations are stable." | They change with regimes and tend to rise in crises. |
| "A precise forecast is a good forecast." | Ten-year forecasts have wide ranges; stating them helps decisions. |

---

## VIII. Open Questions

- **The equity risk premium.** Estimates range from under 3% to over 6% depending on the method. Which method to trust is still argued.
- **The stock-bond correlation.** Whether the positive correlation seen since 2022 will last depends on inflation, and it changes how much bonds can protect a portfolio.
- **Profit margins and growth.** US profit margins have been high for years. Whether they revert, and how that affects expected earnings growth, is uncertain.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz portfolio-management.capital-market-expectations` to record how you did and schedule reviews.

1. [recall] What three things do capital market expectations forecast?
   <details><summary>Answer</summary>

   Expected returns, risks (volatilities) and correlations of asset classes over a set horizon.
   </details>

2. [explain] How does survivorship bias distort return histories?
   <details><summary>Answer</summary>

   Indexes and databases that drop failed companies or funds show only the survivors, so they overstate past returns.
   </details>

3. [apply] Dividend yield 2%, inflation 2%, real earnings growth 1.5%, shares outstanding rising 1% a year, and no change in P/E. What does the Grinold-Kroner model give?
   <details><summary>Answer</summary>

   2% + 2% + 1.5% − 1% + 0% = 4.5% a year.
   </details>

4. [explain] Why is a bond's starting yield a good guide to its long-run return even if rates move?
   <details><summary>Answer</summary>

   Over about the duration, price losses from rising rates are offset by reinvesting coupons at higher yields, and gains from falling rates by reinvesting at lower ones.
   </details>

5. [apply] A bond index yields 6.5%, with a 2% yearly default rate and 30% recovery. What is the expected return?
   <details><summary>Answer</summary>

   Expected loss = 2% × 0.7 = 1.4%, so about 6.5% − 1.4% = 5.1%.
   </details>

6. [recall] In which phase of the business cycle do long bonds usually do best?
   <details><summary>Answer</summary>

   Contraction (and late in a slowdown), when central banks cut rates and yields fall.
   </details>

7. [explain] Why do forecasters shrink correlation estimates toward a target?
   <details><summary>Answer</summary>

   Estimated correlations from limited data are noisy; shrinking toward a simple target reduces error, giving more weight to the target where the data are least reliable.
   </details>

8. [misconception] "Stocks returned 10% a year over the last century, so that is my forecast for the next ten years." What is wrong?
   <details><summary>Answer</summary>

   The past return reflects past starting yields, valuations and inflation. A forecast should start from today's dividend yield, growth, inflation and valuation, which may give a quite different number.
   </details>

---

## Key References

- **CFA Institute (2026).** *Capital Market Expectations, Part 1: Framework and Macro Considerations* and *Part 2: Forecasting Asset Class Returns*. CFA Program Level III readings, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **Grinold, R. and Kroner, K.** "The Equity Risk Premium: Analyzing the Long-Run Prospects for the Stock Market." *Investment Insights* 5(3), Barclays Global Investors, 2002.
- **Campbell, J. and Shiller, R.** "Valuation Ratios and the Long-Run Stock Market Outlook." *Journal of Portfolio Management* 24(2), 11–26, 1998. https://doi.org/10.3905/jpm.24.2.11
- **Ledoit, O. and Wolf, M.** "Honey, I Shrunk the Sample Covariance Matrix." *Journal of Portfolio Management* 30(4), 110–119, 2004. https://doi.org/10.3905/jpm.2004.110
- **Dimson, E., Marsh, P. and Staunton, M.** *Triumph of the Optimists: 101 Years of Global Investment Returns*. Princeton University Press, 2002.
- **Damodaran, A. (2026).** "Equity Risk Premiums: Determinants, Estimation and Implications." Annual update. https://pages.stern.nyu.edu/~adamodar/
- **Advisor Perspectives (2026).** "Treasury Yields Snapshot: December 11, 2026." https://www.advisorperspectives.com/dshort/updates/2026/12/11/treasury-yields-snapshot-december-11-2026

---

## Glossary

| Term | Definition |
|------|------------|
| **Capital market expectations** | Forecasts of asset class returns, risks and correlations. |
| **Survivorship bias** | Overstated returns from data that leave out failures. |
| **Regime change** | A lasting shift in how markets or the economy behave. |
| **Anchoring** | Relying too much on the first number seen. |
| **Building-block approach** | Adding risk premiums to a risk-free rate to forecast returns. |
| **Equity risk premium** | The extra return expected from stocks over safe bonds. |
| **Grinold-Kroner model** | Expected equity return from income, growth, inflation, share changes and repricing. |
| **Repricing return** | Return from an expected change in valuation, such as the P/E ratio. |
| **CAPE ratio** | Price divided by ten years of average inflation-adjusted earnings. |
| **Starting yield** | A bond portfolio's yield to maturity today. |
| **Expected credit loss** | Default rate times the share lost in default. |
| **Trend growth** | The economy's long-run growth rate. |
| **Business cycle** | Swings in economic activity around trend. |
| **Output gap** | Actual output minus potential output. |
| **Volatility clustering** | The tendency for calm and turbulent periods to persist. |
| **Shrinkage estimator** | An estimate pulled toward a simple target to reduce error. |
| **Mean reversion** | The tendency of a measure to drift back toward its average. |
