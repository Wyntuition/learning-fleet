---
type: concept-primer
title: The Whole Economy
status: review
node: society.macroeconomics-basics
written: 2026-12-12
reviews:
  - date: 2026-12-14
    by: agent:fact-checker
    scope: facts
    notes: "Fact check of the body, quiz answers, references and cards. Checked:
      Dates, names, numbers, 8 quiz answers, cards. 0 fixed, 2 left for a
      person; see reports/fact-check/macroeconomics-basics.md."
---

# The Whole Economy

The news is full of numbers about the whole economy: growth is slowing, inflation is up, unemployment is down, the central bank has raised interest rates, the government is borrowing more. These numbers affect your wages, your rent, your savings and your job security. Macroeconomics is the study of the economy as a whole. It asks what makes economies grow, why prices rise, why people lose jobs in recessions, and what governments and central banks can do about it. This primer explains the main measures and ideas, so that economic news makes sense.

Sister primers: [How Markets Work](how-markets-work.md), [Personal Finance](personal-finance.md), [How Government Works](how-government-works.md)

---

## I. Measuring the Economy

### GDP

The most common measure of an economy's size is **GDP** (gross domestic product): the market value of all final goods and services produced in a country in a year. "Final" means things sold to their end user, so that a car is counted once, not again for its steel and tyres.

GDP can be measured in three ways that should give the same answer: by adding up all spending (by households, firms, government, and foreigners on exports, minus imports), all income (wages, profits, rents), or all value added by each firm. In 2023, world GDP was about 105 trillion US dollars (IMF 2024). Economists usually compare real GDP, which removes the effect of price rises, so that growth means more stuff, not just higher prices.

### What GDP leaves out

To compare living standards, divide GDP by population to get GDP **per person** (per capita). A country with a large GDP may still be poor if it has a huge population. In 2023, GDP per person ranged from over 100,000 dollars in Luxembourg to under 300 dollars in Burundi (World Bank 2024).

GDP is useful, but it is not a measure of wellbeing. It leaves out unpaid work, such as caring for children at home. It does not count leisure, health or happiness, and it does not subtract pollution or the using up of natural resources. Cleaning up after a disaster adds to GDP. Simon Kuznets, who helped create GDP, warned in 1934 that "the welfare of a nation can scarcely be inferred from a measurement of national income". Other measures, such as the Human Development Index, add health and education.

### Growth and productivity

Economic **growth** means a rise in real GDP, usually per person, over time. For most of history, average income barely grew. Since about 1800, world GDP per person has risen more than tenfold (Bolt & van Zanden 2020).

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#2563eb"
---
xychart-beta
  title "World GDP per person (approximate, 2011 dollars)"
  x-axis ["1820", "1870", "1913", "1950", "1973", "2000", "2018"]
  y-axis "Dollars per person" 0 --> 16000
  line [1100, 1500, 2700, 3400, 6100, 9900, 15200]
```

The main source of long-run growth is rising **productivity**: producing more output per hour of work, thanks to better tools, machines, skills, technology and organisation. Small growth rates compound: at 2% a year, income doubles in about 35 years; at 1%, in about 70. Over a generation, the difference between 1% and 3% growth is the difference between modest change and transformation.

---

## II. Prices

### Inflation

**Inflation** is a rise in the general level of prices, so that money buys less. It is usually reported as the percentage change over a year. If inflation is 5%, a basket of goods that cost 100 last year costs 105 now.

Inflation is measured with a **consumer price index** (CPI). Statisticians track the prices of a fixed basket of goods and services that a typical household buys, such as food, rent, fuel, clothes and transport, and see how its total cost changes. The CPI is imperfect: people change what they buy when prices change, and quality improves over time. Many central banks aim for inflation of about 2% a year. In 2022, inflation rose far above that in many countries: it peaked at 9.1% in the US, 10.6% in the euro area and 11.1% in the UK.

### Causes of inflation

Inflation has several main causes. **Demand-pull** inflation happens when total spending grows faster than the economy can produce: too much money chasing too few goods. **Cost-push** inflation happens when costs of production rise across the economy, for example after a sharp rise in energy prices, and firms pass the costs on.

Expectations also matter. If people expect high inflation, workers ask for higher wages and firms raise prices in advance, which keeps inflation high. The inflation of 2021–23 had several causes at once: strong demand after the pandemic, supported by government spending; supply chain problems; and a jump in energy and food prices after Russia invaded Ukraine in 2022 (Bernanke & Blanchard 2023).

### Hyperinflation

When inflation gets out of control, it becomes **hyperinflation**, often defined as prices rising more than 50% a month. It usually happens when a government pays its bills by printing large amounts of money. In Germany in 1923, prices doubled every few days; people were paid twice a day and spent their wages at once. In Zimbabwe in 2008, monthly inflation reached about 80 billion percent, and the country abandoned its own currency (Hanke & Kwok 2009).

Hyperinflation destroys savings, disrupts trade and can destabilise a whole society. This history is one reason why most countries now give the job of controlling inflation to an independent central bank.

---

## III. Jobs

### Measuring unemployment

The **unemployment rate** is the share of the labour force that has no job and is actively looking for one. The labour force includes people who work and people who are looking for work. People who are not looking, such as students, retirees, or people who have given up, are not counted as unemployed.

This definition has limits. People who have given up looking ("discouraged workers") are left out, and so are part-time workers who want full-time work. So statistics offices also publish wider measures. Unemployment rose to about 25% in the US during the Great Depression in 1933, about 10% in 2009, and briefly to 14.7% in April 2020 at the start of the pandemic (Bureau of Labor Statistics).

### Kinds of unemployment

Economists distinguish three kinds. **Frictional** unemployment is the short time people spend between jobs or looking for a first job. Some is normal and even healthy, because it lets people find good matches.

**Structural** unemployment happens when workers' skills or locations do not match the available jobs, for example when a coal mine closes and the new jobs are in software in another city. It can last a long time. **Cyclical** unemployment rises in recessions, when firms cut back because demand falls. It is the kind that government policy tries most directly to reduce.

### The business cycle

Economies do not grow smoothly. They move through periods of fast growth and periods of decline, called the **business cycle**. A **recession** is a significant fall in economic activity that lasts more than a few months; a common rule of thumb is two quarters in a row of falling real GDP.

```mermaid
flowchart LR
  E["Expansion:<br/>output and jobs grow"] --> P["Peak:<br/>economy near full capacity,<br/>prices may rise"]
  P --> R["Recession:<br/>output falls,<br/>unemployment rises"]
  R --> T["Trough:<br/>the low point"]
  T --> E
```

Recessions have many causes: financial crises, as in 2008; sudden shocks, as in the pandemic of 2020; or central banks raising interest rates to fight inflation. Cycles are irregular. Expansions have lasted from about a year to over ten years.

---

## IV. Money and Banks

### What money is

**Money** is anything widely accepted in payment. It does three jobs. It is a **medium of exchange**: you can trade it for things, so you do not need to find someone who has what you want and wants what you have. It is a unit of account: prices are stated in it. And it is a store of value: you can keep it to spend later.

Over history, money has been shells, salt, gold and silver coins, and paper notes. Today, most money in rich countries is not physical at all. It exists as numbers in bank accounts. Its value rests on trust that others will accept it, backed by governments that require taxes to be paid in it.

### Banks create money

Most money is not notes and coins but bank **deposits**. In the UK in 2014, notes and coins made up only about 3% of the money held by households and firms (McLeay, Radia & Thomas 2014). Where do deposits come from? Mostly, banks create them when they **lend**. When a bank gives you a mortgage, it does not hand over other people's savings. It adds a new deposit to the seller's account, and a matching loan to its records. New money is created.

Banks cannot create money without limit. They must expect to be repaid, they must meet rules on capital, and they are limited by the interest rate the central bank sets. When many loans go bad at once, banks can fail, as in 2008. This is why banks are closely regulated, and why most countries guarantee small deposits.

### Central banks

A **central bank**, such as the US Federal Reserve, the European Central Bank or the Bank of England, manages a country's money. Its main tool is a key **interest rate**, which influences the rates that banks charge on loans and pay on savings.

When inflation is too high, the central bank raises interest rates. Borrowing becomes more expensive, people and firms spend less, and price rises slow, usually with some loss of jobs and growth. When the economy is weak, it cuts rates to encourage borrowing and spending. Many central banks follow an **inflation target**, often 2%, and are independent of the government, so that short-term political pressure does not push them to keep rates too low. Changes in rates take a year or more to have their full effect.

### Quantitative easing

When interest rates are already near zero, as after 2008 and in 2020, central banks cannot cut them much further. They then used **quantitative easing**: creating new central bank money to buy large amounts of government bonds and other assets. This pushes down longer-term interest rates and supports lending and spending.

Quantitative easing helped stabilise financial markets during crises. It also raised the prices of assets such as shares and houses, which benefited people who already owned them, and it remains debated (Bernanke 2020).

---

## V. Government and the Economy

### Spending, taxes and borrowing

**Fiscal policy** means the government's choices about spending and taxes. Governments spend on health, education, pensions, defence, roads and much more, and they collect taxes to pay for it.

| | What it is | Example |
|---|---|---|
| Budget **deficit** | Spending is more than tax revenue in a year | Government spends 1.1 trillion, collects 1.0 trillion: deficit of 0.1 trillion |
| Budget surplus | Tax revenue is more than spending in a year | Rare in most countries |
| Government **debt** | The total of all past borrowing not yet repaid | Often stated as a share of GDP |

Most governments run deficits most years and borrow by selling bonds. Debt is not always a problem: it can pay for investments that raise future output, and a growing economy can carry more debt. But high debt means more of the budget goes on interest, and it can leave less room to respond to the next crisis. In 2023, government debt was about 120% of GDP in the US and over 250% in Japan (IMF 2024).

### Fighting recessions

In a recession, tax revenue falls and spending on unemployment benefits rises, without any new decision by the government. These **automatic stabilisers** support incomes and spending when the economy weakens, and pull back in booms.

Governments can also choose a **stimulus**: extra spending or tax cuts to boost demand, as many countries did in 2008–09 and 2020. Keynesian economists argue that in a deep recession, when people and firms stop spending, government spending can fill the gap. Others worry about debt, waste, and inflation if stimulus is too large or lasts too long. Most economists accept a role for stimulus in deep recessions, but disagree about its size.

### The multiplier

One person's spending is another person's income. If the government spends 100 million on building a bridge, the workers who build it spend part of their wages in shops, the shop owners spend part of their income, and so on. Total spending can rise by more than the first 100 million. This is the **multiplier**.

How big is it? Estimates vary widely, often between about 0.5 and 2, depending on the state of the economy and the kind of spending. Multipliers tend to be larger in deep recessions, when many workers and machines are idle, and smaller when the economy is at full capacity (Ramey 2019).

---

## VI. The World Economy

### Exchange rates and trade

Each country, or currency area such as the euro area, has its own money. An **exchange rate** is the price of one currency in another. When a currency falls in value, its exports become cheaper for foreigners and imports become more expensive at home, which can raise inflation.

The **trade balance** is the value of exports minus imports. A trade deficit is not necessarily bad: it means a country buys more from abroad than it sells, and foreigners invest the difference in that country. The US has run trade deficits for decades while remaining very rich. What matters more for living standards is productivity.

### Why some countries are rich

Why is average income more than fifty times higher in some countries than in others? The direct answer is productivity: workers in rich countries have more **capital** (machines, buildings, infrastructure), more education, and better technology.

The deeper question is why some countries built these and others did not. Many economists emphasise **institutions**: secure property rights, the rule of law, honest government, and broad access to education and markets (Acemoglu, Johnson & Robinson 2001). Geography, history, culture and trade also play roles. South Korea and North Korea shared a history and culture before 1945; today, average income in the South is many times higher, which shows how much institutions can matter.

---

## VII. How We Know

- **National statistics.** Statistics offices measure GDP, prices and jobs through surveys of households and firms. These are revised as better data arrive.
- **Historical data.** Projects such as the Maddison database rebuild estimates of output back over centuries (Bolt & van Zanden 2020).
- **Natural experiments.** Events such as wars, oil shocks and policy changes let researchers estimate effects such as the size of the multiplier (Ramey 2019).
- **Models.** Central banks use economic models to forecast, but forecasts are often wrong, especially around turning points.
- **Limits.** The economy cannot be put in a laboratory. Many questions remain debated because different explanations fit the same data.

---

## VIII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A government budget is like a household budget." | A government can borrow for decades, issues its own currency in many cases, and its spending affects its own income. |
| "Banks lend out savers' deposits." | Mostly, banks create new deposits when they lend. |
| "Higher GDP means people are happier." | GDP measures output, not wellbeing, and leaves out much that matters. |
| "Any trade deficit means a country is losing." | Trade deficits are balanced by investment inflows and are common in rich countries. |
| "Low unemployment means everyone who wants a job has one." | Discouraged workers and underemployed part-timers are not counted. |
| "Inflation means the economy is growing." | Inflation is rising prices; it can happen while the economy shrinks. |

---

## IX. Open Questions

- **Inflation.** How much of the 2021–23 inflation came from demand and how much from supply shocks?
- **Slow productivity.** Why has productivity growth in rich countries been slow since the mid-2000s, and will AI change this?
- **Public debt.** How much government debt is safe, and does it depend on interest rates?
- **Beyond GDP.** Should governments target measures of wellbeing alongside GDP?
- **Inequality.** How does macroeconomic policy affect the gap between rich and poor?

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz society.macroeconomics-basics` to record how you did and schedule reviews.

1. [recall] What does GDP measure?
   <details><summary>Answer</summary>

   The market value of all final goods and services produced in a country in a year.
   </details>

2. [explain] Name three things that GDP leaves out.
   <details><summary>Answer</summary>

   Unpaid work at home, leisure and wellbeing, and damage to the environment or the using up of resources.
   </details>

3. [apply] If GDP per person grows at 2% a year, about how long does it take to double?
   <details><summary>Answer</summary>

   About 35 years.
   </details>

4. [explain] Why does a central bank raise interest rates to fight inflation?
   <details><summary>Answer</summary>

   Higher rates make borrowing more expensive, so people and firms spend less, which slows price rises.
   </details>

5. [recall] What are the three kinds of unemployment?
   <details><summary>Answer</summary>

   Frictional (between jobs), structural (skills or places do not match jobs), and cyclical (from recessions).
   </details>

6. [misconception] "Banks lend out the money that savers deposit." What really happens?
   <details><summary>Answer</summary>

   Mostly, a bank creates a new deposit when it makes a loan, so lending creates new money.
   </details>

7. [explain] What is the difference between a budget deficit and government debt?
   <details><summary>Answer</summary>

   A deficit is the gap between spending and revenue in one year. Debt is the total of all past borrowing not yet repaid.
   </details>

8. [explain] What do automatic stabilisers do in a recession?
   <details><summary>Answer</summary>

   Tax revenue falls and benefit spending rises without new decisions, supporting incomes and spending.
   </details>

---

## Key References

- **OpenStax.** *Principles of Macroeconomics*, 3rd ed. Rice University, 2022. https://openstax.org/books/principles-macroeconomics-3e/pages/1-introduction
- **McLeay, M., Radia, A., & Thomas, R.** "Money Creation in the Modern Economy." *Bank of England Quarterly Bulletin* 2014 Q1. https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy
- **Bolt, J., & van Zanden, J. L.** "Maddison Style Estimates of the Evolution of the World Economy: A New 2020 Update." Maddison Project Working Paper WP-15, 2020. https://www.rug.nl/ggdc/historicaldevelopment/maddison/
- **International Monetary Fund.** *World Economic Outlook Database*, April 2024. https://www.imf.org/en/Publications/WEO
- **World Bank.** *World Development Indicators: GDP per capita.* 2024. https://data.worldbank.org/indicator/NY.GDP.PCAP.CD
- **Bernanke, B., & Blanchard, O.** "What Caused the U.S. Pandemic-Era Inflation?" Brookings Hutchins Center Working Paper 86, 2023. https://www.brookings.edu/articles/what-caused-the-u-s-pandemic-era-inflation/
- **Bernanke, B. S.** "The New Tools of Monetary Policy." *American Economic Review* 110, 2020. https://doi.org/10.1257/aer.110.4.943
- **Hanke, S. H., & Kwok, A. K. F.** "On the Measurement of Zimbabwe's Hyperinflation." *Cato Journal* 29, 2009.
- **Ramey, V. A.** "Ten Years After the Financial Crisis: What Have We Learned from the Renaissance in Fiscal Research?" *Journal of Economic Perspectives* 33, 2019. https://doi.org/10.1257/jep.33.2.89
- **Acemoglu, D., Johnson, S., & Robinson, J. A.** "The Colonial Origins of Comparative Development." *American Economic Review* 91, 2001. https://doi.org/10.1257/aer.91.5.1369
- **Kuznets, S.** *National Income, 1929–1932.* Report to the US Senate, 1934.
- **US Bureau of Labor Statistics.** *Labor Force Statistics from the Current Population Survey.* https://www.bls.gov/cps/

---

## Glossary

| Term | Definition |
|------|------------|
| **GDP** | Gross domestic product: the value of all final goods and services produced in a year. |
| **Growth** | A rise in real GDP, usually per person, over time. |
| **Productivity** | Output per hour of work or per worker. |
| **Inflation** | A rise in the general level of prices. |
| **Consumer price index** | A measure of the cost of a typical household's basket of goods. |
| **Hyperinflation** | Extremely fast inflation, often over 50% a month. |
| **Unemployment rate** | The share of the labour force without a job and looking for one. |
| **Recession** | A significant fall in economic activity lasting more than a few months. |
| **Business cycle** | The repeated rise and fall of economic activity. |
| **Money** | Anything widely accepted in payment. |
| **Central bank** | The institution that manages a country's money and key interest rate. |
| **Interest rate** | The price of borrowing, as a percentage per year. |
| **Inflation target** | The rate of inflation a central bank aims for, often 2%. |
| **Quantitative easing** | A central bank creating money to buy bonds and other assets. |
| **Fiscal policy** | Government decisions about spending and taxes. |
| **Deficit** | The amount by which spending exceeds revenue in a year. |
| **Debt** | The total of past borrowing not yet repaid. |
| **Automatic stabilisers** | Taxes and benefits that change with the economy without new decisions. |
| **Multiplier** | How much total spending rises for each unit of new spending. |
| **Exchange rate** | The price of one currency in another. |
| **Trade balance** | Exports minus imports. |
| **Institutions** | The rules and organisations that shape economic life, such as property rights and courts. |
