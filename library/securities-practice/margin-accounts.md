---
type: concept-primer
title: Margin Accounts
status: stable
node: securities-practice.margin-accounts
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/margin-accounts.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Margin Accounts

A margin account lets a customer borrow from the broker to buy securities, or sell securities short, using the account's holdings as collateral. Borrowing magnifies results both ways: a 10% rise can become a 20% gain, and a fall can wipe out the customer's money and more. Because margin debt can turn a market fall into forced selling, the Federal Reserve, FINRA and each firm set limits on how much a customer may borrow and how much equity must stay in the account. This primer explains how margin works, Regulation T and FINRA's minimums, long and short margin calculations, margin calls, the special memorandum account and buying power, the 2026 change to day trading rules, and the risks firms must disclose.

This primer teaches. It does not qualify anyone to handle margin accounts, and it is not exam preparation material approved by FINRA. It is not investment advice. It covers US rules as of December 2026. Rules change: check the current text with FINRA and the Federal Reserve.

Sister primers: [Quotes, Orders and Execution](orders-and-execution.md), [How Stock Markets Work](../equity-investing/how-stock-markets-work.md), [Return and Risk](../equity-investing/return-and-risk.md)

---

## I. How Margin Works

### Borrowing against securities

To buy on **margin**, a customer pays part of the price and borrows the rest from the broker. The loan is the **debit balance**, and the broker charges interest on it. The securities bought are pledged as collateral (hypothecated) under the margin agreement the customer signed when the account was opened.

Borrowing creates **leverage**: the customer controls more securities than their own money could buy, so the percentage gain or loss on their money is larger than on the securities.

Worked example: a customer buys 1,000 shares at $40 ($40,000), pays $20,000 and borrows $20,000. If the price rises 10% to $44, the account is worth $44,000; after repaying $20,000 the customer has $24,000, a 20% gain on $20,000. If the price falls 10% to $36, the customer has $16,000, a 20% loss. Interest costs make both results a little worse.

The chart shows the customer's equity as a percent of the account's value as the price falls from $50 to $20. The red line is equity percent; the blue line is the 25% maintenance minimum. The red line crosses the blue line just below $27, which is where a margin call starts.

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
  title "Equity % as the price falls (debit $20,000)"
  x-axis "Share price ($)" [50, 45, 40, 35, 30, 25, 20]
  y-axis "Equity as % of market value" 0 --> 70
  line [60, 55.6, 50, 42.9, 33.3, 20, 0]
  line [25, 25, 25, 25, 25, 25, 25]
```

### Regulation T and the FINRA minimum

The Federal Reserve's **Regulation T** sets **initial margin**, the part of a purchase the customer must pay: 50% of the purchase price for marginable stocks since 1974. The customer must pay within the payment period, which is two business days after the standard settlement cycle, so T+3 since US stocks moved to T+1 in 2024. If the customer does not pay, the firm must sell the securities, and the account is frozen for 90 days (Federal Reserve 2026).

FINRA Rule 4210 adds a **minimum equity** of $2,000 to open a margin position. If a purchase costs less than $2,000, the customer pays it in full. A customer who wants to sell short must always deposit at least $2,000 (FINRA 2026a).

So for a margin purchase, the customer deposits the greater of the Regulation T amount and the FINRA minimum, but never more than the full price:

| Purchase | Regulation T (50%) | Deposit required |
|---|---|---|
| $1,500 | $750 | $1,500 (full price) |
| $3,000 | $1,500 | $2,000 (FINRA minimum) |
| $40,000 | $20,000 | $20,000 |

### What can be bought on margin

A **marginable security** is one the firm may lend against. Listed stocks and most over-the-counter stocks that meet Federal Reserve criteria are marginable, as are many bonds and ETFs. Firms do not lend against new issues in their first 30 days, and long options and mutual fund shares must be paid for in full when bought, though fund shares held for 30 days can serve as collateral. Firms may set stricter lists than the rules require.

---

## II. Long Margin Accounts

### Equity and maintenance

In a long margin account, three numbers matter:

- **Long market value** (LMV): the current market value of the securities.
- The debit balance: what the customer owes the firm.
- **Equity**: LMV minus the debit. This is what the customer would have if everything were sold and the loan repaid.

After the purchase, the debit stays the same (apart from interest), so all of the price change goes to equity. FINRA Rule 4210 requires **maintenance margin**: equity must stay at least 25% of LMV in a long account. Most firms set a higher **house requirement**, often 30% to 40%, and higher still for volatile or concentrated positions.

The price at which a call starts is LMV = debit ÷ (1 − 0.25) = debit ÷ 0.75. In the example, $20,000 ÷ 0.75 = $26,667, which is $26.67 a share.

### Margin calls

```mermaid
flowchart TD
  A["Price falls; equity drops"] --> B{"Is equity below the maintenance requirement?"}
  B -- "No" --> C["No call; account may still be restricted"]
  B -- "Yes" --> D["Firm issues a maintenance margin call"]
  D --> E["Customer deposits cash or marginable securities"]
  D --> F["Or firm sells securities to restore equity"]
  F --> G["Firm may sell without notice and choose what to sell"]
```

A **margin call** asks the customer to deposit cash or securities to bring equity back to the requirement. If the price in the example falls to $25, LMV is $25,000, equity is $5,000, and the 25% requirement is $6,250, so the call is $1,250. If the firm's house requirement is higher, say 30%, the call is set against that level instead. The margin agreement lets the firm sell the customer's securities without waiting, without notice, and in any order it chooses; a call is a courtesy, not a right of the customer (FINRA 2026b).

### Excess equity, SMA and buying power

When equity is above the Regulation T requirement (50% of current LMV), the extra is **excess equity**. It is credited to the **special memorandum account** (SMA), a line of credit the customer may use to withdraw cash or buy more securities.

- SMA increases when excess equity rises with prices, and by 100% of cash deposits and dividends, and by 50% of the proceeds of a sale.
- SMA does not decrease when prices fall. It decreases only when the customer uses it.
- The customer may use SMA only if doing so does not take equity below the maintenance requirement.

**Buying power** is the amount of marginable stock the customer could buy with SMA: twice the SMA, because each $1 of SMA covers the 50% initial margin on $2 of stock.

Worked example: the stock rises to $50. LMV is $50,000, debit $20,000, equity $30,000. Regulation T requires $25,000 (50% of $50,000), so excess equity is $5,000. SMA is $5,000 and buying power is $10,000.

When equity falls below 50% of LMV but stays above maintenance, the account is a **restricted account**. Nothing is forced, but if the customer sells, part of the proceeds must stay in the account to reduce the debit (the retention requirement, 50% of the proceeds). At $30 in the example, equity is $10,000, which is 33% of $30,000: restricted, but no maintenance call.

---

## III. Short Margin Accounts

### Credit balance and short maintenance

When a customer sells short, the sale proceeds stay in the account, and the customer must deposit Regulation T initial margin of 50% of the sale. The account now holds a **credit balance** equal to the proceeds plus the deposit. The **short market value** (SMV) is the current cost of buying back the shares.

- Equity = credit balance − SMV.
- FINRA maintenance for short stock is 30% of SMV for most stocks, with dollar minimums per share for low-priced stocks ($5 a share, or $2.50 a share or 100% for stocks under $5).

Worked example: a customer sells short 1,000 shares at $40 (SMV $40,000) and deposits $20,000. The credit balance is $60,000 and equity is $20,000. A call starts when equity falls below 30% of SMV, which happens at SMV = $60,000 ÷ 1.3 = $46,154, or $46.15 a share. At $50, equity is $10,000 and the requirement is $15,000, so the call is $5,000.

A short position has no upper limit on loss, because a price can rise without limit. That is why short maintenance is higher than long maintenance.

---

## IV. Day Trading

### From pattern day trader rules to intraday margin

For more than 20 years, FINRA treated a customer who made four or more day trades within five business days (if those were more than 6% of their trades) as a **pattern day trader**. Pattern day traders needed at least $25,000 of equity, and their day trading buying power was limited to four times their maintenance margin excess.

In April 2026, with SEC approval, FINRA replaced those rules entirely with intraday margin standards in Rule 4210 (FINRA 2026c):

- There is no longer a day-trade count or a $25,000 minimum.
- On a day with a trade that reduces the account's intraday margin level, such as a new purchase or short sale, the firm works out whether the account has an **intraday margin deficit**: whether it would have failed its margin requirements at that point.
- The customer must meet a deficit as promptly as possible, and it stays open until met or until the 15th business day.
- A customer who makes a practice of not meeting deficits by the fifth business day faces a 90-day restriction on new margin positions. Small deficits, up to the lesser of 5% of equity or $1,000, do not count.

The new rules took effect on June 4, 2026, but firms may phase them in until October 20, 2027. Some firms will apply the old pattern day trader rules until they switch, and study materials written before 2026 still teach them.

---

## V. Risks and Disclosure

### What customers must be told

Before opening a margin account, and every year after, a firm must give the customer a **margin disclosure statement** under FINRA Rule 2264. It warns that the customer:

- Can lose more money than they deposit.
- Can be forced to sell securities when prices fall.
- Can have securities sold without being contacted, and cannot choose which ones are sold.
- Is not entitled to extra time to meet a call.
- Can face higher house requirements at any time, without notice.

The firm may lend the customer's pledged securities to others, called **rehypothecation**. SEC Rule 15c3-3 limits how much: the firm may pledge customer securities worth up to 140% of the customer's debit balance; the rest must be held for the customer. Securities lent this way can be used by short sellers, which is part of how shorting works.

---

## VI. How We Know

- The numbers come from public rules: Regulation T (12 CFR 220), FINRA Rules 2264 and 4210, and SEC Rule 15c3-3. FINRA Regulatory Notice 26-10 sets out the 2026 intraday margin standards and dates.
- Margin debt is measured: FINRA publishes monthly margin statistics from member firms, which show debt rising in booms and falling in crashes.
- Studies of the 1929 crash and later sell-offs, including the 2021 Archegos collapse, show how forced selling of leveraged positions can push prices down further.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "The firm must call me before it sells." | The margin agreement lets the firm sell without notice and choose what to sell. |
| "I can't lose more than I put in." | With margin, losses can exceed the deposit, and the customer owes the difference. |
| "SMA falls when the market falls." | SMA does not decrease with market value; it falls only when used. |
| "A restricted account means I must deposit money now." | A restricted account is below 50% equity but above maintenance; no deposit is demanded. |
| "Day traders still need $25,000." | FINRA removed the $25,000 minimum in 2026, though some firms may apply the old rule until October 2027. |
| "Maintenance margin is the same for longs and shorts." | It is 25% for long stock and 30% for short stock, before any higher firm levels. |

---

## VIII. Open Questions

- **The new day trading rules.** Removing the $25,000 minimum lets smaller accounts day trade. Whether intraday margin protects them as well, and how firms build the systems, is not yet known.
- **Initial margin at 50%.** Regulation T's 50% has not changed since 1974, while portfolio margin and futures use risk-based models. Whether fixed percentages still make sense is debated.
- **Hidden leverage.** Total return swaps and other derivatives let large investors take leverage outside margin rules, as the Archegos collapse showed. How to see and limit that leverage is open.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz securities-practice.margin-accounts` to record how you did and schedule reviews.

1. [recall] What is the Regulation T initial margin for stock, and what is the FINRA minimum equity?
   <details><summary>Answer</summary>

   50% of the purchase price, and $2,000 (or the full price if the purchase is less than $2,000).
   </details>

2. [apply] A customer buys $3,000 of stock on margin in a new account. How much must they deposit?
   <details><summary>Answer</summary>

   $2,000, the FINRA minimum, which is more than the $1,500 Regulation T amount.
   </details>

3. [apply] A customer buys 500 shares at $60 with a $15,000 debit. Below what price does a 25% maintenance call start?
   <details><summary>Answer</summary>

   LMV = $15,000 ÷ 0.75 = $20,000, which is $40 a share.
   </details>

4. [apply] A long account has LMV $80,000 and debit $30,000. What are the equity, excess equity and buying power, assuming SMA equals excess equity?
   <details><summary>Answer</summary>

   Equity $50,000; Regulation T requirement $40,000; excess equity $10,000; buying power $20,000.
   </details>

5. [explain] Why does SMA not fall when prices fall?
   <details><summary>Answer</summary>

   SMA is a line of credit that the customer has already earned. It falls only when used, although the customer cannot use it if that would take equity below maintenance.
   </details>

6. [apply] A customer shorts 200 shares at $50 and deposits the Regulation T amount. What is the credit balance, and at what price does a 30% maintenance call start?
   <details><summary>Answer</summary>

   Credit $15,000 ($10,000 proceeds + $5,000 deposit). Call when SMV > $15,000 ÷ 1.3 = $11,538, which is $57.69 a share.
   </details>

7. [recall] What replaced the pattern day trader rules in 2026, and when did it take effect?
   <details><summary>Answer</summary>

   FINRA's intraday margin standards in Rule 4210, effective June 4, 2026, with a phase-in allowed until October 20, 2027.
   </details>

8. [misconception] "My broker sold my shares in a fall without calling me, so it broke the rules." What is wrong?
   <details><summary>Answer</summary>

   The margin agreement lets the firm sell without notice and choose which securities to sell. A call is a courtesy, not a right.
   </details>

---

## Key References

- **Federal Reserve (2026).** Regulation T, Credit by Brokers and Dealers (12 CFR 220). https://www.ecfr.gov/current/title-12/chapter-II/subchapter-A/part-220
- **FINRA (2026a).** Rule 4210 (Margin Requirements) and Rule 2264 (Margin Disclosure Statement). https://www.finra.org/rules-guidance/rulebooks/finra-rules/4210
- **FINRA (2026b).** "Understanding Margin Accounts, Why Brokers Do What They Do." Investor Insights. https://www.finra.org/investors/insights/margin-accounts
- **FINRA (2026c).** Regulatory Notice 26-10, "FINRA Adopts New Intraday Margin Standards to Replace the Day Trading Margin Requirements." https://www.finra.org/rules-guidance/notices/26-10
- **SEC (2026).** Rule 15c3-3, Customer Protection: Reserves and Custody of Securities (17 CFR 240.15c3-3). https://www.ecfr.gov/current/title-17/chapter-II/part-240/subject-group-ECFR4ff7ed9e3b6d9e6/section-240.15c3-3

---

## Glossary

| Term | Definition |
|------|------------|
| **Margin** | Buying securities partly with money borrowed from the broker. |
| **Debit balance** | The amount a customer owes the broker in a margin account. |
| **Leverage** | Controlling more assets than one's own money, which magnifies gains and losses. |
| **Regulation T** | The Federal Reserve rule on credit by brokers, setting initial margin. |
| **Initial margin** | The part of a margin purchase the customer must pay: 50% under Regulation T. |
| **Minimum equity** | FINRA's $2,000 minimum to open a margin position. |
| **Marginable security** | A security a firm may lend against. |
| **Long market value** | The current value of securities held long in a margin account. |
| **Equity** | Account value the customer owns: LMV minus debit, or credit minus SMV. |
| **Maintenance margin** | The least equity that must stay in the account: 25% long, 30% short. |
| **House requirement** | A firm's own maintenance level, higher than FINRA's. |
| **Margin call** | A demand to deposit cash or securities to restore equity. |
| **Excess equity** | Equity above the Regulation T requirement. |
| **Special memorandum account** | A line of credit built from excess equity, deposits and sales. |
| **Buying power** | Marginable stock that SMA could buy: twice the SMA. |
| **Restricted account** | An account with equity below 50% but above maintenance. |
| **Short market value** | The current cost of buying back shares sold short. |
| **Credit balance** | Short sale proceeds plus the customer's deposit. |
| **Pattern day trader** | Under the pre-2026 rules, a customer making four or more day trades in five business days. |
| **Intraday margin deficit** | A shortfall in margin found during the day under FINRA's 2026 standards. |
| **Margin disclosure statement** | The FINRA Rule 2264 warning about margin risks. |
| **Rehypothecation** | A firm pledging customers' securities, up to 140% of their debit. |
