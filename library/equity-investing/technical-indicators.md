---
type: concept-primer
title: Technical Indicators, Breadth and Sentiment
status: stable
node: equity-investing.technical-indicators
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/technical-indicators.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Technical Indicators, Breadth and Sentiment

Charts show what prices did. Indicators turn prices and volume into numbers that summarize trend, momentum and participation, so they can be compared and tested. Market-wide measures of breadth and sentiment try to show how many shares are joining a move and how investors feel. This primer explains the main trend and momentum indicators, volatility and volume indicators, breadth, sentiment and flows, and, most important for a professional, how to test whether a trading rule really works.

This primer teaches. It is not investment advice. Read [Technical Analysis: Charts, Trends and Patterns](technical-analysis.md) first. The examples use made-up prices.

Sister primers: [Technical Analysis: Charts, Trends and Patterns](technical-analysis.md), [Return, Risk and the Time Value of Money](return-and-risk.md), [What Derivatives Are](../derivatives/what-derivatives-are.md)

---

## I. What Indicators Are

### Formulas on price and volume

An **indicator** is a formula applied to price, volume or both, that gives a number or line to read alongside the chart (CMT Association 2026). Indicators fall into four broad groups:

- Trend indicators: is the market rising or falling? (moving averages, MACD)
- Momentum indicators, or oscillators: how strong is the move, and is it stretched? (RSI, stochastics)
- Volatility indicators: how widely are prices swinging? (Bollinger Bands)
- Volume indicators: is volume backing the move? (on-balance volume)

Every indicator is built from past prices, so it lags. No indicator predicts; each summarizes. Their value, if any, lies in rules that act on them consistently, which must then be tested.

---

## II. Trend Indicators

### Moving averages

A **moving average** is the average closing price over the last n days, recalculated each day. It smooths out daily noise (Murphy 1999).

- A simple moving average weights each day equally.
- An **exponential moving average** gives more weight to recent days, so it turns sooner.

**Worked example.** Closing prices over 10 days: 20, 21, 22, 21, 23, 24, 25, 24, 26, 27. The 5-day simple moving average on day 5 is (20 + 21 + 22 + 21 + 23) ÷ 5 = 21.4, and on day 10 it is (24 + 25 + 24 + 26 + 27) ÷ 5 = 25.2.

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
  title "Price and its 5-day moving average"
  x-axis "Day" ["5", "6", "7", "8", "9", "10"]
  y-axis "Price ($)" 20 --> 28
  line [23, 24, 25, 24, 26, 27]
  line [21.4, 22.2, 23.0, 23.4, 24.4, 25.2]
```

The red line is price and the blue line the moving average. Price stays above its rising average, the mark of an uptrend. Common uses:

- Price above a rising 200-day average is widely read as a long-term uptrend.
- A crossover: when the 50-day average rises above the 200-day, it is called a **golden cross** (bullish); when it falls below, a death cross (bearish).
- Shorter averages react faster but give more false signals; longer ones are steadier but later.

### MACD

**MACD** (moving average convergence divergence), developed by Gerald Appel in the late 1970s, is the difference between a 12-day and a 26-day exponential moving average. A 9-day exponential average of MACD, called the signal line, is plotted with it. MACD crossing above its signal line is read as bullish; crossing below, bearish. The gap between them is often shown as a histogram.

---

## III. Momentum, Volatility and Volume

### RSI and stochastics

Oscillators move within a fixed range, usually 0 to 100, and are used to judge whether a move is stretched.

The **RSI** (Relative Strength Index), from J. Welles Wilder (1978), compares average gains with average losses, usually over 14 days:

> RSI = 100 − 100 ÷ (1 + RS), where RS = average gain ÷ average loss

**Worked example.** Over 14 days the average daily gain was $1.20 and the average daily loss $0.60. RS = 2. RSI = 100 − 100 ÷ 3 = 66.7.

- An RSI above 70 is called **overbought**: the price has risen fast and may pause.
- Below 30 is called **oversold**.
- In a strong trend, RSI can stay overbought or oversold for a long time, so these readings are warnings, not sell or buy signals.

The stochastic oscillator, from George Lane, shows where today's close sits within the high-low range of recent days.

A **divergence** is when price and an oscillator disagree: for example, price makes a new high but RSI makes a lower high. Technical analysts read this as a sign that momentum is fading.

### Bollinger Bands

**Bollinger Bands**, from John Bollinger, are lines two standard deviations above and below a 20-day moving average. When volatility rises, the bands widen; when it falls, they narrow (a "squeeze"), which some traders watch for a coming breakout. A close outside the bands shows an unusually large move compared with recent volatility.

### On-balance volume

**On-balance volume** (OBV), from Joseph Granville (1963), adds each day's volume when the price closes up and subtracts it when the price closes down. A rising OBV suggests buying pressure; if price rises but OBV does not, the rise may lack support.

---

## IV. Breadth

### How many shares are taking part

An index can rise because a few very large shares rise while most fall. **Breadth** indicators show how widely a move is shared (CMT Association 2026):

| Indicator | How it is built | How it is read |
|---|---|---|
| **Advance-decline line** | A running total of (rising shares − falling shares) each day | Should rise with the index; a falling A-D line in a rising market warns of narrow leadership |
| New highs and new lows | Shares at 52-week highs vs 52-week lows | Many new highs confirm a bull market |
| Percent above the 200-day average | Share of index members above their 200-day average | Low readings mean weak participation |
| **Arms index** (TRIN) | (advancing issues ÷ declining issues) ÷ (advancing volume ÷ declining volume) | Below 1.0: volume favors rising shares (bullish); above 1.0: bearish |

**Worked example.** On one day, 2,000 shares rose and 1,000 fell; 1.5 billion shares traded in rising shares and 0.5 billion in falling ones. TRIN = (2,000 ÷ 1,000) ÷ (1.5 ÷ 0.5) = 2 ÷ 3 = 0.67. Volume flowed more strongly into rising shares: a bullish reading.

Breadth mattered in recent years: in 2023 and 2024, a small group of very large technology shares produced much of the S&P 500's gain while breadth measures lagged.

---

## V. Sentiment and Flows

### Reading the crowd

**Sentiment** indicators try to measure how optimistic or fearful investors are. They are often read in a **contrarian** way: when almost everyone is bullish, most buyers have already bought, so there may be few left to push prices higher (Murphy 1999).

- The **VIX**, from Cboe, measures the market's expected volatility of the S&P 500 over the next 30 days, from S&P 500 option prices. It rises when investors pay up for protection. It closed above 80 in late 2008 and in March 2020. Very high readings have often come near market lows.
- The **put/call ratio** divides put volume by call volume. A high ratio means many investors are buying protection or betting on falls; contrarians read very high readings as bullish.
- Investor surveys, such as the American Association of Individual Investors' weekly sentiment survey (since 1987), ask whether investors are bullish or bearish.
- **Short interest** is the number of shares sold short. The short interest ratio, or days to cover, is short interest ÷ average daily volume: 10 million shares short ÷ 2 million a day = 5 days. High short interest shows pessimism, but it is also future buying demand, because short sellers must buy back; a sudden rise can force a "short squeeze".
- Flows: money moving into or out of funds, and margin debt, show what investors are doing, not just saying.

The Series 7 also covers older theories built on the same contrarian idea, such as the odd-lot theory, which held that small investors trading in lots of under 100 shares tend to be wrong at turning points.

---

## VI. Testing a Trading Rule

### From idea to evidence

An indicator becomes useful only as part of a rule that says exactly when to buy and sell, and the rule must be tested. A **backtest** runs the rule on past data. Done badly, it can make almost any rule look good (CMT Association 2026; Harvey, Liu and Zhu 2016).

```mermaid
flowchart TD
  A["State the rule exactly, with a reason it should work"] --> B["Test on in-sample data"]
  B --> C["Include trading costs, slippage and taxes"]
  C --> D["Check for look-ahead and survivorship bias"]
  D --> E["Test once on out-of-sample data the rule never saw"]
  E --> F{"Still works, after adjusting for how many rules were tried?"}
  F -->|"Yes"| G["Trade small and keep monitoring"]
  F -->|"No"| H["Reject the rule"]
```

The main traps:

- **Overfitting**: tuning a rule's settings until it fits the past perfectly. It then fails on new data.
- **Look-ahead bias**: using information that was not available at the time, such as a closing price to trade at that day's open, or revised economic data.
- Survivorship bias: testing only on shares that still exist today, which leaves out those that failed.
- Ignoring costs: commissions, bid-ask spreads and market impact can turn a small gross profit into a loss, especially for rules that trade often.
- Multiple testing: if many rules are tried, some will pass by chance. One study argues that, given how many factors have been tested, a new finding should need a t-statistic above about 3, not the usual 2 (Harvey, Liu and Zhu 2016).

The key safeguard is **out-of-sample** testing: keep part of the data aside, untouched, and test the final rule on it once.

---

## VII. How We Know

- Indicator formulas are exact and published, so anyone can calculate them.
- Whether rules built on them work is an empirical question, answered by backtests and, best, by live results. Academic surveys find that results vary widely by market and period, and many early successes weakened after publication.
- Sentiment data are public (VIX, put/call ratios, AAII survey, FINRA short interest reports twice a month), but their link to future returns is noisy. Extreme readings have the most evidence; everyday readings tell little.

---

## VIII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Overbought means it will fall." | In strong trends, RSI can stay above 70 for weeks while the price keeps rising. |
| "A great backtest means a great strategy." | Backtests are easy to overfit. Out-of-sample results, after costs, are what count. |
| "More indicators give more certainty." | Many indicators are built from the same prices and say the same thing. |
| "The VIX predicts crashes." | It measures expected volatility now, from option prices. It usually rises during falls, not before them. |
| "High short interest is always bearish." | It is pessimism, but also future buying demand from short sellers covering. |
| "An index at a record high means a broad, healthy market." | Breadth may be narrow, with a few large shares doing most of the work. |

---

## IX. Open Questions

- **Do indicators still work after publication?** Many anomalies weakened after they were published, as traders exploited them. How much of any indicator's edge survives is unclear.
- **Machine learning.** Computer models can test thousands of indicator combinations. Whether they find real patterns or just overfit faster is a live question.
- **Breadth in concentrated markets.** With a few giant companies a large share of the index, whether old breadth readings mean what they used to is debated.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz equity-investing.technical-indicators` to record how you did and schedule reviews.

1. [apply] Closing prices over 5 days are 50, 52, 51, 53 and 54. What is the 5-day simple moving average?
   <details><summary>Answer</summary>

   (50 + 52 + 51 + 53 + 54) ÷ 5 = 52.
   </details>

2. [recall] What is a golden cross?
   <details><summary>Answer</summary>

   The 50-day moving average rising above the 200-day moving average, read as bullish.
   </details>

3. [apply] Average gain is $0.80 and average loss is $0.80 over 14 days. What is the RSI?
   <details><summary>Answer</summary>

   RS = 1, so RSI = 100 − 100 ÷ 2 = 50.
   </details>

4. [explain] What is a bearish divergence?
   <details><summary>Answer</summary>

   Price makes a new high but an oscillator such as RSI makes a lower high, suggesting momentum is fading.
   </details>

5. [apply] 1,200 shares rose and 1,800 fell; up volume was 0.8 billion and down volume 1.6 billion. What is the Arms index, and how is it read?
   <details><summary>Answer</summary>

   (1,200 ÷ 1,800) ÷ (0.8 ÷ 1.6) = 0.667 ÷ 0.5 = 1.33. Above 1.0: bearish.
   </details>

6. [apply] A share has 6 million shares sold short and trades 1.5 million shares a day. What is the short interest ratio?
   <details><summary>Answer</summary>

   6 ÷ 1.5 = 4 days to cover.
   </details>

7. [explain] Why is out-of-sample testing important?
   <details><summary>Answer</summary>

   A rule tuned on past data can fit noise. Testing it once on data it never saw shows whether it captures something real.
   </details>

8. [misconception] "RSI is above 70, so I should sell." What is wrong?
   <details><summary>Answer</summary>

   Overbought is a warning, not a signal. In strong uptrends RSI can stay above 70 while prices keep rising.
   </details>

---

## Key References

- **CMT Association (2026).** CMT Program Level I and II curricula. https://cmtassociation.org/cmt-program/
- **Murphy, J.** *Technical Analysis of the Financial Markets*. New York Institute of Finance, 1999.
- **Wilder, J. W.** *New Concepts in Technical Trading Systems*. Trend Research, 1978.
- **Appel, G.** *Technical Analysis: Power Tools for Active Investors*. FT Prentice Hall, 2005.
- **Bollinger, J.** *Bollinger on Bollinger Bands*. McGraw-Hill, 2001.
- **Granville, J.** *Granville's New Key to Stock Market Profits*. Prentice-Hall, 1963.
- **Cboe.** "VIX Index." https://www.cboe.com/tradable_products/vix/
- **AAII.** "AAII Sentiment Survey." American Association of Individual Investors. https://www.aaii.com/sentimentsurvey
- **Harvey, C., Liu, Y. and Zhu, H.** "… and the Cross-Section of Expected Returns." *Review of Financial Studies* 29(1), 5–68, 2016. https://doi.org/10.1093/rfs/hhv059

---

## Glossary

| Term | Definition |
|------|------------|
| **Indicator** | A formula on price or volume used to read a chart. |
| **Moving average** | The average price over the last n days, updated daily. |
| **Exponential moving average** | A moving average that weights recent days more. |
| **Golden cross** | The 50-day average rising above the 200-day average. |
| **MACD** | The difference between a 12-day and 26-day exponential average, with a 9-day signal line. |
| **RSI** | Relative Strength Index: 100 − 100 ÷ (1 + average gain ÷ average loss). |
| **Overbought** | An oscillator reading suggesting a stretched rise, such as RSI above 70. |
| **Oversold** | An oscillator reading suggesting a stretched fall, such as RSI below 30. |
| **Divergence** | Price and an indicator moving in different directions. |
| **Bollinger Bands** | Bands two standard deviations around a 20-day moving average. |
| **On-balance volume** | A running total of volume, added on up days and subtracted on down days. |
| **Breadth** | How widely a market move is shared among shares. |
| **Advance-decline line** | A running total of rising minus falling shares. |
| **Arms index** | TRIN: advance/decline ratio ÷ up/down volume ratio. |
| **Sentiment** | How optimistic or fearful investors are. |
| **Contrarian** | Reading extreme sentiment as a sign the market will turn the other way. |
| **VIX** | Cboe's index of expected 30-day S&P 500 volatility from option prices. |
| **Put/call ratio** | Put volume ÷ call volume. |
| **Short interest** | The number of shares sold short. |
| **Backtest** | Running a trading rule on past data. |
| **Overfitting** | Tuning a rule to fit past noise. |
| **Look-ahead bias** | Using information in a test that was not available at the time. |
| **Out-of-sample** | Data kept aside and used once to test a finished rule. |
