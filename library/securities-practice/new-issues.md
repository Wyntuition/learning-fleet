---
type: concept-primer
title: New Issues, Underwriting and Exempt Offerings
status: stable
node: securities-practice.new-issues
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/new-issues.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# New Issues, Underwriting and Exempt Offerings

When a company sells new shares or bonds to raise money, it uses the primary market, and investment banks act as underwriters. The Securities Act of 1933 says that every offer and sale of a security must be registered with the SEC unless an exemption applies, so that investors get full information before they buy. This primer explains the registration process and what can be said at each stage, state blue-sky laws, the types of underwriting commitment, how syndicates work and how the underwriting spread is shared, what underwriters do in the aftermarket, shelf registration and the rules for smaller companies, the main exemptions such as Regulation D and Regulation A, and the rules for reselling restricted securities.

This primer teaches. It does not qualify anyone to underwrite or sell new issues, and it is not exam preparation material approved by FINRA. It covers US rules as of December 2026. Rules change: check the current text with the SEC and FINRA.

Sister primers: [How Securities Are Regulated](securities-regulation.md), [How Stock Markets Work](../equity-investing/how-stock-markets-work.md)

---

## I. The Registration Process

### From filing to effective date

To sell securities publicly, the issuer files a **registration statement** with the SEC, usually Form S-1 for a first offering. It contains the prospectus, which describes the business, risks, management, finances and the offering, plus other information for the SEC (SEC 2026a).

```mermaid
flowchart TD
  A["Pre-filing: issuer and underwriters prepare; limited 'testing the waters' with large investors allowed"] --> B["Issuer files the registration statement"]
  B --> C["Cooling-off period: at least 20 days; SEC reviews and comments"]
  C --> D["Red herring circulated; indications of interest taken; road show; due diligence meeting"]
  D --> E["SEC declares the registration effective; price set"]
  E --> F["Sales confirmed; final prospectus delivered or made available"]
```

During the **cooling-off period**, which by law lasts at least 20 days after filing, unless the SEC shortens it, the underwriters may not sell or take orders. They may:

- Distribute a **red herring**, the preliminary prospectus, named for the red warning on its cover that the registration is not yet effective. It has no final price.
- Take indications of interest: non-binding statements of how much a customer might buy.
- Publish a tombstone ad, which states only basic facts about the offering and where to get a prospectus.
- Hold a road show, where management presents to investors.

Before the offering, the underwriters and the issuer hold a due diligence meeting. **Due diligence** is the investigation underwriters must do to have a reasonable basis to believe the registration statement is accurate. It is also their defense if the prospectus later proves misleading.

The SEC does not approve the securities or judge their merits; it checks that disclosure is complete. Every prospectus must say so. After the effective date, dealers selling in the aftermarket must make a prospectus available for a set period: 25 days for an initial public offering listed on an exchange, 90 days for an unlisted IPO (SEC Rule 174).

### Blue-sky laws

States also regulate offerings under **blue-sky laws**, named for early 20th-century efforts to stop sellers of schemes "with nothing behind them but the blue sky." States register offerings by coordination (at the same time as the SEC), by qualification (full state review), or by notice filing.

Since the National Securities Markets Improvement Act of 1996, states cannot review offerings of "covered securities," such as those listed on national exchanges and mutual fund shares; they may only require a notice and fee. They still review many smaller offerings and keep their power to act against fraud.

---

## II. Underwriting

### Firm commitment and best efforts

The underwriter's commitment decides who bears the risk if the issue does not sell:

- In a **firm commitment**, the underwriters buy the whole issue from the issuer and resell it to investors. They bear the risk of unsold shares. Most large IPOs and bond issues are firm commitments.
- In a **best efforts** offering, the underwriter acts as an agent and sells what it can. Variants include all-or-none, which is canceled unless every share is sold, and mini-max, which needs a minimum amount sold. Money is held in escrow until the condition is met.

### Syndicates and the spread

For a large issue, a managing underwriter (lead manager or bookrunner) forms a **syndicate** of firms that share the underwriting risk, set out in an agreement among underwriters. A **selling group** of other dealers helps sell shares but takes no underwriting risk.

```mermaid
flowchart TD
  A["Issuer"] --> B["Managing underwriter: runs the book, sets allocations"]
  B --> C["Syndicate members: commit capital, share unsold-share risk"]
  B --> D["Selling group members: sell only, no risk"]
  C --> E["Investors"]
  D --> E
```

The **underwriting spread** is the difference between the public offering price and what the issuer receives. It is split three ways:

- The manager's fee, paid to the managing underwriter for every share.
- The underwriting fee, paid to syndicate members for taking risk.
- The **selling concession**, paid to whoever sells the shares, usually the largest part.

Worked example: shares are offered at $20.00 and the issuer receives $18.60, a spread of $1.40. The manager's fee is $0.20, the underwriting fee $0.30 and the selling concession $0.90.

- A selling group member that sells a share earns $0.90.
- A syndicate member that sells its own shares earns $0.30 + $0.90 = $1.20.
- The manager, selling its own shares, earns the full $1.40.

FINRA Rule 5110 reviews underwriting terms to make sure the compensation is not unfair.

### The aftermarket and hot issues

- **Stabilization**: under SEC Regulation M, the managing underwriter may place a bid to buy shares in the market to stop the price falling below the offering price soon after the offering. The bid may not be above the offering price, and it must be disclosed.
- The **overallotment option**, or green shoe, lets underwriters sell up to 15% more shares than planned and buy the extra from the issuer within 30 days. If the price falls, they cover the extra sales in the market instead, which supports the price.
- FINRA Rule 5130 bars firms from selling shares in an equity IPO to a **restricted person**: broker-dealers and their employees, finders, portfolio managers buying for themselves, and their close family. A fund in which restricted persons own 10% or less may still buy. Rule 5131 bars spinning, allocating IPO shares to executives to win their company's banking business.

### Faster and smaller-company offerings

- **Shelf registration** (Rule 415) lets an issuer register securities once and sell them in pieces over three years when markets are good. Large, well-known seasoned issuers, with at least $700 million of shares held by the public, can use an automatic shelf that is effective on filing.
- The JOBS Act of 2012 created the **emerging growth company**: an issuer with under $1.235 billion of annual revenue (as indexed in 2022). For up to five years after its IPO, it can file confidentially, give fewer years of financial statements and delay some disclosure rules.

---

## III. Exempt Offerings

### Raising money without full registration

Many offerings use an exemption. The most important:

| Exemption | Size limit (12 months) | Who can buy | General solicitation | Resale |
|---|---|---|---|---|
| **Regulation D** Rule 506(b) | None | **Accredited investors** plus up to 35 non-accredited but sophisticated buyers | No | Restricted |
| Regulation D Rule 506(c) | None | Accredited investors only, verified | Yes | Restricted |
| Regulation D Rule 504 | $10 million | Anyone | Limited, by state law | Usually restricted |
| **Regulation A** Tier 2 | $75 million | Anyone; non-accredited capped at 10% of income or net worth | Yes | Freely tradable |
| Regulation Crowdfunding | $5 million | Anyone, with limits for small investors | Through a registered portal | Restricted for one year |
| Regulation S | None | Buyers outside the US | Not into the US | Limits on flowback to the US |

An accredited investor includes a person with income over $200,000 ($300,000 with a spouse or partner) in each of the last two years, or net worth over $1 million not counting their home. Since 2020, holders of the Series 7, 65 or 82 license also qualify (SEC 2026b). Issuers using Regulation D file a short notice, Form D, within 15 days after the first sale.

Rule 506 offerings are covered securities, so states may not review them; Rule 504 offerings still face state law. Other exemptions cover securities rather than offerings, such as government and municipal securities, bank securities, and commercial paper of 270 days or less.

---

## IV. Resales

### Rule 144 and Rule 144A

**Restricted securities** are those bought in an unregistered offering, such as a Regulation D private placement. Control securities are those held by affiliates of the issuer, such as officers, directors and owners of 10% or more, however they were bought. **Rule 144** sets conditions for selling either kind in the public market (SEC 2026c):

- Holding period for restricted securities: six months if the issuer files reports with the SEC, one year if not.
- Volume limit for affiliates: in any three months, no more than the greater of 1% of the shares outstanding or the average weekly trading volume over the past four weeks.
- Affiliates must also sell in ordinary brokers' transactions and file Form 144 if they sell more than 5,000 shares or $50,000 in three months.

Worked example: a company has 50 million shares outstanding and average weekly volume of 400,000 shares. An affiliate may sell up to the greater of 500,000 (1%) and 400,000, so 500,000 shares in three months.

Rule 144A, adopted in 1990, allows restricted securities to be resold at any time to qualified institutional buyers, mostly institutions that own at least $100 million of securities. It created a large private market for corporate bonds.

---

## V. How We Know

- Every registration statement, prospectus and Form D is public on the SEC's EDGAR system, so the terms and spreads of offerings can be studied.
- Research on IPOs, such as Jay Ritter's long-running data, documents average first-day returns, underwriting spreads near 7% for mid-sized US IPOs, and long-run returns.
- SEC and FINRA enforcement cases, including the 2003 settlements over IPO spinning, show how allocation rules developed.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "SEC registration means the SEC approved the investment." | The SEC checks disclosure, not merit. |
| "Orders can be taken during the cooling-off period." | Only non-binding indications of interest; no sales until effective. |
| "A red herring has the final price." | It is preliminary and has no final price. |
| "Stabilization lets underwriters push the price up." | The stabilizing bid may not exceed the offering price. |
| "Private placements are only for the very rich." | Rule 506(b) allows up to 35 sophisticated non-accredited buyers, and license holders can be accredited. |
| "Restricted stock can never be sold publicly." | It can be sold under Rule 144 after the holding period. |

---

## VII. Open Questions

- **Private markets.** More companies stay private longer, raising money through exempt offerings. Whether that leaves ordinary investors out of early growth is debated.
- **The accredited investor test.** Income and wealth are imperfect proxies for sophistication. How to define who may invest in private offerings is an open policy question.
- **Direct listings and SPACs.** Alternatives to the traditional IPO rose and fell in popularity. Whether they lower costs for issuers without hurting investors is unsettled.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz securities-practice.new-issues` to record how you did and schedule reviews.

1. [recall] What may an underwriter do during the cooling-off period?
   <details><summary>Answer</summary>

   Circulate the red herring, take non-binding indications of interest, publish a tombstone ad, hold road shows and do due diligence. It may not sell or take orders.
   </details>

2. [explain] What is the difference between a firm commitment and a best efforts underwriting?
   <details><summary>Answer</summary>

   In a firm commitment, underwriters buy the whole issue and bear the risk of unsold shares. In best efforts, they act as agent and sell what they can.
   </details>

3. [apply] An offering is priced at $30 with a spread of $2.10: manager's fee $0.30, underwriting fee $0.45, selling concession $1.35. What does a selling group member earn per share, and what does the issuer receive?
   <details><summary>Answer</summary>

   The selling group member earns $1.35. The issuer receives $30 − $2.10 = $27.90.
   </details>

4. [recall] What is the overallotment option?
   <details><summary>Answer</summary>

   An option for underwriters to sell up to 15% more shares and buy them from the issuer within 30 days, or cover in the market if the price falls.
   </details>

5. [recall] Who is a restricted person under FINRA Rule 5130?
   <details><summary>Answer</summary>

   Broker-dealers and their employees, finders, portfolio managers buying for themselves, and their close family. Funds where they own 10% or less may still buy.
   </details>

6. [recall] Name the size limits of Rule 504, Regulation A Tier 2 and Regulation Crowdfunding.
   <details><summary>Answer</summary>

   $10 million, $75 million and $5 million in 12 months.
   </details>

7. [apply] An affiliate of a company with 20 million shares outstanding wants to sell. Average weekly volume is 300,000 shares. What is the Rule 144 volume limit for three months?
   <details><summary>Answer</summary>

   The greater of 200,000 (1%) and 300,000, so 300,000 shares.
   </details>

8. [misconception] "The prospectus says the SEC registered the offering, so it must be a safe investment." What is wrong?
   <details><summary>Answer</summary>

   The SEC reviews disclosure, not merit. Registration means the risks are disclosed, not that the investment is safe.
   </details>

---

## Key References

- **SEC (2026a).** "Registration under the Securities Act of 1933" and "Going Public." https://www.sec.gov/resources-small-businesses/going-public
- **SEC (2026b).** "Overview of Capital-Raising Exemptions" and accredited investor definition. https://www.sec.gov/resources-small-businesses/exempt-offerings
- **SEC (2026c).** "Rule 144: Selling Restricted and Control Securities." Investor publication. https://www.sec.gov/about/reports-publications/investorpubsrule144
- **FINRA (2026).** Rules 5110 (Corporate Financing), 5130 (Restrictions on the Purchase and Sale of Initial Equity Public Offerings) and 5131 (New Issue Allocations and Distributions); Series 7 content outline. https://www.finra.org/rules-guidance/rulebooks/finra-rules/5130
- **Ritter, J. (2026).** "Initial Public Offerings: Updated Statistics." University of Florida. https://site.warrington.ufl.edu/ritter/ipo-data/

---

## Glossary

| Term | Definition |
|------|------------|
| **Registration statement** | The filing with the SEC that registers a public offering. |
| **Cooling-off period** | The time between filing and effectiveness, at least 20 days, when no sales may be made. |
| **Red herring** | The preliminary prospectus, without a final price. |
| **Due diligence** | The underwriter's investigation of the issuer and the prospectus. |
| **Blue-sky laws** | State laws regulating securities offerings and sales. |
| **Firm commitment** | Underwriting in which the underwriters buy the whole issue. |
| **Best efforts** | Underwriting in which the underwriter sells as agent, without buying the issue. |
| **Syndicate** | A group of underwriters that shares the risk of an offering. |
| **Selling group** | Dealers that help sell an offering without underwriting risk. |
| **Underwriting spread** | The offering price minus what the issuer receives. |
| **Selling concession** | The part of the spread paid to whoever sells the shares. |
| **Stabilization** | A bid by the manager, no higher than the offering price, to support the price. |
| **Overallotment option** | The green shoe: up to 15% extra shares, exercisable within 30 days. |
| **Restricted person** | Someone barred from buying equity IPO shares under FINRA Rule 5130. |
| **Shelf registration** | Registering securities to sell in pieces over three years. |
| **Emerging growth company** | An issuer with under $1.235 billion revenue, given lighter IPO rules. |
| **Regulation D** | The SEC exemptions for private placements. |
| **Accredited investor** | A buyer who meets income, wealth or license tests for private offerings. |
| **Regulation A** | An exemption for public offerings up to $75 million with lighter disclosure. |
| **Restricted securities** | Securities bought in unregistered offerings, subject to resale limits. |
| **Rule 144** | The SEC rule for public resale of restricted and control securities. |
