---
type: concept-primer
title: Mortgage-Backed and Asset-Backed Securities
status: stable
node: fixed-income.securitized-products
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/securitized-products.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Mortgage-Backed and Asset-Backed Securities

When an American family takes out a 30-year mortgage, the bank that lends the money usually does not keep the loan. It sells it, the loan is pooled with thousands of others, and the pool is turned into bonds that pension funds, insurers, banks, the Federal Reserve and bond funds buy. The same is done with car loans, credit card balances, student loans, commercial property loans and corporate loans. This is securitization, and it funds a large part of US household and business borrowing: issuers sold about $1.9 trillion of mortgage-backed securities in the first eleven months of 2026 alone (SIFMA 2026). Securitization also lay at the center of the 2008 financial crisis. This primer explains how securitization works, the agency mortgage market and its prepayment risk, how collateralized mortgage obligations slice cash flows into tranches, how private-label deals protect senior investors from credit losses, the other main kinds of asset-backed securities, and what went wrong in 2008.

This primer teaches. It is not investment advice. Some of the securities described here, such as support tranches and interest-only strips, are complex and can lose value quickly; FINRA rules require firms to make sure they are suitable before recommending them.

Sister primers: [How Bonds Work](how-bonds-work.md), [How Securities Are Regulated](../securities-practice/securities-regulation.md), [Personal Finance](../society/personal-finance.md)

---

## I. How Securitization Works

### From loans to securities

**Securitization** turns loans that cannot easily be sold one by one into securities that can. The steps are:

```mermaid
flowchart TD
    A[Borrowers take loans from a lender: the originator] --> B[Originator sells a pool of loans to a special purpose vehicle]
    B --> C[SPV issues securities backed by the pool]
    C --> D[Investors buy the securities and pay cash to the SPV]
    D --> E[SPV pays the originator for the loans]
    F[Servicer collects borrowers' payments each month] --> G[Payments pass to investors, minus fees, by set rules]
```

- The **originator** makes the loans and sells them.
- The **special purpose vehicle** (SPV), usually a trust, buys the loans and issues the securities. It is set up to be "bankruptcy remote": if the originator later fails, its creditors cannot seize the loans, so investors depend on the loans, not on the originator.
- The **servicer** collects payments from borrowers, deals with late payers and foreclosures, and passes the money on. It earns a fee.
- A trustee looks after the investors' interests, and rating agencies usually rate the securities.

Securitization helps lenders: they get their money back to lend again, and they can move risk off their balance sheets. It helps investors: they can buy a diversified exposure to thousands of loans in one security. But it also weakens the link between the lender and the risk. A lender that sells every loan it makes has less reason to check borrowers carefully, a problem that proved central in 2008.

---

## II. Agency Mortgage-Backed Securities

### Ginnie Mae, Fannie Mae and Freddie Mac

The largest part of the market is **agency MBS**: mortgage-backed securities whose payments are guaranteed by one of three bodies:

- **Ginnie Mae** (Government National Mortgage Association) is a government agency. It guarantees pools of loans insured by federal programs, such as FHA and VA loans, and its guarantee carries the full faith and credit of the US government.
- **Fannie Mae** and **Freddie Mac** are government-sponsored enterprises. They buy mortgages that meet their standards ("conforming loans") and guarantee securities backed by them. They were private companies until they failed in September 2008, when the government took them into conservatorship. Their guarantee is not legally backed by the government, but the Treasury has supported them since then, and the market treats their securities as nearly free of credit risk. Plans to release them from conservatorship were discussed in 2025 and 2026.

Since 2019, Fannie Mae and Freddie Mac have issued a single, interchangeable security, the Uniform MBS (UMBS).

The basic agency security is a **pass-through security**. Each month, homeowners' payments of interest and principal, including any early repayments, are passed through to investors, pro rata, minus fees. If the loans in a pool carry an average mortgage rate of 6.75% and the servicing and guarantee fees total 0.75%, investors receive a 6.0% coupon. Because the guarantee covers defaults, investors in agency MBS bear almost no credit risk. Their main risk is not whether they will be paid, but when.

### The TBA market

Most agency MBS trade in the **TBA market** (to be announced). A buyer and seller agree on the issuer, coupon, maturity, face value, price and settlement date, but not which pools will be delivered. Two days before settlement, the seller announces the pools. Because the pools are treated as interchangeable, TBA trading is deep and liquid, with trillions of dollars traded each month. It lets lenders lock in the price at which they will sell loans they have not yet made, which is why US borrowers can get fixed-rate 30-year mortgages at rates set weeks in advance.

Investors who care about the exact pool, for example pools of small loans whose owners are slow to refinance, buy "specified pools" at a higher price outside the TBA market.

---

## III. Prepayment Risk

### Measuring prepayments

A US homeowner can repay a mortgage at any time without penalty, by selling the house, refinancing, or paying extra. This makes an MBS's cash flows uncertain: the investor does not know how fast the principal will come back. This is **prepayment risk**.

Analysts measure prepayment speed in three ways:

- The **conditional prepayment rate** (CPR) is the annualized share of the remaining balance that is repaid early.
- The single monthly mortality rate (SMM) is the monthly equivalent: SMM = 1 − (1 − CPR)^(1/12). A CPR of 6% is an SMM of 0.514%, so a pool with $100 million left after scheduled payments would see about $514,000 of prepayments that month.
- The **PSA benchmark** (from the old Public Securities Association) assumes a CPR that rises by 0.2% a month to 6% at month 30 and stays there. A pool prepaying at "200 PSA" is twice that fast.

Because maturity means little when principal can come back at any time, MBS are described by their **average life**: the weighted average time until each dollar of principal is repaid. A 30-year pool might have an average life of 7 to 10 years, depending on prepayment speed.

What drives prepayments? Mostly interest rates. When mortgage rates fall well below the rates on the loans in a pool, many owners refinance and prepayments jump. Home sales, house prices, the age of the loans and the season also matter.

### Contraction and extension risk

Prepayments hurt MBS investors in both directions:

- **Contraction risk**: when rates fall, homeowners refinance, and the investor gets principal back early, just when it can only be reinvested at lower rates. The MBS's price rises less than a normal bond's, because investors expect it to be repaid at par.
- **Extension risk**: when rates rise, prepayments slow, and the MBS lasts longer, just when the investor would rather have money to invest at the new higher rates. Its price falls more than a normal bond's.

Together these give MBS **negative convexity**: they gain less when rates fall than they lose when rates rise. Investors are paid for this with higher yields than Treasuries of similar duration. Analysts measure MBS with effective duration from prepayment models.

Extension has been the main story since 2022. Most outstanding US mortgages were taken out or refinanced when rates were far below the 7.21% average 30-year rate of early December 2026 (Freddie Mac 2026). Few owners want to give up a cheap loan, so prepayments have been slow and MBS have lasted longer than investors expected. Monthly payments show why: a $300,000 loan at 7.21% costs about $2,038 a month in principal and interest, far more than the same loan at 3%.

---

## IV. Collateralized Mortgage Obligations

### Slicing the cash flows

Different investors want different things. A bank wants short, predictable cash flows; a pension fund wants long ones. A **collateralized mortgage obligation** (CMO) takes the cash flows from a pool of pass-throughs and divides them among classes of bonds called **tranches** (from the French for "slice"), each with its own rules.

The simplest CMO is **sequential pay**. Take a $300 million pool split into tranches A, B and C of $100 million each. Each tranche receives interest on its balance, but all principal, scheduled and prepaid, goes first to A until A is repaid, then to B, then to C. Tranche A is short, B medium and C long. The prepayment risk does not disappear: it is redistributed. A still gets its principal faster when rates fall, but its range of possible lives is narrower than the whole pool's.

More complex structures share prepayment risk unequally:

- A **PAC tranche** (planned amortization class) has a fixed schedule of principal payments that holds as long as prepayments stay within a set band (for example, between 100 and 300 PSA). Its cash flows are very predictable.
- A **support tranche** (or companion tranche) absorbs the variation so that the PAC can keep its schedule. It receives more principal when prepayments are fast and less when they are slow, so it bears most of the contraction and extension risk. Support tranches pay the highest yields and are the riskiest, and they can lose value quickly.
- A **Z-tranche** (accrual bond) receives no cash at first: its interest is added to its balance and used to pay earlier tranches, and it is paid last.
- **Interest-only** (IO) and **principal-only** (PO) strips split the interest from the principal. A PO is bought at a deep discount and gains when prepayments speed up, because principal arrives sooner. An IO loses when prepayments speed up, because interest stops on every repaid dollar; its price can rise when rates rise. IOs are among the few fixed-income securities whose prices move the same way as rates, so they are used to hedge.

Because CMOs are complex, FINRA Rule 2216 requires firms that talk to retail investors about CMOs to explain that they are not suitable for all investors, that their yields and average lives change with prepayments, and to offer educational material. Representatives must make sure a customer understands the tranche, not just the agency guarantee: an agency CMO can be free of credit risk and still very risky.

---

## V. Non-Agency Securities and Credit Tranching

### Protecting senior investors

Mortgages that do not meet the agencies' standards, such as very large ("jumbo") loans or loans to borrowers with weak credit, are securitized without a government guarantee, in private-label or non-agency MBS. Here investors bear credit risk, so the deals must protect them from losses. This protection is **credit enhancement**. The main forms are:

- **Subordination**: the deal issues senior, mezzanine and junior (equity) tranches. Losses hit the lowest tranche first; a tranche takes losses only when every tranche below it has been wiped out. This is the credit "waterfall".
- **Overcollateralization**: the loans in the pool are worth more than the securities issued, so the first losses are absorbed by the extra collateral.
- **Excess spread**: the loans pay more interest than the securities need, and the extra is used to cover losses.
- **Reserve accounts** and, before 2008, insurance from bond insurers.

```mermaid
flowchart TD
    A[Pool of $100 million of loans: cash flows paid top down, losses absorbed bottom up] --> B[Senior tranche: $80 million, rated AAA]
    B --> C[Mezzanine tranche: $15 million, rated BBB to A]
    C --> D[Equity tranche: $5 million, unrated, first loss]
```

Example: if losses on the pool total $7 million, the equity tranche loses all $5 million, the mezzanine tranche loses $2 million (13% of its value), and the senior tranche loses nothing. Losses would have to exceed $20 million (20% of the pool) before the senior tranche lost a dollar. That is how a pool of risky loans can support a AAA-rated tranche, as long as the estimate of how bad losses can get is right.

---

## VI. Other Securitizations

### Commercial mortgages, consumer loans and CLOs

The same ideas apply to many other kinds of loans:

- **CMBS** (commercial mortgage-backed securities) are backed by loans on offices, shops, hotels, warehouses and apartment buildings. Unlike home loans, commercial loans often have penalties or "defeasance" rules that make prepayment costly, so CMBS have less prepayment risk. But each pool has fewer, larger loans, and many loans have a large "balloon" payment at maturity that must be refinanced. Office loans came under stress from 2023 onward as remote work cut demand for office space.
- An **asset-backed security** (ABS), in the narrow sense, is backed by consumer or business loans other than mortgages: auto loans and leases, credit card balances, student loans, equipment leases. Credit card ABS use a revolving master trust: for a set period, repaid balances are used to buy new card balances, so investors receive only interest until the trust begins to repay principal.
- A **CLO** (collateralized loan obligation) holds a managed portfolio of leveraged loans to companies, usually rated B, and issues tranches from AAA to equity. The US CLO market has grown to over a trillion dollars and is the largest buyer of leveraged loans. Unlike most securitizations, a CLO's manager actively trades the loans within rules.

These securities carry credit risk that depends on the collateral, the structure and the servicer, so analysts study the loans (borrower credit scores, loan-to-value ratios, delinquency trends) as well as the structure.

---

## VII. What Went Wrong in 2008

### Subprime and the crisis

In the early 2000s, rising house prices, low interest rates and investor demand for highly rated, higher-yielding bonds drove a boom in private-label MBS backed by subprime and "Alt-A" mortgages. Many loans had low starting "teaser" rates, little or no proof of income, and small down payments. Lenders that sold every loan had little reason to care whether borrowers could pay (the "originate to distribute" model).

The risks were then concentrated and hidden:

- Mezzanine tranches of subprime MBS were pooled again into collateralized debt obligations (CDOs), whose senior tranches were rated AAA. When defaults rose, the losses passed straight through to these tranches.
- Rating agencies assumed that house prices would not fall across the whole country at once, so their models underestimated how defaults would move together.
- Banks and investment banks held large amounts of these securities, often funded with short-term borrowing.

When house prices fell from 2006 to 2009, defaults rose far beyond what the models expected. Many AAA tranches were downgraded to junk, investors fled, and firms that held or insured these securities, including Bear Stearns, Lehman Brothers and AIG, failed or needed rescue (FCIC 2011). Agency MBS, backed by the government's support of Fannie Mae and Freddie Mac, kept paying.

The Dodd-Frank Act of 2010 responded with **risk retention**: sponsors of most securitizations must keep at least 5% of the credit risk, so they lose if the loans go bad. It also required more disclosure of the loans in each pool and tightened rules for rating agencies. Private-label mortgage issuance has never returned to its pre-2008 size, while agency MBS remain one of the largest and most liquid bond markets in the world.

---

## VIII. How We Know

- Prepayments, delinquencies and losses on every agency pool and most private-label deals are published monthly, so models can be tested against what borrowers actually did.
- The causes of the 2008 crisis were studied in public inquiries, such as the Financial Crisis Inquiry Commission (2011), and in many research papers. Some disagree about how much blame falls on lenders, rating agencies, investors and government policy.
- Market size and trading come from SIFMA and Federal Reserve data; TBA trades are reported to FINRA's TRACE system.
- How well credit enhancement works is shown by deals that went through the crisis: some senior tranches were repaid in full, many were not.

---

## IX. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Agency MBS have no risk because they are guaranteed." | The guarantee covers credit risk. Prepayment, extension and interest rate risk remain, and some tranches are very volatile. |
| "An MBS's maturity tells me how long it will last." | Prepayments make average life far shorter and uncertain; analysts use average life and effective duration. |
| "Falling rates are always good for MBS holders." | Prices rise less than normal bonds' because homeowners refinance and repay at par (contraction risk). |
| "Securitization makes risk disappear." | It moves and divides risk. Tranching gives some investors less risk only by giving others more. |
| "AAA tranches of subprime pools were safe." | Many were downgraded to junk in 2008 because losses were far larger and more correlated than models assumed. |
| "All CMO tranches have the same risk as the pool." | PAC tranches are stable; support tranches, IOs and POs can be far riskier than the pool. |

---

## X. Open Questions

- **The future of Fannie Mae and Freddie Mac.** Whether and how to end their conservatorship, and whether the government should explicitly guarantee their securities, affects mortgage rates for every US borrower.
- **Who holds MBS.** The Federal Reserve bought trillions of dollars of agency MBS after 2008 and in 2020 and has been letting them run off. Who will take its place as a buyer, and at what spread, is an open question.
- **Commercial property.** How large losses on office loans in CMBS and bank portfolios will be is still unfolding.
- **Private credit and CLOs.** As more corporate lending moves to CLOs and private funds, regulators debate whether the risks are well understood, as they did not with subprime before 2008.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz fixed-income.securitized-products` to record how you did and schedule reviews.

1. [recall] What does it mean that a special purpose vehicle is "bankruptcy remote"?
   <details><summary>Answer</summary>

   If the originator fails, its creditors cannot seize the loans in the SPV, so investors depend on the loans, not on the originator.
   </details>

2. [recall] Which agency's MBS guarantee carries the full faith and credit of the US government?
   <details><summary>Answer</summary>

   Ginnie Mae's.
   </details>

3. [apply] A pool's loans pay an average rate of 7.0%, and servicing and guarantee fees total 0.5%. What coupon does the pass-through pay?
   <details><summary>Answer</summary>

   7.0% − 0.5% = 6.5%.
   </details>

4. [explain] Why do MBS have negative convexity?
   <details><summary>Answer</summary>

   When rates fall, homeowners refinance and repay at par, so prices rise less (contraction risk). When rates rise, prepayments slow and the securities last longer, so prices fall more (extension risk).
   </details>

5. [explain] What is the job of a support tranche in a CMO with a PAC tranche?
   <details><summary>Answer</summary>

   It absorbs the variation in prepayments, taking more principal when prepayments are fast and less when slow, so the PAC can keep its fixed schedule. It bears most of the prepayment risk.
   </details>

6. [explain] Why can an interest-only strip rise in price when interest rates rise?
   <details><summary>Answer</summary>

   Higher rates slow prepayments, so more principal stays outstanding for longer and the IO receives interest for longer.
   </details>

7. [apply] A $200 million pool has a senior tranche of $160 million, a mezzanine of $30 million and an equity tranche of $10 million. Losses are $25 million. How much does each tranche lose?
   <details><summary>Answer</summary>

   Equity loses all $10 million; mezzanine loses the next $15 million (half of $30 million); senior loses nothing.
   </details>

8. [misconception] "This CMO is backed by Fannie Mae, so it is as safe as a Treasury." What is wrong?
   <details><summary>Answer</summary>

   The guarantee covers credit risk only. The tranche can still have large prepayment, extension and interest rate risk; support tranches and strips can lose value quickly.
   </details>

---

## Key References

- **SIFMA (2026).** "US Mortgage-Backed Securities Statistics." December 2, 2026. https://www.sifma.org/research/statistics/us-mortgage-backed-securities-statistics
- **Freddie Mac (2026).** Primary Mortgage Market Survey, December 3, 2026. https://www.freddiemac.com/pmms
- **Financial Crisis Inquiry Commission (2011).** *The Financial Crisis Inquiry Report.* US Government Publishing Office. https://www.govinfo.gov/app/details/GPO-FCIC
- **Fabozzi, F. J., ed. (2016).** *The Handbook of Mortgage-Backed Securities*, 7th ed. Oxford University Press.
- **CFA Institute (2026).** CFA Program curriculum, Fixed Income: "Asset-Backed Security (ABS) Instrument and Market Features" and "Mortgage-Backed Security (MBS) Instrument and Market Features". https://www.cfainstitute.org/programs/cfa-program
- **FINRA (2026).** Rule 2216, Communications with the Public About Collateralized Mortgage Obligations, and the Series 7 content outline. https://www.finra.org/rules-guidance/rulebooks/finra-rules/2216
- **SEC and others (2014).** "Credit Risk Retention" (Regulation RR), final rule under section 15G of the Securities Exchange Act, published in the Federal Register, December 24, 2014.

---

## Glossary

| Term | Definition |
|------|------------|
| **Securitization** | Pooling loans and issuing securities paid from their cash flows. |
| **Originator** | The lender that makes the loans and sells them into a securitization. |
| **Special purpose vehicle** | The bankruptcy-remote trust or company that holds the loans and issues the securities. |
| **Servicer** | The firm that collects borrowers' payments and passes them to investors. |
| **Agency MBS** | Mortgage-backed securities guaranteed by Ginnie Mae, Fannie Mae or Freddie Mac. |
| **Pass-through security** | An MBS that passes homeowners' interest and principal to investors each month, minus fees. |
| **TBA market** | The forward market where agency MBS trade before the pools to be delivered are named. |
| **Prepayment risk** | The risk that borrowers repay early, making cash flows uncertain. |
| **Conditional prepayment rate** | The annualized share of the remaining balance repaid early. |
| **PSA benchmark** | A standard prepayment pattern that rises to 6% CPR at month 30. |
| **Average life** | The weighted average time until each dollar of principal is repaid. |
| **Contraction risk** | The risk that falling rates speed prepayments, shortening the security when reinvestment rates are low. |
| **Extension risk** | The risk that rising rates slow prepayments, lengthening the security when rates are high. |
| **CMO** | A collateralized mortgage obligation, which divides pool cash flows among tranches. |
| **Tranche** | One class of bonds in a securitization, with its own rules for payments and losses. |
| **PAC tranche** | A CMO tranche with a fixed principal schedule that holds within a band of prepayment speeds. |
| **Support tranche** | A CMO tranche that absorbs prepayment variation so a PAC can keep its schedule. |
| **Credit enhancement** | Protection of investors from credit losses, such as subordination and overcollateralization. |
| **Subordination** | Junior tranches taking losses before senior ones. |
| **CMBS** | Securities backed by commercial property loans. |
| **Asset-backed security** | A security backed by non-mortgage loans such as auto loans or card balances. |
| **CLO** | A collateralized loan obligation, a managed pool of leveraged corporate loans divided into tranches. |
| **Risk retention** | The rule that securitization sponsors keep at least 5% of the credit risk. |
