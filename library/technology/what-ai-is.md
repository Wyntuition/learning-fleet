---
type: concept-primer
title: What AI Is and Is Not
status: review
node: technology.what-ai-is
written: 2026-12-13
reviews:
  - date: 2026-12-14
    by: agent:fact-checker
    scope: facts
    notes: "Fact check of the body, quiz answers, references and cards. Checked:
      Dates, names, numbers, 8 quiz answers, cards. 0 fixed, 1 left for a
      person; see reports/fact-check/what-ai-is.md."
---

# What AI Is and Is Not

Artificial intelligence has moved from science fiction into daily life. It suggests the next word as you type, translates signs through your phone camera, recommends videos, helps doctors read scans, and answers questions in fluent language. It is also surrounded by hype and fear: claims that it will solve every problem, or take every job, or that it already thinks like a person. This primer explains, in plain terms, what AI is, how machines learn from data, how language models work, what AI does well and badly, how it is used, what risks it brings, and how to use it wisely. It is an overview; the AI Foundations shelf goes deeper.

Sister primers: [How Computers and the Internet Work](how-computers-work.md), [Neural Networks and How They Learn](../ai-foundations/neural-networks-and-learning.md), [Why Models Hallucinate and Fail](../ai-foundations/hallucination-and-limits.md), [News and Media Literacy](../thinking/news-and-media-literacy.md), [Programming Basics](programming-basics.md)

---

## I. What AI Is

### A working definition

**Artificial intelligence** (AI) is the field of building machines that do tasks which seem to need intelligence when people do them: recognising faces, understanding speech, translating, playing games, planning routes, or writing text. There is no single agreed definition, partly because "intelligence" itself is hard to define, and partly because once a task is automated, people often stop calling it AI. Route-finding in map apps was once AI research; now it is just software.

All AI systems in use today are **narrow**: each is built or trained for particular kinds of tasks. A chess program cannot drive a car. Even large language models, which can do many tasks with text, have clear gaps, as later sections show. A machine with flexible, human-level ability across almost all tasks, often called artificial general intelligence, does not yet exist, and experts disagree about when, or whether, it will.

### Rules or learning

There are two broad ways to make a computer do something intelligent. The first is to write the **rules** by hand. In the 1970s and 1980s, **expert systems** encoded the knowledge of specialists as thousands of if-then rules, for example to suggest diagnoses of blood infections. They worked in narrow areas but were brittle: they failed when faced with cases their authors had not foreseen, and writing all the rules was slow.

The second way is **machine learning**: instead of writing rules, you give the computer many examples and let it find the patterns itself. To recognise cats, you do not describe whiskers and ears; you show it a million labelled photos. Almost all of today's AI successes come from machine learning. The advantage is that it can find patterns too complex for people to write down. The drawback is that it is hard to know exactly what it has learned.

### A short history

In 1950, Alan **Turing** asked "Can machines think?" and proposed a test: can a machine hold a conversation that people cannot tell from a human's (Turing 1950)? The term "artificial intelligence" was coined for a summer workshop at **Dartmouth** College in 1956, whose organisers expected major progress within a summer (McCarthy et al. 1955).

Progress was slower than hoped, and there were periods of disappointment and cut funding, called "AI winters", in the 1970s and late 1980s. Milestones came anyway: IBM's Deep Blue beat the world chess champion in 1997. From 2012, deep learning, powered by more data and faster graphics chips, transformed image recognition, then speech, translation and games: AlphaGo beat a world Go champion in 2016. In November 2022, ChatGPT brought large language models to the public, and it gained users faster than any consumer app before it.

---

## II. How Machines Learn

### Learning from examples

The most common form of machine learning is **supervised** learning. The system is given **training data**: many examples, each with the correct answer attached, called a **label**. For a spam filter, the examples are emails and the labels are "spam" or "not spam". For a house-price model, the examples are houses with features such as size and location, and the labels are their sale prices.

The model makes predictions, compares them with the labels, and adjusts itself to reduce its errors. After training, it is used on new examples it has never seen. The quality of the result depends heavily on the training data: too little, unrepresentative or wrongly labelled data gives a poor model, whatever the method. Other forms of learning include unsupervised learning, which finds groups and patterns without labels, and reinforcement learning, where a system learns by trial and error from rewards, as game-playing AIs do.

### Neural networks

Most modern AI uses a **neural network**: a mathematical model loosely inspired by the brain. It consists of layers of simple units. Each unit takes numbers in, multiplies them by adjustable numbers called **weights**, adds them up, and passes the result on. A network can have billions of weights.

Training adjusts the weights. The network makes a prediction, the error is measured, and a method called backpropagation works out how to change each weight slightly to reduce the error. This is repeated over millions of examples. **Deep learning** means using networks with many layers. Early layers learn simple features, such as edges in an image; later layers combine them into complex ones, such as eyes or wheels. Nobody programs these features; they emerge from training. The sister primer on neural networks explains this in detail.

### Generalising, not memorising

The goal of training is a model that works on new data, not just the examples it saw. This ability is called **generalisation**. A model can instead **overfit**: it learns the training examples, including their noise and quirks, so well that it does worse on anything new, like a student who memorises past exam answers without understanding.

To check generalisation, data is split. The model trains on one part and is tested on a separate part it has never seen. Even then, models can fail when the real world differs from the test data. A skin-cancer model trained mostly on light skin may do worse on dark skin; a model trained on last year's data may fail when habits change.

---

## III. Language Models

### Predicting the next word

A **large language model** (LLM), such as those behind ChatGPT, Claude or Gemini, is a very large neural network trained on a simple task: **predict** the next piece of text. Text is broken into a **token**, a word or part of a word, and the model learns, from trillions of tokens of books, websites and code, which token is likely to come next.

This sounds simple, but predicting text well requires capturing a great deal: grammar, facts, styles, reasoning patterns, even some knowledge of how the world works, because all of these shape what people write. To answer a question, the model generates a reply one token at a time, each time choosing a likely next token given everything before it. This is why the same question can get slightly different answers.

### From predictor to assistant

A model trained only to predict text is not yet a helpful assistant. It might continue your question with more questions. Several stages turn it into one.

```mermaid
flowchart LR
  D["Huge text collection:<br/>books, web, code"] --> P["Pre-training:<br/>learn to predict<br/>the next token"]
  P --> F["Fine-tuning:<br/>learn from examples<br/>of good answers"]
  F --> H["Learning from<br/>human feedback:<br/>people rate answers"]
  H --> A["Assistant:<br/>follows instructions,<br/>refuses some requests"]
  A --> T["Testing and<br/>safety checks"]
```

**Pre-training** on huge amounts of text gives the model its broad knowledge and skills. **Fine-tuning** on examples of good conversations teaches it to answer as an assistant. Learning from **human feedback**, in which people rate or compare answers and the model is trained toward the preferred ones, shapes it to be more helpful, honest and harmless (Ouyang et al. 2022). Newer models are also trained to reason step by step before answering, which improves their results on maths and logic problems.

---

## IV. Strengths and Limits

### What AI does well and badly

AI's abilities are uneven. It can be superhuman at some tasks and fail at others a child finds easy, a pattern noted by Hans Moravec in the 1980s.

| Typical **strengths** | Typical **weaknesses** |
|---|---|
| Finding patterns in huge amounts of data | Being reliably correct; errors can be confident |
| Fluent writing, summarising and translating | Knowing what it does not know |
| Speed and scale: millions of tasks a day | Very new situations unlike its training data |
| Recognising images and speech | Physical tasks in messy real environments (robots) |
| Writing and explaining code | Long, multi-step plans without checks |
| Games with clear rules | Explaining exactly why it gave an answer |

Abilities change fast, so any list dates quickly. The Stanford AI Index reported that on several hard new tests introduced in 2023, top models' scores rose by tens of percentage points within a year (Maslej et al. 2025).

### Hallucination

Language models sometimes produce false statements that sound confident and plausible: invented facts, quotes, references or events. This is called **hallucination**. It happens because the model generates likely-sounding text, and a false statement can be just as fluent as a true one.

In 2023, lawyers in New York submitted a court filing citing six court cases that did not exist; they had been invented by a chatbot. The judge fined the lawyers (Mata v. Avianca 2023). Models connected to search or documents hallucinate less, and newer models hallucinate less than older ones, but the problem has not been solved. Important facts from an AI should be checked against reliable sources.

### Bias

AI learns from data made by people, so it can learn their **bias** too. If past hiring data favoured men, a model trained on it may learn to favour men. In 2018, a study of commercial face-analysis systems found error rates for identifying gender of up to about 35% for darker-skinned women, compared with under 1% for lighter-skinned men, because the training data contained far fewer dark-skinned faces (Buolamwini & Gebru 2018).

Bias can enter through unrepresentative data, labels that reflect past discrimination, or the choice of what the model is asked to predict. Developers test for and reduce bias, but it requires deliberate effort. When AI is used for decisions about loans, jobs, policing or health, bias can cause real harm at scale.

### Does it understand?

Do language models really **understand** what they say, or only imitate understanding? Researchers disagree. Some argue that predicting text so well requires building internal models of the world; studies of models' inner workings find structures that track concepts and relationships. Others argue that models manipulate patterns in text without grounding in real experience, and point to their strange errors as evidence.

Whether AI is or could be **conscious**, having experiences or feelings, is a deeper question. Current models are not designed to have experiences, and there is no accepted test for consciousness. Fluent, emotional-sounding text is not evidence of feelings: a model can produce it by learning how people write about feelings. Most experts urge caution both ways: do not assume AI has human-like inner life, and do not assume such questions can never matter.

---

## V. Uses and Risks

### What AI is used for

AI is now built into many everyday tools: search, translation, voice assistants, photo editing, spam filters, fraud detection, recommendations and navigation. In medicine, AI helps read X-rays, scans and eye images, and in some studies matches specialists on specific tasks.

One of the most striking scientific uses is **AlphaFold**, a system from Google DeepMind that predicts the 3D shape of proteins from their sequence of amino acids, a problem biologists had worked on for fifty years (Jumper et al. 2021). It has predicted structures for over 200 million proteins, and its creators shared the 2024 Nobel Prize in Chemistry. AI is also used to design materials, forecast weather and help write software.

### Risks

AI brings real risks, some present now and some debated for the future. Generated text, images and video make cheap misinformation easier. A **deepfake**, a realistic fake video or voice, can be used for fraud or to smear people. AI is likely to change many jobs: some tasks will be automated, new ones created, and the effects on wages and employment are uncertain. AI can also be misused for cyberattacks, scams and surveillance.

Looking ahead, many researchers worry about keeping increasingly capable AI systems under human control and pursuing goals that people actually intend, the problem of **alignment**. If systems become able to act on their own in the world, mistakes in their goals could be serious. Governments, companies and researchers are working on testing, rules and safety research, but there is wide disagreement about how large these risks are and how fast they will arrive.

### Why progress has been fast

Much recent progress has come from scale: more data, larger models and far more **compute**, the computing power used for training. The training compute of leading AI models has grown about four to five times each year since 2010 (Sevilla et al. 2022).

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#2563eb"
---
xychart-beta
  title "Training compute of notable AI models (log10 of operations, approximate)"
  x-axis ["2012 AlexNet", "2015 ResNet", "2018 BERT", "2020 GPT-3", "2023 GPT-4", "2024 frontier"]
  y-axis "log10(operations)" 16 --> 27
  line [17.7, 19.0, 20.5, 23.5, 25.3, 25.7]
```

Each step of 1 on this chart means ten times more compute. Better methods and better data have mattered too. Whether continued scaling will lead to artificial **general intelligence**, and how soon, is one of the most debated questions in the field. Predictions range from a few years to many decades to never.

### Using AI well

AI tools are most useful when you treat them as a fast, capable but fallible assistant. Give them clear instructions and the context they need. Use them for drafts, explanations, brainstorming, summaries and code, and then review the result.

**Verify** anything that matters: check facts, figures and references against reliable sources, especially for health, law and money. Do not paste private or confidential information into tools unless you know how it is handled. And keep your own judgement in charge: AI can help you think, but decisions and responsibility remain yours.

---

## VI. How We Know

- **Benchmarks.** Researchers test AI on standard sets of tasks and track scores over time (Maslej et al. 2025).
- **Experiments.** Controlled studies measure, for example, how AI assistance changes the speed and quality of people's work.
- **Audits.** Independent tests reveal bias and failures, as in the study of face-analysis systems (Buolamwini & Gebru 2018).
- **Interpretability research.** Scientists study the inner workings of neural networks to learn what they represent.
- **Limits.** Benchmarks can be "taught to", results change quickly, and companies do not disclose all details of their models.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "AI is programmed with rules for every situation." | Modern AI mostly learns patterns from data; nobody writes its rules. |
| "If an AI says it confidently, it's true." | Language models can state false things fluently (hallucination). |
| "AI is neutral because it's a machine." | It can learn biases from its training data. |
| "AI already thinks like a person." | It has very uneven abilities, and whether it understands is debated. |
| "AI looks things up in a database to answer." | A language model generates text from patterns learned in training, unless connected to search. |
| "AI is either useless hype or about to do everything." | It is very capable at some tasks and unreliable at others. |

---

## VIII. Open Questions

- **General intelligence.** Will scaling and new methods lead to human-level AI, and when?
- **Understanding.** What, if anything, do language models understand?
- **Work.** How will AI change jobs, wages and the skills people need?
- **Safety and control.** How can increasingly capable AI be kept reliable, honest and aligned with human goals?
- **Rules.** How should governments regulate AI without blocking its benefits?

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz technology.what-ai-is` to record how you did and schedule reviews.

1. [explain] What is the difference between a rule-based expert system and machine learning?
   <details><summary>Answer</summary>

   An expert system follows rules written by people. Machine learning finds patterns itself from many examples.
   </details>

2. [recall] What do training data and labels mean in supervised learning?
   <details><summary>Answer</summary>

   Training data are examples; labels are the correct answers attached to them, which the model learns to predict.
   </details>

3. [explain] What is overfitting?
   <details><summary>Answer</summary>

   Learning the training examples, including their quirks, so closely that the model does worse on new data.
   </details>

4. [explain] What task is a large language model trained on, and why does it need so much knowledge to do it well?
   <details><summary>Answer</summary>

   Predicting the next token. Predicting text well requires capturing grammar, facts, style and reasoning patterns that shape what people write.
   </details>

5. [recall] What turns a pre-trained text predictor into an assistant?
   <details><summary>Answer</summary>

   Fine-tuning on examples of good answers and training from human feedback on which answers are better.
   </details>

6. [explain] Why do language models hallucinate?
   <details><summary>Answer</summary>

   They generate likely-sounding text, and false statements can be as fluent as true ones.
   </details>

7. [misconception] "AI can't be biased because it's a machine." What is wrong?
   <details><summary>Answer</summary>

   It learns from human-made data and can learn the biases in it, as face-analysis systems did.
   </details>

8. [apply] An AI gives you three references for a medical claim. What should you do?
   <details><summary>Answer</summary>

   Check that each reference exists and says what is claimed, using reliable sources, before relying on it.
   </details>

---

## Key References

- **Russell, S., & Norvig, P.** *Artificial Intelligence: A Modern Approach*, 4th ed. Pearson, 2021.
- **Touretzky, D., Gardner-McCune, C., Martin, F., & Seehorn, D.** "Envisioning AI for K-12: What Should Every Child Know about AI?" *Proceedings of the AAAI Conference on Artificial Intelligence* 33, 2019. https://doi.org/10.1609/aaai.v33i01.33019795
- **Maslej, N., et al.** *The AI Index 2025 Annual Report.* Stanford Institute for Human-Centered AI, 2025. https://hai.stanford.edu/ai-index/2025-ai-index-report
- **Turing, A. M.** "Computing Machinery and Intelligence." *Mind* 59, 1950. https://doi.org/10.1093/mind/LIX.236.433
- **McCarthy, J., Minsky, M. L., Rochester, N., & Shannon, C. E.** "A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence." 1955.
- **Ouyang, L., et al.** "Training Language Models to Follow Instructions with Human Feedback." *Advances in Neural Information Processing Systems* 35, 2022. https://arxiv.org/abs/2203.02155
- **Buolamwini, J., & Gebru, T.** "Gender Shades: Intersectional Accuracy Disparities in Commercial Gender Classification." *Proceedings of Machine Learning Research* 81, 2018. https://proceedings.mlr.press/v81/buolamwini18a.html
- **Jumper, J., et al.** "Highly Accurate Protein Structure Prediction with AlphaFold." *Nature* 596, 2021. https://doi.org/10.1038/s41586-021-03819-2
- **Sevilla, J., et al.** "Compute Trends Across Three Eras of Machine Learning." *2022 International Joint Conference on Neural Networks*, 2022. https://arxiv.org/abs/2202.05924
- ***Mata v. Avianca, Inc.***, No. 22-cv-1461 (S.D.N.Y. June 22, 2023).
- **Epoch AI.** "Data on Notable AI Models." 2024. https://epoch.ai/data/notable-ai-models

---

## Glossary

| Term | Definition |
|------|------------|
| **Artificial intelligence** | Building machines that do tasks which seem to need intelligence. |
| **Narrow AI** | AI built or trained for particular kinds of tasks. |
| **Expert systems** | Programs that encode specialists' knowledge as hand-written rules. |
| **Machine learning** | Getting computers to find patterns from examples instead of rules. |
| **Supervised learning** | Learning from examples labelled with correct answers. |
| **Training data** | The examples a model learns from. |
| **Label** | The correct answer attached to a training example. |
| **Neural network** | A model of layers of simple units with adjustable weights. |
| **Weights** | The adjustable numbers in a neural network that training sets. |
| **Deep learning** | Machine learning with neural networks of many layers. |
| **Overfit** | To learn training examples so closely that new data is handled badly. |
| **Large language model** | A very large neural network trained to predict text. |
| **Token** | A word or part of a word, the unit a language model works with. |
| **Pre-training** | The first stage of training, on huge amounts of text. |
| **Fine-tuning** | Further training on targeted examples. |
| **Hallucination** | A confident but false statement made by an AI model. |
| **Bias** | Systematic unfairness that a model can learn from data. |
| **AlphaFold** | An AI system that predicts the 3D shapes of proteins. |
| **Deepfake** | A realistic fake video, image or voice made with AI. |
| **Alignment** | Making AI systems pursue the goals people actually intend. |
| **Compute** | The computing power used to train and run models. |
