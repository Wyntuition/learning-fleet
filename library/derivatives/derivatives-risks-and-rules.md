---
type: concept-primer
title: Derivative Risks, Margin and Rules
status: stable
node: derivatives.derivatives-risks-and-rules
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/derivatives-risks-and-rules.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Derivative Risks, Margin and Rules

Derivatives are useful tools: farmers, airlines, banks and fund managers use them every day to hedge risks they do not want. They are also the instruments behind many of the largest losses in financial history, from Barings Bank in 1995 to Archegos in 2021. The same features cause both: derivatives give large exposure for little money, they create obligations to other parties, and their value can change fast. Because of this, firms that offer options and futures to customers must follow strict rules on who may trade them, what customers must be told, and how much collateral they must post. This primer explains the main risks of derivatives, how an options account is opened and supervised, how margin works for options and futures, who regulates which market, and what the famous losses teach.

This primer teaches. It does not qualify anyone to sell securities or futures or to give advice, and it is not exam preparation material approved by FINRA. It is not investment advice. Options and futures are not suitable for all investors; some positions can lose more than the money put in. Rules change: check the current text with FINRA, the SEC, the CFTC and the NFA.

Sister primers: [What Derivatives Are](what-derivatives-are.md), [How Securities Are Regulated](../securities-practice/securities-regulation.md), [Return and Risk](../equity-investing/return-and-risk.md)

---

## I. The Risks of Derivatives

### Leverage

**Leverage** means controlling a large exposure with a small amount of money. Derivatives build it in:

- A futures contract controls its full **notional value**, the value of the underlying asset it represents, for an initial margin that is often only 3% to 12% of that value. If an investor posts $20,000 of margin on an index futures contract worth $300,000, a 1% move in the index ($3,000) is a 15% gain or loss on the money posted. A 7% fall wipes out the margin.
- An option costs only its premium, a fraction of the share price. A call bought for $3 on a $100 share gains 100% if the share rises to $106 at expiry, and loses 100% if it ends at $100 or below.
- A seller of an uncovered call has a small gain (the premium) and an unlimited possible loss.

Leverage is not bad in itself: a hedger uses it to offset a large exposure cheaply. The danger is when a speculator, or a hedger who has misjudged the hedge, holds far more exposure than they could afford to lose.

### Counterparty risk

**Counterparty risk** is the risk that the other side of a contract fails to pay. It matters because many derivatives are promises to pay in the future, often over years.

- In exchange-traded options and futures, a **central counterparty** stands in the middle: the Options Clearing Corporation for US listed options and a clearing house such as CME Clearing for futures. It becomes the buyer to every seller and the seller to every buyer, and it collects margin every day from both sides, so a single default rarely causes losses to others.
- In over-the-counter (OTC) derivatives, such as many swaps and forwards, the two parties face each other. They manage the risk with an ISDA master agreement, which sets the rules for default and lets all trades be netted, and with **collateral** posted under a credit support annex as the value of the trades changes.

Before 2008, many OTC derivatives were traded with little collateral. AIG sold credit protection on hundreds of billions of dollars of mortgage securities and could not post the collateral it owed when their value fell. Its failure would have hit its counterparties, so the US government rescued it. This led to the post-crisis rules on clearing and collateral described below.

### Other risks

Several other risks turn derivative positions into losses:

- **Basis risk**: a hedge does not move exactly like the thing it hedges. An airline hedging jet fuel with crude oil futures is exposed to changes in the gap between the two prices.
- **Liquidity risk**: a position may not be closed out quickly at a fair price, and margin calls can demand cash at the worst moment. A hedge that is right in the long run can still cause a crisis if it needs cash now; Metallgesellschaft lost about $1.3 billion in 1993 when its oil futures hedges needed huge margin payments before the matching long-term contracts paid off.
- **Model risk**: complex derivatives are valued with models, and a wrong model gives wrong prices and wrong hedges.
- **Operational risk**: errors, fraud and weak controls. A trader who hides losses, as at Barings, can bring down a firm.
- **Legal risk**: a contract may turn out to be unenforceable, or a counterparty may claim it was mis-sold.

---

## II. Opening an Options Account

### Approval, disclosure and agreement

Because options can be complex and risky, FINRA Rule 2360 sets out how a broker-dealer must open an account for a customer who wants to trade them:

```mermaid
flowchart TD
    A[Customer asks to trade options] --> B[Firm collects financial details, experience and objectives]
    B --> C[Firm delivers the options disclosure document at or before approval]
    C --> D[A registered options principal approves the account and the strategies allowed]
    D --> E[Customer may start trading]
    E --> F[Customer must sign and return the options agreement within 15 days of approval]
    F --> G{Returned in time?}
    G -->|Yes| H[Account continues]
    G -->|No| I[Only closing trades allowed until it is returned]
```

- The firm must collect enough information to judge whether options are suitable: the customer's income, net worth, investment experience and objectives.
- It must deliver the **options disclosure document** (ODD), *Characteristics and Risks of Standardized Options*, published by the Options Clearing Corporation, at or before the time the account is approved. The ODD explains how options work and their risks. Updated versions must be sent to customers when they are published.
- A registered options principal must approve the account in writing, and must state which kinds of options trading are allowed.
- The customer must sign the **options agreement**, promising to follow the rules, including position and exercise limits, within 15 days after the account is approved. Until then, they may only close positions, not open new ones.

Firms approve options trading in levels. A typical scheme: level 1 allows covered calls and protective puts; level 2 adds buying calls and puts; level 3 adds spreads; level 4 adds writing uncovered options. Writing uncovered options, especially uncovered calls, usually needs the most experience and a minimum account size, and the firm must have written procedures for it.

### Limits, exercise and assignment

Listed options follow uniform rules that the representative must explain:

- **Position limits** cap how many contracts on the same side of the market (for example, long calls plus short puts, which both gain if the share rises) one person or group may hold in one underlying. For equity options, limits range from 25,000 to 250,000 contracts depending on the share's trading volume and size. Exercise limits cap how many can be exercised in five business days.
- Firms must report to FINRA any account holding 200 or more contracts on the same side of the market in one underlying (large options position reports).
- Standard equity options expire on the third Friday of the expiry month (many weekly options exist too). An investor who wants to exercise must tell the firm before its cut-off, which cannot be later than 5:30 p.m. Eastern time on the expiry date. The OCC automatically exercises options that are at least $0.01 in the money at expiry unless the holder instructs otherwise.
- When a holder exercises, the OCC assigns the exercise at random to a clearing firm with a short position, and the firm then chooses which customer receives the **assignment** using a method that is fair, such as random selection or first in, first out, and that it has disclosed to customers. A writer of an American option can be assigned at any time before expiry, not only at the end.

---

## III. Margin

### Margin for options

Margin rules for options are set by Regulation T and FINRA Rule 4210:

- **Buying options**: a long option must be paid in full, because the premium is already the maximum loss. Listed options with more than nine months to expiry can be bought with 75% paid and the rest borrowed.
- **Covered positions**: a call written against shares already owned, or a put written against cash set aside to buy the shares (cash-secured), needs no further margin.
- **Uncovered options**: an **uncovered option** (a "naked" one) is written without owning the shares or holding the offsetting position. For an uncovered equity option, the requirement is the premium received plus 20% of the value of the underlying shares, minus any amount by which the option is out of the money, with a minimum of the premium plus 10% of the share value (for a call) or of the strike value (for a put). For broad index options the percentages are 15% and 10%.

Example: an investor writes one uncovered call (100 shares) with a $50 strike for a $3 premium when the share is at $48. The requirement is $300 + 20% × $4,800 − $200 (out of the money) = $300 + $960 − $200 = $1,060. The minimum is $300 + 10% × $4,800 = $780, so $1,060 applies. The requirement is recalculated every day as the share moves; if the share rises, it grows, and the investor may face margin calls while the potential loss has no ceiling.

Accounts with at least $100,000 of equity that meet other conditions can use portfolio margin instead: a risk-based calculation that looks at how the whole portfolio would lose under a range of price moves. It usually requires less margin for hedged positions and more for concentrated ones.

### Margin for futures

Futures margin works differently. It is not a down payment on a loan, but a performance bond: collateral that shows both sides can meet their obligations. Exchanges set minimum levels; brokers may ask for more.

- **Initial margin** must be posted to open a position.
- Each day, the clearing house marks every position to market: it moves the day's gains and losses between the accounts of the winners and the losers. This daily cash flow is **variation margin**.
- If an account's equity falls below the **maintenance margin**, the trader gets a margin call and must deposit enough to bring the account back up to the initial margin level, not just to the maintenance level. If they do not pay, the broker closes the position.

Example: a trader posts initial margin of $10,000 on one contract with maintenance margin of $8,000. The blue bars show the account's equity at the end of each day before any deposit:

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
  title "Futures account equity at end of each day"
  x-axis "Day" ["0", "1", "2", "3", "4", "5"]
  y-axis "Equity ($)" 0 --> 12000
  bar [10000, 9200, 8000, 7500, 10300, 9000]
```

On day 1 the position loses $800 and on day 2 another $1,200, leaving $8,000, exactly the maintenance level, so no call. On day 3 it loses $500, leaving $7,500, below maintenance: the trader must deposit $2,500 to return to $10,000. On day 4 it gains $300 (to $10,300), and on day 5 it loses $1,300 (to $9,000), still above maintenance. Gains can be withdrawn above the initial level; losses must be paid each day in cash. That daily settlement is why the exchange can guarantee the trades, and why a trader with a good long-term position can still be forced out by short-term losses.

---

## IV. Who Regulates What

### Securities regulators and commodities regulators

US derivatives are split between two sets of regulators, for historical reasons:

- **Options on securities** (shares, ETFs and stock indexes) are securities. The SEC regulates them, and FINRA writes and enforces rules for the broker-dealers that sell them. Representatives need the Series 7 (with the Series 4 for options principals).
- **Futures, options on futures and most swaps** are regulated by the **CFTC** (Commodity Futures Trading Commission). The National Futures Association (NFA) is the self-regulatory organization for futures firms and their staff, who need the Series 3 exam. Firms that hold customer money for futures are futures commission merchants, which must keep customer funds segregated.
- **Security-based swaps** (swaps on a single share or bond, or a narrow index) are regulated by the SEC; most other swaps by the CFTC.

### Swaps after the 2008 crisis

Before 2008, most swaps were traded privately with little reporting, so regulators could not see who owed what. Title VII of the Dodd-Frank Act of 2010 changed this:

- **Swap clearing**: standard interest rate swaps and index credit default swaps must be cleared through a central counterparty.
- Many cleared swaps must be traded on regulated platforms (swap execution facilities).
- All swaps must be reported to swap data repositories, so regulators can see positions.
- Swap dealers must register, hold capital and follow business conduct rules.
- Swaps that are not cleared must be backed by initial and variation margin under uncleared margin rules, phased in from 2016 to 2022 around the world.

These rules have moved most interest rate swaps into clearing houses. They also concentrate risk in a few large clearing houses, whose safety regulators now watch closely.

---

## V. Famous Losses and What They Teach

### When derivatives go wrong

| Case | Year | Loss | What went wrong |
|---|---|---|---|
| Barings Bank | 1995 | About £827 million; bank failed | One trader in Singapore built huge Nikkei futures positions and hid losses; no one checked his work |
| Long-Term Capital Management | 1998 | Rescue of $3.6 billion by 14 banks, organized by the New York Fed | Very high leverage in trades that all failed together when Russia defaulted |
| AIG | 2008 | Government support of up to about $182 billion | Sold credit protection on mortgage securities without capital or collateral to pay |
| JPMorgan "London Whale" | 2012 | About $6.2 billion | A hedging unit built huge credit derivative positions that grew into a bet; risk limits were changed |
| Archegos Capital | 2021 | More than $10 billion at banks, about $5.5 billion at Credit Suisse | A family office used total return swaps at many banks to hold hidden, concentrated, leveraged positions |

The same failures recur:

- **Leverage** made losses larger than the firm's capital.
- **Concentration risk**: large positions in one market, one trade or one idea, so that one move did the damage. Archegos held enormous positions in a handful of shares through several banks, none of which knew the whole picture.
- **Liquidity**: positions too large to sell without moving the price, and margin calls that came when cash was short.
- **Oversight**: risk limits that were missing, ignored or changed, and controls that did not separate trading from checking.

Retail investors face the same risks at a smaller scale. In February 2018, an exchange-traded note that bet against stock market volatility lost about 96% of its value in a day when volatility jumped, and was closed. Investors who did not understand the product lost most of their money. This is why the rules for options accounts focus on suitability, disclosure and supervision.

---

## VI. How We Know

- The rules are public: FINRA Rules 2360 and 4210, SEC and CFTC regulations, and the OCC's options disclosure document can all be read online.
- The famous losses were studied in official reports: the Bank of England on Barings (1995), the President's Working Group on LTCM (1999), the US Senate on the London Whale (2013), and the Credit Suisse special committee on Archegos (2021).
- The effects of post-2008 reforms are measured with swap repository data, which show that most interest rate swaps are now cleared, and in reports by the Financial Stability Board and BIS.
- Margin models are back-tested by clearing houses, which publish how often losses exceeded the margin they held.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Futures margin is a down payment, like stock margin." | It is a performance bond. Gains and losses are settled in cash every day. |
| "I can't lose more than I put in with derivatives." | True for buying options. Futures and written options can lose far more than the margin. |
| "A margin call brings my account back to maintenance." | In futures, the deposit must bring it back to the initial margin level. |
| "A hedge removes risk." | It swaps one risk for others, such as basis, liquidity and counterparty risk. |
| "Signing the options agreement comes before any trading." | The firm delivers the disclosure document and approves the account first; the agreement must be returned within 15 days. |
| "Clearing houses make derivatives risk-free." | They reduce counterparty risk but concentrate it; a clearing house failure would be very serious. |

---

## VIII. Open Questions

- **Clearing house risk.** Post-2008 rules moved trillions of dollars of swaps into a few clearing houses. How to make sure a clearing house never fails, and what to do if one does, is still debated.
- **Retail options trading.** Retail trading in short-dated options grew sharply in the 2020s. Whether current approval and disclosure rules protect investors well enough is an open question for regulators.
- **Hidden leverage.** Archegos showed that total return swaps let investors build large positions without public disclosure. The SEC adopted new reporting rules for security-based swaps, and whether they are enough is debated.
- **Crypto derivatives.** Many crypto futures and perpetual contracts trade on offshore platforms with high leverage. How they should be regulated in the US is unsettled.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz derivatives.derivatives-risks-and-rules` to record how you did and schedule reviews.

1. [recall] What is counterparty risk, and how do clearing houses reduce it?
   <details><summary>Answer</summary>

   The risk the other side of a contract fails to pay. A clearing house becomes the buyer to every seller and the seller to every buyer, and collects margin daily from both sides.
   </details>

2. [apply] An investor posts $15,000 of margin on a futures contract with a notional value of $250,000. The underlying falls 3%. What is the loss as a share of the margin?
   <details><summary>Answer</summary>

   3% × $250,000 = $7,500, which is 50% of the $15,000 margin.
   </details>

3. [recall] When must the options disclosure document be delivered, and when must the options agreement be returned?
   <details><summary>Answer</summary>

   The ODD at or before the account is approved; the signed agreement within 15 days after approval.
   </details>

4. [apply] An investor writes one uncovered put with a $40 strike for a $2 premium when the share is at $42. What is the margin requirement?
   <details><summary>Answer</summary>

   $200 + 20% × $4,200 − $200 (out of the money) = $840. The minimum is $200 + 10% × $4,000 = $600, so $840 applies.
   </details>

5. [apply] A futures account has initial margin of $6,000 and maintenance of $4,500. Equity falls to $4,200. How much must the trader deposit?
   <details><summary>Answer</summary>

   Enough to return to the initial margin: $6,000 − $4,200 = $1,800.
   </details>

6. [recall] Which regulator oversees futures and most swaps, and which oversees options on shares?
   <details><summary>Answer</summary>

   The CFTC (with the NFA) oversees futures and most swaps. The SEC (with FINRA) oversees options on securities.
   </details>

7. [explain] What common failures do Barings, LTCM and Archegos share?
   <details><summary>Answer</summary>

   High leverage, concentrated positions, positions too large to exit, and weak oversight or risk controls.
   </details>

8. [misconception] "My hedge is right in the long run, so it can't cause me trouble." What is wrong?
   <details><summary>Answer</summary>

   Margin calls demand cash now. A hedge that is right in the long run can still cause a cash crisis, as at Metallgesellschaft, and basis risk can make it imperfect.
   </details>

---

## Key References

- **FINRA (2026a).** Rule 2360, Options, and Rule 4210, Margin Requirements. https://www.finra.org/rules-guidance/rulebooks/finra-rules/2360
- **FINRA (2026b).** Series 7 content outline. https://www.finra.org/registration-exams-ce/qualification-exams/series7
- **Options Clearing Corporation (2026).** *Characteristics and Risks of Standardized Options.* https://www.theocc.com/company-information/documents-and-archives/options-disclosure-document
- **CFTC (2026).** "Dodd-Frank Act." Commodity Futures Trading Commission. https://www.cftc.gov/LawRegulation/DoddFrankAct/index.htm
- **Hull, J. C. (2021).** *Options, Futures, and Other Derivatives*, 11th ed. Pearson.
- **President's Working Group on Financial Markets (1999).** *Hedge Funds, Leverage, and the Lessons of Long-Term Capital Management.* April 1999. US Department of the Treasury.
- **US Senate Permanent Subcommittee on Investigations (2013).** *JPMorgan Chase Whale Trades: A Case History of Derivatives Risks and Abuses.* March 2013. https://www.hsgac.senate.gov/
- **Paul, Weiss (2021).** *Credit Suisse Group Special Committee of the Board of Directors Report on Archegos Capital Management.* July 29, 2021. https://www.sec.gov/Archives/edgar/data/1159510/000137036821000064/a210729-ex99d1.htm

---

## Glossary

| Term | Definition |
|------|------------|
| **Leverage** | Controlling a large exposure with a small amount of money. |
| **Notional value** | The value of the underlying asset a derivative represents. |
| **Counterparty risk** | The risk that the other side of a contract fails to pay. |
| **Central counterparty** | A clearing house that becomes the buyer to every seller and the seller to every buyer. |
| **Collateral** | Assets posted to secure obligations under a contract. |
| **Basis risk** | The risk that a hedge and the thing hedged do not move together. |
| **Liquidity risk** | The risk of not being able to close a position, or meet a cash call, at a fair price in time. |
| **Options disclosure document** | The OCC's *Characteristics and Risks of Standardized Options*, delivered at or before account approval. |
| **Options agreement** | The customer's signed promise to follow options rules, due within 15 days of approval. |
| **Position limit** | The most contracts on one side of the market one person may hold in one underlying. |
| **Assignment** | The notice to an option writer that the option has been exercised against them. |
| **Uncovered option** | An option written without owning the underlying or an offsetting position. |
| **Initial margin** | The collateral required to open a futures position. |
| **Maintenance margin** | The equity level below which a futures trader gets a margin call. |
| **Variation margin** | The daily payment of gains and losses on futures positions. |
| **CFTC** | The Commodity Futures Trading Commission, which regulates futures and most swaps. |
| **Swap clearing** | The Dodd-Frank requirement that standard swaps go through a central counterparty. |
| **Concentration risk** | The risk from large positions in one market, trade or idea. |
