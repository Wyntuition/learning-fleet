---
type: concept-primer
title: Money Markets and Short-Term Debt
status: stable
node: fixed-income.money-markets
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/money-markets.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Money Markets and Short-Term Debt

Every day, companies, banks, governments and funds need to park spare cash for a few days or borrow it for a few weeks. The money market is where that happens. Its instruments, such as Treasury bills, commercial paper, certificates of deposit and repurchase agreements, mature in a year or less, carry little credit or rate risk, and can be turned into cash quickly. The rates set here are the ones the Federal Reserve targets, and money market funds, which held about $8.1 trillion in December 2026 (ICI 2026), are where many households and companies keep their cash. This primer explains the main instruments, how their yields are quoted, how the Fed steers short-term rates, and how money market funds work and why they have been reformed.

This primer teaches. It is not investment advice. Money market funds are not bank deposits and can lose value.

Sister primers: [How Bonds Work](how-bonds-work.md), [Bond Markets and Issuers](bond-markets-and-issuers.md), [The Yield Curve and Interest Rates](yield-curve.md)

---

## I. What Money Markets Are

### Cash that must stay safe

The **money market** is the market for debt that matures in a year or less. Its users care most about getting their money back and having it available when needed, its **liquidity**, and less about earning a high return. A treasurer who must pay wages on Friday cannot risk a fall in value on Thursday.

| Instrument | Issuer | Typical term | Secured? | Main risk |
|---|---|---|---|---|
| Treasury bill | US Treasury | 4 to 52 weeks | No, but full faith and credit | Almost none |
| Commercial paper | Large companies and banks | 1 to 270 days, mostly under 30 | No | Issuer default |
| Certificate of deposit | Banks | Weeks to a year or more | No; small CDs FDIC insured | Bank failure above insured limit |
| Repurchase agreement | Dealers, banks, funds | Overnight to weeks | Yes, by securities | Collateral value and counterparty |
| Federal funds | Banks | Overnight | No | Bank default |

---

## II. Instruments

### Treasury bills and their yields

Treasury bills pay no coupon. They are sold at a discount to face value, and the investor's return is the difference. Bills are quoted on a **discount yield** (also called the bank discount yield), an old convention that divides the discount by face value and uses a 360-day year:

- Discount yield = (face − price) ÷ face × 360 ÷ days to maturity.

That understates the true return, because the investor pays the price, not face value, and a year has 365 days. The **bond-equivalent yield** (the Treasury calls it the investment rate) corrects both:

- Bond-equivalent yield = (face − price) ÷ price × 365 ÷ days to maturity.

Worked example: a 26-week (182-day) bill with $10,000 face sells for $9,780. The discount is $220.

- Discount yield = 220 ÷ 10,000 × 360 ÷ 182 = 4.35%.
- Bond-equivalent yield = 220 ÷ 9,780 × 365 ÷ 182 = 4.51%.

Compare money market instruments on the same basis; the bond-equivalent yield can be compared with bond yields.

### Commercial paper

**Commercial paper** is short-term, unsecured debt issued by large companies, banks and finance companies to fund inventory, payroll and other short-term needs. Most of it matures in under 30 days. Paper that matures in 270 days or less and funds current operations is exempt from SEC registration under section 3(a)(3) of the Securities Act of 1933, which is why issuers keep within that limit.

Because commercial paper is unsecured, only strong companies can issue it cheaply. Issuers usually keep bank credit lines to repay paper if they cannot roll it over, and rating agencies give short-term ratings such as A-1 or P-1 to the best.

### Certificates of deposit

A **certificate of deposit** (CD) is a bank deposit for a fixed term at a fixed rate. Withdrawing early usually costs a penalty. **FDIC insurance** covers deposits, including CDs, up to $250,000 per depositor, per insured bank, per ownership category. Large negotiable CDs, often $1 million or more, can be sold to other investors before maturity and trade in the money market.

Brokered CDs, bought through a broker-dealer, are issued by banks and keep FDIC coverage, but if sold before maturity their price moves with rates, like a bond's.

### Other short-term instruments

A few other instruments complete the picture:

- Agency discount notes: short-term debt of the Federal Home Loan Banks, Fannie Mae and Freddie Mac, sold at a discount like T-bills, yielding a little more.
- Eurodollar deposits: US dollar deposits held in banks outside the United States, including foreign branches of US banks. They are not FDIC insured.
- Bankers' acceptances: short-term drafts guaranteed by a bank, used to finance imports and exports. Once common, they are now a small market.
- Municipal notes: short-term borrowing by states and cities ahead of expected tax or bond revenue, such as tax anticipation notes and bond anticipation notes. Their interest is usually free of federal tax.

### Repurchase agreements

A **repurchase agreement** (repo) is a short loan secured by securities. The borrower sells securities, usually Treasuries, and agrees to buy them back later, often the next day, at a slightly higher price. The difference is the interest. For the lender, the same trade is a **reverse repo**.

```mermaid
flowchart TD
  A["Day 1: dealer needs cash"] --> B["Dealer sells $10.2M of Treasuries to a money fund for $10M"]
  B --> C["Fund holds the securities as collateral"]
  C --> D["Day 2: dealer buys them back for $10M plus interest"]
  D --> E["If the dealer fails, the fund keeps and sells the collateral"]
```

The lender takes more collateral than the cash it lends. The difference is the **haircut**, which protects the lender if the collateral falls in value. Worked example: a money fund lends $10 million overnight at 4.10% against $10.2 million of Treasuries, a 2% haircut. Interest is $10,000,000 × 0.041 ÷ 360 = $1,138.89.

The repo market is huge and central to finance: dealers fund their holdings of Treasuries with it, and SOFR, the main US floating benchmark, is calculated from overnight Treasury repo trades.

---

## III. Policy Rates

### How the Fed sets short-term rates

The **federal funds rate** is the rate at which banks lend reserves to each other overnight. The Federal Open Market Committee sets a target range for it eight times a year. On December 9, 2026, it raised the range by a quarter point to 4.00% to 4.25% (Federal Reserve 2026).

The Fed does not set the rate by decree. It uses two tools that hold market rates inside the range:

- **Interest on reserve balances** (IORB): the rate the Fed pays banks on money they keep at the Fed. A bank will not lend to others for much less than it can earn risk-free at the Fed.
- The overnight reverse repo facility: money funds and others can lend to the Fed overnight at a set rate, which puts a floor under repo and other short-term rates.

This is called an ample reserves system: banks hold so many reserves that the Fed moves rates by changing what it pays on them, rather than by adding or draining small amounts of reserves each day as it did before 2008.

The Fed's balance sheet also matters. When it buys Treasuries and mortgage securities (quantitative easing), reserves grow; when it lets them run off (quantitative tightening), reserves shrink. If reserves fall too far, short-term rates can jump above the target range, as they did in the repo market in September 2019.

Other short-term rates, such as T-bill yields, repo rates, commercial paper rates and money fund yields, move closely with these policy rates. When the Fed raises rates, money fund yields rise within weeks.

---

## IV. Money Market Funds

### How money funds work

A **money market fund** is a mutual fund that invests only in money market instruments. In the US, **Rule 2a-7** under the Investment Company Act sets limits on what they may hold (SEC 2023):

- Only high-quality, short-term debt; no single security may mature in more than 397 days.
- A weighted average maturity of no more than 60 days.
- Since 2023 rules, at least 25% of assets that can be turned into cash in a day and 50% within a week.

There are three main types, each with retail and institutional versions:

- Government funds hold at least 99.5% in cash, government securities and repo backed by them.
- Prime funds also hold commercial paper and CDs, for a little more yield and a little more risk.
- Tax-exempt funds hold short-term municipal debt, so their income is usually free of federal tax.

Investors use money funds as a cash account: brokerage firms often sweep idle cash into one, and companies use them to hold payroll and tax money between payments.

Government funds and funds sold only to individuals (retail funds) may keep a stable **net asset value** (NAV) of $1.00 a share, using amortized cost. Institutional prime and tax-exempt funds must let their NAV float to four decimal places, such as $1.0002, since 2016.

### Runs and reforms

A stable $1 price invites a run: if investors fear that a fund's assets are worth less than $1 a share, the first to leave get $1 and those who stay bear the loss.

- In September 2008, the Reserve Primary Fund held Lehman Brothers commercial paper when Lehman failed. Its NAV fell to $0.97, which is called **breaking the buck**. Investors pulled hundreds of billions of dollars from prime funds within days, and the Treasury guaranteed money fund shares to stop the run.
- In March 2020, prime funds again faced heavy redemptions, and the Federal Reserve set up a lending facility to support them.

The SEC responded with reforms in 2010, 2014 and 2023. The 2023 rules raised liquidity minimums, removed the power to suspend redemptions (gates), and require institutional prime and tax-exempt funds to charge a **liquidity fee** to redeeming investors when daily net redemptions exceed 5% of assets, so that those who leave bear the cost of selling assets (SEC 2023).

---

## V. How We Know

- Treasury auction results, bill rates and investment rates are published by TreasuryDirect; the New York Fed publishes SOFR and other repo rates daily.
- The Federal Reserve publishes its policy decisions and rate settings after each FOMC meeting.
- Money fund holdings are public: each fund files monthly holdings with the SEC (Form N-MFP), and ICI and Crane Data compile weekly totals. Studies of 2008 and 2020 using these data show which funds lost the most money to redemptions and why.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "The discount yield on a T-bill is my return." | It understates the return; the bond-equivalent yield is higher. |
| "A money market fund is a bank account." | It is a mutual fund, not FDIC insured, and can lose value. |
| "Money market funds can never fall below $1." | The Reserve Primary Fund broke the buck in 2008, and institutional prime funds' NAV floats. |
| "Repo is a sale, so the lender owns the risk of the securities." | Economically it is a secured loan; the borrower keeps the price risk and must buy the securities back. |
| "The Fed sets the federal funds rate directly." | It sets a target range and holds rates in it with interest on reserves and the reverse repo facility. |
| "Commercial paper is safe because it is short." | It is unsecured; issuers can default, as Lehman did. |

---

## VII. Open Questions

- **Are money funds now safe?** Each crisis has brought reforms, and each new crisis found new weak spots. Whether the 2023 rules will stop the next run is untested.
- **The repo market's plumbing.** Repo rates spiked in September 2019 when reserves were scarce. How many reserves the banking system needs, and how far the Fed can shrink its balance sheet, is debated.
- **Stablecoins.** Dollar stablecoins hold T-bills and repo much as money funds do. How they should be regulated, and how they affect money markets, is being worked out.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz fixed-income.money-markets` to record how you did and schedule reviews.

1. [recall] What makes an instrument part of the money market?
   <details><summary>Answer</summary>

   It matures in a year or less and is high-quality and liquid, so cash can be parked safely and recovered quickly.
   </details>

2. [apply] A 91-day bill with $10,000 face sells for $9,900. What are the discount yield and the bond-equivalent yield?
   <details><summary>Answer</summary>

   Discount yield = 100 ÷ 10,000 × 360 ÷ 91 = 3.96%. Bond-equivalent yield = 100 ÷ 9,900 × 365 ÷ 91 = 4.05%.
   </details>

3. [explain] Why does most commercial paper mature in 270 days or less?
   <details><summary>Answer</summary>

   Paper of 270 days or less that funds current operations is exempt from SEC registration under section 3(a)(3) of the 1933 Act.
   </details>

4. [recall] How much does FDIC insurance cover?
   <details><summary>Answer</summary>

   Up to $250,000 per depositor, per insured bank, per ownership category.
   </details>

5. [apply] A fund lends $50 million overnight in repo at 4.00% with a 2% haircut. How much collateral does it take, and how much interest does it earn?
   <details><summary>Answer</summary>

   Collateral of $51 million, 2% more than the loan, as in the example above. Interest = $50,000,000 × 0.04 ÷ 360 = $5,555.56.
   </details>

6. [recall] What two tools does the Fed use to hold the federal funds rate in its target range?
   <details><summary>Answer</summary>

   Interest on reserve balances and the overnight reverse repo facility.
   </details>

7. [recall] Which money market funds must float their NAV, and what did the 2023 reforms add for them?
   <details><summary>Answer</summary>

   Institutional prime and institutional tax-exempt funds. The 2023 reforms require them to charge a liquidity fee when daily net redemptions exceed 5% of assets.
   </details>

8. [misconception] "My money market fund is as safe as an insured bank deposit." What is wrong?
   <details><summary>Answer</summary>

   A money fund is not FDIC insured. It invests in short, high-quality debt and usually holds $1 a share, but it can lose value, as in 2008.
   </details>

---

## Key References

- **ICI (2026).** "Money Market Fund Assets." Weekly report, week ended December 9, 2026. https://www.ici.org/research/stats/mmf
- **Federal Reserve (2026).** "Federal Reserve issues FOMC statement." Press release, December 9, 2026. https://federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm
- **SEC (2023).** "Money Market Fund Reforms; Form PF Reporting Requirements for Large Liquidity Fund Advisers." Release 33-11211, July 2023. https://www.sec.gov/rules-regulations/2023/07/s7-22-21
- **TreasuryDirect (2026).** "Treasury Bills" and "Understanding Pricing and Interest Rates." https://www.treasurydirect.gov/marketable-securities/treasury-bills/
- **FDIC (2026).** "Deposit Insurance FAQs." https://www.fdic.gov/resources/deposit-insurance/faq
- **Kacperczyk, M. and Schnabl, P.** "How Safe Are Money Market Funds?" *Quarterly Journal of Economics* 128(3), 1073–1122, 2013. https://doi.org/10.1093/qje/qjt010

---

## Glossary

| Term | Definition |
|------|------------|
| **Money market** | The market for high-quality debt maturing in a year or less. |
| **Liquidity** | How quickly an asset can be turned into cash at a fair price. |
| **Discount yield** | A T-bill quote: discount ÷ face × 360 ÷ days. |
| **Bond-equivalent yield** | Discount ÷ price × 365 ÷ days; comparable with bond yields. |
| **Commercial paper** | Short-term unsecured debt issued by large companies. |
| **Certificate of deposit** | A bank deposit for a fixed term at a fixed rate. |
| **FDIC insurance** | Federal insurance of bank deposits up to $250,000 per depositor per bank per category. |
| **Repurchase agreement** | A short loan made by selling securities and agreeing to buy them back. |
| **Haircut** | Extra collateral taken beyond the loan amount. |
| **Reverse repo** | The lender's side of a repurchase agreement. |
| **Federal funds rate** | The overnight rate at which banks lend reserves to each other. |
| **Interest on reserve balances** | The rate the Fed pays banks on reserves held at the Fed. |
| **Money market fund** | A mutual fund that invests only in money market instruments. |
| **Rule 2a-7** | The SEC rule that sets money market fund limits. |
| **Net asset value** | A fund's assets minus liabilities, per share. |
| **Breaking the buck** | A money fund's share value falling below $1. |
| **Liquidity fee** | A charge on redeeming investors when redemptions are heavy. |
