---
type: concept-primer
title: Settlement, Records and Complaints
status: stable
node: securities-practice.operations
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/operations.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Settlement, Records and Complaints

A trade takes a second to make and a day to finish. Behind every order a customer places, a broker-dealer and the market's utilities compare the trade, move the cash and the securities, record who owns what, pay out dividends, tell the customer what happened, and keep records that regulators can inspect years later. When something goes wrong, the firm must handle the customer's complaint and, if it cannot be settled, take part in arbitration. This "back office" work is part of the Series 7 and SIE exams because representatives must explain it to customers: when money is due, who gets a dividend, how an account moves to another firm, and how to complain. This primer explains clearing and settlement, dividend dates and corporate actions, confirmations, statements and account transfers, the rules that protect customer assets and records, and how complaints and disputes are handled.

This primer teaches. It does not qualify anyone to sell securities or give advice, and it is not exam preparation material approved by FINRA. It is not investment advice. Rules change: check the current text with the SEC and FINRA.

Sister primers: [How Stock Markets Work](../equity-investing/how-stock-markets-work.md), [How Securities Are Regulated](securities-regulation.md), [Retirement and Education Accounts](retirement-accounts.md)

---

## I. From Trade to Settlement

### Clearing and settlement

When a buyer and a seller trade on an exchange, they have only agreed. The trade is finished in two steps:

- **Clearing** confirms the details of the trade (security, quantity, price, the two firms), works out what each firm owes, and nets many trades together so that only the difference has to move.
- **Settlement** is the actual exchange: the buyer's firm pays cash and the seller's firm delivers the securities.

In the United States, most of this runs through the Depository Trust & Clearing Corporation (DTCC). Its National Securities Clearing Corporation (NSCC) clears trades in stocks, corporate and municipal bonds and ETFs. It becomes the buyer to every seller and the seller to every buyer (a central counterparty), so a firm that fails does not bring down the firms it traded with. Netting cuts the amount that must move by about 98% on a typical day (DTCC 2026). Options are cleared by the Options Clearing Corporation, and Treasury securities by the Fixed Income Clearing Corporation.

```mermaid
flowchart TD
    A[Monday: customer buys 100 shares; order filled on an exchange] --> B[Trade details sent to NSCC the same day]
    B --> C[NSCC compares the trade and becomes the central counterparty]
    C --> D[Trades are netted: each firm owes or receives one net amount per security]
    D --> E[Tuesday, T+1: firms pay or receive cash; DTC moves shares by book entry]
    E --> F[Customer's account shows the shares as settled]
```

Almost no paper certificates move. The Depository Trust Company (**DTC**) holds nearly all US securities in its vaults or in electronic form, registered in the name of its nominee, Cede & Co. A change of owner is only a book entry. Most customers' shares are held in **street name**: registered to the broker-dealer, which keeps records of which customer owns them. This makes trading and transfers fast; the customer is still the beneficial owner and gets dividends, votes and reports through the firm. A customer can ask to hold shares in their own name, by a physical certificate (rare now) or through the Direct Registration System at the company's transfer agent.

### Settlement cycles

**Regular way** settlement is the normal timetable for each kind of trade. Since May 28, 2024, regular-way settlement in the United States is **T+1**: one business day after the trade date (SEC 2023). It applies to stocks, ETFs, corporate and municipal bonds, and unit investment trusts. Options and government securities already settled T+1. Business days exclude weekends and the days markets are closed.

Examples:

- A trade on Monday, December 14, 2026 settles on Tuesday, December 15.
- A trade on Thursday, December 24, 2026 settles on Monday, December 28, because December 25 is a holiday and December 26 and 27 are a weekend.

Other timetables exist. **Cash settlement** means the trade settles the same day; it is used for money market instruments such as commercial paper and for trades a customer needs finished at once, such as a year-end sale for tax. A seller's option contract lets the seller deliver on a later date set in the trade. New issues that are not yet out trade "when, as and if issued" and settle when the securities exist.

Moving from T+2 to T+1 cut the time during which an unsettled trade could fail, and lowered the margin that clearing firms must post. The United Kingdom, the European Union and Switzerland move to T+1 on October 11, 2027 (FCA 2026). Settling the same day (T+0) is technically possible but would need all cash and securities to be in place before the trade, so for now it is debated, not planned.

Under Regulation T, a customer who buys in a cash account must pay by the payment date, which is two business days after the settlement date (S+2, or T+3 in practice under T+1). A customer who sells a security they have not paid for, or who buys and sells before paying, gets their account frozen for 90 days (freeriding).

### When settlement fails

A **fail to deliver** happens when the seller's firm does not deliver the securities on the settlement date, for example because a certificate was lost or a short seller could not borrow shares. The buyer's firm can then do a **buy-in**: buy the securities elsewhere and charge the extra cost to the firm that failed. A fail to receive is the same event seen from the buyer's side.

For short sales, Regulation SHO is stricter. A firm with a fail must close it out by buying or borrowing shares by the start of trading on the next settlement day, or it cannot sell those shares short again without first arranging to borrow them. Lists of securities with large, long fails ("threshold securities") are published every day. The rules were tightened after the 2008 crisis, when large fails were blamed for "naked" short selling.

---

## II. Dividends and Corporate Actions

### Dividend dates

Four dates decide who gets a dividend:

1. **Declaration date**: the board announces the dividend, its amount, the record date and the payable date.
2. **Ex-dividend date**: the first day the shares trade without the right to the coming dividend. A buyer on or after the ex-date does not get it; the seller does.
3. **Record date**: the day the company checks its records for the owners who will be paid.
4. **Payable date**: the day the dividend is paid.

```mermaid
flowchart TD
    A[Declaration date: board announces 50 cents a share] --> B[Wednesday Dec 16: last day to buy and receive the dividend]
    B --> C[Thursday Dec 17: ex-dividend date and record date]
    C --> D[Price opens about 50 cents lower, all else equal]
    D --> E[Payable date: dividend paid to owners of record]
```

A buyer gets the dividend only if their trade settles by the record date. Under T+1, a trade on the record date settles too late, so the **ex-dividend date** is the same day as the **record date**; to receive the dividend, a buyer must buy on the business day before. (Under T+2, the ex-date was one business day before the record date.) The exchange or FINRA sets the ex-date, not the company.

On the ex-date, the share price usually opens lower by about the amount of the dividend, because buyers no longer get it. A $50 share that pays a 50-cent dividend tends to open near $49.50. A dividend does not make a holder richer by itself: value moves from the share price to cash, and in a taxable account the cash is taxed.

There are exceptions. For dividends of 25% or more of the share value, the ex-date is the first business day after the payable date. Mutual funds are not traded on exchanges, so each fund sets its own ex-date, usually the day after the record date.

### Corporate actions

A corporate action is any event a company starts that changes its securities or its holders' rights. A broker-dealer must apply each one to every affected customer account:

- **Stock splits and stock dividends** add shares and lower the price per share; the value and the total cost basis stay the same.
- **Mergers and acquisitions** turn shares into cash, new shares or both.
- **Tender offers** invite holders to sell at a stated price; holders must choose whether to take part by a deadline.
- **Rights offerings** let holders buy new shares, usually at a discount, before others.
- **Bond calls** let issuers repay bonds early, and **maturities** repay them at the end.

Many corporate actions need a choice from the holder (voluntary actions), and the firm must tell customers in time to choose. Errors in corporate action processing are a well-known cause of losses at firms.

Shareholders vote on directors and other matters at the annual meeting. Most vote by **proxy**: they give someone else the right to vote their shares as they direct. Because most shares are held in street name, the broker-dealer must send the company's proxy materials and annual reports to the beneficial owners (usually through a processing agent) and vote as they instruct. Customers can choose whether the company may learn their identity (non-objecting or objecting beneficial owners).

---

## III. Telling the Customer

### Confirmations and statements

Under SEC Rule 10b-10, a firm must send a **confirmation** of each trade at or before the completion of the transaction (settlement). It shows:

- The trade date and time (or that the time is available on request), the security, quantity and price.
- Whether the firm acted as **agent** (broker, charging a commission) or as **principal** (dealer, selling from or buying for its own account with a markup or markdown).
- The commission, if the firm acted as agent.
- For bonds, the yield and, if the bond is callable, the yield to call where it is lower.
- For trades in corporate, agency and municipal bonds with retail customers, the markup or markdown in dollars and as a percentage when the firm bought or sold the same bond the same day (FINRA Rule 2232 and MSRB Rule G-15, since 2018).

An **account statement** shows holdings, their values, and all activity in the period. FINRA Rule 2231 requires one at least every calendar quarter for accounts with a balance or activity; most firms send one every month in which there is activity. Statements must tell customers to report any mistakes quickly and must state that SIPC protection does not cover market losses. Customers who receive statements and confirmations electronically must have agreed to it.

Statements are an important protection. A customer who reads them can spot unauthorized trades or excessive trading early, and a firm cannot later claim the customer did not know if it never sent them.

### Moving an account to another firm

A customer who wants to move their account to a new firm does not ask the old firm. They sign a transfer form at the new firm (the receiving firm), which sends the request through the Automated Customer Account Transfer Service, **ACATS**, run by NSCC. Under FINRA Rule 11870:

- The old firm (the carrying firm) must validate the request, or say why it will not (for example, the account numbers do not match), within one business day.
- It must then complete the transfer within three business days after validating.
- It cannot hold up a transfer because of a dispute about fees or because the customer owes it money; it can only take what is owed from the account.

Assets the new firm cannot hold, such as a proprietary mutual fund that only the old firm sells, cannot move in kind. The customer can sell them, leave them at the old firm, or move them to the fund's transfer agent. Representatives who change firms must not take customer records or contact customers in ways that break their old firm's agreements or the Protocol for Broker Recruiting, where their firms have signed it.

---

## IV. Records and Safeguards

### Protecting customer assets

Two SEC rules keep the money and securities of customers safe if a broker-dealer fails.

The **customer protection rule** (Rule 15c3-3) requires a firm that holds customer assets to:

- Keep possession or control of customers' fully paid and excess margin securities, in a good control location such as DTC, and not use them for its own business.
- Compute each week (each day for large firms, under amendments adopted in 2024) the amount of cash it owes customers, net of what customers owe it, and keep at least that amount in a special reserve bank account for the exclusive benefit of customers.

The **net capital rule** (Rule 15c3-1) requires each broker-dealer to hold enough liquid assets, after deductions ("haircuts") for the risk of its positions, to pay its debts and wind itself down in an orderly way. A firm whose capital falls below the minimum must stop doing business and tell the SEC and FINRA at once. These rules are why most failed broker-dealers return customer assets in full, with SIPC as a backstop when they do not.

### Books and records

The SEC's **books and records** rules say what a firm must record and how long it must keep it:

- **Rule 17a-3** lists the records a firm must make: blotters of every trade, ledgers of each account, order tickets, account information, complaints and others.
- **Rule 17a-4** says how long to keep them. Blotters and ledgers are kept for six years; most other records, including order tickets, confirmations and business communications, for three years. The first two years of each must be easy to access. Account records are kept for six years after the account is closed. Electronic records must be kept in a form that cannot be changed (WORM) or, since 2022, with a complete audit trail of changes.

Business communications include emails, texts and messages on any app used for business. From 2021 to 2024, the SEC alone fined more than 100 firms a total of over $2 billion for letting employees use personal messaging apps ("off-channel communications") that were not kept (SEC 2024).

Firms must also protect customers' personal information. Regulation S-P requires privacy notices and safeguards. Amendments adopted in 2024 require a written plan to respond to data breaches and notice to affected customers within 30 days; large firms had to comply from December 2025 and smaller firms from June 2026.

---

## V. Complaints and Disputes

### Handling complaints

A **written complaint** is any grievance by a customer, or someone acting for them, in writing (including email and text) about the firm's or a representative's activities. FINRA rules require firms to:

- Keep a record of every written complaint, with the action taken, for at least four years (FINRA Rule 4513).
- Report statistics on customer complaints to FINRA each quarter, by the 15th day of the month after the quarter ends (Rule 4530).
- Report within 30 days certain events, such as a complaint alleging theft or forgery, or a finding that the firm or a representative broke the securities laws.
- Update a representative's Form U4 when a written complaint alleges a sales practice violation and asks for $5,000 or more. Those complaints then show on BrokerCheck.

Oral complaints are not "written complaints" under these rules, but firms are expected to handle them and many record them. A representative must pass every complaint to a supervisor and must not settle a complaint privately with the customer without the firm's knowledge.

### Arbitration and mediation

Most brokerage account agreements contain a predispute **arbitration** clause. By signing, the customer agrees to settle disputes through FINRA Dispute Resolution Services instead of in court. The clause must be clearly marked in the agreement, and FINRA rules forbid firms from limiting customers' rights in it. FINRA does not allow class actions in its forum, so customers can still join class actions in court.

- A claim must be filed within six years of the event (the eligibility rule, Rule 12206). State laws may set shorter limits.
- A claim of $50,000 or less goes to **simplified arbitration**: one arbitrator decides on the papers, without a hearing, unless the customer asks for one.
- A claim from $50,000 to $100,000 has one arbitrator unless the parties agree to three. A claim above $100,000 has three, unless the parties agree to one (FINRA Rule 12401). A customer can choose a panel of only public arbitrators, with no one from the industry.
- Awards are final and binding. They can be set aside by a court only on narrow grounds, such as fraud or an arbitrator's clear bias, and must be paid within 30 days. Awards are public.

**Mediation** is an alternative. A neutral mediator helps the two sides reach their own settlement, which is not binding until both agree. It is faster and cheaper, and it can be used at any time during an arbitration. Disputes between firms and their employees, or between firms, also go to FINRA arbitration under a separate Industry Code.

```mermaid
flowchart TD
    A[Customer has a problem with the firm] --> B[Written complaint to the firm]
    B --> C{Resolved?}
    C -->|Yes| D[Firm records the complaint and resolution]
    C -->|No| E{How large is the claim?}
    E -->|$50,000 or less| F[Simplified arbitration: one arbitrator, on the papers]
    E -->|More than $50,000| G[Arbitration hearing: one or three arbitrators]
    F --> H[Final, binding award]
    G --> H
    E -->|Both sides agree| I[Mediation: non-binding unless settled]
```

---

## VI. How We Know

- The rules are public: SEC rules in the Code of Federal Regulations and FINRA's rulebook online. The SEC's 2023 release on T+1 gives the reasons for the change and the expected costs and benefits.
- What happened after the change is measured: DTCC and SIFMA published data showing the share of trades affirmed on trade date and the fail rate after May 2024, which stayed close to the levels under T+2.
- FINRA publishes arbitration statistics each month: the number of cases filed, how they end, and how often customers win an award.
- Record-keeping failures come to light through examinations and enforcement actions, such as the off-channel communications cases, which are published with their fines.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "I own my shares as soon as my order is filled." | The trade is agreed when filled, but it settles one business day later (T+1). |
| "If I buy on the record date, I get the dividend." | Under T+1 the ex-date is the record date, so a buyer on that day does not get it. Buy on the business day before. |
| "My shares in street name belong to the broker." | The broker is the registered holder, but the customer is the beneficial owner, and Rule 15c3-3 keeps those shares apart from the firm's. |
| "My old firm can keep my account until I pay its fees." | Under ACATS the old firm must validate in one business day and finish in three; it can take fees from the account but cannot hold up the transfer. |
| "A dividend makes my investment worth more." | The share price usually falls by about the dividend on the ex-date. Value moves from the price to cash. |
| "Arbitration awards can be appealed like court judgments." | Awards are final. A court can set one aside only on narrow grounds, such as fraud or bias. |

---

## VIII. Open Questions

- **T+0 and tokenization.** Settling trades instantly, perhaps with tokenized securities on shared ledgers, could remove settlement risk. It would also end netting and make every trader pre-fund every trade. Whether the gains are worth the costs is debated.
- **Mandatory arbitration.** Critics say forcing customers into industry-run arbitration favours firms, and point to unpaid awards. Supporters say it is faster and cheaper than court. FINRA asked for comment on many of the forum's rules in 2026.
- **Expungement.** Representatives can ask arbitrators to remove complaints from their records. FINRA tightened the process in 2023, but how often complaints should be removed is still argued.
- **Records of new channels.** How firms should keep records of messages on encrypted and disappearing-message apps, and of conversations with AI tools, is an open supervisory question.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz securities-practice.operations` to record how you did and schedule reviews.

1. [recall] What is the difference between clearing and settlement?
   <details><summary>Answer</summary>

   Clearing confirms the trade details and works out (and nets) what each firm owes. Settlement is the actual exchange of cash and securities.
   </details>

2. [apply] A customer buys shares on Friday, July 2, 2027. Monday, July 5 is a market holiday. When does the trade settle?
   <details><summary>Answer</summary>

   Tuesday, July 6, 2027: one business day after the trade, skipping the weekend and the holiday.
   </details>

3. [apply] A company's record date for a dividend is Wednesday. Under T+1, what is the ex-dividend date, and what is the last day to buy and receive the dividend?
   <details><summary>Answer</summary>

   The ex-date is Wednesday, the same day as the record date. The last day to buy and still get the dividend is Tuesday.
   </details>

4. [explain] Why does a share price usually fall by about the dividend on the ex-date?
   <details><summary>Answer</summary>

   From that day, a buyer no longer gets the dividend, so the share is worth that much less. Value moves from the share price to the cash paid to holders.
   </details>

5. [recall] Under ACATS, how long does the carrying firm have to validate and then complete a transfer?
   <details><summary>Answer</summary>

   One business day to validate (or take an exception), then three business days to complete.
   </details>

6. [recall] What must a confirmation say about the firm's role in a trade?
   <details><summary>Answer</summary>

   Whether it acted as agent (with the commission) or as principal (and, for retail bond trades in some cases, the markup or markdown).
   </details>

7. [explain] What do the customer protection rule and the net capital rule each protect against?
   <details><summary>Answer</summary>

   The customer protection rule keeps customers' securities and cash apart from the firm's, so they are there if the firm fails. The net capital rule makes the firm keep enough liquid capital to pay its debts and wind down in an orderly way.
   </details>

8. [misconception] "If I lose in FINRA arbitration I can appeal the award to a higher court." What is wrong?
   <details><summary>Answer</summary>

   Arbitration awards are final and binding. A court can set one aside only on narrow grounds, such as fraud or an arbitrator's clear bias, not because the result seems wrong.
   </details>

---

## Key References

- **SEC (2023).** "Shortening the Securities Transaction Settlement Cycle." Release No. 34-96930, February 2023. https://www.sec.gov/rules-regulations/2023/02/34-96930
- **SEC (2024).** Press releases on off-channel communications recordkeeping cases, 2021–2024. https://www.sec.gov/newsroom/press-releases
- **FCA (2026).** "About T+1 settlement." Financial Conduct Authority. https://www.fca.org.uk/markets/about-t1-settlement
- **DTCC (2026).** "Clearing and Settlement Services." Depository Trust & Clearing Corporation. https://www.dtcc.com/clearing-and-settlement-services
- **FINRA (2026a).** Rule 12401, Number of Arbitrators, and Rule 12800, Simplified Arbitration. https://www.finra.org/rules-guidance/rulebooks/finra-rules/12401
- **FINRA (2026b).** Rule 11870, Customer Account Transfer Contracts; Rule 2231, Customer Account Statements; Rule 4530, Reporting Requirements. https://www.finra.org/rules-guidance/rulebooks/finra-rules
- **FINRA (2026c).** Series 7 content outline. https://www.finra.org/registration-exams-ce/qualification-exams/series7
- **FINRA (2026d).** Dispute Resolution Statistics. https://www.finra.org/arbitration-mediation/dispute-resolution-statistics

---

## Glossary

| Term | Definition |
|------|------------|
| **Clearing** | Confirming a trade's details and working out, with netting, what each firm owes. |
| **Settlement** | The exchange of cash for securities that finishes a trade. |
| **DTC** | The Depository Trust Company, which holds nearly all US securities and moves them by book entry. |
| **Street name** | Registration of a customer's securities in the broker-dealer's name; the customer is the beneficial owner. |
| **Regular way** | The normal settlement timetable for a kind of trade. |
| **T+1** | Settlement one business day after the trade date; the US standard since May 2024. |
| **Cash settlement** | Settlement on the trade date. |
| **Fail to deliver** | The seller's firm not delivering securities on the settlement date. |
| **Buy-in** | Buying securities elsewhere after a fail and charging the cost to the firm that failed. |
| **Ex-dividend date** | The first day shares trade without the right to the coming dividend; under T+1, the record date. |
| **Record date** | The day the company checks its records to see who will be paid. |
| **Proxy** | The right, given to someone else, to vote a shareholder's shares as directed. |
| **Confirmation** | The trade notice sent at or before settlement, showing the price, capacity and charges. |
| **Agent** | A firm acting as broker for a customer, charging a commission. |
| **Principal** | A firm trading from its own account with the customer, charging a markup or markdown. |
| **Account statement** | The periodic report of holdings and activity, required at least each quarter. |
| **ACATS** | The automated system for moving customer accounts between firms. |
| **Customer protection rule** | SEC Rule 15c3-3, which keeps customer securities and cash apart from the firm's. |
| **Net capital rule** | SEC Rule 15c3-1, which makes firms keep enough liquid capital. |
| **Books and records** | The records SEC Rules 17a-3 and 17a-4 require firms to make and keep. |
| **Written complaint** | A customer grievance in writing, including email or text, which must be recorded and reported. |
| **Arbitration** | Settling a dispute by a binding decision of neutral arbitrators. |
| **Simplified arbitration** | FINRA arbitration of a claim of $50,000 or less by one arbitrator, usually on the papers. |
| **Mediation** | A neutral helping the two sides reach their own, non-binding settlement. |
