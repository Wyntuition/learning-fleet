---
type: concept-primer
title: Hedging with Derivatives
status: stable
node: derivatives.hedging
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/hedging.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Hedging with Derivatives

To hedge is to take a position that gains when another position loses, so that the total moves less. A farmer sells futures on a crop not yet harvested, an airline buys oil futures for fuel it will burn next year, a fund manager sells index futures before a risky event, and a company with euro bills locks the exchange rate today. Done well, hedging turns an uncertain result into a known one. Done badly, it can create the very losses it was meant to prevent. This primer explains why firms hedge, short and long hedges, basis risk, hedge ratios for commodities, stocks and bonds, currency hedges, options hedges, and what it takes to run a hedging program.

This primer teaches. It is not investment advice. Real hedges depend on contract details, costs, accounting and tax rules that differ from these simple examples.

Sister primers: [What Derivatives Are](what-derivatives-are.md), [Forwards and Futures](forwards-and-futures.md), [Swaps](swaps.md), [Return, Risk and the Time Value of Money](../equity-investing/return-and-risk.md)

---

## I. Why Hedge

### Less risk, not more return

A **hedge** reduces the spread of possible outcomes. It does not, on average, make money: a futures hedge gives up gains in good outcomes to remove losses in bad ones, and an options hedge costs a premium. A hedger is willing to give up some expected return, or pay a cost, for more certainty.

Finance theory says that in a perfect market, a company's hedging should not matter to shareholders, who can hedge for themselves. Real markets are not perfect, and research gives reasons why firms hedge (Froot, Scharfstein and Stein 1993):

- To avoid **financial distress**: a bad year can force a firm to cut investment, break loan covenants or go bankrupt, which destroys value.
- To keep enough cash to fund good projects without raising costly outside money.
- To smooth taxable income and plan budgets, prices and wages with confidence.

Hedging is different from speculating. A hedger already has an exposure and uses derivatives to reduce it; a speculator uses derivatives to create one.

---

## II. Hedging with Futures

### Short hedges and long hedges

- A **short hedge** sells futures to protect something the hedger owns or will sell. A farmer, an oil producer or a fund holding bonds uses a short hedge: if prices fall, the gain on the short futures offsets the loss on the asset.
- A **long hedge** buys futures to protect something the hedger will buy. An airline buying fuel, a food maker buying wheat, or a fund that will invest cash next month uses a long hedge: if prices rise, the gain on the long futures offsets the higher cost.

The chart shows an airline's cost per gallon of fuel at different market prices in a year's time. The red line is unhedged: the cost equals the market price. The blue line is a futures hedge at $3.00: the cost is fixed whatever happens. The green line is a call option hedge with a $3.00 strike and a $0.15 premium: the cost is capped at $3.15 but falls with the price.

```mermaid
---
config:
  xyChart:
    width: 340
    height: 300
  themeVariables:
    xyChart:
      plotColorPalette: "#dc2626, #2563eb, #16a34a"
---
xychart-beta
  title "Fuel cost per gallon, three choices"
  x-axis "Market price ($)" [2.0, 2.5, 3.0, 3.5, 4.0]
  y-axis "Cost to the airline ($)" 1.5 --> 4.5
  line [2.0, 2.5, 3.0, 3.5, 4.0]
  line [3.0, 3.0, 3.0, 3.0, 3.0]
  line [2.15, 2.65, 3.15, 3.15, 3.15]
```

### Basis risk

A futures hedge is rarely perfect, because the hedger's asset, place or date seldom matches the contract. What the hedge actually locks in is:

- Effective price = futures price when the hedge is placed + basis when it is lifted.

The basis (spot minus futures) at the end is unknown, so the result is uncertain. That is **basis risk**.

Worked example: in June, a farmer expects to sell 50,000 bushels of corn in October. December corn futures are at $4.60 and the local cash price is $4.30, so the basis is −$0.30. The farmer sells 10 December contracts (5,000 bushels each). In October, futures have fallen to $4.00 and the local price to $3.75, so the basis is −$0.25.

- The farmer sells the corn locally at $3.75.
- The short futures gain $4.60 − $4.00 = $0.60 a bushel.
- The effective price is $3.75 + $0.60 = $4.35, which equals $4.60 + (−$0.25).

The basis strengthened by $0.05, so the farmer did $0.05 better than the $4.30 expected. If it had weakened, the farmer would have done worse.

When there is no futures contract on the exact asset, a hedger uses a related one. This is a **cross hedge**: an airline hedges jet fuel with heating oil (diesel) futures, because there is no liquid jet fuel contract. Cross hedges carry more basis risk.

---

## III. Hedge Ratios

### The minimum-variance hedge ratio

The **hedge ratio** is the size of the futures position relative to the exposure. A ratio of 1 hedges one unit of futures per unit of exposure, but when the asset and the futures do not move one for one, a different ratio reduces risk more. The **minimum-variance hedge ratio** is (Hull 2021):

- h = correlation × (volatility of spot price changes ÷ volatility of futures price changes).
- Number of contracts = h × size of exposure ÷ size of one contract.

Worked example: an airline will buy 2 million gallons of jet fuel in three months. The correlation between jet fuel and heating oil futures price changes is 0.9; their volatilities are 2.5% and 3.0%. So h = 0.9 × 2.5 ÷ 3.0 = 0.75. One heating oil contract is 42,000 gallons, so the airline buys 0.75 × 2,000,000 ÷ 42,000 = 35.7, or 36 contracts.

### Changing a stock portfolio's beta

Stock index futures let a manager change a portfolio's market risk in minutes, without selling stocks. A portfolio's **beta** measures how much it moves with the market. The number of contracts to move from the current beta to a target beta is:

- Contracts = (target beta − current beta) × portfolio value ÷ (futures price × multiplier).

Worked example: a $20 million portfolio has a beta of 1.2. E-mini S&P 500 futures are at 5,000, so one contract controls 5,000 × $50 = $250,000.

- To remove market risk (target beta 0): (0 − 1.2) × $20,000,000 ÷ $250,000 = −96, so sell 96 contracts.
- To cut beta to 0.5: (0.5 − 1.2) × $20,000,000 ÷ $250,000 = −56, so sell 56 contracts.

A fully hedged portfolio should earn about the risk-free rate plus whatever its stocks earn beyond what beta explains.

### Changing a bond portfolio's duration

Duration measures how much a bond portfolio's value changes when rates move. A **duration hedge** uses Treasury futures or interest rate swaps to change it. The size of a hedge is usually set by **basis point value**, the dollar change for a 0.01% move in rates:

- Contracts = (target duration − current duration) × portfolio value ÷ (futures duration × futures contract value).

Worked example: a $50 million bond portfolio has a duration of 6. A Treasury futures contract is worth $110,000 and has a duration of 8. To hedge fully: (0 − 6) × $50,000,000 ÷ (8 × $110,000) = −340.9, so sell about 341 contracts. Real hedges adjust for the bond that is cheapest to deliver into the contract. A pay-fixed interest rate swap does the same job (see Swaps).

---

## IV. Currency and Options Hedges

### Currency hedges

A firm faces **transaction exposure** when it has a known payment or receipt in a foreign currency. A **currency forward** locks the exchange rate.

Worked example: a US importer must pay €5 million in six months. The six-month forward rate is $1.10 per euro.

- With a forward, the importer agrees now to buy €5 million at $1.10, so the cost is fixed at $5.5 million whatever happens.
- With a call option on euros, strike $1.10, premium $0.02 per euro ($100,000), the cost is capped at $5.5 million + $0.1 million = $5.6 million. If the euro falls to $1.00, the importer lets the option lapse and pays $5.0 million + $0.1 million = $5.1 million.

The forward costs nothing upfront but gives up any gain; the option keeps the gain but costs a premium. Many firms hedge part of their exposure, such as half, to balance the two.

### Options hedges for investors

| Hedge | How | Cost | Keeps upside? | Floor on losses? |
|---|---|---|---|---|
| Short futures or forward | Sell futures against the holding | No premium | No | Yes, at the futures price |
| **Protective put** | Own the asset and buy a put | Premium paid | Yes, minus premium | Yes, at the strike minus premium |
| **Collar** | Buy a put and sell a call | Low or zero | Only up to the call strike | Yes, at the put strike |

Worked example: an investor owns stock at $100. Buying a three-month $95 put for $3 sets a floor of $95 − $3 = $92 at the cost of $3. Selling a $110 call for $3 at the same time pays for the put, a zero-cost collar: the result is held between $95 and $110.

---

## V. Hedging in Practice

### Running a hedge program

A firm that hedges needs more than the right trades:

```mermaid
flowchart TD
  A["Measure exposures: amounts, dates, currencies"] --> B["Set a written policy: what to hedge, how much, which tools, limits"]
  B --> C["Choose instruments and hedge ratios"]
  C --> D["Arrange cash or credit lines for margin calls"]
  D --> E["Apply hedge accounting and document each hedge"]
  E --> F["Monitor results, roll or adjust, and report to the board"]
  F --> A
```

- **Hedge accounting** under US GAAP (ASC 815) or IFRS 9 lets a firm match the timing of gains and losses on the hedge with those on the item hedged, so that profits do not swing just because of derivative values. It needs documentation at the start and tests that the hedge is effective.
- Futures hedges need cash for margin calls even when the hedge is working, because the gain on the hedged item comes later. A firm without enough cash can be forced to close a good hedge.

A **rolling hedge** uses a series of short-dated futures to hedge a long-dated exposure, replacing each contract as it expires. In 1993, a US unit of Metallgesellschaft had sold oil at fixed prices for up to ten years and hedged with short-dated futures it kept rolling. When oil prices fell, the futures lost money and needed cash at once, while the gains on the long-term contracts would come only over years. The parent closed the positions, and losses topped $1 billion. Economists still argue whether the hedge was flawed or was closed at the worst time.

---

## VI. How We Know

- Hedge results can be measured: hedge effectiveness tests under ASC 815 and IFRS 9 compare changes in the hedge with changes in the hedged item, and firms report them in their financial statement notes.
- Hedge ratios are estimated from historical price data, usually by regressing spot price changes on futures price changes.
- Studies of corporate hedging, such as surveys of US firms by Bodnar and others and research on airline fuel hedging, find that hedging is common among large firms and that its effect on firm value is modest and debated.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A good hedge makes money." | A hedge reduces risk; it loses money when the hedged item gains. |
| "A futures hedge removes all price risk." | It leaves basis risk unless the asset, place and date match the contract. |
| "The right hedge ratio is always 1." | The minimum-variance ratio depends on correlation and relative volatility. |
| "Options hedges are free." | Puts cost a premium; zero-cost collars give up upside instead. |
| "A hedge needs no cash until the end." | Futures hedges need cash for margin calls along the way. |
| "Hedging is a form of speculation." | A hedger reduces an existing exposure; a speculator creates one. |

---

## VIII. Open Questions

- **Does hedging add value?** Studies disagree on whether hedging firms are worth more, and on whether managers hedge for shareholders or to protect their own pay and jobs.
- **How much to hedge.** Hedging all exposure can leave a firm uncompetitive if rivals do not hedge and prices fall. There is no agreed rule for the right share.
- **Hedging in crises.** Correlations change in a crisis, so hedge ratios estimated in calm times can fail when they are needed most.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz derivatives.hedging` to record how you did and schedule reviews.

1. [recall] Which hedge does a wheat farmer use, and which does a bakery use?
   <details><summary>Answer</summary>

   The farmer, who will sell wheat, uses a short hedge. The bakery, who will buy wheat, uses a long hedge.
   </details>

2. [apply] A hedger sells futures at $50. At the end, futures are $46 and the basis is −$1. What is the effective price?
   <details><summary>Answer</summary>

   $50 + (−$1) = $49. The asset is sold at $45 (spot = futures + basis) and the futures gain $4.
   </details>

3. [explain] Why is a cross hedge riskier than a hedge with a matching contract?
   <details><summary>Answer</summary>

   The asset and the futures are different, so they do not move together exactly; the basis can move a lot, which is basis risk.
   </details>

4. [apply] Correlation is 0.8, spot volatility 4% and futures volatility 5%. Exposure is 1,000,000 units and one contract is 10,000 units. How many contracts?
   <details><summary>Answer</summary>

   h = 0.8 × 4 ÷ 5 = 0.64. Contracts = 0.64 × 1,000,000 ÷ 10,000 = 64.
   </details>

5. [apply] A $10 million portfolio has beta 0.9. Index futures are at 4,000 with a $50 multiplier. How many contracts remove market risk?
   <details><summary>Answer</summary>

   0.9 × $10,000,000 ÷ (4,000 × $50) = 45 contracts sold.
   </details>

6. [apply] A US exporter will receive €2 million in three months, and the forward rate is $1.08. What hedge locks the dollar amount, and what is it?
   <details><summary>Answer</summary>

   Sell €2 million forward at $1.08, locking $2.16 million.
   </details>

7. [explain] What is the trade-off between a protective put and a zero-cost collar?
   <details><summary>Answer</summary>

   The put costs a premium but keeps all upside. The collar costs little or nothing but gives up gains above the call strike.
   </details>

8. [misconception] "Our fuel hedge lost $40 million this year, so the hedge failed." What is wrong?
   <details><summary>Answer</summary>

   If fuel prices fell, the hedge lost money while the fuel itself cost less. The aim was a known cost, which the hedge delivered.
   </details>

---

## Key References

- **Hull, J.** *Options, Futures, and Other Derivatives*, 11th ed. Pearson, 2021.
- **CFA Institute (2026).** *Swaps, Forwards, and Futures Strategies* and *Currency Management: An Introduction*. CFA Program Level III readings, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **Froot, K., Scharfstein, D. and Stein, J.** "Risk Management: Coordinating Corporate Investment and Financing Policies." *Journal of Finance* 48(5), 1629–1658, 1993. https://doi.org/10.1111/j.1540-6261.1993.tb05123.x
- **Culp, C. and Miller, M.** "Metallgesellschaft and the Economics of Synthetic Storage." *Journal of Applied Corporate Finance* 7(4), 62–76, 1995.
- **FASB (2017).** "Derivatives and Hedging (Topic 815): Targeted Improvements to Accounting for Hedging Activities." Accounting Standards Update 2017-12, August 2017.

---

## Glossary

| Term | Definition |
|------|------------|
| **Hedge** | A position that offsets the risk of another. |
| **Financial distress** | Trouble paying debts, which destroys value through lost investment and costs. |
| **Short hedge** | Selling futures to protect an asset owned or to be sold. |
| **Long hedge** | Buying futures to protect an asset to be bought. |
| **Basis risk** | The risk that the basis at the end of a hedge differs from what was expected. |
| **Cross hedge** | Hedging one asset with futures on a different but related asset. |
| **Hedge ratio** | The size of a hedge relative to the exposure. |
| **Minimum-variance hedge ratio** | Correlation times the ratio of spot to futures volatility. |
| **Beta** | How much a portfolio moves with the market. |
| **Duration hedge** | A hedge that changes a bond portfolio's sensitivity to rates. |
| **Basis point value** | The dollar change in value for a 0.01% move in rates. |
| **Transaction exposure** | Risk on a known foreign currency payment or receipt. |
| **Currency forward** | A contract to exchange currencies at a set rate on a future date. |
| **Protective put** | Buying a put on an asset owned to set a floor. |
| **Collar** | Buying a put and selling a call to hold results between two prices. |
| **Hedge accounting** | Rules that match the timing of hedge gains and losses with the hedged item. |
| **Rolling hedge** | A series of short-dated futures used to hedge a long-dated exposure. |
