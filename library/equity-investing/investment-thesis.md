---
type: concept-primer
title: Building an Investment Thesis
status: stable
node: equity-investing.investment-thesis
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/investment-thesis.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Building an Investment Thesis

Analysis is not the goal of an equity analyst; a decision is. After studying an industry, building a model and valuing a company, the analyst must say what to do and why: buy, sell or hold, at what price, for how long, and what would change their mind. That argument is the investment thesis. A good thesis is short enough to state in a few sentences, specific enough to be proved wrong, and honest about the risks. A portfolio manager hears dozens of ideas a week and acts on few; the ones that win are those with a clear view of what the market is missing and why the price will move. This primer explains what a thesis is, how to read the expectations already in a share price, the parts of a thesis (catalysts, valuation and target price, risks), the path from idea to decision, how to write a research report, and the mental traps that sink theses.

This primer teaches. It is not investment advice. The company in the examples is made up.

Sister primers: [Analyst Workflow](analyst-workflow.md), [Financial Statements](financial-statements.md), [Ratio Analysis](ratio-analysis.md)

---

## I. What a Thesis Is

### Why the market might be wrong

An **investment thesis** is the argument for an investment decision. Because share prices already reflect what many investors know and expect, a thesis that only says "this is a good company" adds nothing: good companies are usually priced as good companies. A useful thesis has three parts:

1. **What the market believes**, as shown by the price.
2. **What the analyst believes**, and why it differs. This difference is the **variant perception**, a term popularized by the investor Michael Steinhardt.
3. **Why the gap will close**: what will make other investors come around to the analyst's view.

Example: "The market prices Harbor Tools as if its new product line will fail, implying almost no revenue growth for five years. Our checks with distributors show strong early orders. We expect the next two quarterly reports to show growth of 8% or more, which should lift the share from $40 toward our target of $52."

The analyst must also say why the market is wrong. Common reasons include: investors are focused on short-term problems and ignore a longer-term change; the company is small or complex and few analysts cover it; investors are forced to sell for reasons unrelated to value (after a spin-off, an index removal or a fall out of investment grade); or the market has extrapolated a recent trend too far. If the analyst cannot explain why others are wrong, they may be the one who is wrong.

### Reading what the price implies

Every share price implies a set of expectations. Instead of asking "what is this company worth?", an analyst can ask "what must be true for today's price to be right?" Mauboussin and Rappaport call this expectations investing.

The method is to run the valuation model backward: hold the discount rate and other assumptions fixed, and solve for the growth rate or margin that gives today's price. These **market-implied expectations** can then be compared with history, with the industry, and with the analyst's own research.

Example: if a DCF model shows that Harbor Tools' price of $40 implies revenue growth of 1% a year for ten years, while the company has grown 6% a year for a decade and the industry is growing 4%, the market is pessimistic, and the analyst has something to test. If instead the price implied 15% growth for ten years, a buyer would need a very strong reason to expect even more.

Reverse-engineering expectations keeps the thesis focused on the one or two assumptions that matter and on whether the market's view is reasonable, rather than on building a precise value from many uncertain inputs.

---

## II. The Parts of a Thesis

### Catalysts

A **catalyst** is an event that will make the market recognize what the analyst sees. Without one, a cheap share can stay cheap for years, a "value trap". Catalysts include:

- Earnings reports that show the expected change in numbers.
- A new product launch, a contract win, or a regulatory approval.
- A change in management or strategy, a restructuring, or the arrival of an activist investor.
- Corporate actions: a spin-off, a sale of a division, a share buyback, or a takeover.
- The end of a temporary problem, such as a supply shortage or a strike.

Good catalysts are specific and have a time frame: "the third-quarter report in late October" rather than "eventually". The time frame matters because capital tied up in a share waiting for a catalyst that never comes has an opportunity cost.

### Valuation, target price and skew

The thesis must say what the share is worth. Analysts usually combine methods, such as a discounted cash flow valuation and multiples of comparable companies, and set a **target price**: the price they expect in a stated period, usually 12 months. Sell-side reports always show one; buy-side analysts use them to compare ideas.

A single target hides uncertainty. Better practice values the share under several scenarios and weights them by probability. The **expected value** is the probability-weighted average:

| Scenario | Value per share | Probability | Weighted |
|---|---|---|---|
| Bear: new products fail, margins fall | $30 | 25% | $7.50 |
| Base: growth of 6% to 8% as expected | $52 | 50% | $26.00 |
| Bull: new products succeed beyond plan | $60 | 25% | $15.00 |
| **Expected value** | | | **$48.50** |

With the share at $40, the expected value is 21% above the price. The chart shows the price (red line) against each scenario's value (blue bars):

```mermaid
---
config:
  xyChart:
    width: 340
    height: 300
  themeVariables:
    xyChart:
      plotColorPalette: "#2563eb, #dc2626"
---
xychart-beta
  title "Harbor Tools: scenario values vs price"
  x-axis ["Bear", "Base", "Bull", "Expected"]
  y-axis "Value per share ($)" 0 --> 70
  bar [30, 52, 60, 48.5]
  line [40, 40, 40, 40]
```

The **risk-reward skew** compares the upside with the downside: $20 up to the bull case (+50%) against $10 down to the bear case (−25%), a ratio of 2 to 1. Many portfolio managers care about the skew as much as the expected value, because the size of a possible loss decides how large a position can be. A thesis with modest upside and a large possible loss is rarely worth taking even if its expected value is positive.

### Risks and kill criteria

Every thesis must state what could make it wrong. A list of generic risks ("the economy could slow") is not enough. The analyst should name the specific risks to this thesis and what evidence would show them.

Two habits help:

- A **pre-mortem**: imagine it is a year later and the investment has lost 30%. Write the most likely story of why. This brings out risks that optimism hides (Klein 2007).
- **Kill criteria**: decide in advance what facts would make the analyst sell, for example "if distributor orders fall for two quarters in a row" or "if the gross margin drops below 35%". Written in advance, they guard against later excuses.

Kill criteria are different from a price stop. A share can fall for reasons unrelated to the thesis, which may make it more attractive; a fact that breaks the thesis is a reason to sell whatever the price does.

---

## III. From Idea to Decision

### The path of an idea

Ideas come from many places, but they go through a similar process before money is committed:

```mermaid
flowchart TD
    A[Idea generation: screens, news, industry work, meetings, others' ideas] --> B[First look: is there a variant view worth testing?]
    B --> C[Deep research: industry, company, management, model, valuation]
    C --> D[Write the thesis: variant view, catalysts, value, skew, risks, kill criteria]
    D --> E[Present and challenge: portfolio manager and colleagues test it]
    E --> F{Decision}
    F -->|Act| G[Rating, position size, entry plan]
    F -->|Not now| H[Watch list with a price or event to revisit]
    G --> I[Monitor: track catalysts and kill criteria, update after each report]
```

**Idea generation** uses quantitative screens (cheap on valuation, improving earnings, insider buying), the analyst's knowledge of an industry, news such as a large fall after bad results, and events such as spin-offs. Most ideas are dropped at the first look, which is a sign of a good process, not a bad one.

The decision is expressed as a **rating**. Sell-side firms usually use buy (or outperform), hold (or neutral) and sell (or underperform), often relative to the market or to the sector. Under FINRA Rule 2241, research reports must define their ratings and show the share of the firm's coverage in each category. On the buy side, the decision is the position size, which reflects the conviction, the skew and the risk the position adds to the portfolio.

After buying, the work continues. The analyst tracks the catalysts and kill criteria, compares each quarterly report with the forecast, and updates the thesis and target. A thesis that has played out should be sold or renewed with a new variant view; keeping a share only because it has done well is a common error.

---

## IV. Writing It Up

### The research report

A **research report** communicates the thesis to people who have little time. Its structure reflects that. A common format, used by sell-side firms and taught in the CFA Institute Research Challenge, is:

| Section | What it holds |
|---|---|
| First page | Rating, target price, current price, upside, a few key numbers, and a short summary of the thesis |
| Investment thesis | The variant view in two to four points, each with evidence |
| Business and industry | What the company does, its competitive position, industry trends |
| Valuation | Methods, key assumptions, scenarios and how the target was set |
| Risks | Specific risks to the thesis and what would show them |
| Financial analysis | Historical and forecast statements, key ratios |
| Disclosures | Conflicts, holdings, rating definitions and distribution, as rules require |

Good reports lead with the conclusion, use numbers, show the evidence behind each claim, separate facts from opinions, and say plainly what would make the analyst wrong. Standard V(B) of the CFA Standards requires analysts to tell clients the basic logic and main risks of a recommendation, and to separate fact from opinion.

### Thinking traps

Theses fail more often from the analyst's own thinking than from lack of data. The main traps are:

- **Confirmation bias**: after forming a view, people look for evidence that supports it and explain away evidence against it. A guard is to seek out the strongest argument on the other side, for example by speaking to an analyst with the opposite rating, and to write down what would disprove the thesis before looking.
- **Anchoring**: sticking to a first estimate or a past price ("it was $60 last year, so $40 is cheap"), even when facts have changed.
- **Overconfidence**: putting too narrow a range on forecasts and too high a probability on the base case. Studies of forecasters find that their 90% confidence ranges contain the true answer far less than 90% of the time.
- **Commitment and the sunk cost**: after recommending a share publicly or buying it, people find it hard to admit a mistake, and hold losers too long.

The cure is a process that forces updating: pre-set kill criteria, regular reviews against the original thesis, and a culture in which changing one's mind on new evidence is valued.

---

## V. How We Know

- The structure of good theses and reports comes from professional practice: CFA Institute's Research Challenge criteria, buy-side and sell-side training, and books by practitioners.
- Research on analysts shows that their recommendation changes move prices, especially for smaller companies, but that sell-side ratings lean toward buy, and that the information is in the changes more than the levels.
- Behavioral finance research, including studies of the disposition effect (holding losers too long; Shefrin and Statman 1985) and of overconfidence, documents the thinking traps.
- Whether a thesis was right can be judged only afterward; keeping a decision journal, recording the thesis and its reasons at the time, lets analysts learn whether they were right for the right reasons.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A great company is a great investment." | Only if the price does not already reflect how great it is. The thesis must say what the market is missing. |
| "A cheap share will rise." | Without a catalyst, a cheap share can stay cheap for years (a value trap). |
| "The target price is the prediction." | It is one point in a range. Scenario values and the upside-to-downside skew say more. |
| "If the share falls, the thesis was wrong." | A fall unrelated to the thesis may make it more attractive. Only facts that break the thesis are a reason to sell. |
| "More research always helps." | Beyond a point, more data mostly increases confidence, not accuracy. Focus on the assumptions that matter. |
| "A thesis that worked should be held." | Once the variant view is priced in, the reason to own the share is gone unless there is a new one. |

---

## VII. Open Questions

- **Is there still an edge?** With more data and more analysts, some argue that informational edges have shrunk and that the remaining edge is in time horizon and behavior, not information.
- **Sell-side incentives.** Europe required research to be paid for separately from trading in 2018, then relaxed the rule from 2024; the US never required it. How payment rules affect the quantity and quality of research is debated.
- **AI-generated theses.** AI tools can now summarize filings and calls and draft reports. Whether they will produce better theses or more similar ones is unknown.
- **Measuring analyst skill.** Separating skill from luck in a handful of big calls is hard; how to evaluate analysts fairly is an open question for firms.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz equity-investing.investment-thesis` to record how you did and schedule reviews.

1. [recall] What are the three parts of a useful investment thesis?
   <details><summary>Answer</summary>

   What the market believes, what the analyst believes and why it differs (the variant perception), and why the gap will close.
   </details>

2. [explain] Why is reverse-engineering market-implied expectations useful?
   <details><summary>Answer</summary>

   It shows what must be true for today's price to be right, so the analyst can test that one or two assumptions against history, the industry and their research instead of building a precise value from many uncertain inputs.
   </details>

3. [recall] What is a catalyst, and why does a thesis need one?
   <details><summary>Answer</summary>

   An event that makes the market see what the analyst sees. Without one, a cheap share can stay cheap for years.
   </details>

4. [apply] A share is at $25. Scenario values are $15 (30%), $30 (50%) and $40 (20%). What is the expected value and the upside to it?
   <details><summary>Answer</summary>

   0.3 × $15 + 0.5 × $30 + 0.2 × $40 = $4.50 + $15 + $8 = $27.50, which is 10% above $25.
   </details>

5. [apply] For the same share, what is the risk-reward skew between the bull and bear cases?
   <details><summary>Answer</summary>

   Upside $15 (+60%) to $40, downside $10 (−40%) to $15: a ratio of 1.5 to 1.
   </details>

6. [explain] How do kill criteria differ from a stop-loss price?
   <details><summary>Answer</summary>

   Kill criteria are facts that would break the thesis, set in advance. A price fall unrelated to the thesis is not a reason to sell, and may even make the share more attractive.
   </details>

7. [recall] What must a sell-side research report disclose about its ratings under FINRA Rule 2241?
   <details><summary>Answer</summary>

   The definitions of its ratings and the share of the firm's coverage in each rating category (along with conflicts and holdings).
   </details>

8. [misconception] "This is the best company in its industry, so it's a buy." What is wrong?
   <details><summary>Answer</summary>

   The price may already reflect that. A thesis must show what the market is missing and why the price will move, not only that the company is good.
   </details>

---

## Key References

- **Mauboussin, M. J., and A. Rappaport (2021).** *Expectations Investing: Reading Stock Prices for Better Returns*, revised ed. Columbia Business School Publishing.
- **CFA Institute (2026a).** CFA Institute Research Challenge: guidelines and judging criteria. https://www.cfainstitute.org/societies/challenge
- **CFA Institute (2026b).** CFA Program curriculum, Equity, and Standard V(B), Communication with Clients and Prospective Clients. https://www.cfainstitute.org/programs/cfa-program
- **FINRA (2026).** Rule 2241, Research Analysts and Research Reports. https://www.finra.org/rules-guidance/rulebooks/finra-rules/2241
- **Klein, G. (2007).** "Performing a Project Premortem." *Harvard Business Review*, September 2007. https://hbr.org/2007/09/performing-a-project-premortem
- **Shefrin, H., and M. Statman (1985).** "The Disposition to Sell Winners Too Early and Ride Losers Too Long: Theory and Evidence." *Journal of Finance* 40(3): 777–790. https://doi.org/10.1111/j.1540-6261.1985.tb05002.x
- **Steinhardt, M. (2001).** *No Bull: My Life In and Out of Markets.* Wiley.

---

## Glossary

| Term | Definition |
|------|------------|
| **Investment thesis** | The argument for an investment decision: what the market misses and why the price will move. |
| **Variant perception** | A well-founded view that differs from what the market believes. |
| **Market-implied expectations** | The growth, margins or returns that today's price assumes, found by running a valuation backward. |
| **Catalyst** | An event that will make the market recognize the analyst's view. |
| **Value trap** | A share that looks cheap and stays cheap because nothing changes the market's view. |
| **Target price** | The price an analyst expects in a stated period, usually 12 months. |
| **Expected value** | The probability-weighted average of scenario values. |
| **Risk-reward skew** | The size of the upside compared with the size of the downside. |
| **Pre-mortem** | Imagining an investment has failed and writing the most likely reasons, to find hidden risks. |
| **Kill criteria** | Facts, set in advance, that would show the thesis is wrong and trigger a sale. |
| **Idea generation** | Finding candidates for research, through screens, news, industry work and events. |
| **Rating** | A research recommendation such as buy, hold or sell. |
| **Research report** | The written presentation of a thesis, valuation, risks and disclosures. |
| **Confirmation bias** | Seeking evidence that supports a view and explaining away evidence against it. |
| **Anchoring** | Sticking to a first number or a past price after facts have changed. |
| **Overconfidence** | Putting too narrow a range on forecasts and too much weight on one view. |
