---
type: concept-primer
title: Global Investing and Currency Management
status: stable
node: portfolio-management.global-investing
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/global-investing.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Global Investing and Currency Management

About six in every ten dollars in the world's stock markets are in US companies. At the end of June 2026, the United States made up 62.7% of the MSCI ACWI IMI, a broad index of thousands of companies in developed and emerging markets, and emerging markets made up 12.3% (MSCI 2026). An investor who holds only home-country shares therefore leaves out much of the world, and in most countries, which are far smaller than the US, leaves out almost all of it. But investing abroad adds a new risk that domestic investing does not have: the exchange rate. This primer explains why investors go global, how currency changes returns, how forward contracts hedge currency risk and what hedging costs, what makes emerging markets different, and the practical matters of access and tax.

This primer teaches. It does not qualify anyone to manage money, and it is not investment advice. Foreign investments can lose value from both market and currency moves, and some markets can close to foreign investors.

Sister primers: [Return and Risk](../equity-investing/return-and-risk.md), [What Derivatives Are](../derivatives/what-derivatives-are.md), [Alternative Investments](alternative-investments.md)

---

## I. Why Invest Globally

### Home bias

Investors in nearly every country hold far more of their own market than its share of world markets. This is **home bias**. French and Poterba (1991) found that US, Japanese and British investors each kept more than 80% of their equities at home, although no one of those markets was close to that share of the world. Home bias has fallen since then but remains large. In a small market the effect is bigger: Australia, Canada and the UK each make up only a few percent of world stock markets, yet their investors often keep half or more of their shares at home.

Reasons include familiarity, a feeling of better information about local firms, currency risk, extra costs and taxes on foreign shares, and liabilities in the home currency. Some of these are rational: a pension fund that pays benefits in euros has a reason to hold euro assets. But much home bias is not explained by costs, and it concentrates investors in one economy, one currency and a few sectors. A worker whose job, house and pension all depend on one country's economy has a stronger reason than most to diversify abroad.

### Diversifying across countries

Because countries have different economies, policies, sectors and currencies, their stock markets do not move exactly together: their **correlation** is below 1. Combining assets with correlations below 1 lowers portfolio risk without lowering expected return. **Global diversification** applies this across countries. Solnik (1974) showed that an internationally diversified portfolio of shares could have much lower risk than a purely domestic one.

The benefit is smaller than it was. Trade, global companies and shared investors have raised correlations between developed markets, and correlations tend to rise in crises, when diversification is most wanted: in late 2008 almost every market fell together. Global diversification still helps over long periods. Single markets can lag for decades: Japan's stock market did not regain its 1989 peak until 2024. An investor who held only Japan, or only any one country, carried that risk alone.

---

## II. Currency Return

### Local return and currency return

When a US investor buys a European share, the return in dollars has two parts:

- The **local return**: the change in the share's price in euros, plus dividends.
- The **currency return**: the change in the value of the euro against the dollar.

They combine by multiplying, not adding:

R(home) = (1 + R(local)) × (1 + R(currency)) − 1

```mermaid
flowchart TD
    A[Convert dollars to euros at today's rate] --> B[Hold the European share: local return in euros]
    B --> C[Convert euros back to dollars at the new rate: currency return]
    C --> D["Dollar return = (1 + local) × (1 + currency) − 1"]
```

Example: European shares rise 8% in euros, but the euro falls 5% against the dollar. The US investor's return is 1.08 × 0.95 − 1 = 2.6%, not 8%. If the euro had risen 5% instead, the return would be 1.08 × 1.05 − 1 = 13.4%.

Currency moves can be large. In the first half of 2025 the US Dollar Index fell 10.8%, its biggest first-half fall since 1973 (Bloomberg 2025), which added that much to US investors' returns on unhedged foreign assets. For foreign stocks, currency adds volatility but also some diversification. For foreign bonds, whose local returns move much less, currency volatility can be most of the total risk.

### Forward rates and covered interest parity

A currency forward fixes today the rate at which two currencies will be exchanged on a future date. The **forward rate** is not a forecast. It is set by the interest rates on the two currencies, so that no one can earn a riskless profit by borrowing in one currency, lending in the other and locking in the exchange rate. This is **covered interest parity**:

F = S × (1 + r(domestic)) ÷ (1 + r(foreign))

where S is the spot rate in units of domestic currency per unit of foreign currency, and the rates are for the same period.

Example with illustrative rates: the euro is at $1.10, one-year US dollar rates are 4%, and one-year euro rates are 2%. The one-year forward rate is 1.10 × 1.04 ÷ 1.02 = $1.1216. The euro trades at a forward premium because its interest rate is lower.

This sets the cost or gain of hedging. A US investor who hedges euro assets sells euros forward at $1.1216, above today's $1.10, and so earns about the 2% interest difference. Roughly:

Hedged return ≈ local return + (domestic rate − foreign rate)

With the 8% local return above, the hedged return is about 8% + 2% = 10% (more exactly 1.08 × 1.1216 ÷ 1.10 − 1 = 10.1%, if the whole ending value were hedged). The same logic works against investors in low-rate countries: a Japanese investor hedging US assets back to yen gives up the large gap between US and Japanese rates, which in recent years made hedging US bonds unattractive for many Japanese institutions.

### Hedge ratios and currency overlays

An investor does not have to hedge all or nothing. The **hedge ratio** is the share of foreign currency exposure that is hedged, from 0% (unhedged) to 100% (fully hedged).

| | Foreign bonds | Foreign equities |
|---|---|---|
| Share of risk from currency | Often most of it | A smaller part |
| Effect of hedging on volatility | Large fall | Smaller fall; sometimes none |
| Common practice | Mostly or fully hedged | Unhedged, or partly hedged (for example 50%) |
| Cost of hedging | Interest rate difference | Interest rate difference |

The reasoning: hedging foreign bonds turns them into something close to home bonds with different yield curves, removing a risk that adds little expected return (Perold and Schulman 1988 called hedging a "free lunch"). For equities the case is weaker, because currency moves partly offset equity moves and investors with home-currency spending may want some foreign currency over long periods (Froot 1993). Investors choose a policy hedge ratio in the investment policy, then rebalance hedges as asset values change, which requires cash to settle forward contracts that lose money.

Large institutions often give currency risk to a specialist **currency overlay** manager, who manages the hedges for the whole portfolio, passively to the policy ratio or actively to add return within limits.

---

## III. Emerging Markets

### Emerging and frontier markets

Index providers sort countries into developed, emerging and frontier markets. MSCI uses three tests: economic development, the size and liquidity of the market, and how easy the market is for foreign investors to enter and leave. An **emerging market** is a country whose economy and financial markets are still developing but that is open and large enough for global investors; the largest include China, India, Taiwan and South Korea. A **frontier market** is smaller, less liquid and harder to access, such as Vietnam in MSCI's classification. Index providers do not always agree: South Korea is an emerging market for MSCI but a developed market for FTSE Russell.

| | Developed markets | Emerging markets |
|---|---|---|
| Economic growth | Slower | Often faster |
| Market liquidity | High | Lower, more uneven |
| Corporate governance and minority rights | Stronger | More varied; more state-controlled firms |
| Currency | Major, freely traded | Often more volatile; sometimes managed |
| Political and legal risk | Lower | Higher |

Faster economic growth does not guarantee higher stock returns. Much growth goes to new companies and new shares, and investors may already have paid for growth in the price. China's economy grew rapidly in the 2010s while many of its listed companies returned little to foreign shareholders.

### Country risk and capital controls

**Country risk** is the chance that events in a country, rather than in a company, cause losses: war, sanctions, expropriation, sudden changes in rules, sovereign default or a currency crisis. **Capital controls** are government limits on moving money into or out of a country. They can stop foreign investors from selling or taking money home.

Russia in 2022 is the clearest recent case. After the invasion of Ukraine, Western sanctions and Russian countermeasures barred foreign investors from selling Russian securities or receiving their dividends. MSCI and other index providers removed Russia from their emerging market indexes at an effectively zero price, and many funds wrote Russian holdings down to almost nothing. Argentina has defaulted on its sovereign debt several times and has used capital controls repeatedly. Analysts assess country risk through politics, institutions, debt, reserves and the balance of payments, and investors limit it through diversification across many countries and position limits.

---

## IV. Global Investing in Practice

### Ways to invest abroad

Investors can reach foreign markets in several ways:

- **American depositary receipts** (ADRs): certificates issued by a US bank that represent shares of a foreign company held in custody. They trade in dollars on US exchanges or over the counter and pay dividends in dollars, but the investor still bears the currency risk of the underlying shares.
- Global and international mutual funds and ETFs, the simplest route for most individuals, available hedged or unhedged.
- Buying directly on foreign exchanges, which needs a broker with access, foreign custody and currency conversion.
- US multinationals earn much of their revenue abroad, but holding them is not the same as owning foreign markets: their prices still move mostly with the US market.

### Taxes on foreign investments

Many countries keep a **withholding tax** on dividends and interest paid to foreign investors. Tax treaties usually cut the rate; for dividends paid to US investors, many treaties set 15%. The United States in turn withholds 30% on US dividends paid to foreign investors, unless a treaty lowers it.

A US investor in a taxable account can usually recover foreign tax through the **foreign tax credit**, which reduces US tax dollar for dollar, within limits (IRS Publication 514). Funds that hold foreign shares can pass the credit through to their shareholders. In a tax-advantaged account such as an IRA, there is no US tax to offset, so withheld foreign tax is simply lost. That is one reason some investors prefer to hold foreign shares in taxable accounts.

---

## V. How We Know

- Home bias was measured by comparing investors' actual holdings, from national and IMF surveys of portfolio investment, with each market's share of world market value (French and Poterba 1991 and later studies).
- The benefit of global diversification comes from historical correlations and volatilities of country indexes, which researchers have tracked since Solnik (1974); studies of crises show that correlations rise when markets fall.
- Covered interest parity is tested by comparing forward rates with interest rate differences. It held very closely before 2008; since then small, lasting gaps (the "cross-currency basis") have appeared, linked to limits on bank balance sheets (Du, Tepper and Verdelhan 2018).
- Forward rates are poor forecasts of future spot rates: high-interest currencies have on average not fallen as much as the forward rate implies (Fama 1984). This is why hedging is a choice with a cost or gain, not a free forecast.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Owning US multinationals gives me global diversification." | Their shares still move mostly with the US market; owning foreign markets is different. |
| "A forward rate is the market's forecast of the exchange rate." | It is set by the interest rate difference (covered interest parity), not by forecasts. |
| "Currency returns add to local returns." | They multiply: (1 + local) × (1 + currency) − 1. |
| "Hedging currency is always cheap or free." | Its cost or gain is the interest rate difference; for investors in low-rate countries it can be expensive. |
| "Fast-growing economies give the best stock returns." | Growth does not always reach shareholders, and the price may already reflect it. |
| "An ADR removes currency risk." | It trades in dollars, but its value still follows the foreign share price and currency. |

---

## VII. Open Questions

- **How much home bias is right?** Market weights say a US investor should hold about 60% US shares and others far less of their home market; costs, taxes and home-currency spending argue for some tilt, and there is no agreed answer.
- **Should equities be hedged?** Studies disagree on the best long-run hedge ratio for foreign equities, and the answer depends on the home currency.
- **US weight in world indexes.** With the US at over 60% of world market value, some ask whether "global" indexes are now too concentrated in one country and a few large companies.
- **Fragmentation.** Sanctions, trade barriers and capital controls since 2022 raise the question of how freely capital will move between blocs in future.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz portfolio-management.global-investing` to record how you did and schedule reviews.

1. [recall] What is home bias?
   <details><summary>Answer</summary>

   Holding far more of one's home market than its share of world markets.
   </details>

2. [explain] Why does global diversification lower risk, and when does it help least?
   <details><summary>Answer</summary>

   Country markets are not perfectly correlated, so combining them lowers risk. It helps least in crises, when correlations rise and markets fall together.
   </details>

3. [apply] Japanese shares rise 10% in yen, and the yen falls 6% against the dollar. What is a US investor's unhedged return?
   <details><summary>Answer</summary>

   1.10 × 0.94 − 1 = 3.4%.
   </details>

4. [apply] The pound is at $1.25. One-year dollar rates are 4% and one-year sterling rates are 3%. What is the one-year forward rate?
   <details><summary>Answer</summary>

   1.25 × 1.04 ÷ 1.03 = $1.2621 (to four decimal places). The pound is at a forward premium because its rate is lower.
   </details>

5. [explain] Why are foreign bonds usually hedged more than foreign equities?
   <details><summary>Answer</summary>

   Currency volatility is most of a foreign bond's risk, so hedging cuts its volatility a lot. For equities, currency is a smaller part of risk and partly offsets equity moves, so hedging helps less.
   </details>

6. [recall] What three tests does MSCI use to classify a market?
   <details><summary>Answer</summary>

   Economic development, the size and liquidity of the market, and market accessibility for foreign investors.
   </details>

7. [misconception] "My IRA can claim the foreign tax credit on foreign dividends." True or false?
   <details><summary>Answer</summary>

   False. In an IRA there is no US tax to offset, so foreign tax withheld is lost; the credit applies in taxable accounts.
   </details>

8. [explain] What happened to foreign investors in Russian securities in 2022, and what risk does it show?
   <details><summary>Answer</summary>

   Sanctions and Russian countermeasures stopped them from selling or receiving dividends, and index providers removed Russia at an effectively zero price. It shows country risk and capital controls.
   </details>

---

## Key References

- **French, K. R., and J. M. Poterba (1991).** "Investor Diversification and International Equity Markets." *American Economic Review* 81(2): 222–226.
- **Solnik, B. H. (1974).** "Why Not Diversify Internationally Rather Than Domestically?" *Financial Analysts Journal* 30(4): 48–54.
- **Perold, A. F., and E. C. Schulman (1988).** "The Free Lunch in Currency Hedging: Implications for Investment Policy and Performance Standards." *Financial Analysts Journal* 44(3): 45–50.
- **Froot, K. A. (1993).** "Currency Hedging over Long Horizons." NBER Working Paper 4355.
- **Fama, E. F. (1984).** "Forward and Spot Exchange Rates." *Journal of Monetary Economics* 14(3): 319–338.
- **Du, W., A. Tepper and A. Verdelhan (2018).** "Deviations from Covered Interest Rate Parity." *Journal of Finance* 73(3): 915–957.
- **MSCI (2026).** MSCI ACWI IMI index factsheet, June 30, 2026; and Market Classification framework. https://www.msci.com/indexes/index-resources/market-classification
- **Bloomberg (2025).** "Dollar Index Slumps 10.8% in Biggest First-Half Loss Since 1973." June 30, 2025.
- **Internal Revenue Service (2026).** Publication 514, *Foreign Tax Credit for Individuals.* https://www.irs.gov/publications/p514
- **CFA Institute (2026).** CFA Program curriculum: "Currency Exchange Rates" and "Currency Management". https://www.cfainstitute.org/programs/cfa-program

---

## Glossary

| Term | Definition |
|------|------------|
| **Home bias** | Holding more of one's home market than its share of world markets. |
| **Correlation** | A measure from −1 to 1 of how closely two returns move together. |
| **Global diversification** | Spreading investments across countries to lower risk. |
| **Local return** | An asset's return in its own currency. |
| **Currency return** | The change in the value of a foreign currency against the home currency. |
| **Forward rate** | An exchange rate fixed today for a future exchange. |
| **Covered interest parity** | The rule that the forward rate equals spot times the ratio of the two interest rates. |
| **Hedge ratio** | The share of foreign currency exposure that is hedged. |
| **Currency overlay** | A separate program, often run by a specialist, that manages a portfolio's currency hedges. |
| **Emerging market** | A developing but open market large enough for global investors. |
| **Frontier market** | A smaller, less liquid, less accessible market than an emerging market. |
| **Country risk** | The risk of loss from events in a country, such as war, sanctions or default. |
| **Capital controls** | Government limits on moving money into or out of a country. |
| **American depositary receipt** | A US-traded certificate that represents shares of a foreign company. |
| **Withholding tax** | Tax kept back at source on dividends or interest paid to foreign investors. |
| **Foreign tax credit** | A US tax credit for foreign income tax paid, available in taxable accounts. |
