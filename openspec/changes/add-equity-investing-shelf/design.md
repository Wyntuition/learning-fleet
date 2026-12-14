# Design: add the Equity Investing and Analysis shelf

## What the profession calls it

The field has several names. **Equity research** is the job of studying companies and writing a view on their shares (sell-side analysts at brokers and banks; buy-side analysts at funds). **Equity analysis** or **security analysis** is the method (Graham and Dodd's term). **Equity investing** or **equity portfolio management** is the decision to buy, hold or sell and how to combine positions. The profession's standard body of knowledge is the CFA Institute's CFA Program. The shelf title, "Equity Investing and Analysis", covers both the analyst's method and the investor's decision.

## Where the topics come from

The CFA Program 2026 topic areas (with Level I exam weights) are: Ethical and Professional Standards (10-15%), Quantitative Methods (11-14%), Economics (6-9%), Financial Statement Analysis (11-14%), Corporate Issuers (6-9%), Equity Investments (11-14%), Fixed Income (11-14%), Derivatives (6-9%), Alternative Investments (6-9%) and Portfolio Management (8-12%). The 2027 curriculum (released May 2026) adds more practical equity work: modeling, valuation, communicating an investment view, cost of equity and multi-factor approaches. The CFA Equity Research Report Essentials lists what a professional report holds: business description, industry and competitive position, investment summary, valuation with more than one model, financial analysis and earnings quality, risks, and ESG.

The shelf takes the equity-relevant parts of that body of knowledge and orders them as an analyst works: understand the market, read the company, value the share, then form and manage a view.

## Topics

Node id is `equity-investing.<slug>`. Level is how deep the primer goes.

| Tier | Topic (node slug) | Level | Prerequisites |
|---|---|---|---|
| 1 Markets, Return and Risk | How Stock Markets Work (`how-stock-markets-work`) | intro | society.personal-finance |
| 1 | Return, Risk and the Time Value of Money (`return-and-risk`) | intro | how-stock-markets-work, thinking.probability-and-chance |
| 1 | Market Efficiency and Investor Behavior (`market-efficiency`) | intermediate | return-and-risk |
| 2 Reading a Company | Reading Financial Statements (`financial-statements`) | intro | how-stock-markets-work |
| 2 | Financial Ratios and Analysis (`ratio-analysis`) | intermediate | financial-statements |
| 2 | Business and Industry Analysis (`business-and-industry-analysis`) | intermediate | financial-statements |
| 2 | Earnings Quality and Accounting Red Flags (`earnings-quality`) | advanced | ratio-analysis |
| 3 Valuing a Share | Cost of Capital (`cost-of-capital`) | intermediate | return-and-risk |
| 3 | Discounted Cash Flow Valuation (`discounted-cash-flow`) | intermediate | cost-of-capital, ratio-analysis |
| 3 | Valuation with Multiples (`multiples-valuation`) | intermediate | ratio-analysis |
| 3 | Dividend and Residual Income Models (`dividend-and-residual-income`) | advanced | discounted-cash-flow |
| 4 Research and Portfolio Practice | Forecasting and Financial Models (`financial-modeling`) | intermediate | ratio-analysis, business-and-industry-analysis |
| 4 | Building an Investment Thesis (`investment-thesis`) | intermediate | discounted-cash-flow, multiples-valuation, business-and-industry-analysis |
| 4 | Building an Equity Portfolio (`portfolio-construction`) | intermediate | return-and-risk, market-efficiency |
| 4 | Ethics and Standards for Analysts (`professional-ethics`) | intro | how-stock-markets-work |

Sources for outlines: CFA Institute, CFA Program curriculum and refresher readings (Market Organization and Structure; Overview of Equity Securities; Introduction to Financial Statement Analysis; Equity Valuation: Concepts and Basic Tools; Free Cash Flow Valuation; Residual Income Valuation; Market-Based Valuation; Code of Ethics and Standards of Professional Conduct); CFA Institute, Equity Research Report Essentials; Bodie, Kane and Marcus, *Investments*; Koller, Goedhart and Wessels, *Valuation* (McKinsey); Damodaran, *Investment Valuation*; Penman, *Financial Statement Analysis and Security Valuation*; Graham and Dodd, *Security Analysis*; US SEC (Investor.gov) guides; FASB and IFRS standards.

## What each topic gets

Per `docs/add-content.md` job B: node, reference outline (15 to 25 ideas from named sources), concept primer (about 300 to 450 lines, `status: review`), cards for every bite, shelf README link, map link. Each procedure (a valuation, a ratio, a forecast) gets a worked example with numbers. Every primer says it teaches and is not investment advice.

## Rules and countries

Examples use US markets and US GAAP (SEC filings: 10-K, 10-Q). Where IFRS differs in a way that matters to an analyst, the primer says so. Market facts that change (settlement cycle, index weights, fund performance) cite a dated source.

## Data

All data is in `library/` in git. Nothing is stored on the learners/ volume. A deploy ships the new files.

## Map

Every node must be on the knowledge map (`learn map` fails otherwise). `accounting.financial-statements` links `equity-investing.financial-statements`. 14 new map topics under `finance` (0412) link the rest. The existing broader map topics (corporate finance, investing and markets, portfolio theory) stay unlinked, because they cover more than equities. Map level equals node level.

## Batches

1. This PR: plan, shelf, 15 planned nodes, How Stock Markets Work, Reading Financial Statements.
2. Return/Risk/Time Value, Financial Ratios, Business and Industry Analysis.
3. Cost of Capital, Discounted Cash Flow, Valuation with Multiples.
4. Market Efficiency, Forecasting and Financial Models, Building an Investment Thesis.
5. Earnings Quality, Dividend and Residual Income, Building an Equity Portfolio, Ethics and Standards.

## Trade-offs

- **Equities only.** A professional investor also knows bonds and derivatives. They are left out to keep the shelf on its goal; cost of capital and portfolio topics touch them where needed.
- **Not advice.** The primers teach methods. They never recommend a security.
- **Numbers that age.** Long-run return figures and fund-performance scorecards change each year. Each is dated and cited, and should be refreshed at review.
