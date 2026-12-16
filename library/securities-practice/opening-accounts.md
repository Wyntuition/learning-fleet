---
type: concept-primer
title: Opening Customer Accounts
status: stable
node: securities-practice.opening-accounts
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15. See reports/fact-check/opening-accounts.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Opening Customer Accounts

Every relationship between a broker-dealer and a customer starts with an account, and opening it properly protects both sides. The firm must know who the customer is, check that they are not laundering money, record their finances and goals, and set the account up in the right legal form: who owns it, who may trade in it, and what happens if an owner dies. This primer explains know-your-customer and identity rules, the main account registrations, cash, margin and options accounts, discretionary authority and powers of attorney, protections for older customers, and privacy rules.

This primer teaches. It does not qualify anyone to open accounts, and it is not exam preparation material approved by FINRA. It covers US rules; state law governs some ownership questions. Rules change: check FINRA's current rules.

Sister primers: [How Securities Are Regulated](securities-regulation.md), [Registration, Conduct and Prohibited Practices](professional-conduct.md)

---

## I. Knowing the Customer

### The new account and the customer profile

FINRA Rule 2090, **know your customer**, requires firms to use reasonable diligence to know the essential facts about every customer, both when the account is opened and afterward (FINRA 2026). The **new account form** records, under FINRA Rule 4512 and SEC record-keeping rules:

- Name, residence, date of birth and tax identification number.
- Whether the customer is of legal age, and their employment.
- The name of the representative and the signature of the principal who accepts the account.
- For a recommended product, the investment profile: financial situation, net worth, income, tax status, objectives, experience, time horizon, liquidity needs and risk tolerance (see Suitability and Best Interest).

Firms must also make a reasonable effort to obtain the name of a **trusted contact person**, someone the firm may call if it cannot reach the customer or suspects financial exploitation. A customer may decline to give a trusted contact or some financial details; the firm can still open the account, but it must take this into account when making recommendations.

```mermaid
flowchart TD
  A["Customer applies"] --> B["Verify identity (CIP) and check sanctions lists"]
  B --> C["Collect profile: finances, objectives, experience, risk tolerance"]
  C --> D["Choose registration and account type; sign agreements"]
  D --> E["Principal reviews and approves the account"]
  E --> F["Send privacy notice and account record to customer"]
  F --> G["Keep profile current: update at least every 36 months"]
```

Firms must send customers a copy of their account record within 30 days of opening and at least every 36 months after, so customers can correct it.

---

## II. Identity and Money Laundering

### The customer identification program

Under the USA PATRIOT Act of 2001, every broker-dealer must run a **customer identification program** (CIP). Before opening an account, it must collect at least the customer's name, date of birth (for a person), address, and an identification number, such as a Social Security number, and then verify the identity using documents or other means (FinCEN 2026).

Firms must also:

- Check customers against the **OFAC** list of Specially Designated Nationals and Blocked Persons kept by the Treasury's Office of Foreign Assets Control. Doing business with a listed person is banned.
- For accounts of companies and other legal entities, identify each **beneficial owner**: every person who owns 25% or more, and one person with significant control, such as the chief executive (FinCEN's Customer Due Diligence rule, in force since 2018).
- Monitor accounts and file suspicious activity reports when they suspect money laundering, terrorist finance or fraud.

---

## III. Account Registrations

### Who owns the account

The **account registration** says who owns the account and who may act for it (FINRA 2026):

| Registration | Owners and control | What happens on death |
|---|---|---|
| Individual | One owner | Goes to the owner's estate (unless TOD) |
| **Joint tenants with right of survivorship** (JTWROS) | Two or more owners with equal, undivided interests | Passes to the surviving owners, outside the will |
| **Tenants in common** (TIC) | Two or more owners, each with a set share, which can be unequal | The deceased owner's share goes to their estate |
| **Transfer on death** (TOD) | Individual or joint owner names beneficiaries | Passes directly to the named beneficiaries, avoiding probate |
| Custodial (UGMA/UTMA) | Held by a custodian for one minor | Goes to the minor's estate |
| Trust | The trustee acts under the trust document | Governed by the trust |
| Corporation, partnership, LLC | Authorized officers or partners act | The entity continues |
| Estate | The executor or administrator acts for the deceased | Distributed under the will or law |

**Worked example.** Ana and Ben own a $200,000 account. If it is JTWROS and Ana dies, Ben owns all of it at once, whatever Ana's will says. If it is TIC with shares of 60% and 40%, Ana's 60% ($120,000) goes to her estate and is distributed under her will. In joint accounts, any owner can usually place trades, but checks are made out to all owners, and mail goes to the address on record.

### Custodial accounts for minors

Minors cannot legally own securities in their own name or sign contracts. A custodial account under the Uniform Gifts to Minors Act (**UGMA**) or Uniform Transfers to Minors Act (**UTMA**) solves this (NASAA 2026):

- One **custodian** manages the account for one minor. There are no joint custodians and no joint minors.
- The account uses the minor's Social Security number, and the minor owns the assets.
- Gifts into the account are irrevocable: they cannot be taken back.
- The custodian must manage the account prudently for the minor's benefit. Margin trading is not allowed.
- When the minor reaches the age set by state law (often 18 or 21), the assets must be transferred to them.

UTMA, adopted by most states, allows a wider range of assets, such as real estate, than UGMA.

### Entity, trust and estate accounts

For accounts of organizations and trusts, the firm needs documents that show who may act (FINRA 2026):

- A corporation: a **corporate resolution** naming the officers who may trade, and, for margin, a charter or bylaws that allow it.
- A partnership: a partnership agreement.
- A trust: the trust agreement, naming the trustees and their powers.
- An estate: court documents such as letters testamentary that appoint the executor.

---

## IV. Account Types

### Cash, margin and options accounts

Separately from who owns it, an account has a type that sets what it can do:

- In a **cash account**, the customer pays in full for every purchase, by the settlement date. Selling a security before paying for it in a cash account (free-riding) leads to a 90-day freeze, during which the customer must pay in full before any purchase.
- A **margin account** lets the customer borrow from the firm to buy securities, and is needed for short selling. The customer signs a margin agreement: a credit agreement (the loan terms), a **hypothecation** agreement (pledging the securities as collateral and letting the firm re-pledge them to a bank), and, optionally, a loan consent letting the firm lend the securities to short sellers. The Margin Accounts primer covers this.
- An options account needs the options disclosure document, approval by a principal and an options agreement (see How Options Work).

Retirement accounts, such as IRAs, are covered in Retirement and Education Accounts.

---

## V. Authority to Trade

### Discretion and powers of attorney

Normally the customer approves every trade. **Discretionary authority** lets the representative decide without asking. Discretion means choosing any of the asset (which security), the action (buy or sell) or the amount (how many) (FINRA Rule 3260):

- It requires the customer's written authorization (a trading authorization or limited **power of attorney**), accepted in writing by the firm, before the first discretionary trade.
- A principal must approve each discretionary trade promptly and review the account often for excessive trading.

**Time and price discretion** is different. If a customer has chosen the security, action and amount, and lets the representative choose only when and at what price to trade, no written authority is needed. Under Rule 3260, this time and price discretion lasts only for the day it is given, unless the customer gives written instructions otherwise.

Other powers of attorney:

- A full power of attorney lets someone trade and also withdraw money and securities.
- A durable power of attorney stays in effect if the customer becomes incapacitated. A non-durable power of attorney ends then. All powers of attorney end at the customer's death.

---

## VI. Protecting Customers

### Older customers and privacy

**Financial exploitation** of older adults is a growing problem. FINRA Rule 2165 lets a firm place a temporary hold on a disbursement, or a transaction, in the account of a customer aged 65 or older, or an adult with a mental or physical impairment, if it reasonably believes they are being financially exploited. The firm must notify the account parties and the trusted contact person, investigate, and the hold lasts for a limited time unless extended. Many states also require firms to report suspected elder exploitation.

**Regulation S-P**, the SEC's privacy rule, requires firms to:

- Give customers a privacy notice when the relationship begins, and in many cases each year, explaining what personal information they share.
- Let customers opt out of sharing their information with non-affiliated third parties, with some exceptions.
- Protect customer records. Amendments adopted in 2024 require firms to have an incident response program and to notify affected customers of breaches of sensitive information, generally within 30 days.

---

## VII. How We Know

- The requirements are in FINRA rules (2090, 2165, 3260, 4512), SEC rules (including the books and records rule 17a-3 and Regulation S-P), and the Bank Secrecy Act rules enforced by FinCEN, all public.
- Ownership rules for joint, TOD and custodial accounts come from state law, which differs in details such as the age of majority for UTMA accounts.
- FINRA's annual regulatory oversight report lists the account-opening failures its exams find most often, such as weak identity checks and missing trusted contact requests.

---

## VIII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A customer who won't give financial details can't open an account." | The firm can open it, but must take the missing information into account before recommending. |
| "A will controls everything in a joint account." | In a JTWROS account, the survivor takes the whole account regardless of the will. |
| "A parent can take money back from a child's UTMA account." | Gifts to a custodial account are irrevocable and belong to the minor. |
| "A customer saying 'buy what you like' on the phone gives discretion." | Discretion needs written authorization accepted by the firm before the first discretionary trade. |
| "A power of attorney survives death." | Every power of attorney ends at the customer's death. |
| "The trusted contact can trade the account." | A trusted contact cannot trade or withdraw; they are someone the firm can call. |

---

## IX. Open Questions

- **Digital account opening.** Online and app-based account opening makes identity checks harder to do well. How to balance speed and fraud prevention is an active question.
- **Elder exploitation.** Rules allowing holds have helped, but firms worry about liability for holding a customer's money. How far firms should go is debated.
- **Beneficial ownership reporting.** The Corporate Transparency Act of 2021 was meant to create a federal database of beneficial owners, but its reach was sharply narrowed in 2025. How firms will verify ownership of small companies is unsettled.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz securities-practice.opening-accounts` to record how you did and schedule reviews.

1. [recall] What four items must a customer identification program collect at a minimum?
   <details><summary>Answer</summary>

   Name, date of birth, address and an identification number.
   </details>

2. [recall] Who is a beneficial owner under the Customer Due Diligence rule?
   <details><summary>Answer</summary>

   Every person who owns 25% or more of the legal entity, plus one person with significant control.
   </details>

3. [apply] Carla and Dev own an account as tenants in common, 70% and 30%. Dev dies. What happens to his share?
   <details><summary>Answer</summary>

   Dev's 30% goes to his estate, not to Carla.
   </details>

4. [recall] Name three rules for UGMA/UTMA accounts.
   <details><summary>Answer</summary>

   Any three of: one custodian and one minor; the minor's Social Security number; gifts are irrevocable; no margin; assets pass to the minor at the age set by state law.
   </details>

5. [explain] What is the difference between full discretion and time and price discretion?
   <details><summary>Answer</summary>

   Full discretion lets the representative choose the asset, action or amount, and needs written authorization. Time and price discretion only lets them choose when and at what price, needs no written authority, and lasts only for the day given.
   </details>

6. [recall] What does a margin agreement include?
   <details><summary>Answer</summary>

   A credit agreement, a hypothecation agreement and, optionally, a loan consent.
   </details>

7. [apply] A 72-year-old customer asks to wire $80,000 to a new "friend" abroad, and the firm suspects a scam. What can it do?
   <details><summary>Answer</summary>

   Under FINRA Rule 2165 it may place a temporary hold on the disbursement, notify the account parties and the trusted contact, and investigate.
   </details>

8. [misconception] "My father gave me power of attorney, so I can run his account after he dies." What is wrong?
   <details><summary>Answer</summary>

   A power of attorney ends at death. The estate's executor, appointed by a court, takes over.
   </details>

---

## Key References

- **FINRA (2026).** Rules 2090 (Know Your Customer), 2165 (Financial Exploitation of Specified Adults), 3260 (Discretionary Accounts), 4512 (Customer Account Information); Series 7 content outline. https://www.finra.org/rules-guidance/rulebooks/finra-rules
- **FinCEN (2026).** Customer Identification Program rule (31 CFR 1023.220) and Customer Due Diligence rule. https://www.fincen.gov/resources/statutes-and-regulations/cdd-final-rule
- **OFAC.** Specially Designated Nationals and Blocked Persons List. US Department of the Treasury. https://ofac.treasury.gov/specially-designated-nationals-and-blocked-persons-list-sdn-human-readable-lists
- **SEC (2024).** "Regulation S-P: Privacy of Consumer Financial Information and Safeguarding Customer Information." Final rule, May 2024. https://www.sec.gov/rules-regulations/2024/05/s7-05-23
- **NASAA (2026).** Uniform Transfers to Minors Act and state law resources. https://www.nasaa.org/

---

## Glossary

| Term | Definition |
|------|------------|
| **Know your customer** | The duty to know the essential facts about every customer. |
| **New account form** | The record of a customer's identity, profile and account details. |
| **Trusted contact person** | Someone the firm may contact about the customer's welfare; cannot trade. |
| **Customer identification program** | The required process to collect and verify customer identity. |
| **OFAC** | The Treasury office that keeps the list of blocked persons. |
| **Beneficial owner** | A person owning 25% or more of, or controlling, a legal entity. |
| **Account registration** | The legal form of ownership and control of an account. |
| **Joint tenants with right of survivorship** | Joint ownership where survivors take the whole account. |
| **Tenants in common** | Joint ownership in set shares that pass to each owner's estate. |
| **Transfer on death** | A registration that passes the account directly to named beneficiaries. |
| **UGMA** | Uniform Gifts to Minors Act custodial account. |
| **UTMA** | Uniform Transfers to Minors Act custodial account, allowing more asset types. |
| **Custodian** | The adult who manages a custodial account for a minor. |
| **Corporate resolution** | A document naming who may act for a corporation's account. |
| **Cash account** | An account in which purchases are paid in full. |
| **Margin account** | An account in which the customer can borrow from the firm. |
| **Hypothecation** | Pledging securities as collateral for a margin loan. |
| **Discretionary authority** | Written permission for a representative to choose the asset, action or amount. |
| **Power of attorney** | A legal authority to act for another person. |
| **Time and price discretion** | Choosing only when and at what price; valid for the day given. |
| **Financial exploitation** | Misuse of an older or vulnerable person's money. |
| **Regulation S-P** | The SEC's rule on customer privacy and data protection. |
