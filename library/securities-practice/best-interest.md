---
type: concept-primer
title: Suitability and Best Interest
status: stable
node: securities-practice.best-interest
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/best-interest.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Suitability and Best Interest

A recommendation from a broker is not neutral. The representative usually earns more from some products than others, the firm may favor its own funds, and the customer often cannot judge the advice. For decades, US brokers had to make recommendations that were suitable for the customer. Since June 2020, the SEC's Regulation Best Interest (Reg BI) has required more for retail customers: the recommendation must be in the customer's best interest, and the firm must not put its own interest first. This primer explains the customer's investment profile, the four obligations of Reg BI, how the care obligation is tested, how firms handle conflicts, Form CRS, FINRA's suitability rule for customers Reg BI does not cover, and how these standards compare with an adviser's fiduciary duty.

This primer teaches. It does not qualify anyone to make recommendations, and it is not exam preparation material approved by FINRA. It is not investment advice. It covers US rules as of December 2026. Rules change: check the current text with the SEC and FINRA.

Sister primers: [How Securities Are Regulated](securities-regulation.md), [Quotes, Orders and Execution](orders-and-execution.md)

---

## I. The Customer's Profile

### Knowing what the customer needs

A **recommendation** is a communication that, given its content and context, would reasonably be seen as a call to action: to buy, sell or hold a security, to follow an investment strategy, or to open a type of account. A general education piece or a list of a firm's products is not a recommendation; "you should buy this fund" is.

Every recommendation starts from the customer's **investment profile**. FINRA Rule 2111 and Reg BI list the facts a firm should make a reasonable effort to learn (FINRA 2026a):

- Age, other investments, financial situation and needs, and tax status.
- Investment objectives, such as income, growth or preserving capital.
- Investment experience and time horizon.
- Liquidity needs: how much the customer may need in cash, and when.
- **Risk tolerance**: how much loss the customer is willing and able to bear.

The profile is gathered when the account is opened (see Opening Customer Accounts on this shelf) and must be kept current. If the customer will not give some facts, the representative must weigh what is missing before recommending anything.

---

## II. Regulation Best Interest

### What Reg BI requires

The SEC adopted **Regulation Best Interest** in June 2019, and firms had to comply from June 30, 2020. It applies when a broker-dealer or one of its representatives makes a recommendation to a **retail customer**: a natural person, or their legal representative, who uses the recommendation mainly for personal, family or household purposes. There is no wealth test; a rich individual is still a retail customer (SEC 2019a).

The general rule is that the firm must act in the retail customer's best interest at the time of the recommendation, without placing its own financial or other interest ahead of the customer's. Reg BI does not require the firm to find the single best product in the market, and it does not create a duty to monitor the account after the recommendation unless the firm agrees to.

The three standards a learner meets most often compare as follows:

| | FINRA suitability (Rule 2111) | Regulation Best Interest | Adviser fiduciary duty |
|---|---|---|---|
| Who owes it | Broker-dealers, to customers Reg BI does not cover | Broker-dealers, to retail customers | Investment advisers, to all clients |
| When it applies | Each recommendation | Each recommendation, including account type | The whole relationship |
| Core test | Suitable for the customer | In the customer's best interest; firm's interest not first | Best interest, with full and fair disclosure of conflicts |
| Ongoing monitoring | No | No, unless agreed | Yes, as fits the relationship |
| Source | FINRA rule | SEC rule (1934 Act) | Advisers Act of 1940, SEC 2019 interpretation |

### The four obligations

The general rule is met by meeting four component obligations (SEC 2019a):

1. **Disclosure obligation**: before or at the time of the recommendation, tell the customer in writing the material facts about the relationship, including the capacity in which the representative is acting, fees and costs, the type and scope of services, limits on the products offered, and material conflicts of interest. A representative of a broker-dealer who is not also registered as an investment adviser is presumed to break this obligation if they call themselves an "adviser" or "advisor."
2. **Care obligation**: use reasonable diligence, care and skill when recommending (see the next section).
3. **Conflict of interest obligation**: have written policies to identify and deal with conflicts (see Conflicts).
4. **Compliance obligation**: have written policies and procedures reasonably designed to achieve compliance with Reg BI as a whole, and test them.

---

## III. The Care Obligation

### Three bases and the alternatives

The **care obligation** has three parts, which echo FINRA's older suitability tests:

- **Reasonable basis**: the representative understands the product's risks, rewards and costs well enough to believe it could be in the best interest of at least some retail customers. A representative who cannot explain a complex product cannot recommend it.
- **Customer-specific** basis: the recommendation is in the best interest of this customer, given their investment profile.
- A reasonable series of transactions: a series of recommended trades, each reasonable on its own, is not excessive when viewed together.

The SEC says costs must always be considered, and the representative should consider **reasonably available alternatives** offered by the firm. A higher-cost product can be recommended only if something about it makes it the better choice for this customer.

```mermaid
flowchart TD
  A["Gather and update the investment profile"] --> B["Reasonable basis: do I understand the product and its costs?"]
  B --> C["Consider reasonably available alternatives at the firm"]
  C --> D["Customer-specific: is it in this customer's best interest?"]
  D --> E["Series of trades: is the overall trading excessive?"]
  E --> F["Disclose material facts and conflicts; document the reasons"]
```

Worked example: a 68-year-old retired customer with moderate risk tolerance needs income and may need cash for medical costs. The representative considers a non-traded real estate fund paying 7% with an upfront cost of about 9% and limited ability to sell, and a low-cost investment-grade bond fund yielding 4.5% that can be sold any day. The high cost and poor liquidity of the first conflict with the customer's liquidity needs, so recommending it would be hard to defend under the care obligation, even though its stated yield is higher.

### Excessive trading

**Churning** is excessive trading in a customer's account to generate commissions. Under Reg BI, and FINRA's quantitative suitability rule since 2020, a firm can break the rule without having control over the account; it is enough that the representative recommended the trades. Two ratios are used as signs (FINRA 2026a):

- **Turnover rate**: total purchases in a year ÷ average equity in the account.
- **Cost-to-equity ratio**: total commissions and costs in a year ÷ average equity. This is the return the account needs just to break even.

Worked example: an account has average equity of $100,000. In a year, the representative recommends purchases of $750,000, and the customer pays $25,000 in commissions and markups. The turnover rate is 750,000 ÷ 100,000 = 7.5, and the cost-to-equity ratio is 25,000 ÷ 100,000 = 25%. FINRA cases have often treated turnover above 6 or a cost-to-equity ratio above 20% as strong signs of excessive trading, so this account would need a very good explanation.

---

## IV. Conflicts

### Identifying and managing conflicts

The conflict of interest obligation requires firms to have written policies that:

- Identify all conflicts tied to recommendations, and either disclose them or eliminate them.
- Identify and mitigate conflicts that give representatives an incentive to put the firm's or their own interest first, such as higher payouts on some products.
- Identify and disclose limits on what products the firm offers, such as only its own funds, and make sure those limits do not lead to recommendations against the customer's interest.
- Eliminate any **sales contest**, sales quota, bonus or non-cash compensation based on selling specific securities or specific types of securities within a limited period of time (SEC 2019a).

Firms can still be paid by commissions; Reg BI does not ban conflicts, it requires firms to manage them. In its first Reg BI enforcement action, in June 2022, the SEC charged Western International Securities and five of its brokers with recommending high-risk, illiquid bonds to retail customers without a reasonable basis (SEC 2022).

---

## V. Form CRS

### The relationship summary

Broker-dealers and investment advisers that serve retail investors must give them **Form CRS**, a customer or client relationship summary, in plain English. It is limited to two pages, or four for a firm that is both a broker-dealer and an adviser (SEC 2019b). It covers:

- The services the firm offers, and the fees and costs the customer will pay.
- The standard of conduct the firm owes and its conflicts of interest.
- Whether the firm or its people have legal or disciplinary history, with a pointer to Investor.gov/CRS.
- How to get more information, plus "conversation starters": questions customers are encouraged to ask, such as "How will you choose investments to recommend to me?"

A broker-dealer must deliver it before or at the earliest of a recommendation, placing an order or opening an account. An adviser must deliver it before or at the time it enters into an advisory contract. The firm must update it within 30 days of a material change.

---

## VI. FINRA Suitability and Other Standards

### Where FINRA Rule 2111 still applies

Since 2020, FINRA Rule 2111 has not applied to recommendations covered by Reg BI. It still governs recommendations to customers who are not retail customers, chiefly businesses and institutions (FINRA 2026a). Its **suitability** obligations are the same three as the care obligation's bases: reasonable-basis, customer-specific, and **quantitative suitability**.

For an **institutional customer**, such as a bank, an insurance company, or any person with at least $50 million in total assets, the firm is excused from customer-specific suitability if it has a reasonable basis to believe the customer can evaluate risks on its own, and the customer says it is using its own judgment.

### Fiduciaries and rollovers

Investment advisers owe a **fiduciary duty** under the Advisers Act: a duty of care and a duty of loyalty over the whole relationship, including monitoring at a frequency that fits the agreement (SEC 2019c). A person who is both a broker representative and an adviser representative must make clear which role they are acting in for each recommendation.

A recommendation to move money out of a workplace retirement plan into an IRA, a **rollover**, is a recommendation under Reg BI, and the firm must weigh the plan's costs, investment choices and services against the IRA's. If the advice also makes the firm an investment advice fiduciary under ERISA, the Department of Labor's exemption PTE 2020-02 requires it to document why the rollover is in the customer's best interest. The Department's 2024 Retirement Security Rule, which would have widened who counts as a fiduciary, was blocked by federal courts in July 2024 and removed in March 2026 after the courts vacated it (DOL 2026).

---

## VII. How We Know

- The rules are public: Regulation Best Interest and Form CRS (SEC Release 34-86031 and 34-86032), the SEC's 2019 interpretation of the adviser fiduciary duty, and FINRA Rule 2111 with its supplementary material.
- FINRA's annual regulatory oversight reports list Reg BI exam findings, such as representatives not considering reasonably available alternatives, or not documenting rollover recommendations.
- Studies of broker advice before Reg BI, including the SEC's 2011 staff study on broker and adviser standards, found that many investors could not tell brokers from advisers, which led to Form CRS.

---

## VIII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Best interest means the cheapest product." | Cost is always considered, but a higher-cost product can be in the customer's best interest if there is a reason. |
| "Reg BI makes brokers fiduciaries." | Reg BI is a best interest standard for each recommendation; it does not create the adviser's ongoing fiduciary duty. |
| "Reg BI only covers small investors." | It covers any natural person using the advice for personal purposes, however wealthy. |
| "Churning requires control of the account." | Since 2020, a series of recommended trades can be excessive without control. |
| "Disclosing a conflict is enough." | Some conflicts must be mitigated, and sales contests on specific products must be eliminated. |
| "Brokers can call themselves financial advisors." | A broker representative who is not also an adviser representative is presumed to break Reg BI by using "adviser" or "advisor." |

---

## IX. Open Questions

- **Does Reg BI change outcomes?** Exam findings show many firms still struggle to document alternatives and costs. Whether customers get better advice than under suitability is hard to measure.
- **One standard or two?** Some argue that brokers and advisers should owe the same fiduciary duty; others say commission-based advice serves small investors who would not pay advisory fees.
- **Retirement advice.** With the 2024 Department of Labor rule vacated, how far ERISA fiduciary rules reach for one-time rollover and annuity advice remains contested.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz securities-practice.best-interest` to record how you did and schedule reviews.

1. [recall] Who is a retail customer under Reg BI?
   <details><summary>Answer</summary>

   A natural person, or their legal representative, who uses a broker-dealer's recommendation mainly for personal, family or household purposes. There is no wealth test.
   </details>

2. [recall] Name the four component obligations of Reg BI.
   <details><summary>Answer</summary>

   Disclosure, care, conflict of interest and compliance.
   </details>

3. [explain] What does "reasonably available alternatives" add to the care obligation?
   <details><summary>Answer</summary>

   The representative must consider other products the firm offers, including their costs, and must have a reason to prefer a higher-cost choice for this customer.
   </details>

4. [apply] An account has average equity of $200,000, purchases of $1,400,000 and costs of $30,000 in a year. What are the turnover and cost-to-equity ratios, and are they warning signs?
   <details><summary>Answer</summary>

   Turnover 7.0 and cost-to-equity 15%. Turnover above 6 is a strong sign of excessive trading even though the cost ratio is below 20%.
   </details>

5. [recall] What must a firm eliminate under the conflict of interest obligation?
   <details><summary>Answer</summary>

   Sales contests, quotas, bonuses and non-cash compensation based on selling specific securities or types of securities within a limited period.
   </details>

6. [recall] How long can Form CRS be, and when must a broker-dealer deliver it?
   <details><summary>Answer</summary>

   Two pages (four for a dual registrant), before or at the earliest of a recommendation, an order or opening an account.
   </details>

7. [apply] A broker representative recommends that a 40-year-old roll their 401(k) into an IRA. Which rules apply, and what must the firm weigh?
   <details><summary>Answer</summary>

   Reg BI applies, since a rollover is a recommendation. The firm must weigh the plan's costs, choices and services against the IRA's; if it is an ERISA fiduciary, PTE 2020-02 also requires a documented reason.
   </details>

8. [misconception] "Under Reg BI, my broker must keep watching my account and tell me when to sell." What is wrong?
   <details><summary>Answer</summary>

   Reg BI applies at the time of each recommendation. It creates no duty to monitor unless the firm agrees to provide monitoring.
   </details>

---

## Key References

- **SEC (2019a).** "Regulation Best Interest: The Broker-Dealer Standard of Conduct." Release 34-86031. https://www.sec.gov/regulation-best-interest
- **SEC (2019b).** "Form CRS Relationship Summary." Release 34-86032. https://www.sec.gov/regulation-best-interest
- **SEC (2019c).** "Commission Interpretation Regarding Standard of Conduct for Investment Advisers." Release IA-5248. https://www.sec.gov/rules-regulations/2019/06/commission-interpretation-regarding-standard-conduct-investment-advisers
- **SEC (2022).** "SEC Charges Firm and Five Brokers With Violations of Reg BI." Press release 2022-110. https://www.sec.gov/news/press-release/2022-110
- **FINRA (2026a).** Rule 2111 (Suitability) and Supplementary Material; Regulation Best Interest key topic page. https://www.finra.org/rules-guidance/rulebooks/finra-rules/2111
- **DOL (2026).** "US Department of Labor removes 2024 Retirement Security Rule." News release, March 18, 2026. https://www.dol.gov/newsroom/releases/ebsa/ebsa20260318

---

## Glossary

| Term | Definition |
|------|------------|
| **Recommendation** | A communication that reasonably reads as a call to buy, sell, hold or open an account. |
| **Investment profile** | The customer facts a firm uses to judge a recommendation. |
| **Risk tolerance** | How much loss a customer is willing and able to bear. |
| **Regulation Best Interest** | The SEC's 2019 standard of conduct for broker-dealers recommending to retail customers. |
| **Retail customer** | A natural person using a recommendation mainly for personal purposes. |
| **Disclosure obligation** | Reg BI's duty to disclose material facts and conflicts in writing. |
| **Care obligation** | Reg BI's duty of reasonable diligence, care and skill in recommending. |
| **Conflict of interest obligation** | Reg BI's duty to identify and disclose, mitigate or eliminate conflicts. |
| **Compliance obligation** | Reg BI's duty to have and test written policies for the whole rule. |
| **Reasonable basis** | Understanding a product well enough to believe it suits some customers. |
| **Customer-specific** | In the best interest of this customer, given their profile. |
| **Reasonably available alternatives** | Other products at the firm that the representative should consider. |
| **Churning** | Excessive trading to generate commissions. |
| **Turnover rate** | Yearly purchases divided by average equity. |
| **Cost-to-equity ratio** | Yearly costs divided by average equity: the return needed to break even. |
| **Sales contest** | A reward for selling specific products in a limited period; banned under Reg BI. |
| **Form CRS** | The short relationship summary given to retail investors. |
| **Suitability** | FINRA's standard that a recommendation fit the customer. |
| **Quantitative suitability** | The test that a series of trades is not excessive. |
| **Institutional customer** | A bank, insurer or person with at least $50 million in assets, under FINRA rules. |
| **Fiduciary duty** | An adviser's duty of care and loyalty over the whole relationship. |
| **Rollover** | Moving money from a workplace retirement plan into an IRA. |
