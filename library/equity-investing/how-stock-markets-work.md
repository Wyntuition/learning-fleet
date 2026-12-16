---
type: concept-primer
title: How Stock Markets Work
status: stable
node: equity-investing.how-stock-markets-work
written: 2026-12-14
reviews:
  - date: 2026-12-14
    by: agent:claude-opus
    scope: facts
    notes: "Checked against sources fetched 2026-12-14: UBS Global Investment
      Returns Yearbook 2026 summary (US real returns 1900-2025: equities 6.6%,
      bonds 1.6%, bills 0.5%; US ~62% of world equity value); SPIVA U.S.
      Mid-Year 2026 (90.49% of large-cap funds trailed the S&P 500 over 15
      years); SEC press release 2023-29 (T+1 from 28 May 2024). Other facts
      (NYSE 1792, Nasdaq 1971, Reg T 50%, circuit breaker levels, direct
      listings) from standard texts, not re-fetched."
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# How Stock Markets Work

Every working day, investors trade hundreds of billions of dollars of shares in companies. A share price on a screen looks simple, but behind it there is a whole system: companies that sell shares to raise money, exchanges and brokers that match buyers with sellers, rules about what companies must tell investors, and indexes that sum up the market in one number. A professional analyst must know this system before they can value any company. This primer explains what a share is, how companies sell shares, how shares trade, how we measure a company's size and an investor's return, what indexes and index funds are, who is in the market, and which rules protect investors.

This primer teaches. It is not investment advice, and it does not recommend any security. Examples use US markets. Other countries' markets work in a similar way, but their rules and names differ.

Sister primers: [Personal Finance](../society/personal-finance.md), [How Markets Work](../society/how-markets-work.md), [Reading Financial Statements](financial-statements.md), [Return, Risk and the Time Value of Money](return-and-risk.md), [The Analyst's Workflow](analyst-workflow.md), [Financial Ratios and Analysis](ratio-analysis.md), [How Bonds Work](../fixed-income/how-bonds-work.md), [What Derivatives Are](../derivatives/what-derivatives-are.md), [How Securities Are Regulated](../securities-practice/securities-regulation.md), [Trading, Rebalancing and Tax Management](../portfolio-management/trading-and-rebalancing.md), [Ethics and Standards for Analysts](professional-ethics.md), [Retirement and Education Accounts](../securities-practice/retirement-accounts.md), [Settlement, Records and Complaints](../securities-practice/operations.md), [Funds, Annuities and Other Packaged Products](../securities-practice/packaged-products.md), [New Issues, Underwriting and Exempt Offerings](../securities-practice/new-issues.md), [Market Efficiency and Investor Behavior](market-efficiency.md), [Quotes, Orders and Execution](../securities-practice/orders-and-execution.md), [Margin Accounts](../securities-practice/margin-accounts.md), [Technical Analysis: Charts, Trends and Patterns](technical-analysis.md), [How Options Work](../derivatives/options-basics.md)

---

## I. What a Share Is

### Part ownership and a residual claim

A company that is a corporation is owned by its shareholders. Its ownership is divided into equal units called **shares** (also called stock or equity). If a company has 100 million shares and you own 1 million, you own 1% of the company.

A shareholder does not own the company's buildings or cash directly. The company owns them. The shareholder owns a **residual claim**: a right to what is left after everyone else is paid. Each year, the company pays its suppliers, its employees, its lenders (interest) and its taxes first. What is left is profit, and it belongs to the shareholders. The company can pay it out as a dividend or keep it to grow. If the company closes, lenders are paid back first, and shareholders get only what remains, which is often nothing (CFA Institute 2026b).

This is why shares are riskier than loans to the same company. A lender has a fixed claim. A shareholder has whatever is left, which can be very large or zero.

### Limited liability

Shareholders have **limited liability**. If the company fails and owes more than it owns, its creditors cannot take the shareholders' houses or savings. The most a shareholder can lose is what they paid for the shares.

So a shareholder's risk is not symmetric. The loss is limited to 100% of the money invested. The gain has no fixed limit: a share bought at $10 can rise to $100 or more. This shape, a limited loss and an open gain, is one reason people accept the risk of owning shares.

### Common shares, preferred shares and voting

Most shares are **common shares**. A **preferred share** is a different class, with some features of a loan. The table compares them (CFA Institute 2026b):

| Feature | Common share | Preferred share |
|---|---|---|
| Vote at shareholder meetings | Usually yes, one vote per share | Usually no |
| Dividend | Decided by the board each time; can grow or be cut | Usually a fixed amount, paid before any common dividend |
| Claim if the company closes | Last, after everyone else | Before common shareholders, after lenders |
| Gain if the company does well | Open-ended | Usually limited to the fixed dividend |

Some companies have **dual-class** shares: two classes of common share with different votes. The founders keep a class with many votes per share, and the public buys a class with fewer or none. Alphabet (Google) and Meta have such structures. Founders keep control, but outside shareholders have less power to change the management. Many index providers and investor groups criticize this, and analysts examine it as part of governance.

---

## II. How Companies Sell Shares

### The initial public offering

A company that is owned by its founders and private investors is a private company. To raise money from the public, or to let early owners sell, it can "go public" in an **initial public offering** (IPO). This happens in the **primary market**: the market where a company sells new shares and receives the cash.

```mermaid
flowchart TD
  A["Company chooses<br/>underwriter banks"] --> B["Files a registration<br/>statement with the SEC<br/>(the prospectus)"]
  B --> C["Roadshow: managers<br/>present to big investors"]
  C --> D["Banks collect orders<br/>(book building) and<br/>set the offer price"]
  D --> E["Shares sold to investors;<br/>company gets the cash"]
  E --> F["Shares start trading<br/>on an exchange"]
```

The **underwriter** is an investment bank (usually a group of banks) that manages the sale. It helps write the **prospectus**, a legal document that describes the business, its risks, its financial statements and how the money will be used. In the US the prospectus is part of a registration statement (Form S-1) filed with the SEC (SEC Investor.gov). The banks then market the shares and collect orders from big investors. From this demand they set the offer price, sell the shares and receive a fee, often a percentage of the money raised.

On the first day of trading, the price often rises above the offer price. Researchers call this IPO underpricing. It means the company could have sold its shares for more. Long-run studies also find that many newly listed companies then do worse than similar listed companies over the next few years (Bodie et al. 2024).

### Other ways to sell or list shares

An IPO is not the only way. A company that is already listed can sell more new shares in a **follow-on offering** (also called a secondary offering). This brings in cash but gives each existing share a smaller part of the company. That effect is called dilution.

In a **direct listing**, a company lists its existing shares on an exchange without selling new ones and without underwriters setting a price. The first price comes from the orders on the exchange. Spotify (2018) and Coinbase (2021) listed this way. A third route, popular in 2020 and 2021, was a merger with a special purpose acquisition company (SPAC): a listed shell company that raises cash first and then buys a private company.

---

## III. How Shares Trade

### The secondary market, exchanges and brokers

After the IPO, investors trade shares with each other in the **secondary market**. The company is not part of these trades and gets no cash from them. But the secondary market still matters to the company: it lets early investors sell, it sets a price that tells the company what investors think it is worth, and it makes it easier to raise money again later.

An **exchange** is a regulated place where buy and sell orders meet. The two largest US exchanges are the New York Stock Exchange (NYSE, from 1792) and Nasdaq (from 1971). Today almost all trading is electronic. Many trades also happen away from the exchanges: through wholesalers that fill orders for retail brokers, and through private trading systems often called dark pools.

Individuals do not trade on an exchange directly. They send orders through a **broker**, a firm licensed to trade for its customers. The broker routes the order to an exchange or another trading venue. US rules require the broker to seek the best execution for its customers.

### The order book, bids, asks and the spread

An exchange keeps an **order book** for each share: a list of orders that wait to trade. A **bid** is an order to buy at a stated price or lower. An **ask** (or offer) is an order to sell at a stated price or higher. Here is a simple order book:

| Bids (buyers) | Price | Asks (sellers) |
|---|---|---|
| | $50.04 | 800 shares |
| | $50.03 | 300 shares |
| | $50.02 | 500 shares |
| 400 shares | $50.00 | |
| 1,000 shares | $49.99 | |
| 600 shares | $49.97 | |

The best bid is $50.00 and the best ask is $50.02. The difference, $0.02, is the bid-ask **spread**. If you buy and at once sell, you lose the spread. So the spread is a cost of trading. Large, popular shares have spreads of one cent. Small, rarely traded shares can have spreads of several percent.

### Order types

When you trade, you choose an order type (SEC Investor.gov):

- A **market order** says: trade now at the best price available. It is almost certain to fill, but you do not know the exact price. In the book above, a market order to buy 600 shares buys 500 at $50.02 and 100 at $50.03.
- A **limit order** says: trade only at this price or better. A limit order to buy at $50.00 joins the queue of bids. You control the price, but the order may never fill.
- A **stop order** waits until the price reaches a trigger (the stop price), then becomes a market order. A stop order to sell at $45 is used to limit a loss. In a fast fall, the sale can happen well below $45.

The choice is a trade-off. A market order gives certainty of trading. A limit order gives certainty of price.

### Liquidity and market makers

**Liquidity** is how quickly and cheaply you can trade a large amount without moving the price. A liquid share has a narrow spread and a deep order book, with many shares on offer near the best price. An illiquid share has a wide spread, and a large order pushes the price against you.

A **market maker** is a firm that offers to buy and sell a share all the time, and so keeps a bid and an ask in the book. It earns the spread, and it takes the risk of holding shares that may fall. Market makers and many active traders together give a market its liquidity. Analysts care about liquidity because a large fund cannot easily buy or sell a big position in an illiquid share.

### Clearing and settlement

A trade is a promise: the buyer will pay and the seller will deliver the shares. Two steps make the promise real:

```mermaid
flowchart TD
  A["Trade day (T):<br/>buy and sell orders match"] --> B["Clearing: a clearing house<br/>confirms the trade and stands<br/>between buyer and seller"]
  B --> C["Settlement (T+1):<br/>cash goes to the seller,<br/>shares go to the buyer"]
```

In **clearing**, a central clearing house (in the US, part of the Depository Trust and Clearing Corporation) confirms the trade and becomes the buyer to every seller and the seller to every buyer. If one side fails to pay, the clearing house still completes the trade. In **settlement**, cash and shares actually change owners. Since 28 May 2024, most US share trades settle one business day after the trade, called **T+1** (SEC 2023). Before that it was two days (T+2).

---

## IV. Size and Value

### Market capitalization and float

A company's **market capitalization** (market cap) is the market value of all its shares:

> market cap = share price × **shares outstanding**

Shares outstanding are all the shares that the company has issued and that investors hold.

**Worked example.** A company has 400 million shares outstanding, and the price is $50.

1. Market cap = $50 × 400 million = $20 billion.
2. The founder holds 100 million shares and does not sell them. These are not freely traded.
3. The **float** (the shares that trade freely) = 400 − 100 = 300 million shares, worth $15 billion.

Market cap tells you what investors, at today's price, think the whole company's equity is worth. It is not the price you would pay to buy the whole company: a buyer would usually pay a premium, and would also take on the company's debt. Companies are often grouped by size: large-cap, mid-cap and small-cap. Index providers often weight by float, not by full market cap, because only the float can be bought.

### Dividends and total return

A shareholder earns money in two ways. A **dividend** is cash that the company pays to shareholders, usually each quarter in the US. A price change is a capital gain or loss. **Total return** counts both:

> total return = (end price − start price + dividends) ÷ start price

**Worked example.** You buy a share at $40. Over the year it pays $1.20 in dividends, and the price ends at $43.

1. Price gain = $43 − $40 = $3.
2. Total gain = $3 + $1.20 = $4.20.
3. Total return = $4.20 ÷ $40 = 10.5%. The price return alone is only 7.5%.

Over long periods, reinvested dividends make up a large part of the total return of a stock market (Dimson et al. 2026). A chart of price alone understates what shareholders earned.

### Stock splits and buybacks

In a **stock split**, a company gives each shareholder more shares, and the price per share falls in proportion. In a 4-for-1 split, a holder of 10 shares at $400 gets 40 shares at $100. The value of the holding is still $4,000. Nothing real has changed: the cake is cut into more pieces. Companies split to keep the price per share in a range that is convenient for small investors.

In a **buyback** (share repurchase), a company uses its cash to buy its own shares in the market. The shares are cancelled or held by the company, so fewer shares are outstanding. Each remaining share owns a larger part of the company. A buyback is another way to return cash to shareholders, like a dividend. US companies now spend more on buybacks than on dividends in many years. A buyback adds value only if the company pays less than the shares are worth.

---

## V. Indexes and Funds

### Price-weighted and market-cap-weighted indexes

An **index** is a number that tracks the value of a basket of shares, so that one number can show how "the market" moved. How the shares are weighted matters:

| | Price-weighted index | Market-cap-weighted index |
|---|---|---|
| Example | Dow Jones Industrial Average (30 shares) | S&P 500 (about 500 large US companies) |
| Weight of each share | Its price per share | Its market value (float-adjusted) |
| Effect | A $500 share moves the index ten times more than a $50 share, whatever the company's size | The largest companies move the index most |
| Effect of a split | The company's weight falls, and the divisor is adjusted | No effect |

In a **price-weighted** index, the share price alone decides the weight, which has no economic meaning. In a **market-cap-weighted** index, each company counts in proportion to its value. Most modern indexes, such as the S&P 500, the MSCI World and the FTSE All-World, are market-cap-weighted. They show what an investor would earn by owning every share in proportion to its size. A cap-weighted index can become concentrated: when a few very large companies grow, they become a large share of the index.

### Index funds and ETFs

An **index fund** is a fund that holds the shares in an index in the same weights, so it earns the index return minus small costs. It does not try to pick winners. John Bogle's Vanguard launched the first index fund for retail investors in 1976.

An **ETF** (exchange-traded fund) is a fund whose own shares trade on an exchange like a company's shares, all day. Most ETFs track an index. Index funds and ETFs let an investor own hundreds or thousands of companies with one trade, at a cost that can be below 0.1% a year.

The case for index funds is strong. The S&P SPIVA scorecard compares active US funds with their benchmarks. In the mid-2026 report, about 90% of all large-cap US funds had a lower return than the S&P 500 over 15 years (S&P Dow Jones Indices 2026). Fees are one reason, and the primer on market efficiency explains others. A professional analyst's job is to find the cases where careful work can still add value.

---

## VI. Who Is in the Market

### Retail and institutional investors, buy side and sell side

```mermaid
flowchart TD
  M["Stock market"] --> R["Retail investors:<br/>individuals with<br/>their own money"]
  M --> I["Institutional investors:<br/>organizations that invest<br/>large pools of money"]
  I --> B["Buy side: mutual funds,<br/>pension funds, insurers,<br/>hedge funds, endowments"]
  M --> S["Sell side: investment banks<br/>and brokers that trade,<br/>underwrite and publish research"]
```

A **retail investor** invests their own money, through a broker or a retirement account. An **institutional investor** is an organization that invests large pools of money for others: a pension fund, an insurance company, a mutual fund, a hedge fund or a university endowment. Institutions own most US shares and do most of the trading.

Professionals use two more words. The **buy-side** is the firms that invest money: asset managers, pension funds and hedge funds. Buy-side analysts research shares for their own firm's portfolio. The **sell-side** is the banks and brokers that sell services to investors: trading, IPOs and research. A sell-side equity analyst covers a group of companies, often 10 to 20 in one industry, builds models of them, and publishes reports with a rating (such as buy, hold or sell) and a target price. Later primers on this shelf teach the methods that both sides use.

---

## VII. Rules That Protect Investors

### The SEC and disclosure

In the US, the Securities and Exchange Commission (**SEC**) regulates the stock market. It was created by the Securities Exchange Act of 1934, after the 1929 crash. Its central idea is **disclosure**: a listed company must tell all investors the same important facts at the same time, so that investors can judge for themselves (SEC Investor.gov).

The main filings are:

- **10-K**: the annual report, with audited financial statements, a description of the business, its risks, and management's discussion and analysis (MD&A).
- **10-Q**: the quarterly report, with unaudited financial statements.
- **8-K**: a report of a major event, such as a change of CEO, a large acquisition or a quarterly earnings release.

All filings are free to read on the SEC's EDGAR system. Reading them is the first step in any professional analysis, and the [Reading Financial Statements](financial-statements.md) primer explains how. Other countries have their own regulators, such as the Financial Conduct Authority (FCA) in the UK and ESMA and national regulators in the EU.

### Insider trading

**Insider trading**, in its illegal sense, is trading while you have **material non-public information** about a company: information that a reasonable investor would think important, and that the public does not yet have. Examples are an unannounced takeover or quarterly results before they are released. It is illegal for company insiders and for anyone they pass the information to. It is unfair to the other side of the trade, and it damages trust in the market.

Insiders such as directors and senior managers may still buy and sell their own company's shares legally, at allowed times, and must report these trades to the SEC (Form 4). Analysts watch these reports. The professional rules on this are in the planned primer on ethics and standards for analysts.

### Margin and short selling

Two practices let an investor borrow, and so magnify gains and losses:

- Buying on **margin** means borrowing from the broker to buy more shares. Under the Federal Reserve's Regulation T, you can borrow up to 50% of the price at the start. If the shares fall, the broker can ask for more cash (a margin call) or sell your shares.
- **Short selling** means borrowing shares and selling them, in the hope of buying them back later at a lower price. **Worked example:** you borrow and sell 100 shares at $50 (you receive $5,000). The price falls to $40, and you buy 100 shares for $4,000 and return them. Your gain is $1,000, minus the borrowing fee. If instead the price rises to $80, you lose $3,000. Because a price can rise without limit, a short seller's possible loss has no limit.

Short sellers are often unpopular, but they help markets: they find and publish frauds and push overpriced shares down toward their value.

### Circuit breakers

Large, fast falls can cause panic. US exchanges use market-wide **circuit breaker** rules based on the S&P 500. If it falls 7% from the day before, trading stops for 15 minutes; at 13%, it stops again for 15 minutes; at 20%, it stops for the rest of the day (the first two stops apply only before 3:25 p.m.). Single shares also have limits on how far they can move in a few minutes. Circuit breakers stopped trading four times in March 2020, at the start of the COVID-19 pandemic.

---

## VIII. What History Shows

### Long-run returns and drawdowns

Shares are risky, so investors expect a higher return from them than from safe assets. The extra return is the **equity risk premium**. History shows that, over long periods, shares have paid it. The UBS Global Investment Returns Yearbook (Dimson et al. 2026) gives these US returns after inflation, per year, from 1900 to 2025:

| Asset | Real return per year, US, 1900–2025 |
|---|---|
| Shares (equities) | 6.6% |
| Government bonds | 1.6% |
| Treasury bills (cash) | 0.5% |

At 6.6% a year after inflation, money doubles in real terms about every 11 years. But the path was not smooth. A **drawdown** is the fall from a peak to a low. US shares lost about 80% of their value from 1929 to 1932, about half in 2000–2002, and about half in 2007–2009. After each fall, recovery took years. An investor who needs the money within a few years, or who sells in a panic at the bottom, may never earn the long-run return.

Also, the US was one of the best markets of the 20th century. Other countries' markets earned less, and some (Russia in 1917, China in 1949) were wiped out. The US record is not a promise of the future.

### A world market and home bias

The US is the largest stock market. At the start of 2026 it was about 62% of world stock market value (Dimson et al. 2026). In 1900, the UK was the largest market, and the world market was spread more evenly across countries. Japan was about 40% of world stock market value at its peak around 1989. Then its market fell, and the Nikkei 225 index did not regain its 1989 high until 2024.

Investors in every country tend to hold mostly shares of their own country, more than its weight in the world market. This is called **home bias**. It gives up some of the benefit of spreading risk across countries. Professional analysts compare companies across countries, because a company's competitors are often abroad.

---

## IX. How We Know

- **Market data.** Exchanges and data providers record every trade and quote. Academic databases, such as CRSP at the University of Chicago, hold US share prices back to 1926.
- **Long-run histories.** Dimson, Marsh and Staunton built return series for many countries back to 1900, which reduce the bias of looking only at the US (Dimson et al. 2026).
- **Fund scorecards.** S&P Dow Jones Indices publishes SPIVA scorecards twice a year. They correct for funds that close or merge, which would otherwise make active funds look better (S&P Dow Jones Indices 2026).
- **Rules and filings.** The SEC publishes its rules, such as the T+1 rule (SEC 2023), and every company filing on EDGAR.
- **Professional bodies of knowledge.** The CFA Institute's curriculum sets out how professionals describe markets and securities (CFA Institute 2026a, 2026b).
- **Limits.** Long-run averages depend on the start and end dates and on which countries survived. Fund scorecards measure the past, not the future.

---

## X. Common Misconceptions

| Misconception | What is true |
|---|---|
| "When I buy a share, my money goes to the company." | Only in the primary market (an IPO or new issue). In the secondary market your money goes to the seller. |
| "A share is a claim on a fixed part of the profit each year." | It is a residual claim. Dividends are decided by the board and can be cut to zero. |
| "A $500 share is more expensive than a $50 share." | Price per share alone says nothing. Value depends on what each share owns and earns. A split changes the price but not the value. |
| "A stock split makes shareholders richer." | It cuts the company into more pieces. The value of each holding does not change. |
| "You can lose more than you invested in a share." | Not if you buy with your own money: limited liability caps the loss at 100%. You can lose more with margin or short selling. |
| "The Dow is the market." | It is 30 shares, weighted by price. Broad cap-weighted indexes show the market better. |
| "Shares always go up in the long run." | US shares did over the last century, but with falls of 50–80%. Some countries' markets did much worse or were wiped out. |

---

## XI. Open Questions

- **Concentration.** A few very large companies are a large part of the S&P 500 and of world indexes. Whether this is a risk for index investors, and whether indexes should cap weights, is debated.
- **Passive ownership.** Index funds now own a large part of US shares. Researchers debate whether this weakens price discovery and corporate governance, because index funds do not choose which companies to own.
- **Who sees the orders.** Payment for order flow, dark pools and very fast trading firms change how retail orders are filled. Whether retail investors gain (lower costs) or lose (worse prices) is argued.
- **Fewer listed companies.** The number of US listed companies is much lower than in the 1990s, as companies stay private longer. What this means for public investors is open.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz equity-investing.how-stock-markets-work` to record how you did and schedule reviews.

1. [recall] What does it mean that a share is a "residual claim"?
   <details><summary>Answer</summary>

   The shareholder gets what is left after suppliers, employees, lenders and taxes are paid, each year and if the company closes.
   </details>

2. [explain] Why does a company get cash in an IPO but not when its shares trade on an exchange later?
   <details><summary>Answer</summary>

   An IPO is in the primary market: the company sells new shares. Later trades are in the secondary market, between investors; the seller gets the cash.
   </details>

3. [apply] The best bid is $20.10 and the best ask is $20.14. What is the spread, and what does a market order to buy pay?
   <details><summary>Answer</summary>

   The spread is $0.04. A market order to buy pays the best ask, $20.14, for as many shares as are offered at that price.
   </details>

4. [apply] A company has 50 million shares at $30. Insiders hold 10 million that they do not trade. What are the market cap and the float?
   <details><summary>Answer</summary>

   Market cap = $30 × 50 million = $1.5 billion. Float = 40 million shares ($1.2 billion).
   </details>

5. [apply] You buy a share at $25. It pays $0.50 in dividends and ends the year at $24. What is your total return?
   <details><summary>Answer</summary>

   (24 − 25 + 0.50) ÷ 25 = −0.50 ÷ 25 = −2%.
   </details>

6. [misconception] "After a 2-for-1 split, I own twice as much of the company." What is wrong?
   <details><summary>Answer</summary>

   You have twice as many shares, but each is worth half as much. Your part of the company and the value of your holding do not change.
   </details>

7. [explain] Why can a short seller lose more than the amount of the sale, but a buyer cannot?
   <details><summary>Answer</summary>

   A price can rise without limit, so the cost to buy the shares back has no limit. A buyer's loss stops at zero price (limited liability).
   </details>

8. [recall] What is the difference between the buy side and the sell side?
   <details><summary>Answer</summary>

   The buy side invests money (asset managers, pension funds, hedge funds). The sell side sells services to investors: trading, underwriting and published research.
   </details>

---

## Key References

- **CFA Institute (2026a).** *Market Organization and Structure*. CFA Program Level I refresher reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **CFA Institute (2026b).** *Overview of Equity Securities*. CFA Program Level I refresher reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **Bodie, Z., Kane, A. and Marcus, A.** *Investments*, 13th ed., chapters 2–3. McGraw Hill, 2024.
- **SEC Investor.gov.** "Stocks", "Types of Orders" and "Initial Public Offerings (IPOs)". US Securities and Exchange Commission, accessed 2026. https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks
- **SEC (2023).** "SEC Finalizes Rules to Reduce Risks in Clearance and Settlement" (T+1 settlement from 28 May 2024). Press release 2023-29, February 2023. https://www.sec.gov/news/press-release/2023-29
- **Dimson, E., Marsh, P. and Staunton, M.** *UBS Global Investment Returns Yearbook 2026*. UBS, 2026. https://www.ubs.com/global/en/investment-bank/insights-and-data/articles/global-investment-returns-yearbook-2026.html
- **S&P Dow Jones Indices (2026).** *SPIVA U.S. Mid-Year 2026 Scorecard*. 2026. https://www.spglobal.com/spdji/en/documents/spiva/spiva-us-mid-year-2026.pdf

---

## Glossary

| Term | Definition |
|------|------------|
| **Share** | One equal unit of ownership in a company; also called stock or equity. |
| **Residual claim** | A right to what is left after all other claims are paid. |
| **Limited liability** | A shareholder can lose at most what they paid for the shares. |
| **Common share** | The usual class of share, with votes and a variable dividend. |
| **Preferred share** | A share class with a fixed dividend paid first, usually without votes. |
| **Primary market** | Where a company sells new shares and receives the cash. |
| **Initial public offering** | A company's first sale of shares to the public (IPO). |
| **Underwriter** | An investment bank that manages and markets a share sale. |
| **Prospectus** | The legal document that describes a company and its share offering. |
| **Secondary market** | Where investors trade existing shares with each other. |
| **Order book** | The list of buy and sell orders that wait to trade. |
| **Spread** | The gap between the best ask and the best bid; a cost of trading. |
| **Limit order** | An order to trade only at a stated price or better. |
| **Liquidity** | How quickly and cheaply a large amount can be traded. |
| **Settlement** | The step when cash and shares change owners (T+1 in the US). |
| **Market capitalization** | Share price × shares outstanding. |
| **Float** | The shares that trade freely, excluding those held by insiders. |
| **Total return** | Price change plus dividends, as a percentage of the start price. |
| **Buyback** | A company buying its own shares, which reduces the share count. |
| **Market-cap-weighted** | An index in which each company counts in proportion to its market value. |
| **ETF** | An exchange-traded fund: a fund whose shares trade on an exchange. |
| **Sell-side** | Banks and brokers that trade, underwrite and publish research. |
| **Disclosure** | The rule that companies must tell all investors important facts at the same time. |
| **Insider trading** | Illegal trading on material non-public information. |
| **Equity risk premium** | The extra return that investors expect from shares over safe assets. |
