# Design: add the investing shelves

## What the profession calls it, and which standards define it

- **Equity research** is the job of studying companies and writing a view on their shares (sell-side analysts at banks and brokers; buy-side analysts at funds). **Security analysis** is the method (Graham and Dodd). The standard body of knowledge is the CFA Institute's CFA Program.
- **Technical analysis** studies prices, volume and flows. The CFA Program removed its technical analysis reading in 2024. The profession's standard is the CMT Association's Chartered Market Technician program (domains: theory and history, classical techniques, advanced techniques, application, ethics).
- A **registered representative** (stockbroker) must pass FINRA's **SIE** (anyone 18+; 75 questions: capital markets 16%, products and risks 44%, trading, accounts and prohibited activities 31%, regulation 9%) and the **Series 7** (125 questions, needs firm sponsorship: seeks business 7%, opens accounts 9%, information, recommendations and records 73%, orders, settlement and margin 11%).

So "professional practitioner" spans three bodies of knowledge. Four shelves keep each path clear, and prerequisites cross between them.

## Shelves and topics

Node id is `<shelf>.<slug>`. Level is how deep the primer goes.

### Equity Investing and Analysis (`equity-investing`, 18)

| Tier | Topic (slug) | Level | Prerequisites |
|---|---|---|---|
| 1 Markets, Prices and Risk | How Stock Markets Work (`how-stock-markets-work`) | intro | society.personal-finance |
| 1 | Return, Risk and the Time Value of Money (`return-and-risk`) | intro | how-stock-markets-work, thinking.probability-and-chance |
| 1 | Market Efficiency and Investor Behavior (`market-efficiency`) | intermediate | return-and-risk |
| 1 | Technical Analysis: Charts, Trends and Patterns (`technical-analysis`) | intermediate | how-stock-markets-work, thinking.reading-charts-and-data |
| 1 | Technical Indicators, Breadth and Sentiment (`technical-indicators`) | intermediate | technical-analysis |
| 2 Reading a Company | Reading Financial Statements (`financial-statements`) | intro | how-stock-markets-work |
| 2 | Financial Ratios and Analysis (`ratio-analysis`) | intermediate | financial-statements |
| 2 | Business and Industry Analysis (`business-and-industry-analysis`) | intermediate | financial-statements |
| 2 | Earnings Quality and Accounting Red Flags (`earnings-quality`) | advanced | ratio-analysis |
| 3 Valuing a Share | Cost of Capital (`cost-of-capital`) | intermediate | return-and-risk |
| 3 | Discounted Cash Flow Valuation (`discounted-cash-flow`) | intermediate | cost-of-capital, ratio-analysis |
| 3 | Valuation with Multiples (`multiples-valuation`) | intermediate | ratio-analysis |
| 3 | Dividend and Residual Income Models (`dividend-and-residual-income`) | advanced | discounted-cash-flow |
| 4 Research and Portfolio Practice | The Analyst's Workflow (`analyst-workflow`) | intro | how-stock-markets-work |
| 4 | Forecasting and Financial Models (`financial-modeling`) | intermediate | ratio-analysis, business-and-industry-analysis |
| 4 | Building an Investment Thesis (`investment-thesis`) | intermediate | discounted-cash-flow, multiples-valuation, business-and-industry-analysis |
| 4 | Building an Equity Portfolio (`portfolio-construction`) | intermediate | return-and-risk, market-efficiency |
| 4 | Ethics and Standards for Analysts (`professional-ethics`) | intro | how-stock-markets-work |

The Analyst's Workflow maps the job end to end: idea generation and screening, the research process (filings, management, channel checks), the model, the thesis and target price, publishing or pitching, earnings season, and monitoring and selling. It is intro, so it can be read early as an overview, and each step points to the topic that teaches it. 18 topics is above the 8-15 guideline; the owner asked for technical analysis and the workflow on top of the CFA-based list.

### Bonds and Fixed Income (`fixed-income`, 10)

| Tier | Topic (slug) | Level | Prerequisites |
|---|---|---|---|
| 1 Bond Basics | How Bonds Work (`how-bonds-work`) | intro | society.personal-finance |
| 1 | Bond Markets and Issuers (`bond-markets-and-issuers`) | intro | how-bonds-work |
| 1 | Money Markets and Short-Term Debt (`money-markets`) | intro | how-bonds-work |
| 2 Price, Yield and Rate Risk | Bond Prices and Yields (`bond-pricing-and-yield`) | intermediate | how-bonds-work, equity-investing.return-and-risk |
| 2 | The Yield Curve and Interest Rates (`yield-curve`) | intermediate | bond-pricing-and-yield, society.macroeconomics-basics |
| 2 | Duration, Convexity and Interest Rate Risk (`interest-rate-risk`) | intermediate | bond-pricing-and-yield |
| 3 Credit and Bond Types | Credit Risk and Credit Analysis (`credit-analysis`) | intermediate | bond-markets-and-issuers, equity-investing.ratio-analysis |
| 3 | Municipal Bonds (`municipal-bonds`) | intermediate | bond-markets-and-issuers, bond-pricing-and-yield |
| 4 Structured Products and Portfolios | Mortgage-Backed and Asset-Backed Securities (`securitized-products`) | advanced | interest-rate-risk, credit-analysis |
| 4 | Managing Bond Portfolios (`bond-portfolios`) | advanced | interest-rate-risk, credit-analysis |

### Options, Futures and Swaps (`derivatives`, 8)

| Tier | Topic (slug) | Level | Prerequisites |
|---|---|---|---|
| 1 Foundations | What Derivatives Are (`what-derivatives-are`) | intro | equity-investing.how-stock-markets-work |
| 2 Forwards, Futures and Swaps | Forwards and Futures (`forwards-and-futures`) | intermediate | what-derivatives-are, equity-investing.return-and-risk |
| 2 | Swaps (`swaps`) | intermediate | forwards-and-futures, fixed-income.yield-curve |
| 3 Options | How Options Work (`options-basics`) | intro | what-derivatives-are |
| 3 | Option Strategies (`option-strategies`) | intermediate | options-basics |
| 3 | Option Pricing and the Greeks (`option-pricing`) | advanced | option-strategies, thinking.probability-and-chance |
| 4 Using Derivatives Safely | Hedging with Derivatives (`hedging`) | intermediate | forwards-and-futures, option-strategies |
| 4 | Derivative Risks, Margin and Rules (`derivatives-risks-and-rules`) | intermediate | option-strategies, forwards-and-futures |

### Securities Industry Practice (`securities-practice`, 12)

| Tier | Topic (slug) | Level | Prerequisites |
|---|---|---|---|
| 1 The Industry and Its Rules | How Securities Are Regulated (`securities-regulation`) | intro | equity-investing.how-stock-markets-work |
| 1 | Registration, Conduct and Prohibited Practices (`professional-conduct`) | intro | securities-regulation |
| 1 | Communications with the Public (`communications`) | intro | professional-conduct |
| 2 Products and Offerings | Funds, Annuities and Other Packaged Products (`packaged-products`) | intermediate | equity-investing.how-stock-markets-work, fixed-income.how-bonds-work |
| 2 | New Issues, Underwriting and Exempt Offerings (`new-issues`) | intermediate | securities-regulation |
| 3 Customers and Accounts | Opening Customer Accounts (`opening-accounts`) | intro | securities-regulation |
| 3 | Suitability and Best Interest (`best-interest`) | intermediate | opening-accounts, packaged-products |
| 3 | Retirement and Education Accounts (`retirement-accounts`) | intermediate | opening-accounts |
| 3 | How Investments Are Taxed (`investment-taxation`) | intermediate | opening-accounts |
| 4 Trading and Operations | Quotes, Orders and Execution (`orders-and-execution`) | intermediate | equity-investing.how-stock-markets-work, securities-regulation |
| 4 | Margin Accounts (`margin-accounts`) | intermediate | orders-and-execution |
| 4 | Settlement, Records and Complaints (`operations`) | intermediate | orders-and-execution |

### Series 7 coverage

| Series 7 area | Where it is taught |
|---|---|
| F1 Seeks business: communications, new issues, underwriting, exempt offerings, municipal primary market | communications, new-issues, fixed-income.municipal-bonds |
| F2 Opens accounts: account types, registrations, retirement accounts, KYC/CIP, investment profile | opening-accounts, retirement-accounts, best-interest |
| F3 Products and recommendations: portfolio analysis, fundamental and technical analysis, equities, packaged products, options, debt, municipals, taxes, costs, account maintenance | equity-investing (return-and-risk, financial-statements, ratio-analysis, technical-analysis, technical-indicators, portfolio-construction), packaged-products, derivatives (options-basics, option-strategies), fixed-income, investment-taxation, operations |
| F4 Orders, settlement, margin: quotes and orders, short sales, trade reporting, settlement, complaints, margin | orders-and-execution, margin-accounts, operations |

## Sources for outlines

CFA Institute CFA Program refresher readings (equity, financial statement analysis, corporate issuers, fixed income, derivatives, portfolio management, ethics) and *Equity Research Report Essentials*; CMT Association CMT Program; FINRA SIE and Series 7 content outlines and FINRA rules (2111, 2210, 3110, 4210, 4512), SEC Regulation Best Interest, MSRB rules; Bodie, Kane and Marcus, *Investments*; Koller, Goedhart and Wessels, *Valuation*; Damodaran, *Investment Valuation*; Penman; Graham and Dodd; Fabozzi, *Bond Markets, Analysis, and Strategies*; Hull, *Options, Futures, and Other Derivatives*; Murphy, *Technical Analysis of the Financial Markets*; IRS publications 550 and 590.

## What each topic gets

Per `docs/add-content.md` job B: node, reference outline (15 to 25 ideas from named sources), concept primer (about 300 to 450 lines, `status: review`), cards for every bite, shelf README link, map link. Each procedure (a valuation, a yield, an option payoff, a margin call) gets a worked example with numbers. Every primer says it teaches and is not investment advice.

## Rules and countries

US markets, US GAAP and US rules (SEC, FINRA, MSRB, IRS). IFRS notes where they matter to an analyst. Rule numbers and dollar limits (contribution limits, margin minimums) are dated and cited, and checked at each review.

## Data

All data is in `library/` in git. Nothing is stored on the learners/ volume. A deploy ships the new files.

## Map

Every node must be on the knowledge map (`learn map` fails otherwise). `accounting.financial-statements` links `equity-investing.financial-statements`. 47 new map topics `finance.<slug>` under 0412 link the rest. The broader existing map topics (corporate finance, investing and markets, portfolio theory) stay unlinked. Map level equals node level.

## Batches

1. This PR: plan, 4 shelves, 48 planned nodes, How Stock Markets Work, Reading Financial Statements.
2. The Analyst's Workflow, Return/Risk/Time Value, Financial Ratios.
3. How Bonds Work, What Derivatives Are, How Securities Are Regulated (one opener per new shelf).
4. Business and Industry Analysis, Cost of Capital, Discounted Cash Flow.
5. How Options Work, Option Strategies, Bond Prices and Yields.
6. Technical Analysis, Technical Indicators, Valuation with Multiples.
7. Then the rest in batches of 3, alternating shelves, with the Series 7 topics before the advanced ones.

## Trade-offs

- **Four shelves, not one.** One shelf of 48 topics would mix analysis, bond math and broker rules. Four keep each path clear.
- **Not advice, not a license.** The primers teach methods and rules. They never recommend a security, and they cannot replace firm sponsorship and the exams.
- **Numbers and rules that age.** Return figures, fund scorecards, contribution limits and rule numbers change. Each is dated and cited, and should be refreshed at review.
