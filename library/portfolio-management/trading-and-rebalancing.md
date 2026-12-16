---
type: concept-primer
title: Trading, Rebalancing and Tax Management
status: stable
node: portfolio-management.trading-and-rebalancing
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/trading-and-rebalancing.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Trading, Rebalancing and Tax Management

A portfolio on paper earns the returns of its benchmark. A real portfolio does not. Every trade costs something: commissions, the gap between buying and selling prices, and the way a large order moves the price against the trader. Portfolios also drift away from their targets as markets move, cash sits idle, and taxes take a share of every realized gain. None of this is as interesting as picking stocks, but over years these costs can decide whether a strategy succeeds. This primer covers the last step of portfolio management, implementation: what trading costs and how to measure them, how professional traders execute orders, when and how to rebalance, how to manage cash and transitions between managers, and how to keep taxes low.

This primer teaches. It does not qualify anyone to manage money or trade for others, and it is not investment advice.

Sister primers: [How Stock Markets Work](../equity-investing/how-stock-markets-work.md), [Return and Risk](../equity-investing/return-and-risk.md)

---

## I. Trading Costs

### The costs of trading

Trading costs come in two kinds. **Explicit costs** are visible: commissions, exchange and clearing fees, and taxes such as stamp duties in some countries. For most stock trades in the US, commissions are now very low or zero, so the larger costs are implicit:

- The **bid-ask spread**: the gap between the best price to buy (the ask) and the best price to sell (the bid). A trader who buys at the ask and later sells at the bid loses the spread. Spreads are tiny for large US stocks and wider for small companies, emerging markets and many bonds.
- **Market impact**: the price moving against a trader because of its own order. A large buy order uses up the sellers at the best price and must pay more to find others. A common rule of thumb, the "square-root law", says impact grows with the square root of order size: roughly, impact ≈ daily volatility × √(order size ÷ daily volume). An order for 10% of a day's volume in a stock with 2% daily volatility might move the price about 2% × √0.1 ≈ 0.6%.
- Delay cost: the price moving between the decision and the start of trading.
- Opportunity cost: the gain lost on the part of an order that is never filled, often because the price ran away.

For a large fund, implicit costs are usually far larger than commissions, and they grow with the fund's size and turnover. This is one reason capacity limits matter for active strategies.

### Implementation shortfall

The standard measure of total trading cost is **implementation shortfall** (Perold 1988): the difference between the return of a paper portfolio, traded instantly and free at the **decision price** (the price when the decision to trade was made), and the return of the real portfolio.

Example: a manager decides to buy 10,000 shares when the price is $50.00. It buys 8,000 shares at an average of $50.40, paying $0.01 a share in commission, and then cancels the rest. The price ends at $52.00.

- Paper gain: 10,000 × ($52.00 − $50.00) = $20,000.
- Real gain: 8,000 × ($52.00 − $50.40) − $80 = $12,720.
- Shortfall: $7,280, or about 1.46% of the $500,000 paper investment.

It splits into execution cost (8,000 × $0.40 = $3,200), opportunity cost on the unfilled 2,000 shares (2,000 × $2.00 = $4,000) and commission ($80). The measure shows a trade-off: trading faster would have cut opportunity cost but raised market impact.

### Executing trades

The trader's central problem is balancing market impact against the risk of waiting. Trading quickly pays more impact; trading slowly risks the price moving away and leaves the portfolio away from its target for longer. Urgency depends on the reason for the trade: a manager acting on short-lived information should trade fast, while an index fund adding new cash can trade patiently.

```mermaid
flowchart TD
    A[Portfolio manager's order: what, how much, why, how urgent] --> B[Trader assesses size vs daily volume, spread, volatility]
    B --> C{Urgent or large?}
    C -->|Small, liquid| D[Trade directly or with a simple algorithm]
    C -->|Large, patient| E[Algorithm over hours or days: VWAP, TWAP, participation]
    C -->|Large, urgent| F[Block trade or risk trade with a broker]
    D --> G[Measure costs against the decision price; report]
    E --> G
    F --> G
```

Most institutional orders now go through a **trading algorithm**, which splits a large order into many small ones. Common types include:

- **VWAP** (volume-weighted average price): spreads the order through the day in line with normal trading volume, aiming to match the day's average price.
- TWAP (time-weighted average price): trades evenly over time.
- Participation (percentage of volume): trades as a fixed share of market volume.
- Implementation shortfall algorithms: trade faster early to limit the risk of the price moving away, then slow down.

Brokers have a duty of **best execution**: to use reasonable diligence to get the most favorable terms for the customer under the circumstances (FINRA Rule 5310). Price matters most, but speed, likelihood of execution and size also count. Investment advisers have a similar duty to their clients, and they review execution quality with transaction cost analysis.

---

## II. Rebalancing

### Why and how to rebalance

**Rebalancing** is trading to bring a portfolio back to its target weights. Without it, a portfolio suffers **drift**: assets with higher returns grow to a larger share. Because the riskier assets usually have higher expected returns, an unrebalanced portfolio tends to become riskier over time. The chart shows an illustrative 60/40 portfolio that is never rebalanced, with stocks earning 8% a year and bonds 4%: the stock share (blue line) rises from 60% to about 69% in 10 years.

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
  title "Stock weight in an unrebalanced 60/40"
  x-axis "Year" ["0", "2", "4", "6", "8", "10"]
  y-axis "Stock weight %" 55 --> 70
  line [60.0, 61.8, 63.6, 65.3, 67.0, 68.6]
```

There are two main rules:

- Calendar rebalancing: rebalance at fixed dates, such as every quarter or year. Simple, but it may trade when little has drifted or wait while a large drift persists.
- Threshold (range) rebalancing: rebalance when an asset's weight moves outside a set range around its target, for example 55% to 65% for a 60% target. It trades only when needed, but needs monitoring.

Many investors combine them: check at set dates and trade only if outside a range. Example: a $1,000,000 portfolio at 60/40. Stocks rise 30% and bonds are flat: stocks are $780,000 and bonds $400,000, so stocks are 66.1% of $1,180,000. With a 55% to 65% range, this triggers a trade; to return to 60%, the investor sells $72,000 of stocks (to $708,000) and buys bonds. Some rebalance only back to the edge of the range, which trades less.

### Setting rebalancing ranges

How wide should the **rebalancing range** be? It depends on trade-offs:

| Factor | Narrower range when | Wider range when |
|---|---|---|
| Trading costs | Costs are low (liquid assets) | Costs are high (illiquid assets, taxes) |
| Asset volatility | Lower volatility | Higher volatility (would otherwise trade constantly) |
| Correlation with rest of portfolio | Low (drift changes risk a lot) | High (drift changes risk little) |
| Risk tolerance | Low: staying close to target matters | High: some drift is acceptable |

Rebalancing is a contrarian strategy: it sells what has risen and buys what has fallen. It does well when markets move back and forth and less well in long trends, when it sells the winners too early. Research finds that the exact frequency matters less than having a rule and following it; for a typical stock-and-bond portfolio, annual or threshold-based rebalancing gives similar risk control at much lower cost than monthly rebalancing (Jaconetti, Kinniry and Zilbering 2010). The hardest part is behavioral: rebalancing in 2008 or March 2020 meant buying stocks in a crash.

---

## III. Cash and Transitions

### Managing cash

Portfolios hold cash for many reasons: incoming contributions, dividends, money waiting to be invested, and buffers for withdrawals or collateral. Cash that should be invested in a higher-returning asset causes **cash drag**. Example: if 5% of an equity fund sits in cash earning 4% while stocks return 9%, the fund trails by about 5% × (9% − 4%) = 0.25 percentage points that year.

**Equitization** removes this drag by buying equity index futures (or using ETFs) for the amount of cash, so the portfolio gets market exposure while the cash serves as collateral. Futures can also rebalance a large portfolio quickly and cheaply, by changing exposure without selling the underlying securities; this "overlay" can be unwound later as the physical securities are traded.

### Transitions between managers

When an institution changes managers or asset allocation, it may need to move billions of dollars. Without care, the move can cost far more than expected through impact, missed market exposure while assets are in cash, and duplicated trading by both managers. **Transition management** is a service, offered by specialist firms and large brokers, that plans and executes these moves: keeping securities that both portfolios want (in-kind transfers), crossing trades internally, hedging exposure with futures during the move, and reporting implementation shortfall against a pre-trade estimate.

---

## IV. Tax Management

### Tax-aware implementation

For taxable investors, taxes are often the largest implementation cost. Tax-aware implementation uses several tools:

- **Tax lot** selection: each purchase of a security is a separate lot with its own cost and date. When selling part of a position, the investor can choose which lots to sell (specific identification), usually the ones with the highest cost (smallest gain) or those that qualify for lower long-term rates.
- **Tax-loss harvesting**: selling positions at a loss to realize losses that offset gains, then buying a similar investment to stay invested, without breaking the 30-day wash sale rule (IRS Publication 550).
- **Asset location**: holding tax-inefficient assets, such as taxable bonds, in tax-deferred accounts and tax-efficient ones, such as equity index funds, in taxable accounts.
- Tax-aware rebalancing: first using new contributions, dividends and withdrawals to move toward targets; then rebalancing inside tax-deferred accounts, where trades are not taxed; and only then selling in taxable accounts, choosing lots carefully.

Direct indexing, holding the individual stocks of an index in a separately managed account, makes loss harvesting much more effective, because individual stocks often fall even when the index rises. Its benefit is largest in the early years and declines as the portfolio's remaining losses are used up.

---

## V. How We Know

- Trading costs are measured from the firm's own trade records with transaction cost analysis, comparing fill prices with decision, arrival and benchmark prices.
- The square-root law of market impact comes from studies of large sets of institutional orders; it is a strong empirical regularity, not an exact law.
- Rebalancing studies compare simulated portfolios with different rules over historical returns, counting risk, return and turnover.
- Tax benefits of harvesting and asset location are estimated with simulations under the tax code, and depend on each investor's tax rates and future gains.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Zero commissions mean trading is free." | Spreads, market impact and opportunity cost remain and are usually larger. |
| "The best trader is the fastest." | Speed reduces timing risk but raises market impact; the right speed depends on urgency. |
| "Rebalancing is about raising returns." | Its main purpose is risk control; any return effect depends on markets. |
| "More frequent rebalancing is better." | It raises costs with little extra risk control; a sensible rule matters more than frequency. |
| "Holding some cash is harmless." | It creates cash drag; futures can equitize it. |
| "Tax-loss harvesting means leaving the market." | The investor buys a similar but not substantially identical investment and stays invested. |

---

## VII. Open Questions

- **Market structure.** How much trading has moved to dark pools, wholesalers and off-exchange venues, and whether that helps or harms investors' costs, is debated.
- **Optimal rebalancing.** Should rebalancing respond to valuations or trends, not just weights? Evidence is mixed.
- **Direct indexing at scale.** As loss harvesting spreads, will its benefits shrink, and how large are they after costs?
- **AI in trading.** Machine learning is used in execution algorithms; whether it lowers costs for end investors or mainly for intermediaries is unclear.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz portfolio-management.trading-and-rebalancing` to record how you did and schedule reviews.

1. [recall] Name three implicit trading costs.
   <details><summary>Answer</summary>

   The bid-ask spread, market impact, delay cost and opportunity cost (any three).
   </details>

2. [apply] A manager decides to buy 5,000 shares at $20.00. It buys 4,000 at an average of $20.30 and cancels the rest; the price ends at $21.00. Ignoring commissions, what is the implementation shortfall?
   <details><summary>Answer</summary>

   Paper gain: 5,000 × $1.00 = $5,000. Real gain: 4,000 × $0.70 = $2,800. Shortfall: $2,200 (execution cost $1,200 plus opportunity cost $1,000), or 2.2% of the $100,000 paper investment.
   </details>

3. [explain] What trade-off does a trader face when deciding how fast to trade?
   <details><summary>Answer</summary>

   Trading fast raises market impact; trading slowly risks the price moving away and leaves the portfolio away from its target longer.
   </details>

4. [recall] What does a VWAP algorithm aim to do?
   <details><summary>Answer</summary>

   Spread the order through the day in line with normal volume, to match the day's volume-weighted average price.
   </details>

5. [apply] A 60/40 portfolio of $1,000,000 sees stocks rise 30% and bonds stay flat. What is the new stock weight, and how much must be sold to return to 60%?
   <details><summary>Answer</summary>

   Stocks $780,000 of $1,180,000 = 66.1%. Target stocks = 60% × $1,180,000 = $708,000, so sell $72,000.
   </details>

6. [explain] Why should a high-cost, highly correlated asset have a wider rebalancing range?
   <details><summary>Answer</summary>

   Trading it is expensive, and because it moves with the rest of the portfolio its drift changes total risk little.
   </details>

7. [apply] 10% of a fund is in cash earning 3% while stocks return 11%. Roughly what is the cash drag?
   <details><summary>Answer</summary>

   10% × (11% − 3%) = 0.8 percentage points.
   </details>

8. [misconception] "Rebalancing every month gives the best results." True or false?
   <details><summary>Answer</summary>

   False. Research finds annual or threshold-based rebalancing gives similar risk control at much lower cost.
   </details>

---

## Key References

- **Perold, A. F. (1988).** "The Implementation Shortfall: Paper versus Reality." *Journal of Portfolio Management* 14(3): 4–9.
- **Jaconetti, C. M., F. M. Kinniry and Y. Zilbering (2010).** *Best Practices for Portfolio Rebalancing.* Vanguard Research.
- **FINRA (2026).** Rule 5310, Best Execution and Interpositioning. https://www.finra.org/rules-guidance/rulebooks/finra-rules/5310
- **Internal Revenue Service (2026).** Publication 550, *Investment Income and Expenses.* https://www.irs.gov/publications/p550
- **Almgren, R., and N. Chriss (2001).** "Optimal Execution of Portfolio Transactions." *Journal of Risk* 3(2): 5–40.
- **CFA Institute (2026).** CFA Program Level III curriculum: "Trade Strategy and Execution". https://www.cfainstitute.org/programs/cfa-program

---

## Glossary

| Term | Definition |
|------|------------|
| **Explicit costs** | Visible trading costs such as commissions, fees and transaction taxes. |
| **Bid-ask spread** | The gap between the best buying and selling prices. |
| **Market impact** | The price moving against a trader because of its own order. |
| **Implementation shortfall** | The difference between a paper portfolio's return at the decision price and the real portfolio's return. |
| **Decision price** | The price when the decision to trade was made. |
| **Trading algorithm** | A program that splits and times a large order. |
| **VWAP** | Volume-weighted average price; also an algorithm that aims to match it. |
| **Best execution** | The duty to seek the most favorable terms reasonably available for a customer's order. |
| **Rebalancing** | Trading to bring a portfolio back to its target weights. |
| **Drift** | Movement of portfolio weights away from targets as assets earn different returns. |
| **Rebalancing range** | The band around a target weight within which no rebalancing trade is needed. |
| **Cash drag** | Lower returns from holding uninvested cash. |
| **Equitization** | Using futures or ETFs to give cash market exposure. |
| **Transition management** | Planning and executing the move of assets between managers or allocations. |
| **Tax lot** | One purchase of a security, with its own cost and date. |
| **Tax-loss harvesting** | Realizing losses to offset gains while staying invested. |
| **Asset location** | Choosing which account type holds each asset to reduce tax. |
