---
type: concept-primer
title: Swaps
status: stable
node: derivatives.swaps
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/swaps.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Swaps

A swap is an agreement to exchange one stream of payments for another over several years. Swaps are the largest part of the derivatives market by far: most of the hundreds of trillions of dollars of notional amount in over-the-counter derivatives is in interest rate swaps (BIS 2025). Companies use them to fix the cost of floating-rate loans, banks to match their assets and liabilities, pension funds to hedge the rates their promises depend on, and investors to buy or sell credit risk. This primer explains interest rate swaps, how the swap rate is set and how a swap's value changes, currency swaps, credit default swaps, total return swaps, and the documents and rules that govern them.

This primer teaches. It is not investment advice. Swaps are complex, leveraged contracts used mostly by institutions.

Sister primers: [What Derivatives Are](what-derivatives-are.md), [Forwards and Futures](forwards-and-futures.md), [How Bonds Work](../fixed-income/how-bonds-work.md), [Hedging with Derivatives](hedging.md)

---

## I. Interest Rate Swaps

### Pay fixed, receive floating

In a **plain vanilla swap**, two parties agree to exchange interest payments on the same **notional amount** for a set term. One side, the **fixed-rate payer**, pays a fixed rate; the other pays a floating rate that resets each period. The notional amount is never exchanged; it only sets the size of the payments. On each payment date, only the difference changes hands, called netting (Hull 2021).

The floating rate for US dollar swaps is now **SOFR**, the Secured Overnight Financing Rate, which the New York Fed publishes daily from overnight loans backed by Treasury securities. SOFR replaced US dollar LIBOR, whose main panels stopped on June 30, 2023 after banks were found to have manipulated it.

Worked example: a company and a bank agree a five-year swap on $50 million. The company pays 3.80% fixed and receives SOFR, settled once a year for simplicity.

- If SOFR averages 4.30% in a year, the bank owes 4.30% and the company 3.80%. The bank pays the net 0.50% × $50,000,000 = $250,000.
- If SOFR averages 3.30%, the company pays the net 0.50%, or $250,000.

```mermaid
flowchart TD
  A["Company: fixed-rate payer"] -- "Pays 3.80% fixed on $50M" --> B["Bank: swap dealer"]
  B -- "Pays SOFR on $50M" --> A
  A -- "Pays SOFR + 1% on its floating-rate loan" --> C["Lender"]
  B --> D["Only the net difference is paid each period"]
```

### Why use an interest rate swap

A swap changes the rate profile of a debt or an asset without refinancing it:

- A company with a floating-rate bank loan pays fixed in a swap to lock its cost. With a loan at SOFR + 1%, its net cost becomes 3.80% + 1% = 4.80%, whatever SOFR does.
- A company that issued fixed-rate bonds but expects rates to fall can receive fixed and pay floating, turning its debt into floating-rate debt.
- A bank whose deposits reprice quickly but whose loans are fixed-rate pays fixed to match the two sides. A pension fund whose promises rise in value when rates fall receives fixed to gain when rates fall. Both are **asset-liability management**: matching how assets and liabilities respond to rates.

---

## II. Pricing and Valuation

### Finding the swap rate

When a swap starts, neither side pays to enter, so the fixed rate is set to make the swap worth zero. That rate is the **swap rate**. One way to see it: paying fixed and receiving floating is like issuing a fixed-rate bond and buying a floating-rate note. A floating-rate note is worth about par on each reset date, so the swap rate is the coupon that makes a fixed-rate bond worth par too (CFA Institute 2026a).

With a **discount factor** for each payment date (the present value of $1 paid on that date), the swap rate is:

- Swap rate = (1 − last discount factor) ÷ (sum of all discount factors).

Worked example: annual zero rates are 4.0% for one year, 3.9% for two and 3.8% for three. The discount factors are 1 ÷ 1.04 = 0.9615, 1 ÷ 1.039² = 0.9263 and 1 ÷ 1.038³ = 0.8941. Their sum is 2.7820. The three-year swap rate is (1 − 0.8941) ÷ 2.7820 = 3.805%.

### How a swap's value changes

After the start, rates move and the swap gains a **mark-to-market value** for one side and an equal loss for the other. For the fixed-rate payer, the value is roughly:

- Value ≈ (current swap rate for the remaining term − original fixed rate) × sum of remaining discount factors × notional.

Worked example: a company paid 3.805% on a three-year, $50 million swap. One year later, rates have risen: the two-year zero rates are 4.4% and 4.5%, so the discount factors are 0.9579 and 0.9157 (sum 1.8736), and the two-year swap rate is 4.498%. The swap is worth (4.498% − 3.805%) × 1.8736 × $50,000,000 = about $649,000 to the company, and the same loss to the bank.

| Rates after the start | Fixed-rate payer | Fixed-rate receiver |
|---|---|---|
| Rise | Gains: receives more floating, pays the old lower fixed | Loses |
| Fall | Loses | Gains: receives the old higher fixed |
| Like a position in | Short a fixed-rate bond | Long a fixed-rate bond |

Traders measure swap rate risk by **DV01**, the change in value for a one basis point (0.01%) move in rates. It is about the sum of discount factors × 0.0001 × notional: 1.8736 × 0.0001 × $50,000,000 = about $9,400 for the remaining swap.

---

## III. Currency Swaps

### Exchanging two currencies

In a **currency swap**, two parties exchange principal in two currencies at the start, pay each other interest in the currency they received, and swap the principal back at the end at the original exchange rate. Unlike an interest rate swap, the principal does change hands.

Worked example: a US company needs €100 million for a plant in Germany. It can borrow more cheaply in dollars, so it borrows $110 million at 4.5% and enters a currency swap with a bank at an exchange rate of $1.10 per euro:

1. At the start, the company gives the bank $110 million and receives €100 million.
2. Each year, the company pays the bank 3% on €100 million (€3 million) and receives 4.5% on $110 million ($4.95 million), which it uses to pay its dollar lenders.
3. At the end, it returns €100 million and gets back $110 million.

The company now has euro debt that matches its euro income from the plant, and it has removed the currency risk on its borrowing.

---

## IV. Credit Default Swaps

### Buying and selling protection

A **credit default swap** (CDS) is insurance-like protection against a borrower's default. The protection buyer pays a regular fee, the **CDS spread**, quoted in basis points a year on the notional amount. If a **credit event** occurs, such as bankruptcy, failure to pay or, for some contracts, a debt restructuring, the protection seller pays the loss: notional × (1 − **recovery rate**), where the recovery rate is what the defaulted bonds are still worth (CFA Institute 2026b).

```mermaid
flowchart TD
  A["Protection buyer"] -- "Pays CDS spread every quarter" --> B["Protection seller"]
  B --> C{"Credit event on the reference company?"}
  C -- "No" --> D["Payments continue until maturity"]
  C -- "Yes" --> E["Auction sets the recovery rate"]
  E --> F["Seller pays notional × (1 − recovery rate)"]
```

A rough rule links the spread to the market's view of risk: spread ≈ yearly default probability × (1 − recovery rate). Worked example: if a company has a 2% yearly chance of default and bonds would recover 40%, the spread is about 2% × 0.6 = 1.2%, or 120 basis points. Protection on $10 million costs about $120,000 a year. If the company defaults and the auction sets recovery at 40%, the seller pays $6 million.

Since 2009, most CDS trade with a standard coupon, 100 or 500 basis points for US names, and an upfront payment makes up the difference from the market spread. Index CDS, such as CDX in North America and iTraxx in Europe, cover a basket of companies and are far more traded than single names.

A CDS can be bought by someone who does not own the bonds. That lets investors hedge or take a view on credit without trading bonds, and it also lets them bet on a default, which some see as a problem.

### Total return swaps

In a **total return swap**, one party pays the total return on an asset, its price change plus income, and receives a financing rate in return. The receiver gains the economics of owning the asset without owning it. Banks use them to provide leverage to hedge funds.

Because the receiver does not own the shares, its positions may not show in ownership filings. In 2021, the family office Archegos Capital built huge positions in a few stocks through total return swaps with several banks. When the stocks fell, it could not meet margin calls and the banks sold; Credit Suisse alone lost about $5.5 billion.

---

## V. Documentation and Rules

### ISDA, clearing and reporting

Most swaps are written under an **ISDA Master Agreement**, a standard contract from the International Swaps and Derivatives Association that sets terms for all trades between two parties, including netting on default. A **credit support annex** sets the collateral each side must post as values change.

After the 2008 crisis, when AIG could not pay on credit default swaps it had sold and needed a government rescue of up to about $182 billion, Congress passed Title VII of the Dodd-Frank Act (2010). Under it (CFTC 2026):

- The CFTC regulates most swaps, and the SEC regulates security-based swaps, such as single-name CDS.
- Standard interest rate swaps and index CDS must go through **central clearing**, from 2013 onward.
- Many must be traded on a **swap execution facility**, a regulated trading platform.
- All swaps must be reported to swap data repositories.
- Swaps that are not cleared need initial and variation margin under rules phased in from 2016 to 2022.

---

## VI. How We Know

- The Bank for International Settlements publishes notional amounts and market values of OTC derivatives twice a year, and swap data repositories publish US trade data.
- The pricing method, discounting each leg with market discount factors, is standard in textbooks and CFA readings, and it is checked every day when dealers post collateral against each other's valuations.
- Studies of CDS spreads compare them with bond spreads and actual default rates; they find that spreads usually exceed expected losses, because investors also demand pay for bearing default risk.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "In an interest rate swap, the notional amount is exchanged." | Only net interest changes hands; the notional amount only sets the size. |
| "Notional amount is how much money is at risk." | The amount at risk is the swap's market value, usually a small part of notional. |
| "A swap has no value." | It is worth zero only at the start; after that, rate moves give it value. |
| "A CDS is just insurance." | Unlike insurance, a buyer need not own the bonds, and sellers need not hold reserves like insurers. |
| "Currency swaps are like interest rate swaps, with no principal exchange." | Currency swaps usually exchange principal at the start and the end. |
| "LIBOR still sets most swap rates." | US dollar LIBOR ended in June 2023; SOFR is the main US floating rate. |

---

## VIII. Open Questions

- **Clearing and risk.** Central clearing removed much bilateral risk but made clearinghouses very large. How to handle the failure of one remains debated.
- **Swap spreads below zero.** Long-term swap rates have been below Treasury yields for years, which theory says should not happen. Explanations include bank balance sheet limits, but there is no full answer.
- **Hidden leverage.** Archegos showed that swaps can hide large positions. Whether new reporting rules give regulators enough sight of such positions is open.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz derivatives.swaps` to record how you did and schedule reviews.

1. [recall] In a plain vanilla interest rate swap, what is exchanged on each payment date?
   <details><summary>Answer</summary>

   Only the net difference between the fixed and floating payments on the notional amount.
   </details>

2. [apply] Notional $20 million, the company pays 4% fixed and receives SOFR. SOFR for the year is 4.75%. Who pays whom, and how much?
   <details><summary>Answer</summary>

   The bank pays the company the net 0.75% × $20,000,000 = $150,000.
   </details>

3. [explain] Why is a pay-fixed swap like being short a fixed-rate bond?
   <details><summary>Answer</summary>

   The payer pays fixed coupons and receives floating; it gains when rates rise and fixed-rate bonds lose value, just as a short bond position does.
   </details>

4. [apply] Discount factors for years 1 and 2 are 0.96 and 0.92. What is the two-year swap rate?
   <details><summary>Answer</summary>

   (1 − 0.92) ÷ (0.96 + 0.92) = 0.08 ÷ 1.88 = 4.26%.
   </details>

5. [apply] A receive-fixed swap at 3% with $100 million notional has remaining discount factors summing to 4.5. The current swap rate for that term is 3.4%. What is it worth to the receiver?
   <details><summary>Answer</summary>

   (3% − 3.4%) × 4.5 × $100,000,000 = −$1.8 million, a loss to the receiver.
   </details>

6. [recall] What happens to principal in a currency swap?
   <details><summary>Answer</summary>

   It is exchanged at the start and exchanged back at the end at the original exchange rate.
   </details>

7. [apply] A company's yearly default probability is 3% and expected recovery is 50%. What is the approximate CDS spread, and what does a seller pay on $5 million if default occurs with 50% recovery?
   <details><summary>Answer</summary>

   About 3% × 0.5 = 150 basis points. The seller pays $5,000,000 × 0.5 = $2.5 million.
   </details>

8. [misconception] "The swaps market is $800 trillion, so that much money could be lost." What is wrong?
   <details><summary>Answer</summary>

   Notional only sets payment size. The money at risk is the market value of the swaps, a small part of notional, and much of it is offset by collateral and netting.
   </details>

---

## Key References

- **CFA Institute (2026a).** *Pricing and Valuation of Interest Rate and Other Swaps*. CFA Program Level I reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **CFA Institute (2026b).** *Credit Default Swaps*. CFA Program Level II reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **Hull, J.** *Options, Futures, and Other Derivatives*, 11th ed. Pearson, 2021.
- **BIS (2025).** "OTC derivatives statistics at end-June 2025." Bank for International Settlements, November 2025. https://www.bis.org/publ/otc_hy2511.htm
- **CFTC (2026).** "Dodd-Frank Act." Commodity Futures Trading Commission. https://www.cftc.gov/LawRegulation/DoddFrankAct/index.htm
- **Federal Reserve Bank of New York (2026).** "Secured Overnight Financing Rate Data." https://www.newyorkfed.org/markets/reference-rates/sofr
- **Paul, Weiss (2021).** "Credit Suisse Group Special Committee of the Board of Directors Report on Archegos Capital Management." July 29, 2021, filed with the SEC. https://sec.gov/Archives/edgar/data/1159510/000137036821000064/a210729-ex992.htm

---

## Glossary

| Term | Definition |
|------|------------|
| **Plain vanilla swap** | A swap of fixed for floating interest payments in one currency. |
| **Fixed-rate payer** | The side of a swap that pays the fixed rate and receives floating. |
| **Notional amount** | The amount used to size swap payments; it is not exchanged. |
| **SOFR** | The Secured Overnight Financing Rate, the main US dollar floating rate. |
| **Asset-liability management** | Matching how assets and liabilities respond to interest rates. |
| **Swap rate** | The fixed rate that makes a new swap worth zero. |
| **Discount factor** | The present value of $1 paid on a given date. |
| **Mark-to-market value** | What an existing swap is worth at current rates. |
| **DV01** | The change in value for a one basis point move in rates. |
| **Currency swap** | A swap of principal and interest in two currencies. |
| **Credit default swap** | A contract paying the loss on a borrower's default in return for a spread. |
| **CDS spread** | The yearly fee for credit protection, in basis points. |
| **Credit event** | A default-type event, such as bankruptcy or failure to pay, that triggers a CDS. |
| **Recovery rate** | The part of a defaulted debt's value that is recovered. |
| **Total return swap** | A swap of an asset's total return for a financing rate. |
| **ISDA Master Agreement** | The standard contract that governs swaps between two parties. |
| **Credit support annex** | The part of the ISDA documents that sets collateral. |
| **Central clearing** | Putting a clearinghouse between both sides of a swap. |
| **Swap execution facility** | A regulated platform where many swaps must trade. |
