# Proposal: add the investing shelves (equities, bonds, derivatives, securities practice, portfolio management)

## Why

The owner wants to learn investing to the level of a professional practitioner: how an equity analyst studies and values companies, how bonds and derivatives work, technical analysis, the analyst's day-to-day workflow, everything that FINRA's Series 7 (General Securities Representative) exam covers, and everything needed to manage an investment portfolio professionally. The library has one intro primer on investing (Personal Finance, section IV) and nothing deeper. The knowledge map lists corporate finance, investing and markets, and portfolio theory as unwritten topics.

## Who it is for

The owner first. Invited learners who want a professional path into investing get one too.

## What Changes

- **Five new shelves** (disciplines), 64 topics:
  - `equity-investing`: Equity Investing and Analysis. 18 topics: markets, return and risk, technical analysis, reading a company, valuing a share, the analyst's workflow, research and portfolio practice, ethics.
  - `fixed-income`: Bonds and Fixed Income. 10 topics.
  - `derivatives`: Options, Futures and Swaps. 8 topics.
  - `securities-practice`: Securities Industry Practice. 13 topics: the rules, products, customers and operations that the SIE and Series 7 test, plus investment advisers and fiduciary duty (Series 65/66).
  - `portfolio-management`: Portfolio Management. 15 topics: clients and the investment policy, portfolio theory, factors, capital market expectations, asset allocation, alternatives and private markets, global and sustainable investing, trading and rebalancing, risk management, performance and GIPS, manager selection.
- **Sources of the body of knowledge:**
  - CFA Institute CFA Program (2026 topic areas and weights; 2027 update): Equity, Financial Statement Analysis, Corporate Issuers, Fixed Income, Derivatives, Portfolio Management, Ethics. CFA Institute *Equity Research Report Essentials*.
  - CMT Association CMT Program body of knowledge for technical analysis (the CFA Program removed its technical analysis reading in 2024).
  - CFA Program Level III (2026): core (asset allocation, portfolio construction, performance measurement, derivatives and risk management) and the Portfolio Management, Private Wealth and Private Markets pathways. CFA Institute CIPM (performance) and the CAIA Association's program (alternatives).
  - NASAA Series 65 outline (economics, investment vehicles, client recommendations and strategies, laws and ethics).
  - FINRA SIE content outline (4 sections, 75 questions) and Series 7 content outline (4 functions, 125 questions; function 3, products and recommendations, is 73%).
  - Standard texts: Maginn, Tuttle, Pinto and McLeavey, *Managing Investment Portfolios*; Bodie, Kane and Marcus; Koller, Goedhart and Wessels; Damodaran; Penman; Fabozzi; Hull; Murphy.
- **64 topic nodes.** All are planned except the first two equity primers.
- **First 2 primers:** `equity-investing.how-stock-markets-work` and `equity-investing.financial-statements`, each with an outline, a cards file and complete coverage.
- **Shelf indexes** for all five shelves, and **one goal per shelf** (end topics only), so each shelf shows in the goal picker.
- **Map:** every new node is on the knowledge map (domain 04, discipline 0412 Finance). `accounting.financial-statements` links the equity node. 62 new map topics under 0412, and `finance.portfolio-theory` links the portfolio theory node.
- **Not advice, does not qualify:** every primer says it teaches and is not investment advice. Securities practice primers say they do not qualify anyone and are not FINRA-approved exam material.
- The rest of the primers come in batches of 3, one PR each, after the owner approves the topic list.

## Out of scope

- Code changes in the app.
- Investment advice, stock picks or trading signals.
- Exam drills and practice exams. The shelves teach the Series 7 and SIE content, but they are not a prep course, and no primer can replace firm sponsorship or the exam.
- Other licenses' state-law details (Series 63, the Uniform Securities Act section by section) and supervisor licenses (Series 24). The adviser rules of the Series 65/66 are in one topic.
- Signing off a primer as `stable`. A person does that.

## Capabilities

### New Capabilities

- `investing-shelves`: the library has five investing shelves, with complete primers.

### Modified Capabilities

- None.

## Impact

- Data only, in `library/`: 5 discipline files, 64 nodes, 5 goals, primers, outlines, cards, 5 shelf indexes, map entries in `library/map/domains/04-business-and-law.yaml`.
- `docs/substrate/knowledge-map.html` is rebuilt with `bun run learn map --html`.
- Sister-primer links are added to Personal Finance, How Markets Work and How Organisations Work.
