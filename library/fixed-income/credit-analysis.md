---
type: concept-primer
title: Credit Risk and Credit Analysis
status: stable
node: fixed-income.credit-analysis
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/credit-analysis.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Credit Risk and Credit Analysis

A bond is a promise to pay, and a promise is only as good as the person who makes it. A US Treasury bond will almost certainly be paid; a bond from a highly indebted retailer may not be. Credit analysis is the work of judging how likely a borrower is to pay, and how much a lender would get back if it did not. It is what bond analysts at fund managers, banks, insurers and rating agencies do every day, and it uses the same financial statements and ratios as equity analysis, read with a lender's eye: the lender's upside is fixed, so the question is not how much the company could earn but how badly things could go. This primer explains what credit risk is, how ratings and spreads measure it, how analysts judge an issuer, why seniority and covenants matter, and how defaults rise and fall with the economy.

This primer teaches. It is not investment advice. Market figures are as of late 2026 and change every day.

Sister primers: [How Bonds Work](how-bonds-work.md), [Ratio Analysis](../equity-investing/ratio-analysis.md), [Financial Statements](../equity-investing/financial-statements.md), [Municipal Bonds](municipal-bonds.md)

---

## I. What Credit Risk Is

### Default and loss

**Credit risk** is the risk of losing money because a borrower does not pay as promised. It has two parts:

- The **probability of default** (PD): the chance that the borrower misses a payment or goes bankrupt over a period, usually a year.
- The **loss given default** (LGD): the share of the money lost if it does default. It equals 1 minus the **recovery rate**, the share eventually recovered.

Multiplied together, they give the **expected loss**:

> Expected loss = probability of default × loss given default

A bond with a 1% chance of default each year and a 40% recovery rate has an expected loss of 1% × 60% = 0.6% a year. If the bond yields 2.5% more than a Treasury, 0.6 points pay for the expected loss, and the rest pays the investor for bearing the uncertainty and for the bond being harder to sell.

Default does not always mean bankruptcy. It includes a missed coupon or principal payment, and a "distressed exchange" in which bondholders accept less than promised to avoid a bankruptcy.

### Losing money without a default

Most bondholders who lose money on credit never see a default. Two other risks cost them first:

- **Downgrade risk**: when a rating agency lowers a bond's rating, its price usually falls. Some investors, such as many insurers and funds, must sell bonds that fall below a rating limit, which can push prices down further.
- **Spread risk**: the extra yield investors demand for credit risk can widen for the whole market, as it does in a recession, even if a particular issuer is no weaker. Bond prices fall when spreads widen, just as they do when Treasury yields rise. A bond's sensitivity to its spread is its spread duration, close to its ordinary duration for most fixed-rate bonds.

---

## II. Credit Ratings

### The rating scale

A **credit rating** is a rating agency's opinion of a borrower's ability and willingness to pay a debt on time. The three largest agencies, S&P Global, Moody's and Fitch, rate most bonds sold in public markets. They rate both issuers and individual bonds, since two bonds from one issuer can rank differently.

| S&P and Fitch | Moody's | Meaning |
|---|---|---|
| AAA | Aaa | Highest quality, lowest credit risk |
| AA | Aa | Very strong |
| A | A | Strong, but more open to bad conditions |
| BBB | Baa | Adequate; lowest **investment grade** rating |
| BB | Ba | Speculative; first **high yield** rating |
| B | B | Highly speculative |
| CCC to C | Caa to C | Substantial risk to very high risk; near default |
| D | — | In default (Moody's uses C) |

Ratings from AA to CCC carry a plus or minus (S&P and Fitch) or a 1, 2 or 3 (Moody's). BBB− and Baa3 are the lowest investment grade ratings. Bonds below them are called high yield, speculative grade or "junk". The line matters because many investors, such as insurance companies, banks and some pension funds, may hold only investment grade bonds or must hold more capital against high yield ones.

Agencies also publish an **outlook** (positive, stable or negative) that shows the likely direction over one to two years, and put ratings on **watch** when a change may come soon, for example after a takeover is announced.

### How good are ratings?

Ratings rank risk well. In the agencies' default studies, which cover decades of data, lower-rated bonds have always defaulted more often than higher-rated ones, by large margins (S&P 2026). But ratings have limits:

- **They lag.** Agencies move slowly to avoid reversing themselves, so market prices often fall before a downgrade.
- **Issuers pay for them**, which creates a conflict of interest.
- **They can fail badly.** Before 2008, agencies gave AAA ratings to many mortgage securities that later suffered large losses. The Dodd-Frank Act of 2010 added SEC oversight of rating agencies and removed many references to ratings from federal rules.

A bond cut from investment grade to high yield is a **fallen angel**; one raised from high yield to investment grade is a rising star. Fallen angels often fall in price too far, because forced sellers outnumber buyers, and some investors specialize in buying them.

Professional investors use ratings as a starting point, not a conclusion. Most large bond managers have their own credit analysts who form their own view.

---

## III. Credit Spreads

### What the spread pays for

The **credit spread** is the extra yield a bond pays over a government bond with the same maturity (or, more precisely, its option-adjusted spread over the Treasury curve). It is the market's price for credit risk, and it pays for three things:

- The **expected loss** from defaults.
- A **risk premium** for the uncertainty: defaults come in waves in bad times, when investors can least bear losses.
- A **liquidity premium**, because most corporate bonds trade far less than Treasuries.

Studies find that the expected loss explains only a small part of investment grade spreads; most is the risk and liquidity premiums. This is the "credit spread puzzle" (Huang and Huang 2012).

On December 1, 2026, the option-adjusted spread of the ICE BofA US Corporate Index (investment grade) was 0.95 percentage point, and that of the ICE BofA US High Yield Index was 3.51 points (FRED 2026). Both were low by historical standards, which means investors were paid relatively little for credit risk.

### Spreads through the cycle

Spreads move with the economy, in what is called the **credit cycle**. When a recession looks likely, investors expect more defaults and demand more yield, so spreads widen and bond prices fall. The chart shows the high yield option-adjusted spread at some turning points (approximate, from FRED data):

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
  title "US high yield spread at turning points"
  x-axis ["Jun 07", "Dec 08", "Feb 16", "Mar 20", "Jul 22", "Dec 26"]
  y-axis "Spread (percentage points)" 0 --> 24
  bar [2.4, 21.8, 8.9, 10.9, 5.8, 3.5]
```

The blue bars show how the spread jumped from about 2.4 points before the 2008 financial crisis to almost 22 points at its worst, and from under 4 points to almost 11 in the first weeks of the 2020 pandemic. Spreads often widen before defaults rise, so they are watched as a warning sign for the economy.

---

## IV. Analyzing an Issuer

### The four Cs

Lenders have judged borrowers in the same way for a long time. The **four Cs of credit** organize the analysis:

- **Capacity**: can the borrower pay from the cash its business produces? This is the center of the analysis.
- **Collateral**: what assets back the debt, and what would they be worth if sold in a default?
- **Covenants**: what promises in the bond contract protect the lender?
- **Character**: how good, honest and reliable is management, and how has it treated lenders before? A management team that has used aggressive accounting or taken on debt to pay large dividends is a warning sign.

Analysts start with the industry: how stable demand is, how strong competition is, and how much capital the business needs. A utility with steady demand can carry much more debt than a chip maker whose sales can halve in a downturn. The same debt load can be safe in one industry and dangerous in another.

### Capacity: cash flow, coverage and leverage

Capacity is measured with ratios, compared with the issuer's past, its peers and the thresholds rating agencies publish for each rating level. The main ones are:

- **Interest coverage**: EBITDA (or EBIT) ÷ interest expense. How many times operating earnings cover interest.
- **Leverage ratio**: debt ÷ EBITDA. How many years of operating earnings it would take to repay the debt. Net leverage subtracts cash.
- **Funds from operations ÷ debt** and **free cash flow ÷ debt**: how much of the debt cash flow could repay each year.
- **Liquidity**: cash plus unused credit lines compared with debt coming due in the next year or two.

Example: a company has EBITDA of $500 million, interest expense of $100 million and debt of $2.0 billion. Its interest coverage is 5.0× and its leverage 4.0×, typical of a weak investment grade or strong high yield issuer. If a private equity firm buys it and doubles its debt to $4.0 billion at 7% interest, interest rises to $280 million: coverage falls to 1.8× and leverage rises to 8.0×. The same business is now a much weaker credit, and its old bonds would be downgraded and fall in price.

That is why takeovers, large share buybacks and debt-funded dividends are among the biggest risks to bondholders: they move value from lenders to shareholders. Statistical models such as Altman's Z-score (1968), which combines five ratios, and market-based models that treat a company's equity as an option on its assets (Merton 1974) are used alongside the ratios.

### Covenants

A **covenant** is a promise in the bond indenture or loan agreement. Covenants protect lenders by limiting what the issuer can do:

- **Affirmative covenants** require actions: pay on time, keep insurance, report financial statements.
- **Negative covenants** forbid or limit actions: taking on more debt, pledging assets to other lenders (a negative pledge), paying large dividends, or selling key assets.
- **Change of control** clauses let bondholders sell their bonds back, often at 101% of face value, if the company is taken over.

Loans often have **maintenance covenants**, tested every quarter: for example, leverage must stay below 5.0×. Breaking one gives the lenders the right to demand repayment, which usually leads to a renegotiation. Most high yield bonds have only **incurrence covenants**, tested only when the issuer takes an action such as borrowing more. Since the 2010s, many leveraged loans have also been "covenant-lite", with no maintenance tests, which gives lenders fewer early warnings.

---

## V. Seniority and Recovery

### Who is paid first

When a company defaults, its assets are not enough to pay everyone. The order in which claims are paid decides how much each lender recovers. In US bankruptcy, the **absolute priority rule** says that each class must be paid in full before the next class gets anything:

```mermaid
flowchart TD
    A[Secured debt: bank loans and secured bonds, backed by specific assets] --> B[Senior unsecured bonds]
    B --> C[Subordinated bonds]
    C --> D[Preferred shares]
    D --> E[Common shares: paid last, often get nothing]
```

- **Secured debt** has a claim on specific assets (collateral) and is paid from them first.
- **Senior unsecured** debt has a general claim on the company's other assets.
- **Subordinated debt** agrees in its contract to be paid only after senior debt.

In practice, recoveries differ widely by rank. Over many years of defaults, holders of first-lien loans have recovered much more on average (often more than half), senior unsecured bondholders about 35% to 40%, and subordinated bondholders less (Moody's default studies). Rating agencies often rate a company's secured debt a notch or two higher than its unsecured debt for this reason. Courts and negotiations sometimes give junior classes something before senior ones are paid in full, so the rule is a guide, not a guarantee.

### Structural subordination

The order also depends on which company in a group owes the debt. Many groups have a parent (holding) company that owns operating subsidiaries. The subsidiaries hold the assets and earn the cash.

If the parent issues bonds, its bondholders are paid only from what is left after each subsidiary pays its own lenders. Even a "senior" bond of the parent ranks behind every lender of the subsidiaries. This is **structural subordination**. Analysts read the group structure and look for guarantees from subsidiaries, which put the parent's bondholders on a level with the subsidiaries' own lenders.

---

## VI. High Yield and the Credit Cycle

### Analyzing high yield issuers

For an investment grade issuer, default is a distant risk, and the analysis focuses on whether the rating will hold. For a high yield issuer, default is a real possibility, so the analysis changes:

- **Liquidity and maturities** come first: can the company meet its interest and the debt that comes due, and can it refinance? Many defaults happen when a company cannot roll over maturing debt.
- **Recovery** matters as much as the chance of default: what would the business and its assets be worth in a bankruptcy, and where does this bond rank?
- **Equity-like analysis**: high yield bonds behave partly like shares. Their prices fall with bad company news, so analysts study the business much as an equity analyst would.

### Defaults through the cycle

The **default rate** is the share of issuers that default over a period, usually a year. For high yield issuers it rises sharply in recessions and falls in good times. Moody's global speculative-grade default rate averaged about 4.2% a year over the long run, and peaked above 13% in 2009. In October 2026, it was 4.3% globally and 5.2% in the United States, with forecasts of a slight fall by December (Moody's 2026). For investment grade issuers, defaults are rare in any year.

Because defaults cluster in bad times, credit risk cannot be fully diversified away. A portfolio of 500 high yield bonds still loses a lot in a recession. That is the main reason credit spreads are larger than expected losses, and why credit investors are paid for bearing it.

Investors can also trade credit risk directly with credit default swaps, which pay out if an issuer defaults (see the derivatives shelf).

---

## VII. How We Know

- Rating agencies publish yearly default and transition studies covering decades of data, which show how often each rating defaulted and how ratings changed. These are the main evidence that ratings rank risk.
- Recovery rates come from studies of bond and loan prices after defaults and of how bankruptcies were settled.
- Spreads are observed every day in bond prices, and indexes such as ICE BofA's publish them, with history available from the Federal Reserve Bank of St. Louis (FRED).
- Academic studies test which ratios and models predict default, from Altman (1968) to models based on market prices, and find that combining accounting and market data works best.

---

## VIII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A AAA rating means no risk." | It means the lowest credit risk in the agency's opinion. AAA mortgage securities suffered large losses in 2008, and all bonds still have interest rate risk. |
| "Credit losses only happen when a company defaults." | Downgrades and wider spreads cut prices long before, and often without, a default. |
| "The credit spread is the expected loss." | Expected loss is only part of it. Most of an investment grade spread pays for risk and illiquidity. |
| "A senior bond of a holding company ranks first." | It ranks behind all lenders of the operating subsidiaries (structural subordination) unless the subsidiaries guarantee it. |
| "High yield bonds are just bonds with higher coupons." | They behave partly like shares, and their analysis focuses on liquidity, refinancing and recovery. |
| "A diversified high yield portfolio has no default risk." | Defaults cluster in recessions, so diversification reduces but cannot remove credit losses. |

---

## IX. Open Questions

- **Private credit.** Since 2015, lending to mid-sized companies by private funds has grown to well over a trillion dollars. These loans are not traded or publicly rated, so how risky they are, and how they will perform in a serious recession, is debated.
- **Low spreads.** Late-2026 spreads were near their lowest in decades. Whether that reflects stronger companies or investors underpricing risk is argued.
- **Liability management.** More troubled companies now swap debt with some lenders on better terms than others, weakening the protection that seniority and covenants were meant to give. How courts and contracts will respond is still unsettled.
- **Rating agency conflicts.** Whether the issuer-pays model should be replaced, and how, has been debated since 2008 without a clear answer.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz fixed-income.credit-analysis` to record how you did and schedule reviews.

1. [recall] What two parts make up expected credit loss?
   <details><summary>Answer</summary>

   The probability of default and the loss given default (1 minus the recovery rate). Expected loss is their product.
   </details>

2. [apply] A bond has a 3% annual probability of default and a 30% recovery rate. What is its expected loss each year?
   <details><summary>Answer</summary>

   3% × (1 − 0.30) = 3% × 0.70 = 2.1% a year.
   </details>

3. [recall] What is the lowest investment grade rating at S&P and at Moody's?
   <details><summary>Answer</summary>

   BBB− at S&P (and Fitch); Baa3 at Moody's.
   </details>

4. [explain] Why is the credit spread usually larger than the expected loss?
   <details><summary>Answer</summary>

   It also pays a risk premium, because defaults cluster in bad times, and a liquidity premium, because corporate bonds are harder to sell than Treasuries.
   </details>

5. [apply] A company has EBITDA of $300 million, interest of $60 million and debt of $1.5 billion. What are its interest coverage and leverage?
   <details><summary>Answer</summary>

   Coverage: $300 ÷ $60 = 5.0×. Leverage: $1,500 ÷ $300 = 5.0×.
   </details>

6. [explain] What is the difference between a maintenance and an incurrence covenant?
   <details><summary>Answer</summary>

   A maintenance covenant is tested regularly (often each quarter) whatever the issuer does. An incurrence covenant is tested only when the issuer takes an action, such as borrowing more.
   </details>

7. [recall] In what order are secured debt, subordinated debt, common shares and senior unsecured debt paid in a bankruptcy?
   <details><summary>Answer</summary>

   Secured debt, then senior unsecured debt, then subordinated debt, then (after preferred shares) common shares.
   </details>

8. [misconception] "I own a senior bond of the parent company, so I rank first in any default." What is wrong?
   <details><summary>Answer</summary>

   The parent's bondholders are paid only after the subsidiaries pay their own lenders (structural subordination), unless the subsidiaries guarantee the bond.
   </details>

---

## Key References

- **S&P Global Ratings (2026).** *Default, Transition, and Recovery: Annual Global Corporate Default and Rating Transition Study.* https://www.spglobal.com/ratings/en/research-insights/
- **Moody's (2026).** Monthly default report, October 2026, as summarized by First Trust Advisors, November 24, 2026. https://www.ftportfolios.com/Blogs/InvestBlog/2026/11/24/factoid---tuesday,-november-24,-2026
- **FRED (2026).** ICE BofA US Corporate Index and US High Yield Index option-adjusted spreads (BAMLC0A0CM, BAMLH0A0HYM2). Federal Reserve Bank of St. Louis. https://fred.stlouisfed.org/series/BAMLH0A0HYM2
- **CFA Institute (2026).** CFA Program curriculum, Fixed Income: "Credit Risk" and "Credit Analysis for Corporate Issuers". https://www.cfainstitute.org/programs/cfa-program
- **Altman, E. I. (1968).** "Financial Ratios, Discriminant Analysis and the Prediction of Corporate Bankruptcy." *Journal of Finance* 23(4): 589–609. https://doi.org/10.1111/j.1540-6261.1968.tb00843.x
- **Merton, R. C. (1974).** "On the Pricing of Corporate Debt: The Risk Structure of Interest Rates." *Journal of Finance* 29(2): 449–470. https://doi.org/10.1111/j.1540-6261.1974.tb03058.x
- **Huang, J.-Z., and M. Huang (2012).** "How Much of the Corporate-Treasury Yield Spread Is Due to Credit Risk?" *Review of Asset Pricing Studies* 2(2): 153–202. https://doi.org/10.1093/rapstu/ras011

---

## Glossary

| Term | Definition |
|------|------------|
| **Credit risk** | The risk of loss because a borrower does not pay as promised. |
| **Probability of default** | The chance a borrower defaults over a period, usually a year. |
| **Loss given default** | The share of the money lost if a default happens; 1 minus the recovery rate. |
| **Recovery rate** | The share of the money owed that lenders get back after a default. |
| **Expected loss** | Probability of default × loss given default. |
| **Downgrade risk** | The risk that a rating cut lowers a bond's price. |
| **Credit rating** | An agency's opinion of a borrower's ability and willingness to pay on time. |
| **Investment grade** | Rated BBB− (Baa3) or higher. |
| **High yield** | Rated below BBB− (Baa3); also called speculative grade or junk. |
| **Fallen angel** | A bond cut from investment grade to high yield. |
| **Credit spread** | The extra yield a bond pays over a government bond of the same maturity. |
| **Credit cycle** | The swing of spreads, lending and defaults between good and bad times. |
| **Four Cs of credit** | Capacity, collateral, covenants and character. |
| **Interest coverage** | EBITDA or EBIT divided by interest expense. |
| **Leverage ratio** | Debt divided by EBITDA. |
| **Covenant** | A promise in a bond or loan contract that limits or requires the issuer's actions. |
| **Maintenance covenant** | A covenant tested regularly whatever the issuer does. |
| **Incurrence covenant** | A covenant tested only when the issuer takes an action such as borrowing. |
| **Absolute priority rule** | The rule that each class of claims is paid in full before the next gets anything. |
| **Secured debt** | Debt backed by a claim on specific assets. |
| **Subordinated debt** | Debt that agrees to be paid only after senior debt. |
| **Structural subordination** | The lower rank of a holding company's debt against its subsidiaries' lenders. |
| **Default rate** | The share of issuers that default over a period. |
