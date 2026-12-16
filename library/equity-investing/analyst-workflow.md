---
type: concept-primer
title: The Analyst's Workflow
status: stable
node: equity-investing.analyst-workflow
written: 2026-12-14
reviews:
  - date: 2026-12-14
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-14; arithmetic recomputed. 0 fixed, items
      left for a person; see reports/fact-check/analyst-workflow.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# The Analyst's Workflow

The other primers on this shelf each teach one tool: reading statements, ratios, valuation, building a model. This primer shows how a professional equity analyst puts the tools together in daily work. It follows the job from end to end: where ideas come from, how an analyst learns a business and gathers information within the rules, how the model and valuation turn into a view, how the view is written or pitched, what happens every earnings season, and how a position is watched and finally sold. It is a map of the whole shelf, so it can be read early, and each step names the primer that teaches it in depth.

This primer teaches. It is not investment advice. It describes common practice at US and European firms; each firm has its own process.

Sister primers: [How Stock Markets Work](how-stock-markets-work.md), [Reading Financial Statements](financial-statements.md), [Financial Ratios and Analysis](ratio-analysis.md), [Building an Investment Thesis](investment-thesis.md), [Building an Equity Portfolio](portfolio-construction.md), [Ethics and Standards for Analysts](professional-ethics.md), [Forecasting and Financial Models](financial-modeling.md), [Managing Bond Portfolios](../fixed-income/bond-portfolios.md), [Market Efficiency and Investor Behavior](market-efficiency.md), [Earnings Quality and Accounting Red Flags](earnings-quality.md), [Business and Industry Analysis](business-and-industry-analysis.md), [Technical Analysis: Charts, Trends and Patterns](technical-analysis.md)

---

## I. Who Does the Work

### Sell-side and buy-side analysts

Equity analysts work on two sides of the industry, as [How Stock Markets Work](how-stock-markets-work.md) explains:

```mermaid
flowchart TD
  F["Equity research"] --> S["Sell side: banks and brokers"]
  F --> B["Buy side: asset managers,<br/>hedge funds, pension funds"]
  S --> SA["Sell-side analyst:<br/>covers 10–20 companies,<br/>publishes reports to clients"]
  B --> BA["Buy-side analyst:<br/>researches ideas for<br/>the fund's portfolio"]
  BA --> PM["Portfolio manager:<br/>decides what the fund<br/>buys and sells"]
  SA -.->|"reports, calls,<br/>meetings"| BA
```

- A **sell-side analyst** works for a bank or broker. They cover a group of companies, usually in one industry, publish research reports with a rating and a target price, and talk with the firm's clients, who are mostly institutional investors. Their success is often judged by client votes and surveys.
- A **buy-side analyst** works for an investor: a mutual fund, a hedge fund or a pension fund. They research ideas for their own firm's portfolio. Their research is not published. Their success is judged by whether their ideas make money.
- The **portfolio manager** (PM) on the buy side makes the final decision to buy or sell and how much, and answers for the fund's results.

The methods are the same on both sides. The difference is the customer: the sell-side analyst's customer is the investing client; the buy-side analyst's customer is their own PM.

---

## II. The Research Process

### A cycle, not a line

The CFA Institute describes the valuation process in five steps: understand the business, forecast its performance, select a valuation model, turn the forecasts into a valuation, and apply the result as a recommendation (CFA Institute 2025). In practice, the work is a cycle, because a decision is followed by monitoring, and new facts start the process again:

```mermaid
flowchart TD
  A["1. Find an idea"] --> B["2. Understand the business<br/>and its industry"]
  B --> C["3. Gather information<br/>(filings, calls, checks)"]
  C --> D["4. Build the model<br/>and forecast"]
  D --> E["5. Value the share and<br/>write the thesis"]
  E --> F["6. Decide: rate, pitch,<br/>buy or pass"]
  F --> G["7. Monitor: earnings,<br/>news, the thesis"]
  G -->|"new facts"| B
```

The **research process** gives the work a repeatable shape. A good process does not make every call right, but it makes errors easier to find and learn from.

### Finding ideas

**Idea generation** is the first step. Common sources are:

- A **stock screen**: a filter over a database of companies, for example "companies with ROIC above 15%, sales growth above 10% and a P/E below the market". Screens narrow thousands of companies to a short list. They find what is cheap on numbers, not why.
- Industry knowledge: an analyst who knows an industry well notices changes early, such as a new product, a price war or a change in regulation.
- Events: a share price that falls sharply, a spin-off, a new CEO, an acquisition.
- Other investors: conferences, published letters and filings of large funds (13F filings in the US show what they own).

Most ideas are rejected after a few hours of work. A buy-side analyst may look at dozens of companies to find a few worth full research.

### The coverage universe

A sell-side analyst has a fixed **coverage universe**: the companies they follow and publish on, often 10 to 20 in one industry. Buy-side analysts often cover broader sectors. Depth in a few industries is the analyst's main advantage: knowing the industry's economics, its history, its key ratios, its managers and its customers. A new analyst often starts by writing an industry primer: a long report on how the industry works.

---

## III. Gathering Information

### Filings, calls and primary research

Information comes in layers:

1. **Company documents**: the 10-K, 10-Q, proxy statement and investor presentations. These are the base of all work ([Reading Financial Statements](financial-statements.md)).
2. The **earnings call**: each quarter, managers present the results and answer analysts' questions. The transcript shows what management stresses and what it avoids.
3. Management meetings: one-on-one or group meetings at conferences and site visits.
4. **Channel check**: talking to the company's customers, suppliers, distributors and competitors, or counting what is in stores, to see how the business is doing before results are published.
5. An **expert network**: firms that arrange paid calls with industry experts, such as a former employee of a competitor.

The analysts who do best often do the most primary research: they gather facts that are public but that few others take the time to collect.

### The mosaic theory and Regulation FD

The line between good research and illegal insider trading is central to the job. Under the **mosaic theory**, an analyst may combine public information with non-public information that is not material, and so reach a conclusion that would be material (CFA Institute 2014, Standard II(A)). For example, counting cars in a company's parking lots, talking to its suppliers about order trends, and reading its filings can together show that sales are strong. That is legitimate research.

But an analyst must never use material non-public information: for example, unreleased results from an employee, or an unannounced takeover from a banker. Several insider trading cases in the US around 2010 involved expert-network calls in which employees passed on confidential company data. Analysts and their firms now screen experts and keep records of calls.

In the US, **Regulation FD** (Fair Disclosure, 2000) bans companies from giving material information to selected analysts or investors before the public. If a company tells one analyst something material, it must make it public promptly. So managers in meetings talk about strategy and context, not about unreleased numbers.

---

## IV. Analysis

### The model and the consensus

The analyst's view of the business becomes numbers in a **financial model**: usually a spreadsheet that forecasts the income statement, balance sheet and cash flow statement for several years. The forecasts are built from drivers: for a coffee chain, the number of stores, sales per store and costs per cup. The planned primer Forecasting and Financial Models teaches how.

The model's forecasts are then compared with the **consensus estimate**: the average forecast of all analysts who cover the company, collected by data providers. Share prices reflect consensus expectations. So the question is not "will earnings grow?" but "will earnings grow more or less than the market expects?" A forecast in line with consensus gives no edge.

### Valuation and the target price

The analyst then values the share, usually with more than one method: a discounted cash flow model and multiples compared with peers, as the CFA Institute's report guide expects (CFA Institute Research Challenge). Later primers on this shelf teach each method.

The result is a **target price**: the analyst's estimate of what the share will be worth, usually in 12 months. Because every input is uncertain, good analysts also give a **valuation range**, and show how the value changes with the key assumptions (a sensitivity table). A target price of $60 with a range of $45 to $75 says more than $60 alone.

---

## V. Forming a View

### The thesis, variant perception and catalysts

An **investment thesis** is a short argument for why a share is mispriced and what will correct it. A good thesis fits in a few sentences and has three parts:

1. **Variant perception**: what the analyst believes that the market does not. Michael Steinhardt, a hedge fund manager, made this term popular. If you agree with the market, you have no reason to trade.
2. Evidence: why the analyst is right, backed by the research.
3. **Catalyst**: an event that will make the market see it, such as a quarterly result, a product launch, a new contract or a change of management. Without a catalyst, a cheap share can stay cheap for years.

**Worked example.** "The market expects Harbor Coffee's margins to fall as bean prices rise (consensus operating margin 16% next year). Our channel checks show that Harbor has fixed-price supply contracts for 18 months, so its margin will stay near 20%. The next two quarterly results will show this. At a 20% margin our forecast is 20% above consensus, and our target price is $26 against $20 today." The planned primer Building an Investment Thesis teaches how to write and test a thesis.

### Bull, base and bear cases

A single forecast hides the risk. Professionals build three cases:

| Case | What it assumes | Value per share |
|---|---|---|
| **Bull case** | Margins hold and growth is strong | $32 |
| Base case | The analyst's central forecast | $26 |
| **Bear case** | Margins fall to consensus and growth slows | $15 |

The cases show the reward against the risk. Here the upside to the bull case is $12 from $20, and the downside to the bear case is $5. A good idea has more upside than downside, and a reasonable chance of the bull case.

A **pre-mortem**, a method from the psychologist Gary Klein, is a further test: imagine it is a year later and the investment has failed badly, and write down why. This brings out risks that confident analysts often miss.

---

## VI. Communicating

### Reports, initiations and ratings

A sell-side analyst publishes. The first full report on a company is an **initiation of coverage**: often 30 to 60 pages, with the business, the industry, the thesis, the model, the valuation and the risks. After that come shorter notes on each result and piece of news.

Each report has a **rating** and a target price. Common rating scales are buy, hold and sell, or overweight, equal-weight and underweight. Research by US rule must explain the rating system and show the share of ratings in each category (FINRA Rule 2241). In practice, sell ratings are much rarer than buy ratings, which is one reason that investors read the analysis more than the rating.

The CFA Institute's guide says a good report is timely, clear, objective, separates fact from opinion, keeps its forecasts and valuation consistent, states its risks, and discloses the analyst's conflicts of interest (CFA Institute 2025).

### The pitch and the investment committee

A buy-side analyst does not publish. They **pitch**: they present the idea to the portfolio manager, or to an **investment committee** of senior managers, often in a few minutes and a few pages. A typical pitch answers: what is the company, what is the thesis, what does the market miss, what is the value and the upside, what are the risks, and what would prove the thesis wrong.

The PM or committee questions the analyst hard and decides whether to buy and how large a position to take. The position size depends on the analyst's conviction, the risk, and how the share fits the rest of the portfolio (the planned primer Building an Equity Portfolio).

---

## VII. The Yearly Rhythm

### Earnings season

Four times a year, listed companies report their results. US companies must file a 10-Q within 40 or 45 days of the quarter end, depending on their size, so most report within six weeks. This period is **earnings season**, the busiest time of an analyst's year:

```mermaid
flowchart TD
  A["2 weeks before:<br/>earnings preview,<br/>update the model"] --> B["Results day:<br/>read the release,<br/>compare with forecasts"]
  B --> C["Earnings call:<br/>listen, ask questions"]
  C --> D["Same night or next morning:<br/>update the model,<br/>publish or brief the PM"]
  D --> E["Following days:<br/>meet management,<br/>check the thesis"]
```

Before results, sell-side analysts publish an **earnings preview** with their forecasts and what to watch. On results day, they compare the numbers with their forecast and with consensus, listen to the call, update the model, and publish a note, often within hours. An analyst who covers 15 companies may handle all 15 in three or four weeks.

The most important question each quarter is not whether the company beat consensus, but whether the result supports or weakens the thesis.

### Monitoring and the sell discipline

After the decision, the work continues. The analyst tracks results, news, the industry and the share price, and asks whether the thesis is still true. Two failures are common:

- **Thesis drift**: the original reason for owning the share has gone, but the analyst finds a new reason to keep it. A share bought for margin recovery is kept "for its dividend" after the margins fail to recover.
- No plan to sell: the share rises to the target, and the analyst raises the target without new facts.

A **sell discipline** says in advance when to exit: when the price reaches the value, when the thesis is proven wrong (the kill criteria written at the start), or when a better idea needs the money. Writing these rules down before buying protects against the biases that the planned primer Market Efficiency and Investor Behavior describes.

### The decision journal

A good decision can have a bad outcome, and a bad decision can be lucky. To learn from experience, analysts keep a **decision journal**: for each decision, they write down what they expect, why, how confident they are, and what would change their mind. Months later, they compare the journal with what happened.

This separates the quality of the process from the outcome. Over many decisions, it shows where the analyst's judgment is good and where it is biased, for example being too optimistic on managers they like.

---

## VIII. Rules and Independence

### Regulation AC and conflicts of interest

In 2000–2002, many sell-side analysts were found to have published buy ratings on companies that they privately thought were poor, to help their banks win fees from those companies. A 2003 settlement between regulators and ten large banks (the Global Research Analyst Settlement) and new rules followed:

- **Regulation AC** (Analyst Certification, SEC, 2003) requires a research analyst to certify in each report that the views are their own, and to disclose whether they were paid for specific views.
- FINRA Rule 2241 manages **conflicts of interest**: investment banking staff may not direct research or decide analysts' pay based on banking deals, and reports must disclose conflicts such as banking relationships and the analyst's own holdings.

The CFA Institute's Standards add duties of diligence, a reasonable basis for every recommendation, and independence (CFA Institute 2014, Standards V(A) and I(B)). The planned primer Ethics and Standards for Analysts covers these in depth.

### How research is paid for

Investors traditionally paid for sell-side research through trading commissions, without a separate price. In the EU, the **MiFID II** rules, in force from January 2018, required **unbundling**: asset managers had to pay for research separately from trading. Research budgets fell, and fewer analysts covered small companies. From 2024 the UK, and then the EU, changed their rules to allow joint payment again under conditions, because of concerns about the loss of research on smaller companies. In the US, bundled payment through commissions is still common.

---

## IX. Tools of the Trade

### Data, spreadsheets and AI

Each step uses tools:

- A **data terminal**, such as Bloomberg, FactSet or LSEG Workspace, gives prices, financial data, consensus estimates, news and transcripts.
- The **spreadsheet**, usually Excel, holds the model. Analysts spend much of their time building and updating models.
- Filings databases: the SEC's EDGAR, and company investor-relations websites.
- Alternative data: credit card spending, web traffic, app downloads, satellite images and job postings, used to track sales before they are reported.
- AI tools now summarize filings and calls, draft notes and search transcripts. They speed up reading, but the analyst must check every fact, because these tools can state wrong numbers with confidence.

Tools change; the core skills do not. Understanding a business, building an honest forecast, valuing it with care and admitting when you are wrong are what make an analyst good.

---

## X. How We Know

- **The profession's standards.** The CFA Institute's valuation process, its report guide and its Standards of Practice describe the work (CFA Institute 2014, 2025).
- **Regulation.** The SEC's Regulation FD and Regulation AC, and FINRA Rule 2241, set the legal limits of research.
- **Practitioner accounts.** Books by analysts and investors, such as Valentine (2011), describe how research is done at large firms.
- **Research on analysts.** Hong and Kubik (2003) found that analysts' earnings forecasts lean optimistic, and that career rewards encourage it. Barber et al. (2006) showed that buy ratings far outnumber sells, and that the share of buys fell after the 2002–2003 reforms.
- **Limits.** Each firm's process differs, and much of the job is learned by working, not from books.

---

## XI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Analysts get inside information from companies." | Regulation FD bans selective disclosure of material information. Analysts build views from public and non-material facts (the mosaic theory). |
| "A good company is a good investment." | The question is whether the share price already reflects how good it is. You need a variant perception. |
| "A buy rating means the analyst expects a big gain." | Ratings lean toward buy, and scales differ by firm. Read the target price, the thesis and the risks. |
| "The job is mostly building spreadsheets." | The model is a tool. The value comes from understanding the business and finding what the market misses. |
| "If the share went up, the analysis was right." | The outcome can be luck. A decision journal judges the reasoning, not the result. |
| "Once a share is bought, the work is done." | Monitoring and a sell discipline are half of the job. |

---

## XII. Open Questions

- **The future of sell-side research.** Fewer analysts and less paid research since 2018 raise the question of who will research smaller companies.
- **AI and the analyst.** AI tools read faster than any person. Whether they make analysts more productive, replace parts of the job, or make everyone's analysis the same is open.
- **Alternative data and fairness.** When expensive data shows sales before they are reported, the line between research and an unfair advantage is debated.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz equity-investing.analyst-workflow` to record how you did and schedule reviews.

1. [recall] What are the five steps of the CFA Institute's valuation process?
   <details><summary>Answer</summary>

   Understand the business; forecast performance; select a valuation model; convert the forecasts into a valuation; apply the result as a recommendation.
   </details>

2. [explain] Why does an analyst compare their forecast with the consensus estimate?
   <details><summary>Answer</summary>

   Share prices reflect consensus expectations. A view adds value only where it differs from what the market expects.
   </details>

3. [apply] An analyst counts cars at a retailer's stores, talks to its suppliers, and reads its filings, and concludes sales are strong. Is this allowed?
   <details><summary>Answer</summary>

   Yes. Under the mosaic theory, combining public and non-material non-public information is legitimate research, even if the conclusion is material.
   </details>

4. [recall] What are the three parts of a good investment thesis?
   <details><summary>Answer</summary>

   A variant perception (what the market misses), evidence for it, and a catalyst that will make the market see it.
   </details>

5. [apply] A share is $40. The bull case is $55, the base case $48, the bear case $36. Describe the reward and the risk.
   <details><summary>Answer</summary>

   Upside of $15 to the bull case and $8 to the base case; downside of $4 to the bear case. The reward is much larger than the risk.
   </details>

6. [misconception] "The share I bought for its growth stopped growing, but it pays a good dividend, so I will keep it." What is the problem?
   <details><summary>Answer</summary>

   Thesis drift: the original reason has failed, and a new reason was found to avoid selling. A sell discipline would exit when the thesis is proven wrong.
   </details>

7. [explain] What does Regulation AC require, and why was it introduced?
   <details><summary>Answer</summary>

   Analysts must certify that a report's views are their own and disclose payments for specific views. It followed the 2000–2002 scandals in which analysts published views they did not hold to help their banks win business.
   </details>

8. [explain] Why keep a decision journal?
   <details><summary>Answer</summary>

   Outcomes mix skill and luck. Writing down the reasoning and expectations at the time lets the analyst judge the process and find biases.
   </details>

---

## Key References

- **CFA Institute (2025).** *Equity Valuation: Applications and Processes*. CFA Program Level II refresher reading, 2025. https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2025/equity-valuation-applications-and-processes
- **CFA Institute Research Challenge.** *Equity Research Report Essentials*. CFA Institute, accessed 2026. https://www.cfainstitute.org/-/media/documents/support/research-challenge/challenge/rc-equity-research-report-essentials.pdf
- **CFA Institute (2014).** *Standards of Practice Handbook*, 11th ed. CFA Institute, 2014. https://www.cfainstitute.org/standards/professionals/code-ethics-standards
- **Valentine, J.** *Best Practices for Equity Research Analysts*. McGraw Hill, 2011.
- **SEC.** *Regulation FD* (Selective Disclosure and Insider Trading), 2000; *Regulation AC* (Analyst Certification), 2003. https://www.sec.gov/rules-regulations
- **FINRA.** *Rule 2241: Research Analysts and Research Reports*. 2015. https://www.finra.org/rules-guidance/rulebooks/finra-rules/2241
- **Hong, H. and Kubik, J.** "Analyzing the Analysts: Career Concerns and Biased Earnings Forecasts." *Journal of Finance* 58(1), 313–351, 2003.
- **Barber, B., Lehavy, R., McNichols, M. and Trueman, B.** "Buys, Holds, and Sells: The Distribution of Investment Banks' Stock Ratings and the Implications for the Profitability of Analysts' Recommendations." *Journal of Accounting and Economics* 41(1–2), 87–117, 2006.
- **Klein, G.** "Performing a Project Premortem." *Harvard Business Review*, September 2007.
- **Mauboussin, M. and Callahan, D.** "Who Is On the Other Side?" Counterpoint Global, 2019.

---

## Glossary

| Term | Definition |
|------|------------|
| **Sell-side analyst** | An analyst at a bank or broker who publishes research for clients. |
| **Buy-side analyst** | An analyst at an investment firm who researches ideas for its own portfolio. |
| **Portfolio manager** | The person who decides what a fund buys and sells. |
| **Research process** | The repeatable cycle from idea to decision to monitoring. |
| **Idea generation** | Finding companies worth researching. |
| **Stock screen** | A filter over a company database that narrows it to a short list. |
| **Coverage universe** | The set of companies an analyst follows. |
| **Earnings call** | The quarterly call in which managers present results and answer questions. |
| **Channel check** | Research with a company's customers, suppliers and distributors. |
| **Expert network** | A firm that arranges paid calls with industry experts. |
| **Mosaic theory** | Combining public and non-material information into a conclusion; allowed. |
| **Regulation FD** | The US rule that bans selective disclosure of material information. |
| **Financial model** | A spreadsheet that forecasts a company's statements from drivers. |
| **Consensus estimate** | The average forecast of the analysts who cover a company. |
| **Target price** | An analyst's estimate of a share's value, usually in 12 months. |
| **Variant perception** | A view that differs from the market's, with reasons. |
| **Catalyst** | An event that will make the market see the analyst's view. |
| **Bear case** | The downside scenario and its value. |
| **Pre-mortem** | Imagining a failure in advance and asking why it happened. |
| **Initiation of coverage** | The first full report an analyst publishes on a company. |
| **Investment committee** | Senior managers who approve or question investment ideas. |
| **Earnings season** | The weeks each quarter when most companies report results. |
| **Sell discipline** | Rules set in advance for when to exit a position. |
| **Thesis drift** | Keeping a position for new reasons after the original thesis fails. |
| **Decision journal** | A written record of the reasons and expectations behind each decision. |
