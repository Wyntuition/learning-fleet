---
type: concept-primer
title: "Technical Analysis: Charts, Trends and Patterns"
status: stable
node: equity-investing.technical-analysis
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/technical-analysis.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Technical Analysis: Charts, Trends and Patterns

Fundamental analysts ask what a company is worth. Technical analysts ask what buyers and sellers are doing, as shown by prices and volume. Technical analysis is used by traders, by many portfolio managers to time their purchases and sales, and by risk managers, and its basic ideas are on the Series 7 exam. It is also one of the most debated areas of finance. This primer explains what technical analysis is and assumes, Dow theory, the main kinds of chart, trends, support and resistance, volume, and chart patterns, and what the evidence says about whether any of it works.

This primer teaches. It is not investment advice. The charts below are made-up examples. The CFA Program dropped its technical analysis reading in 2024, so this topic follows the CMT Association's body of knowledge.

Sister primers: [How Stock Markets Work](how-stock-markets-work.md), [Technical Indicators, Breadth and Sentiment](technical-indicators.md), [Reading Charts and Data](../thinking/reading-charts-and-data.md), [The Analyst's Workflow](analyst-workflow.md)

---

## I. What Technical Analysis Is

### Prices and people, not balance sheets

**Technical analysis** is the study of market prices, trading volume and investor behavior to judge supply and demand and to decide when to buy or sell (CMT Association 2026). **Fundamental analysis** studies the business and the economy to estimate what a security is worth.

| | Fundamental analysis | Technical analysis |
|---|---|---|
| Main question | What is it worth? | What is the market doing, and when should I act? |
| Data | Financial statements, industry, economy | Prices, volume, breadth, sentiment |
| Time frame | Usually months to years | Minutes to months |
| Main users | Equity analysts, long-term investors | Traders, and many managers for timing and risk |
| Weakness | Value may take years to be recognized | Patterns may be chance; many rules fail after costs |

The two are often combined: a manager picks shares with fundamental analysis and uses charts to choose when to buy them and where to cut losses.

### The three premises

Technical analysis rests on three premises (Murphy 1999):

1. Price reflects everything known: news, fundamentals and emotions are already in the price.
2. Prices move in trends, and a **trend** in motion is more likely to continue than to reverse.
3. History repeats, because people react to gains, losses, fear and greed in similar ways over time.

The first premise is close to the efficient market idea. The second and third are where technical analysts and efficient-market supporters disagree (see the Market Efficiency primer).

---

## II. Dow Theory

### Trends, phases and confirmation

Modern technical analysis began with Charles Dow, a founder of Dow Jones & Company and the Wall Street Journal, who wrote editorials on market behavior around 1900. William Hamilton and Robert Rhea later organized them as **Dow theory** (Edwards, Magee and Bassetti 2018). Its main ideas:

- Markets have three kinds of trend: the **primary trend**, lasting a year or more (a bull or bear market); secondary corrections, lasting weeks to months, that move against it; and minor day-to-day moves.
- A primary trend has three phases. In a bull market: accumulation by informed buyers, a public participation phase as news improves, and a final excess phase of speculation.
- The averages must confirm each other. Dow compared the Industrial Average with the Rail (now Transportation) Average: a trend is real only if both make new highs or both make new lows. Without **confirmation**, a move is suspect.
- Volume should rise in the direction of the primary trend.
- A trend is assumed to continue until clear signals show it has reversed.

---

## III. Charts

### Kinds of charts and scales

Technical analysts use several kinds of chart (CMT Association 2026):

- A line chart joins each period's closing price.
- A **bar chart** shows each period's open, high, low and close: a vertical line from low to high, with ticks for the open (left) and close (right).
- A **candlestick** chart, which came from Japanese rice traders, shows the same four prices. The "body" spans open to close and is hollow or green when the close is higher, filled or red when lower. Steve Nison introduced candlesticks to Western traders in 1991.
- A point-and-figure chart ignores time and plots only price changes of a set size, as columns of X's (rising) and O's (falling).

The scale matters. On a linear scale, each dollar takes the same space. On a **logarithmic scale**, each percentage change takes the same space: a rise from $10 to $20 looks the same as one from $100 to $200. For long periods, log scales give a truer picture of returns.

---

## IV. Trends

### Uptrends, downtrends and trendlines

An **uptrend** is a series of higher highs and higher lows. A **downtrend** is a series of lower highs and lower lows. A sideways market, or trading range, has neither (Murphy 1999).

A **trendline** is a straight line drawn under the rising lows of an uptrend, or over the falling highs of a downtrend. The more times price touches it and turns away, the more weight analysts give it. A parallel line on the other side makes a channel. A clear break of a trendline is taken as a warning that the trend may be ending.

### Support and resistance

**Support** is a price level where falling prices have stopped before, because buyers stepped in. **Resistance** is a level where rising prices have stopped, because sellers appeared. The idea is about people: investors who bought near $50 and watched the price fall may sell when it gets back to $50 to "get even", which creates resistance there.

**Worked example.** A share trades between $40 and $50 for several months, then rises through $50 on high volume:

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
  title "A trading range and a breakout"
  x-axis "Week" ["1", "3", "5", "7", "9", "11", "13", "15", "17", "19", "21"]
  y-axis "Price ($)" 35 --> 60
  line [42, 48, 50, 44, 40, 46, 50, 47, 41, 52, 56]
```

Support is at about $40 (weeks 9 and 17) and resistance at about $50 (weeks 5 and 13). In week 19 the price rises through resistance: a **breakout**. Technical analysts would expect the old resistance at $50 to become support if the price falls back. This switch of roles is one of the most often cited ideas in technical analysis.

### Volume

**Volume**, the number of shares traded, shows how strongly buyers or sellers feel. Technical analysts look for volume to confirm price (Edwards, Magee and Bassetti 2018):

- In an uptrend, volume should be higher on up days than down days.
- A breakout on high volume is more convincing than one on low volume.
- A new price high on falling volume may warn that the trend is weakening.

---

## V. Chart Patterns

### Reversal and continuation patterns

Technical analysts look for repeated shapes in charts. There are two main groups (Murphy 1999; CMT Association 2026):

A **reversal pattern** suggests that a trend is ending:

- **Head and shoulders**: three peaks, the middle one (the head) highest, with a "neckline" under the two troughs. A fall through the neckline signals a top. An inverted head and shoulders signals a bottom.
- **Double top** (or bottom): two peaks at about the same price, with a trough between. A fall below the trough completes the pattern.

A **continuation pattern** suggests a pause before the trend goes on:

- Triangles: prices move in a narrowing range before breaking out.
- Flags and pennants: short, small ranges after a sharp move.

Analysts also use each pattern to set a price target. For a head and shoulders, the usual target is the distance from the head to the neckline, measured down from the break.

```mermaid
flowchart TD
  A["Uptrend: higher highs and lows"] --> B["Left shoulder: peak, then pullback"]
  B --> C["Head: higher peak, then pullback to the same level"]
  C --> D["Right shoulder: lower peak"]
  D --> E{"Price falls through the neckline?"}
  E -->|"Yes, on rising volume"| F["Pattern complete: trend may have reversed"]
  E -->|"No"| G["No signal: uptrend may resume"]
```

Patterns are easier to see after the fact than in real time, and two analysts may read the same chart differently. Professionals therefore treat a pattern as one piece of evidence, never as proof.

---

## VI. Does It Work?

### What the evidence shows

Technical analysis has been tested many times, and the results are mixed (Park and Irwin 2007):

- Simple trend-following rules, such as buying when the price is above its moving average, earned profits on the Dow Jones Industrial Average from 1897 to 1986 (Brock, Lakonishok and LeBaron 1992). Later tests found the profits shrank or vanished after the 1980s and after trading costs.
- **Data snooping** is the biggest trap: if enough rules are tested on the same data, some will look profitable by chance. After correcting for this, many apparently profitable rules are no longer significant (Sullivan, Timmermann and White 1999).
- Some chart patterns do seem to carry a little information. Using computer pattern recognition on US shares from 1962 to 1996, Lo, Mamaysky and Wang (2000) found that several patterns changed the distribution of later returns, though not necessarily enough to trade on after costs.
- **Momentum** is the strongest result: shares that rose most over the past 3 to 12 months have tended to keep outperforming for several months (Jegadeesh and Titman 1993). It has been found in many countries and asset classes. Trend-following funds that trade futures across markets rely on a similar effect.

Supporters of efficient markets argue that any reliable pattern would be traded away. Supporters of technical analysis reply that behavior such as herding and slow reaction to news keeps some patterns alive. Both views have evidence on their side.

### How professionals use it

In practice, many professionals use technical tools in limited, practical ways (CMT Association 2026):

- Timing: choosing when to buy a share they already like on fundamentals.
- Risk control: setting a **stop-loss**, a price at which they will sell to limit a loss, often just below support.
- Market context: checking whether the broad market is in an uptrend or downtrend.
- Trading desks and market makers use short-term price behavior to manage their positions.

---

## VII. How We Know

- Chart patterns and rules come from practitioners' observation over more than a century, collected in books such as Edwards and Magee (first published 1948).
- The evidence on whether they work comes from statistical tests on historical data. The best tests set the rule in advance, use data the rule was not built on, include trading costs and correct for the number of rules tried.
- Momentum has the strongest evidence, because it has been confirmed out of sample in many markets and periods. Most individual chart patterns have much weaker evidence.

---

## VIII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A chart pattern tells you what will happen." | Patterns suggest probabilities, at best. Many fail. |
| "Technical analysis has been proven useless." | Many rules fail after costs, but momentum and some trend effects have strong evidence. |
| "Technical analysis has been proven to work." | Many published successes disappear out of sample or after correcting for data snooping. |
| "Support and resistance are exact prices." | They are zones. Prices often move a little through them before turning. |
| "Low volume does not matter." | Moves on low volume are seen as less reliable than moves on high volume. |
| "Technical and fundamental analysis cannot be combined." | Many professionals use fundamentals to choose and technicals to time and control risk. |

---

## IX. Open Questions

- **Why does momentum persist?** Explanations include slow reaction to news, herding and risk. None is fully accepted.
- **Has technology killed simple patterns?** With algorithms scanning every chart, simple rules may be traded away faster than in the past. Whether that leaves any edge for human chart readers is debated.
- **Self-fulfilling signals.** If many traders watch the same support level, their orders may make it hold. Whether that is evidence for technical analysis, or only a feature of how traders coordinate, is unclear.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz equity-investing.technical-analysis` to record how you did and schedule reviews.

1. [recall] What are the three premises of technical analysis?
   <details><summary>Answer</summary>

   Price reflects everything known; prices move in trends; history repeats because people behave alike.
   </details>

2. [recall] In Dow theory, what are the three kinds of trend, and what is confirmation?
   <details><summary>Answer</summary>

   Primary (a year or more), secondary (weeks to months, against the primary) and minor (day to day). Confirmation means two averages, such as the Industrials and Transports, both make new highs or lows.
   </details>

3. [explain] Why might old resistance become support after a breakout?
   <details><summary>Answer</summary>

   Buyers who missed the breakout, or sellers who regret selling, may buy if the price falls back to that level, creating demand there.
   </details>

4. [apply] A share has made peaks at $60, $68 and $61, with troughs at $55 and $56 between them. It now falls to $54 on heavy volume. What pattern is this, and what does it suggest?
   <details><summary>Answer</summary>

   A head and shoulders top, completed by the fall through the neckline (about $55–56). It suggests the uptrend may have reversed.
   </details>

5. [explain] Why does a logarithmic scale suit long-term charts?
   <details><summary>Answer</summary>

   Each percentage change takes the same space, so a rise from $10 to $20 looks the same as from $100 to $200.
   </details>

6. [explain] What is data snooping, and why does it matter for technical rules?
   <details><summary>Answer</summary>

   Testing many rules on the same data until some look profitable by chance. Their apparent success often disappears on new data.
   </details>

7. [recall] Which technical effect has the strongest academic evidence?
   <details><summary>Answer</summary>

   Momentum: past 3- to 12-month winners have tended to keep outperforming for several months.
   </details>

8. [misconception] "The head and shoulders pattern always signals a fall." What is wrong?
   <details><summary>Answer</summary>

   Patterns only suggest probabilities, are hard to identify in real time, and often fail. The pattern is complete only if the neckline breaks.
   </details>

---

## Key References

- **CMT Association (2026).** CMT Program Level I curriculum. https://cmtassociation.org/cmt-program/
- **Murphy, J.** *Technical Analysis of the Financial Markets*. New York Institute of Finance, 1999.
- **Edwards, R., Magee, J. and Bassetti, W.** *Technical Analysis of Stock Trends*, 11th ed. CRC Press, 2018.
- **Nison, S.** *Japanese Candlestick Charting Techniques*. New York Institute of Finance, 1991.
- **Brock, W., Lakonishok, J. and LeBaron, B.** "Simple Technical Trading Rules and the Stochastic Properties of Stock Returns." *Journal of Finance* 47(5), 1731–1764, 1992. https://doi.org/10.1111/j.1540-6261.1992.tb04681.x
- **Sullivan, R., Timmermann, A. and White, H.** "Data-Snooping, Technical Trading Rule Performance, and the Bootstrap." *Journal of Finance* 54(5), 1647–1691, 1999. https://doi.org/10.1111/0022-1082.00163
- **Lo, A., Mamaysky, H. and Wang, J.** "Foundations of Technical Analysis: Computational Algorithms, Statistical Inference, and Empirical Implementation." *Journal of Finance* 55(4), 1705–1765, 2000. https://doi.org/10.1111/0022-1082.00265
- **Jegadeesh, N. and Titman, S.** "Returns to Buying Winners and Selling Losers: Implications for Stock Market Efficiency." *Journal of Finance* 48(1), 65–91, 1993. https://doi.org/10.1111/j.1540-6261.1993.tb04702.x
- **Park, C.-H. and Irwin, S.** "What Do We Know About the Profitability of Technical Analysis?" *Journal of Economic Surveys* 21(4), 786–826, 2007. https://doi.org/10.1111/j.1467-6419.2007.00519.x

---

## Glossary

| Term | Definition |
|------|------------|
| **Technical analysis** | Studying prices, volume and behavior to judge supply and demand and time trades. |
| **Fundamental analysis** | Studying a business and the economy to estimate value. |
| **Trend** | The general direction of prices over a period. |
| **Dow theory** | Charles Dow's ideas on trends, their phases and confirmation by two averages. |
| **Primary trend** | A trend lasting a year or more: a bull or bear market. |
| **Confirmation** | Two averages, or price and volume, agreeing on a trend. |
| **Bar chart** | A chart showing each period's open, high, low and close. |
| **Candlestick** | A chart with bodies from open to close, colored by direction. |
| **Logarithmic scale** | A scale on which equal percentage changes take equal space. |
| **Uptrend** | A series of higher highs and higher lows. |
| **Downtrend** | A series of lower highs and lower lows. |
| **Trendline** | A line along rising lows or falling highs. |
| **Support** | A price level where falls have stopped before. |
| **Resistance** | A price level where rises have stopped before. |
| **Breakout** | A move through support or resistance. |
| **Volume** | The number of shares traded. |
| **Reversal pattern** | A chart pattern suggesting a trend is ending. |
| **Head and shoulders** | A three-peak reversal pattern with a higher middle peak. |
| **Double top** | Two peaks at about the same price, a reversal pattern. |
| **Continuation pattern** | A pattern suggesting a pause before the trend continues. |
| **Momentum** | The tendency of recent winners to keep outperforming for a time. |
| **Data snooping** | Finding rules that worked by chance after testing many. |
| **Stop-loss** | A price at which a position will be sold to limit a loss. |
