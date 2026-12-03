---
type: concept-primer
title: "Pretraining and Scaling Laws"
status: review
node: ai-foundations.pretraining-and-scaling
written: 2026-11-25
reviews: []
---
# Pretraining and Scaling Laws

Shortly after OpenAI began training GPT-4, before the run had produced any partial results, its engineers predicted the finished model's final loss, its error rate at predicting a held-out collection of code. They made the forecast from much smaller models trained with at most one ten-thousandth of the compute, and the finished model landed on the predicted line. That is possible because of two discoveries this primer explains. The first is that a language model learns almost everything it knows from one absurdly simple exercise, guessing the next piece of text, repeated over trillions of words. The second is that how well it plays this guessing game improves smoothly and predictably as you add parameters, data, and computing power, following patterns called **scaling laws**. Those laws decided how much money labs spent, how big they built their models, and how much of the internet they fed them.

Sister primers: [Transformers and Attention](transformers-and-attention.md), [Post-Training: From Predictor to Assistant](post-training-and-alignment.md)

---

## I. The Task: Guess the Next Token

**Pretraining** is the first and by far the most expensive stage of building a language model. The model is shown text, one **token** at a time (a token is a word or piece of a word; a common English word is usually one token), and at each position it must output a probability for every possible next token. Then it is shown the token that actually came next, and its billions of internal numbers, its **parameters**, are nudged slightly so that next time it would have given the right answer a bit more probability. That is the whole objective. Nothing else is taught directly: no grammar rules, no fact tables, no logic.

### Why it needs no human labels

Most machine learning needs people to label examples ("this photo is a cat"). Next-token prediction does not: every sentence ever written already contains its own answers. Hide the last word of "The capital of France is Paris" and you have a question with a known answer. This is called **self-supervised learning**, and it is why pretraining can use essentially all the text a lab can collect.

### Scoring the guesses: the loss

The model's score is its **loss**, which researchers usually measure as **cross-entropy**. In words: for each position, look at the probability the model gave to the token that actually came next, and count how surprised it was. A confident correct guess (probability near 1) costs almost nothing; a token the model thought nearly impossible costs a lot. Average that surprise over many tokens and you have the loss. Lower is better. Every scaling law in this primer is a statement about how this one number falls.

### An old idea at a new scale

The guessing game is not new. In 1951 Claude Shannon, the founder of information theory, published "Prediction and Entropy of Printed English," in which a person guessed a passage one letter at a time and was told the right letter after each miss. In his sample, the subject guessed 89 of 129 letters (69%) correctly, with most misses at the starts of words, where the thought could branch. Shannon used such experiments to estimate how predictable, and therefore how compressible, English is.

What changed is scale. OpenAI's GPT-3 (Brown et al., 2020) was trained on 300 billion tokens. Meta's Llama 3 models, released in 2024, were trained on about 15 trillion. Alibaba's Qwen3 technical report (May 2025) describes about 36 trillion tokens across 119 languages and dialects. For a rough sense of scale: a person reading 250 words a minute, eight hours a day, every day for 60 years, would get through about 2.6 billion words. Fifteen trillion tokens is thousands of such reading lifetimes.

---

## II. Why Such a Simple Task Teaches So Much

### The argument: good prediction requires modeling what produced the text

Consider what it takes to predict the next token well in different kinds of documents:

- *"The keys to the cabinet ___"*: to prefer "are" over "is," the model must track that the subject is "keys," not "cabinet." That is grammar.
- *"The Treaty of Versailles was signed in ___"*: the best guess is a year, and the right year. That is factual knowledge.
- *"17 + 26 = ___"*: memorizing every sum is hopeless; computing it is cheaper. That is a procedure.
- *"Anna hid the letter in the drawer while Ben was out. When Ben came back, he looked for it in the ___"*: the right answer depends on what Ben believes, not where the letter is. That is a model of a character's mind.
- In a page of Python code, the next token depends on which variables exist and what the function is supposed to do.

The argument, then, is that the training text was produced by people thinking about a world, and the most efficient way to reduce prediction error across trillions of tokens is to learn compact versions of the regularities that produced it: grammar, facts, arithmetic, how arguments and stories hang together.

This is an **argument, not a proof**. It says such knowledge *helps* prediction; it does not guarantee a model finds it rather than a pile of shallow shortcuts. Whether models learn something like understanding, or very sophisticated pattern-matching, is one of the field's live debates. What can be checked is evidence about what particular models actually learn.

### Prediction is compression

There is a precise version of the argument. Since Shannon's work it has been known that any predictor can be turned into a compressor and vice versa: a method called arithmetic coding stores each symbol using about as many bits as the predictor's surprise at it. Confident, correct predictions cost few bits; surprises cost many. So a model's loss *is* the size of the text when compressed with that model as the guide. Lowering the loss means finding more of the structure in the text, which is exactly what compression is.

In 2023 Grégoire Delétang and colleagues at Google DeepMind ("Language Modeling Is Compression," ICLR 2024) tested this directly. Chinchilla 70B, trained mostly on text, compressed samples of ImageNet images to 43.4% of their raw size and LibriSpeech audio to 16.4%, beating the image format PNG (58.5%) and the audio format FLAC (30.3%). There is a large catch, which the authors state: these figures do not count the size of the model itself. Counting the 70 billion parameters as part of the compressed file, the "compressor" is vastly larger than the 1-gigabyte datasets it compressed. The result shows that text prediction picked up general-purpose pattern-finding, not that language models are practical file compressors.

### The evidence: what models are found to contain

- **An internal board.** In 2023 Kenneth Li and colleagues ("Emergent World Representations," ICLR 2023) trained a small GPT-style model only on lists of moves from the board game Othello. It was never shown a board or told the rules, yet it learned to propose legal moves. Small classifiers trained on its internal activations could read off the state of every square with high accuracy (simple linear read-outs worked poorly; slightly more complex ones worked well). When the researchers edited those internal activations to represent a different board, the model's predicted moves changed to fit the edited board. Next-token prediction alone produced an internal model of the game's state.
- **Verbatim memory, too.** In 2021 Nicholas Carlini and colleagues ("Extracting Training Data from Large Language Models," USENIX Security) pulled hundreds of verbatim training sequences out of GPT-2, including one person's name, address, email, and phone number, some of which appeared in only one training document. Models generalize *and* memorize; both reduce loss.
- **Smooth improvement.** Section VI shows that loss falls predictably as models grow. That is consistent with the compression argument but does not by itself say what is learned.

The fair summary: next-token prediction demonstrably produces internal structure that tracks the world behind the text (in Othello's case, cleanly), alongside rote memorization. How far that structure goes in large models is studied by interpretability research (see [Inside the Model: Interpretability](interpretability.md)) and remains contested.

---

## III. The Data: Where Trillions of Tokens Come From

### Common Crawl

Most pretraining text starts as web pages, and most open web data comes from **Common Crawl**, a nonprofit founded in 2007 by Gil Elbaz that has crawled the web since 2008 and gives its archives away. As of November 2026 its site reports an archive of more than 10 petabytes, with crawls published roughly monthly; its November 2026 crawl held about 2.2 billion pages.

Raw crawl data is mostly not good training text: navigation menus, cookie banners, spam, machine-generated pages, near-identical copies, and text in hundreds of languages. GPT-3's paper shows the scale of the cleanup. OpenAI started from 41 monthly Common Crawl shards covering 2016 to 2019, 45 terabytes of compressed plain text, and kept 570 gigabytes after filtering, about 1% of the starting volume.

### The mix

Labs do not sample sources in proportion to their size. GPT-3's published mix (Brown et al., 2020) upweighted the sources OpenAI judged higher quality:

| Source | Tokens available | Share of training | Times seen in 300B-token run |
|--------|------------------|-------------------|------------------------------|
| Common Crawl (filtered) | 410 billion | 60% | 0.44 |
| WebText2 (pages linked from Reddit posts with at least 3 karma) | 19 billion | 22% | 2.9 |
| Books1 | 12 billion | 8% | 1.9 |
| Books2 | 55 billion | 8% | 0.43 |
| English Wikipedia | 3 billion | 3% | 3.4 |

Wikipedia was seen more than three times; most of the filtered crawl was never seen at all. Later models added much more **code**: Meta reported that Llama 3's pretraining data contained four times as much code as Llama 2's, and over 5% high-quality non-English text covering more than 30 languages.

### The pipeline

A typical modern pipeline, as documented for open datasets like FineWeb (Section IV), runs in stages:

1. **Text extraction** from raw HTML, dropping page furniture.
2. **Language identification**, keeping the languages wanted.
3. **Quality filtering**: rules (drop pages with too little text, too many repeated lines, no sentence punctuation) and, increasingly, a small model trained to score pages.
4. **Deduplication**: finding exact and near-duplicate documents and removing extra copies.
5. **Safety and privacy filtering**: blocklists of adult sites, removal of email addresses and similar personal data.
6. **Decontamination**: removing copies of benchmark test questions, so that evaluations measure ability rather than recall. GPT-3's authors reported that a bug in their decontamination filter left some overlaps in place and that retraining was too expensive, so they analyzed the damage instead.

### Why deduplication matters

The web repeats itself. In 2022 Katherine Lee and colleagues at Google ("Deduplicating Training Data Makes Language Models Better," ACL 2022) found a single 61-word boilerplate passage about wedding design repeated 61,036 times in the training set of C4, a widely used cleaned web dataset, and 61 times in its validation set. Models trained on standard datasets emitted memorized training text in over 1% of their unprompted output. After deduplication, models emitted memorized text about ten times less often and reached the same or better accuracy in fewer training steps. Duplicates waste compute, encourage memorization, and leak test questions into training.

---

## IV. Data Quality: Not All Tokens Are Equal

### FineWeb: careful filtering beats raw volume

In 2024 Guilherme Penedo and colleagues at Hugging Face published FineWeb ("The FineWeb Datasets: Decanting the Web for the Finest Text Data at Scale," NeurIPS 2024), a 15-trillion-token English dataset built from 96 Common Crawl snapshots, with every design choice tested by training small models and comparing benchmark scores.

Two findings stand out.

- **More deduplication was not always better.** Deduplicating across all 96 snapshots at once made results *worse*. Investigating, the team found that in an old 2013 crawl, the 10% of data that survived global deduplication was lower quality (more ads, keyword lists, and badly formatted text) than the 90% removed. Deduplicating each snapshot separately worked better. Data decisions are empirical; intuitions fail.
- **Educational filtering helps a lot.** The team had Llama-3-70B-Instruct rate a sample of pages for educational value, trained a small classifier on those ratings, and used it to select **FineWeb-Edu**, 1.3 trillion tokens. A 1.71-billion-parameter model trained on 350 billion tokens of FineWeb-Edu scored 37% on the MMLU exam benchmark versus 33% on FineWeb, and 57% versus 46% on the ARC science-question benchmark. On MMLU, FineWeb-Edu matched the final score of another open dataset using almost ten times fewer tokens.

### "Textbooks Are All You Need"

In 2023 Suriya Gunasekar and colleagues at Microsoft Research pushed quality to an extreme for one narrow task, writing short Python functions. Their model, phi-1, had 1.3 billion parameters and was trained for 4 days on 8 A100 GPUs. Its pretraining data was under 7 billion tokens: about 6 billion tokens of web code selected by a classifier for "textbook quality," plus under 1 billion tokens of synthetic Python textbooks written by GPT-3.5, seen roughly 8 times over. After a small fine-tuning set of synthetic exercises, phi-1 scored 50.6% on HumanEval, a standard code benchmark, beating many models more than ten times its size trained on far more data.

The scope matters: this is one domain, measured on benchmarks of short, self-contained functions, using a model whose synthetic data came from a stronger model. It shows that data quality can substitute for a great deal of scale in a narrow skill. It does not show that small, carefully fed models match large ones across the board.

---

## V. Compute: Counting the Work

### FLOPs

Training cost is measured in **FLOPs**, floating-point operations: individual multiplications and additions of decimal numbers. A widely used rule of thumb, from Jared Kaplan and colleagues at OpenAI (2020), estimates training compute as:

**training FLOPs ≈ 6 × (number of parameters) × (number of training tokens)**

In words: for each token the model reads, each parameter takes part in about two operations on the way forward (making the prediction) and about four on the way back (working out how to adjust). Two worked checks:

- **GPT-3**: 6 × 175 billion parameters × 300 billion tokens ≈ 3.1 × 10²³ FLOPs, matching the 3.14 × 10²³ OpenAI reported.
- **Chinchilla**: 6 × 70 billion × 1.4 trillion ≈ 5.9 × 10²³ FLOPs, the same budget as DeepMind's earlier 280-billion-parameter Gopher (5.76 × 10²³), which is exactly the comparison Section VII is about.

### GPU-hours and what they mean

The work runs on thousands of graphics processing units (GPUs) in parallel, so practical cost is reported in **GPU-hours**: one GPU running for one hour.

| Model (developer, date) | Parameters | Training tokens | Reported compute | Source |
|-------------------------|-----------|-----------------|------------------|--------|
| GPT-3 (OpenAI, 2020) | 175 billion | 300 billion | 3.14 × 10²³ FLOPs | Brown et al., 2020 |
| Chinchilla (DeepMind, 2022) | 70 billion | 1.4 trillion | ≈ 5.8 × 10²³ FLOPs (same as Gopher) | Hoffmann et al., 2022 |
| Llama 3.1 8B (Meta, July 2024) | 8 billion | ~15 trillion | 1.46 million H100 GPU-hours | Meta model card |
| Llama 3.1 405B (Meta, July 2024) | 405 billion | 15.6 trillion | 3.8 × 10²⁵ FLOPs; 30.84 million H100 GPU-hours; up to 16,000 GPUs | Llama 3 Herd paper; model card |
| DeepSeek-V3 (DeepSeek, Dec 2024) | 671 billion total, 37 billion active per token | 14.8 trillion | 2.788 million H800 GPU-hours | DeepSeek-V3 report |

To get a feel for the numbers: 30.84 million GPU-hours is about 3,500 GPU-years. Meta said its most efficient setup achieved over 400 trillion FLOPs per second per GPU on 16,000 GPUs. At that rate, 3.8 × 10²⁵ FLOPs takes 3.8 × 10²⁵ ÷ (16,000 × 4 × 10¹⁴) ≈ 6 million seconds, about 70 days of the whole cluster running flat out. That is a rough estimate; real runs lose time to failures. Meta reported 419 unexpected interruptions during one 54-day stretch of Llama 3 405B's pretraining, about 78% of them attributed to confirmed or suspected hardware problems.

### Reading cost figures carefully

DeepSeek-V3 uses a **mixture-of-experts** design, in which only a fraction of the parameters (37 billion of 671 billion) work on any given token, so its compute per token is far lower than its total size suggests. Its report converts 2.788 million GPU-hours into $5.576 million by *assuming* a rental price of $2 per GPU-hour, and states that the figure covers only the final training run, excluding "the costs associated with prior research and ablation experiments on architectures, algorithms, or data." It is not the cost of building the model, and it does not include buying the hardware.

For closed models, the honest answer is usually "not disclosed." OpenAI's GPT-4 report (2023) states that it "contains no further details about the architecture (including model size), hardware, training compute, dataset construction, training method, or similar." Figures circulating for such models are estimates or leaks, not published facts.

---

## VI. Scaling Laws: Loss Falls Predictably

### Kaplan et al. (2020)

In January 2020 Jared Kaplan, Sam McCandlish, and colleagues at OpenAI published "Scaling Laws for Neural Language Models." They trained many transformer models, from 768 to 1.5 billion parameters (not counting the word-embedding tables), on 22 million to 23 billion tokens of web text, and found that test loss followed simple **power laws** in three quantities: the number of parameters, the amount of data, and the training compute, with some trends spanning more than seven orders of magnitude.

A power law means that every time you *multiply* the input by a fixed factor, the loss is multiplied by a fixed factor too. Kaplan's fits said that doubling the number of parameters (with enough data) multiplies the loss by about 0.95, a 5% improvement. Ten times more parameters gives about a 16% lower loss. Plotted with both axes on logarithmic scales (where each step is a factor of ten), these relationships are straight lines, which is what makes them extrapolable.

Three features of these laws shape everything that followed:

- **Diminishing but reliable returns.** Each constant improvement costs a constant *multiple* of resources. The curve never jumps, and it never flattens abruptly within the measured range.
- **The bottleneck rules.** Loss follows the power law in whichever resource is scarce. A huge model starved of data stops improving; so does a small model drowning in it.
- **Shape matters less than size.** Within a wide range, how the parameters were arranged (more layers versus wider layers) mattered little compared with how many there were.

### Kaplan's allocation advice

Kaplan's paper also answered a budgeting question: given more compute, should you build a bigger model or train on more data? Its fits said to put most of it into size. As the Chinchilla authors later summarized it, a tenfold increase in compute should go to a model about 5.5 times larger trained on only about 1.8 times more data, and compute-efficient training meant "training very large models on a relatively modest amount of data and stopping significantly before convergence." GPT-3, published four months later, cited this analysis: OpenAI trained its 175-billion-parameter model on 300 billion tokens. As the Chinchilla paper later noted, most of the largest models that followed were also trained on roughly 300 billion tokens.

### Prediction in practice

Scaling laws turned model building into something closer to engineering. Labs train a family of small models, fit the curve, and extrapolate before committing to a large run. The GPT-4 report describes fitting a power law (plus a floor representing irreducible unpredictability) to models trained with at most 10,000 times less compute and accurately predicting the big model's final loss on held-out code. Meta's Llama 3 paper describes fitting its own scaling laws on runs between 6 × 10¹⁸ and 10²² FLOPs to choose the 405-billion-parameter size for its 3.8 × 10²⁵ FLOP budget.

What scaling laws predict is *loss*. Translating loss into specific abilities (passing an exam, writing working code) is harder; Meta's paper lists it as a major challenge and used a separate second step to map loss onto benchmark accuracy. Section IX returns to this gap.

---

## VII. Chinchilla: Rebalancing Model and Data

### The finding

In March 2022 Jordan Hoffmann, Sebastian Borgeaud, Arthur Mensch, and colleagues at DeepMind published "Training Compute-Optimal Large Language Models." They trained over 400 models, from 70 million to over 16 billion parameters, on 5 to 500 billion tokens, and estimated the best split of a fixed compute budget three different ways. All three agreed, and they disagreed with Kaplan: **model size and training tokens should grow in equal proportion.** Double the model, double the data.

By that standard, the large models of the day were badly undertrained. To test it, DeepMind took the compute budget of its own Gopher (280 billion parameters, 300 billion tokens) and spent it on **Chinchilla**: 70 billion parameters trained on 1.4 trillion tokens. Same compute, a model four times smaller, four times more data. Chinchilla outperformed Gopher, GPT-3, and the 530-billion-parameter Megatron-Turing NLG across a wide range of evaluations, reaching 67.5% on MMLU, more than 7 points above Gopher. Being smaller, it was also cheaper to run.

### "About 20 tokens per parameter"

Chinchilla's 1.4 trillion tokens for 70 billion parameters works out to 20 tokens per parameter, and the paper's tables imply similar ratios across sizes (for example, a 175-billion-parameter model would need about 4.2 trillion tokens). "Twenty tokens per parameter" became the field's shorthand for **compute-optimal** training. It is a rule of thumb derived from the paper, not a law of nature: the exact ratio depends on data, tokenizer, and architecture.

The finding has been re-examined. In 2024 Tamay Besiroglu and colleagues at Epoch AI reconstructed the data behind one of DeepMind's three methods and found problems with its fit, including implausibly narrow uncertainty ranges. Their corrected fit, however, came out close to 20 tokens per parameter, in line with DeepMind's other two methods and Chinchilla's actual training.

### Why Kaplan's answer differed

DeepMind's paper offered its own explanation: Kaplan's team trained every model on the same fixed number of tokens with the same learning-rate schedule (the plan for how big each adjustment step is over the run), and read off losses partway through. A model stopped early in a schedule designed for a longer run looks worse than one trained with a schedule matched to its length, which made extra data look less valuable than it is. DeepMind also noted that most of Kaplan's models were small, many under 100 million parameters.

Two 2024 papers that re-ran the comparison point to other causes:

- **Tim Pearce and Jinyeop Song** ("Reconciling Kaplan and Chinchilla Scaling Laws") attributed much of the gap to Kaplan counting only non-embedding parameters while working at small scale, where the embedding tables are a large share of the model.
- **Tomer Porian and colleagues** ("Resolving Discrepancies in Compute-Optimal Scaling of Language Models," NeurIPS 2024) reproduced Kaplan's result and traced it to three factors: the compute cost of the model's final layer, the length of the warm-up period at the start of training, and optimizer settings that should change with scale. Correcting them reproduced Chinchilla's law. Contrary to DeepMind's hypothesis, they found careful learning-rate decay was *not* essential.

The settled part is the conclusion: for compute-optimal training, grow parameters and data together. Which methodological choices mattered most is still discussed. The episode is a lesson in how a fitted law depends on measurement choices that look like details.

---

## VIII. Beyond Chinchilla: Overtraining for Cheaper Inference

### Optimal for whom?

"Compute-optimal" answers a narrow question: for a fixed training budget, which model has the lowest loss? It ignores what happens after training. Every time a model answers a question (**inference**), the computation is roughly proportional to its parameter count. A model that will serve billions of requests can be worth training far longer than Chinchilla's ratio, if that lets it be smaller for the same quality.

Nikhil Sardana, Jacob Portes, Sasha Doubov, and Jonathan Frankle at Databricks MosaicML formalized this ("Beyond Chinchilla-Optimal," ICML 2024). Folding inference into the cost, they found that developers expecting large demand (around a billion requests) should train smaller models on more data than Chinchilla recommends. In their experiments, quality kept improving as they pushed tokens per parameter to extreme ratios, up to 10,000 for a 150-million-parameter model, with no plateau, though each further gain took exponentially more tokens.

### Llama 3: a small model on an enormous diet

Meta's announcement of Llama 3 (April 2024) put it plainly: "while the Chinchilla-optimal amount of training compute for an 8B parameter model corresponds to ~200B tokens, we found that model performance continues to improve even after the model is trained on two orders of magnitude more data. Both our 8B and 70B parameter models continued to improve log-linearly after we trained them on up to 15T tokens." Larger models could reach the same performance with less training compute, Meta noted, "but smaller models are generally preferred because they are much more efficient during inference." The later Llama 3 paper says the same: the 405-billion-parameter flagship was sized to be roughly compute-optimal, while the smaller models were deliberately trained "for much longer than is compute-optimal."

| Model | Tokens per parameter | Relative to Chinchilla's ~20 |
|-------|---------------------|------------------------------|
| Gopher 280B (2021) | ~1 | Undertrained |
| GPT-3 175B (2020) | ~1.7 | Undertrained |
| Chinchilla 70B (2022) | 20 | Compute-optimal by design |
| Llama 3.1 405B (2024) | ~39 | Roughly compute-optimal by Meta's own fits |
| Llama 3 70B (2024) | ~210 | About 10× past |
| Llama 3 8B (2024) | ~1,900 | Nearly 100× past |

**Overtraining** here is not a mistake. It means deliberately spending extra training compute once to save inference compute every time the model is used. It also eats data much faster, which leads to the data wall (Section X).

---

## IX. Emergent Abilities: Sudden Leaps or Measurement Artifacts?

If loss falls smoothly, do abilities also grow smoothly? This is a genuine, unresolved debate.

### The case for emergence

In 2022 Jason Wei and fifteen co-authors from Google Research, Stanford, the University of North Carolina, and DeepMind ("Emergent Abilities of Large Language Models," *Transactions on Machine Learning Research*) collected examples of what they defined as **emergent abilities**: "An ability is emergent if it is not present in smaller models but is present in larger models." On a test of three-digit addition and subtraction and two-digit multiplication, GPT-3 and Google's LaMDA scored near zero across several orders of magnitude of training compute, then jumped well above chance: GPT-3 at about 2 × 10²² training FLOPs (13 billion parameters), LaMDA at 10²³ FLOPs (68 billion parameters). If abilities can appear suddenly, scaling laws for loss cannot tell you what a bigger model will be able to do.

Wei and colleagues also checked their own claim. For six emergent tasks, the models' cross-entropy loss on the correct answers kept improving even at sizes where accuracy sat at chance, meaning the metric was hiding gradual progress. But they argued this did not explain why accuracy rose when it did, or let anyone predict the threshold.

### The "mirage" critique

In 2023 Rylan Schaeffer, Brando Miranda, and Sanmi Koyejo at Stanford ("Are Emergent Abilities of Large Language Models a Mirage?", a NeurIPS 2023 Outstanding Paper) proposed that many claimed leaps come from the researcher's choice of metric. Their core point is simple arithmetic. Suppose an answer is 10 tokens long and is scored only if every token is right (**exact match**). If the model gets each token right with probability *p*, independently, it gets the whole answer right with probability *p* multiplied by itself 10 times:

| Per-token accuracy | Chance all 10 tokens are right |
|--------------------|-------------------------------|
| 50% | 0.1% |
| 70% | 2.8% |
| 80% | 10.7% |
| 90% | 34.9% |
| 95% | 59.9% |
| 99% | 90.4% |

A model whose per-token skill improves steadily looks like it does nothing for a long time and then suddenly "gets it." Schaeffer and colleagues found that over 92% of the emergent abilities claimed on the BIG-Bench benchmark appeared under just two all-or-nothing metrics: exact match and multiple-choice grade. Switching to metrics that give partial credit, such as how many tokens were wrong, turned the jumps into smooth curves. They also manufactured "emergence" in vision models by choosing metrics. Their paper is careful about its scope: "nothing in this paper should be interpreted as claiming that large language models cannot display emergent abilities."

### The reply

The critique did not end the debate. In 2024 Zhengxiao Du and colleagues at Zhipu AI and Tsinghua University ("Understanding Emergent Abilities of Language Models from the Loss Perspective," NeurIPS 2024) tracked performance against pretraining loss instead of model size. On some tasks performance improved smoothly from the start. On others, including MMLU and the grade-school math benchmark GSM8K, performance stayed at chance until pretraining loss fell below a threshold (about 2.2 in their setup), and this threshold persisted when they used continuous metrics like the probability assigned to the right answer.

### Where this leaves us

Both sides agree on some things: loss improves smoothly; all-or-nothing metrics can make gradual progress look sudden; and predicting *which* abilities a bigger model will have remains much harder than predicting its loss. They disagree on whether, once measurement artifacts are removed, real thresholds remain. Treat "emergence" as a contested description, not an established law.

---

## X. The Data Wall and Synthetic Data

### Running out of human text

Overtraining and Chinchilla's ratio both demand more data. In a 2024 ICML paper, Pablo Villalobos and colleagues at Epoch AI ("Will We Run Out of Data? Limits of LLM Scaling Based on Human-Generated Data") estimated the effective stock of public, human-written text good enough for training at about 300 trillion tokens (90% confidence interval: 100 trillion to 1,000 trillion), allowing for reuse. If dataset sizes kept growing at their historical pace, models would be trained on datasets about that size sometime between 2026 and 2032 (their 80% interval), with a median of 2028, or earlier if models are heavily overtrained. As of November 2026 we are inside that window. Because frontier labs do not disclose their dataset sizes, whether any of them has hit this **data wall** cannot be checked from public sources.

The estimate itself had already moved once: Epoch's 2022 version projected high-quality text running out around 2024. It grew partly because carefully filtered web data turned out to train models as well as curated corpora, and partly because of the next finding.

### Responses

- **Repeat the data.** Niklas Muennighoff and colleagues ("Scaling Data-Constrained Language Models," NeurIPS 2023) trained over 400 models and found that, for a fixed compute budget, up to about four passes (**epochs**) over the same data gave negligible differences in loss compared with all-new data. For example, an 8.7-billion-parameter model trained for four epochs on 44 billion unique tokens ended with only 0.5% higher loss than one trained once on 178 billion. Beyond that, the value of repetition fell off and eventually reached zero.
- **Find new sources.** Qwen3's report describes running a vision model over large volumes of PDF documents to extract text, adding "trillions" of tokens.
- **Generate data.** Synthetic data, text written by existing models, has become a standard ingredient. Qwen3's team used earlier Qwen models to write trillions of tokens of textbooks, question-and-answer pairs, and code. Microsoft's phi-4 report (December 2024) says synthetic data "constitutes the bulk of the training data" for its 14-billion-parameter model; in the published mix, synthetic data made up 40% of training tokens and rewritten web pages another 15%. The same report notes a limit: in its tests, models trained without web data did well on reasoning benchmarks but noticeably worse on TriviaQA, a test of factual recall. Synthetic data can teach skills; facts have to come from somewhere.

### Model collapse, and its scope

In July 2024 Ilia Shumailov and colleagues ("AI Models Collapse When Trained on Recursively Generated Data," *Nature*) studied what happens when each generation of model is trained on the output of the previous one. They defined **model collapse** as a degenerative process in which models progressively forget the true distribution of the data: first the **tails** (rare events and unusual content) disappear, and eventually the output converges on a narrow, low-variety imitation. They demonstrated it in simple statistical models and in a small language model (Meta's 125-million-parameter OPT, fine-tuned repeatedly on text generated by its predecessor). Errors compound because each generation samples imperfectly from the last, and rare things are the first to be missed.

The scope is as important as the result:

- The experiments mostly **replaced** each generation's data with synthetic data. When the language-model experiment kept a random 10% of the original human data in every generation, degradation was minor.
- In 2024 Matthias Gerstgrasser, Rylan Schaeffer, and colleagues ("Is Model Collapse Inevitable?") showed that when synthetic data **accumulates** alongside the original real data rather than replacing it, test error stays bounded no matter how many generations pass, in both experiments and a mathematical analysis.
- The language-model experiment fine-tuned a small model; it did not pretrain frontier models from scratch.

The warning that stands: training *indiscriminately* on model output, without keeping real human data, loses information, especially about the rare cases. It is not a demonstration that any synthetic data poisons a model. Shumailov and colleagues draw a practical conclusion: as more of the web is machine-written, genuine human-generated data becomes more valuable.

---

## XI. What a Base Model Is Like

A model fresh from pretraining is called a **base model**. It is not a chatbot. It is a document continuer: given some text, it produces what would plausibly come next in the kind of document that text looks like.

That has consequences. Given *"Q: What is the capital of France?"*, a base model may answer, but a list of quiz questions is also a plausible continuation, so it may write more questions instead. Given *"Write a poem about the sea,"* it might write a poem, or continue as if the line came from a list of writing prompts. It will continue a hateful screed as readily as a recipe, because both exist on the web. Nothing in the objective rewards being helpful, truthful, or safe.

Long Ouyang and colleagues at OpenAI described the gap in their 2022 InstructGPT paper: the objective of predicting "the next token on a webpage from the internet—is different from the objective 'follow the user's instructions helpfully and safely.'" Their labelers preferred answers from a 1.3-billion-parameter model fine-tuned on human demonstrations and feedback over answers from the 175-billion-parameter base GPT-3, even when GPT-3 was given a few examples to steer it. That fine-tuning is the subject of [Post-Training: From Predictor to Assistant](post-training-and-alignment.md).

### Using a base model anyway

Base models can do a lot if you work with their nature. The GPT-3 paper (Brown et al., 2020) popularized **few-shot prompting**: put a few worked examples in the input, followed by a new case, and the model continues the pattern, with no retraining. The general recipe is to write the beginning of a document in which the output you want is the natural next thing, for example a page that already contains two finished examples and the heading of a third.

Base models also have virtues that post-training can erode. OpenAI's GPT-4 report shows that the pretrained model was highly **calibrated** on a subset of MMLU (the confidence it assigned to an answer generally matched how often such answers were right), and that "the post-training hurts calibration significantly." Pretraining builds the knowledge and skills; post-training shapes how they are presented.

---

## XII. How We Know

- **The pretraining recipe is documented in public papers and reports**: GPT-3 (Brown et al., 2020), Chinchilla (Hoffmann et al., 2022), Llama 3 (Meta, 2024), DeepSeek-V3 (2024), Qwen3 (2025), and open datasets like FineWeb (Penedo et al., 2024) that publish their full pipelines and ablation models.
- **Power-law scaling of loss** was measured by Kaplan et al. (2020) across more than seven orders of magnitude, and has been used predictively since: GPT-4's final loss was forecast from runs with up to 10,000 times less compute (OpenAI, 2023), and Meta chose Llama 3 405B's size from fitted laws (2024).
- **Compute-optimal allocation** was established by Hoffmann et al. (2022) with over 400 training runs and three independent methods, confirmed by Chinchilla beating the four-times-larger Gopher on equal compute, and examined by later replications (Besiroglu et al., 2024; Pearce and Song, 2024; Porian et al., 2024).
- **Data quality effects** come from controlled ablations: the same model size and token budget trained on differently filtered data (FineWeb, 2024; Lee et al., 2022 on deduplication; Gunasekar et al., 2023 on textbook-quality data).
- **Overtraining** is supported by experiments up to 10,000 tokens per parameter (Sardana et al., 2024) and by Meta's report that Llama 3 8B and 70B kept improving out to 15 trillion tokens.
- **What prediction teaches** is evidenced by probing and intervention studies (Li et al., 2023 on Othello), compression experiments (Delétang et al., 2023), and extraction attacks showing memorization (Carlini et al., 2021).
- **The emergence debate** rests on reanalyses of the same benchmark data with different metrics (Wei et al., 2022; Schaeffer et al., 2023; Du et al., 2024).
- **Model collapse** is demonstrated in controlled recursive-training experiments (Shumailov et al., 2024), with its limits mapped by experiments that keep or accumulate real data (Gerstgrasser et al., 2024).

What we mostly *cannot* know is the recipe for frontier closed models, whose developers do not publish parameter counts, data, or compute.

---

## XIII. Common Misconceptions

| Misconception | What's actually true |
|---------------|----------------------|
| A language model stores its training text and looks answers up. | Llama 3 8B's 8 billion parameters, at 16 bits each, take about 16 gigabytes, while the roughly 15 trillion tokens it trained on amount to tens of terabytes of text; it cannot hold a copy. It learns compressed regularities. It does memorize some passages verbatim, especially duplicated ones (Carlini et al., 2021; Lee et al., 2022), but most knowledge is not stored as retrievable copies. |
| Next-token prediction can only teach a model about words. | To predict text well, a model benefits from modeling what the text describes. A model trained only on Othello move lists built an internal map of the board, and a text-trained model compressed images and audio better than PNG and FLAC (ignoring the model's own size). |
| Bigger models are always better. | At a fixed compute budget, size must be balanced with data. Chinchilla (70 billion parameters) beat Gopher (280 billion) on the same compute by training on four times more tokens. |
| "Chinchilla-optimal" is the best way to train any model. | It minimizes *training* compute for a given loss. If a model will be used heavily, training a smaller model far longer is cheaper overall; Llama 3 8B was trained nearly 100 times past the Chinchilla ratio and kept improving. |
| Scaling laws predict when a model will gain a particular skill. | They predict loss. Mapping loss onto specific abilities is harder and requires extra steps; whether some abilities appear at genuine thresholds is debated. |
| More data always helps, whatever its quality. | Filtering and deduplication change results at fixed size and budget: FineWeb-Edu matched another dataset's MMLU score with almost ten times fewer tokens, and deduplication cut memorized output tenfold without hurting accuracy. |
| Emergent abilities have been proven, or have been debunked. | Neither. Many claimed jumps shrink or vanish under partial-credit metrics (Schaeffer et al., 2023), but some thresholds in pretraining loss persist under continuous metrics (Du et al., 2024). |
| Any AI-generated text in training causes model collapse. | Collapse was shown when each generation's data was replaced by its predecessor's output. Keeping 10% real data made degradation minor, and accumulating real and synthetic data kept error bounded. Labs deliberately use curated synthetic data. |
| DeepSeek-V3 cost about $5.6 million to build. | That figure is 2.788 million GPU-hours of the final training run priced at an assumed $2 per hour. DeepSeek's report says it excludes prior research and ablation experiments, and it does not include buying hardware. |
| A base model is just a weaker chatbot. | It is a different kind of system: a document continuer that may ignore instructions but can hold broad knowledge and, in GPT-4's case, was better calibrated than the post-trained version. |

---

## XIV. Open Questions

- **What does prediction really build?** Small, clean settings like Othello show internal world models. Whether large models trained on messy human text build comparably faithful models of the world, or a patchwork of heuristics, is contested and is a central question for interpretability research.
- **Why power laws?** The laws are empirical fits. There is no settled theory of why loss falls as a power law, why the exponents take the values they do, or where the trends must eventually bend.
- **Predicting abilities, not just loss.** Labs can forecast loss well. Forecasting which concrete capabilities, including dangerous ones, a larger model will have remains unreliable, and the emergence debate is partly a debate about whether that is even possible.
- **How far can synthetic data go?** Synthetic data already makes up much of some models' training mixes. Whether models can keep improving mostly on machine-generated text, and how to avoid losing rare knowledge in the process, is unresolved.
- **Has the data wall arrived?** Epoch AI's projection window opened in 2026. With dataset sizes undisclosed for frontier models, the public cannot yet tell whether labs are constrained by human text, or how much repetition, new sources, and synthetic data have pushed the limit back.
- **Which data matters?** It is still hard to say which documents taught a model which ability, or how much benchmark scores are inflated by test questions that slipped into training despite decontamination.

---

## Check Your Understanding

Answer each question before opening its answer. Run `bun run learn -- quiz ai-foundations.pretraining-and-scaling` to record how you did and schedule reviews.

1. [recall] What is the pretraining objective of a language model, and why does it not require human-labeled examples?
   <details><summary>Answer</summary>

   At each position in a text, the model outputs a probability for every possible next token, is shown the token that actually came next, and has its parameters nudged so it would give that token more probability. The loss is its average surprise at the true tokens. No human labels are needed because every piece of text already contains its own answers: the next token is right there. This is self-supervised learning, which is why pretraining can use essentially all the text a lab can collect.
   </details>

2. [explain] Chinchilla had a quarter of Gopher's parameters but used the same training compute. Why did it perform better?
   <details><summary>Answer</summary>

   Hoffmann et al. (2022) found that for a fixed compute budget, model size and training tokens should grow in equal proportion, and that models like Gopher (280 billion parameters, 300 billion tokens) were badly undertrained. Chinchilla spent the same budget on a 70-billion-parameter model trained on 1.4 trillion tokens, about 20 tokens per parameter. Better-balanced use of the same compute produced lower loss and better benchmark results, and the smaller model was also cheaper to run.
   </details>

3. [explain] Meta said the Chinchilla-optimal training set for an 8-billion-parameter model is about 200 billion tokens, yet trained Llama 3 8B on about 15 trillion. Why was that a sensible choice rather than a waste?
   <details><summary>Answer</summary>

   Chinchilla-optimal minimizes training compute for a given loss and ignores what happens afterward. Inference cost grows with parameter count, and a widely used model answers enormous numbers of requests. Training a small model far past the Chinchilla ratio costs extra compute once but gives a model that is cheaper every time it runs. Meta reported that the 8B model kept improving log-linearly out to 15 trillion tokens, and Sardana et al. found quality still improving at up to 10,000 tokens per parameter, so the extra data was buying real quality.
   </details>

4. [misconception] A friend says: "Emergent abilities prove that language models suddenly acquire new skills once they pass a critical size." What is wrong with stating it this way?
   <details><summary>Answer</summary>

   It states one side of a live debate as settled. Wei et al. (2022) documented abilities that jumped from chance to well above chance at some scale. Schaeffer, Miranda, and Koyejo (2023) showed that many such jumps appear only under all-or-nothing metrics like exact match, where steady per-token improvement looks sudden; over 92% of claimed BIG-Bench emergent abilities used two such metrics, and partial-credit metrics made most curves smooth. Du et al. (2024) replied that some thresholds in pretraining loss persist even under continuous metrics. Loss improves smoothly; whether real thresholds remain for some abilities is unresolved.
   </details>

5. [misconception] Someone argues that because of model collapse, any AI-generated text in a training set will degrade future models. What does the evidence actually show?
   <details><summary>Answer</summary>

   Shumailov et al. (2024) showed collapse, the loss of rare "tail" content and eventually of variety, when each generation was trained on its predecessor's output in place of the original data, in simple models and a small fine-tuned language model. Keeping a random 10% of the original human data each generation made degradation minor, and Gerstgrasser et al. (2024) showed that accumulating synthetic data alongside real data keeps error bounded. The real warning is against indiscriminately replacing human data with model output, not against any synthetic data; labs deliberately use curated synthetic data, though phi-4's tests suggest it teaches skills better than facts.
   </details>

6. [apply] A lab has a training budget of 1.2 × 10²² FLOPs. Proposal A trains a 40-billion-parameter model on 50 billion tokens; proposal B trains a 10-billion-parameter model on 200 billion tokens. Check that both fit the budget, say which one Chinchilla's results favor, and say which direction you would move if the model will serve billions of requests.
   <details><summary>Answer</summary>

   Using training FLOPs ≈ 6 × parameters × tokens: A is 6 × 40 billion × 50 billion = 1.2 × 10²², and B is 6 × 10 billion × 200 billion = 1.2 × 10²², so both fit. A trains on only 1.25 tokens per parameter, undertrained in the way GPT-3 and Gopher were; B trains on 20 tokens per parameter, Chinchilla's compute-optimal ratio, so B should reach lower loss. If the model will be used heavily, move further toward a smaller model trained on even more tokens (overtraining, as with Llama 3 8B), accepting a slightly worse loss per training FLOP in exchange for cheaper inference on every request, provided enough good data exists.
   </details>

7. [apply] A team tests three sizes of a small model on translating paragraphs, scoring an answer as correct only if the whole 25-word output exactly matches the reference translation. All three score near 0%, and the team concludes translation ability is absent and will only appear at a much larger size. What would you check before accepting that conclusion, and why?
   <details><summary>Answer</summary>

   The metric is all-or-nothing over a long output, exactly the setup Schaeffer et al. analyzed. If each word is right with probability *p*, the whole answer is right with probability *p* multiplied by itself 25 times: about 7% at 90% per-word accuracy and under 0.5% at 80%. Steady progress can therefore hide behind near-zero scores. Check a partial-credit measure, such as the fraction of words correct, or the model's loss (probability) on the reference translation; Wei et al. found loss improving on emergent tasks even while accuracy sat at chance. If the continuous measure is improving across the three sizes, the "absence" is a measurement artifact. If it stays flat too, that would be consistent with a genuine threshold of the kind Du et al. reported, so the check can go either way.
   </details>

8. [apply] You have access only to a base model, with no post-training, and want it to write a polite reply declining a customer's refund request. Why might simply typing "Write a polite reply declining this refund request" fail, and how would you set up the input instead?
   <details><summary>Answer</summary>

   A base model is a document continuer trained to produce whatever plausibly comes next on a web page, not to follow instructions; an instruction line might be continued as more instructions, a forum discussion, or anything else that plausibly follows such text. Instead, write the beginning of a document in which the reply you want is the natural next thing: for example, a page of customer-service examples showing two complete request-and-polite-reply pairs, followed by the new request and the start of its reply. This is few-shot prompting, as popularized by the GPT-3 paper: the model continues the pattern without any retraining.
   </details>

---

## Key References

- **Kaplan, J., McCandlish, S., Henighan, T., et al.** "Scaling Laws for Neural Language Models." OpenAI, 2020. arXiv:2001.08361. https://arxiv.org/abs/2001.08361
- **Hoffmann, J., Borgeaud, S., Mensch, A., et al.** "Training Compute-Optimal Large Language Models." DeepMind; *NeurIPS*, 2022. arXiv:2203.15556. https://arxiv.org/abs/2203.15556
- **Brown, T. B., Mann, B., Ryder, N., et al.** "Language Models are Few-Shot Learners." OpenAI; *NeurIPS*, 2020. arXiv:2005.14165. The GPT-3 paper: data mix, compute, and few-shot prompting. https://arxiv.org/abs/2005.14165
- **Shannon, C. E.** "Prediction and Entropy of Printed English." *Bell System Technical Journal* 30(1), 50–64, 1951. https://doi.org/10.1002/j.1538-7305.1951.tb01366.x
- **Penedo, G., Kydlíček, H., Ben Allal, L., et al.** "The FineWeb Datasets: Decanting the Web for the Finest Text Data at Scale." Hugging Face; *NeurIPS Datasets and Benchmarks*, 2024. arXiv:2406.17557. https://arxiv.org/abs/2406.17557
- **Gunasekar, S., Zhang, Y., Aneja, J., et al.** "Textbooks Are All You Need." Microsoft Research, 2023. arXiv:2306.11644. https://arxiv.org/abs/2306.11644
- **Lee, K., Ippolito, D., Nystrom, A., et al.** "Deduplicating Training Data Makes Language Models Better." *ACL*, 2022. https://aclanthology.org/2022.acl-long.577/
- **Llama Team, Meta.** "The Llama 3 Herd of Models," 2024. arXiv:2407.21783. https://arxiv.org/abs/2407.21783 — and Meta, "Introducing Meta Llama 3," April 18, 2024. https://ai.meta.com/blog/meta-llama-3/
- **Sardana, N., Portes, J., Doubov, S. & Frankle, J.** "Beyond Chinchilla-Optimal: Accounting for Inference in Language Model Scaling Laws." *ICML*, 2024. arXiv:2401.00448. https://arxiv.org/abs/2401.00448
- **Besiroglu, T., Erdil, E., Barnett, M. & You, J.** "Chinchilla Scaling: A Replication Attempt." Epoch AI, 2024. arXiv:2404.10102. https://arxiv.org/abs/2404.10102
- **Pearce, T. & Song, J.** "Reconciling Kaplan and Chinchilla Scaling Laws," 2024. arXiv:2406.12907. https://arxiv.org/abs/2406.12907
- **Porian, T., et al.** "Resolving Discrepancies in Compute-Optimal Scaling of Language Models." *NeurIPS*, 2024. arXiv:2406.19146. https://arxiv.org/abs/2406.19146
- **Wei, J., Tay, Y., Bommasani, R., et al.** "Emergent Abilities of Large Language Models." *Transactions on Machine Learning Research*, 2022. arXiv:2206.07682. https://arxiv.org/abs/2206.07682
- **Schaeffer, R., Miranda, B. & Koyejo, S.** "Are Emergent Abilities of Large Language Models a Mirage?" *NeurIPS*, 2023. arXiv:2304.15004. https://arxiv.org/abs/2304.15004
- **Du, Z., Zeng, A., Dong, Y. & Tang, J.** "Understanding Emergent Abilities of Language Models from the Loss Perspective." *NeurIPS*, 2024. arXiv:2403.15796. https://arxiv.org/abs/2403.15796
- **Villalobos, P., Ho, A., Sevilla, J., et al.** "Position: Will We Run Out of Data? Limits of LLM Scaling Based on Human-Generated Data." Epoch AI; *ICML*, 2024. arXiv:2211.04325. https://arxiv.org/abs/2211.04325
- **Muennighoff, N., Rush, A. M., Barak, B., et al.** "Scaling Data-Constrained Language Models." *NeurIPS*, 2023. arXiv:2305.16264. https://arxiv.org/abs/2305.16264
- **Shumailov, I., Shumaylov, Z., Zhao, Y., Papernot, N., Anderson, R. & Gal, Y.** "AI Models Collapse When Trained on Recursively Generated Data." *Nature* 631, 755–759, 2024. https://doi.org/10.1038/s41586-024-07566-y
- **Gerstgrasser, M., Schaeffer, R., Dey, A., et al.** "Is Model Collapse Inevitable? Breaking the Curse of Recursion by Accumulating Real and Synthetic Data," 2024. arXiv:2404.01413. https://arxiv.org/abs/2404.01413
- **Delétang, G., Ruoss, A., Duquenne, P.-A., et al.** "Language Modeling Is Compression." Google DeepMind; *ICLR*, 2024. arXiv:2309.10668. https://arxiv.org/abs/2309.10668
- **Li, K., Hopkins, A. K., Bau, D., Viégas, F., Pfister, H. & Wattenberg, M.** "Emergent World Representations: Exploring a Sequence Model Trained on a Synthetic Task." *ICLR*, 2023. arXiv:2210.13382. https://arxiv.org/abs/2210.13382
- **Carlini, N., Tramèr, F., Wallace, E., et al.** "Extracting Training Data from Large Language Models." *USENIX Security*, 2021. https://www.usenix.org/conference/usenixsecurity21/presentation/carlini-extracting
- **Ouyang, L., Wu, J., Jiang, X., et al.** "Training Language Models to Follow Instructions with Human Feedback." OpenAI; *NeurIPS*, 2022. arXiv:2203.02155. https://arxiv.org/abs/2203.02155
- **OpenAI.** "GPT-4 Technical Report," 2023. arXiv:2303.08774. https://arxiv.org/abs/2303.08774
- **DeepSeek-AI.** "DeepSeek-V3 Technical Report," December 2024. arXiv:2412.19437. https://arxiv.org/abs/2412.19437
- **Abdin, M., et al. (Microsoft Research).** "Phi-4 Technical Report," December 2024. arXiv:2412.08905. https://arxiv.org/abs/2412.08905
- **Qwen Team.** "Qwen3 Technical Report," May 2025. arXiv:2505.09388. https://arxiv.org/abs/2505.09388
- **Common Crawl.** "About." Archive size and crawl statistics, accessed November 2026. https://commoncrawl.org/about

---

## Glossary

| Term | Definition |
|------|------------|
| **Token** | The unit of text a model reads and predicts: a word or piece of a word. |
| **Parameter** | One of the billions of adjustable numbers inside a model, tuned during training. |
| **Pretraining** | The first, largest training stage, in which a model learns to predict the next token over a huge text corpus. |
| **Self-supervised learning** | Training in which the answers come from the data itself (the next token), so no human labels are needed. |
| **Loss (cross-entropy)** | The model's average surprise at the tokens that actually came next; lower means better prediction. |
| **Base model** | A model after pretraining but before post-training; it continues documents rather than following instructions. |
| **Common Crawl** | A nonprofit that crawls the web roughly monthly and freely publishes the archives, the main source of open web training text. |
| **Deduplication** | Removing exact and near-duplicate text from training data to save compute, reduce memorization, and keep test questions out of training. |
| **Quality filtering** | Removing low-value text using rules or a classifier model trained to score documents. |
| **Decontamination** | Removing copies of benchmark test questions from training data so evaluations measure ability rather than recall. |
| **Synthetic data** | Training text written by existing models rather than people. |
| **Epoch** | One full pass over a dataset during training. |
| **FLOP** | One floating-point operation (a multiplication or addition of decimal numbers); training compute is counted in FLOPs. |
| **GPU-hour** | One graphics processor running for one hour; a practical unit of training cost. |
| **Inference** | Running a trained model to produce outputs; its cost per token grows with the number of parameters used. |
| **Mixture of experts** | A design in which only some of a model's parameters are used for each token, lowering compute per token relative to total size. |
| **Scaling law** | An empirical formula describing how loss changes with parameters, data, or compute. |
| **Power law** | A relationship in which multiplying the input by a fixed factor multiplies the output by a fixed factor; a straight line on log–log axes. |
| **Compute-optimal** | The split between model size and training data that gives the lowest loss for a fixed training budget; about 20 tokens per parameter by Chinchilla's results. |
| **Overtraining** | Training a model on far more tokens than compute-optimal, to get a smaller model that is cheaper to run. |
| **Emergent ability** | In Wei et al.'s definition, an ability not present in smaller models but present in larger ones; whether such jumps are real or metric artifacts is debated. |
| **Exact match** | An all-or-nothing metric that scores an answer only if every token matches the reference. |
| **Data wall** | The projected point at which training datasets reach the size of the available stock of usable human-written public text. |
| **Model collapse** | Progressive loss of information, starting with rare cases, when models are trained recursively on earlier models' output without enough real data. |
| **Few-shot prompting** | Steering a model by putting a few worked examples in its input, so the desired output is the natural continuation. |
