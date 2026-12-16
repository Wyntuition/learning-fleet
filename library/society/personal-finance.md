---
type: concept-primer
title: Personal Finance
status: review
node: society.personal-finance
written: 2026-12-12
reviews:
  - date: 2026-12-14
    by: agent:fact-checker
    scope: facts
    notes: "Fact check of the body, quiz answers, references and cards. Checked:
      Compound growth, minimum-payment, fee drag, rule of 72 arithmetic; 8 quiz
      answers, cards. 1 fixed, 2 left for a person; see
      reports/fact-check/personal-finance.md."
---

# Personal Finance

Money decisions shape much of adult life: where you live, how secure you feel, and when you can stop working. Yet few people are taught the basics. In a survey across more than 140 countries, only about one adult in three could answer basic questions about interest, inflation and risk (Klapper, Lusardi & van Oudheusden 2015). The core ideas are not hard. Spend less than you earn, keep a cushion for bad times, avoid expensive debt, invest for the long term at low cost, and protect yourself against large losses. This primer explains each of these and the numbers behind them. Examples use dollars, but the ideas work in any currency; tax rules and account types differ from country to country.

Sister primers: [Everyday Numbers, Percentages and Estimates](../thinking/everyday-numbers.md), [How Markets Work](how-markets-work.md), [Probability and Chance](../thinking/probability-and-chance.md), [The Whole Economy](macroeconomics-basics.md), [How Stock Markets Work](../equity-investing/how-stock-markets-work.md), [Reading Financial Statements](../equity-investing/financial-statements.md), [Return, Risk and the Time Value of Money](../equity-investing/return-and-risk.md), [How Bonds Work](../fixed-income/how-bonds-work.md), [Building an Equity Portfolio](../equity-investing/portfolio-construction.md), [Mortgage-Backed and Asset-Backed Securities](../fixed-income/securitized-products.md), [Retirement and Education Accounts](../securities-practice/retirement-accounts.md), [How Investments Are Taxed](../securities-practice/investment-taxation.md), [Clients, Objectives and the Investment Policy Statement](../portfolio-management/investment-policy.md)

---

## I. Earning and Spending

### Budgets

A **budget** is a plan for your money. It compares your **income**, the money that comes in, with your **expenses**, the money that goes out, and decides in advance where each part goes. A budget is not about spending nothing. It is about spending on purpose, so that money goes to what matters most to you.

```mermaid
flowchart LR
  I["Income<br/>(net pay)"] --> F["Fixed costs:<br/>rent, bills,<br/>loan payments"]
  I --> S["Saving and<br/>investing"]
  I --> V["Variable costs:<br/>food, transport,<br/>fun"]
  F --> C["Check each month:<br/>did spending match<br/>the plan?"]
  S --> C
  V --> C
  C -- "adjust" --> I
```

A simple start is to track every expense for one month. Most people are surprised by where the money goes, especially small, frequent purchases. Then set amounts for each category. One popular rule of thumb is 50/30/20: about half of net income for needs, 30% for wants, and 20% for saving and paying off debt (Warren & Tyagi 2005). It is a starting point, not a law; in an expensive city, needs may take much more than half.

### Needs and wants

**Needs** are costs you must pay to live and work: housing, basic food, utilities, transport to work, and minimum debt payments. **Wants** are things that make life better but that you could cut: eating out, the latest phone, streaming services, holidays.

It also helps to split costs into fixed and variable. Fixed costs, such as rent, stay the same each month and are hard to change quickly. Variable costs, such as groceries and entertainment, change each month and are easier to cut. The biggest savings usually come from a few large fixed costs, such as housing and car, not from skipping coffee. A cheaper flat can save more in a year than a lifetime of skipped lattes.

### Gross pay, net pay and tax

Your salary is your **gross** pay. What reaches your bank account is your **net** pay, after **tax** and other deductions, such as social insurance and pension contributions. Budget with net pay, because that is what you can spend.

Most countries use progressive income tax: higher slices of income are taxed at higher rates. A common mistake is to think that a raise into a higher tax band can leave you with less money. It cannot: only the income above the threshold is taxed at the higher rate. If the rate is 20% up to 50,000 and 40% above it, a raise from 49,000 to 51,000 is taxed at 20% on the first 1,000 and 40% on the second 1,000. You still keep most of it.

---

## II. Saving

### An emergency fund

Life brings surprises: a broken car, a lost job, a medical bill. Without savings, these push people into expensive debt. An **emergency fund** is money kept aside, in an account that is safe and easy to reach, only for such events. A common guideline is three to six months of essential expenses.

This sounds like a lot, so start small. Even a few hundred dollars covers many common emergencies. In a 2023 US survey, 37% of adults said they could not cover an unexpected expense of $400 with cash or its equivalent (Federal Reserve 2024). For people in that position, a small cushion is often the single most useful financial step.

### Pay yourself first

The hardest part of saving is not knowing that you should; it is doing it. Saving whatever is left at the end of the month rarely works, because there is rarely anything left. **Pay yourself first** means moving money to savings as soon as you are paid, before you spend.

Make it **automatic**. A standing order on payday, or a pension contribution taken straight from your salary, removes the need for willpower each month. Research on pensions shows the power of this. When one US company changed its pension plan so that new workers were enrolled automatically, with the choice to opt out, participation rose from about 37% to about 86% (Madrian & Shea 2001).

### Compound interest

When you save or invest, you earn interest or returns. With **compound interest**, you also earn returns on your past returns. Over long periods, this makes a very large difference. A single $1,000 growing at 7% a year becomes about $2,000 after 10 years, $3,900 after 20, $7,600 after 30 and $15,000 after 40.

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#2563eb"
---
xychart-beta
  title "1,000 dollars growing at 7% a year"
  x-axis "Years" ["0", "10", "20", "30", "40"]
  y-axis "Dollars" 0 --> 16000
  line [1000, 1967, 3870, 7612, 14974]
```

A quick way to estimate is the **rule of 72**: divide 72 by the yearly rate to find roughly how many years it takes to double. At 7%, money doubles in about 10 years; at 3%, in about 24. The lesson is that starting early matters more than starting big. Saving $100 a month at 7% for 40 years gives about $262,000, although only $48,000 was paid in.

### Inflation and real returns

**Inflation** is the general rise in prices over time. If prices rise 3% a year, $100 buys about 26% less after ten years. Cash under the mattress loses value steadily, and so does money in a savings account that pays less than inflation.

What matters is the **real return**: the return after inflation. If your savings earn 4% and inflation is 3%, your real return is about 1%. In 2022, inflation in many countries rose above 8%, so most savings accounts gave negative real returns. Cash is good for short-term needs and emergencies, but long-term savings usually need investments that can beat inflation.

---

## III. Borrowing

### The cost of borrowing

When you borrow, you pay interest: the cost of using someone else's money. The **interest rate** is that cost as a percentage of the amount borrowed. Because loans add fees in different ways, many countries require lenders to show the **APR** (annual percentage rate), which includes most fees and makes loans easier to compare.

Rates vary enormously. In the US in 2024, a typical mortgage cost about 6–7% a year, a car loan about 7–9%, and a credit card over 20% (Federal Reserve 2024). Payday loans can cost the equivalent of several hundred percent a year. The same purchase can cost very different amounts depending on how you pay for it.

### Useful and costly debt

Not all debt is equal. A **mortgage** lets people buy a home that they will live in for decades, usually at a lower rate, and the home may keep or grow its value. Student loans can pay off if the education raises earnings. These debts can be sensible if the payments are affordable.

Debt on a **credit card** or a high-cost loan, used for everyday spending, is usually the most expensive money people ever use. A credit card is a useful tool if you pay the full balance every month: then you pay no interest at all. The danger begins when you carry a balance from month to month. A good rule: borrow for things that last longer than the loan, and never for things you consume before the bill arrives.

### The minimum payment trap

Credit cards ask for a small **minimum payment** each month, often around 2% of the balance or a small fixed amount. Paying only that keeps the account in good standing, but it keeps you in debt for a long time.

Worked example: you owe $1,000 at 20% APR. If you pay the minimum of $25 a month, it takes about five and a half years to clear, and you pay about $1,660 in total. If you pay $100 a month, it takes one year and costs about $1,100. The extra $75 a month saves about $560 and four and a half years. Many countries now require card statements to show how long minimum payments will take.

### Paying off debt

When you have several debts, which do you pay first? Always make the minimum payment on every debt. Then put any extra money toward one debt at a time.

The **avalanche** method pays the debt with the highest interest rate first. It saves the most money. The **snowball** method pays the smallest balance first, whatever the rate. It costs a little more, but clearing a whole debt quickly gives a feeling of progress that helps some people keep going (Gal & McShane 2012). Either works far better than spreading extra payments thinly across all debts.

### Credit scores

In many countries, lenders use a **credit score**: a number that sums up your record of borrowing and repaying. It is based on things such as whether you pay on time, how much of your available credit you use, and how long you have had credit. A higher score usually means lower interest rates and easier approval for loans, flats and sometimes jobs.

The main ways to build a good score are simple: pay every bill on time, keep card balances low compared with their limits, and do not open many new accounts at once. Check your credit report once a year for errors; in many countries this is free.

---

## IV. Investing

### Risk and return

Investing means buying things that you expect to grow in value or pay income. The basic rule is that higher expected **return** comes with higher **risk**: a wider range of possible results, including losses.

| Asset | What it is | Long-run real return (world, 1900–2023) | Risk |
|---|---|---|---|
| Cash and bills | Bank savings, short-term government loans | About 0.8% a year | Low, but can lose to inflation |
| **Bond** | A loan to a government or company that pays interest | About 1.7% a year | Medium |
| **Stock** (share) | A small part ownership of a company | About 5% a year | High: falls of 30–50% happen |

Figures are from Dimson, Marsh and Staunton (2024). Over one year, stocks often lose money. Over twenty years or more, they have almost always beaten cash and bonds in major markets. So the right mix depends on when you need the money: money for next year's rent should not be in stocks; money for retirement in 30 years usually should be, at least in part.

### Diversification

**Diversification** means spreading money across many investments, so that one failure does not ruin you. A single company can go bankrupt; the whole market rarely does. Owning hundreds of companies in many countries and industries removes much of the risk of any one of them, without giving up the average return.

The common mistake is to put a large share of savings into one company, often the one you work for. If the company fails, you can lose your job and your savings at the same time. Employees of the US energy company Enron lost both in 2001, because many had put most of their pension savings into Enron shares.

### Index funds and fees

An **index fund** buys all the companies in a market index, such as a world share index, and holds them. It does not try to pick winners, so it is cheap to run. Active funds pay managers to pick shares, and charge more. Over 15 years, about 9 in 10 US large-company active funds did worse than the S&P 500 index (S&P Dow Jones Indices 2024).

A **fee** of 1% a year sounds small, but it compounds like returns do. $10,000 growing at 7% a year for 40 years, minus a 0.1% fee, gives about $144,000. With a 1% fee, it gives about $103,000. The higher fee takes almost a third of the final amount. For most people, a few low-cost, broad index funds are the simplest good choice.

### Time in the market

Prices of shares go up and down unpredictably in the short term. Many people try to sell before falls and buy before rises. Very few succeed: you must be right twice, about when to get out and when to get back in. Some of the best days in the market come soon after the worst ones, so people who sell in a panic often miss the recovery.

The usual advice is **time in the market**, not timing the market: invest regularly, for example every month, and hold through ups and downs. Studies of investors' actual results find that they earn less than the funds they own, because they buy after rises and sell after falls (Dalbar 2024).

### Retirement saving

Most countries encourage **retirement** saving with tax advantages: special pension accounts where money goes in before tax, or grows without tax. Many employers add money when you contribute. An **employer match**, for example 50 cents for every dollar you save up to 6% of salary, is an immediate return that no investment can beat. Not taking a full match is one of the most common and expensive money mistakes.

Because of compound growth, money saved in your twenties has far longer to grow than money saved in your fifties. Starting early, even with small amounts, matters more than the amount.

---

## V. Protecting Yourself

### Insurance

**Insurance** lets many people share the cost of rare, large losses. Each person pays a **premium**, a regular fee. When one of them has a covered loss, such as a house fire or a serious illness, the insurer pays. Most people pay more in premiums than they ever get back; that is how insurers make money. Insurance is worth it for losses you could not afford, not for small ones.

So insure against disasters, such as illness, disability, liability, a house fire, or the death of a main earner with children. Skip insurance for small, affordable losses, such as extended warranties on electronics. A higher **deductible**, the amount you pay before the insurer pays, lowers the premium and makes sense if you have an emergency fund.

### Scams

A **scam** is a trick to take your money. Common kinds include fake investment schemes, messages that pretend to be from your bank, romance scams, and calls that say you owe money to the tax office. In 2023, people in the US reported losing over $10 billion to fraud, the largest amount on record at that time (Federal Trade Commission 2024).

Most scams share warning signs: pressure to act now, a promise of high returns with no risk, a request to pay by gift card, cryptocurrency or wire transfer, and a request to keep it secret. No genuine investment offers high returns with no risk. If someone contacts you, hang up and contact the organisation yourself using a number you find independently.

### The psychology of money

Money mistakes are rarely about not knowing the maths. **Present bias** is the tendency to value rewards now much more than rewards later. It makes saving hard and spending easy: the benefit of a purchase is now, while the cost of retirement poverty is decades away (Laibson 1997).

Good systems beat good intentions. Because people tend to stick with the **default**, the option that happens if they do nothing, automatic saving, automatic bill payment and automatic pension enrolment work. The best financial habits are the ones you set up once and do not need to think about again.

---

## VI. How We Know

- **Surveys of financial knowledge.** Large surveys, such as the Standard & Poor's global survey (Klapper et al. 2015), measure what people know and link it to outcomes such as saving and debt.
- **Market history.** Long records of asset prices since 1900 show the real returns and risks of cash, bonds and stocks (Dimson, Marsh & Staunton 2024).
- **Fund performance data.** Reports such as SPIVA compare active funds with their index benchmarks over many years.
- **Natural experiments.** Changes in pension rules, such as automatic enrolment, show how defaults change behaviour (Madrian & Shea 2001).
- **Behavioural economics.** Experiments on choices over time show present bias and other patterns.
- **Limits.** Past returns do not guarantee future ones, and most long-term market data come from rich countries that did well.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A raise can push me into a higher tax band and leave me worse off." | Only income above the threshold is taxed at the higher rate. You keep more. |
| "Paying the minimum on my card is fine." | It can take years and cost far more than the original debt. |
| "Cash in the bank is the safest place for long-term savings." | It is safe from crashes, but inflation steadily reduces what it can buy. |
| "Experts can pick winning shares." | Most active funds do worse than a cheap index fund over long periods. |
| "I'll start saving when I earn more." | Starting early, even small, matters more because of compound growth. |
| "Insurance is a waste if I never claim." | Its value is protection against losses you could not afford. |

---

## VIII. Open Questions

- **Financial education.** How much do money lessons in school actually change later behaviour? Studies find small to moderate effects, larger when lessons come close to real decisions.
- **Future returns.** Will stocks earn as much in the next century as in the last? Many forecasters expect lower returns.
- **Retirement systems.** As people live longer, how should countries share the cost of retirement between workers, employers and governments?
- **New products.** How should people and regulators treat cryptocurrencies and new forms of borrowing, such as buy-now-pay-later?

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz society.personal-finance` to record how you did and schedule reviews.

1. [recall] What is the difference between gross and net pay, and which should you budget with?
   <details><summary>Answer</summary>

   Gross pay is before tax and deductions; net pay is what you receive. Budget with net pay.
   </details>

2. [apply] Using the rule of 72, about how long does money take to double at 6% a year?
   <details><summary>Answer</summary>

   About 12 years (72 ÷ 6).
   </details>

3. [explain] Why does an emergency fund help you avoid debt?
   <details><summary>Answer</summary>

   Without savings, an unexpected cost must go on a card or loan. With a cushion, you pay cash and avoid expensive interest.
   </details>

4. [apply] You owe $1,000 at 20% APR. Why pay $100 a month instead of the $25 minimum?
   <details><summary>Answer</summary>

   It clears the debt in about a year for about $1,100, instead of about five and a half years and $1,660.
   </details>

5. [explain] Why can a 1% yearly fee matter so much over 40 years?
   <details><summary>Answer</summary>

   Fees compound like returns. In the example, a 1% fee instead of 0.1% cuts the final amount by almost a third.
   </details>

6. [explain] Why is diversification useful?
   <details><summary>Answer</summary>

   Spreading money across many investments means one failure cannot ruin you, while keeping the average return.
   </details>

7. [misconception] "I got a raise into a higher tax band, so I'll take home less." Is this right?
   <details><summary>Answer</summary>

   No. Only the income above the threshold is taxed at the higher rate, so take-home pay still rises.
   </details>

8. [apply] A caller offers an investment with a guaranteed 20% a year and asks you to pay today in gift cards. What signs say this is a scam?
   <details><summary>Answer</summary>

   High returns with no risk, pressure to act now, and payment by gift card. Hang up and contact any real organisation yourself.
   </details>

---

## Key References

- **Klapper, L., Lusardi, A., & van Oudheusden, P.** *Financial Literacy Around the World: Insights from the Standard & Poor's Ratings Services Global Financial Literacy Survey.* 2015. https://gflec.org/initiatives/sp-global-finlit-survey/
- **Jump$tart Coalition and Council for Economic Education.** *National Standards for Personal Financial Education.* 2021. https://www.jumpstart.org/what-we-do/support-financial-education/standards/
- **Madrian, B. C., & Shea, D. F.** "The Power of Suggestion: Inertia in 401(k) Participation and Savings Behavior." *Quarterly Journal of Economics* 116, 2001. https://doi.org/10.1162/003355301753265543
- **Dimson, E., Marsh, P., & Staunton, M.** *UBS Global Investment Returns Yearbook 2024.* UBS, 2024.
- **S&P Dow Jones Indices.** *SPIVA U.S. Year-End 2023 Scorecard.* 2024. https://www.spglobal.com/spdji/en/research-insights/spiva/
- **Board of Governors of the Federal Reserve System.** *Economic Well-Being of U.S. Households in 2023.* 2024. https://www.federalreserve.gov/publications/report-economic-well-being-us-households.htm
- **Federal Trade Commission.** "As Nationwide Fraud Losses Top $10 Billion in 2023, FTC Steps Up Efforts to Protect the Public." 2024. https://www.ftc.gov/news-events/news/press-releases/2024/02/nationwide-fraud-losses-top-10-billion-2023-ftc-steps-efforts-protect-public
- **Laibson, D.** "Golden Eggs and Hyperbolic Discounting." *Quarterly Journal of Economics* 112, 1997. https://doi.org/10.1162/003355397555253
- **Gal, D., & McShane, B. B.** "Can Small Victories Help Win the War? Evidence from Consumer Debt Management." *Journal of Marketing Research* 49, 2012. https://doi.org/10.1509/jmr.11.0213
- **Warren, E., & Tyagi, A. W.** *All Your Worth: The Ultimate Lifetime Money Plan.* Free Press, 2005.
- **Dalbar.** *Quantitative Analysis of Investor Behavior.* 2024.
- **Consumer Financial Protection Bureau.** *Building Blocks to Help Youth Achieve Financial Capability.* 2016. https://www.consumerfinance.gov/consumer-tools/educator-tools/youth-financial-education/

---

## Glossary

| Term | Definition |
|------|------------|
| **Budget** | A plan that compares income with expenses and decides where money goes. |
| **Income** | Money that comes in, such as pay. |
| **Expenses** | Money that goes out. |
| **Net pay** | Pay after tax and deductions; what reaches your account. |
| **Emergency fund** | Savings kept only for unexpected costs, easy to reach. |
| **Pay yourself first** | Moving money to savings as soon as you are paid. |
| **Compound interest** | Interest earned on both the original money and past interest. |
| **Rule of 72** | 72 divided by the yearly rate gives roughly the years to double. |
| **Inflation** | The general rise in prices over time. |
| **Real return** | Return after inflation. |
| **APR** | Annual percentage rate: the yearly cost of a loan including most fees. |
| **Minimum payment** | The smallest monthly payment a lender accepts. |
| **Credit score** | A number that sums up your record of borrowing and repaying. |
| **Stock** | A share of ownership in a company. |
| **Bond** | A loan to a government or company that pays interest. |
| **Diversification** | Spreading money across many investments to reduce risk. |
| **Index fund** | A low-cost fund that holds all the shares in a market index. |
| **Employer match** | Money an employer adds to your pension when you contribute. |
| **Premium** | The regular fee paid for insurance. |
| **Deductible** | The amount you pay before insurance pays. |
| **Present bias** | Valuing rewards now much more than rewards later. |
| **Default** | The option that happens if you do nothing. |
