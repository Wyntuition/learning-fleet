---
type: concept-primer
title: Option Strategies
status: stable
node: derivatives.option-strategies
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/option-strategies.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Option Strategies

Options can be combined with shares or with other options to build almost any pattern of risk and reward. An investor can earn income on shares they own, insure a holding against a fall, bet on a rise with a limited loss, or profit from a big move in either direction. Each combination is a strategy, and each has a maximum gain, a maximum loss and a break-even point that a professional must be able to work out quickly. This primer explains how to analyze a strategy, then covers covered calls, protective puts, collars, spreads, straddles and strangles, and uncovered writing, and how to choose among them.

This primer teaches. It is not investment advice. Prices in the examples are made up for teaching, and they ignore commissions, taxes and margin interest. Read [How Options Work](options-basics.md) first.

Sister primers: [How Options Work](options-basics.md), [What Derivatives Are](what-derivatives-are.md)

---

## I. How to Analyze a Strategy

### Maximum gain, maximum loss and break-even

For each strategy, professionals and Series 7 candidates work out three numbers at expiration (FINRA 2026; McMillan 2012):

- **Maximum gain**: the most the position can make.
- **Maximum loss**: the most it can lose.
- **Break-even**: the share price at expiration at which the position neither makes nor loses money.

A simple method:

1. Write down every cash flow: premiums paid are money out, premiums received are money in; shares bought are money out.
2. Check what happens at a very low share price (zero), at each strike, and at a very high share price.
3. The best and worst outcomes are the maximum gain and loss; the price where profit is zero is the break-even.

All examples below are per share. Multiply by 100 for one contract.

---

## II. Options with Shares

### Covered calls

In a **covered call**, an investor owns shares and writes (sells) a call on them. The shares "cover" the call: if it is exercised, the investor delivers shares they already own.

**Worked example.** Buy a share at $50 and write a $55 call for $2.

- Maximum gain = ($55 − $50) + $2 = $7, if the share is at $55 or above and the shares are called away.
- Maximum loss = $50 − $2 = $48, if the share falls to zero.
- Break-even = $50 − $2 = $48.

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
  title "Share alone vs covered call (profit, $)"
  x-axis "Share price at expiration ($)" ["40", "45", "48", "50", "55", "60", "65"]
  y-axis "Profit per share ($)" -11 --> 16
  line [-10, -5, -2, 0, 5, 10, 15]
  line [-8, -3, 0, 2, 7, 7, 7]
```

The red line is the share alone and the blue line is the covered call. The premium raises every outcome by $2 up to the strike, but above $55 the gain stops. The investor gives up the upside above the strike in return for income and a small cushion. It suits an investor who expects the share to stay flat or rise a little. Covered calls are allowed in most IRAs, because the risk is no greater than owning the share.

### Protective puts

A **protective put** is insurance: an investor who owns shares buys a put on them.

**Worked example.** Own a share bought at $50 and buy a $45 put for $1.50.

- Maximum loss = ($50 − $45) + $1.50 = $6.50. Below $45, the put makes up every further dollar of loss.
- Maximum gain: unlimited, less the $1.50 cost.
- Break-even = $50 + $1.50 = $51.50.

Like any insurance, the protection costs money every time, whether or not it is needed. A protective put suits an investor who wants to keep a share, perhaps to delay a tax bill, but fears a fall.

### Collars

A **collar** combines the two: the investor owns the shares, buys a put below the price and writes a call above it, so the call premium pays for some or all of the put.

**Worked example.** Own a share bought at $50; buy a $45 put for $1.50 and write a $55 call for $2. Net credit = $0.50.

- Maximum loss = $50 − $45 − $0.50 = $4.50.
- Maximum gain = $55 − $50 + $0.50 = $5.50.
- Break-even = $50 − $0.50 = $49.50.

The investor's result is fenced between −$4.50 and +$5.50. Executives with large holdings of their company's shares often use collars.

---

## III. Spreads

### Debit and credit spreads

A **spread** is buying one option and selling another of the same type (both calls or both puts) on the same share, with a different strike or expiration. Selling one option reduces the cost of the other but also caps the gain (Hull 2021).

- In a **debit spread**, the option bought costs more than the option sold: the investor pays a net premium and wants the spread to widen.
- In a **credit spread**, the option sold brings in more than the option bought: the investor receives a net premium and wants the options to expire, or the spread to narrow.

| Spread | Build | Outlook | Max gain | Max loss | Break-even |
|---|---|---|---|---|---|
| **Bull call spread** (debit) | Buy lower-strike call, sell higher-strike call | Moderately bullish | Difference in strikes − net debit | Net debit | Lower strike + net debit |
| **Bear put spread** (debit) | Buy higher-strike put, sell lower-strike put | Moderately bearish | Difference in strikes − net debit | Net debit | Higher strike − net debit |
| Bear call spread (credit) | Sell lower-strike call, buy higher-strike call | Neutral to bearish | Net credit | Difference in strikes − net credit | Lower strike + net credit |
| Bull put spread (credit) | Sell higher-strike put, buy lower-strike put | Neutral to bullish | Net credit | Difference in strikes − net credit | Higher strike − net credit |

**Worked example: bull call spread.** Buy a $50 call for $3 and sell a $55 call for $1. Net debit = $2.

- Maximum gain = ($55 − $50) − $2 = $3, if the share is at $55 or above.
- Maximum loss = $2, if the share is at $50 or below.
- Break-even = $50 + $2 = $52.

**Worked example: bear put spread.** Buy a $50 put for $3 and sell a $45 put for $1. Net debit = $2.

- Maximum gain = ($50 − $45) − $2 = $3, if the share is at $45 or below.
- Maximum loss = $2.
- Break-even = $50 − $2 = $48.

A quick check for Series 7 questions: for a call spread, the break-even is the lower strike plus the net premium; for a put spread, it is the higher strike minus the net premium.

---

## IV. Volatility Strategies

### Straddles and strangles

A **straddle** is a call and a put on the same share with the same strike and expiration.

**Worked example: long straddle.** Buy a $50 call for $3 and a $50 put for $2.50. Total cost $5.50.

- The position gains if the share moves far in either direction.
- Break-evens: $50 + $5.50 = $55.50 and $50 − $5.50 = $44.50.
- Maximum loss = $5.50, if the share is exactly at $50 at expiration.
- Maximum gain: unlimited on the upside; $44.50 on the downside (share at zero).

A long straddle is a bet on volatility, not direction: for example before a court ruling or a drug trial result. A short straddle (writing both) is the opposite bet, that the share stays near $50. Its maximum gain is the $5.50 received, and its loss is unlimited on the upside.

A **strangle** is like a straddle but with different strikes, usually both out of the money: for example a $55 call and a $45 put. It is cheaper than a straddle, but the share must move further before it pays.

### Uncovered writing

Writing an option without owning the share or an offsetting option is called uncovered or naked writing (OCC 2022):

- An **uncovered call**: the writer receives the premium but must deliver shares they do not own if assigned. If the share rises sharply, they must buy it at the market price, however high. The maximum loss is unlimited. Write a $55 call for $2: maximum gain $2, break-even $57, maximum loss unlimited.
- An **uncovered put**: the writer must buy the share at the strike if assigned. Write a $45 put for $1.50: maximum gain $1.50, break-even $43.50, maximum loss $43.50 if the share goes to zero. A put writer who holds enough cash to buy the shares is said to write a cash-secured put.

Because of these risks, firms allow uncovered writing only in accounts approved at the highest options level, with margin, and the Options Disclosure Document has a special statement on its risks.

---

## V. Choosing a Strategy

### Matching strategy to outlook

The right strategy depends on the investor's **market outlook**: which way they think the share will move, how far, how soon, and whether volatility will rise or fall. It also depends on the risk they can bear (McMillan 2012).

```mermaid
flowchart TD
  A["What is the view?"] --> B["Strongly up: long call"]
  A --> C["Mildly up: bull call spread, or covered call if shares owned"]
  A --> D["Flat: covered call, short straddle (high risk)"]
  A --> E["Mildly down: bear put spread"]
  A --> F["Strongly down: long put"]
  A --> G["Big move, direction unknown: long straddle or strangle"]
  A --> H["Own shares and fear a fall: protective put or collar"]
```

Some general points:

- Buyers of options pay time value and need the share to move enough, soon enough. Writers collect time value but take on the risk of large moves.
- Spreads trade some upside for a lower cost and a known maximum loss.
- A suitability or best-interest review must match the strategy to the customer's objectives, experience and finances. A strategy with unlimited risk is rarely suitable for a customer who cannot bear large losses.

---

## VI. How We Know

- The payoffs at expiration are arithmetic: given the strikes, premiums and final share price, the result is certain. This is why exam questions on maximum gain, loss and break-even have exact answers.
- What happens before expiration depends on option prices, which move with the share price, time and volatility. The Option Pricing and the Greeks primer explains this.
- Evidence on how strategies perform over time comes from back-tests and published indexes. For example, Cboe's BXM index tracks a covered call strategy on the S&P 500. Such studies find that covered calls have had lower volatility than the index, with returns that lag in strong rising markets.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Covered calls are free money." | The writer gives up gains above the strike and keeps nearly all the downside. |
| "A protective put removes all risk." | It limits the loss below the strike, but the investor still loses the premium and any fall down to the strike. |
| "Spreads are always safer." | They limit loss, but they also cap gain, and costs on two options are higher. |
| "A long straddle wins whenever the share moves." | It wins only if the move is larger than the total premium paid. |
| "Writing puts is low risk because I get paid." | The writer may have to buy the share at the strike even if it has fallen to near zero. |
| "Break-even is the same for buyer and writer." | It is the same price, but the buyer profits on one side of it and the writer on the other. |

---

## VIII. Open Questions

- **Do covered call funds deliver what they promise?** Funds that write calls for income have grown fast. Whether their higher payouts make up for the capped upside over full market cycles is debated.
- **Is selling volatility rewarded?** Option writers have, on average, earned a premium, because implied volatility usually exceeds the volatility that follows. But rare crashes can wipe out years of gains, and how large the true premium is depends on the period studied.
- **Retail use of complex strategies.** Apps make multi-leg strategies easy to trade. Whether disclosure and approval rules are enough for that ease is a live question for regulators.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz derivatives.option-strategies` to record how you did and schedule reviews.

1. [apply] An investor buys shares at $40 and writes a $45 call for $1.50. What are the maximum gain, maximum loss and break-even?
   <details><summary>Answer</summary>

   Maximum gain = ($45 − $40) + $1.50 = $6.50. Maximum loss = $40 − $1.50 = $38.50. Break-even = $38.50.
   </details>

2. [apply] An investor owns shares bought at $80 and buys a $75 put for $2. What are the maximum loss and break-even?
   <details><summary>Answer</summary>

   Maximum loss = ($80 − $75) + $2 = $7. Break-even = $82.
   </details>

3. [apply] Buy a $60 call for $4 and sell a $65 call for $1.50. What kind of spread is it, and what are the maximum gain, maximum loss and break-even?
   <details><summary>Answer</summary>

   A bull call (debit) spread. Net debit $2.50. Maximum gain $5 − $2.50 = $2.50. Maximum loss $2.50. Break-even $62.50.
   </details>

4. [apply] Buy a $30 call for $2 and a $30 put for $1.50. What are the break-evens?
   <details><summary>Answer</summary>

   Total premium $3.50. Break-evens $33.50 and $26.50.
   </details>

5. [explain] Why is uncovered call writing the riskiest basic strategy?
   <details><summary>Answer</summary>

   If the share rises without limit, the writer must buy it at the market price to deliver at the strike, so the loss is unlimited, while the gain is only the premium.
   </details>

6. [explain] What is the difference between a debit spread and a credit spread?
   <details><summary>Answer</summary>

   In a debit spread the investor pays a net premium and wants the spread to widen. In a credit spread they receive a net premium and want the options to expire worthless or the spread to narrow.
   </details>

7. [apply] An investor expects a share to move sharply after an announcement but does not know which way. Which strategy fits?
   <details><summary>Answer</summary>

   A long straddle (or a cheaper long strangle).
   </details>

8. [misconception] "A covered call protects me if the share falls." What is wrong?
   <details><summary>Answer</summary>

   It only cushions the fall by the premium received. Below the break-even, the investor loses almost as much as with the share alone.
   </details>

---

## Key References

- **FINRA (2026).** Series 7 content outline (options) and Rule 2360. https://www.finra.org/registration-exams-ce/qualification-exams/series7
- **OCC (2022).** *Characteristics and Risks of Standardized Options*. Options Clearing Corporation. https://www.theocc.com/company-information/documents-and-archives/options-disclosure-document
- **Hull, J.** *Options, Futures, and Other Derivatives*, 11th ed., chapter 12 (Trading Strategies Involving Options). Pearson, 2021.
- **McMillan, L.** *Options as a Strategic Investment*, 5th ed. Prentice Hall Press, 2012.
- **Whaley, R.** "Return and Risk of CBOE Buy Write Monthly Index." *Journal of Derivatives* 10(2), 35–42, 2002. https://doi.org/10.3905/jod.2002.319189
- **Cboe.** "Cboe S&P 500 BuyWrite Index (BXM)." https://www.cboe.com/us/indices/dashboard/bxm/

---

## Glossary

| Term | Definition |
|------|------------|
| **Maximum gain** | The most a strategy can make at expiration. |
| **Maximum loss** | The most a strategy can lose at expiration. |
| **Break-even** | The share price at expiration where profit is zero. |
| **Covered call** | Owning shares and writing a call on them. |
| **Protective put** | Owning shares and buying a put on them as insurance. |
| **Collar** | Owning shares, buying a put and writing a call. |
| **Spread** | Buying one option and selling another of the same type on the same share. |
| **Debit spread** | A spread that costs a net premium. |
| **Credit spread** | A spread that brings in a net premium. |
| **Bull call spread** | Buying a lower-strike call and selling a higher-strike call. |
| **Bear put spread** | Buying a higher-strike put and selling a lower-strike put. |
| **Straddle** | A call and a put with the same strike and expiration. |
| **Strangle** | A call and a put with different strikes, usually both out of the money. |
| **Uncovered call** | Writing a call without owning the shares; unlimited risk. |
| **Uncovered put** | Writing a put without a short share position or cash set aside. |
| **Market outlook** | An investor's view of direction, size of move and volatility. |
