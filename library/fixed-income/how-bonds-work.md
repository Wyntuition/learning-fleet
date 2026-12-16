---
type: concept-primer
title: How Bonds Work
status: stable
node: fixed-income.how-bonds-work
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/how-bonds-work.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# How Bonds Work

A bond is a loan that you can buy and sell. Governments, companies and cities borrow by selling bonds, and investors lend to them by buying the bonds. The bond market is where most of the world's long-term borrowing happens, and it is bigger than the stock market: at the end of 2025, bonds outstanding came to about $161 trillion worldwide and $61 trillion in the United States (SIFMA 2026). This primer explains what a bond is, what the contract says, the main kinds of bonds, why bond prices move against interest rates, how yields and credit ratings work, and what risks a bondholder takes.

This primer teaches. It is not investment advice. Examples use US markets and US rules.

Sister primers: [How Stock Markets Work](../equity-investing/how-stock-markets-work.md), [Return, Risk and the Time Value of Money](../equity-investing/return-and-risk.md), [Personal Finance](../society/personal-finance.md), [What Derivatives Are](../derivatives/what-derivatives-are.md), [How Securities Are Regulated](../securities-practice/securities-regulation.md), [Institutional Investors and Liability-Driven Investing](../portfolio-management/institutional-investors.md), [Mortgage-Backed and Asset-Backed Securities](securitized-products.md), [Managing Bond Portfolios](bond-portfolios.md), [Duration, Convexity and Interest Rate Risk](interest-rate-risk.md), [Credit Risk and Credit Analysis](credit-analysis.md), [Municipal Bonds](municipal-bonds.md), [How Investments Are Taxed](../securities-practice/investment-taxation.md), [Funds, Annuities and Other Packaged Products](../securities-practice/packaged-products.md), [Capital Market Expectations](../portfolio-management/capital-market-expectations.md), [Bond Markets and Issuers](bond-markets-and-issuers.md), [Money Markets and Short-Term Debt](money-markets.md), [The Yield Curve and Interest Rates](yield-curve.md), [Swaps](../derivatives/swaps.md), [Cost of Capital](../equity-investing/cost-of-capital.md), [Bond Prices and Yields](bond-pricing-and-yield.md)

---

## I. What a Bond Is

### A loan you can trade

A **bond** is a security that records a loan. The **issuer** is the borrower: a government, an agency, a company or a city. The investor who buys the bond is the lender (CFA Institute 2026a).

Every plain bond has three numbers:

- The **par value** (also face value): the amount the issuer will pay back. For most US corporate and municipal bonds it is $1,000 per bond.
- The **coupon**: the interest the issuer pays each year, stated as a percentage of par. A 5% coupon on a $1,000 bond pays $50 a year.
- The **maturity**: the date on which the issuer pays back the par value and the bond ends.

The name "coupon" comes from paper bonds, which had small coupons that the holder cut off and handed in to collect each interest payment.

### Cash flows known in advance

For a plain bond, you know every payment before you buy. You receive the coupons on fixed dates, and at maturity you receive the last coupon and the **principal** (the par value). Most US bonds pay coupons **semiannually**: a 5% bond pays $25 every six months.

```mermaid
flowchart TD
  A["Day 1: investor pays the price, about $1,000"] --> B["Every 6 months: issuer pays $25 coupon"]
  B --> C["Years 1 to 10: 20 coupons in all"]
  C --> D["Maturity: issuer pays $1,000 principal"]
  D --> E["The bond ends"]
```

This is why bonds are called **fixed income**. The payments are fixed. What is not fixed is whether the issuer will pay them, and what the bond will be worth if you sell before maturity. Both are explained below.

### Debt and equity

A bond and a share are both ways to put money into a company, but they give very different rights (CFA Institute 2026a):

| | Bond (debt) | Share (equity) |
|---|---|---|
| What you are | A **creditor**: a lender | An owner |
| What you get | A **fixed claim**: the coupons and the par value, no more | A residual claim: whatever is left after everyone else is paid |
| Upside | Limited to the promised payments | Open, if the company grows |
| If the company fails | Paid before shareholders | Paid last, often nothing |
| Vote | Usually none | Votes on directors and big decisions |
| End date | Maturity | None |

Because bondholders are paid first and are promised fixed amounts, bonds from the same company are less risky than its shares, and they are expected to return less.

---

## II. The Contract

### Indenture, covenants and trustee

The terms of a bond are written in a legal contract called the **indenture**. It states the par value, coupon, payment dates, maturity, any options, and what happens if the issuer does not pay (Fabozzi 2021).

A **covenant** is a promise in the indenture that protects lenders:

- Affirmative covenants say what the issuer must do: pay on time, keep insurance, send financial reports.
- Negative covenants say what the issuer must not do: borrow more than a limit, sell key assets, or pay out too much to shareholders.

Thousands of investors may own one bond issue, so they cannot each watch the issuer. A **trustee**, usually a bank, acts for all the bondholders and enforces the indenture. In the US, the Trust Indenture Act of 1939 requires a qualified trustee for most corporate bonds sold to the public.

### Seniority: who is paid first

If an issuer defaults and goes bankrupt, its debts are paid in order of priority. The order is set by the indenture and by bankruptcy law (CFA Institute 2026b):

```mermaid
flowchart TD
  A["Secured bonds: paid first from the pledged assets"] --> B["Senior unsecured bonds"]
  B --> C["Subordinated bonds"]
  C --> D["Preferred shares"]
  D --> E["Common shares: paid last"]
```

- A **secured bond** is backed by specific assets, such as buildings or equipment (a mortgage bond or an equipment trust certificate). If the issuer fails, the holders have a claim on those assets.
- A **senior unsecured** bond (a debenture) is backed only by the issuer's general promise to pay. It ranks ahead of junior debt.
- A **subordinated** bond ranks behind senior debt. It is paid only after senior lenders are paid in full, so it pays a higher coupon.

The higher a bond ranks, the more of its money investors usually recover after a default, and the lower its yield.

---

## III. Kinds of Bonds

### Fixed, floating and zero coupons

Coupons come in three main forms:

- **Fixed-rate**: the same coupon for the whole life of the bond. Most bonds are like this.
- A **floating-rate note** pays a coupon that resets, usually every quarter, to a reference rate plus a fixed margin. In the US the main reference rate is now **SOFR**, the Secured Overnight Financing Rate, which is based on overnight loans backed by Treasuries. SOFR replaced USD LIBOR, which ended on 30 June 2023. A floater's price stays close to par because its coupon follows market rates.
- A **zero-coupon bond** pays no coupons. It is sold at a deep discount to par, and the whole return is the difference between the price and par. A $1,000 zero-coupon bond due in 10 years, priced to yield 5% a year, costs $1,000 ÷ 1.05^10 = $613.91 today.

### Bonds with options

Some bonds give one side a choice, called an embedded option (Fabozzi 2021):

- A **callable bond** lets the issuer repay early, at a set call price, after a set date. Issuers call bonds when rates fall, so they can borrow again more cheaply. This is bad for the investor, who gets the money back just when they can only reinvest at lower rates. To make up for this, callable bonds pay a higher yield than similar bonds without a call.
- A **putable bond** lets the investor sell the bond back to the issuer at a set price on set dates. This protects the investor if rates rise or the issuer weakens, so putable bonds pay a lower yield.
- A **convertible bond** lets the investor swap the bond for a set number of the issuer's shares. The investor gets bond protection plus some of the upside of the shares, so convertibles pay a lower coupon.
- A **sinking fund** requires the issuer to repay part of the issue each year, often by calling or buying back some bonds. It lowers the risk that the issuer cannot repay everything at once, but an investor's bond may be retired early.

### Inflation-linked bonds

Inflation slowly eats the value of fixed payments. **TIPS** (Treasury Inflation-Protected Securities), first sold by the US Treasury in 1997, solve this. The principal of a TIPS rises with the Consumer Price Index, and the fixed coupon rate is paid on the adjusted principal, so the coupons rise with inflation too. At maturity the investor receives the adjusted principal or the original par, whichever is higher (TreasuryDirect 2026). A TIPS yield is a real yield: a return above inflation.

---

## IV. Price and Yield

### Quoting prices: premium and discount

Bond prices are quoted as a percentage of par. A price of 98.50 means 98.50% of par, or $985 for a $1,000 bond. A bond priced above par trades at a **premium**. A bond priced below par trades at a **discount**.

A bond's price can move away from par after it is issued, because market interest rates change while the bond's coupon stays the same.

### Why prices fall when rates rise

A bond's price is the present value of its cash flows, discounted at the return the market now demands for that bond. That return is the bond's **yield**.

**Worked example.** A bond pays a 5% coupon once a year and matures in 10 years. When it is issued, similar bonds yield 5%, so it sells at par, $1,000. Then market yields rise to 6%. New bonds now pay $60 a year. Nobody will pay $1,000 for a bond that pays only $50, so its price must fall until a buyer earns 6% overall. That price is $926.40: the $50 coupons plus the gain of $73.60 at maturity give a 6% yield. If yields instead fall to 4%, the bond's $50 coupons are worth more than new bonds' $40, and its price rises to $1,081.11.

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
  title "Price of a 10-year 5% bond"
  x-axis "Market yield (%)" ["2", "3", "4", "5", "6", "7", "8"]
  y-axis "Price ($)" 700 --> 1300
  line [1269, 1171, 1081, 1000, 926, 860, 799]
```

The line slopes down: price and yield always move in opposite directions. The line is also slightly curved, so a fall in yields raises the price by more than the same rise in yields lowers it. This curve is called convexity, explained in the Interest Rate Risk primer.

The risk that a bond's price falls because market rates rise is **interest rate risk**. It matters only if you sell before maturity. If you hold to maturity and the issuer pays, you receive exactly the promised cash flows.

### Current yield and yield to maturity

Two yields describe the return on a bond (CFA Institute 2026c):

- The **current yield** is the yearly coupon divided by the price. For the bond above at $926.40: $50 ÷ $926.40 = 5.40%. It ignores the gain or loss at maturity.
- The **yield to maturity** (YTM) is the single discount rate that makes the present value of all the cash flows equal to the price. It is the return you earn if you buy at today's price, hold to maturity, receive every payment, and reinvest the coupons at the same rate. For the bond at $926.40, the YTM is 6.00%: higher than the current yield, because it counts the $73.60 gain.

For a discount bond, YTM is above the current yield, which is above the coupon rate. For a premium bond, it is the other way round. Professionals quote bonds by YTM, because it lets bonds with different coupons and maturities be compared.

### Longer bonds move more

Not all bonds react to rates the same way. A longer maturity means more of the cash flows are far in the future, where discounting has a bigger effect. If yields rise from 5% to 6%, 5% annual-coupon bonds lose:

| Maturity | Price at 5% | Price at 6% | Change |
|---|---|---|---|
| 2 years | $1,000.00 | $981.67 | −1.8% |
| 10 years | $1,000.00 | $926.40 | −7.4% |
| 30 years | $1,000.00 | $862.35 | −13.8% |

A lower coupon also makes a bond more sensitive, because more of its value comes from the distant principal. A zero-coupon bond is the most sensitive bond for its maturity.

**Duration** puts this in one number: the approximate percentage change in price for a 1 percentage point change in yield. The 10-year bond above has a duration (modified duration) of about 7.7, so a 1 point rise in yield lowers its price by about 7.7%. The 2-year bond's duration is about 1.9, and the 30-year bond's is about 15.4. Duration is the main tool for measuring and managing interest rate risk.

---

## V. Credit

### Default and credit ratings

**Default** is when an issuer misses a payment of interest or principal or breaks the indenture in a way that lets bondholders demand their money. The risk that this happens is credit risk.

A **credit rating** is an opinion on how likely an issuer is to default, from a credit rating agency. The three largest are S&P Global Ratings, Moody's and Fitch. In the US, agencies whose ratings may be used in rules are registered with the SEC as nationally recognized statistical rating organizations (SEC 2025).

| S&P and Fitch | Moody's | Class |
|---|---|---|
| AAA | Aaa | Investment grade: highest quality |
| AA | Aa | Investment grade |
| A | A | Investment grade |
| BBB | Baa | Investment grade: lowest step (BBB− or Baa3) |
| BB | Ba | High yield |
| B | B | High yield |
| CCC and below | Caa and below | High yield: close to default or in default |

A bond rated BBB− (Baa3) or higher is **investment grade**. A bond rated below that is **high yield**, also called speculative grade or "junk". Many pension funds and insurers may hold only investment-grade bonds, so a fall from BBB− to BB+ (a "fallen angel") can force sales. Over many decades, high-yield issuers have defaulted far more often than investment-grade issuers (S&P Global Ratings 2025).

A rating is an opinion, not a guarantee. Ratings can change, and agencies have been wrong, most famously on mortgage-backed securities before 2008.

### Credit spreads

Investors demand more yield for more credit risk. The **credit spread** is the difference between a bond's yield and the yield on a government bond with the same maturity. US Treasuries are the usual benchmark because the market treats them as free of default risk.

**Example.** A 10-year Treasury yields 4.2%. A 10-year A-rated corporate bond yields 5.1%. Its credit spread is 0.9 percentage points, often written as 90 basis points (1 basis point = 0.01%). A B-rated bond of the same maturity might yield 7.5%, a spread of 330 basis points.

Spreads widen when investors fear a recession, because defaults become more likely, and narrow when the economy is strong. A wider spread lowers a corporate bond's price even if Treasury yields do not change.

---

## VI. Other Risks

### Inflation, reinvestment, call and liquidity risk

Besides interest rate risk and credit risk, a bondholder faces other risks (FINRA 2026):

- **Inflation risk**: inflation lowers the buying power of fixed payments. A 4% bond earns nothing in real terms if inflation is 4%. TIPS reduce this risk.
- **Reinvestment risk**: when rates fall, coupons and repaid principal must be reinvested at lower rates. It is the mirror image of interest rate risk: falling rates raise bond prices but lower reinvestment income.
- Call risk: a callable bond may be repaid early when rates fall, which is a form of reinvestment risk.
- **Liquidity risk**: some bonds trade rarely, so selling quickly may mean accepting a lower price. Most corporate and municipal bonds trade far less often than shares.

---

## VII. The Bond Market

### How bonds trade

Most shares trade on exchanges. Most bonds do not. They trade **over-the-counter**: dealers (mostly large banks and broker-dealers) buy and sell from their own inventory and quote prices to clients, by phone or more and more on electronic platforms. There are far more bond issues than share issues, because one company may have dozens of different bonds outstanding, and most of them trade rarely.

To make prices visible, FINRA runs **TRACE** (Trade Reporting and Compliance Engine). Since 2002, dealers must report trades in US corporate bonds to TRACE, and since 2006 almost all of these trade prices have been published to the public. Municipal bond trades are reported to the MSRB and shown on its EMMA website.

### Who issues bonds

The main US issuers are (SIFMA 2026):

- The US Treasury. **Treasury** securities are bills (one year or less), notes (2 to 10 years) and bonds (20 and 30 years), plus TIPS. They are backed by the full faith and credit of the US government. Treasuries are the largest and most liquid part of the US bond market and the benchmark for all other yields.
- Federal agencies and government-sponsored enterprises, such as Fannie Mae and Freddie Mac, which also issue mortgage-backed securities.
- States, cities and their agencies. A **municipal bond** pays for roads, schools and water systems. Interest on most municipal bonds is free of federal income tax.
- Companies. A **corporate bond** pays for factories, acquisitions and refinancing. Corporate bonds pay more than Treasuries because of credit risk.

### Why investors hold bonds

Bonds play three roles in a portfolio (Fabozzi 2021):

1. **Income**: steady, known coupon payments, which suit retirees and institutions such as pension funds and insurers that must pay known amounts in the future.
2. Stability: high-quality bonds usually move much less than shares.
3. Diversification: in many recessions, high-quality government bonds rose while shares fell. This is not guaranteed. In 2022, rapid rate rises made both shares and bonds fall sharply.

---

## VIII. How We Know

Bond prices come from arithmetic: once you know the cash flows and the yield, the price is a present value calculation that anyone can check. The other facts come from data:

- Trade prices: TRACE and EMMA publish US corporate and municipal bond trades, so researchers can study prices and liquidity.
- Market size: SIFMA and the Federal Reserve collect how much debt is outstanding by type of issuer.
- Default rates: the rating agencies publish yearly studies that follow every rated issuer over time and count how many default in each rating class. These studies are how we know that ratings rank default risk well, even when the exact level is wrong.
- The limits: corporate bonds trade rarely, so a quoted price may be stale. Many bond prices in fund reports are estimates from pricing services, not trades.

---

## IX. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Bonds are safe, so their prices cannot fall." | Bond prices fall when rates rise or credit weakens. In 2022, long-term Treasuries fell by more than 25%. |
| "A higher coupon always means a better bond." | A high coupon usually pays for higher credit risk or a call. Compare yields to maturity and risk, not coupons. |
| "If rates rise, I lose money on my bond even if I hold it to maturity." | If the issuer pays, a held-to-maturity bond pays exactly what was promised. The loss is in market value and in the chance to earn the new, higher rates. |
| "A rating is a guarantee." | A rating is an opinion on default risk. It can change, and agencies have been wrong. |
| "Bondholders own part of the company." | Bondholders are lenders. They have a fixed claim and usually no vote. |
| "Current yield is the return I will earn." | Current yield ignores the gain or loss at maturity. Yield to maturity includes it. |

---

## X. Open Questions

- **Bond market liquidity.** Since 2008, banks hold smaller bond inventories. Whether corporate bond markets can absorb large sales in a crisis, as in March 2020 when the Federal Reserve had to step in, is debated.
- **The rating agency model.** Issuers pay for their own ratings, which creates a conflict of interest. No replacement has won wide support.
- **Treasury market structure.** The SEC's 2023 rule moves most Treasury trades to central clearing, with deadlines in 2026 and 2027. How it will change the world's main safe asset market is not yet known.
- **Bonds as a hedge.** Whether high-quality bonds will again rise when shares fall, as they did for much of 2000–2020, depends on inflation, which made both fall together in 2022.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz fixed-income.how-bonds-work` to record how you did and schedule reviews.

1. [recall] What are the three numbers that describe a plain bond?
   <details><summary>Answer</summary>

   Par value (the amount repaid), coupon (the yearly interest as a percentage of par) and maturity (the date the par value is repaid).
   </details>

2. [apply] A $1,000 bond has a 6% coupon paid semiannually. How much is each payment?
   <details><summary>Answer</summary>

   $1,000 × 6% = $60 a year, paid as two $30 payments.
   </details>

3. [explain] Why does a bond's price fall when market interest rates rise?
   <details><summary>Answer</summary>

   Its coupon is fixed. New bonds pay more, so the old bond's price must fall until a buyer earns the new market yield. In math terms, its fixed cash flows are discounted at a higher rate.
   </details>

4. [apply] A bond pays a $50 coupon and trades at $1,100. What is its current yield, and is its yield to maturity higher or lower?
   <details><summary>Answer</summary>

   Current yield = 50 ÷ 1,100 = 4.55%. It is a premium bond, so the yield to maturity is lower than the current yield, because the holder loses $100 at maturity.
   </details>

5. [apply] Rates rise by 1 percentage point. Which falls most: a 2-year bond, a 10-year bond, or a 10-year zero-coupon bond?
   <details><summary>Answer</summary>

   The 10-year zero-coupon bond. Longer maturity and lower coupon both increase price sensitivity (duration).
   </details>

6. [recall] What is the lowest investment-grade rating at S&P and at Moody's?
   <details><summary>Answer</summary>

   BBB− at S&P (and Fitch); Baa3 at Moody's.
   </details>

7. [explain] Why do callable bonds pay a higher yield than similar non-callable bonds?
   <details><summary>Answer</summary>

   The issuer will call the bond when rates fall, so the investor loses the high coupon just when reinvestment rates are low. The higher yield pays the investor for giving the issuer this option.
   </details>

8. [misconception] "Bonds are fixed income, so their value cannot go down." What is wrong?
   <details><summary>Answer</summary>

   The payments are fixed, but the market price changes with interest rates and credit quality. Bonds can and do lose value, as in 2022.
   </details>

---

## Key References

- **CFA Institute (2026a).** *Fixed-Income Instrument Features*. CFA Program Level I reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **CFA Institute (2026b).** *Fixed-Income Cash Flows and Types*. CFA Program Level I reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **CFA Institute (2026c).** *Fixed-Income Bond Valuation: Prices and Yields*. CFA Program Level I reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **Fabozzi, F.** *Bond Markets, Analysis, and Strategies*, 10th ed. Pearson, 2021.
- **SIFMA.** *2026 Capital Markets Fact Book*. 2026. https://www.sifma.org/research/reports/fact-book
- **FINRA.** "Bonds: Smart Bond Investing" and Series 7 content outline. https://www.finra.org/investors/investing/investment-products/bonds
- **TreasuryDirect.** "Treasury Inflation-Protected Securities (TIPS)." US Department of the Treasury. https://www.treasurydirect.gov/marketable-securities/tips/
- **S&P Global Ratings.** *Annual Global Corporate Default and Rating Transition Study*, 2025. https://www.spglobal.com/ratings/
- **US SEC.** "Office of Credit Ratings" and Investor.gov "Bonds." https://www.investor.gov/introduction-investing/investing-basics/investment-products/bonds-or-fixed-income-products/bonds

---

## Glossary

| Term | Definition |
|------|------------|
| **Bond** | A security that records a loan from the investor to the issuer. |
| **Issuer** | The borrower that sells a bond. |
| **Par value** | The amount repaid at maturity; usually $1,000 per bond. |
| **Coupon** | The yearly interest, as a percentage of par. |
| **Maturity** | The date the par value is repaid and the bond ends. |
| **Indenture** | The legal contract that sets a bond's terms. |
| **Covenant** | A promise in the indenture that protects lenders. |
| **Trustee** | A firm, usually a bank, that enforces the indenture for bondholders. |
| **Secured bond** | A bond backed by specific assets. |
| **Subordinated** | Debt that is paid only after senior debt. |
| **Floating-rate note** | A bond whose coupon resets to a reference rate plus a margin. |
| **SOFR** | Secured Overnight Financing Rate, the main US reference rate since LIBOR ended. |
| **Zero-coupon bond** | A bond that pays no coupons and sells at a discount to par. |
| **Callable bond** | A bond the issuer may repay early. |
| **Putable bond** | A bond the investor may sell back to the issuer early. |
| **Convertible bond** | A bond the investor may exchange for shares. |
| **Premium / discount** | A price above / below par. |
| **Yield to maturity** | The discount rate that makes the present value of a bond's cash flows equal its price. |
| **Current yield** | Yearly coupon ÷ price. |
| **Duration** | The approximate % price change for a 1 point change in yield. |
| **Credit rating** | An agency's opinion of default risk. |
| **Investment grade** | Rated BBB− / Baa3 or higher. |
| **High yield** | Rated below investment grade; also called speculative grade or junk. |
| **Credit spread** | A bond's yield minus the yield on a government bond of the same maturity. |
| **TRACE** | FINRA's system that reports and publishes US corporate bond trades. |
