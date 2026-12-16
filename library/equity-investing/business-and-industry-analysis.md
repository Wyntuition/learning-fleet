---
type: concept-primer
title: Business and Industry Analysis
status: stable
node: equity-investing.business-and-industry-analysis
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-opus
    scope: facts
    notes: Written and checked 2026-12-15; arithmetic recomputed. See
      reports/fact-check/business-and-industry-analysis.md.
  - date: 2026-12-16
    by: wyn
    scope: facts
    notes: "Bulk sign-off: wyn approved all 64 investing primers (project chat
      \"go\", then chose \"Claude records it for me\") on 2026-12-16; recorded
      by Claude for wyn. The per-item checklist and the flagged 'Not verified'
      items in reports/fact-check were not ticked one by one in the app."
---

# Business and Industry Analysis

Financial statements tell you what a company earned. They do not tell you why, or whether it will last. To forecast a company's future, an analyst must understand how the business makes money, the industry it competes in, whether it has an advantage that rivals cannot copy, and whether its managers use the cash well. This primer explains the business model, how to analyze an industry with Porter's five forces and the industry life cycle, what a competitive advantage is and how to find evidence of one, and how to judge management and governance.

This primer teaches. It is not investment advice. It uses Harbor Coffee Co., the invented company from [Reading Financial Statements](financial-statements.md).

Sister primers: [Reading Financial Statements](financial-statements.md), [Financial Ratios and Analysis](ratio-analysis.md), [The Analyst's Workflow](analyst-workflow.md), [How Markets Work](../society/how-markets-work.md), [Cost of Capital](cost-of-capital.md), [Discounted Cash Flow Valuation](discounted-cash-flow.md)

---

## I. Why Analyze the Business

### From numbers to reasons

Ratios show that a company's margins are high or falling. **Business analysis** and **industry analysis** explain why, and whether that will continue (CFA Institute 2026a). They answer questions such as:

- What does the company sell, to whom, and why do customers choose it?
- How attractive is its industry: can firms in it earn good returns?
- Does this company have an advantage over its rivals, and how long will it last?
- Are its managers using the cash it makes well?

The answers become the assumptions in a forecast: sales growth, margins, investment needs and how long high returns last. A valuation is only as good as these assumptions.

---

## II. The Business

### Business model and revenue drivers

A **business model** describes how a company makes money: who pays, for what, how often, and what it costs to deliver (CFA Institute 2026b). Two coffee companies can have very different models: one owns its cafés; another sells franchises and collects fees and royalties. The second needs far less capital, but earns less per café.

Analysts break revenue into its **revenue drivers**, usually volume times price:

> Revenue = number of stores × sales per store
> Sales per store = customers per day × average ticket × days open

**Worked example.** Harbor Coffee's revenue was $1,000,000 last year. Suppose it runs 4 cafés, each serving 350 customers a day at an average ticket of $2.00, for about 357 days. 4 × 350 × $2.00 × 357 = $999,600. Now the analyst can ask separate questions: will Harbor open more cafés? Will traffic per café grow? Can it raise prices? Each driver can be checked against evidence, such as store openings plans or competitors' prices.

**Unit economics** look at the profit of one unit, such as one café or one customer. If a new café costs $200,000 to open and earns $60,000 a year in cash, it pays back in about 3.3 years. Good unit economics are the base of profitable growth; growth with poor unit economics destroys value.

---

## III. The Industry

### Defining the industry

An **industry** is a group of firms whose products compete for the same customers. Defining it well matters: Harbor competes with other cafés, but also with coffee chains, convenience stores and home brewing. Too narrow a definition hides competitors; too wide a definition hides what matters.

Analysts then size the industry (total sales), estimate its growth, and work out each firm's **market share**: its sales as a share of the industry's. Classification systems, such as GICS (from MSCI and S&P), group companies into sectors and industries so analysts can compare peers.

### Porter's five forces

In 1979 Michael Porter showed that an industry's profitability is set by five forces, not just by rivalry among existing firms (Porter 1980, 2008):

```mermaid
flowchart TD
  A["Threat of new entrants"] --> E["Rivalry among existing firms: sets industry profitability"]
  B["Bargaining power of suppliers"] --> E
  C["Bargaining power of buyers"] --> E
  D["Threat of substitutes"] --> E
```

1. **Rivalry** among existing firms: many similar firms, slow growth, high fixed costs and similar products lead to price wars.
2. **Threat of new entrants**: high **barriers to entry**, such as large capital needs, economies of scale, brands, patents or rules, protect profits.
3. **Threat of substitutes**: **substitutes** are different products that meet the same need (tea or energy drinks for coffee). Close substitutes cap prices.
4. **Bargaining power** of buyers: few, large or price-sensitive customers can push prices down.
5. Bargaining power of suppliers: few suppliers of a key input can push costs up.

**Worked example.** For Harbor's local café market: rivalry is high (many cafés, similar products); entry barriers are low (a café is cheap to open); substitutes are many; buyers are individuals with little power each but can easily switch; coffee bean suppliers are many, but bean prices swing with world markets. The five forces suggest that cafés, as an industry, earn modest returns unless a firm has something special. That sets a high bar for any forecast that Harbor's 20% operating margin will last.

### Concentration

How many firms share a market affects competition. Two common measures (CFA Institute 2026a):

- A **concentration ratio**: the combined market share of the largest firms, such as the top four (CR4).
- The **HHI** (Herfindahl-Hirschman Index): the sum of the squared market shares of all firms, in percent. A market with four firms of 25% each has an HHI of 4 × 25² = 2,500. A monopoly has 10,000.

US antitrust agencies treat a market with an HHI above 1,800 as highly concentrated (DOJ and FTC 2023). High concentration often means less price competition and higher margins, but not always: two fierce rivals can compete prices down.

### The industry life cycle

Industries tend to pass through stages (CFA Institute 2026a):

```mermaid
flowchart TD
  A["Embryonic: new product, slow growth, high prices, high risk"] --> B["Growth: fast-rising demand, falling prices, little rivalry"]
  B --> C["Shakeout: growth slows, rivalry rises, weak firms fail"]
  C --> D["Mature: slow growth, few large firms, stable prices"]
  D --> E["Decline: demand falls, overcapacity, price cuts"]
```

The **industry life cycle** stage shapes the forecast. A growth-stage firm needs heavy investment and may show little profit. A mature firm grows slowly but produces cash and often pays dividends. The stage can also be misread: smartphones looked mature by about 2015, but sales value kept growing through higher prices.

### The economy and outside forces

Industries react differently to the economy:

- **Cyclical** industries, such as cars, building, travel and luxury goods, see sales rise and fall sharply with the economy.
- **Defensive** industries, such as food, household products and utilities, sell things people buy in any economy.

Outside forces can reshape an industry. Analysts often check them with a **PESTLE** list: political, economic, social, technological, legal and environmental. Examples: the internet for newspapers; rules on emissions for car makers; an aging population for health care.

---

## IV. Competitive Advantage

### Cost leadership and differentiation

A firm has a **competitive advantage** when it can earn a return on its capital above its cost of capital for a long time, despite competition. Porter described two basic ways (Porter 1985):

| | Cost leadership | Differentiation |
|---|---|---|
| How | Produce at the lowest cost in the industry | Offer something customers value and will pay more for |
| Shows up as | Low prices with normal margins, or normal prices with high margins | Higher prices, brand loyalty |
| Examples | Large discount retailers, low-cost airlines | Luxury brands, premium technology |
| Risk | A rival finds a cheaper way | Customers stop valuing the difference |

A firm can also focus on one niche with either strategy. A firm that tries to do everything, without being cheapest or different, is "stuck in the middle".

### Moats

Investors call a lasting advantage a **moat**, after the water around a castle. Common sources (Koller et al. 2020; Porter 2008):

- A **network effect**: the product is worth more as more people use it, such as payment networks, marketplaces and social networks.
- **Switching costs**: customers find it costly or risky to change, such as for business software or a bank account.
- Intangible assets: brands, patents and licenses that rivals cannot copy.
- Cost advantages: scale, a unique location or a better process.
- Efficient scale: a market that supports only one or two firms profitably, such as an airport or a pipeline.

The test of a moat is not the story but the numbers, and how long they last.

### Evidence: return on invested capital

**ROIC** (return on invested capital) = operating profit after tax ÷ the capital invested in the business (debt plus equity, less excess cash). It is the best single measure of whether a business creates value (Koller et al. 2020):

- If ROIC is above the cost of capital, growth creates value.
- If ROIC is below it, growth destroys value: the company would do better to invest less.

**Worked example.** Harbor's operating profit after 25% tax is $200,000 × 0.75 = $150,000. Its invested capital (equity + debt − cash) averaged about $592,500 over the year. ROIC = 150 ÷ 592.5 = 25%. Its cost of capital is about 9% (see the Cost of Capital primer). Harbor earns far more than its cost of capital. The five-forces analysis says cafés are a hard industry, so the analyst must explain the gap: a strong local brand? A good location? Or a lucky year?

High ROICs tend to fade over time toward the average as rivals copy success. This **mean reversion** is slower for firms with real moats. Studies of large US companies find that firms with high returns often stay above average for many years, but the gap narrows (Koller et al. 2020; Mauboussin and Callahan 2015). A forecast should show when, and how fast, Harbor's returns fall toward its cost of capital.

---

## V. Management and Governance

### Capital allocation and governance

Managers decide what to do with the cash the business makes. **Capital allocation** has only a few choices: reinvest in the business, buy other companies, pay down debt, pay dividends or buy back shares. Good managers put cash where it earns more than the cost of capital, and return it to shareholders when they cannot. Analysts judge them by their record: past acquisitions, returns on new investment, and how buybacks were priced.

**Corporate governance** is the system that holds managers to account. Analysts check (CFA Institute 2026b):

- Board independence: are most directors independent of management?
- Pay: are managers paid for long-term value per share, or for size and short-term earnings?
- Share classes: do founders hold extra votes (dual-class shares) that protect them from shareholders?
- Related-party deals, audit quality and how the company treats minority shareholders.

Weak governance is a risk factor: it raises the chance that cash is wasted or that problems are hidden.

---

## VI. How We Know

- Business facts come from company filings (the business section and risk factors of the 10-K), earnings calls, investor days, industry data, and the analyst's own checks with customers, suppliers and former employees.
- Porter's five forces is a framework from industrial economics, supported by studies showing that industries differ a great deal and lastingly in average profitability.
- Evidence on how ROIC fades comes from large datasets of company returns over decades, such as those used by McKinsey and by Mauboussin.
- Much of business analysis is judgment. Two good analysts can read the same facts and disagree about how long an advantage will last. That is where most investment debates are.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A great product makes a great investment." | Only if the firm can keep the profits from rivals, and only if the price paid is reasonable. |
| "A growing industry means profitable firms." | Many fast-growing industries, such as airlines in their early decades, made little money for investors. Structure matters more than growth. |
| "High margins prove a moat." | Margins can be high for a few lucky years. Look for ROIC above the cost of capital lasting through cycles, and a reason for it. |
| "Growth always adds value." | Growth adds value only if ROIC on new investment is above the cost of capital. |
| "Concentrated industries are always profitable." | Two or three firms can still compete fiercely on price. |
| "Management quality is in the press coverage." | Judge managers by their capital allocation record and incentives, not their public image. |

---

## VIII. Open Questions

- **Do moats last as long as they used to?** Wiggins and Ruefli (2005) found that periods of lasting superior performance have grown shorter across many industries, while a few platform firms have built unusually strong network effects.
- **Intangible-heavy firms.** Accounting records software, brands and research as costs, not assets, so ROIC may be misstated for many modern firms. How to adjust is debated.
- **Rising concentration.** Concentration has risen in many US industries since the late 1990s. Whether that reflects efficient winners or weaker competition is argued by economists.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz equity-investing.business-and-industry-analysis` to record how you did and schedule reviews.

1. [recall] What are Porter's five forces?
   <details><summary>Answer</summary>

   Rivalry among existing firms, threat of new entrants, threat of substitutes, bargaining power of buyers and bargaining power of suppliers.
   </details>

2. [apply] A market has four firms with shares of 40%, 30%, 20% and 10%. What is its HHI, and is it highly concentrated under US guidelines?
   <details><summary>Answer</summary>

   1,600 + 900 + 400 + 100 = 3,000. Yes: above 1,800 is highly concentrated.
   </details>

3. [explain] Why is ROIC compared with the cost of capital?
   <details><summary>Answer</summary>

   A business creates value only when it earns more on its capital than investors require. If ROIC is below the cost of capital, growth destroys value.
   </details>

4. [apply] A new store costs $300,000 and produces $75,000 of cash a year. What is its payback period?
   <details><summary>Answer</summary>

   $300,000 ÷ $75,000 = 4 years.
   </details>

5. [recall] Name three sources of a lasting competitive advantage.
   <details><summary>Answer</summary>

   Any three of: network effects, switching costs, intangible assets (brands, patents, licenses), cost advantages, efficient scale.
   </details>

6. [explain] What does mean reversion of ROIC mean for a forecast?
   <details><summary>Answer</summary>

   High returns tend to fall toward the average as rivals compete, so a forecast should show when and how fast returns fade, more slowly for firms with real moats.
   </details>

7. [apply] Is a car maker cyclical or defensive? A toothpaste maker?
   <details><summary>Answer</summary>

   A car maker is cyclical: car sales rise and fall with the economy. A toothpaste maker is defensive: people buy toothpaste in any economy.
   </details>

8. [misconception] "This industry is growing 20% a year, so its companies must be good investments." What is wrong?
   <details><summary>Answer</summary>

   Growth does not ensure profits. If entry is easy and rivalry fierce, returns may stay below the cost of capital. And the price paid matters too.
   </details>

---

## Key References

- **CFA Institute (2026a).** *Industry and Competitive Analysis*. CFA Program Level I reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **CFA Institute (2026b).** *Company Analysis: Past and Present*. CFA Program Level I reading, 2026. https://www.cfainstitute.org/insights/professional-learning/refresher-readings
- **Porter, M.** *Competitive Strategy: Techniques for Analyzing Industries and Competitors*. Free Press, 1980.
- **Porter, M.** *Competitive Advantage: Creating and Sustaining Superior Performance*. Free Press, 1985.
- **Porter, M.** "The Five Competitive Forces That Shape Strategy." *Harvard Business Review* 86(1), 78–93, 2008. https://hbr.org/2008/01/the-five-competitive-forces-that-shape-strategy
- **Koller, T., Goedhart, M. and Wessels, D.** *Valuation: Measuring and Managing the Value of Companies*, 7th ed. McKinsey & Company, Wiley, 2020.
- **Mauboussin, M. and Callahan, D.** "Measuring the Moat: Assessing the Magnitude and Sustainability of Value Creation." Credit Suisse, 2015 (updated by Morgan Stanley, 2024). https://www.morganstanley.com/im/en-us/individual-investor/insights/articles/measuring-the-moat.html
- **Wiggins, R. and Ruefli, T.** "Schumpeter's Ghost: Is Hypercompetition Making the Best of Times Shorter?" *Strategic Management Journal* 26(10), 887–911, 2005. https://doi.org/10.1002/smj.492
- **US DOJ and FTC (2023).** *Merger Guidelines*. December 2023. https://www.justice.gov/atr/merger-guidelines

---

## Glossary

| Term | Definition |
|------|------------|
| **Business analysis** | Studying how a company makes money and whether it can keep doing so. |
| **Industry analysis** | Studying the structure, growth and profitability of a company's industry. |
| **Business model** | How a company makes money: who pays, for what, and what it costs to deliver. |
| **Revenue driver** | A part of revenue, such as volume or price, that can be forecast on its own. |
| **Unit economics** | The profit of one unit, such as one store or one customer. |
| **Industry** | Firms whose products compete for the same customers. |
| **Market share** | A firm's sales as a share of its industry's sales. |
| **Five forces** | Porter's framework: rivalry, entrants, substitutes, buyers and suppliers. |
| **Barriers to entry** | What makes it hard for new firms to enter an industry. |
| **Substitutes** | Different products that meet the same need. |
| **Bargaining power** | The ability of buyers or suppliers to push prices their way. |
| **Concentration ratio** | The combined market share of the largest firms. |
| **HHI** | The sum of squared market shares; above 1,800 is highly concentrated in the US. |
| **Industry life cycle** | The stages from embryonic to growth, shakeout, maturity and decline. |
| **Cyclical** | An industry whose sales rise and fall with the economy. |
| **Defensive** | An industry whose sales hold up in any economy. |
| **PESTLE** | Political, economic, social, technological, legal and environmental forces. |
| **Competitive advantage** | The ability to earn returns above the cost of capital for a long time. |
| **Cost leadership** | Competing by having the lowest costs. |
| **Differentiation** | Competing by offering something customers pay more for. |
| **Moat** | A lasting competitive advantage. |
| **Network effect** | A product becoming more valuable as more people use it. |
| **Switching costs** | The cost or risk to a customer of changing supplier. |
| **ROIC** | Return on invested capital: after-tax operating profit ÷ invested capital. |
| **Capital allocation** | How managers use the cash the business makes. |
