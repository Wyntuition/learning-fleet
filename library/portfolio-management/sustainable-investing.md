---
type: concept-primer
title: Sustainable and ESG Investing
status: stable
node: portfolio-management.sustainable-investing
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/sustainable-investing.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Sustainable and ESG Investing

Some investors want their money to reflect their values. Others believe that climate change, how a company treats its workers, or how well it is governed affect its future profits. Some want both. "Sustainable investing" covers all of these motives, and it has become large and contested: global sustainable funds held $3.79 trillion at the end of September 2026 (Morningstar 2026), while in the United States the topic has become political, with some states restricting it and others requiring it. This primer explains the main approaches, the idea of materiality, impact investing, stewardship through engagement and voting, ESG ratings and climate metrics and their limits, the evidence on returns, and the rules against greenwashing.

This primer teaches. It does not qualify anyone to manage money, and it is not investment advice. It does not take a side on whether investors should pursue sustainability goals; it explains how the methods work and what the evidence and rules say.

Sister primers: [Return and Risk](../equity-investing/return-and-risk.md), [Financial Statements](../equity-investing/financial-statements.md)

---

## I. What Sustainable Investing Is

### A spectrum of approaches

**ESG** stands for environmental, social and governance factors: for example carbon emissions and pollution (E), labor practices, safety and data privacy (S), and board independence, pay and shareholder rights (G). Investors use these factors in several different ways, which are often confused:

| Approach | What it does | Main motive | Effect on portfolio |
|---|---|---|---|
| **Exclusionary screening** | Removes companies or sectors, such as tobacco, weapons or coal | Values; sometimes risk | Can add tracking error against the index |
| **ESG integration** | Adds material ESG factors to normal financial analysis | Risk and return | Small; may change position sizes |
| Best-in-class | Picks the highest-rated companies in each sector | Mix of values and risk | Keeps sector balance |
| Thematic investing | Buys companies tied to a theme, such as clean energy or water | Opportunity and values | Concentrated, sector-heavy |
| Impact investing | Seeks measurable social or environmental outcomes along with return | Outcomes | Often private, illiquid |
| Stewardship | Uses ownership rights to influence companies | Long-term value; outcomes | Works with any of the above |

These approaches have different goals. A pension fund doing ESG integration is trying to make better risk-adjusted returns and may still own oil companies; a religious charity excluding alcohol is expressing values and accepts that this may change its returns. Clear labels matter because investors often think they are buying one approach and receive another.

### What is material

An issue is financially material, in the sense of **materiality** used in accounting, if it could reasonably affect a company's value or an investor's decision. Material ESG issues differ by industry: water use matters for a beverage maker, data security for a bank, worker safety for a mining company. The SASB Standards, now maintained by the ISSB, list material issues for 77 industries.

**Double materiality**, used in EU rules, adds a second view: a company's impact on people and the environment matters even if it does not affect the company's own value. The difference is central to many debates. A US fiduciary under ERISA may consider only financially material factors; an EU company must report on both.

### Thematic and impact investing

**Thematic investing** buys companies whose business is tied to a long-term theme, such as renewable energy, electric vehicles or healthcare for aging populations. Themes can be popular and expensive; clean energy stocks rose sharply in 2020 and then fell by more than half over the following years as rates rose and valuations fell.

**Impact investing** aims for measurable social or environmental results as well as financial return: for example, loans to small businesses in poor regions, affordable housing or a new clean technology. The key test is **additionality**: would the result have happened without this investment? Buying shares of a large listed company from another investor rarely changes what the company does, so claims of impact from public equity funds are weaker than from investments that provide new capital to projects that could not otherwise get it. Impact investors measure and report outcomes using frameworks such as the GIIN's IRIS+ metrics.

---

## II. Ownership

### Stewardship: engagement and voting

**Stewardship** is the responsible use of ownership rights to protect and grow long-term value. It works through two tools. **Engagement** is dialogue with company boards and managers about issues such as strategy, pay, climate risk or governance. **Proxy voting** is voting shares at company meetings on directors, pay, mergers and shareholder proposals. Large asset managers vote millions of times a year, usually helped by proxy advisory firms such as ISS and Glass Lewis.

Engagement often follows an escalation path:

```mermaid
flowchart TD
    A[Identify a material issue at a holding] --> B[Private dialogue with management and board]
    B --> C{Progress?}
    C -->|Yes| D[Monitor and close]
    C -->|No| E[Escalate: vote against directors or pay]
    E --> F[Join other investors, file or support a shareholder proposal]
    F --> G[Last resort: reduce or sell the holding]
```

Supporters argue that engagement changes companies more than selling shares, which simply passes them to another owner. Critics argue that index managers have too much voting power and too little incentive to research each vote. Since 2024, support for environmental and social shareholder proposals in the US has fallen sharply, and SEC staff guidance issued in 2025 made it easier for companies to exclude some proposals.

---

## III. Measurement

### ESG ratings and data

**ESG ratings**, from providers such as MSCI, Sustainalytics and S&P Global, score companies on ESG risks or performance. They are widely used to build indexes and funds. But ratings from different providers often disagree. Berg, Kölbel and Rigobon (2022) found correlations between six major providers' ratings of only 0.38 to 0.71, compared with about 0.99 for credit ratings from Moody's and S&P. The disagreement comes from what the providers measure (scope), how they measure it (measurement) and how they weight issues (weight); measurement differences were the largest source.

Ratings also differ in what they mean. Some measure how exposed a company's value is to ESG risks, not its impact on the world: a well-run oil company can score better than a poorly run software firm. Data gaps are large, especially for smaller and emerging-market companies, and many figures are estimated. Professionals therefore treat ratings as one input, read the underlying data and form their own view.

### Measuring climate risk

Climate is the ESG area with the most developed metrics. Greenhouse gas emissions are reported in three scopes under the GHG Protocol:

- Scope 1: direct emissions from a company's own operations.
- Scope 2: emissions from the energy it buys.
- **Scope 3 emissions**: all other emissions in its value chain, such as from suppliers and from customers using its products. For an oil producer or carmaker, scope 3 is by far the largest, and it is the hardest to measure.

A portfolio's **carbon footprint** adds up the emissions it "owns" in proportion to its holdings, usually per million dollars invested. Example: a $10 million portfolio holds $5 million of company A (enterprise value $1,000 million, emitting 200,000 tonnes a year) and $5 million of company B (enterprise value $500 million, emitting 10,000 tonnes). It owns 0.5% of A's emissions (1,000 tonnes) and 1% of B's (100 tonnes): 1,100 tonnes, or 110 tonnes per million dollars invested.

Investors also assess transition risk (losses from policy, technology and demand changes as the economy decarbonizes, such as stranded fossil fuel reserves) and physical risk (damage from floods, heat and storms), often using scenario analysis. The ISSB's IFRS S2 climate standard, issued in 2023 and being adopted in many countries, sets out what companies should disclose. In the US, the SEC's 2024 climate disclosure rule never took effect: in 2025 the SEC voted to stop defending it in court.

### Does it cost returns?

The evidence on whether sustainable investing raises or lowers returns is mixed, and the answer depends on the approach:

- Exclusions narrow the investment universe, which in theory cannot raise risk-adjusted returns and may lower them. "**Sin stocks**" (alcohol, tobacco, gambling) earned higher returns than comparable stocks in US data from 1965 to 2006, possibly because many investors shunned them, leaving them cheaper (Hong and Kacperczyk 2009).
- If many investors prefer green companies, those companies' prices rise and their expected future returns fall. Green stocks did very well in the 2010s, but research suggests much of that came from rising climate concern, a one-time price gain, not higher expected returns (Pástor, Stambaugh and Taylor 2022).
- ESG integration of truly material factors can help avoid risks such as governance failures, but the effect on returns is hard to measure separately from other factors.

A fair summary is that sustainable investing should be chosen for its own goals, with honest expectations: it is not a guaranteed way to earn more, nor a guaranteed cost.

---

## IV. Rules and Debate

### Greenwashing and the rules

**Greenwashing** is claiming more sustainability than is true: a fund called "ESG" that does little differently, or a company's misleading green claims. Regulators have acted:

- United States: the SEC's **Names Rule** requires a fund whose name suggests a focus, now including terms like "ESG" or "sustainable", to invest at least 80% of its assets accordingly. Compliance was due by June 11, 2026, for larger fund groups and December 11, 2026, for smaller ones; in February 2026 the SEC said it would review the 2023 amendments (Holland and Knight 2026). The SEC has also fined managers for misleading ESG claims, including $19 million against DWS in 2023.
- European Union: the Sustainable Finance Disclosure Regulation (**SFDR**) requires disclosures on sustainability for funds. Its "Article 8" and "Article 9" categories were widely used as labels, which they were not designed to be. The SFDR 2.0 proposal of November 2025 would create three real categories (Transition, ESG Basics and Sustainable), each requiring at least 70% of investments to meet its aim, with tighter rules on names. Negotiations between EU institutions were under way in late 2026, with the new rules expected to apply from 2029 at the earliest (A and O Shearman 2026).
- United Kingdom: the FCA's Sustainability Disclosure Requirements include an anti-greenwashing rule (from May 2024) and four optional fund labels.

### Fiduciary duty and politics

Whether fiduciaries may use ESG factors depends on why. Under ERISA, US private pension fiduciaries must act solely for members' financial benefit, so they may use ESG factors only as **pecuniary factors**, those that affect risk and return, not to pursue other goals. US Department of Labor rules on this have changed with each administration since 2020.

In the US, ESG became political after about 2021. Some states passed laws barring their pension funds or contractors from firms seen as boycotting fossil fuels or guns; others required climate considerations. Several climate alliances of financial firms lost members, and the Net Zero Banking Alliance shut down in 2025. Sustainable fund flows weakened; in the third quarter of 2026, global sustainable funds took in an estimated $6.5 billion, outside China (Morningstar 2026). In Europe, where most sustainable fund assets sit, the approach remains more embedded in regulation.

---

## V. How We Know

- Rating disagreement was measured by comparing scores from several providers on the same companies (Berg, Kölbel and Rigobon 2022).
- Return evidence comes from comparing portfolios sorted by ESG scores, exclusions or emissions, adjusting for factors such as size, value and industry; results are sensitive to the period and the rating used.
- Fund flows and assets come from Morningstar's quarterly reports, which classify funds by their stated sustainability goals.
- Rules come from regulators' final rules and proposals: the SEC's Names Rule, the EU's SFDR, the UK FCA's SDR and the ISSB's standards.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "ESG investing means excluding oil companies." | Exclusion is one approach; ESG integration may keep them if they are well managed. |
| "A high ESG rating means the company does good for the world." | Many ratings measure risk to the company's value, not its impact. |
| "ESG ratings are as consistent as credit ratings." | Different providers' ratings often disagree widely. |
| "Owning green stocks guarantees higher returns." | If many investors want them, their prices rise and expected returns can fall. |
| "Buying shares of a listed company creates impact." | Buying from another investor rarely changes the company; additionality is weak. |
| "An Article 9 fund under SFDR is a certified sustainable product." | Articles 8 and 9 were disclosure categories, not labels; SFDR 2.0 aims to fix this. |

---

## VII. Open Questions

- **Does engagement work?** Evidence suggests some engagement changes company behavior, but how much, and whether it adds value, is debated.
- **Ratings.** Should ESG ratings be regulated, and should they measure risk to the company or impact on the world?
- **Pricing climate risk.** Are markets pricing physical and transition risk correctly, or will it arrive as a shock?
- **Politics and law.** With US and EU rules moving in different directions, how global managers serve both is unclear.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz portfolio-management.sustainable-investing` to record how you did and schedule reviews.

1. [recall] What is the difference between exclusionary screening and ESG integration?
   <details><summary>Answer</summary>

   Screening removes companies or sectors; integration adds material ESG factors to normal financial analysis without necessarily excluding anything.
   </details>

2. [explain] What is double materiality?
   <details><summary>Answer</summary>

   Counting both how ESG issues affect a company's value and how the company affects people and the environment.
   </details>

3. [explain] Why is additionality hard to show for a listed equity fund?
   <details><summary>Answer</summary>

   Buying shares from another investor gives the company no new capital and rarely changes what it does.
   </details>

4. [recall] What are the usual steps of engagement escalation?
   <details><summary>Answer</summary>

   Private dialogue, then voting against directors or pay, then joining other investors or filing proposals, and finally reducing or selling the holding.
   </details>

5. [apply] A $20 million portfolio holds $10 million of a company with enterprise value $2,000 million emitting 400,000 tonnes a year. What emissions does it own from that holding, and what is that per million dollars of the portfolio?
   <details><summary>Answer</summary>

   It owns 0.5% of the company: 2,000 tonnes. Per million dollars of the $20 million portfolio: 100 tonnes.
   </details>

6. [explain] Why might green stocks have high past returns but lower expected returns?
   <details><summary>Answer</summary>

   Rising investor demand raised their prices once; higher prices mean lower expected returns from then on.
   </details>

7. [recall] What does the SEC Names Rule require of a fund called "ESG"?
   <details><summary>Answer</summary>

   It must invest at least 80% of its assets in line with what its name suggests.
   </details>

8. [misconception] "ERISA fiduciaries may use ESG factors to pursue social goals." True or false?
   <details><summary>Answer</summary>

   False. They may use ESG factors only as pecuniary factors that affect risk and return.
   </details>

---

## Key References

- **Berg, F., J. F. Kölbel and R. Rigobon (2022).** "Aggregate Confusion: The Divergence of ESG Ratings." *Review of Finance* 26(6): 1315–1344.
- **Hong, H., and M. Kacperczyk (2009).** "The Price of Sin: The Effects of Social Norms on Markets." *Journal of Financial Economics* 93(1): 15–36.
- **Pástor, Ľ., R. F. Stambaugh and L. A. Taylor (2022).** "Dissecting Green Returns." *Journal of Financial Economics* 146(2): 403–424.
- **Morningstar (2026).** *Global Sustainable Fund Flows: Q3 2026 in Review.* https://www.morningstar.com/lp/global-esg-flows
- **Holland and Knight (2026).** "SEC Initiates Review of ESG Fund Names Rule." March 4, 2026. https://www.hklaw.com/en/insights/publications/2026/03/sec-initiates-review-of-esg-fund-names-rule
- **A and O Shearman (2026).** "SFDR 2.0: The Overhaul Takes Shape." https://www.aoshearman.com/en/insights/sfdr-2-0-the-overhaul-takes-shape
- **IFRS Foundation (2023).** IFRS S1 and IFRS S2 sustainability disclosure standards.
- **CFA Institute (2026).** Certificate in ESG Investing curriculum. https://www.cfainstitute.org/programs/esg-investing

---

## Glossary

| Term | Definition |
|------|------------|
| **ESG** | Environmental, social and governance factors. |
| **Exclusionary screening** | Removing companies or sectors from a portfolio. |
| **ESG integration** | Adding material ESG factors to financial analysis. |
| **Materiality** | Whether an issue could reasonably affect a company's value or an investor's decision. |
| **Double materiality** | Counting both financial effects on a company and the company's impact on the world. |
| **Thematic investing** | Investing in companies tied to a long-term theme. |
| **Impact investing** | Investing for measurable social or environmental outcomes plus return. |
| **Additionality** | Whether an outcome would have happened without the investment. |
| **Stewardship** | Responsible use of ownership rights to protect long-term value. |
| **Engagement** | Dialogue with companies to influence their behavior. |
| **Proxy voting** | Voting shares at company meetings. |
| **ESG rating** | A provider's score of a company's ESG risks or performance. |
| **Scope 3 emissions** | Emissions in a company's value chain outside its own operations and energy use. |
| **Carbon footprint** | A portfolio's owned emissions, usually per million dollars invested. |
| **Sin stocks** | Shares of alcohol, tobacco and gambling companies. |
| **Greenwashing** | Claiming more sustainability than is true. |
| **Names Rule** | The SEC rule requiring 80% of a fund's assets to match what its name suggests. |
| **SFDR** | The EU Sustainable Finance Disclosure Regulation. |
| **Pecuniary factor** | A factor that affects investment risk or return. |
