---
type: concept-primer
title: Market Efficiency and Investor Behavior
status: stable
node: equity-investing.market-efficiency
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/market-efficiency.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Market Efficiency and Investor Behavior

If thousands of skilled analysts compete to find mispriced stocks, how often can any of them win? The efficient market hypothesis says: rarely, because their competition pushes prices to fair value almost at once. Behavioral finance replies that real people make predictable mistakes, and that those mistakes can move prices for a long time. Both views have strong evidence, and each professional investor works somewhere between them. This primer explains the efficient market hypothesis and its three forms, how it is tested, the anomalies that challenge it, the main behavioral biases, why mispricings can last, and what the evidence means for the choice between active and passive investing.

This primer teaches. It is not investment advice.

Sister primers: [Return, Risk and the Time Value of Money](return-and-risk.md), [How Stock Markets Work](how-stock-markets-work.md), [The Analyst's Workflow](analyst-workflow.md)

---

## I. The Efficient Market Hypothesis

### Prices that reflect information

The **efficient market hypothesis** (EMH), set out by Eugene Fama (1970), says that market prices fully reflect available information. If that is true, no one can earn returns above what their risk explains by using that information, because it is already in the price.

The idea rests on competition. When news arrives, investors who act first profit, and their trading moves the price until the gain is gone. So prices should change only when new, unexpected information arrives, and new information is, by definition, unpredictable. Price changes should then follow a **random walk**: past changes do not predict future ones.

Efficiency does not mean prices are always right. It means that errors are not predictable: prices are as likely to be too high as too low, so investors cannot profit from them on average.

### Weak, semi-strong and strong forms

Fama described three forms, each assuming prices reflect a wider set of information:

| Form | Prices reflect | Strategies that should not earn excess returns | What the evidence says |
|---|---|---|---|
| **Weak form** | All past prices and trading volume | Technical analysis based on past prices | Mostly holds, though momentum is a challenge |
| **Semi-strong form** | All public information, including financial statements and news | Fundamental analysis of public data | Largely holds in large markets; anomalies exist |
| **Strong form** | All information, public and private | Trading on inside information | Does not hold: insiders earn excess returns, which is why insider trading is illegal |

Each form includes the ones above it: a semi-strong efficient market is also weak-form efficient.

### How efficiency is tested

An **event study** measures how a stock's price reacts to news, such as an earnings release or a takeover bid, compared with what the market did. Fama, Fisher, Jensen and Roll (1969) introduced the method by studying stock splits.

```mermaid
flowchart TD
  A["Pick an event type, such as takeover announcements"] --> B["Estimate each stock's normal return from the market model"]
  B --> C["Measure abnormal return: actual minus normal, day by day around the event"]
  C --> D["Average abnormal returns across many events"]
  D --> E{"Does the price adjust at once, or drift for days?"}
  E -- "At once" --> F["Consistent with semi-strong efficiency"]
  E -- "Drifts" --> G["Evidence of slow reaction: a possible anomaly"]
```

Event studies of large US stocks show that prices react to news within minutes or seconds. A takeover target's price jumps when the bid is announced, not over the following weeks.

Markets cannot be perfectly efficient, though. Grossman and Stiglitz (1980) pointed out that if prices already reflected all information, no one would pay to gather it, and then prices could not reflect it. This **Grossman-Stiglitz paradox** means markets must be inefficient enough to reward the people who make them efficient. Efficiency is a matter of degree: large, liquid, widely followed stocks are more efficient than small, illiquid or little-followed ones.

---

## II. Anomalies

### Patterns that challenge efficiency

An **anomaly** is a pattern of returns that the standard risk model does not explain. Well-known ones include:

- Value: stocks with low prices relative to book value or earnings have earned more over long periods.
- Size: small companies earned more than large ones in early studies, though the effect has been weak since the 1980s.
- **Momentum**: stocks that rose most over the past 3 to 12 months have tended to keep outperforming for several months (Jegadeesh and Titman 1993).
- **Post-earnings announcement drift**: after a surprise in earnings, prices keep drifting in the direction of the surprise for weeks, rather than adjusting at once (Ball and Brown 1968; Bernard and Thomas 1989).
- Low volatility: low-risk stocks have earned about as much as high-risk ones, against the theory that more risk should earn more.

There are three ways to read an anomaly. It may be a reward for a risk the model leaves out, which is the efficient-market view of value. It may be a mistake by investors, the behavioral view. Or it may be a false discovery from searching data for patterns. McLean and Pontiff (2016) studied 97 published anomalies and found that their returns were about 26% lower out of sample and 58% lower after publication. That suggests some were data mining and some were real mispricings that investors then traded away.

---

## III. Behavioral Finance

### How real investors behave

**Behavioral finance** studies how real people make financial decisions and how their errors can affect prices. Its starting point is **prospect theory** (Kahneman and Tversky 1979): people judge outcomes as gains or losses from a reference point, such as the price they paid, not by final wealth, and they weigh losses more than gains.

Biases that matter most for investing:

- **Loss aversion**: a loss hurts roughly twice as much as a gain of the same size pleases. Investors may take too little risk, or take big risks to avoid taking a loss.
- **Disposition effect**: investors sell winners too soon and hold losers too long, to avoid admitting a loss (Odean 1998).
- **Overconfidence**: people overrate their knowledge and skill. Barber and Odean (2000) found that the US households who traded most earned 11.4% a year from 1991 to 1996, against 17.9% for the market, mostly because of trading costs.
- **Herding**: following what others do, which can push prices too far in both directions.
- Anchoring on past prices, confirmation bias (seeking evidence that supports a view), and recency bias (giving recent events too much weight).

Professionals are not immune. Investment committees and analysts show the same biases, which is why good processes use checklists, written theses, and reviews of past decisions.

### Why mispricings can last

If some investors make errors, why don't rational traders correct them at once? Because betting against a mispricing has costs and risks, known as **limits to arbitrage** (Shleifer and Vishny 1997):

- Fundamental risk: the stock may be overpriced, but news could still push it higher.
- Noise trader risk: the mispricing can get worse before it gets better, and a fund that shows losses may lose clients and be forced to close the trade.
- Costs: borrowing shares to sell short can be expensive or impossible.

These limits help explain bubbles, such as US technology stocks in 1999 and 2000, when many professionals believed prices were too high but could not profit from it before the crash.

---

## IV. Active and Passive Investing

### The arithmetic and the evidence

William Sharpe (1991) set out the **arithmetic of active management**: the market return is the average return of all investors. Before costs, the average active dollar must earn the market return, because active investors as a group hold the market. After costs, which are higher for active funds, the average active dollar must earn less. This is not a theory of efficiency; it is accounting.

The evidence agrees. S&P Dow Jones Indices' SPIVA scorecard compares active funds with their benchmarks. As of June 30, 2026, 90.5% of US large-cap funds had lagged the S&P 500 over 15 years and 92.6% over 20 years (S&P Dow Jones Indices 2026). Funds that beat the index in one period rarely keep doing so.

The chart shows the percentage of US large-cap active funds that lagged the S&P 500 over each period ending June 30, 2026.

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
  title "Large-cap funds lagging the S&P 500"
  x-axis "Years" ["1", "3", "5", "10", "15", "20"]
  y-axis "% of funds" 0 --> 100
  bar [78.7, 76.6, 89.3, 83.3, 90.5, 92.6]
```

This evidence drove the rise of **passive investing**: index funds and ETFs that hold a whole market at low cost. By early 2024, US passive funds held more assets than active funds, according to Morningstar.

Passive investing depends on active investors to set prices. Some argue that if passive investing grows large enough, prices will become less efficient, which would make active management pay again, an example of the Grossman-Stiglitz logic. Active management can still make sense in less efficient markets, for clients with special needs such as taxes or values, or where a manager has a real and lasting edge, but finding such managers in advance is hard.

---

## V. How We Know

- Event studies, using daily and now intraday prices from databases such as CRSP and TAQ, measure how fast prices react to news.
- Anomaly research tests patterns across decades and countries, and replication studies check which ones survive out of sample and after publication.
- Behavioral biases are shown in lab experiments and in records of real brokerage accounts, such as the large discount broker data used by Odean and Barber.
- Fund performance is tracked by SPIVA and Morningstar, which correct for funds that closed or merged (survivorship bias).

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Efficient markets mean prices are always right." | Prices can be wrong, but not in predictable ways that can be exploited after costs. |
| "Bubbles prove markets are inefficient, so beating them is easy." | Mispricings can last for years, and limits to arbitrage make them hard to profit from. |
| "Active funds lag because managers are unskilled." | Many are skilled, but they compete with each other, and costs take away the average advantage. |
| "An anomaly in old data is a sure profit." | Many anomalies shrink after publication or were data mining. |
| "Professionals don't have behavioral biases." | They show the same biases, which is why processes and checklists help. |
| "If everyone indexed, prices would stay efficient." | Index funds rely on active investors to set prices. |

---

## VII. Open Questions

- **Risk or mistake?** Whether value and momentum returns reward risk or reflect investor errors is still argued, and the answer matters for whether they will persist.
- **Passive share.** How large passive investing can grow before prices become less efficient is unknown.
- **Speed and technology.** High-frequency trading and AI tools may make prices react faster, or may create new kinds of mispricing.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz equity-investing.market-efficiency` to record how you did and schedule reviews.

1. [recall] What information do prices reflect in each form of the EMH?
   <details><summary>Answer</summary>

   Weak: past prices and volume. Semi-strong: all public information. Strong: all public and private information.
   </details>

2. [apply] A trader earns excess returns by buying stocks after a moving-average signal. Which form of efficiency would this violate?
   <details><summary>Answer</summary>

   The weak form, because the signal uses only past prices.
   </details>

3. [explain] What is the Grossman-Stiglitz paradox?
   <details><summary>Answer</summary>

   If prices reflected all information, no one would pay to gather it, so prices could not reflect it. Markets must be inefficient enough to reward information gathering.
   </details>

4. [recall] What did McLean and Pontiff find about published anomalies?
   <details><summary>Answer</summary>

   Their returns were about 26% lower out of sample and 58% lower after publication.
   </details>

5. [apply] An investor sells a stock that is up 20% but keeps one that is down 30%, hoping it will come back. Which bias is this?
   <details><summary>Answer</summary>

   The disposition effect, driven by loss aversion.
   </details>

6. [explain] Why can a mispricing last even when rational traders see it?
   <details><summary>Answer</summary>

   Limits to arbitrage: fundamental risk, the risk the mispricing worsens before it corrects (with clients pulling money), and the cost or impossibility of shorting.
   </details>

7. [explain] Why must the average active dollar lag the market after costs?
   <details><summary>Answer</summary>

   Active investors as a group hold the market, so before costs they earn the market return on average. Their higher costs then put them below it.
   </details>

8. [misconception] "Most active funds lag the index, so the market must be perfectly efficient." What is wrong?
   <details><summary>Answer</summary>

   The result follows from arithmetic and costs, even if some mispricings exist. Markets can be inefficient in places yet hard to beat after costs.
   </details>

---

## Key References

- **Fama, E.** "Efficient Capital Markets: A Review of Theory and Empirical Work." *Journal of Finance* 25(2), 383–417, 1970. https://doi.org/10.2307/2325486
- **Grossman, S. and Stiglitz, J.** "On the Impossibility of Informationally Efficient Markets." *American Economic Review* 70(3), 393–408, 1980. https://www.jstor.org/stable/1805228
- **Kahneman, D. and Tversky, A.** "Prospect Theory: An Analysis of Decision under Risk." *Econometrica* 47(2), 263–291, 1979. https://doi.org/10.2307/1914185
- **Shleifer, A. and Vishny, R.** "The Limits of Arbitrage." *Journal of Finance* 52(1), 35–55, 1997. https://doi.org/10.1111/j.1540-6261.1997.tb03807.x
- **Barber, B. and Odean, T.** "Trading Is Hazardous to Your Wealth." *Journal of Finance* 55(2), 773–806, 2000. https://doi.org/10.1111/0022-1082.00226
- **McLean, R. D. and Pontiff, J.** "Does Academic Research Destroy Stock Return Predictability?" *Journal of Finance* 71(1), 5–32, 2016. https://doi.org/10.1111/jofi.12365
- **Sharpe, W.** "The Arithmetic of Active Management." *Financial Analysts Journal* 47(1), 7–9, 1991. https://doi.org/10.2469/faj.v47.n1.7
- **S&P Dow Jones Indices (2026).** "SPIVA U.S. Mid-Year 2026." https://www.spglobal.com/spdji/en/documents/spiva/spiva-us-mid-year-2026.pdf

---

## Glossary

| Term | Definition |
|------|------------|
| **Efficient market hypothesis** | The idea that prices fully reflect available information. |
| **Random walk** | Price changes that past changes cannot predict. |
| **Weak form** | Prices reflect all past prices and volume. |
| **Semi-strong form** | Prices reflect all public information. |
| **Strong form** | Prices reflect all information, public and private. |
| **Event study** | A test of how prices react to a type of news. |
| **Grossman-Stiglitz paradox** | Perfectly efficient prices would remove the reward for making them efficient. |
| **Anomaly** | A return pattern the standard risk model does not explain. |
| **Momentum** | The tendency of recent winners to keep outperforming for a while. |
| **Post-earnings announcement drift** | Prices drifting after an earnings surprise instead of adjusting at once. |
| **Behavioral finance** | The study of how real people's decisions depart from rational models. |
| **Prospect theory** | A theory that people judge gains and losses from a reference point and weigh losses more. |
| **Loss aversion** | Feeling losses about twice as strongly as equal gains. |
| **Disposition effect** | Selling winners too soon and holding losers too long. |
| **Overconfidence** | Overrating one's own knowledge or skill. |
| **Herding** | Following what other investors do. |
| **Limits to arbitrage** | Costs and risks that stop traders from correcting mispricings. |
| **Arithmetic of active management** | Before costs active investors earn the market on average; after costs, less. |
| **Passive investing** | Holding a whole market through low-cost index funds. |
