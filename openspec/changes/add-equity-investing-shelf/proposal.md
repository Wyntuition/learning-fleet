# Proposal: add the Equity Investing and Analysis shelf

## Why

The owner wants to learn stock investing the way a professional equity analyst and investor does: how markets work, how to read a company's accounts, how to value a share, how to write a research view and how to build a portfolio. The library has one intro primer on investing (Personal Finance, section IV) and nothing deeper. The knowledge map lists corporate finance, investing and markets, and portfolio theory as unwritten topics.

## Who it is for

The owner first. Invited learners who want a professional path into investing get one too.

## What Changes

- **One new shelf** (discipline) `equity-investing`: Equity Investing and Analysis. 15 topics in 4 tiers.
- **The body of knowledge** follows the profession's own standard: the CFA Institute's CFA Program curriculum (Candidate Body of Knowledge, 2026 and 2027 editions: Equity Investments, Financial Statement Analysis, Corporate Issuers, Portfolio Management, Ethical and Professional Standards), the CFA Institute's Equity Research Report Essentials (how a sell-side style report is built), and standard texts (Bodie, Kane and Marcus; Koller, Goedhart and Wessels; Damodaran; Penman).
- **15 topic nodes.** All are planned (no primer) except the first two.
- **First 2 primers** to set the voice and depth: `equity-investing.how-stock-markets-work` and `equity-investing.financial-statements`, each with an outline, a cards file and complete coverage.
- **Shelf index.**
- **Map:** every new node is on the knowledge map (domain 04, discipline 0412 Finance). The existing map topic "Reading financial statements" (0411) links the new node. 14 new map topics are added under 0412 for the others.
- **Not advice:** every primer says it teaches and is not investment advice.
- The rest of the primers come in batches of 3, one PR each, after the owner approves the topic list.

## Out of scope

- Code changes in the app.
- Fixed income, derivatives, alternatives and macro asset allocation as their own topics. They are in the CFA curriculum but are not equity analysis. A later shelf can add them.
- Investment advice, stock picks or trading signals.
- Training for a license or exam. The shelf follows the CFA topic areas but is not a CFA prep course.
- A goal file. It can come when enough primers exist.
- Signing off a primer as `stable`. A person does that.

## Capabilities

### New Capabilities

- `equity-investing-shelf`: the library has an Equity Investing and Analysis shelf, with complete primers.

### Modified Capabilities

- None.

## Impact

- Data only, in `library/`: 1 discipline file, 15 nodes, primers, outlines, cards, 1 shelf index, map entries in `library/map/domains/04-business-and-law.yaml`.
- `docs/substrate/knowledge-map.html` is rebuilt with `bun run learn map --html`.
- Sister-primer links are added to Personal Finance and How Markets Work.
