---
type: concept-primer
title: Quotes, Orders and Execution
status: stable
node: securities-practice.orders-and-execution
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/orders-and-execution.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Quotes, Orders and Execution

A customer says "buy me 200 shares." Before that becomes a settled trade, many decisions are made: what kind of order to use, how long it stays open, whether the firm acts as broker or dealer, what price is fair, where to send the order, how to report it, and when the money and shares change hands. Each step has rules, because each step is a place where a customer can be harmed by a careless or self-interested firm. This primer explains quotes, order types and qualifiers, how open orders are adjusted for dividends, agency and principal trades, markups, best execution, short sale rules, confirmations, settlement and trade reporting.

This primer teaches. It does not qualify anyone to take or execute orders, and it is not exam preparation material approved by FINRA. It covers US rules as of December 2026. Rules change: check the current text with the SEC and FINRA.

Sister primers: [How Stock Markets Work](../equity-investing/how-stock-markets-work.md), [How Securities Are Regulated](securities-regulation.md), [Margin Accounts](margin-accounts.md), [Suitability and Best Interest](best-interest.md)

---

## I. Quotes

### Firm and subject quotes

A dealer that makes a market in a security shows two prices: the **bid**, at which it will buy, and the **ask** or offer, at which it will sell. A **firm quote** is a price at which the dealer must trade at least the size it shows. If a dealer refuses to honor its own firm quote, that is **backing away**, a violation of SEC and FINRA rules.

A **subject quote** is not binding. It is a starting point for negotiation, used for thinly traded securities such as many bonds. A dealer may say "it is 98 to 99, subject" or "work out around 98," and the final price is agreed later. Exam outlines also call these nominal or workout quotes.

The highest bid and the lowest ask among all dealers together are called the inside market. A customer who buys at the market pays the ask; a customer who sells receives the bid. The gap between them is the spread, a cost of trading (see How Stock Markets Work).

### The national market system

Regulation NMS, adopted by the SEC in 2005, links the US stock exchanges into one national market system. Its main parts:

- **National best bid and offer** (NBBO): the best bid and the best offer for a stock across all exchanges, published in real time.
- **Order protection rule** (Rule 611): a trading center may not execute a trade at a price worse than a protected quote shown on another exchange. This is called a trade-through.
- **Tick sizes** (Rule 612): quotes in stocks priced at $1 or more must be in whole cents. Amendments adopted in 2024 allow half-cent ticks for stocks whose average quoted spread is 1.5 cents or less, from November 2025, and cut the maximum fee an exchange may charge to access a quote to $0.001 per share (SEC 2024).

---

## II. Order Types

### Market, limit, stop and stop-limit orders

Every order type trades off two things the customer wants: certainty that the order will be filled, and control over the price.

| Order type | What it says | Fill certain? | Price controlled? |
|---|---|---|---|
| **Market order** | Buy or sell now at the best price available | Yes, in a normal market | No |
| **Limit order** | Buy at this price or lower; sell at this price or higher | No | Yes |
| **Stop order** | When the stock trades at or through the stop price, send a market order | Yes, once triggered | No |
| **Stop-limit order** | When the stop price is reached, send a limit order | No | Yes |

A limit order to buy is placed below the current price and a limit order to sell above it, because the customer wants a better price than now. A limit order may never fill if the price does not reach it.

### Buy stops and sell stops

Stop orders are placed on the opposite side from limit orders. A **buy stop** sits above the current price and is often used to protect a short position or to buy when a stock breaks out upward. A **sell stop** sits below the current price and is often used to protect a gain or limit a loss on shares the customer owns.

```mermaid
flowchart TD
  A["Customer owns stock at $50; enters sell stop at $46"] --> B{"Does the stock trade at or below $46?"}
  B -- "No" --> C["Order waits; nothing happens"]
  B -- "Yes" --> D["Stop is triggered: becomes a market order"]
  D --> E["Fills at the next price, perhaps $45.80 in a fast fall"]
  D --> F["Stop-limit at $46 instead: fills only at $46 or better, or not at all"]
```

The risk of a stop order is that the fill can be well past the stop price when a stock gaps, for example after bad news overnight. A stop-limit order avoids that, but it may leave the customer holding the stock as it keeps falling.

### Time and size qualifiers

Qualifiers say how long an order stays open and whether it may be partly filled:

- A **day order** expires at the end of the trading day. Orders are day orders unless the customer says otherwise.
- **Good til canceled** (GTC) stays open until filled or canceled. Many firms cancel GTC orders after a set period, such as 60 or 180 days.
- **Fill or kill** (FOK): fill the whole order at once or cancel it.
- Immediate or cancel (IOC): fill as much as possible at once and cancel the rest.
- **All or none** (AON): fill the whole order or none of it, but the order may wait.
- A not-held order lets the representative choose the time and price of execution. It gives time and price discretion only.

### Adjusting open orders for dividends

When a stock goes ex-dividend, its price usually falls by about the amount of the dividend. On the **ex-dividend date**, the first day a buyer no longer receives the dividend, FINRA Rule 5330 requires firms to reduce the price of open orders that sit below the market: buy limit orders, sell stop orders and sell stop-limit orders. Orders above the market (buy stops and sell limits) are not changed (FINRA 2026a).

For example, with a $0.25 dividend, a buy limit at $40.00 becomes $39.75, and a sell stop at $35.00 becomes $34.75. The customer may ask in advance that an order not be reduced, marked "do not reduce" (DNR). Since US stocks moved to T+1 settlement in May 2024, the ex-dividend date is usually the same day as the record date.

---

## III. Capacity and Prices

### Agent or principal

A broker-dealer acts in one of two capacities on each trade, and it must disclose which on the confirmation:

| | **Agency trade** (broker) | **Principal trade** (dealer) |
|---|---|---|
| Who is on the other side | Another party; the firm only arranges the trade | The firm itself, from or into its own inventory |
| How the firm is paid | A commission | A markup (customer buys) or markdown (customer sells) |
| Risk to the firm | None from the price | The firm holds inventory and bears price risk |

A firm cannot charge both a commission and a markup on the same trade. In a **riskless principal** trade, the firm buys a security only after it gets a customer's order and immediately sells it to the customer (or the reverse), so it bears almost no risk. It is reported as a principal trade, but its markup is treated much like a commission.

### Fair markups and the 5% policy

FINRA Rule 2121 requires prices and commissions to be fair, taking into account all the facts. A **markup** is the difference between the price a customer pays and the **prevailing market price**, which is usually the dealer's own contemporaneous cost or, if that is not available, the inside market. A **markdown** is the same idea when the customer sells (FINRA 2026a).

FINRA's long-standing **5% policy** says markups above about 5% need justification. It is a guide, not a safe harbor: a 3% markup on a liquid stock can still be unfair, and a higher one can be fair on a small trade in a hard-to-find bond. Factors include the type of security, its price and availability, the size of the trade, the amount of money involved, and the dealer's services.

Worked example: the inside offer for a stock is $20.10. The dealer sells to the customer at $20.60. The markup is $0.50, which is 0.50 ÷ 20.10 = 2.49% of the prevailing market price.

For retail trades in corporate and agency bonds, FINRA Rule 2232 has required since 2018 that the confirmation show the markup or markdown in dollars and as a percentage of the prevailing market price, when the firm bought or sold the same bond the same day.

---

## IV. Execution

### Best execution and trading ahead

FINRA Rule 5310 requires firms to use reasonable diligence to find the best market for a customer's order, so that the price is as favorable as possible under the conditions. This is the duty of **best execution**. Factors include price, speed, size, the character of the market and how accessible quotes are. Firms that route orders to other venues must review the quality of those executions regularly, at least quarterly (FINRA 2026a).

Firms often route retail orders to wholesale market makers that pay for the flow. This **payment for order flow** is legal in the United States but is a conflict of interest. SEC Rule 606 requires brokers to publish quarterly reports on where they route orders and what they are paid, and Rule 605 requires market centers to publish execution quality statistics. The SEC expanded Rule 605 in 2024 to cover large brokers as well.

FINRA Rule 5320 bars a firm from trading for its own account ahead of a customer order it holds, at the same or a better price, unless it then fills the customer order at that price. This protects customers from a firm that would use their order as free information.

### Short sales

A short seller sells borrowed shares, hoping to buy them back later at a lower price. **Regulation SHO** (SEC 2004, amended 2010) sets the rules:

- **Locate**: before a short sale, the broker must have reasonable grounds to believe the shares can be borrowed and delivered.
- **Marking**: every sell order must be marked long or short.
- **Close-out**: if a short sale fails to deliver, the broker must close out the fail by the start of trading on the day after settlement date.
- **Price test** (Rule 201, the alternative uptick rule): when a stock falls 10% or more from the prior day's close, short sales may not be executed at or below the national best bid for the rest of that day and the whole next day.

Short sales must be done in a margin account (see Margin Accounts).

---

## V. Settlement and Reporting

### Confirmations, settlement and the tape

After a trade, three things happen on set timelines:

```mermaid
flowchart TD
  A["Trade date (T): order executed"] --> B["Trade reported to the tape: within 10 seconds for stocks, 15 minutes for most bonds"]
  B --> C["Confirmation sent to customer, no later than settlement"]
  C --> D["Settlement date: T+1 for regular-way stocks, bonds and options"]
  D --> E["Customer pays for a purchase, or delivers shares for a sale"]
```

- A **trade confirmation**, under SEC Rule 10b-10, must reach the customer at or before completion of the transaction (settlement). It shows the security, price, quantity, trade date, settlement date, the firm's capacity (agent or principal) and, for agency trades, the commission.
- The **settlement date** is the day cash and securities change hands. Regular-way trades in US stocks, corporate and municipal bonds settle one business day after the trade (T+1) since May 28, 2024. US Treasury securities and options also settle T+1. A cash settlement trade settles the same day.
- **Trade reporting** makes prices public. Over-the-counter trades in listed stocks go to a FINRA trade reporting facility as soon as practicable and within 10 seconds. Corporate and agency bond trades go to TRACE as soon as practicable and within 15 minutes; FINRA proposed cutting that to one minute but dropped the proposal in 2025 (FINRA 2025). Municipal bond trades go to the MSRB's RTRS, also within 15 minutes.

---

## VI. How We Know

- The rules are public: FINRA Rules 2121, 2232, 5310, 5320 and 5330; SEC Regulation NMS, Regulation SHO and Rules 10b-10, 605 and 606; and the SEC's 2023 rule moving to T+1.
- Execution quality is measurable. Rule 605 and 606 reports, and academic studies of trade-throughs and spreads before and after Regulation NMS, show how routing and fees affect what customers pay.
- FINRA enforcement cases on excessive markups and poor best execution reviews show where firms fail; FINRA publishes them in its disciplinary action database.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A stop order guarantees my price." | A stop becomes a market order when triggered and can fill well past the stop price. |
| "Sell stops go above the market." | Sell stops go below the market; sell limits go above it. |
| "The 5% markup policy means anything under 5% is fair." | It is a guide, not a safe harbor; fairness depends on all the facts. |
| "A dealer can charge a commission and a markup." | Not on the same trade: agency trades carry a commission, principal trades a markup or markdown. |
| "Payment for order flow is illegal." | It is legal in the US but must be disclosed, and best execution still applies. |
| "All open orders are cut by the dividend." | Only orders below the market: buy limits, sell stops and sell stop-limits. |

---

## VIII. Open Questions

- **Payment for order flow.** The SEC proposed an order competition rule in 2022 that would have forced many retail orders into auctions; it was withdrawn in 2025. Whether payment for order flow helps retail investors through lower spreads or hurts them through worse prices is still argued.
- **Faster settlement.** After T+1, some propose same-day settlement. Firms worry about the cost of faster funding and the risk of more failed trades.
- **Bond markups.** Markup disclosure has lowered bond trading costs, but how to set the prevailing market price for bonds that rarely trade remains hard.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz securities-practice.orders-and-execution` to record how you did and schedule reviews.

1. [recall] What is the difference between a firm quote and a subject quote?
   <details><summary>Answer</summary>

   A firm quote binds the dealer to trade at least the size shown at that price. A subject quote is only a starting point for negotiation.
   </details>

2. [explain] Why does a stop-limit order protect price but not execution?
   <details><summary>Answer</summary>

   When triggered, it becomes a limit order, which fills only at the limit price or better. If the stock moves past the limit, it does not fill.
   </details>

3. [apply] A customer is short a stock at $30 and wants to limit losses. What order should they use, and where is it placed?
   <details><summary>Answer</summary>

   A buy stop above the market, for example at $33. If the stock rises to $33, it triggers a market order to buy and close the short.
   </details>

4. [apply] A stock goes ex-dividend with a $0.40 dividend. Which of these open orders are changed, and to what: buy limit $50, sell limit $60, sell stop $45, buy stop $58?
   <details><summary>Answer</summary>

   The buy limit becomes $49.60 and the sell stop becomes $44.60. The sell limit and buy stop are not changed.
   </details>

5. [apply] The inside offer is $40.00 and a dealer sells to a customer at $41.20. What is the markup as a percent, and is it fair?
   <details><summary>Answer</summary>

   $1.20 ÷ $40.00 = 3%. It is under the 5% guide, but fairness depends on all the facts; for a liquid stock in a normal trade, 3% may still be too high.
   </details>

6. [recall] When does the Rule 201 short sale price test apply, and for how long?
   <details><summary>Answer</summary>

   When a stock falls 10% or more from the prior day's close. It lasts the rest of that day and the whole next day.
   </details>

7. [recall] When do regular-way stock trades settle, and when must the confirmation be sent?
   <details><summary>Answer</summary>

   T+1. The confirmation must reach the customer at or before settlement.
   </details>

8. [misconception] "My firm routes my orders to whoever pays it most, so it breaks best execution rules." What is wrong?
   <details><summary>Answer</summary>

   Payment for order flow is legal if disclosed. The firm breaks the rule only if it fails to use reasonable diligence to get the best market for the order, which it must review regularly.
   </details>

---

## Key References

- **FINRA (2026a).** Rules 2121 (Fair Prices and Commissions), 2232 (Customer Confirmations), 5310 (Best Execution), 5320 (Prohibition Against Trading Ahead of Customer Orders), 5330 (Adjustment of Orders); Series 7 content outline. https://www.finra.org/rules-guidance/rulebooks/finra-rules
- **FINRA (2025).** Regulatory Notice 25-17, TRACE reporting. https://www.finra.org/rules-guidance/notices/25-17
- **SEC (2024).** "Regulation NMS: Minimum Pricing Increments, Access Fees, and Transparency of Better Priced Orders." Release 34-101070, fact sheet. https://www.sec.gov/files/34-101070-fact-sheet.pdf
- **SEC (2023).** "Shortening the Securities Transaction Settlement Cycle." Release 34-96930. https://www.sec.gov/rules-regulations/2023/02/shortening-securities-transaction-settlement-cycle
- **SEC (2010).** "Key Points About Regulation SHO." Investor publication. https://www.sec.gov/investor/pubs/regsho.htm

---

## Glossary

| Term | Definition |
|------|------------|
| **Firm quote** | A dealer price that binds it to trade at least the size shown. |
| **Subject quote** | A non-binding price used as a start for negotiation. |
| **National best bid and offer** | The best bid and offer for a stock across all US exchanges. |
| **Order protection rule** | The Regulation NMS rule against trading through better protected quotes. |
| **Market order** | An order to trade now at the best available price. |
| **Limit order** | An order to trade only at a set price or better. |
| **Stop order** | An order that becomes a market order when a set price is reached. |
| **Stop-limit order** | An order that becomes a limit order when a set price is reached. |
| **Buy stop** | A stop order to buy, placed above the market. |
| **Good til canceled** | An order that stays open until filled or canceled. |
| **Fill or kill** | Fill the whole order at once or cancel it. |
| **All or none** | Fill the whole order or none of it; the order may wait. |
| **Ex-dividend date** | The first day a buyer of the stock does not get the next dividend. |
| **Agency trade** | A trade the firm arranges as broker for a commission. |
| **Principal trade** | A trade the firm makes from its own account for a markup or markdown. |
| **Riskless principal** | A principal trade offset at once by a matching trade with the customer. |
| **Markup** | The amount a dealer charges above the prevailing market price. |
| **Markdown** | The amount a dealer pays below the prevailing market price. |
| **Prevailing market price** | The price against which a markup is measured, usually the dealer's own current cost. |
| **Best execution** | The duty to seek the most favorable terms for a customer order. |
| **Payment for order flow** | Payment a broker receives for routing orders to a market maker. |
| **Regulation SHO** | The SEC rules for short sales: locate, marking, close-out and price test. |
| **Trade confirmation** | The written record of a trade sent to the customer by settlement. |
| **Settlement date** | The day cash and securities change hands; T+1 for regular-way trades. |
| **Trade reporting** | Sending trade details to a public tape within set times. |
