---
type: concept-primer
title: How Organisations Work
status: review
node: society.how-organisations-work
written: 2026-12-12
reviews:
  - date: 2026-12-14
    by: agent:fact-checker
    scope: facts
    notes: "Fact check of the body, quiz answers, references and cards. Checked:
      Dates, names, citations, 8 quiz answers, cards. 1 fixed, 2 left for a
      person; see reports/fact-check/how-organisations-work.md."
---

# How Organisations Work

Most adults spend much of their waking life inside organisations: companies, hospitals, schools, government departments, charities. Organisations let thousands of people work together toward goals that no one could reach alone, such as building an aircraft or running a health service. They also frustrate people with rules, meetings, politics and bad incentives. This primer explains why organisations exist, how they are owned and governed, how they are structured, what managers do, how incentives and motivation work, and why culture and teams matter.

Sister primers: [How Markets Work](how-markets-work.md), [How Societies Work](how-societies-work.md), [Clear Writing](../thinking/clear-writing.md), [Reading Financial Statements](../equity-investing/financial-statements.md)

---

## I. Why Organisations Exist

### Why firms exist

If markets coordinate so much through prices, why do firms exist at all? Why not hire every worker for each task through a separate market deal? The economist Ronald **Coase** asked this question in 1937. His answer: using the market has costs. Finding suppliers, negotiating prices, writing contracts and checking that they are kept all take time and money. These are **transaction costs** (Coase 1937).

When it is cheaper to organise a task inside a firm, with a manager directing employees, than to buy it in the market, firms grow. When the market is cheaper, firms buy from outside ("outsourcing"). This explains why some firms make their own parts and others buy them, and why the internet, which lowers some transaction costs, has made new kinds of business, such as platforms that connect freelancers with clients, possible.

### Kinds of organisation

Organisations differ by purpose and ownership. Businesses aim to make a profit for their owners. A **nonprofit** organisation, such as a charity or many hospitals and universities, pursues a mission and reinvests any surplus instead of paying it to owners. Public bodies, such as government departments and state schools, are owned and funded by the state and answer to politicians and voters.

A **cooperative** is owned by its members, who may be its workers, customers or suppliers, and each member usually has one vote. Examples include many farm cooperatives, credit unions, and the Mondragon group of worker cooperatives in Spain. Despite their differences, all these organisations face similar problems: coordinating people, setting goals, and making sure that people's work serves those goals.

### Companies and limited liability

Most large businesses are companies (corporations). A company is a legal person: it can own property, sign contracts, sue and be sued, separately from its owners. Its owners are its **shareholders**, who buy shares and receive part of the profits as dividends.

The key feature is **limited liability**: if the company fails, shareholders can lose what they invested, but not their houses or other savings. This made it possible to raise money from many investors for large, risky projects, such as railways, factories and later technology firms. Early joint-stock companies such as the Dutch East India Company (1602) pioneered this model. The cost is that limited liability can encourage risk-taking, because owners do not bear all the losses.

### Who oversees the managers?

In large companies, owners are many and scattered, so they do not run the business themselves. They elect a **board** of directors, which appoints and oversees the chief executive and top managers, approves major decisions, and is responsible for the company's conduct. Corporate **governance** is the system of rules and practices by which a company is directed and controlled.

Good governance includes independent directors who can challenge managers, honest accounts checked by outside auditors, and pay that rewards long-term performance. When governance fails, the results can be severe. The energy company Enron collapsed in 2001 after years of hidden losses that its board and auditors failed to stop.

---

## II. Structure

### How organisations are arranged

Every organisation must divide work and coordinate it. Its structure shows who does what and who reports to whom. Most organisations use a **hierarchy**: layers of managers, each responsible for a group below them. The number of people reporting directly to one manager is the **span of control**. Wide spans give flatter organisations with fewer layers; narrow spans give taller ones with more layers.

```mermaid
flowchart TD
  CEO["Chief executive"] --> M["Marketing"]
  CEO --> O["Operations"]
  CEO --> F["Finance"]
  CEO --> P1["Product A<br/>division"]
  CEO --> P2["Product B<br/>division"]
  P1 -. "matrix: a project team<br/>reports to both" .- M
```

There are three common ways to group people. A **functional** structure groups people by expertise: all marketers together, all engineers together. It builds deep skills but can create silos. A **divisional** structure groups people by product, customer or region, each division with its own functions. It is closer to customers but duplicates work. A **matrix** structure combines both: a person may report to a functional manager and a project manager at once. It aims for the benefits of both but can confuse who decides.

### Bureaucracy

Max Weber described **bureaucracy** as the typical form of modern organisation: a hierarchy of offices, each with defined duties; written rules applied equally to all; decisions recorded in files; and staff appointed and promoted for their qualifications, not their family or connections (Weber 1922). He saw it as more efficient and fairer than older forms based on personal loyalty.

Today "bureaucracy" is often used as an insult, meaning slow, rule-bound, unresponsive organisations. Both views have truth. Rules protect against favouritism and make large organisations predictable. But rules can multiply, people can follow them even when they defeat their purpose, and layers of approval can slow decisions. Many organisations struggle to keep the benefits of clear rules without their costs.

### Coordination costs

As organisations grow, the cost of coordinating people grows faster than the number of people. In a team of 5, there are 10 possible pairs who might need to talk; in a team of 50, there are 1,225. Fred Brooks, who managed a large IBM software project, observed that adding people to a late software project makes it later, because new people must be trained and communication grows. This is called **Brooks**'s law (Brooks 1975).

A related observation, **Conway**'s law, says that systems designed by organisations tend to copy the organisations' communication structure (Conway 1968). If four teams build a compiler, you get a four-part compiler. Smart organisations use this, shaping teams to match the design they want.

---

## III. Management

### What managers do

A classic account divides management into four functions (Fayol 1916, as summarised in modern textbooks).

```mermaid
flowchart LR
  P["Planning:<br/>set goals and<br/>decide how to reach them"] --> O["Organising:<br/>arrange people,<br/>money and tasks"]
  O --> L["Leading:<br/>motivate, communicate,<br/>guide people"]
  L --> C["Controlling:<br/>measure results,<br/>correct course"]
  C -- "feedback" --> P
```

**Planning** means setting goals and deciding how to reach them. **Organising** means arranging people, money and tasks. **Leading** means motivating and guiding people. **Controlling** means measuring results against plans and correcting course. In practice, managers' days are fragmented: studies of real managers found that they spend most time in short, interrupted conversations, not quiet planning (Mintzberg 1973).

### How decisions are really made

Classical economics assumes that decision-makers consider all options and choose the best. Herbert Simon argued that real people in organisations have limited time, information and mental capacity. He called this **bounded rationality**. Instead of seeking the best option, people often take the first option that is good enough, which he called **satisficing** (Simon 1947).

Organisations help people cope with bounded rationality: rules, routines and standard procedures save them from deciding everything afresh. But they also add biases: groupthink, where a close group avoids dissent; and escalation of commitment, where people keep putting money into a failing project because of what they have already spent. Good decision processes invite dissent, consider several options, and set conditions in advance for stopping a project.

### Strategy

**Strategy** is an organisation's plan for how it will succeed: where it will compete and how it will win. For a business, this usually means a **competitive advantage**: something that lets it serve customers better or more cheaply than rivals, in a way that is hard to copy. Michael Porter described two basic routes: lower cost than competitors, or a different, more valued offer (Porter 1985).

Good strategy involves choice: deciding what not to do is as important as deciding what to do. A common failure is a "strategy" that is really a list of goals, such as "grow 10% and delight customers", without a clear diagnosis of the challenge and a plan of coherent actions to meet it (Rumelt 2011).

### Management matters

Does good management make a measurable difference? Nicholas Bloom and John Van Reenen developed a survey that scores firms on basic **management practices**: monitoring performance, setting sensible targets, and rewarding good work and dealing with poor work. Across thousands of firms in many countries, better scores were linked with higher productivity, profits and survival (Bloom & Van Reenen 2007).

An experiment in Indian textile firms gave some firms free consulting to introduce basic practices, such as recording defects and keeping factories tidy. Productivity rose by about 17% in the first year (Bloom et al. 2013). Many differences in productivity between firms, and even between countries, may come from management.

---

## IV. Incentives and Motivation

### The principal-agent problem

In organisations, one person or group (the principal) often relies on another (the agent) to act on their behalf: shareholders rely on managers, managers rely on employees, citizens rely on officials. The **principal-agent** problem arises because agents may have different interests and know more about their own effort than principals do (Jensen & Meckling 1976).

A manager may prefer a bigger empire, a quieter life or a short-term bonus over long-term profit. Organisations try to align interests with pay linked to performance, monitoring, and building trust. Each fix has costs: monitoring is expensive, and pay for performance can create its own problems.

### Targets and gaming

The economist Charles **Goodhart** noted that when a measure becomes a target, it tends to stop being a good measure, because people find ways to hit the target without achieving the goal (Goodhart 1975). Schools teach to the test; hospitals that are measured on waiting times may reclassify patients.

A clear example came from the US bank Wells Fargo. Under heavy pressure to meet sales targets, employees opened millions of accounts that customers had not asked for. The bank later paid 3 billion dollars to settle criminal and civil charges (US Department of Justice 2020). Good organisations use several measures, combine numbers with judgement, and watch for gaming.

### What motivates people at work

People work for many reasons. **Extrinsic** motivation comes from outside rewards and penalties, such as pay, bonuses and promotion. **Intrinsic** motivation comes from the work itself: interest, challenge, meaning and pride.

Self-determination theory argues that people are most motivated when three needs are met: autonomy (some control over how they work), competence (feeling able and growing), and relatedness (connection with others) (Ryan & Deci 2000). Pay matters: people who feel underpaid lose motivation, and for simple, routine tasks, pay for performance can raise output. But for complex, creative work, heavy reliance on external rewards can crowd out intrinsic interest.

---

## V. People and Culture

### Organisational culture

**Organisational culture** is the set of shared values, beliefs and assumptions about "how we do things here". Edgar Schein described three levels: visible artefacts, such as dress, office layout and rituals; stated values, such as mission statements; and underlying assumptions, which people take for granted and rarely discuss (Schein 1985). The deepest level matters most.

Culture shapes behaviour where rules cannot reach: whether people admit mistakes, help colleagues, or cut corners when no one is watching. A safety culture in aviation, where pilots are encouraged to report errors without blame, has helped make commercial flying extremely safe. Cultures are hard to change, because they are learned over years and reinforced by who gets hired, promoted and praised.

### Teams

Much work is done in a **team**: a small group with a shared goal and shared responsibility for the result. Good teams can solve problems that no individual could. Bad teams waste time, avoid conflict or are dominated by one voice.

Amy Edmondson found that the best hospital teams reported more errors, not fewer. They were not making more mistakes; they felt safe enough to report them (Edmondson 1996). She called this **psychological safety**: a shared belief that the team is safe for taking risks, such as speaking up, asking questions or admitting mistakes (Edmondson 1999). A large Google study of its own teams found psychological safety was the most important factor in team effectiveness (Google re:Work 2016).

### Change

Organisations must **change** as markets, technology and laws change. Change is hard because people's skills, status and habits are tied to the current way of working. People **resist** change not only out of stubbornness but because they fear losing what they value, or because they see real flaws in the plan.

Common advice for leading change includes explaining clearly why it is needed, involving the people affected, starting with visible early wins, and changing systems, such as incentives and structures, so that they support the new way (Kotter 1996). A widely repeated claim that "70% of change programmes fail" has little solid evidence behind it (Hughes 2011), but many changes do fall short of their aims.

---

## VI. How We Know

- **Economic theory.** Ideas such as transaction costs and principal-agent problems come from economic models of how people respond to costs and incentives.
- **Surveys of firms.** Large surveys, such as the World Management Survey, measure practices across thousands of organisations (Bloom & Van Reenen 2007).
- **Field experiments.** Randomised trials in real firms, such as the Indian textile study, test whether practices cause improvements (Bloom et al. 2013).
- **Case studies and observation.** Studies of particular organisations and managers' daily work (Mintzberg 1973) show how things work in practice.
- **Limits.** Organisations differ greatly, and many popular management ideas spread through books and consultants with weak evidence.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "The org chart shows how work really gets done." | Much work flows through informal networks and relationships that the chart does not show. |
| "More people will finish a late project faster." | Coordination and training costs can make it later (Brooks's law). |
| "Clear numerical targets always improve performance." | Targets can be gamed and can push out the real goal (Goodhart's law). |
| "Money is the only thing that motivates people at work." | Autonomy, competence and connection also matter, especially for complex work. |
| "Good teams make fewer mistakes, so they report fewer." | Good teams often report more errors, because they feel safe to speak up. |
| "Management is common sense, so it does not matter much." | Basic management practices vary widely and have large effects on productivity. |

---

## VIII. Open Questions

- **Remote work.** How does widespread remote and hybrid work affect productivity, learning and culture?
- **AI.** How will AI change what managers and teams do, and the shape of organisations?
- **Purpose.** Should companies serve only shareholders, or also workers, customers and society, and how would that be governed?
- **Measurement.** How can organisations measure performance without encouraging gaming?

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz society.how-organisations-work` to record how you did and schedule reviews.

1. [explain] According to Coase, why do firms exist?
   <details><summary>Answer</summary>

   Using markets has transaction costs. When it is cheaper to organise a task inside a firm than to buy it in the market, firms do it themselves.
   </details>

2. [recall] What is limited liability, and why did it matter?
   <details><summary>Answer</summary>

   Shareholders can lose only what they invested. It made it possible to raise money from many investors for large, risky projects.
   </details>

3. [explain] What are the strengths and weaknesses of a matrix structure?
   <details><summary>Answer</summary>

   It combines expertise and focus on products or projects, but people report to two managers, which can confuse who decides.
   </details>

4. [recall] What are the four functions of management?
   <details><summary>Answer</summary>

   Planning, organising, leading and controlling.
   </details>

5. [apply] A call centre is judged only on call length. What might go wrong?
   <details><summary>Answer</summary>

   Staff may rush or end calls early without solving problems (Goodhart's law). Use several measures, such as problems resolved, and judgement.
   </details>

6. [explain] What is the principal-agent problem?
   <details><summary>Answer</summary>

   An agent acting for a principal may have different interests and know more about their own effort, so may not act in the principal's interest.
   </details>

7. [misconception] "The best teams make fewer mistakes, so they report fewer." What did Edmondson find?
   <details><summary>Answer</summary>

   The best teams reported more errors because they had psychological safety, so people felt safe to speak up.
   </details>

8. [explain] Why does adding people to a late project often make it later?
   <details><summary>Answer</summary>

   New people must be trained, and the number of communication links grows much faster than the number of people (Brooks's law).
   </details>

---

## Key References

- **OpenStax.** *Principles of Management.* Rice University, 2019. https://openstax.org/books/principles-management/pages/1-introduction
- **OpenStax.** *Organizational Behavior.* Rice University, 2019. https://openstax.org/books/organizational-behavior/pages/1-introduction
- **Coase, R. H.** "The Nature of the Firm." *Economica* 4, 1937. https://doi.org/10.1111/j.1468-0335.1937.tb00002.x
- **Jensen, M. C., & Meckling, W. H.** "Theory of the Firm: Managerial Behavior, Agency Costs and Ownership Structure." *Journal of Financial Economics* 3, 1976. https://doi.org/10.1016/0304-405X(76)90026-X
- **Simon, H. A.** *Administrative Behavior.* Macmillan, 1947.
- **Weber, M.** *Economy and Society.* 1922.
- **Fayol, H.** *Administration Industrielle et Générale.* 1916.
- **Mintzberg, H.** *The Nature of Managerial Work.* Harper & Row, 1973.
- **Porter, M. E.** *Competitive Advantage.* Free Press, 1985.
- **Rumelt, R.** *Good Strategy Bad Strategy.* Crown Business, 2011.
- **Bloom, N., & Van Reenen, J.** "Measuring and Explaining Management Practices Across Firms and Countries." *Quarterly Journal of Economics* 122, 2007. https://doi.org/10.1162/qjec.2007.122.4.1351
- **Bloom, N., Eifert, B., Mahajan, A., McKenzie, D., & Roberts, J.** "Does Management Matter? Evidence from India." *Quarterly Journal of Economics* 128, 2013. https://doi.org/10.1093/qje/qjs044
- **Goodhart, C. A. E.** "Problems of Monetary Management: The U.K. Experience." *Papers in Monetary Economics*, Reserve Bank of Australia, 1975.
- **US Department of Justice.** "Wells Fargo Agrees to Pay $3 Billion to Resolve Criminal and Civil Investigations into Sales Practices." 2020. https://www.justice.gov/opa/pr/wells-fargo-agrees-pay-3-billion-resolve-criminal-and-civil-investigations-sales-practices
- **Ryan, R. M., & Deci, E. L.** "Self-Determination Theory and the Facilitation of Intrinsic Motivation, Social Development, and Well-Being." *American Psychologist* 55, 2000. https://doi.org/10.1037/0003-066X.55.1.68
- **Schein, E. H.** *Organizational Culture and Leadership.* Jossey-Bass, 1985.
- **Edmondson, A. C.** "Learning from Mistakes Is Easier Said Than Done: Group and Organizational Influences on the Detection and Correction of Human Error." *Journal of Applied Behavioral Science* 32, 1996. https://doi.org/10.1177/0021886396321001
- **Edmondson, A.** "Psychological Safety and Learning Behavior in Work Teams." *Administrative Science Quarterly* 44, 1999. https://doi.org/10.2307/2666999
- **Google re:Work.** "Guide: Understand Team Effectiveness." 2016. https://rework.withgoogle.com/guides/understanding-team-effectiveness/
- **Brooks, F. P.** *The Mythical Man-Month.* Addison-Wesley, 1975.
- **Conway, M. E.** "How Do Committees Invent?" *Datamation* 14, 1968.
- **Kotter, J. P.** *Leading Change.* Harvard Business School Press, 1996.
- **Hughes, M.** "Do 70 Per Cent of All Organizational Change Initiatives Really Fail?" *Journal of Change Management* 11, 2011. https://doi.org/10.1080/14697017.2011.630506

---

## Glossary

| Term | Definition |
|------|------------|
| **Transaction costs** | The costs of using the market: searching, negotiating, contracting and enforcing. |
| **Nonprofit** | An organisation that pursues a mission and reinvests any surplus. |
| **Cooperative** | An organisation owned by its members, usually one member one vote. |
| **Shareholders** | The owners of a company. |
| **Limited liability** | The rule that owners can lose only what they invested. |
| **Board** | Directors elected by shareholders to oversee a company's managers. |
| **Governance** | The system by which an organisation is directed and controlled. |
| **Hierarchy** | Layers of authority, each responsible for those below. |
| **Span of control** | The number of people reporting directly to one manager. |
| **Matrix structure** | A structure where people report to both a functional and a project manager. |
| **Bureaucracy** | An organisation run by defined offices, written rules and records. |
| **Planning** | Setting goals and deciding how to reach them. |
| **Bounded rationality** | Decision-making limited by time, information and mental capacity. |
| **Satisficing** | Choosing the first option that is good enough. |
| **Strategy** | A plan for where to compete and how to win. |
| **Competitive advantage** | A hard-to-copy way of serving customers better or more cheaply than rivals. |
| **Principal-agent problem** | When those acting on others' behalf have different interests and more information. |
| **Intrinsic motivation** | Motivation from the work itself. |
| **Extrinsic motivation** | Motivation from outside rewards and penalties. |
| **Organisational culture** | Shared values and assumptions about how things are done. |
| **Team** | A small group with a shared goal and shared responsibility. |
| **Psychological safety** | A shared belief that a team is safe for speaking up and admitting mistakes. |
