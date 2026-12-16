---
type: concept-primer
title: Bond Markets and Issuers
status: stable
node: fixed-income.bond-markets-and-issuers
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/bond-markets-and-issuers.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Bond Markets and Issuers

The bond market is where governments, agencies, companies and cities borrow from investors. It is bigger and quieter than the stock market: most bonds rarely trade, nearly all trades happen between dealers rather than on an exchange, and the biggest borrower, the US Treasury, sets the base rate for almost every other loan in the economy. This primer explains who issues bonds, how each kind of issuer differs in risk and tax treatment, how new bonds are sold, how bonds trade and how prices are made public, and the changes now coming to the Treasury market.

This primer teaches. It is not investment advice. It describes US markets and rules as of December 2026.

Sister primers: [How Bonds Work](how-bonds-work.md), [How Securities Are Regulated](../securities-practice/securities-regulation.md), [Money Markets and Short-Term Debt](money-markets.md), [The Yield Curve and Interest Rates](yield-curve.md)

---

## I. The Market

### Who borrows

**Fixed income** is the industry's name for bonds and other debt, because most pay a set amount on set dates. In mid-2026, US bonds outstanding totalled about $51.4 trillion, of which Treasuries were $31.1 trillion and corporate bonds $12.1 trillion (SIFMA 2026). Mortgage-backed securities, municipal bonds and agency debt make up much of the rest.

```mermaid
flowchart TD
  A["US bond issuers"] --> B["Federal government"]
  A --> C["Agencies and GSEs"]
  A --> D["States and cities"]
  A --> E["Companies"]
  A --> F["Foreign issuers"]
  B --> B1["Bills, notes, bonds, TIPS, FRNs"]
  C --> C1["Agency debt and mortgage-backed securities"]
  D --> D1["General obligation and revenue bonds"]
  E --> E1["Investment grade and high yield bonds"]
  F --> F1["Yankee bonds; Eurobonds abroad"]
```

---

## II. Government Issuers

### Treasury securities

The US Treasury borrows to cover the federal deficit and to refinance maturing debt. Its marketable securities are backed by the **full faith and credit** of the United States, its promise to pay using its power to tax and borrow, and they are treated as the market's benchmark for a risk-free rate (TreasuryDirect 2026):

- A **Treasury bill** matures in a year or less (from 4 to 52 weeks). Bills pay no coupon; they are sold at a discount and pay face value at maturity.
- A **Treasury note** matures in 2, 3, 5, 7 or 10 years and pays interest every six months.
- A **Treasury bond** matures in 20 or 30 years and pays interest every six months.
- TIPS (Treasury Inflation-Protected Securities) adjust their principal with inflation, and floating-rate notes (FRNs) pay interest that resets weekly with the 13-week bill rate.

Treasury interest is taxed by the federal government but not by states or cities. Prices of notes and bonds are quoted in 32nds of a point: a quote of 99-16 means 99 16/32, or 99.5% of face value.

**STRIPS** (Separate Trading of Registered Interest and Principal of Securities) are Treasury notes and bonds split into their separate interest and principal payments, each traded as a zero-coupon bond. Dealers create them; the Treasury does not sell them directly.

### Treasury auctions

The Treasury sells new securities at regular **auctions**, announced in advance, hundreds of times a year (TreasuryDirect 2026).

```mermaid
flowchart TD
  A["Treasury announces auction: security, amount, date"] --> B["Noncompetitive bids: accept the auction yield, up to $10 million"]
  A --> C["Competitive bids: state the yield wanted"]
  B --> D["All noncompetitive bids filled first"]
  C --> E["Competitive bids filled from lowest yield up until the amount is sold"]
  D --> F["Everyone gets the same yield: the highest accepted (single-price auction)"]
  E --> F
  F --> G["Securities issued on settlement day"]
```

- A **noncompetitive bid** agrees to accept whatever yield the auction sets, and is always filled, up to $10 million. Individuals usually bid this way through TreasuryDirect or a broker.
- A competitive bid names a yield. Bids are accepted from the lowest yield upward until the amount offered is sold.
- Since 1998, all auctions have been single-price: every winning bidder receives the same yield, the highest one accepted.

A **primary dealer** is one of about two dozen banks and dealers that trade directly with the Federal Reserve Bank of New York. Primary dealers must bid in every auction, which makes sure each auction is fully covered.

### Agencies and government-sponsored enterprises

Federal agencies and **government-sponsored enterprises** (GSEs) borrow to support housing, farming and student loans. Their backing differs:

- Ginnie Mae, a government agency, guarantees mortgage-backed securities with the full faith and credit of the United States.
- Fannie Mae and Freddie Mac are GSEs: private companies created by Congress. Their debt and mortgage securities have no explicit government guarantee, although both have been in federal conservatorship since 2008, and markets treat them as nearly risk-free.
- The Federal Home Loan Banks and the Farm Credit System are other GSEs that issue large amounts of debt.

Agency debt usually yields slightly more than Treasuries, and its interest is generally taxable by states, with some exceptions such as Federal Home Loan Bank debt.

---

## III. Corporate and Other Issuers

### Corporate bonds

Companies issue bonds to fund investment, buy other firms, or refinance. Credit rating agencies place them in two broad groups:

| | **Investment grade** | **High yield** |
|---|---|---|
| Ratings (S&P / Moody's) | BBB− / Baa3 and above | BB+ / Ba1 and below |
| Typical issuer | Large, stable companies | Smaller, more indebted or riskier companies |
| Yield over Treasuries | Lower | Higher |
| Covenants | Usually few | Usually more, to protect lenders |
| Main buyers | Insurers, pension funds, bond funds | High yield funds, hedge funds, loan investors |

High yield bonds are also called speculative grade or junk bonds. Many institutional investors are limited by rules or policy to investment grade bonds, so a downgrade from BBB− to BB+ can force sales.

Public corporate bonds are registered with the SEC and sold by underwriters, usually banks, that build a book of orders from investors and set the coupon. Large companies use shelf registration to issue quickly when markets are good. Many bonds are sold privately under **Rule 144A**, which since 1990 has allowed resale of unregistered securities to qualified institutional buyers, mostly firms that own at least $100 million of securities.

### Municipal bonds

States, cities, school districts and public authorities issue municipal bonds. Interest on most is free of federal income tax, and often of state tax for residents of the issuing state, so they yield less than taxable bonds of similar risk. The two main types:

- A **general obligation bond** (GO) is backed by the issuer's full taxing power.
- A **revenue bond** is backed only by the income of a project, such as a toll road, airport or water system.

Municipal bonds have their own primer on this shelf, which covers tax-equivalent yield and credit analysis.

### Foreign and international bonds

- A **Yankee bond** is a US dollar bond issued in the United States by a foreign company or government, and registered with the SEC.
- A **Eurobond** is issued outside the country of the currency it pays in, such as a dollar bond sold in London. Eurobonds are not registered in the currency's home country and are usually held through Euroclear or Clearstream.

Bonds of foreign governments, called sovereign bonds, range from very safe (Germany, Japan) to risky (some emerging markets).

---

## IV. How Bonds Trade

### Dealers, platforms and transparency

Unlike stocks, most bonds trade **over the counter**: an investor asks one or more dealers for a price, and a dealer buys or sells from its own inventory. There are millions of different bonds, and most trade rarely, so exchanges do not suit them. Electronic platforms now let investors request quotes from many dealers at once, and a growing share of trades in investment grade corporates is done electronically. Treasuries trade most heavily of all, with hundreds of billions of dollars changing hands each day.

Price transparency came late to bonds:

- **TRACE** (Trade Reporting and Compliance Engine), run by FINRA since 2002, collects and publishes trades in corporate and agency bonds within 15 minutes. Treasury trades have been reported to TRACE since 2017, and since March 2024 FINRA publishes individual trades in on-the-run notes and bonds at the end of each day (FINRA 2024).
- **EMMA** (Electronic Municipal Market Access), run by the MSRB, has published municipal trades and issuer documents free since 2009.

### Central clearing of Treasuries

After stress in the Treasury market in March 2020, the SEC adopted rules in 2023 requiring most trades in Treasuries to be centrally cleared, as futures and stocks already are. **Central clearing** puts a clearinghouse between buyer and seller, which reduces the risk that one firm's failure spreads. After a one-year extension, the compliance dates are December 31, 2026 for cash trades and June 30, 2027 for repurchase agreements (SEC 2026).

---

## V. How We Know

- Amounts outstanding come from SIFMA, which compiles data from the Treasury, the Federal Reserve, and data vendors; the Treasury publishes every auction result at TreasuryDirect.
- Trade prices and volumes are public through FINRA's TRACE data and the MSRB's EMMA.
- Studies of TRACE's start in 2002 found that trading costs for corporate bonds fell once trades were published, which supported extending transparency to other markets.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Bonds trade on an exchange like stocks." | Most trade over the counter through dealers and electronic platforms. |
| "Fannie Mae bonds are guaranteed by the US government." | Ginnie Mae securities are; Fannie Mae and Freddie Mac have no explicit guarantee. |
| "Individuals can't buy at Treasury auctions." | Anyone can bid noncompetitively through TreasuryDirect or a broker. |
| "Treasury interest is tax-free." | It is free of state and local tax, but taxed by the federal government. |
| "A Eurobond is a bond in euros." | A Eurobond is issued outside the country of its currency, in any currency. |
| "High yield means a better investment." | The higher yield pays for more default risk. |

---

## VII. Open Questions

- **Treasury market resilience.** The Treasury market seized up in March 2020. Whether central clearing and changes to bank capital rules will keep it working in the next crisis is not yet known.
- **Government debt levels.** US federal debt has grown fast. How much the market can absorb without higher rates is debated.
- **Electronic trading of bonds.** Many bonds still trade by phone. How far electronic and all-to-all trading will spread is open.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz fixed-income.bond-markets-and-issuers` to record how you did and schedule reviews.

1. [recall] What separates Treasury bills, notes and bonds?
   <details><summary>Answer</summary>

   Maturity: bills a year or less (sold at a discount, no coupon), notes 2 to 10 years, bonds 20 or 30 years. Notes and bonds pay interest every six months.
   </details>

2. [apply] A Treasury note is quoted at 101-08. What is the price of $10,000 face?
   <details><summary>Answer</summary>

   101 8/32 = 101.25% of face, so $10,125.
   </details>

3. [explain] How does a single-price auction treat a noncompetitive bidder?
   <details><summary>Answer</summary>

   The bid is filled in full (up to $10 million) at the same yield as all winning bidders: the highest yield accepted.
   </details>

4. [recall] Which carries the full faith and credit of the US: Ginnie Mae, Fannie Mae or Freddie Mac securities?
   <details><summary>Answer</summary>

   Ginnie Mae.
   </details>

5. [recall] What ratings divide investment grade from high yield?
   <details><summary>Answer</summary>

   BBB− (S&P) or Baa3 (Moody's) and above is investment grade; BB+ or Ba1 and below is high yield.
   </details>

6. [apply] A German company sells dollar bonds registered with the SEC to US investors. A Japanese company sells dollar bonds in London. Name each.
   <details><summary>Answer</summary>

   The first is a Yankee bond; the second is a Eurobond.
   </details>

7. [recall] Where are corporate bond trades and municipal bond trades made public?
   <details><summary>Answer</summary>

   Corporate bonds on FINRA's TRACE; municipal bonds on the MSRB's EMMA.
   </details>

8. [misconception] "Bonds are traded on the bond exchange, so I'll always see a live price." What is wrong?
   <details><summary>Answer</summary>

   Most bonds trade over the counter and many trade rarely. Prices are reported after trades, and a bond may not trade for days.
   </details>

---

## Key References

- **SIFMA (2026).** "Research Quarterly: Fixed Income – Outstanding, 2Q26." https://www.sifma.org/resources/research/statistics/research-quarterly-fixed-income-outstanding
- **TreasuryDirect (2026).** "Marketable Securities" and "Understanding Pricing and Interest Rates." US Department of the Treasury. https://www.treasurydirect.gov/marketable-securities/
- **CFA Institute (2026).** *Fixed-Income Issuance and Trading* and *Fixed-Income Markets for Corporate Issuers*. CFA Program Level I readings, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **FINRA (2024).** "FINRA Enhances Post-Trade Transparency in U.S. Treasury Securities Market." News release, March 28, 2024. https://www.finra.org/media-center/newsreleases/2024/finra-enhances-post-trade-transparency-us-treasury-securities-market
- **SEC (2026).** "Treasury Clearing Implementation." https://www.sec.gov/securities-topics/treasury-clearing-implementation
- **Bessembinder, H., Maxwell, W. and Venkataraman, K.** "Market Transparency, Liquidity Externalities, and Institutional Trading Costs in Corporate Bonds." *Journal of Financial Economics* 82(2), 251–288, 2006. https://doi.org/10.1016/j.jfineco.2005.10.002

---

## Glossary

| Term | Definition |
|------|------------|
| **Fixed income** | Bonds and other debt that pay set amounts on set dates. |
| **Full faith and credit** | The US government's promise to pay, backed by its power to tax and borrow. |
| **Treasury bill** | A Treasury security of a year or less, sold at a discount. |
| **Treasury note** | A Treasury security of 2 to 10 years with semiannual interest. |
| **Treasury bond** | A Treasury security of 20 or 30 years with semiannual interest. |
| **STRIPS** | Treasury interest and principal payments traded as separate zero-coupon bonds. |
| **Auction** | The way the Treasury sells new securities. |
| **Noncompetitive bid** | An auction bid that accepts the auction yield and is always filled. |
| **Primary dealer** | A dealer that trades with the New York Fed and must bid at Treasury auctions. |
| **Government-sponsored enterprise** | A private company created by Congress, such as Fannie Mae. |
| **Investment grade** | Bonds rated BBB−/Baa3 or higher. |
| **High yield** | Bonds rated BB+/Ba1 or lower; also called junk bonds. |
| **Rule 144A** | The SEC rule allowing resale of unregistered securities to large institutions. |
| **General obligation bond** | A municipal bond backed by the issuer's taxing power. |
| **Revenue bond** | A municipal bond backed by a project's income. |
| **Yankee bond** | A US dollar bond issued in the US by a foreign issuer. |
| **Eurobond** | A bond issued outside the country of its currency. |
| **Over the counter** | Trading through dealers rather than on an exchange. |
| **TRACE** | FINRA's system that collects and publishes bond trades. |
| **EMMA** | The MSRB's free website for municipal bond trades and documents. |
| **Central clearing** | A clearinghouse standing between buyer and seller. |
