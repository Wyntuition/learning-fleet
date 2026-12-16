---
type: concept-primer
title: What Derivatives Are
status: stable
node: derivatives.what-derivatives-are
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/what-derivatives-are.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# What Derivatives Are

A derivative is a contract whose value comes from something else: a share, a bond, an interest rate, a currency, a commodity or an index. Farmers use derivatives to lock in the price of a crop, airlines to fix the cost of fuel, banks and companies to manage interest rates, and traders to bet on prices with little money down. The market is very large: at the end of June 2025, over-the-counter derivatives had a notional amount of about $846 trillion worldwide (BIS 2025). This primer explains what derivatives are, the four main contracts (forwards, futures, options and swaps), where they trade, why people use them, and why they need careful rules.

This primer teaches. It is not investment advice. Derivatives use leverage, and some positions can lose more than the money put in.

Sister primers: [How Stock Markets Work](../equity-investing/how-stock-markets-work.md), [How Bonds Work](../fixed-income/how-bonds-work.md), [Return, Risk and the Time Value of Money](../equity-investing/return-and-risk.md), [How Securities Are Regulated](../securities-practice/securities-regulation.md), [Alternative Investments](../portfolio-management/alternative-investments.md), [Global Investing and Currency Management](../portfolio-management/global-investing.md), [Derivative Risks, Margin and Rules](derivatives-risks-and-rules.md), [Option Pricing and the Greeks](option-pricing.md), [Forwards and Futures](forwards-and-futures.md), [Swaps](swaps.md), [Hedging with Derivatives](hedging.md), [Technical Indicators, Breadth and Sentiment](../equity-investing/technical-indicators.md), [How Options Work](options-basics.md), [Option Strategies](option-strategies.md)

---

## I. What a Derivative Is

### A contract on something else

A **derivative** is a contract between two parties whose value depends on the price or level of something else, called the **underlying** (CFA Institute 2026a). The underlying can be:

- A financial asset: a share, a bond, a currency.
- A rate or an index: an interest rate such as SOFR, a stock index such as the S&P 500.
- A commodity: wheat, oil, gold.
- Other events: the default of a company (a credit default swap), or even the weather.

The contract says what each side must do, when and at what price. When the underlying's price changes, the contract becomes worth more to one side and less to the other.

### Two families: commitments and choices

All derivatives fall into two families (CFA Institute 2026b):

```mermaid
flowchart TD
  A["Derivatives"] --> B["Forward commitments: both sides must act"]
  A --> C["Contingent claims: one side has a choice"]
  B --> D["Forwards"]
  B --> E["Futures"]
  B --> F["Swaps"]
  C --> G["Options"]
  C --> H["Credit default swaps"]
```

- In a **forward commitment**, both sides must carry out the deal at the set time, whatever the price then.
- In a **contingent claim**, one side pays for a right, and uses it only if it pays off. The payment depends on (is contingent on) an event or a price.

---

## II. The Four Main Contracts

### Forwards

A **forward contract** is a private agreement to buy or sell an asset on a future date at a price fixed today. The buyer is **long**: they gain if the price rises. The seller is **short**: they gain if the price falls.

**Worked example.** In May, a wheat farmer agrees to sell 5,000 bushels to a flour mill in September at $6.00 a bushel.

1. If the market price in September is $5.00, the farmer still receives $6.00. Compared with selling at the market, the farmer gains $5,000 and the mill loses $5,000.
2. If the market price is $7.00, the farmer must still sell at $6.00. The farmer gives up $5,000 and the mill saves $5,000.

Either way, both sides knew their price in May. That certainty is the purpose of the contract.

A forward is made to fit: any amount, any date, any asset. But nobody stands behind it. If prices move far, the losing side may not pay. This risk is **counterparty risk**. A forward is also hard to cancel or sell to someone else.

### Futures

A **futures contract** is a forward made standard and traded on an exchange, such as CME Group or Intercontinental Exchange. The exchange sets the amount, quality and delivery dates, so all contracts of one kind are the same and anyone can trade them (Hull 2021).

Two features remove most counterparty risk:

- **Margin**: both buyer and seller must put up a deposit, called initial margin, with their broker. If losses bring the account below a lower level (maintenance margin), the trader must add money, called a margin call.
- **Mark-to-market**: every day, gains and losses are settled in cash. If the price rises, money moves from the short's account to the long's, and the next day starts fresh.

| | Forward | Futures |
|---|---|---|
| Where | Private, over the counter | On an exchange |
| Terms | Made to fit | Standard |
| Counterparty risk | Yes | Very small: a clearinghouse stands between the sides |
| Settlement | At the end | Every day (mark-to-market) |
| Ending early | Hard | Easy: make an opposite trade |
| Typical end | Delivery | Most are closed before delivery |

### Options

An option gives its buyer a right but not a duty (CFA Institute 2026b):

- A **call option** gives the right to buy the underlying at a set price.
- A **put option** gives the right to sell the underlying at a set price.

The set price is the **strike price**. The right ends on the **expiration** date. The buyer pays the seller (the writer) a price for the option, called the **premium**. The buyer may use (exercise) the option or let it expire. The seller must act if the buyer exercises. In US listed equity options, one contract usually covers 100 shares.

### What an option buyer can win or lose

**Worked example.** You buy a call on a share with a strike price of $50, for a premium of $3 per share. At expiration:

- If the share is at $45, the right to buy at $50 is worthless. You lose the $3 premium, no more.
- If the share is at $53, you buy at $50 and gain $3, which pays back the premium: you break even.
- If the share is at $60, you gain $10 − $3 = $7 per share, or $700 on one contract.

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
  title "Profit on a $50 call bought for $3"
  x-axis "Share price at expiration ($)" ["40", "45", "50", "53", "55", "60", "65", "70"]
  y-axis "Profit per share ($)" -5 --> 20
  line [-3, -3, -3, 0, 2, 7, 12, 17]
```

The line is flat at −$3 below the strike and rises one for one above it. The buyer's loss is limited to the premium. The seller's position is the mirror image: they keep the $3 if the share stays below $50, but can lose much more if it rises. This lopsided payoff is what makes options different from forwards and futures. The How Options Work primer covers puts and option pricing.

### Swaps

A **swap** is an agreement to exchange one stream of cash flows for another over a period of time (Hull 2021). The most common is the **interest rate swap**: one side pays a fixed rate and the other pays a floating rate, both on the same **notional amount**.

**Worked example.** A company has a $10 million loan at a floating rate of SOFR + 1%. It fears that rates will rise. It enters a swap with a bank on a $10 million notional amount: the company pays the bank a fixed 4% and the bank pays the company SOFR.

1. The company pays its lender SOFR + 1%.
2. It receives SOFR from the bank and pays the bank 4%.
3. The SOFR parts cancel, so its net cost is fixed at 4% + 1% = 5%, whatever SOFR does.

The $10 million itself is never exchanged. It is only used to calculate the payments. Other swaps exchange currencies, commodity prices, the return on a share or index (a total return swap), or payments that depend on a default (a credit default swap).

---

## III. Where Derivatives Trade

### Exchanges, over the counter, and clearing

Derivatives trade in two ways (CFA Institute 2026a):

- **Exchange-traded** derivatives, such as futures and listed options, are standard contracts traded on an exchange. Prices are public.
- **Over-the-counter** (OTC) derivatives, such as forwards and most swaps, are agreed privately between two parties, usually with a dealer bank. They can be made to fit, but they are less transparent.

A **clearinghouse** (central counterparty) stands between the two sides of a trade. After a trade, it becomes the buyer to every seller and the seller to every buyer. If one side fails, the clearinghouse pays the other side, using the margin it holds and its own funds.

```mermaid
flowchart TD
  A["Buyer and seller agree a trade"] --> B["Clearinghouse becomes the other side for each"]
  B --> C["Both post margin with the clearinghouse"]
  C --> D["Gains and losses settled each day"]
  D --> E["If one side fails, the clearinghouse pays the other"]
```

For US listed options, the clearinghouse is the Options Clearing Corporation. Since the Dodd-Frank Act, most standard OTC interest rate swaps must also be cleared through a clearinghouse.

### How big the market is

Derivatives are measured in two ways, which give very different numbers. At the end of June 2025 (BIS 2025):

- The notional amount of OTC derivatives outstanding was about $846 trillion. About 79% of it was interest rate contracts.
- The **gross market value**, what it would cost to replace all the contracts at market prices, was about $21.8 trillion.

The notional amount shows how much activity there is. It is not the amount at risk, because, as in the swap example, the notional is never paid. Gross market value is a better measure of the money at stake, and after netting and collateral, the real exposure is smaller still.

---

## IV. Why People Use Derivatives

### Hedging, speculation and arbitrage

People use derivatives for three reasons (Hull 2021):

- **Hedging**: reducing a risk you already have. The farmer and the company in the examples above hedged. A hedge gives up some possible gains to remove possible losses.
- **Speculation**: taking on risk to profit from a view on prices. Speculators often take the other side of hedgers' trades, and so they provide the market with liquidity.
- **Arbitrage**: making a profit with no risk from prices that are out of line, such as a futures price that does not match the price of the underlying plus the cost of holding it. Arbitrageurs' trades bring the prices back in line, so true arbitrage chances are rare and short.

Derivatives also let investors get exposure cheaply and quickly. A pension fund can raise its share exposure in minutes by buying stock index futures, without buying 500 shares.

### Leverage

Derivatives give **leverage**: a large exposure for a small amount of money.

**Worked example.** One crude oil futures contract covers 1,000 barrels. At $70 a barrel, it gives exposure to $70,000 of oil. Say the initial margin is $7,000.

1. If oil rises 5%, to $73.50, the long gains $3,500: 50% of the margin.
2. If oil falls 5%, the long loses $3,500: half the margin, and the broker may make a margin call.
3. If oil falls 10%, the whole $7,000 is gone. A bigger fall loses more than was put in.

Leverage works both ways. It is the main reason that derivatives can cause large and fast losses.

### Zero-sum before costs

A derivative is a contract between two sides. Whatever one side gains, the other side loses. Before fees and other costs, derivatives are **zero-sum**. After costs, the traders as a group lose a little. This does not make derivatives useless: a hedger who "loses" on a futures contract still gained what they wanted, a fixed price.

---

## V. History and Rules

### An old idea with a modern market

Contracts for future delivery are very old. The Dojima rice market in Osaka traded rice futures in the 1700s, and the Chicago Board of Trade opened in 1848 and soon traded grain contracts for future delivery. The modern financial derivatives market began in the 1970s (Hull 2021):

- 1972: CME launched currency futures.
- 1973: the Chicago Board Options Exchange opened, the first exchange for listed options, and Black and Scholes published their option pricing model (Black and Scholes 1973).
- 1981: one of the first widely reported currency swaps, between IBM and the World Bank, helped start the swap market.

### Who regulates derivatives

In the US, two agencies share the work:

- The **CFTC** (Commodity Futures Trading Commission, created in 1974) regulates futures, options on futures, and most swaps.
- The SEC regulates options on securities, such as share and index options, and security-based swaps.

After the 2008 crisis, the **Dodd-Frank Act** of 2010 brought OTC swaps under regulation. Standard swaps must be cleared through a clearinghouse and traded on regulated platforms, swap trades must be reported, and swap dealers must register and hold margin and capital (CFTC 2025).

### When derivatives go wrong

Several famous losses show how leverage and hidden positions can spread risk:

- **Barings, 1995**: one trader's unauthorized Nikkei futures positions lost about £827 million, and Britain's oldest merchant bank collapsed.
- **LTCM, 1998**: a hedge fund with very high leverage through swaps and other derivatives lost most of its capital. The New York Fed organized a $3.6 billion rescue by banks to avoid wider damage.
- **AIG, 2008**: the insurer had sold credit default swaps on mortgage securities without enough capital. When they lost value, the US government had to rescue it.
- **Archegos, 2021**: a family office used total return swaps with several banks to build huge, hidden share positions. When the shares fell, banks lost more than $10 billion, including about $5.5 billion at Credit Suisse.

In his 2002 letter to shareholders, Warren Buffett called derivatives "financial weapons of mass destruction" (Buffett 2003). Most derivatives use is ordinary hedging, but these cases show why margin, clearing and reporting matter.

---

## VI. How We Know

- Contract terms are public: exchanges publish the terms of every futures and listed options contract, so their payoffs are certain.
- Market size: the Bank for International Settlements has collected OTC derivatives data from major dealers in many countries every six months since 1998, and exchanges publish their volumes.
- Pricing: no-arbitrage reasoning shows what forward and futures prices must be, and option pricing models such as Black-Scholes-Merton give values that markets use every day. These are models built on assumptions, and real prices depart from them.
- Since Dodd-Frank, swap trades in the US must be reported to swap data repositories, so regulators can see positions that were hidden before 2008. The Archegos case showed that some exposures can still be hard to see across banks.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Derivatives are just gambling." | Most use is hedging by farmers, companies, banks and funds. Speculation is part of the market, and it gives hedgers someone to trade with. |
| "$846 trillion of derivatives means $846 trillion at risk." | That is the notional amount, which is mostly never paid. Gross market value was about $21.8 trillion, and real exposure after netting and collateral is lower. |
| "Buying an option can lose more than I paid." | A bought option can lose only the premium. Selling (writing) options, and futures, can lose much more. |
| "Futures traders must take delivery of the oil or wheat." | Most futures are closed with an opposite trade before delivery. |
| "A hedge that lost money was a mistake." | A hedge is meant to remove risk. If prices moved in your favor, the hedge loses, but the business gains. |
| "Clearinghouses remove all risk." | They greatly reduce counterparty risk but concentrate it in one place. A clearinghouse failure would be very serious. |

---

## VIII. Open Questions

- **Risk in clearinghouses.** Central clearing moved risk out of thousands of bilateral contracts into a few clearinghouses. Whether they hold enough resources for an extreme crisis is debated.
- **Short-dated options.** Options that expire on the same day now make up a large share of S&P 500 option trading. Whether they make market swings worse is not settled.
- **Hidden leverage.** Archegos showed that total return swaps can hide large positions from the market and from each bank. How much disclosure is right is still argued.
- **Do derivatives make markets more or less stable?** They spread risk to those who want it, but they also allow leverage that can spread losses fast.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz derivatives.what-derivatives-are` to record how you did and schedule reviews.

1. [recall] What is a derivative, and what is the underlying?
   <details><summary>Answer</summary>

   A derivative is a contract whose value comes from something else. That something else, such as a share, rate, index or commodity, is the underlying.
   </details>

2. [recall] Which of forwards, futures, swaps and options are forward commitments, and which are contingent claims?
   <details><summary>Answer</summary>

   Forwards, futures and swaps are forward commitments: both sides must act. Options are contingent claims: the buyer has a choice.
   </details>

3. [explain] How do futures reduce the counterparty risk of a forward?
   <details><summary>Answer</summary>

   A clearinghouse stands between buyer and seller, both sides post margin, and gains and losses are settled every day (mark-to-market), so losses cannot build up unpaid.
   </details>

4. [apply] You buy a put with a strike price of $40 for a premium of $2. The share ends at $35. What is your profit per share? What if it ends at $45?
   <details><summary>Answer</summary>

   At $35: you sell at $40, a gain of $5, minus the $2 premium = $3 profit. At $45: the put is worthless; you lose the $2 premium.
   </details>

5. [apply] A company pays SOFR + 2% on a loan and enters a swap to pay 3.5% fixed and receive SOFR. What is its net borrowing cost?
   <details><summary>Answer</summary>

   SOFR + 2% − SOFR + 3.5% = 5.5% fixed.
   </details>

6. [explain] Why is the notional amount of derivatives not the amount at risk?
   <details><summary>Answer</summary>

   The notional is only used to calculate payments and is usually never exchanged. The money at stake is the contracts' market value, which is far smaller, and smaller again after netting and collateral.
   </details>

7. [apply] A futures contract controls $50,000 of an asset with $5,000 of margin. The asset's price falls 4%. What happens to the margin?
   <details><summary>Answer</summary>

   The loss is $2,000, which is 40% of the $5,000 margin. Leverage turns a 4% price move into a 40% loss.
   </details>

8. [misconception] "Derivatives are only used for gambling." What is wrong?
   <details><summary>Answer</summary>

   Most derivatives are used to hedge risks that businesses and investors already have, such as crop prices, fuel costs and interest rates. Speculators take the other side and provide liquidity.
   </details>

---

## Key References

- **CFA Institute (2026a).** *Derivative Instrument and Derivative Market Features*. CFA Program Level I reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **CFA Institute (2026b).** *Forward Commitment and Contingent Claim Features and Instruments*. CFA Program Level I reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **Hull, J.** *Options, Futures, and Other Derivatives*, 11th ed. Pearson, 2021.
- **BIS (2025).** "OTC derivatives statistics at end-June 2025." Bank for International Settlements, November 2025. https://www.bis.org/publ/otc_hy2511.htm
- **CFTC (2025).** "Dodd-Frank Act" and "Basics of Futures Trading." Commodity Futures Trading Commission. https://www.cftc.gov/LawRegulation/DoddFrankAct/index.htm
- **Black, F. and Scholes, M.** "The Pricing of Options and Corporate Liabilities." *Journal of Political Economy* 81(3), 637–654, 1973. https://doi.org/10.1086/260062
- **Buffett, W.** Letter to the Shareholders of Berkshire Hathaway Inc., 2002 Annual Report (February 2003). https://www.berkshirehathaway.com/letters/2002pdf.pdf
- **Lowenstein, R.** *When Genius Failed: The Rise and Fall of Long-Term Capital Management*. Random House, 2000.
- **FINRA.** Series 7 content outline and "Options" investor pages. https://www.finra.org/investors/investing/investment-products/options

---

## Glossary

| Term | Definition |
|------|------------|
| **Derivative** | A contract whose value comes from something else. |
| **Underlying** | The asset, rate or index a derivative's value comes from. |
| **Forward commitment** | A derivative in which both sides must act. |
| **Contingent claim** | A derivative in which one side has a choice. |
| **Forward contract** | A private agreement to trade later at a price fixed today. |
| **Long / short** | The buyer, who gains if the price rises / the seller, who gains if it falls. |
| **Counterparty risk** | The risk that the other side does not pay. |
| **Futures contract** | A standard forward traded on an exchange. |
| **Margin** | A deposit that guarantees a trader can cover losses. |
| **Mark-to-market** | Settling gains and losses in cash every day. |
| **Call option** | The right to buy the underlying at the strike price. |
| **Put option** | The right to sell the underlying at the strike price. |
| **Strike price** | The price at which an option can be exercised. |
| **Expiration** | The date an option's right ends. |
| **Premium** | The price an option buyer pays the seller. |
| **Swap** | An exchange of one stream of cash flows for another. |
| **Interest rate swap** | A swap of fixed for floating interest payments. |
| **Notional amount** | The amount used to calculate swap payments; usually not exchanged. |
| **Clearinghouse** | A central counterparty that stands between buyer and seller. |
| **Gross market value** | What it would cost to replace all contracts at market prices. |
| **Hedging** | Using a position to reduce a risk you already have. |
| **Speculation** | Taking on risk to profit from a view on prices. |
| **Arbitrage** | Profiting without risk from prices that are out of line. |
| **Leverage** | A large exposure for a small amount of money. |
| **CFTC** | The US Commodity Futures Trading Commission, which regulates futures and most swaps. |
