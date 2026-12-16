---
type: concept-primer
title: Funds, Annuities and Other Packaged Products
status: stable
node: securities-practice.packaged-products
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/packaged-products.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Funds, Annuities and Other Packaged Products

Most people do not own stocks and bonds one at a time. They own them through packaged products: mutual funds, exchange-traded funds, annuities and other pooled vehicles that bundle many securities, a manager and a set of fees into one thing to buy. Packaging gives small investors diversification and professional management, but it also adds costs and features, such as sales charges, share classes, surrender periods and daily resets, that customers often do not understand. These products are a large share of what representatives sell and of what regulators examine. This primer explains investment companies, how mutual funds are priced and sold, share classes and breakpoints, ETFs, variable annuities, and other products such as REITs, partnerships and hedge funds.

This primer teaches. It does not qualify anyone to sell these products, and it is not exam preparation material approved by FINRA. It is not investment advice. The fee figures in the examples are made up for teaching.

Sister primers: [How Stock Markets Work](../equity-investing/how-stock-markets-work.md), [How Bonds Work](../fixed-income/how-bonds-work.md), [How Securities Are Regulated](securities-regulation.md)

---

## I. Investment Companies

### Three kinds of pooled fund

An **investment company** pools money from many investors and invests it in securities. The Investment Company Act of 1940 regulates them: they must register with the SEC, have boards with independent directors, keep assets with a custodian, limit borrowing, and give investors a prospectus. The Act defines three main types (SEC 2026):

| | **Open-end fund** (mutual fund) | **Closed-end fund** | **Unit investment trust** |
|---|---|---|---|
| Shares | Created and redeemed every day | Fixed number, sold in an offering | Fixed number of units |
| How investors buy and sell | From and to the fund, at NAV | On an exchange, at market price | From the sponsor; units can be redeemed |
| Price vs net asset value | Always NAV (plus any sales charge) | Often a discount or premium to NAV | Close to NAV |
| Management | Actively or passively managed | Actively managed, can use leverage | Fixed portfolio, no manager |
| Life | Ongoing | Ongoing | Ends on a set date |

Exchange-traded funds are legally open-end funds or UITs, but they trade on exchanges like closed-end funds (see Section III).

---

## II. Mutual Funds

### Net asset value and forward pricing

A fund's **net asset value** (NAV) per share is its assets minus its liabilities, divided by shares outstanding. Most funds compute it once a day at the close of the New York Stock Exchange, 4 p.m. Eastern time.

Mutual funds use **forward pricing** (SEC Rule 22c-1): an order is filled at the next NAV computed after the order is received. An order placed at 2 p.m. gets that day's 4 p.m. price; an order placed at 5 p.m. gets the next day's. Forward pricing stops late trading, buying at a price already known, which was at the center of the 2003 fund trading scandals.

The price a buyer pays is the public offering price (POP): NAV plus any sales charge. Sellers receive NAV, less any deferred charge.

### Share classes and fees

Funds sold through brokers usually offer several **share classes**, which hold the same portfolio but charge differently:

- Class A shares charge a front-end **sales charge** (load), taken from the purchase, and usually a low 12b-1 fee. FINRA Rule 2341 caps sales charges at 8.5%.
- Class B shares charged a contingent deferred sales charge when sold within a set number of years. Most fund companies have stopped selling them.
- Class C shares have no front load, a small deferred charge if sold within a year, and a higher ongoing fee, usually including a 1% 12b-1 fee.

A **12b-1 fee** is an annual charge from fund assets to pay for distribution and shareholder service, allowed by SEC Rule 12b-1. It is limited to 0.75% for distribution plus 0.25% for service, and a fund can call itself "no-load" only if its 12b-1 fee is 0.25% or less. All ongoing costs together form the **expense ratio**, the share of assets taken each year.

The POP formula is NAV ÷ (1 − sales charge). Worked example: NAV is $20.00 and the sales charge is 4.5%. POP = 20.00 ÷ 0.955 = $20.94, and a $50,000 purchase buys about 2,388 shares.

Which class is cheaper depends on how long the customer holds. Suppose $10,000 earns 6% a year before fees. Class A takes a 5.75% load and charges 0.85% a year; Class C has no load and charges 1.60% a year. The chart shows the value of each, in dollars, after 1 to 15 years: the red line is Class A, the blue line Class C. Class C leads at first, but Class A catches up after about eight to nine years and then pulls ahead.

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
  title "Class A vs Class C, $10,000 at 6% gross"
  x-axis "Years held" ["1", "3", "5", "7", "10", "15"]
  y-axis "Value ($)" 9000 --> 21000
  line [9910, 10957, 12115, 13395, 15573, 20018]
  line [10440, 11379, 12402, 13518, 15382, 19077]
```

Recommending a share class that costs the customer more over their expected holding period is a common finding in FINRA enforcement cases.

### Breakpoints

A **breakpoint** is a purchase size at which the front-end sales charge falls, such as from 5.75% below $25,000 to 5.0% at $25,000, 4.5% at $50,000 and 3.5% at $100,000 (each fund sets its own schedule in its prospectus). Customers can reach breakpoints in two ways:

- A **letter of intent** (LOI): the customer promises to invest enough to reach a breakpoint within 13 months and pays the lower charge from the start. The fund holds some shares in escrow in case the customer falls short. Many funds let an LOI be backdated up to 90 days to cover a recent purchase.
- **Rights of accumulation** (ROA): the customer's existing holdings in the fund family, often including those of family members in the same household, count toward the breakpoint for new purchases.

Breakpoint selling, recommending a purchase just below a breakpoint so that the customer pays a higher charge, or failing to tell the customer about LOIs and ROA, violates FINRA rules. Worked example: a customer about to invest $48,000 would pay 5.0%; adding $2,000, or using holdings already in the family, gets 4.5% and saves 0.5% × $48,000 = $240 on the first purchase alone.

---

## III. Exchange-Traded Products

### ETFs and how they track NAV

An **exchange-traded fund** (ETF) holds a portfolio like a mutual fund, but its shares trade on an exchange all day at market prices. Most ETFs track an index and charge low expense ratios, and since SEC Rule 6c-11 (2019), most can launch without special permission.

ETF prices stay close to NAV because of the creation and redemption process. An **authorized participant**, usually a large dealer, can deliver a basket of the underlying securities to the fund in exchange for new ETF shares, or the reverse. If the ETF trades above the value of its holdings, the authorized participant creates shares and sells them; if below, it buys shares and redeems them. These trades push the price back toward NAV. Because redemptions are usually paid in securities rather than cash, ETFs rarely have to sell holdings and distribute taxable gains, which makes them more tax-efficient than most mutual funds.

A **leveraged ETF** aims for a multiple (such as 2x or 3x) of an index's daily return, and an inverse ETF aims for the opposite. They reset every day, so over longer periods their returns can differ greatly from the multiple. Worked example: an index rises 10% and then falls 10%, ending down 1% (100 to 110 to 99). A 2x ETF rises 20% then falls 20%, ending down 4% (100 to 120 to 96). FINRA has warned that these products are usually unsuitable for retail customers who hold them for more than a day (FINRA Regulatory Notice 09-31).

---

## IV. Annuities

### Variable annuities

An annuity is a contract with an insurance company. A fixed annuity pays a guaranteed rate and is regulated as insurance. A **variable annuity** invests in subaccounts, similar to mutual funds, so its value goes up and down; it is a security, sold with a prospectus by people with both a securities and an insurance license.

```mermaid
flowchart TD
  A["Accumulation phase: customer pays in; money buys accumulation units in subaccounts"] --> B["Growth is tax-deferred; withdrawals before 59 1/2 may face a 10% tax penalty"]
  B --> C{"Annuitize?"}
  C -- "Yes" --> D["Payout phase: accumulation units convert to annuity units; payments vary with subaccount returns vs the assumed interest rate"]
  C -- "No" --> E["Withdraw as needed, or leave to beneficiaries with a death benefit"]
```

Key features:

- During the accumulation phase, payments buy **accumulation units**, whose value changes with the subaccounts.
- Earnings grow tax-deferred. Withdrawals are taxed as ordinary income, earnings first, and before age 59½ usually carry a 10% tax penalty as well.
- A death benefit, and optional riders that guarantee income or withdrawals, add insurance value at extra cost. Total yearly costs, including mortality and expense charges, often exceed 2%.
- A **surrender charge** applies to withdrawals in the early years, often starting around 7% and falling to zero over seven years or so.
- A **1035 exchange** (named for a section of the tax code) moves money from one annuity to another without tax, but it may restart a surrender period.

Because of these costs and features, FINRA Rule 2330 sets extra rules for recommending deferred variable annuities: the representative must have a reasonable basis to believe the customer will benefit from features such as tax deferral and insurance, and a principal must review each sale (FINRA 2026). Exchanges get special attention, because an exchange that restarts surrender charges for little benefit mainly helps the representative.

---

## V. Other Packaged Products

### REITs, partnerships and hedge funds

- A **real estate investment trust** (REIT) owns or finances real estate and must pay out at least 90% of its taxable income as dividends, which lets it avoid corporate tax. Listed REITs trade on exchanges. Non-traded REITs are sold by brokers, are hard to sell before they list or wind up, and often carry high upfront costs.
- A **direct participation program** (DPP), usually a limited partnership, passes income, losses and tax benefits straight to its investors (flow-through). Common in real estate and oil and gas, DPPs are illiquid, and their losses are passive, so they generally offset only passive income.
- A **hedge fund** is a private investment fund that may use leverage, short selling and derivatives. Hedge funds avoid registering as investment companies by limiting who can invest, usually accredited investors or qualified purchasers, and typically charge a management fee plus a share of profits (traditionally "2 and 20"). They are illiquid and lightly regulated.

These products can add diversification, but they are more complex, less liquid and more expensive than mutual funds, and they draw more regulatory scrutiny when sold to retail customers.

---

## VI. How We Know

- Fees, share classes and breakpoint schedules are disclosed in each fund's prospectus and statement of additional information, filed with the SEC on EDGAR.
- FINRA examinations and enforcement actions, such as its 2019 share class initiative and breakpoint sweeps in the 2000s, show where sales practices harm customers.
- Research on fund costs, such as Morningstar's studies, finds that lower expense ratios are among the most reliable predictors of better future fund returns.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "No-load funds have no fees." | They have no sales charge, but still charge an expense ratio and can charge up to 0.25% in 12b-1 fees. |
| "Class C shares are always cheaper because there is no load." | For long holding periods, higher yearly fees often make Class C cost more than Class A. |
| "A 2x ETF doubles the index return over a year." | It aims to double the daily return; over longer periods results can differ greatly. |
| "Closed-end funds trade at NAV." | They often trade at a discount or premium to NAV. |
| "Annuity growth is tax-free." | It is tax-deferred; withdrawals of earnings are taxed as ordinary income. |
| "A 1035 exchange is always good for the customer." | It avoids tax but can restart surrender charges and add costs. |

---

## VIII. Open Questions

- **Active ETFs and share classes.** The SEC began approving ETF share classes of existing mutual funds in late 2025. How this changes costs and taxes for fund investors is still unfolding.
- **Alternatives for retail investors.** Private credit, private equity and interval funds are being offered more widely to individuals. Whether their returns justify their fees and illiquidity is debated.
- **Annuity complexity.** Indexed and registered index-linked annuities have grown fast. Whether customers understand their caps, buffers and fees is a regulatory concern.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz securities-practice.packaged-products` to record how you did and schedule reviews.

1. [recall] What separates open-end funds, closed-end funds and UITs?
   <details><summary>Answer</summary>

   Open-end funds create and redeem shares daily at NAV; closed-end funds have a fixed number of shares that trade on exchanges, often away from NAV; UITs hold a fixed portfolio with no manager and end on a set date.
   </details>

2. [apply] A customer places a mutual fund order at 3 p.m. and another at 6 p.m. Eastern. What price does each get?
   <details><summary>Answer</summary>

   The 3 p.m. order gets that day's 4 p.m. NAV; the 6 p.m. order gets the next business day's NAV (forward pricing).
   </details>

3. [apply] NAV is $15.00 and the sales charge is 5%. What is the public offering price?
   <details><summary>Answer</summary>

   15.00 ÷ 0.95 = $15.79.
   </details>

4. [explain] Why might Class A shares be better for a customer who will hold for 15 years?
   <details><summary>Answer</summary>

   The one-time front load costs less over a long period than Class C's higher yearly fees, especially with breakpoints.
   </details>

5. [recall] How long does a letter of intent give a customer to reach a breakpoint, and how far can it be backdated?
   <details><summary>Answer</summary>

   13 months; many funds allow backdating up to 90 days.
   </details>

6. [explain] How do authorized participants keep an ETF's price close to its NAV?
   <details><summary>Answer</summary>

   When the ETF trades above its holdings' value, they create shares and sell them; when below, they buy shares and redeem them for the underlying securities.
   </details>

7. [apply] A 3x leveraged ETF tracks an index that rises 5% one day and falls 5% the next. What is the ETF's two-day return?
   <details><summary>Answer</summary>

   1.15 × 0.85 = 0.9775, a loss of 2.25% (the index loses 0.25%).
   </details>

8. [misconception] "Switching this customer's old variable annuity to a new one is fine because a 1035 exchange is tax-free." What is wrong?
   <details><summary>Answer</summary>

   Being tax-free does not make it suitable. The exchange may restart surrender charges and add costs; under FINRA Rule 2330 the customer must benefit from it.
   </details>

---

## Key References

- **SEC (2026).** "Mutual Funds and Exchange-Traded Funds (ETFs): A Guide for Investors" and investor bulletins on fees and share classes. https://www.investor.gov/introduction-investing/investing-basics/investment-products/mutual-funds-and-exchange-traded-1
- **FINRA (2026).** Rules 2330 (Members' Responsibilities Regarding Deferred Variable Annuities) and 2341 (Investment Company Securities); Series 7 content outline. https://www.finra.org/rules-guidance/rulebooks/finra-rules/2330
- **FINRA (2009).** Regulatory Notice 09-31, "Non-Traditional ETFs." https://www.finra.org/rules-guidance/notices/09-31
- **FINRA (2026b).** "Mutual Fund Breakpoints: A Break Worth Taking." Investor insights. https://www.finra.org/investors/insights/mutual-fund-breakpoints
- **SEC (2019).** "Exchange-Traded Funds." Final rule, Release 33-10695 (Rule 6c-11). https://www.sec.gov/rules-regulations/2019/09/exchange-traded-funds

---

## Glossary

| Term | Definition |
|------|------------|
| **Investment company** | A company that pools investors' money to invest in securities. |
| **Open-end fund** | A mutual fund that creates and redeems shares daily at NAV. |
| **Closed-end fund** | A fund with a fixed number of shares that trade on an exchange. |
| **Unit investment trust** | A fund with a fixed portfolio, no manager and a set end date. |
| **Net asset value** | Fund assets minus liabilities, per share. |
| **Forward pricing** | Filling fund orders at the next NAV computed after the order. |
| **Share class** | A version of a fund with its own sales charge and fee structure. |
| **Sales charge** | A commission paid when buying (front-end) or selling (deferred) fund shares. |
| **12b-1 fee** | A yearly fee from fund assets for distribution and service. |
| **Expense ratio** | A fund's total yearly costs as a share of assets. |
| **Breakpoint** | A purchase size at which a fund's sales charge falls. |
| **Letter of intent** | A promise to reach a breakpoint within 13 months, paying the lower charge now. |
| **Rights of accumulation** | Counting existing holdings toward breakpoints on new purchases. |
| **Exchange-traded fund** | A fund whose shares trade on an exchange all day. |
| **Authorized participant** | A dealer that creates and redeems ETF shares in large blocks. |
| **Leveraged ETF** | An ETF that aims for a multiple of an index's daily return. |
| **Variable annuity** | An insurance contract invested in subaccounts whose value varies. |
| **Accumulation unit** | A unit of ownership in an annuity's subaccounts before payout. |
| **Surrender charge** | A fee for withdrawing from an annuity in its early years. |
| **1035 exchange** | A tax-free exchange of one annuity or insurance contract for another. |
| **Real estate investment trust** | A company owning or financing real estate that pays out at least 90% of taxable income. |
| **Direct participation program** | A partnership that passes income and losses to investors. |
| **Hedge fund** | A private fund using leverage, shorting and derivatives, for wealthy investors. |
