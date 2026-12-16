---
type: concept-primer
title: Ethics and Standards for Analysts
status: stable
node: equity-investing.professional-ethics
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/professional-ethics.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Ethics and Standards for Analysts

Investing for other people runs on trust. A client cannot watch their manager's every trade, check every number in an analyst's report, or see the conversations behind a recommendation. Professionals know more and control more than the people they serve, and they are often paid in ways that could tempt them to put themselves first. That is why ethics is the first topic in the CFA Program, why it carries extra weight in the exam, and why regulators write detailed rules for research analysts and anyone with inside information. This primer explains why ethics matters in investing, the CFA Institute Code of Ethics and Standards of Professional Conduct, how to reason through hard cases, the rules on material nonpublic information and insider trading, duties to clients, conflicts of interest, the special rules for research, and the cases that show what failure costs.

This primer teaches. It is not legal advice, and it does not replace the CFA Institute's own Standards of Practice Handbook or the law. It is not investment advice.

Sister primers: [How Stock Markets Work](how-stock-markets-work.md), [Analyst Workflow](analyst-workflow.md), [Ethics](../humanities/ethics.md), [How Securities Are Regulated](../securities-practice/securities-regulation.md)

---

## I. Why Ethics Matters in Investing

### Trust and the information gap

In most markets, buyers can inspect what they buy. In investment management they mostly cannot. A client cannot easily tell whether a portfolio did well because of skill or luck, whether a recommendation served them or the firm, or whether their order was filled at the best price. Economists call this an information asymmetry: one side knows much more than the other.

When that gap exists, the whole market depends on professionals acting honestly. If clients come to believe that advisers and analysts serve themselves, they invest less, demand more protection, and pay more for it. Ethical failures harm the client involved, but also the firm, the profession, and the market as a whole.

Many investment professionals are a **fiduciary** to their clients: they have a legal duty to act in the client's best interest, with loyalty and care, putting the client's interests ahead of their own. Registered investment advisers owe this duty under the Investment Advisers Act; trustees and pension plan fiduciaries owe it under trust law and ERISA. Broker-dealers follow the related standard of Regulation Best Interest when they recommend. Ethics codes go further than the law: something can be legal and still wrong.

---

## II. The CFA Code and Standards

### The Code and the seven Standards

CFA Institute requires its members and candidates to follow its **Code of Ethics**. It asks them to:

1. Act with integrity, competence, diligence, respect and in an ethical manner with the public, clients, employers, colleagues and others.
2. Place the integrity of the profession and the interests of clients above their own.
3. Use reasonable care and independent judgment.
4. Practice and encourage others to practice in a professional and ethical manner.
5. Promote the integrity and viability of the global capital markets.
6. Maintain and improve their professional competence.

The **Standards of Professional Conduct** turn the Code into seven groups of rules:

| Standard | Covers |
|---|---|
| I. Professionalism | Knowing and following the law (and the stricter rule where they differ), independence and objectivity, no misrepresentation, no misconduct, competence |
| II. Integrity of Capital Markets | Material nonpublic information, market manipulation |
| III. Duties to Clients | Loyalty, prudence and care; fair dealing; suitability; performance presentation; confidentiality |
| IV. Duties to Employers | Loyalty, additional compensation arrangements, responsibilities of supervisors |
| V. Investment Analysis, Recommendations and Actions | Diligence and reasonable basis; communication with clients; record retention |
| VI. Conflicts of Interest | Disclosure of conflicts, priority of transactions, referral fees |
| VII. Responsibilities as a CFA Member or Candidate | Conduct in the program; referring to CFA Institute and the designation |

A key rule sits in Standard I(A): when the law and the Standards differ, members must follow the stricter of the two. If local law allows something the Standards forbid, the Standards apply; if the law is stricter, the law applies. Members must also not knowingly take part in or help others break the law or the Standards, and should step away from a violation they find (often by reporting it to a supervisor or compliance).

The Standards of Practice Handbook explains each Standard with guidance, recommended procedures and worked cases. CFA Institute can sanction members who break the Standards, including taking away the right to use the designation.

### Reasoning through hard cases

Rules do not cover every situation, and some situations involve several duties that pull in different directions. CFA Institute teaches an **ethical decision framework** for such cases:

```mermaid
flowchart TD
    A[Identify: the facts, who is affected, what duties are owed, what conflicts exist] --> B[Consider: situational pressures, personal biases, and guidance from the Code, laws, firm policy and colleagues]
    B --> C[Act: decide, and escalate or seek advice if unsure]
    C --> D[Reflect: was the outcome as expected, and what can be learned?]
    D --> A
```

Situational pressures matter because most ethical failures are not committed by bad people making clear choices. They happen when good people under pressure from a boss, a big client, a bonus or a deadline talk themselves into a small step, then another. Naming the pressures, and asking "would I be comfortable if this were reported in the press, or seen by the client?", helps people notice when they are sliding.

---

## III. Independence and Honesty

### Independence and objectivity

Standard I(B) requires professionals to keep **independence and objectivity**: not to offer, ask for or accept any gift, benefit or payment that could reasonably be expected to compromise their own or another's independence. Pressures come from many directions:

- **Issuers** want favorable research and may cut off analysts who write negative reports, by excluding them from calls or meetings.
- **Investment bankers** at the same firm want research that helps win and keep banking business.
- **Clients** of a portfolio manager may want the manager to buy shares of a company the client is connected to.
- **Gifts and travel**: a modest gift from a client is generally acceptable if disclosed to the employer; a lavish trip paid by a company the analyst covers is not. Analysts should pay for their own travel to company site visits where possible.

The Standard does not ban all contact; it bans letting anything other than the analysis drive the conclusion.

### Misrepresentation and competence

Standard I(C) bans **misrepresentation**: knowingly making any false or misleading statement about investment analysis, recommendations, performance or services. It includes:

- Guaranteeing an investment's performance, unless the investment is itself guaranteed (as with some insured deposits).
- Plagiarism: using others' research, models or words without credit. Members may use recognized public sources, such as government statistics, without naming them, but must credit anyone else's work.
- Claiming qualifications, experience or results that are not true, or presenting a hypothetical record as if it were real.

Standard I(D) bans conduct involving dishonesty, fraud or deceit that reflects badly on professional reputation, and Standard I(E), added in 2014, requires members to act with and maintain the competence needed for their work.

---

## IV. Material Nonpublic Information

### The rule and the mosaic theory

Standard II(A) says that members who possess **material nonpublic information** that could affect the value of an investment must not act on it, or cause others to act on it.

- Information is **material** if its disclosure would likely affect the price of a security, or if reasonable investors would want it before deciding. Earnings surprises, takeover talks, major lawsuits, regulatory decisions and changes in management are typical examples. The more specific and reliable the information, the more likely it is material.
- Information is **nonpublic** until it has been released to the market generally, for example through a press release or a regulatory filing, and investors have had time to react.

Analysts may still dig deeply. The **mosaic theory** says that an analyst may reach a conclusion that would be material, such as "this company will miss its earnings forecast", by combining public information with nonpublic information that is not material on its own: channel checks with suppliers, traffic counts at stores, satellite images, conversations with former employees about the industry. Acting on such a conclusion is allowed, and it is the work of good analysts. Firms should keep records of how analysts reached their views, to show that they built a mosaic and did not receive a tip.

Firms that handle inside information, such as investment banks, keep it from traders and analysts with information barriers ("firewalls"), restricted lists of companies whose shares may not be traded, and watch lists that compliance staff monitor.

### Insider trading law and Regulation FD

In the United States, **insider trading** law comes mostly from court decisions interpreting the anti-fraud rule of the Securities Exchange Act (Rule 10b-5). Trading on material nonpublic information is illegal when it breaks a duty of trust:

- **Classical theory**: insiders (officers, directors, employees) who trade their own company's shares on inside information breach their duty to shareholders.
- **Tipper and tippee**: an insider who passes a tip for a personal benefit, including a gift to a friend or relative, and the person who trades knowing the tip came from a breach, are both liable (*Dirks v. SEC*, 1983; *Salman v. United States*, 2016).
- **Misappropriation**: an outsider who takes confidential information from a source to whom they owe a duty, such as a lawyer whose firm advises a bidder, and trades on it, is liable (*United States v. O'Hagan*, 1997).

Penalties include prison, fines of up to three times the profit made or loss avoided, and bans from the industry. Companies also must not leak information selectively. **Regulation FD** (fair disclosure), adopted by the SEC in 2000, says that when a public company discloses material nonpublic information to analysts or investors, it must disclose it to the public at the same time (or promptly, if the disclosure was unintentional). Before it, companies often guided favored analysts privately.

Standard II(B) separately bans market manipulation: spreading false information, or trading to create a false impression of price or volume, such as "pump and dump" schemes or placing orders with no intent to trade.

---

## V. Duties to Clients

### Loyalty, fair dealing and suitability

Standard III sets out what professionals owe the people whose money they manage or advise:

- **Loyalty, prudence and care** (III(A)): act for the benefit of clients and put their interests before the employer's and one's own. For a pension plan, the client is the plan's beneficiaries, not the company that hires the manager. Using a client's brokerage commissions to buy research that benefits the client ("soft dollars") is allowed only if the research helps the client.
- **Fair dealing** (III(B)): treat all clients fairly when making recommendations and taking investment action. When a recommendation changes, all clients who might be affected should hear at about the same time. When a hot new issue is in short supply, it must be shared among suitable clients by a fair, written allocation method, such as pro rata, not given to the largest or favorite clients first. Fair does not mean equal: different service levels are allowed if they are disclosed and available to all who pay for them.
- **Suitability** (III(C)): know the client's objectives, constraints and circumstances, usually in a written investment policy statement, and recommend only what fits them in the context of the whole portfolio.
- **Performance presentation** (III(D)): present results fairly, accurately and completely; the Global Investment Performance Standards (GIPS) are the recommended way.
- **Confidentiality** (III(E)): keep client information confidential, except where the law requires disclosure, such as reporting suspected money laundering.

---

## VI. Conflicts of Interest

### Disclosure and the order of trades

A **conflict of interest** exists when a professional's own interests, or their firm's, could pull against the client's. Conflicts are everywhere in finance: an analyst may own the shares they rate; a firm may earn banking fees from a company its analysts cover; an adviser may be paid more for selling one product than another. Most conflicts cannot be removed, so Standard VI(A) requires that they be disclosed fully and fairly, in plain language, to clients and employers, so they can judge for themselves.

Standard VI(B) sets the **priority of transactions**:

```mermaid
flowchart TD
    A[First: client trades] --> B[Second: the employer's own trades]
    B --> C[Last: the professional's personal trades]
```

Professionals must not trade ahead of their clients or of their own recommendations. "Front running", buying a share for oneself before placing a large client order that will push the price up, is a clear breach. Firms enforce this with codes of ethics that require staff to report their holdings and trades, get approval before personal trades (pre-clearance), and avoid trading during blackout periods around research changes. Registered investment advisers must have such a code under SEC Rule 204A-1. Professionals may still invest for themselves, and may hold the same securities as clients, as long as clients come first and the trades are fair.

Standard VI(C) requires disclosure of any referral fees: money or benefits received for recommending another firm's products or services.

---

## VII. Rules for Research

### Reasonable basis and independent research

Standard V(A) requires diligence and a **reasonable basis**: recommendations must rest on thorough, independent research, with a reasonable and adequate basis supported by appropriate evidence. Using a colleague's or a third party's research is allowed only after checking that it is sound. Standard V(B) requires telling clients the basic process and logic behind a recommendation, its main risks, and separating fact from opinion. Standard V(C) requires keeping records that support the research.

US law adds specific rules for research analysts at broker-dealers. FINRA Rule 2241:

- Bars investment banking staff from supervising or controlling research analysts or approving research reports, and bars them from setting analysts' pay on the basis of banking business.
- Bars analysts from joining pitches for banking deals or roadshows that market a deal.
- Requires research reports to disclose the firm's banking relationships with the company, whether the analyst or firm owns its shares, and the distribution of the firm's buy, hold and sell ratings.
- Sets quiet periods in which the firm may not publish research on a company after acting as an underwriter in its offering (10 days after an IPO and 3 days after a secondary offering).

These rules came out of scandals described below.

---

## VIII. When It Goes Wrong

### Cases that changed the rules

| Case | Year | What happened | Result |
|---|---|---|---|
| Dot-com research | 2003 | Analysts at major banks publicly praised shares they privately called poor, to win banking business | The **Global Research Analyst Settlement**: 10 firms paid about $1.4 billion and separated research from banking |
| Bernard Madoff | 2008 | A decades-long Ponzi scheme reported steady, false returns to thousands of clients | About $65 billion of reported client balances were fictional; Madoff was sentenced to 150 years |
| Galleon Group | 2011 | A hedge fund founder traded on tips from insiders at technology companies | Raj Rajaratnam sentenced to 11 years in prison |
| SAC Capital | 2013 | A hedge fund firm pleaded guilty to insider trading by several employees | Penalties of $1.8 billion; the firm stopped managing outside money |

The Madoff case also shows what clients and gatekeepers missed: returns that were too smooth to be real, a tiny unknown auditor, and a manager who acted as his own custodian and broker. Many professionals had warned the SEC, which failed to act. Today, due diligence on any manager checks custody, the auditor, and whether returns are plausible, and the SEC's custody rule requires surprise audits of advisers who hold client assets.

Not every failure is a crime. Many breaches are quiet: a hot IPO given to favored clients, a recommendation that suits the firm's inventory more than the client, a performance record that leaves out closed accounts. Codes of ethics exist so that professionals catch these smaller failures before they grow.

---

## IX. How We Know

- The CFA Code and Standards and the Handbook, the FINRA rules and the SEC rules are all public.
- How rules are applied comes from enforcement actions, court decisions and CFA Institute's published disciplinary cases.
- Researchers have studied whether the 2003 settlement and Rule 2241 changed analyst behavior. Several studies found that analysts' ratings became less optimistic and more spread across buy, hold and sell after the reforms, though conflicts did not disappear.
- Surveys of investors, such as the CFA Institute's investor trust studies, track how much clients trust financial professionals over time.

---

## X. Common Misconceptions

| Misconception | What is true |
|---|---|
| "If it's legal, it's ethical." | The Standards often require more than the law, and members must follow the stricter of the two. |
| "Any nonpublic information is off limits." | Only material nonpublic information. The mosaic theory allows conclusions built from public and non-material facts. |
| "Insider trading only applies to company insiders." | Tippees who know the tip came from a breach, and outsiders who misappropriate information, are also liable. |
| "Fair dealing means treating every client the same." | It means treating them fairly. Different service levels are allowed if disclosed and available to all who pay. |
| "Disclosing a conflict makes any action acceptable." | Disclosure is required, but professionals must still put clients first and act in their interest. |
| "Small gifts from companies I cover don't matter." | Modest gifts may be fine if disclosed; anything that could reasonably compromise independence must be refused. |

---

## XI. Open Questions

- **Alternative data.** Satellite images, credit card data and web scraping give analysts information few others have. Where the mosaic theory ends and unfair or illegally obtained information begins is not settled.
- **Expert networks.** Paid calls with industry experts help analysts build mosaics, but have led to insider trading cases when experts passed on confidential information.
- **Disclosure fatigue.** Clients receive long disclosures they rarely read. Whether disclosure alone is enough to manage conflicts, or whether some conflicts should be banned, is debated.
- **AI-generated research.** As firms use AI tools to write research, who is responsible for a reasonable basis and for errors is a new question for codes of ethics.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz equity-investing.professional-ethics` to record how you did and schedule reviews.

1. [recall] What must a CFA member do when local law and the Standards differ?
   <details><summary>Answer</summary>

   Follow the stricter of the two.
   </details>

2. [explain] Why does investing depend on ethics more than many other businesses?
   <details><summary>Answer</summary>

   Clients cannot see or check most of what professionals do (information asymmetry), so the market depends on trust that professionals act in clients' interests.
   </details>

3. [apply] An analyst overhears a company's CFO in a lift saying the quarter's sales were far below forecast, a week before results. What should the analyst do?
   <details><summary>Answer</summary>

   It is material nonpublic information. The analyst must not trade or cause others to trade on it, and should tell compliance, who may put the company on a restricted or watch list.
   </details>

4. [apply] An analyst counts cars in a retailer's car parks with satellite images and concludes sales will disappoint. May she act on it?
   <details><summary>Answer</summary>

   Yes. Under the mosaic theory, she has combined public and non-material information into a conclusion; she should keep records of her work.
   </details>

5. [recall] In what order must trades be given priority?
   <details><summary>Answer</summary>

   Client trades first, then the employer's own trades, then the professional's personal trades.
   </details>

6. [apply] A manager receives a small allocation of a popular IPO and gives it all to her two largest clients. Which Standard is at risk, and what should she do?
   <details><summary>Answer</summary>

   Fair dealing (III(B)). She should allocate it among all clients for whom it is suitable by a fair, written method, such as pro rata.
   </details>

7. [recall] What does Regulation FD require of public companies?
   <details><summary>Answer</summary>

   When they disclose material nonpublic information to analysts or investors, they must disclose it to the public at the same time (or promptly if unintentional).
   </details>

8. [misconception] "I disclosed that my firm earns banking fees from this company, so my research duties are met." What is wrong?
   <details><summary>Answer</summary>

   Disclosure is required but not enough. The research must still be independent and objective, with a reasonable basis, and investment banking may not control or approve it.
   </details>

---

## Key References

- **CFA Institute (2026a).** *Code of Ethics and Standards of Professional Conduct.* https://www.cfainstitute.org/standards/professionals/code-ethics-standards
- **CFA Institute (2026b).** *Standards of Practice Handbook* and the ethical decision framework, latest edition. https://www.cfainstitute.org/standards/professionals/code-ethics-standards/standards-of-practice-guidance
- **FINRA (2026).** Rule 2241, Research Analysts and Research Reports. https://www.finra.org/rules-guidance/rulebooks/finra-rules/2241
- **SEC (2000).** "Selective Disclosure and Insider Trading." Release No. 33-7881 (Regulation FD), August 2000. https://www.sec.gov/rules/final/33-7881.htm
- **SEC (2003).** "SEC, NY Attorney General, NASD, NYSE and State Regulators Announce Historic Agreement to Reform Investment Practices." Press release 2003-54, April 28, 2003. https://www.sec.gov/news/press/2003-54.htm
- **Dirks v. SEC**, 463 U.S. 646 (1983). https://supreme.justia.com/cases/federal/us/463/646/
- **United States v. O'Hagan**, 521 U.S. 642 (1997). https://supreme.justia.com/cases/federal/us/521/642/
- **Salman v. United States**, 580 U.S. 39 (2016). https://supreme.justia.com/cases/federal/us/580/15-628/
- **SEC Office of Inspector General (2009).** *Investigation of Failure of the SEC to Uncover Bernard Madoff's Ponzi Scheme.* Report OIG-509, August 2009. https://www.sec.gov/files/oig-509.pdf

---

## Glossary

| Term | Definition |
|------|------------|
| **Fiduciary** | A person with a legal duty to act in another's best interest, with loyalty and care. |
| **Code of Ethics** | CFA Institute's six principles for members and candidates. |
| **Standards of Professional Conduct** | CFA Institute's seven groups of rules that put the Code into practice. |
| **Ethical decision framework** | Identify, consider, act and reflect: a method for hard ethical cases. |
| **Independence and objectivity** | Not letting gifts, pressure or benefits compromise professional judgment. |
| **Misrepresentation** | A knowingly false or misleading statement about analysis, performance or services. |
| **Material nonpublic information** | Information not yet released to the market that would likely affect a security's price. |
| **Mosaic theory** | Reaching a conclusion from public and non-material nonpublic information; allowed. |
| **Insider trading** | Trading, or tipping, on material nonpublic information in breach of a duty. |
| **Regulation FD** | The SEC rule that companies disclose material information to everyone at the same time. |
| **Fair dealing** | Treating all clients fairly in recommendations, actions and allocations. |
| **Suitability** | Recommending only what fits a client's objectives, constraints and whole portfolio. |
| **Conflict of interest** | A situation in which a professional's or firm's interests could pull against the client's. |
| **Priority of transactions** | The rule that client trades come before employer and personal trades. |
| **Front running** | Trading for oneself ahead of a client order or one's own recommendation. |
| **Reasonable basis** | Thorough, independent research supporting a recommendation. |
| **Global Research Analyst Settlement** | The 2003 settlement in which 10 firms paid about $1.4 billion and separated research from banking. |
