---
type: concept-primer
title: Municipal Bonds
status: stable
node: fixed-income.municipal-bonds
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/municipal-bonds.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Municipal Bonds

Most American schools, roads, water systems, hospitals and airports were paid for with borrowed money. The borrowers are states, cities, counties, school districts and public authorities, and the bonds they sell are called municipal bonds. Their special feature is tax: interest on most of them is free of federal income tax, so they pay lower yields and appeal mainly to investors in high tax brackets. The market is large, with about $4.4 trillion outstanding, and unusual: there are tens of thousands of issuers and about a million different bonds, most of which rarely trade, and most of the money comes from individuals, directly or through funds. This primer explains the kinds of municipal bonds, how their tax treatment works, how they are issued and traded, how analysts judge their credit, and the rules that govern the firms that sell them. It is a core part of the Series 7 exam.

This primer teaches. It does not qualify anyone to sell securities or give advice, and it is not investment or tax advice. Market figures are as of late 2026. Tax rules and rates change: check them before you act.

Sister primers: [How Bonds Work](how-bonds-work.md), [Credit Risk and Credit Analysis](credit-analysis.md), [How Securities Are Regulated](../securities-practice/securities-regulation.md)

---

## I. What Municipal Bonds Are

### Who borrows and why

A **municipal bond** is a debt security issued by a US state, a local government (city, county, town, school district) or a public agency such as a water authority, airport or toll road. Territories such as Puerto Rico and Guam also issue them. Most municipal borrowing pays for long-lived public projects. The idea is fairness between generations: the people who use a school for 30 years help pay for it over 30 years, through the taxes or fees that repay the bonds. Most states require balanced operating budgets, so borrowing to cover everyday spending is limited.

The market is large and steady. At the end of the third quarter of 2026, about $4.4 trillion of municipal securities were outstanding, and issuers sold $553.9 billion of new bonds in the first eleven months of 2026, close to a record pace (SIFMA 2026). Individuals hold most municipal bonds, directly or through mutual funds, ETFs and separately managed accounts; banks and insurance companies hold most of the rest.

Congress has more than once considered ending the federal tax exemption to raise revenue, most recently during the debate on the 2025 tax law. The exemption survived, but the risk is a reason why municipal investors follow tax policy closely.

### General obligation and revenue bonds

Municipal bonds are grouped by what backs them:

```mermaid
flowchart TD
    A[Municipal securities] --> B[Bonds: long term]
    A --> C[Notes: short term, usually 1 year or less]
    B --> D[General obligation bonds: backed by taxing power]
    B --> E[Revenue bonds: backed by a project's revenue]
    B --> F[Hybrids: double-barreled, moral obligation, special tax]
    E --> G[Utilities, toll roads, airports, hospitals, housing, private activity]
    C --> H[Tax, revenue and bond anticipation notes]
```

A **general obligation bond** (GO bond) is backed by the "full faith and credit" of the issuer: its promise to use its taxing power, usually property taxes for local governments and income and sales taxes for states, to pay. Because they rely on taxes, GO bonds usually need voter approval, and many states limit how much GO debt a local government can have. Most are sold by competitive bid.

A **revenue bond** is backed only by the money a project earns: water and sewer fees, tolls, airport landing fees, hospital revenues, dormitory rents. If the project earns too little, bondholders have no claim on taxes. Revenue bonds need no vote and are not counted against debt limits, so they are the larger part of the market. Their contract, the indenture, includes covenants such as a **rate covenant** (the issuer must set fees high enough to cover costs and debt service with a margin) and an **additional bonds test** (new debt on the same revenue is allowed only if coverage stays high enough).

Some bonds combine features. A double-barreled bond is backed by a project's revenue and, if that falls short, by the issuer's taxing power. A moral obligation bond carries a state's non-binding promise to help if the project fails. Special tax bonds are backed by one tax, such as a hotel or gasoline tax.

**Industrial development revenue bonds** are issued by a public agency but used by a private company, such as a factory or an airline terminal. The company's lease payments repay the bonds, so the credit is the company's, not the government's.

### Short-term notes

Governments receive taxes and grants at certain times of the year but spend money all year. Short-term notes bridge the gap. They are called **anticipation notes** after what will repay them:

- **Tax anticipation notes** (TANs): repaid from taxes due later in the year.
- **Revenue anticipation notes** (RANs): repaid from other revenue, such as state aid.
- **Bond anticipation notes** (BANs): repaid from a long-term bond to be sold later, often once construction costs are known.
- **Tax-exempt commercial paper** and variable rate demand obligations, which are long-term bonds whose rate resets often and which holders can sell back, usually with a bank's support.

Notes have their own short-term ratings, such as MIG 1 from Moody's and SP-1 from S&P.

---

## II. Taxes

### The tax exemption

Interest on most municipal bonds is **tax-exempt** for federal income tax. This dates from the first income tax law of 1913 and rests on the idea that the federal government should not tax the borrowing of the states. The rules today are:

- **Federal**: interest is free of federal income tax for most bonds.
- **State**: most states do not tax interest on their own bonds, or their own localities' bonds, held by their residents, but do tax other states' bonds. Bonds of Puerto Rico, Guam and the US Virgin Islands are free of tax in every state (triple tax-exempt).
- **Capital gains** are not exempt. A bond sold for more than its adjusted cost gives a taxable gain.

Because investors pay no tax on the interest, they accept a lower yield. To compare a municipal bond with a taxable bond, an investor uses the **tax-equivalent yield**:

> Tax-equivalent yield = municipal yield ÷ (1 − tax rate)

For an investor in the 32% federal bracket, a municipal bond yielding 3.5% is worth as much as a taxable bond yielding 3.5% ÷ 0.68 = 5.15%. If the bond is also free of a 5% state tax, the combined rate is about 37%, and the tax-equivalent yield is 3.5% ÷ 0.63 = 5.56%. For an investor in the 12% bracket, the same bond is worth only 3.98%, so a taxable bond may pay more. This is why municipal bonds suit high earners and almost never belong in tax-deferred accounts such as IRAs.

### Exceptions and special cases

Not all municipal interest is tax-free in every case:

- **Private activity bonds** fund projects that mainly benefit private parties, such as airports, stadiums and some housing. Some of them are tax-exempt only within limits, and their interest counts for the alternative minimum tax (AMT), so they pay slightly higher yields.
- **Taxable municipal bonds** are issued when a project does not qualify for the exemption, or when issuers want to refinance older bonds in ways tax law forbids. Build America Bonds, sold in 2009 and 2010 with a federal subsidy, were taxable.
- **Market discount**: a municipal bond bought for less than its face value in the secondary market gives part of its return as a price gain at maturity. Under the **de minimis rule**, if the discount is less than 0.25 point for each full year to maturity, it is taxed as a capital gain; if more, the whole discount is taxed as ordinary income. A bond with 10 years to maturity bought at 97 has a 3-point discount, above the 2.5-point limit (0.25 × 10), so the discount is ordinary income. This makes bonds just below the limit fall in price faster when rates rise.
- **Original issue discount** on a new bond sold below par is treated as tax-exempt interest, and premium on a bond bought above par must be amortized (it lowers the basis each year and cannot be deducted).
- **Social Security**: tax-exempt interest is counted when working out how much of a retiree's Social Security benefit is taxed.

Banks can deduct most of the interest cost of carrying small issuers' "bank-qualified" bonds, which makes those bonds attractive to banks.

---

## III. Issuing and Trading

### How new bonds are sold

An issuer that wants to borrow works with several advisers: a municipal advisor (who must be registered and owes the issuer a fiduciary duty), bond counsel and, for a negotiated sale, an underwriter. There are two ways to sell:

```mermaid
flowchart TD
    A[Issuer decides to borrow; bond counsel and municipal advisor hired] --> B{How to sell?}
    B -->|Competitive sale| C[Notice of sale published; syndicates submit sealed bids]
    C --> D[Lowest true interest cost wins]
    B -->|Negotiated sale| E[Issuer picks an underwriter in advance]
    E --> F[Underwriter markets the bonds and sets prices with the issuer during an order period]
    D --> G[Official statement distributed; bond counsel gives its legal opinion]
    F --> G
    G --> H[Bonds delivered and paid for at closing]
```

- In a **competitive sale**, the issuer publishes a notice of sale and underwriting syndicates submit sealed bids; the bid with the lowest true interest cost to the issuer wins. GO bonds of well-known issuers are often sold this way.
- In a **negotiated sale**, the issuer chooses an underwriter in advance, which helps design the bonds, markets them to investors and agrees the prices with the issuer. Revenue bonds and complex or weaker credits are usually sold this way.

Underwriters usually form a syndicate, governed by a syndicate letter that sets each member's share and liability. During the order period, the syndicate fills orders in a priority order it sets in advance, typically: pre-sale orders, then group net orders (credited to all members), then designated orders (credited to named members), then member orders. The spread is split among the manager's fee, the takedown and the concession paid to dealers outside the syndicate.

Two documents come with a new issue:

- The **official statement** is the municipal equivalent of a prospectus. It describes the issuer, the bonds, the security, the finances and the risks. Municipal issuers are exempt from SEC registration, so the official statement is not filed with the SEC, but anti-fraud rules apply and underwriters must deliver it.
- The **legal opinion** of bond counsel says that the bonds are valid, binding obligations and that their interest is tax-exempt. It is printed with the bonds. An unqualified opinion has no conditions; a qualified opinion has some.

Some issues are also backed by bond insurance, in which an insurer promises to pay if the issuer does not. Insurance was common before 2008; after most insurers were downgraded in the financial crisis, it became much less common.

### Serial bonds and secondary trading

Most municipal issues are **serial bonds**: one issue contains many bonds that mature in successive years, for example $5 million every year for 20 years, each with its own coupon and yield. This matches the repayment to the life of the project. Some issues also have **term bonds**, which all mature on one date and are often retired early through a sinking fund. Investors usually buy individual maturities.

Municipal bonds are quoted on a **yield basis** (for example, "a 2034 maturity at 3.10%"), and the price is worked out from the yield. Term bonds and some others are quoted in dollar prices and called dollar bonds. Interest is usually paid twice a year and accrues on a 30/360 day-count basis. Trades settle T+1.

Trading happens over the counter between dealers and customers. Because there are so many separate bonds, most trade only a few times a year, and the costs of trading small amounts can be high. Since 2005, dealers have had to report every trade to the MSRB within 15 minutes, and since 2008 those trade prices, along with official statements and continuing disclosures, have been free to the public on the MSRB's **EMMA** website (Electronic Municipal Market Access). Investors can check what a bond last traded at before they buy or sell.

---

## IV. Credit Analysis

### Judging a municipal issuer

Municipal credit analysis asks the same question as corporate analysis, whether the borrower can and will pay, but the tools differ by type of bond.

For **GO bonds**, analysts look at:

- **The economy and tax base**: population growth, income, the value of taxable property, the largest taxpayers and employers, and how diverse the economy is.
- **Debt burden**: debt per person, debt as a share of the value of taxable property, and how fast debt is repaid.
- **Finances**: budget balance, reserves (the "rainy day fund"), and how much of the budget is fixed.
- **Pensions and retiree health costs**: unfunded pension liabilities are often larger than bonded debt, and rising pension contributions squeeze other spending.
- **Governance**: how well the government budgets, and whether it has legal limits on raising taxes.

For **revenue bonds**, the key ratio is **debt service coverage**: net revenues (revenues minus operating costs) divided by annual debt service (principal plus interest). A toll road with net revenues of $60 million and debt service of $40 million has coverage of 1.5×. Analysts also study demand for the service, the issuer's power to raise rates, competition, and the strength of the rate covenant and additional bonds test. An essential service with a monopoly, such as water, is safer than one exposed to competition, such as a hospital.

Ratings use the same scales as corporate ratings. Most rated municipal bonds are in the AA and A categories.

### Defaults and bankruptcy

Municipal defaults are rare. Rated municipal bonds have defaulted far less often than corporate bonds with the same rating, and most defaults have been in revenue bonds for risky projects, such as nursing homes, retirement communities and land development (Moody's 2026). But defaults do happen, and some have been large:

- **Detroit** filed for bankruptcy in 2013 with about $18 billion of debts, the largest US city bankruptcy. Some GO bondholders recovered less than pensioners.
- **Puerto Rico** stopped paying much of its roughly $70 billion of bond debt in 2016 and 2017 and restructured under a special federal law (PROMESA), with large losses for many bondholders.
- **Jefferson County, Alabama** went bankrupt in 2011 over sewer debt.

States cannot file for bankruptcy. Cities, counties and public authorities can file under **Chapter 9** of the Bankruptcy Code, but only if their state allows it, and many states do not. In Chapter 9, a court cannot force a government to sell essential assets or raise taxes, which makes recoveries harder to predict than in corporate bankruptcies. Some bonds are secured by "special revenues", such as utility fees, that keep flowing to bondholders during a Chapter 9 case.

---

## V. Rules for Municipal Securities

### The MSRB and its rules

Municipal issuers are exempt from SEC registration, but the firms that sell their bonds are regulated. The Securities Acts Amendments of 1975 created the **MSRB** (Municipal Securities Rulemaking Board), a self-regulatory organization that writes rules for municipal securities dealers and, since the Dodd-Frank Act of 2010, municipal advisors. The MSRB writes rules but does not enforce them: FINRA enforces them for broker-dealers, and bank regulators for bank dealers. The SEC oversees all of them. Key rules include:

- **Rule G-17**: firms must deal fairly with all persons and must not engage in deceptive, dishonest or unfair practices.
- **Rule G-37** (pay-to-play): if a dealer or its municipal finance professionals make political contributions to an official who can influence the choice of underwriters, the dealer is banned from negotiated business with that issuer for two years. Contributions of up to $250 per election to officials the person can vote for are allowed.
- **Rule G-15**: what a customer confirmation must show, including the yield and, for retail trades in some cases, the markup.
- **Rule G-47**: at or before the trade, a dealer must disclose to the customer all material information about the bond that is reasonably accessible to the market.
- **Rule G-19 and G-48**: suitability of recommendations, with some changes for sophisticated institutional customers.
- **Rule G-3**: qualification. Representatives who sell municipal securities need the right FINRA examinations, such as the Series 7 or Series 52.

### Continuing disclosure

Before 1994, investors could not count on hearing about an issuer's finances after a bond was sold. SEC **Rule 15c2-12** fixed this indirectly: underwriters may not buy or sell most new issues unless the issuer has signed a **continuing disclosure** agreement. Under it, the issuer must file annual financial information and audited statements, and notices of certain events within 10 business days, such as payment defaults, rating changes, draws on reserves, bond calls and (since 2019) new material financial obligations such as bank loans. These filings are posted on EMMA.

Many issuers file late or incompletely. In 2014 the SEC offered lighter penalties to issuers and underwriters that reported their own past disclosure failures (the MCDC initiative), and more than 70 issuers and 70 underwriters settled. Better disclosure by smaller issuers is still an open question.

---

## VI. How We Know

- Market size and issuance come from SIFMA's statistics, built from Federal Reserve and industry data, and from the MSRB's yearly market reviews.
- Every trade price, official statement and continuing disclosure is public on EMMA, which lets researchers study pricing and trading costs. Studies found that small retail trades have paid much higher markups than large trades, which led to the markup disclosure rule.
- Default and recovery rates come from rating agency studies of rated bonds; unrated bonds, which default more, are harder to track.
- The large bankruptcies of Detroit, Jefferson County and Puerto Rico were decided in public court proceedings, which show how bondholders were treated.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Municipal bonds are always tax-free." | Federal interest is usually exempt, but other states may tax it, private activity bonds can be subject to AMT, capital gains are taxed, and some municipal bonds are taxable. |
| "Municipal bonds are good for everyone." | They suit high tax brackets. In low brackets, or in an IRA, taxable bonds usually pay more after tax. |
| "Revenue bonds are backed by the city's taxes." | Only the project's revenue backs them, unless they are double-barreled. |
| "Cities and states cannot default." | Defaults are rare but real: Detroit, Jefferson County and Puerto Rico all imposed losses. |
| "States can go bankrupt like companies." | States cannot. Some local governments can, under Chapter 9, if their state allows it. |
| "The MSRB enforces its own rules." | It writes them. FINRA and the bank regulators enforce them, overseen by the SEC. |

---

## VIII. Open Questions

- **The tax exemption.** Economists have long argued that the exemption is an inefficient subsidy, because part of the tax break goes to high-bracket investors rather than to issuers. Proposals to replace it with direct subsidies keep returning.
- **Pensions.** Many state and local governments have large unfunded pension liabilities. How these will be paid, and how bondholders would rank against retirees in a crisis, are open questions after Detroit.
- **Climate risk.** Issuers exposed to floods, fires and storms may face falling tax bases and higher costs. How much of this risk prices and ratings capture is debated.
- **Market structure.** Most bonds trade rarely, at costs that can be high for small investors. Whether electronic trading and more price transparency can fix this is still unclear.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz fixed-income.municipal-bonds` to record how you did and schedule reviews.

1. [recall] What backs a general obligation bond, and what backs a revenue bond?
   <details><summary>Answer</summary>

   A GO bond is backed by the issuer's full faith, credit and taxing power. A revenue bond is backed only by the revenue of the project it financed.
   </details>

2. [apply] A municipal bond yields 3.0%. What is its tax-equivalent yield for an investor whose combined federal and state tax rate is 40%?
   <details><summary>Answer</summary>

   3.0% ÷ (1 − 0.40) = 3.0% ÷ 0.60 = 5.0%.
   </details>

3. [apply] A municipal bond with 8 years to maturity is bought at 98.5. Is the discount taxed as capital gain or ordinary income?
   <details><summary>Answer</summary>

   The de minimis limit is 0.25 × 8 = 2 points. The discount is 1.5 points, under the limit, so it is taxed as a capital gain.
   </details>

4. [recall] What is the municipal equivalent of a prospectus, and what does bond counsel's legal opinion say?
   <details><summary>Answer</summary>

   The official statement. The legal opinion says the bonds are valid, binding obligations and that their interest is tax-exempt.
   </details>

5. [apply] A water system has revenues of $90 million, operating costs of $50 million, and annual debt service of $25 million. What is its debt service coverage?
   <details><summary>Answer</summary>

   Net revenues are $90 − $50 = $40 million. Coverage = $40 ÷ $25 = 1.6×.
   </details>

6. [explain] Why are most municipal issues sold as serial bonds?
   <details><summary>Answer</summary>

   Bonds maturing in successive years match the repayment to the life of the project and spread it across the years in which the public uses it.
   </details>

7. [recall] What does MSRB Rule G-37 do?
   <details><summary>Answer</summary>

   It bans a dealer from negotiated municipal business with an issuer for two years after the dealer or its municipal finance professionals make political contributions to an official of that issuer, except contributions of up to $250 per election to officials the person can vote for.
   </details>

8. [misconception] "A municipal bond is a good choice for my IRA because its interest is tax-free." What is wrong?
   <details><summary>Answer</summary>

   An IRA already shelters income from tax, so the exemption is wasted, and the investor gets a lower yield for nothing. Withdrawals from a traditional IRA are taxed anyway.
   </details>

---

## Key References

- **SIFMA (2026).** "US Municipal Bonds Statistics." Updated December 11, 2026. https://www.sifma.org/research/statistics/us-municipal-bonds-statistics
- **MSRB (2026a).** *MSRB Rule Book* (Rules G-3, G-15, G-17, G-19, G-37, G-47, G-48). Municipal Securities Rulemaking Board. https://www.msrb.org/Rules-and-Interpretations/MSRB-Rules
- **MSRB (2026b).** *Midyear 2026 Municipal Securities Market Summary.* July 2026. https://www.msrb.org/sites/default/files/2026-07/Midyear-2026-Municipal-Securities-Market-Summary.pdf
- **SEC (2026).** "Office of Municipal Securities" and Rule 15c2-12. US Securities and Exchange Commission. https://www.sec.gov/municipal
- **Moody's (2026).** *US Municipal Bond Defaults and Recoveries.* Moody's Investors Service, annual study. https://www.moodys.com/
- **Feldstein, S. G., and F. J. Fabozzi, eds. (2008).** *The Handbook of Municipal Bonds.* Wiley.
- **FINRA (2026).** Series 7 content outline. https://www.finra.org/registration-exams-ce/qualification-exams/series7

---

## Glossary

| Term | Definition |
|------|------------|
| **Municipal bond** | A debt security issued by a US state, local government or public agency. |
| **General obligation bond** | A municipal bond backed by the issuer's full faith, credit and taxing power. |
| **Revenue bond** | A municipal bond backed only by the revenue of the project it finances. |
| **Rate covenant** | A promise to set fees high enough to cover costs and debt service with a margin. |
| **Additional bonds test** | A limit on new debt that shares the same revenue, based on coverage. |
| **Industrial development revenue bond** | A municipal bond used by and repaid by a private company. |
| **Anticipation notes** | Short-term municipal notes repaid from coming taxes, revenues or bond proceeds. |
| **Tax-exempt** | Free of federal income tax (and often home-state tax) on the interest. |
| **Tax-equivalent yield** | The taxable yield equal to a tax-free yield: tax-free yield ÷ (1 − tax rate). |
| **Private activity bond** | A municipal bond for a project that mainly benefits private parties; interest can count for AMT. |
| **De minimis rule** | A market discount under 0.25 point per year to maturity is taxed as capital gain; above it, as ordinary income. |
| **Competitive sale** | A new issue sold to the underwriting syndicate with the best sealed bid. |
| **Negotiated sale** | A new issue sold through an underwriter chosen in advance. |
| **Official statement** | The disclosure document for a new municipal issue. |
| **Legal opinion** | Bond counsel's statement that the bonds are valid and their interest tax-exempt. |
| **Serial bond** | An issue with bonds maturing in successive years. |
| **EMMA** | The MSRB's free website for municipal trade prices and disclosures. |
| **Debt service coverage** | Net revenues divided by annual principal and interest. |
| **Chapter 9** | The part of the Bankruptcy Code for local governments, where their state allows it. |
| **MSRB** | The Municipal Securities Rulemaking Board, which writes the rules for municipal dealers and advisors. |
| **Rule G-37** | The MSRB pay-to-play rule limiting political contributions by municipal dealers. |
| **Continuing disclosure** | The issuer's ongoing filing of financial information and event notices, required by Rule 15c2-12. |
