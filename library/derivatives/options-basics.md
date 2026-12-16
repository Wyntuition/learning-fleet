---
type: concept-primer
title: How Options Work
status: stable
node: derivatives.options-basics
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/options-basics.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# How Options Work

An option is a contract that gives its buyer a right, but not a duty, to buy or sell something at a set price before a set date. Options let investors protect a holding, earn income, or bet on a move with limited money, and they are one of the largest parts of the Series 7 exam. This primer explains calls and puts and the four basic positions, the terms of a listed option, when an option is in or out of the money, what an option's price is made of, how exercise and assignment work, and the rules that apply to options accounts.

This primer teaches. It is not investment advice. Options are risky: buyers can lose all they pay, and some sellers can lose far more. US customers must receive the Options Disclosure Document before trading.

Sister primers: [What Derivatives Are](what-derivatives-are.md), [How Stock Markets Work](../equity-investing/how-stock-markets-work.md), [Option Strategies](option-strategies.md)

---

## I. Calls and Puts

### The four basic positions

There are two kinds of option (OCC 2022):

- A call gives the right to **buy** the underlying at the strike price.
- A put gives the right to **sell** the underlying at the strike price.

Each option has two sides. The buyer, called the **holder** or the long, pays a premium and gets the right. The seller, called the **writer** or the short, receives the premium and takes on the obligation to perform if the holder exercises. That gives four basic positions:

| Position | Right or duty | Wants the share price to | Most they can gain | Most they can lose | Break-even |
|---|---|---|---|---|---|
| **Long call** | Right to buy | Rise | Unlimited | Premium | Strike + premium |
| **Short call** | Duty to sell | Stay below strike or fall | Premium | Unlimited (if uncovered) | Strike + premium |
| **Long put** | Right to sell | Fall | Strike − premium (share goes to zero) | Premium | Strike − premium |
| **Short put** | Duty to buy | Stay above strike or rise | Premium | Strike − premium | Strike − premium |

Series 7 candidates learn a shortcut: call buyers and put sellers are bullish; put buyers and call sellers are bearish. Holders want the share to move; writers want it to stay put and the option to expire unused.

**Worked example.** A share trades at $50. An investor buys one $50 put for a premium of $2.

- If the share falls to $42, the put lets them sell at $50: a gain of $8, minus the $2 premium = $6 per share, or $600 on one contract.
- At $48 they break even: $50 − $48 = $2, which repays the premium.
- At $50 or above, the put expires worthless and they lose the $2 premium, $200.

```mermaid
---
config:
  xyChart:
    width: 340
    height: 300
  themeVariables:
    xyChart:
      plotColorPalette: "#dc2626"
---
xychart-beta
  title "Profit on a $50 put bought for $2"
  x-axis "Share price at expiration ($)" ["40", "42", "45", "48", "50", "55", "60"]
  y-axis "Profit per share ($)" -4 --> 10
  line [8, 6, 3, 0, -2, -2, -2]
```

The line falls one for one as the share price rises to the strike, then is flat at −$2. The writer of the put has the mirror-image result.

---

## II. The Contract

### Size, strike, expiration and premium

Listed options are standard contracts traded on exchanges (OCC 2022; FINRA 2026):

- **Contract size**: one US listed equity option covers 100 shares.
- **Strike price**: the price at which the holder may buy (call) or sell (put). Exchanges list several strikes around the current share price.
- **Expiration**: the last day the option can be exercised. Standard monthly options expire on the third Friday of the month, and many shares and indexes also have weekly options. A holder who wants to exercise must give instructions by the cutoff, usually 5:30 p.m. Eastern time on the expiration day.
- **Premium**: the price of the option, quoted per share. A premium of $3.20 on one contract costs $3.20 × 100 = $320.

An option is named by its underlying, expiration, strike and type, for example "1 XYZ Mar 50 call at 3.20": one call on XYZ, expiring in March, strike $50, premium $3.20 per share.

### American, European and cash-settled

Options differ in when they can be exercised and how they settle:

- An **American-style** option can be exercised at any time up to expiration. US equity options are American-style.
- A **European-style** option can be exercised only at expiration. Most broad index options, such as those on the S&P 500 index, are European-style.
- Equity options settle by delivery of the 100 shares. Index options use **cash settlement**: the holder receives the difference between the index level and the strike, times a multiplier (usually $100), in cash, because no one can deliver "the index".

---

## III. What an Option Is Worth

### In, at and out of the money

Whether an option would pay if exercised now depends on the share price compared with the strike:

| | Call | Put |
|---|---|---|
| **In the money** | Share price above strike | Share price below strike |
| **At the money** | Share price equal to strike | Share price equal to strike |
| **Out of the money** | Share price below strike | Share price above strike |

A way to remember: calls are in the money when the share is up (above the strike); puts are in the money when it is down.

### Intrinsic value and time value

An option's premium has two parts (Hull 2021):

> premium = intrinsic value + time value

- **Intrinsic value** is what the option would be worth if exercised now: for a call, share price − strike; for a put, strike − share price; never below zero. Only in-the-money options have intrinsic value.
- **Time value** is the rest: what buyers pay for the chance that the option becomes more valuable before it expires.

**Worked example.** A share trades at $52.

1. A $50 call costs $4.00. Intrinsic value = $52 − $50 = $2. Time value = $4 − $2 = $2.
2. A $50 put costs $1.20. It is out of the money, so intrinsic value = $0. Time value = $1.20.
3. A $55 call costs $1.10. Intrinsic value = $0. Time value = $1.10.

Time value shrinks as expiration nears, slowly at first and then faster in the last weeks. This is **time decay**. The chart shows the approximate time value of an at-the-money option on a $50 share with 30% volatility:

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
  title "Time value of a $50 at-the-money option"
  x-axis "Days to expiration" ["90", "60", "30", "14", "7", "0"]
  y-axis "Time value ($)" 0 --> 3.5
  line [2.98, 2.43, 1.72, 1.18, 0.83, 0.0]
```

Half the time to expiration does not mean half the time value: with 90 days left the option is worth about $2.98, and with 30 days left still about $1.72. The last weeks lose value fastest. At expiration, time value is zero, and an option is worth only its intrinsic value. Time decay works against holders and for writers.

### What moves the premium

Six things affect an option's price (Hull 2021; CFA Institute 2026):

| If this rises | Call premium | Put premium |
|---|---|---|
| Share price | Rises | Falls |
| Strike price | Falls | Rises |
| Time to expiration | Rises | Rises (usually) |
| **Volatility** of the share | Rises | Rises |
| Interest rates | Rises | Falls |
| Expected dividends | Falls | Rises |

Volatility matters most after the share price. A share that swings widely has a better chance of ending far in the money, while the most a holder can lose is fixed, so options on volatile shares cost more. The Option Pricing and the Greeks primer explains how these effects are measured.

---

## IV. Exercise and Assignment

### Opening, closing, exercise and assignment

An options trade is either an **opening transaction**, which creates or adds to a position (opening purchase, opening sale), or a **closing transaction**, which reduces one (closing sale, closing purchase). Most option positions end with a closing transaction or expire. Few are exercised: holders usually sell the option instead, because exercising early throws away any time value.

When a holder does choose to **exercise**, the process runs through the **OCC** (Options Clearing Corporation), the clearinghouse for all US listed options (OCC 2022; FINRA 2026):

```mermaid
flowchart TD
  A["Holder tells their broker to exercise"] --> B["Broker sends the exercise notice to the OCC"]
  B --> C["OCC assigns it at random to a firm with a short position"]
  C --> D["That firm assigns it to one of its short customers, at random or first in, first out"]
  D --> E["Writer delivers shares (call) or buys shares (put) at the strike"]
```

**Assignment** is the writer's side: being chosen to fulfil an exercise. A writer of an American-style option can be assigned at any time before expiration. FINRA Rule 2360 requires firms to allocate assignments to customers by a fair method, such as random selection or first in, first out, and to tell customers which method they use.

At expiration, the OCC automatically exercises options that are in the money by at least $0.01, unless the holder says not to. Shares delivered on exercise settle like a normal share trade, one business day later (T+1).

---

## V. Rules for Options Accounts

### Disclosure, approval and payment

Because options are risky and complex, US rules add steps before a customer may trade them (FINRA 2026):

- The customer must receive the **Options Disclosure Document**, "Characteristics and Risks of Standardized Options", published by the OCC, at or before the time the account is approved for options trading.
- The firm must approve the account for options trading after collecting information on the customer's finances, experience and objectives. Firms usually grant levels, from covered calls only up to uncovered writing. **Options account approval** is given by a registered options principal, and the customer must return a signed options agreement within 15 days of approval.
- Options with 9 months or less to expiration must be paid for in full; they cannot be bought on margin. Writers of uncovered options must post margin.
- Exchanges set position and exercise limits: the most contracts one person can hold on the same side of the market in one share.

### Special cases

- **LEAPS** (Long-term Equity AnticiPation Securities) are options with expirations of more than a year, often up to about three years. They behave like ordinary options with much more time value.
- When a company splits its shares or pays a share dividend, the OCC adjusts its options so that holders and writers are not harmed. In a 2-for-1 split, one 50-strike contract on 100 shares becomes two 25-strike contracts on 100 shares each.
- Cash dividends do not change the contract, but they lower the share price on the ex-dividend date, which affects option values.

---

## VI. How We Know

- Option terms are set by exchanges and the OCC and published, so each contract's payoff at expiration is certain.
- Prices and trading volumes are public, through exchange data and the Options Price Reporting Authority.
- The rules for disclosure, approval, allocation of assignments and margin are in FINRA rules, especially Rule 2360, and in the Federal Reserve's Regulation T.
- What determines option premiums comes from pricing theory (Black and Scholes 1973; Merton 1973), tested against market prices for fifty years. The direction of each effect in the table above follows from arbitrage arguments and is not in doubt; the size of each effect depends on the model.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Buying a call is the same as buying the share." | A call gives the right to buy for a limited time. If the share does not rise enough before expiration, the premium is lost. |
| "Writing options is safe income." | Writers keep the premium only if the option expires. An uncovered call writer's loss is unlimited. |
| "Out-of-the-money options are cheap, so they are good value." | They are cheap because they will probably expire worthless. |
| "I should exercise my option to take my profit." | Selling the option usually captures more, because exercise gives up the time value. |
| "A premium of 3 costs $3." | Premiums are per share. One contract on 100 shares costs $300. |
| "Only the holder can end the position early." | Both sides can close with an opposite trade at any time the market is open. |

---

## VIII. Open Questions

- **Short-dated options.** Options expiring the same day now make up a large part of S&P 500 index option volume. Whether they add to intraday swings or simply give traders a cheap hedge is debated.
- **Retail options trading.** Options trading by individuals rose sharply from 2020. Regulators and researchers are still studying whether retail traders understand the risks, and how app design affects their choices.
- **Early exercise.** Theory says an American call on a share that pays no dividend should never be exercised early. Some holders still do. Why they do is a small puzzle in behavioral finance.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz derivatives.options-basics` to record how you did and schedule reviews.

1. [recall] Which two of the four basic positions are bullish, and which two are bearish?
   <details><summary>Answer</summary>

   Long call and short put are bullish. Long put and short call are bearish.
   </details>

2. [apply] An investor buys one XYZ 40 call at 2.50. What does it cost, what is the break-even, and what is the most they can lose?
   <details><summary>Answer</summary>

   Cost $250. Break-even $42.50 (strike + premium). Most they can lose: $250.
   </details>

3. [apply] An investor writes one XYZ 60 put at 3. What is their maximum gain, maximum loss and break-even?
   <details><summary>Answer</summary>

   Maximum gain $300 (the premium). Maximum loss $5,700: ($60 − $3) × 100, if the share falls to zero. Break-even $57.
   </details>

4. [apply] A share trades at $35. A 30 put costs $0.80. Is it in the money, and what are its intrinsic and time values?
   <details><summary>Answer</summary>

   Out of the money (share above strike). Intrinsic value $0; time value $0.80.
   </details>

5. [apply] A share trades at $64. A 60 call costs $5.50. What are its intrinsic and time values?
   <details><summary>Answer</summary>

   Intrinsic value $4 ($64 − $60). Time value $1.50.
   </details>

6. [explain] Why do options on volatile shares cost more?
   <details><summary>Answer</summary>

   A volatile share has a better chance of ending far in the money, while the holder's loss is capped at the premium, so the right is worth more.
   </details>

7. [recall] What does the OCC do when a holder exercises?
   <details><summary>Answer</summary>

   It assigns the exercise notice at random to a firm with a short position in that option; the firm then assigns it to one of its customers by a fair method.
   </details>

8. [misconception] "I'll exercise my in-the-money call a month before expiration to lock in my profit." What is usually better, and why?
   <details><summary>Answer</summary>

   Selling the call, because its price includes time value, which exercise throws away.
   </details>

---

## Key References

- **OCC (2022).** *Characteristics and Risks of Standardized Options* (the Options Disclosure Document), with supplements. Options Clearing Corporation. https://www.theocc.com/company-information/documents-and-archives/options-disclosure-document
- **FINRA (2026).** Rule 2360 (Options) and Series 7 content outline. https://www.finra.org/rules-guidance/rulebooks/finra-rules/2360
- **Hull, J.** *Options, Futures, and Other Derivatives*, 11th ed. Pearson, 2021.
- **CFA Institute (2026).** *Pricing and Valuation of Options*. CFA Program Level I reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **Black, F. and Scholes, M.** "The Pricing of Options and Corporate Liabilities." *Journal of Political Economy* 81(3), 637–654, 1973. https://doi.org/10.1086/260062
- **Merton, R.** "Theory of Rational Option Pricing." *Bell Journal of Economics and Management Science* 4(1), 141–183, 1973. https://doi.org/10.2307/3003143

---

## Glossary

| Term | Definition |
|------|------------|
| **Holder** | The buyer of an option, who has the right; the long. |
| **Writer** | The seller of an option, who has the obligation; the short. |
| **Long call** | Owning the right to buy; bullish. |
| **Short call** | Having sold a call; obliged to sell if assigned; bearish. |
| **Long put** | Owning the right to sell; bearish. |
| **Short put** | Having sold a put; obliged to buy if assigned; bullish. |
| **Contract size** | The number of shares one option covers; 100 for US equity options. |
| **Strike price** | The price at which an option can be exercised. |
| **Expiration** | The last day an option can be exercised. |
| **Premium** | An option's price, quoted per share. |
| **American-style** | Exercisable at any time up to expiration. |
| **European-style** | Exercisable only at expiration. |
| **Cash settlement** | Settling an exercise by paying the difference in cash. |
| **In the money** | An option that would pay if exercised now. |
| **At the money** | An option whose strike equals the share price. |
| **Out of the money** | An option that would not pay if exercised now. |
| **Intrinsic value** | What an option would be worth if exercised now. |
| **Time value** | Premium minus intrinsic value. |
| **Time decay** | The loss of time value as expiration nears. |
| **Volatility** | How widely the underlying's price swings. |
| **Exercise** | Using the option's right. |
| **Assignment** | Being chosen to fulfil an exercise as a writer. |
| **OCC** | The Options Clearing Corporation, clearinghouse for US listed options. |
| **Options Disclosure Document** | The OCC's risk document every options customer must receive. |
| **LEAPS** | Listed options with expirations of more than a year. |
