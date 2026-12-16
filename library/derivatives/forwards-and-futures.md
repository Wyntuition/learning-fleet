---
type: concept-primer
title: Forwards and Futures
status: stable
node: derivatives.forwards-and-futures
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/forwards-and-futures.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Forwards and Futures

Forwards and futures are promises to buy or sell later at a price fixed now. They are the simplest derivatives and among the most used: farmers, oil producers, airlines, fund managers and banks use them every day to lock in prices or to change their exposure quickly and cheaply. The introductory primer showed what they are. This one shows how they work in practice: how futures contracts are specified, how clearing and daily margin work, how contracts end, how the fair price is found by cost of carry and arbitrage, how a forward's value changes over time, and what the basis, contango and backwardation mean for hedgers and investors.

This primer teaches. It is not investment advice. Futures use leverage, and losses can exceed the money put in.

Sister primers: [What Derivatives Are](what-derivatives-are.md), [Return, Risk and the Time Value of Money](../equity-investing/return-and-risk.md), [Swaps](swaps.md), [Hedging with Derivatives](hedging.md)

---

## I. The Contracts

### What a futures contract specifies

A futures contract is a forward made standard, so that every contract of one kind is the same and anyone can trade it. The exchange writes a **contract specification** for each one (CME Group 2026):

- The underlying asset and its grade, such as light sweet crude oil delivered at Cushing, Oklahoma.
- The size, set by a **contract multiplier**: one CME WTI crude oil contract is 1,000 barrels; one E-mini S&P 500 contract is $50 times the index.
- The minimum price move (tick) and its dollar value: $0.01 a barrel, or $10, for crude; 0.25 index points, or $12.50, for the E-mini.
- The delivery months, the last trading day, and how the contract settles.
- Daily price limits for some contracts, beyond which trading pauses or stops for the day.

**Open interest** is the number of contracts outstanding: each has one long and one short. Volume counts trades in a day; open interest counts positions still open.

| | Forward | Futures |
|---|---|---|
| Terms | Negotiated to fit | Set by the exchange |
| Counterparty | The other party | The clearinghouse |
| Gains and losses | Paid at the end | Settled every day |
| Collateral | Agreed privately, sometimes none | Initial and maintenance margin |
| Regulator (US) | Light; many deliverable forwards fall outside swap rules | CFTC, with the NFA for brokers |

### The clearinghouse

When two traders agree a futures trade, the **clearinghouse**, such as CME Clearing, steps in between them. By **novation**, the original contract is replaced by two: one between the buyer and the clearinghouse, and one between the clearinghouse and the seller. Each trader now faces only the clearinghouse, which is backed by margin, a guarantee fund paid by its clearing members, and its own capital.

Traders reach the clearinghouse through a futures commission merchant, a broker registered with the CFTC. Because the clearinghouse guarantees every trade, traders do not need to check each other's credit. That is what makes futures markets deep and anonymous.

---

## II. Margin and Marking to Market

### Daily settlement

Futures margin is not a loan, as it is for stocks. It is a performance bond: a good-faith deposit that shows the trader can cover losses. There are two levels:

- **Initial margin**: the deposit needed to open a position, set by the exchange using risk models and often a few percent of the contract's value.
- **Maintenance margin**: a lower level. If the account falls below it, the trader gets a call.

Every day, the clearinghouse sets a settlement price and moves gains and losses between accounts in cash. This is **marking to market**. If the balance falls below maintenance, the trader must pay **variation margin** to bring it back up to the initial level, not just to maintenance (Hull 2021).

Worked example: a trader buys 2 crude oil contracts (2,000 barrels) at $70.00. Initial margin is $6,000 a contract ($12,000) and maintenance is $5,000 a contract ($10,000). These margin levels are made up for teaching.

| Day | Settlement price | Gain or loss | Balance | Action |
|---|---|---|---|---|
| 0 | $70.00 | | $12,000 | Deposit initial margin |
| 1 | $69.20 | −$1,600 | $10,400 | None |
| 2 | $68.60 | −$1,200 | $9,200 | Below $10,000: pay $2,800 to restore $12,000 |
| 3 | $69.90 | +$2,600 | $14,600 | May withdraw $2,600 above initial |
| 4 | $71.00 | +$2,200 | $16,800 | Close out |

The trader put in $14,800 and ends with $16,800, a gain of $2,000. That is exactly ($71.00 − $70.00) × 2,000 barrels: daily settlement changes when the money moves, not the total.

```mermaid
flowchart TD
  A["Open position: deposit initial margin"] --> B["End of day: clearinghouse sets settlement price"]
  B --> C["Gains credited, losses debited in cash"]
  C --> D{"Balance below maintenance margin?"}
  D -- "No" --> E["Next day; excess above initial may be withdrawn"]
  D -- "Yes" --> F["Pay variation margin back up to initial margin"]
  F --> E
  E --> B
```

### How contracts end

A futures position can end in three ways:

1. An **offsetting trade**: a long sells the same contract, or a short buys it back. The clearinghouse nets the two and the position is gone. Most futures end this way, well before delivery.
2. **Physical delivery**: the short delivers the asset, such as crude oil, grain or Treasury notes, and the long pays the final settlement price. The short often chooses which grade and when in the delivery month.
3. **Cash settlement**: no asset changes hands; the final gain or loss is paid in cash against an index or price. Stock index futures settle in cash.

The difference matters. On April 20, 2020, the expiring May WTI crude contract settled at −$37.63 a barrel: storage at Cushing was nearly full, and holders of long contracts paid others to take delivery (CME Group 2020).

---

## III. Pricing

### Cost of carry

A forward price is not a forecast. It is set by what it costs to buy the asset now and hold, or carry, it until the delivery date. If you buy today with borrowed money, you pay interest and storage, and you receive any income the asset pays. The **cost of carry** model says (CFA Institute 2026):

- Forward price = spot price grown at the financing rate + storage costs − income.
- With continuous compounding: F = S × e^((r − q) × T), where r is the interest rate and q the income yield, such as a dividend yield.

Worked example: a stock index is at 5,000. The interest rate is 4% and the dividend yield 1.5%, both continuous. For a contract that settles in six months, F = 5,000 × e^((0.04 − 0.015) × 0.5) = 5,000 × e^0.0125 = 5,062.89.

Some commodities are held for use, not investment. A refiner that holds oil can keep running if supply is cut. That benefit is the **convenience yield**, and it acts like income: it lowers the forward price. When convenience yield is high, the forward price can be below the spot price.

### Arbitrage keeps the price honest

If the futures price moves away from the cost of carry price, traders can lock in a riskless profit:

- **Cash-and-carry arbitrage**: if the futures price is too high, borrow, buy the asset, sell the futures, and deliver at expiry. In the example, with no dividends a fair price would be 5,000 × e^0.02 = 5,101; with dividends it is 5,062.89, so a quote of 5,100 is 37 points too high, and arbitrageurs would sell futures and buy the stocks.
- **Reverse cash-and-carry**: if the futures price is too low, short the asset, invest the proceeds, and buy the futures.

These trades push prices back to the cost of carry. Real markets allow a small band, because of trading costs, borrowing limits and taxes, and because commodities cannot always be sold short.

### What a forward is worth after it starts

A forward is worth zero to both sides when it is made, because the price is set so that nobody pays to enter. As the market moves, it gains or loses **forward value**. For a long forward:

- Value = (new forward price for the same date − original forward price) × discount factor to the delivery date.

Worked example: three months after the trader agreed to buy the index at 5,062.89 in six months, the forward price for the same date is 5,150. With three months left and a 4% rate, the value is (5,150 − 5,062.89) × e^(−0.04 × 0.25) = 86.24 index points to the long. A futures contract has no such hidden value, because it is settled every day.

---

## IV. Basis and the Futures Curve

### Basis and convergence

The **basis** is the spot price minus the futures price. It changes over the life of a contract because the cost of carry shrinks as delivery gets closer. At expiry, futures and spot must be equal, or there would be a riskless profit by buying one and delivering into the other. This is **convergence**: the basis goes to zero at expiry.

Hedgers care about the basis because they rarely hedge the exact asset, place and date of the contract. A change in the basis is the part of the risk that a futures hedge cannot remove, called basis risk (see Hedging with Derivatives).

### Contango and backwardation

Listing futures prices by delivery month gives a futures curve:

- In **contango**, later contracts cost more than nearer ones and the curve slopes up. This is normal when carry costs (interest and storage) are larger than income and convenience yield, as with gold.
- In **backwardation**, later contracts cost less and the curve slopes down. This happens when supply is tight now and the convenience yield is high, as oil markets often are during shortages.

The chart shows two crude oil curves in dollars a barrel. The red line is in contango and the blue line is in backwardation; both start from the same $70 spot price.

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
  title "Futures curves from a $70 spot price"
  x-axis "Months to delivery" [0, 1, 2, 3, 4, 5]
  y-axis "Price ($ a barrel)" 64 --> 76
  line [70, 70.8, 71.5, 72.1, 72.6, 73.0]
  line [70, 69.1, 68.3, 67.6, 67.0, 66.5]
```

An investor who holds futures for a long time must roll them: sell the expiring contract and buy the next one. In contango, each roll sells a cheaper contract and buys a dearer one, so if spot prices stay flat the investor loses as each new contract falls toward spot. This loss is negative **roll yield**. In backwardation the roll earns a gain. Roll yield explains why commodity funds that hold futures can trail the spot price by a wide margin over years.

---

## V. How We Know

- Contract specifications, margin levels and settlement prices are published daily by exchanges such as CME Group and ICE, and open interest by the CFTC in its weekly Commitments of Traders report.
- The cost of carry model is tested every day by index arbitrage: studies of stock index futures since the 1980s find that prices stay inside a narrow band around fair value, wider when trading costs or short-sale limits bind.
- Commodity curves and roll yields are measured from historical futures prices; research such as Gorton and Rouwenhorst (2006) documented the returns to holding commodity futures and the part played by roll yield.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "The futures price is the market's forecast of the future spot price." | It is set mainly by the cost of carry and arbitrage, not by forecasts. |
| "Futures margin is a down payment on a loan." | It is a performance bond; no money is borrowed. |
| "A margin call brings the account back to maintenance." | Variation margin restores the account to the initial margin level. |
| "Most futures end in delivery." | Most are closed by offsetting trades before delivery. |
| "Contango means prices are expected to rise." | It reflects carry costs; spot prices may stay flat, and rolling then loses money. |
| "An oil price can't go below zero." | The expiring May 2020 WTI contract settled at −$37.63 when storage ran out. |

---

## VII. Open Questions

- **Clearinghouse concentration.** Central clearing removed bilateral risk but concentrated it in a few clearinghouses. How much capital they should hold, and what happens if one fails, is still debated.
- **Margin and volatility.** Margin levels rise in a crisis, forcing sales at the worst time, as in March 2020 and the 2022 energy market stress. How to make margin less procyclical is an open problem.
- **Retail access.** Smaller contracts, such as micro futures, let individuals trade futures with little money. Whether that helps or harms retail traders is not settled.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz derivatives.forwards-and-futures` to record how you did and schedule reviews.

1. [recall] What does novation do?
   <details><summary>Answer</summary>

   It replaces the trade between buyer and seller with two contracts, each against the clearinghouse, so each trader faces only the clearinghouse.
   </details>

2. [apply] An E-mini S&P 500 contract moves up 12 points. What is the gain on one long contract?
   <details><summary>Answer</summary>

   12 × $50 = $600.
   </details>

3. [apply] Initial margin is $5,000 and maintenance $4,000. After losses, the balance is $3,700. How much must the trader deposit?
   <details><summary>Answer</summary>

   $1,300, to bring the balance back to the $5,000 initial margin.
   </details>

4. [explain] Why does daily marking to market not change the total gain or loss?
   <details><summary>Answer</summary>

   It only changes when money moves. The sum of daily settlements equals the final price minus the original price times the contract size.
   </details>

5. [apply] Spot is 2,000, the interest rate is 5% and the income yield is 2%, continuous. What is the one-year forward price?
   <details><summary>Answer</summary>

   2,000 × e^0.03 = 2,060.91.
   </details>

6. [apply] Using your answer to question 5, futures trade at 2,100. Which arbitrage applies, and what are its steps?
   <details><summary>Answer</summary>

   Cash-and-carry: borrow, buy the asset, sell the futures at 2,100, and deliver at expiry, earning about 39 points before costs.
   </details>

7. [recall] What is the basis, and what happens to it at expiry?
   <details><summary>Answer</summary>

   Spot price minus futures price. It converges to zero at expiry.
   </details>

8. [misconception] "Oil futures are in contango, so the market expects oil prices to rise and a long futures fund will profit." What is wrong?
   <details><summary>Answer</summary>

   Contango reflects carry costs, not a forecast. If spot stays flat, a fund that rolls long futures loses money through negative roll yield.
   </details>

---

## Key References

- **CFA Institute (2026).** *Pricing and Valuation of Forward Contracts and for an Underlying with Varying Maturities*. CFA Program Level I reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **Hull, J.** *Options, Futures, and Other Derivatives*, 11th ed. Pearson, 2021.
- **CME Group (2026).** Contract specifications for WTI Crude Oil and E-mini S&P 500 futures; "Introduction to Futures" course. https://www.cmegroup.com/education/courses/introduction-to-futures.html
- **CME Group (2020).** "WTI Futures and Options: Negative Prices." Market notice, April 2020. https://www.cmegroup.com/trading/energy/crude-oil/light-sweet-crude.html
- **CFTC (2026).** "Basics of Futures Trading." Commodity Futures Trading Commission. https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/FuturesMarketBasics/index.htm
- **Gorton, G. and Rouwenhorst, K. G.** "Facts and Fantasies about Commodity Futures." *Financial Analysts Journal* 62(2), 47–68, 2006. https://doi.org/10.2469/faj.v62.n2.4083

---

## Glossary

| Term | Definition |
|------|------------|
| **Contract specification** | The exchange's terms for a futures contract: asset, size, tick, months and settlement. |
| **Contract multiplier** | The amount of the underlying in one contract, such as $50 times the index. |
| **Open interest** | The number of futures contracts outstanding. |
| **Clearinghouse** | The body that guarantees every futures trade by facing both sides. |
| **Novation** | Replacing one contract with two, each against the clearinghouse. |
| **Initial margin** | The deposit needed to open a futures position. |
| **Maintenance margin** | The level below which a futures account gets a call. |
| **Variation margin** | Money paid to bring a futures account back to initial margin. |
| **Marking to market** | Settling futures gains and losses in cash every day. |
| **Offsetting trade** | An opposite trade that closes a futures position. |
| **Physical delivery** | Ending a contract by delivering the asset. |
| **Cash settlement** | Ending a contract by paying the final gain or loss in cash. |
| **Cost of carry** | Financing and storage costs minus income from holding an asset. |
| **Convenience yield** | The benefit of holding a physical commodity, which lowers forward prices. |
| **Cash-and-carry arbitrage** | Buying the asset and selling futures when futures are too high. |
| **Forward value** | What an existing forward is worth now, zero at the start. |
| **Basis** | Spot price minus futures price. |
| **Convergence** | Futures and spot prices becoming equal at expiry. |
| **Contango** | A futures curve in which later contracts cost more. |
| **Backwardation** | A futures curve in which later contracts cost less. |
| **Roll yield** | The gain or loss from replacing an expiring futures contract with a later one. |
