---
type: concept-primer
title: Option Pricing and the Greeks
status: stable
node: derivatives.option-pricing
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/option-pricing.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Option Pricing and the Greeks

What is the right price for the right to buy a share at $100 a year from now? For most of the twentieth century nobody had a good answer, and traders priced options by feel. In 1973 Fischer Black, Myron Scholes and Robert Merton showed that an option's price can be worked out from a few numbers, without knowing whether the share will rise or fall, because an option can be copied by trading the share and borrowing. The same year, the Chicago Board Options Exchange opened. Their formula, and the simpler binomial model that followed, now underlie how every options market maker quotes prices and manages risk. This primer explains what makes up an option's value, the no-arbitrage link between calls and puts, the binomial and Black-Scholes-Merton models, implied volatility, and the "Greeks" that measure how an option's price moves.

This primer teaches. It is not investment advice. Options can lose all of their value, and selling options can lose more than the premium received.

Sister primers: [What Derivatives Are](what-derivatives-are.md), [Probability and Chance](../thinking/probability-and-chance.md), [Return and Risk](../equity-investing/return-and-risk.md)

---

## I. What an Option Is Worth

### Intrinsic value and time value

A call option gives the right to buy a share at the strike price until expiry; a put gives the right to sell. An option's price, its premium, has two parts:

- **Intrinsic value** is what the option would be worth if exercised now: for a call, the share price minus the strike, if positive; for a put, the strike minus the share price, if positive. Otherwise it is zero.
- **Time value** is everything above that. It is the value of the chance that the option will be worth more before it expires.

Example: a share trades at $110. A one-year call with a strike of $100 costs $17.00. Its intrinsic value is $10, and its time value is $7. A call with a strike of $120 has no intrinsic value; its whole price is time value.

Time value exists because an option's payoff is lopsided. The holder gains if the share moves the right way and loses only the premium if it moves the wrong way. More time gives more chances for a large favorable move, so time value is highest for options with long lives and strikes near the share price (at the money), and it falls to zero at expiry.

### What changes the price

Six inputs set an option's price. Each one pushes calls and puts in a known direction:

| Input rises | Call price | Put price | Why |
|---|---|---|---|
| Share price | Up | Down | The call is closer to paying off; the put further away |
| Strike price | Down | Up | The call pays less; the put pays more |
| Time to expiry | Up (usually) | Up (usually) | More time for a favorable move |
| **Volatility** | Up | Up | Bigger moves help the holder, and losses are capped |
| Interest rate | Up | Down | Paying the strike later is worth more when rates are high |
| Dividends expected | Down | Up | The share price drops when dividends are paid |

**Volatility** is the most important input and the only one that cannot be observed. It measures how much the share price moves, as the annualized standard deviation of its returns. Higher volatility raises both calls and puts, because the holder benefits from big moves in one direction and is protected from big moves in the other. That is why traders often say they "buy and sell volatility" when they trade options.

---

## II. No-Arbitrage Pricing

### Put-call parity

Some option prices follow from logic alone. Consider two portfolios with the same strike K and the same expiry, on a share that pays no dividend:

- **Portfolio A**: one call, plus a risk-free bond that pays K at expiry.
- **Portfolio B**: one put, plus one share.

At expiry both are worth the larger of the share price and K, whatever happens. If the share ends above K, A exercises the call using the bond's cash and holds the share; B lets the put expire and holds the share. If the share ends below K, A lets the call expire and holds K in cash; B exercises the put and receives K. Two portfolios with identical payoffs must cost the same today, so:

> Call + present value of K = Put + share price

This is **put-call parity**. If it does not hold, a trader can buy the cheap portfolio and sell the expensive one for a risk-free profit, an **arbitrage**, and such trades quickly push prices back. Example: with a share at $100, a strike of $100, one year to expiry and a 4% continuously compounded rate, the present value of the strike is $96.08, so the call must cost $3.92 more than the put. In the Black-Scholes example below, the call is $9.93 and the put $6.00.

Parity applies to European options, which can be exercised only at expiry. It shows that a call and a put are not separate bets: with a share and a bond, either one can be built from the other.

---

## III. The Binomial Model

### Copying an option with shares and borrowing

The simplest model lets the share take only two prices one period from now. Take a share at $100 that will be either $120 (up) or $80 (down) in one year, a risk-free rate of 5% a year, and a call with a strike of $100:

```mermaid
flowchart TD
    A[Today: share $100, call = ?] --> B[Up: share $120, call pays $20]
    A --> C[Down: share $80, call pays $0]
    B --> D[Replicate: hold 0.5 share, borrow $38.10]
    C --> D
    D --> E[Cost today: 0.5 × $100 − $38.10 = $11.90]
    E --> F[No arbitrage: call = $11.90]
```

Can the call's payoff be copied with shares and borrowing? Buy 0.5 share and borrow $38.10 at 5%:

- If the share goes up, the half share is worth $60; repay $38.10 × 1.05 = $40; net $20, the call's payoff.
- If it goes down, the half share is worth $40; repay $40; net $0, the call's payoff again.

This **replicating portfolio** has the same payoff as the call in every case, so it must have the same price: 0.5 × $100 − $38.10 = $11.90. The number of shares, 0.5, is the change in the option's payoff divided by the change in the share price: ($20 − $0) ÷ ($120 − $80). It is called the **hedge ratio**, or delta.

The striking result is what is missing. The price does not depend on how likely the up move is, or on how much investors like risk. Two investors who disagree about the share's prospects must still agree on the option's price, given the share price, because the option can be copied from the share.

### Risk-neutral probabilities

The same answer can be found a quicker way. Find the probability of the up move that would make the share earn exactly the risk-free rate:

> p = (1 + r − d) ÷ (u − d) = (1.05 − 0.8) ÷ (1.2 − 0.8) = 0.625

This **risk-neutral probability** is not anyone's real forecast. It is a tool: the option price is the expected payoff using p, discounted at the risk-free rate:

> Call = (0.625 × $20 + 0.375 × $0) ÷ 1.05 = $11.90

The **binomial model** of Cox, Ross and Rubinstein (1979) repeats this step over many short periods, building a tree of possible prices and working backward from expiry. With enough steps, the tree's prices converge to the Black-Scholes-Merton price, and the tree can also handle features the formula cannot, such as early exercise and dividends.

---

## IV. The Black-Scholes-Merton Model

### The formula

Black and Scholes (1973) and Merton (1973) took the binomial idea to its limit: trading continuously, a hedger can keep a portfolio of share and option that is free of risk at every instant, so it must earn the risk-free rate. That leads to the **Black-Scholes-Merton model** for a European call on a share with no dividends:

> C = S × N(d₁) − K × e^(−rT) × N(d₂)

> d₁ = [ln(S ÷ K) + (r + σ² ÷ 2) × T] ÷ (σ × √T), and d₂ = d₁ − σ × √T

S is the share price, K the strike, T the time to expiry in years, r the continuously compounded risk-free rate, σ the volatility, and N( ) the cumulative standard normal distribution. N(d₂) is the risk-neutral probability that the call ends in the money, and N(d₁) is the call's delta.

Example: S = $100, K = $100, T = 1 year, r = 4%, σ = 20%. Then d₁ = 0.30 and d₂ = 0.10, N(d₁) = 0.618 and N(d₂) = 0.540, and the call is worth $9.93. The put, from parity, is $6.00. If volatility were 30% instead of 20%, the call would be worth $13.75.

The chart shows the call's value (red) and its intrinsic value (blue) at different share prices, with one year to go:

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
  title "Call value vs intrinsic value (strike $100)"
  x-axis "Share price ($)" ["70", "80", "90", "100", "110", "120", "130"]
  y-axis "Value ($)" 0 --> 40
  line [0.4, 1.7, 4.8, 9.9, 17.0, 25.4, 34.6]
  line [0, 0, 0, 0, 10, 20, 30]
```

The gap between the red and blue lines is time value. It is largest at the money, at $100, and shrinks deep in or out of the money. As expiry nears, the red curve sinks toward the blue line.

### Assumptions and their limits

The model assumes that share prices follow a lognormal random walk with constant volatility, that trading is continuous with no costs, that the risk-free rate is constant, and that the option is European. None of these is exactly true. Real prices jump, volatility changes, and trading has costs. The model is still used everywhere, not because it is right, but because it gives a common language: traders quote options by the volatility that the formula needs to match the price. Scholes and Merton received the Nobel Prize in economics in 1997; Black had died in 1995.

---

## V. Implied Volatility

### Reading volatility from prices

Every input to the formula can be observed except volatility. So traders turn the formula around: they take the market price of an option and solve for the volatility that makes the formula give that price. This is **implied volatility**: the market's estimate of how much the share will move over the option's life.

Implied volatility is how options are compared and quoted. A $5 option on a $50 share and a $5 option on a $500 share cannot be compared by price, but their implied volatilities can. Traders say an option is "rich" or "cheap" when its implied volatility is high or low compared with the volatility they expect. Implied volatility usually rises before events such as earnings reports and falls once the news is out.

**Historical volatility**, measured from past price changes, is a different thing. On average, implied volatility on stock indexes has been a little higher than the volatility that followed, which means option sellers have been paid a premium for bearing the risk of sudden falls.

### The smile and the VIX

If the model were exactly right, options on the same share with the same expiry would have the same implied volatility at every strike. They do not. Since the crash of October 1987, index options with low strikes (puts that protect against falls) have had much higher implied volatilities than options with high strikes. Plotted against the strike, implied volatility slopes down, a **volatility skew** (for some assets, such as currencies, it curves up at both ends, a "smile"). The skew shows that investors fear large falls more than the lognormal model expects, and pay more for protection.

The **VIX**, published by Cboe, measures the 30-day implied volatility of S&P 500 index options. It is often called the "fear index": it is usually between about 12 and 20 in calm markets, and jumps in crises. It closed above 80 in both November 2008 and March 2020. Futures and options on the VIX let investors trade volatility directly.

---

## VI. The Greeks

### Measuring sensitivity

The **Greeks** measure how an option's price changes when one input changes and the others stay the same. For the at-the-money call above (S = $100, K = $100, one year, 4%, 20% volatility):

- **Delta** is the change in option price for a $1 change in the share price. The call's delta is 0.62, so a $1 rise in the share adds about $0.62. Call deltas run from 0 to 1, put deltas from −1 to 0. Delta is also the number of shares needed to hedge one option.
- **Gamma** is the change in delta for a $1 change in the share price: 0.019 here. Gamma is highest for at-the-money options close to expiry, where delta can swing quickly from near 0 to near 1.
- **Theta** is the change in option price as one day passes: about −$0.016 a day here. Time decay hurts buyers and helps sellers, and it speeds up as expiry nears.
- **Vega** is the change in price for a 1-point change in volatility: about $0.38 here. It is highest for long-dated, at-the-money options.
- **Rho** is the change in price for a 1-point change in interest rates. It matters most for long-dated options.

Positions add up: the delta of a portfolio is the sum of the deltas of its options and shares. A trader can see at a glance how much the whole book gains or loses from a move in the share, in volatility or in time.

### Delta hedging

Options market makers do not want to bet on direction. When a market maker sells a call with a delta of 0.62 on 100 shares, it buys 62 shares. Now small moves in the share leave the position about flat: it is **delta-neutral**. This is **delta hedging**.

But delta changes as the share moves (that is gamma), so the hedge must be rebalanced. A market maker that has sold options is "short gamma": when the share rises, delta rises and it must buy more shares; when the share falls, it must sell. It buys high and sells low, and the losses from that rebalancing are what the time value it collected pays for. If the share moves more than the implied volatility predicted, the market maker loses; if less, it gains. Gamma and theta are two sides of the same trade: a position that earns time decay is short gamma, and one that is long gamma pays theta.

Hedging by market makers can move markets. When many dealers are short gamma, their buying in rising markets and selling in falling ones can make moves larger, a pattern traders watch closely around large option expiries.

---

## VII. Beyond the Basic Model

### American options and early exercise

Most options on single US shares are American: they can be exercised at any time before expiry. Is the right to exercise early worth anything?

- For a call on a share that pays no dividend, **early exercise** never pays. Exercising gives only the intrinsic value and throws away the time value; selling the call gives both. So an American call on a non-dividend share is worth the same as a European one.
- For a call on a share about to pay a large dividend, early exercise just before the ex-dividend date can pay, because the share price will drop by the dividend.
- For a deep in-the-money put, early exercise can pay, because receiving the strike now and earning interest on it can be worth more than the remaining time value.

The Black-Scholes-Merton formula cannot value early exercise. Binomial trees can: at each node, the model compares the value of holding with the value of exercising and takes the larger. That is why trees, and related numerical methods, are the standard tools for pricing American options and options on dividend-paying shares.

---

## VIII. How We Know

- The pricing results are mathematics: put-call parity and the binomial replication can be checked with the arithmetic shown here, and the formula is derived from its assumptions.
- How well the model fits real prices is tested every day in markets. It fits at-the-money options well with the right volatility, but the volatility skew shows it misses the risk of large falls, a lesson learned in the 1987 crash.
- Parity is tested by looking for arbitrage in market prices. Violations are small and short-lived once trading costs are counted, as expected in competitive markets.
- The behavior of implied volatility, including the VIX and the gap between implied and later volatility, is measured from decades of index option prices.

---

## IX. Common Misconceptions

| Misconception | What is true |
|---|---|
| "An option's price depends on how likely the share is to rise." | Given the share price, the price comes from replication; it does not need anyone's forecast of direction. |
| "Higher volatility helps calls but hurts puts." | Higher volatility raises the value of both. |
| "Implied volatility is a forecast that is usually right." | It is the volatility in today's prices. On index options it has usually been a little above the volatility that followed. |
| "Exercising an in-the-money call early locks in the profit." | For a share with no dividend, selling the call is always better, because exercising throws away its time value. |
| "A delta-hedged position has no risk." | It is protected against small moves only. Gamma, volatility and jumps still matter, so it must be rebalanced. |
| "Black-Scholes is used because it is exactly right." | It is used as a common language; its assumptions are wrong in known ways, which traders adjust for with the volatility skew. |

---

## X. Open Questions

- **Modelling volatility.** Models in which volatility itself moves at random (stochastic volatility) or prices jump fit the skew better, but none is accepted as the single right model.
- **The volatility risk premium.** Why index option sellers have been paid more than the volatility that followed, and whether the premium will last as more investors sell options, is debated.
- **Very short options.** Options that expire on the same day now make up a large share of S&P 500 option trading. Whether dealers' hedging of them makes markets more unstable is an open question.
- **Model risk.** Banks rely on models for options that rarely trade. How much capital to hold against the chance that a model is wrong is a regulatory question without a settled answer.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz derivatives.option-pricing` to record how you did and schedule reviews.

1. [recall] What are the two parts of an option's premium?
   <details><summary>Answer</summary>

   Intrinsic value (what it would pay if exercised now) and time value (the value of the chance of a better outcome before expiry).
   </details>

2. [explain] Why does higher volatility raise the price of both calls and puts?
   <details><summary>Answer</summary>

   Bigger moves raise the chance of a large payoff, while the holder's loss is capped at the premium. The lopsided payoff gains from bigger moves in either direction.
   </details>

3. [apply] A share is at $50, a one-year European call with a strike of $50 costs $4.50, and the present value of $50 is $48.00. What must the put cost?
   <details><summary>Answer</summary>

   By put-call parity, put = call + PV(K) − share = $4.50 + $48.00 − $50 = $2.50.
   </details>

4. [apply] A share at $100 will be $130 or $90 in a year. The risk-free rate is 5%. What is the risk-neutral probability of the up move?
   <details><summary>Answer</summary>

   p = (1.05 − 0.90) ÷ (1.30 − 0.90) = 0.15 ÷ 0.40 = 0.375.
   </details>

5. [explain] Why does the binomial price not depend on the real probability of the up move?
   <details><summary>Answer</summary>

   The option can be copied exactly with shares and borrowing, so its price must equal the cost of that copy, which depends only on the share price, the possible moves and the risk-free rate.
   </details>

6. [recall] What is implied volatility?
   <details><summary>Answer</summary>

   The volatility that makes the option pricing model give the option's market price.
   </details>

7. [apply] A market maker sells calls on 1,000 shares with a delta of 0.40. How many shares must it buy to be delta-neutral, and what must it do if the share rises?
   <details><summary>Answer</summary>

   Buy 400 shares. If the share rises, delta rises (gamma), so it must buy more shares to stay neutral.
   </details>

8. [misconception] "I'll exercise my in-the-money call on a non-dividend share early to lock in the profit." What is wrong?
   <details><summary>Answer</summary>

   Exercising gives only the intrinsic value. Selling the call gives the intrinsic value plus its time value, so selling is always better for a share with no dividend.
   </details>

---

## Key References

- **Black, F., and M. Scholes (1973).** "The Pricing of Options and Corporate Liabilities." *Journal of Political Economy* 81(3): 637–654. https://doi.org/10.1086/260062
- **Merton, R. C. (1973).** "Theory of Rational Option Pricing." *Bell Journal of Economics and Management Science* 4(1): 141–183. https://doi.org/10.2307/3003143
- **Cox, J. C., S. A. Ross and M. Rubinstein (1979).** "Option Pricing: A Simplified Approach." *Journal of Financial Economics* 7(3): 229–263. https://doi.org/10.1016/0304-405X(79)90015-1
- **Hull, J. C. (2021).** *Options, Futures, and Other Derivatives*, 11th ed. Pearson.
- **CFA Institute (2026).** CFA Program curriculum, Derivatives, Levels I and II: "Pricing and Valuation of Options" and "Valuation of Contingent Claims". https://www.cfainstitute.org/programs/cfa-program
- **Cboe (2026).** "VIX Index" and *Cboe Volatility Index Mathematics Methodology*. https://www.cboe.com/tradable_products/vix/
- **Nobel Prize Outreach (1997).** "The Prize in Economic Sciences 1997: Robert C. Merton and Myron S. Scholes." https://www.nobelprize.org/prizes/economic-sciences/1997/summary/

---

## Glossary

| Term | Definition |
|------|------------|
| **Intrinsic value** | What an option would pay if exercised now; zero if out of the money. |
| **Time value** | An option's price above its intrinsic value. |
| **Volatility** | The annualized standard deviation of an asset's returns. |
| **Put-call parity** | Call + present value of strike = put + share price, for European options with the same strike and expiry. |
| **Arbitrage** | A risk-free profit from price differences, which trading quickly removes. |
| **Replicating portfolio** | Shares and borrowing that give the same payoff as an option. |
| **Hedge ratio** | The number of shares that offsets one option's price changes; the option's delta. |
| **Binomial model** | An option pricing model in which the price moves up or down in each of many steps. |
| **Risk-neutral probability** | The probability that makes an asset earn the risk-free rate; used to price options. |
| **Black-Scholes-Merton model** | The 1973 formula for the price of a European option. |
| **Implied volatility** | The volatility that makes the model price equal the market price. |
| **Historical volatility** | Volatility measured from past price changes. |
| **Volatility skew** | Implied volatility that differs by strike, usually higher for low strikes. |
| **VIX** | Cboe's index of 30-day implied volatility on S&P 500 options. |
| **Greeks** | Measures of how an option's price changes with each input. |
| **Delta** | The change in option price for a $1 change in the share price. |
| **Gamma** | The change in delta for a $1 change in the share price. |
| **Theta** | The change in option price as one day passes. |
| **Vega** | The change in option price for a 1-point change in volatility. |
| **Delta hedging** | Holding shares to offset an option position's delta, rebalanced as delta changes. |
| **Early exercise** | Exercising an American option before expiry. |
