---
type: concept-primer
title: "Inference: From Probabilities to Text"
status: review
node: ai-foundations.inference-and-sampling
written: 2026-11-25
reviews: []
---
# Inference: From Probabilities to Text

In September 2025, researchers at Thinking Machines Lab asked an open-weight language model the same question, "Tell me about Richard Feynman," 1,000 times, with temperature set to 0, the setting that is supposed to make a model give the same answer every time. They got 80 different answers. Every run agreed word for word for the first 102 tokens. Then, at the 103rd, 992 runs wrote that Feynman was born in "Queens, New York" and 8 wrote "New York City," and from there the texts drifted apart. Nothing random was supposed to happen. The puzzle has a precise answer, and it exposes how text generation actually works. A language model does not write sentences. At each step it outputs a probability for every possible next piece of text; a separate procedure picks one piece, feeds it back in, and asks again. Everything you notice when you use a model — its variety or monotony, its speed, its price, its "memory," and its inconsistency — comes from that loop and from the machinery built to run it fast on shared hardware.

Sister primers: [Transformers and Attention](transformers-and-attention.md), [Reasoning Models and Test-Time Compute](reasoning-models.md)

---

## I. What Comes Out of a Model: A Probability for Every Token

A language model reads and writes **tokens**: whole words, pieces of words, punctuation marks, or spaces, depending on how common they are. The model's **vocabulary** is the fixed list of tokens it knows. GPT-2, which OpenAI described in 2019, had 50,257 tokens; Meta's Llama 3.1 family (2024) has 128,256.

Give the model some text, and it runs that text through its layers (the [Transformers and Attention](transformers-and-attention.md) primer explains what happens inside). What comes out the other end is not a word. It is a list of numbers, one per token in the vocabulary, called **logits**. A logit is a raw score: higher means "more likely to come next," but the scores are not yet probabilities. They can be negative and they don't add up to anything in particular.

### Softmax: turning scores into probabilities

The scores are converted into probabilities by a function called **softmax**. In words: raise the number *e* (about 2.718) to the power of each score, which makes every score positive and stretches the gaps between them, then divide each result by the total so that they add up to 100%.

A made-up example with a toy three-token vocabulary, continuing the prompt "My favorite thing to drink in the morning is":

| Next token | Logit | e^logit | Probability |
|------------|-------|---------|-------------|
| " coffee" | 3 | 20.1 | 66.5% |
| " tea" | 2 | 7.4 | 24.5% |
| " water" | 1 | 2.7 | 9.0% |

Two things matter here. First, a one-point difference in score becomes almost a threefold difference in probability, because of the exponent. Second, the model's output is the whole distribution. It does not say "coffee"; it says "coffee 66.5%, tea 24.5%, water 9.0%." A real model does this over its entire vocabulary at every step, so even after the most likely few tokens, tens of thousands of others each get a sliver of probability.

The model was trained to produce exactly this: during pretraining it saw enormous amounts of text and was adjusted, over and over, to assign high probability to the token that actually came next. Choosing what to *do* with the distribution is a separate job, called **decoding**, and it is not part of the model at all.

---

## II. Generation Is a Loop

To produce more than one token, the system runs a loop:

1. Feed the text so far (the **context**) into the model.
2. Get a probability distribution over the next token.
3. Choose one token from it, by a decoding rule (Section III).
4. Append that token to the context.
5. Repeat, until the model produces a special end-of-sequence token, the output hits a length limit, or a designated stop string appears.

This is called **autoregressive** generation: "auto" because the model's own outputs become its inputs. Three consequences follow, and the rest of this primer keeps returning to them.

- **Every choice is permanent.** Once a token is appended, the model treats it as given, exactly as if a person had typed it. A standard model has no built-in way to go back and revise an earlier token. (Reasoning models work around this by writing out a long scratchpad before answering; that is the subject of the [Reasoning Models and Test-Time Compute](reasoning-models.md) primer.)
- **Small differences compound.** If two runs differ in a single token, everything after it is computed from a different context. That is why the Feynman runs, identical for 102 tokens, went on to diverge into 80 distinct texts. DeepMind researchers made the same observation in 2023: "a single token deviating due to numerics could result in two sequences diverging wildly."
- **Output is sequential.** The model cannot compute token 50 until it has chosen token 49. That one fact explains most of the speed and cost behavior in Sections VIII through X.

---

## III. Choosing the Next Token: Decoding Strategies

### Greedy decoding

The simplest rule is to always take the most likely token. This is **greedy decoding**. It needs no randomness: given the same distribution, it makes the same choice every time. A related method, **beam search**, keeps several candidate continuations in parallel and picks the sequence with the highest overall probability; it was long the standard for translation.

### Pure sampling

The opposite rule is to pick a token at random, in proportion to its probability: "coffee" 66.5% of the time, "tea" 24.5%, "water" 9%. This produces variety, but it has a hidden problem. In a real vocabulary of 100,000 tokens, most tokens are individually very unlikely, but together these thousands of long shots can hold a meaningful share of the probability. Sample enough steps, and you will eventually draw one of them, and from then on the model is continuing a text that has already gone strange. In their 2019 experiments, Ari Holtzman and colleagues found that sampling from GPT-2's full distribution produced incoherent text; in one example it invented the word "umidauda," apparently a species of bird.

Practical decoding sits between these extremes. Three controls, usually combined, shape the distribution before a token is drawn.

### Temperature

**Temperature** rescales the logits before softmax: every score is divided by the temperature *T*. In words: a temperature below 1 makes the gaps between scores bigger, so the favorite gets even more of the probability; a temperature above 1 shrinks the gaps, spreading probability toward the long shots. As temperature approaches 0, all the probability piles onto the top token, so inference engines treat temperature 0 as greedy decoding.

The same three logits from Section I at different temperatures:

| Temperature | " coffee" | " tea" | " water" | Character |
|-------------|-----------|--------|----------|-----------|
| 0 (greedy) | 100% | 0% | 0% | Always the favorite |
| 0.5 | 86.7% | 11.7% | 1.6% | Sharper, more predictable |
| 1.0 | 66.5% | 24.5% | 9.0% | The model's own distribution |
| 2.0 | 50.6% | 30.7% | 18.6% | Flatter, more surprising |

Temperature changes *how* the model chooses among options it already rates, not what it knows. Raising it cannot surface an answer the model scored near zero; it only makes the model more willing to take its second and third choices, and eventually its hundredth.

### Top-k sampling

**Top-k** sampling keeps only the *k* most likely tokens, throws away the rest, rescales the survivors so they add up to 100%, and samples from those. Angela Fan, Mike Lewis, and Yann Dauphin at Facebook AI Research used it with *k* = 10 for story generation in 2018, reporting that it worked much better than beam search, which "tends to produce common phrases and repetitive text."

The weakness is that *k* is fixed. Sometimes the model is confident: after "The Eiffel Tower is in," almost all the probability sits on one token, and a *k* of 10 lets in nine bad options. Sometimes it is not: after "My favorite word is," hundreds of continuations are reasonable, and *k* = 10 cuts off most of them.

### Top-p (nucleus) sampling

**Top-p**, or **nucleus**, sampling fixes this by cutting by probability mass instead of by count. Sort the tokens from most to least likely, and keep the smallest set whose probabilities add up to at least *p* (say 0.9). Rescale and sample from that set, the "nucleus." When the model is confident, the nucleus might be one or two tokens; when it is uncertain, it might be hundreds. Holtzman, Jan Buys, Li Du, Maxwell Forbes, and Yejin Choi (University of Washington and the Allen Institute for AI) proposed it in "The Curious Case of Neural Text Degeneration," posted in April 2019 and published at ICLR 2020. They argued that a model's distribution has an "unreliable tail" that should be cut off during generation, and that nucleus sampling produced text closest to human writing on the measures they tested.

Implementations commonly apply temperature first, then the top-k or top-p cut, then sample. Most APIs expose some of these knobs, but not always all of them. As of November 2026, Anthropic's API reference marks `temperature` and `top_p` as deprecated: it states that models released after Claude Opus 4.6 accept only the default temperature of 1.0 and reject other values.

### Constraining the output

One more decoding tool matters for engineering: **constrained decoding**, where the engine sets the probability of any token that would break a required format (for example, valid JSON matching a schema) to zero before choosing. It guarantees the *shape* of the output, not its content. The engineering side is covered in [Model Selection and Routing](../agent-systems/model-selection-and-routing.md).

---

## IV. Why Greedy Text Degenerates

You might expect the most probable text to be the best text. For open-ended writing, it isn't, and the way it fails is distinctive.

Holtzman and colleagues generated 5,000 passages with GPT-2 Large and compared decoding methods. Maximization-based decoding, such as greedy decoding and beam search, led in their words to text that is "bland, incoherent, or gets stuck in repetitive loops." Their Figure 1 shows beam search on GPT-2 Large repeating the same phrase again and again. Pure sampling went the other way, into gibberish. They also measured that sampling with temperatures below 0.9 "severely" increased repetition within the first 200 tokens.

Two findings explain the pattern.

- **Human text is not maximally probable.** When the researchers scored real human text with the model, its per-token probability jumped around: people regularly choose words the model rated as less likely but more informative. Text built by always taking the top choice stays in a high-probability zone that human writing rarely occupies for long.
- **Repetition reinforces itself.** Holtzman's team found that the probability of a repeated phrase *increases* with each repetition, "creating a positive feedback loop," for the vast majority of phrases they tested. In 2022, Jin Xu and colleagues (Tsinghua University and Apple) measured this more carefully and called it the **self-reinforcement effect**: the more times a sentence already appears in the context, the more likely the model is to produce it again. Even a single earlier occurrence raised the probability of repeating it in over 90% of their test cases, although consecutive repeated sentences make up only about 0.02% of the human-written Wikitext-103 corpus.

Put these together with greedy decoding, and a loop is almost inevitable: once a phrase repeats, it becomes more probable; greedy decoding always takes the most probable option; so it repeats again.

*Why* models behave this way is less settled. Xu and colleagues proposed that models learn a cheap shortcut of copying patterns from their context. An older hypothesis, which Marc'Aurelio Ranzato and colleagues at Facebook named **exposure bias** in 2015, points to training: a model learns to predict the next token only after real human text, never after its own imperfect output, so at generation time it meets inputs unlike anything it trained on and errors pile up. These explanations are not mutually exclusive, and researchers still debate how much each contributes.

Sampling breaks the loop because a random draw sometimes takes a less probable token, escaping the attractor. Truncation (top-k or top-p) keeps that randomness from reaching into the incoherent tail.

---

## V. Why Temperature 0 Is Not Deterministic

In principle, greedy decoding is completely deterministic: same input, same scores, same choice. In practice, providers say plainly that it isn't. Anthropic's API reference states that "even with `temperature` of `0.0`, the results will not be fully deterministic." OpenAI introduced a `seed` parameter in November 2023 and describes it as "a best effort to sample deterministically," adding that "determinism is not guaranteed." A seed fixes the sequence of random numbers a sampler draws, so it can make sampling repeatable only if the scores being sampled from are repeatable; at temperature 0 nothing is drawn at all, so a seed has nothing to fix.

If greedy decoding involves no randomness, two runs can differ only if the *scores themselves* differ. Why would the same model, given the same text, compute different scores?

### The root: computer arithmetic is not quite arithmetic

Computers store numbers with a fixed number of significant digits (**floating point**), so every addition rounds. Rounding breaks a rule you learned in school: that the order of addition doesn't matter. A small illustration, keeping three significant digits:

- (1000 + 4) + 4: first 1000 + 4 = 1004, which rounds to 1000; then 1000 + 4 rounds to 1000 again. Result: **1000**.
- 1000 + (4 + 4): first 4 + 4 = 8; then 1000 + 8 = 1008, which rounds to **1010**.

Same numbers, different order, different answer. This is **floating-point non-associativity**. A model computes each logit through billions of multiplications and additions, so if the order of those additions changes, the final scores can change in their last digits.

### The real culprit: your batch-mates

A common explanation was that GPU threads finish in an unpredictable order, scrambling the order of additions. In "Defeating Nondeterminism in LLM Inference" (September 10, 2025), Horace He and colleagues at Thinking Machines Lab argued that this "concurrency + floating point" story misses the main cause. Running the same matrix multiplication on the same GPU repeatedly gives bitwise-identical results, and a model's forward pass, they showed, typically contains no operations whose order depends on which thread finishes first.

The main cause, they found, is that the computation is not **batch-invariant**. Providers serve many users' requests together in a **batch** (Section VIII explains why). The fastest way to split up the arithmetic depends on how big the batch is, so GPU code picks different strategies, and therefore different addition orders, for different batch sizes. The batch size depends on how many other people happen to be using the server at that moment. From your point of view, the other users are an uncontrolled input: your output depends on server load.

Then autoregression amplifies the tiny difference. Most of the time, the top token wins by a wide margin, and a last-digit change does nothing. But occasionally two candidates are nearly tied, as "Queens" and "New York" were at token 103, and a last-digit change flips which one wins. From that token on, the two runs have different contexts and diverge.

### The evidence

Thinking Machines tested this directly. Using `Qwen3-235B-A22B-Instruct-2507`, they sampled 1,000 completions of 1,000 tokens each at temperature 0: 80 unique completions, the most common appearing 78 times, with the first divergence at token 103. They then replaced the model's core GPU operations with batch-invariant versions that add numbers in the same order regardless of batch size. All 1,000 completions came out identical. The fix has a cost: in their test serving the smaller Qwen3-8B model on one GPU, a job that took 26 seconds with the default setup took 55 seconds with unoptimized deterministic kernels, and 42 seconds after they improved one of them.

Other things can also change outputs between runs, which Section XII collects: model updates, different hardware, and the serving tricks described below.

Consistent with the engineering primers: if your system needs a fixed *format*, use constrained decoding; if it needs identical *content* across runs, temperature 0 alone will not deliver it on a shared hosted API.

---

## VI. The Context Window: Working Memory

A model has no memory between requests. Everything it "knows" about your conversation is in the context it is given for that request. Chat applications create the illusion of memory by resending the whole conversation, plus any instructions and retrieved material, every turn.

The **context window** is the maximum number of tokens the model can handle in one request, counting both the input and the output it generates. As of November 2026, Anthropic lists a 1-million-token window for its Claude 5.5 models, and OpenAI lists 1,050,000 tokens for GPT-6.2 Astra, of which at most 922,000 can be input and 128,000 output. For comparison, Meta's Llama 3.1 models, released in July 2024, support 128,000 tokens.

### At the limit

The window is a hard boundary. A request whose input and requested output won't fit is rejected or cut off; the model cannot see beyond it. So applications that run long conversations must decide what to drop: the oldest messages, or a summary in place of the full history ("compaction"), or only the passages a search step judges relevant. Whatever is removed, the model doesn't know it is missing. It cannot tell you what it has forgotten, because from its point of view that text never existed.

### Before the limit

The window is not uniformly usable up to its edge. Three lines of evidence:

- **Lost in the middle.** In 2023, a team led by Nelson Liu at Stanford found that models answering questions from a set of documents did best when the relevant document was at the beginning or end of the context and significantly worse when it was in the middle, even for models built for long contexts (published in *Transactions of the ACL*, 2024).
- **Effective versus advertised length.** In 2024, Cheng-Ping Hsieh and colleagues at NVIDIA built the RULER benchmark, which goes beyond finding one planted fact to tasks like tracing chains of references and aggregating information. Of 17 models that all claimed windows of 32,000 tokens or more, only half kept satisfactory performance at 32,000 tokens.
- **Context rot.** In July 2025, Kelly Hong, Anton Troynikov, and Jeff Huber at Chroma tested 18 models from Anthropic, OpenAI, Google, and Alibaba on deliberately simple tasks while varying only input length. Performance degraded as inputs grew, often in uneven ways.

Why this happens is still debated. Proposed causes include how attention spreads across many tokens and biases in how models encode position. The engineering response is covered in [Context and Prompt Engineering](../agent-systems/context-and-prompt-engineering.md).

### Long context is expensive

Long contexts also cost more to compute. In a transformer, each new token is compared against every earlier token in the context, so each step of generation does more work as the context grows, and processing a long prompt from scratch costs more than proportionally more (doubling the prompt more than doubles the comparison work). Some providers price this in: as of November 2026, OpenAI charges double the input rate for GPT-6.2 models once a prompt exceeds 272,000 tokens, and Anthropic charges five times the short-prompt rate for Claude Haiku 5.5 prompts over 100,000 tokens. The biggest cost, though, is memory, which is the subject of the next section.

---

## VII. The KV Cache

Consider generating the 1,001st token of a response. The model needs to relate the new token to all 1,000 before it. Done naively, that means recomputing the model's internal state for all 1,000 earlier tokens at every step, so the work per token would keep growing and most of it would be repeated.

Inference engines avoid this with the **KV cache**. Inside each layer of a transformer, every token produces two vectors (lists of numbers), called a **key** and a **value**, that later tokens consult when deciding what to pay attention to (the [Transformers and Attention](transformers-and-attention.md) primer explains the roles of keys and values). In a language model, a token can only attend to tokens *before* it. So when a new token is added, the keys and values of all earlier tokens stay exactly the same. The engine computes them once, stores them, and at each new step computes keys and values only for the one new token, then looks up everything else from the cache.

This turns generation from "reprocess the whole text for every token" into "process one new token and consult a growing table." The price is memory.

### How big it gets

The cache holds a key and a value for every token, in every layer. Take Meta's Llama 3.1 70B, whose published configuration has 80 layers, each storing 8 key-value "heads" of 128 numbers. At 2 bytes per number, one token costs 2 (key and value) × 80 × 8 × 128 × 2 bytes = 327,680 bytes, about a third of a megabyte. A single conversation filling the model's 128,000-token window therefore needs roughly 40 GB of cache, on top of the roughly 140 GB that the model's 70 billion weights occupy at 2 bytes each. The cache grows linearly: every extra token adds the same amount.

Llama's 8 key-value heads are themselves a memory-saving design. The model has 64 attention heads, but groups of 8 share one set of keys and values. Noam Shazeer at Google proposed sharing a single key-value head across all attention heads in 2019 ("multi-query attention"), and Joshua Ainslie and colleagues at Google generalized it to groups in 2023 ("grouped-query attention"), reporting quality close to the unshared design at speed close to the fully shared one.

### Memory decides how many people one GPU can serve

A GPU's memory must hold the model's weights plus the KV cache for every conversation it is serving at once. The more memory each conversation's cache takes, the fewer conversations fit, and serving fewer conversations at once makes each one more expensive. In 2023, Woosuk Kwon and colleagues, mostly at UC Berkeley, found that earlier serving systems wasted most of this memory: because they reserved space for each request's maximum possible length in advance, only 20.4% to 38.2% of the reserved cache memory actually held token data. Their system, vLLM, borrowed the idea of **paging** from operating systems, storing the cache in small fixed-size blocks allocated as needed. It reached near-zero waste and delivered 2 to 4 times the throughput, at the same latency, of the leading systems they compared against.

---

## VIII. Prefill and Decode: Two Different Jobs

Serving a request has two phases with very different bottlenecks. Reiner Pope and colleagues at Google named and analyzed them in "Efficiently Scaling Transformer Inference" (2022).

### Prefill: reading the prompt

In the **prefill** phase, the model processes your whole prompt. Because all the prompt tokens are already known, it can process them all at once, in parallel. Each weight the GPU loads from memory gets used for thousands of tokens' worth of arithmetic, so the chip's calculators stay busy. Prefill is **compute-bound**: its speed is limited by how fast the chip can do arithmetic. Prefill builds the KV cache for the prompt and produces the first output token. The delay you notice before anything appears, the **time to first token**, is mostly prefill (plus any wait in a queue).

### Decode: writing the answer

In the **decode** phase, the model produces output tokens one at a time, each depending on the last. To produce a single token for a single conversation, the GPU must stream every one of the model's weights, plus that conversation's KV cache, from its memory into its calculators, and then do only a little arithmetic with them. The calculators spend most of their time waiting for data. Decode is **memory-bandwidth-bound**: its speed is limited by how fast data moves from memory, not by how fast the chip computes. Its speed is what you experience as **tokens per second**, the rate at which text streams in.

A back-of-the-envelope bound shows the scale. An 8-billion-parameter model stored at 2 bytes per weight is 16 GB. An NVIDIA H100 GPU (SXM version) can read its memory at about 3.35 terabytes per second. Reading 16 GB at that rate takes about 5 milliseconds, so a single conversation on that GPU can't exceed roughly 200 tokens per second, no matter how fast the chip calculates.

Pope's measurements on Google's PaLM 540B model, running on 64 TPU v4 chips, show the asymmetry directly. In a configuration tuned for low latency, processing a 2,048-token prompt took 0.29 seconds, while generating just 64 output tokens took 1.82 seconds. The chips' arithmetic units were about 43% utilized during that prefill but only 14% during decode.

### Batching: the fix, and its side effect

Because decode is limited by reading the weights, providers serve many conversations at once: one read of the weights then produces the next token for every conversation in the batch, multiplying useful work for nearly the same memory traffic. Batching is the main reason hosted inference is affordable. It is also, per Section V, the reason your output can depend on who else is using the server.

### Why output tokens cost more

As of November 2026, Anthropic's list price for Claude Opus 5.5 is $4 per million input tokens and $20 per million output tokens; OpenAI's for GPT-6.2 Astra is $8 and $40. Output costs five times as much as input on both, and some older models carry higher ratios (OpenAI's GPT-5 lists $1.25 and $10, a factor of eight). Providers don't publish their internal cost accounting, but the mechanism above is consistent with the gap: input tokens are processed in parallel during compute-efficient prefill, while each output token requires its own pass through the memory-bound decode loop and holds GPU memory for its KV cache the whole time.

The practical result: a long prompt with a short answer is dominated by time to first token, and a short prompt with a long answer is dominated by tokens per second. Total token count alone predicts neither speed nor cost.

---

## IX. Prompt Caching: Reusing the KV Cache Across Requests

The KV cache is normally thrown away when a request finishes. But many requests begin with the same text: the same system instructions, the same tool descriptions, the same long document, or the same conversation history plus one new message. Recomputing the cache for that shared beginning on every request repeats the most expensive part of prefill.

**Prompt caching** keeps the computed keys and values for a prompt's beginning (its **prefix**) and reuses them when a later request starts with exactly the same tokens. Only the new part at the end needs prefill. In 2023, In Gim and colleagues at Yale and Google described this idea in "Prompt Cache," reporting time-to-first-token reductions from 8 times on GPUs to 60 times on CPUs, without changing output accuracy.

### Why it has to be an exact prefix

Each token's keys and values depend on every token before it. Change one token near the start, and the keys and values of every token after it change too, so none of the stored cache can be used past that point. That is why caching only works for an *identical* beginning, and why the engineering rule is to put stable content first and changing content last ([Model Selection and Routing](../agent-systems/model-selection-and-routing.md) covers the economics).

### In practice

Anthropic launched prompt caching on its API on August 14, 2024. Its announcement reported that for a 100,000-token cached prompt ("chat with a book"), time to first token fell from 11.5 seconds to 2.4 seconds. OpenAI followed on October 1, 2024, applying caching automatically to prompts longer than 1,024 tokens at a 50% discount on cached input. Prices have changed since: as of November 2026, Anthropic and OpenAI bill cache hits on their current flagship models at 5% to 10% of the normal input price, Anthropic charges extra to write a prefix into its cache, and caches expire after minutes of inactivity unless a longer duration is purchased.

Prompt caching stores *intermediate computation*, not answers. The response is still generated fresh, token by token. In exact arithmetic, a cached prefix gives the same keys and values as a recomputed one; in floating point, the two paths can add numbers in different orders, which Thinking Machines identified as one more thing their batch-invariant kernels had to handle.

---

## X. Speculative Decoding: Guess Fast, Check in Parallel

Decode leaves the GPU's calculators mostly idle while it waits for memory. **Speculative decoding** puts that idle capacity to work.

The idea: a small, fast **draft model** quickly guesses the next several tokens, say four. The large **target model** then checks all four guesses in a single pass, which costs about the same as generating one token, because the expensive part (streaming the weights from memory) happens once either way. Where the target agrees with the draft, those tokens are accepted. At the first disagreement, the target substitutes its own choice and the rest of the guess is discarded. Every round produces at least one token from the target and often several.

An analogy: a junior writer drafts the next sentence; a senior editor reads it once and approves it up to the first word they would have written differently, then writes that word themselves. If the junior is usually right, the pair produces text much faster than the editor alone, and the result reads exactly as if the editor wrote it.

That last point is what makes the technique remarkable. Using a carefully designed acceptance rule (a form of rejection sampling), the output follows *exactly* the target model's probability distribution, not an approximation. The draft model affects only speed, never which text is likely to come out.

Two groups developed it independently. Yaniv Leviathan, Matan Kalman, and Yossi Matias at Google posted "Fast Inference from Transformers via Speculative Decoding" in November 2022 (published at ICML 2023), reporting 2 to 3 times faster generation on the T5-XXL model "with identical outputs." Charlie Chen and colleagues at DeepMind posted "Accelerating Large Language Model Decoding with Speculative Sampling" in February 2023, using a 4-billion-parameter draft model to speed up the 70-billion-parameter Chinchilla by 2 to 2.5 times, preserving the target's distribution "within hardware numerics."

How much it helps depends on how often the draft guesses right. Predictable text, such as boilerplate code or a document being lightly edited, lets the draft guess correctly more often than open-ended creative writing does.

---

## XI. Quantization: Smaller Numbers, Faster Reads

A model's weights are normally stored as 16-bit numbers (2 bytes each). **Quantization** stores them with fewer bits, such as 8 or 4, rounding each weight to one of a smaller set of values. Halving the bits halves the memory the weights occupy and halves the data that must be read for every decode step, so a quantized model fits on fewer GPUs and generates faster.

- In 2022, Tim Dettmers and colleagues at the University of Washington, Meta's Facebook AI Research, and Hugging Face showed with **LLM.int8()** that models with up to 175 billion parameters could run with 8-bit weights "without any performance degradation" on their benchmarks. The key was handling a small number of unusually large "outlier" values separately at 16 bits.
- Also in 2022, Elias Frantar and colleagues at IST Austria and ETH Zurich introduced **GPTQ**, which compressed 175-billion-parameter models to 3 or 4 bits per weight with small accuracy losses on their benchmarks. At 3 bits, OPT-175B fit on a single 80 GB GPU, where 16-bit execution needed five.
- Pope's PaLM measurements show the speed side: at a batch size of 64, generation took 28.5 milliseconds per token with 8-bit weights versus 36.9 with 16-bit ones.

The KV cache can be quantized as well, which shrinks the per-conversation memory from Section VII and lets more conversations share a GPU.

Quantization is not free: the rounded weights are a slightly different model, and quality losses vary by method, bit width, and task. That also means two providers serving the "same" open model at different precisions can produce different scores, and therefore different text, for the same prompt.

---

## XII. Why the Same Prompt Gives Different Answers

Pulling the threads together, here are the reasons one prompt can produce different outputs:

| Cause | What happens | Can you control it? |
|-------|-------------|---------------------|
| Sampling at temperature above 0 | Randomness is deliberately part of choosing each token | Yes: lower the temperature or use greedy decoding, where the API allows it |
| Batch-dependent arithmetic | Your batch size, set by other users' traffic, changes the order of additions and so the last digits of the scores; a near-tie flips | Not on a shared API; batch-invariant kernels fix it on your own hardware, at a speed cost |
| Hidden context | The application may add instructions, the date, retrieved documents, or memory to what the model actually sees | Partly: check what the full context really contains |
| Model or serving updates | Providers update models and infrastructure; OpenAI's `system_fingerprint` field was introduced to flag such backend changes | Pin dated model versions where offered |
| Different precision or hardware | Quantization and different chips compute slightly different scores | Use the same provider, version, and precision |

Every one of these is amplified by autoregression: a single changed token changes everything after it. Reasoning models, which write thousands of hidden tokens before answering, give these effects much more room to compound; the [Reasoning Models and Test-Time Compute](reasoning-models.md) primer picks up from here.

---

## XIII. How We Know

- **Decoding and degeneration (Holtzman et al., 2019).** Systematic comparison of beam search, greedy, pure sampling, temperature, top-k, and nucleus sampling on 5,000 GPT-2 Large passages, measuring repetition, diversity, and closeness to human text; the source of nucleus sampling.
- **Top-k sampling in practice (Fan, Lewis, and Dauphin, 2018).** Story generation with *k* = 10, reported as substantially more effective than beam search.
- **The self-reinforcement effect (Xu et al., 2022).** Controlled measurements showing that each repetition of a sentence in context raises the probability of repeating it again.
- **Nondeterminism at temperature 0 (He and Thinking Machines Lab, 2025).** 1,000 runs giving 80 distinct completions with standard kernels and 1,000 identical completions with batch-invariant kernels, with code released as the `batch_invariant_ops` library.
- **Vendor documentation.** Anthropic's API reference and OpenAI's reproducibility guide both state that identical settings do not guarantee identical outputs.
- **Prefill and decode (Pope et al., 2022).** Measurements on PaLM 540B separating compute-bound prompt processing from memory-bound generation, including the effect of 8-bit weights.
- **KV cache memory (Kwon et al., 2023).** Profiling showing 20.4% to 38.2% effective cache usage in earlier systems, and 2 to 4 times higher throughput with paged memory in vLLM.
- **Prompt caching (Gim et al., 2023; Anthropic and OpenAI, 2024).** Research prototype showing 8 to 60 times faster time to first token, followed by production deployments with published latency and price effects.
- **Speculative decoding (Leviathan et al., 2022; Chen et al., 2023).** Independent derivations of exact-distribution speculative sampling with 2 to 3 times measured speedups on T5-XXL and Chinchilla.
- **Long-context limits (Liu et al., 2023; Hsieh et al., 2024; Hong et al., 2025).** Position effects, effective-versus-claimed length, and degradation with input length across many models.
- **Quantization (Dettmers et al., 2022; Frantar et al., 2022).** 8-bit and 3-to-4-bit weights for 175-billion-parameter models with small or no measured loss on their benchmarks.

---

## XIV. Common Misconceptions

| Misconception | What's actually true |
|---------------|---------------------|
| A model outputs the answer it believes is correct. | It outputs a probability for every possible next token. A separate decoding rule picks one, and the full text is built one token at a time from those choices. |
| Temperature 0 makes a model deterministic. | It makes the *choice* deterministic given the scores, but on shared servers the scores themselves vary in their last digits with batch size. Thinking Machines got 80 distinct completions from 1,000 runs at temperature 0. |
| Higher temperature makes a model more creative or smarter. | It only flattens the distribution the model already produced, giving lower-ranked tokens more chances. It adds randomness, not knowledge, and too much produces incoherence. |
| The most probable text is the best text. | For open-ended writing, always taking the top token produces bland, repetitive loops; human writing regularly uses less probable, more informative words. |
| Setting a seed guarantees the same output. | A seed fixes the random draws in sampling, but not the numerical differences in the scores. OpenAI calls its seed "a best effort" and says determinism "is not guaranteed." |
| The model remembers your earlier conversations. | It has no memory between requests. Applications resend the conversation each turn; whatever is dropped from the context is gone, and the model can't tell it is missing. |
| A model with a 1-million-token window uses all of it equally well. | Performance degrades as input grows, often well before the limit, and information in the middle of long contexts is used less reliably. |
| Prompt caching stores and returns previous answers. | It stores the intermediate keys and values computed for a shared prompt prefix. Every response is still generated fresh. |
| Speculative decoding trades quality for speed by letting a small model write part of the answer. | The large model checks every token, and the acceptance rule makes the output follow the large model's distribution exactly. Only the speed depends on the draft model. |
| Output tokens cost more because they are more valuable. | Input is processed in parallel in compute-efficient prefill; each output token needs its own memory-bound decode step and holds cache memory throughout. The price gap is consistent with that mechanism, though actual prices are business decisions. |

---

## XV. Open Questions

- **Will determinism be offered at scale?** Thinking Machines showed batch-invariant inference is possible, with an unoptimized slowdown of roughly twofold in their test. Whether hosted providers will offer it, and at what price, is open.
- **Why exactly does maximization degenerate?** Exposure bias, a learned copying shortcut, and features of the training objective have all been proposed. The best-known measurements used 2019–2022 models such as GPT-2; how strongly the effect persists in today's post-trained assistants has been measured far less systematically.
- **How much context can models really use?** Advertised windows have grown far faster than measured effective length, and the causes of position effects such as "lost in the middle" are still debated.
- **Do sampling knobs still matter?** As of November 2026, Anthropic's newest models no longer accept a custom temperature or top-p. Whether decoding controls remain a user-facing tool, or become an internal detail tuned by the provider, especially for reasoning models, is unsettled.
- **What does quantization cost in practice?** Quality is usually measured by benchmark scores and by how well the model predicts held-out text. Whether those measures catch subtler losses, for example on long multi-step tasks, is an active question.
- **Can memory get cheaper than a growing KV cache?** Every token of context costs cache memory for the whole conversation. Architectures and compression schemes that remember more with less memory are an active research area, with no settled winner.

---

## Check Your Understanding

Answer each question before opening its answer. Run `bun run learn -- quiz ai-foundations.inference-and-sampling` to record how you did and schedule reviews.

1. [recall] What does a language model produce at each step of generation, and how are its raw scores turned into probabilities?
   <details><summary>Answer</summary>

   It produces one raw score, called a logit, for every token in its vocabulary. Softmax turns the logits into probabilities: raise *e* to the power of each score, which makes every value positive and stretches the gaps, then divide each by the total so they add up to 100%. The result is a probability distribution over the next token, not a single word; a separate decoding rule chooses which token to use.
   </details>

2. [explain] Why can a hosted model give different answers to the same prompt even at temperature 0?
   <details><summary>Answer</summary>

   Temperature 0 means greedy decoding, which always picks the top-scoring token, so runs can differ only if the scores differ. They do: floating-point addition rounds, so changing the order of additions changes the last digits of the result, and the server's arithmetic is not batch-invariant, choosing different addition orders for different batch sizes. Batch size depends on how many other users' requests are being served together. When two candidate tokens are nearly tied, a last-digit change flips the winner, and because generation is autoregressive, everything after that token diverges. Thinking Machines Lab got 80 distinct completions from 1,000 temperature-0 runs this way, and identical ones after switching to batch-invariant kernels.
   </details>

3. [apply] A company's support bot sends a long system prompt and a 50-page policy document with every request, and enables prompt caching. To help the model with time-sensitive questions, an engineer puts the current date and time, to the second, as the very first line of the prompt. Cache savings drop to nearly zero. Why, and what is the fix?
   <details><summary>Answer</summary>

   Prompt caching reuses stored keys and values only for an exactly identical prefix, because each token's keys and values depend on every token before it. A timestamp that changes every second makes the very first tokens different on every request, so every token after it, including the entire unchanged policy document, gets different keys and values and nothing can be reused. The fix is to put the stable content (system prompt, policy document) first and the changing timestamp after it, near the user's message, so the long prefix stays identical across requests.
   </details>

4. [apply] Two jobs run on a model priced at five times more per output token than per input token. Job A summarizes a 20,000-token report into 200 tokens. Job B writes a 5,000-token story from a 200-token prompt. Which starts responding sooner, which finishes sooner, and which costs more?
   <details><summary>Answer</summary>

   Job B starts sooner: time to first token is mostly prefill, and B's prompt is tiny, while A must first process 20,000 tokens. Job A finishes sooner: after its prefill, A needs only 200 sequential decode steps, while B needs 5,000, each one memory-bound. Job B costs more despite using far fewer tokens in total (5,200 versus 20,200): in input-token units, A costs 20,000 + 200 × 5 = 21,000, while B costs 200 + 5,000 × 5 = 25,200. Prefill handles input in parallel; output tokens are produced one at a time.
   </details>

5. [apply] A team serves an 8-billion-parameter model on one GPU with 80 GB of memory. The weights take 16 GB, leaving about 64 GB for the KV cache, and the cache takes about 0.13 MB per token. Roughly how many 32,000-token conversations can the GPU hold at once? What would storing the cache in 8 bits instead of 16 do?
   <details><summary>Answer</summary>

   The KV cache grows linearly with tokens, so one 32,000-token conversation needs about 32,000 × 0.13 MB ≈ 4.2 GB. About 64 GB ÷ 4.2 GB ≈ 15 conversations fit at once. Storing the cache at 8 bits halves the memory per token, to about 2.1 GB per conversation, so roughly 30 fit. Since memory decides how many conversations a GPU can serve at once, this directly lowers the cost per conversation, at some risk to quality from the rounding.
   </details>

6. [explain] Why does greedy decoding tend to fall into repetitive loops in open-ended text?
   <details><summary>Answer</summary>

   Repetition reinforces itself: Holtzman and colleagues found that the probability of a repeated phrase rises with each repetition, and Xu and colleagues measured this self-reinforcement effect directly, with even one earlier occurrence raising the chance of repeating a sentence in over 90% of their cases. Greedy decoding always takes the most probable token, so once a phrase repeats, it becomes even more likely and greedy decoding keeps choosing it. Human text, by contrast, often uses less probable but more informative words. Why models learn this tendency is debated; proposed explanations include exposure bias and a learned shortcut of copying from context.
   </details>

7. [misconception] "Our model has a 1-million-token window, so we can paste in a 900,000-token codebase and it will use every file as reliably as it uses a short prompt." What's wrong with this?
   <details><summary>Answer</summary>

   The window is a hard limit on what fits, not a guarantee of how well the contents are used. Liu and colleagues found that information in the middle of long contexts is used less reliably than information at the start or end; NVIDIA's RULER benchmark found only half of 17 models claiming 32,000+ tokens performed satisfactorily at 32,000; and Chroma's tests of 18 models found performance degrading as inputs grew, even on simple tasks. Long prompts also cost more and take longer to prefill. Including only the relevant files is usually better.
   </details>

8. [misconception] "Speculative decoding speeds up responses by letting a smaller, less capable model write some of the answer, so you accept a small quality loss for speed." What's wrong with this?
   <details><summary>Answer</summary>

   The small draft model only proposes tokens; the large target model checks every one in a single parallel pass, accepts those it agrees with, and replaces the first one it rejects with its own choice. The acceptance rule is designed so the output follows the target model's probability distribution exactly; Leviathan and colleagues reported identical outputs on T5-XXL. The draft model affects only how fast text appears (how often its guesses are accepted), not which text is likely. The speedup comes from decode being memory-bound, so checking several tokens costs about the same as generating one.
   </details>

---

## Key References

- **Holtzman, A., Buys, J., Du, L., Forbes, M. & Choi, Y.** "The Curious Case of Neural Text Degeneration." *ICLR*, 2020 (preprint April 2019). Nucleus sampling and the case against maximization. arXiv:1904.09751, https://arxiv.org/abs/1904.09751
- **Fan, A., Lewis, M. & Dauphin, Y.** "Hierarchical Neural Story Generation." *ACL*, 2018. Top-k sampling for open-ended generation. arXiv:1805.04833, https://arxiv.org/abs/1805.04833
- **Xu, J., Liu, X., Yan, J., Cai, D., Li, H. & Li, J.** "Learning to Break the Loop: Analyzing and Mitigating Repetitions for Neural Text Generation." *NeurIPS*, 2022. The self-reinforcement effect. arXiv:2206.02369, https://arxiv.org/abs/2206.02369
- **He, H. and Thinking Machines Lab.** "Defeating Nondeterminism in LLM Inference." Thinking Machines Lab: Connectionism, September 10, 2025. https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/
- **Pope, R., Douglas, S., Chowdhery, A., Devlin, J., Bradbury, J., Levskaya, A., Heek, J., Xiao, K., Agrawal, S. & Dean, J.** "Efficiently Scaling Transformer Inference." *MLSys*, 2023 (preprint November 2022). Prefill versus decode. arXiv:2211.05102, https://arxiv.org/abs/2211.05102
- **Kwon, W. et al.** "Efficient Memory Management for Large Language Model Serving with PagedAttention." *SOSP*, 2023. The KV cache memory problem and vLLM. arXiv:2309.06180, https://arxiv.org/abs/2309.06180
- **Leviathan, Y., Kalman, M. & Matias, Y.** "Fast Inference from Transformers via Speculative Decoding." *ICML*, 2023 (preprint November 2022). arXiv:2211.17192, https://arxiv.org/abs/2211.17192
- **Chen, C., Borgeaud, S., Irving, G., Lespiau, J.-B., Sifre, L. & Jumper, J.** "Accelerating Large Language Model Decoding with Speculative Sampling." DeepMind, 2023. arXiv:2302.01318, https://arxiv.org/abs/2302.01318
- **Gim, I., Chen, G., Lee, S., Sarda, N., Khandelwal, A. & Zhong, L.** "Prompt Cache: Modular Attention Reuse for Low-Latency Inference." *MLSys*, 2024 (preprint November 2023). arXiv:2311.04934, https://arxiv.org/abs/2311.04934
- **Liu, N. F., Lin, K., Hewitt, J., Paranjape, A., Bevilacqua, M., Petroni, F. & Liang, P.** "Lost in the Middle: How Language Models Use Long Contexts." *Transactions of the ACL* 12, 2024. https://doi.org/10.1162/tacl_a_00638
- **Hsieh, C.-P. et al.** "RULER: What's the Real Context Size of Your Long-Context Language Models?" NVIDIA, 2024. arXiv:2404.06654, https://arxiv.org/abs/2404.06654
- **Hong, K., Troynikov, A. & Huber, J.** "Context Rot: How Increasing Input Tokens Impacts LLM Performance." Chroma technical report, July 2025. https://www.trychroma.com/research/context-rot
- **Frantar, E., Ashkboos, S., Hoefler, T. & Alistarh, D.** "GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers." *ICLR*, 2023 (preprint October 2022). arXiv:2210.17323, https://arxiv.org/abs/2210.17323
- **Dettmers, T., Lewis, M., Belkada, Y. & Zettlemoyer, L.** "LLM.int8(): 8-bit Matrix Multiplication for Transformers at Scale." *NeurIPS*, 2022. arXiv:2208.07339, https://arxiv.org/abs/2208.07339
- **Anthropic.** Messages API reference (`temperature`, `top_p`) and pricing, accessed November 2026. https://platform.claude.com/docs/en/api/messages and https://platform.claude.com/docs/en/about-claude/pricing
- **OpenAI.** "Reproducible outputs" (`seed`, `system_fingerprint`), Advanced usage guide, and API pricing, accessed November 2026. https://developers.openai.com/api/docs/guides/advanced-usage and https://developers.openai.com/api/docs/pricing

---

## Glossary

| Term | Definition |
|------|------------|
| **Token** | A unit of text a model reads and writes: a word, part of a word, punctuation mark, or space. |
| **Vocabulary** | The fixed list of tokens a model can use; tens of thousands to over a hundred thousand entries. |
| **Logit** | The raw score a model assigns to one token as a candidate for the next position, before conversion to a probability. |
| **Softmax** | The function that turns logits into probabilities by exponentiating each score and dividing by the total. |
| **Autoregressive generation** | Producing text one token at a time, feeding each chosen token back in as input for the next step. |
| **Decoding** | The rule for choosing a token from the model's probability distribution at each step. |
| **Greedy decoding** | Always choosing the single most probable token; equivalent to temperature 0. |
| **Beam search** | Keeping several candidate continuations at once and choosing the sequence with the highest overall probability. |
| **Temperature** | A setting that divides logits before softmax; below 1 sharpens the distribution, above 1 flattens it. |
| **Top-k sampling** | Sampling only from the *k* most probable tokens, after rescaling their probabilities. |
| **Top-p (nucleus) sampling** | Sampling only from the smallest set of top tokens whose probabilities add up to at least *p*. |
| **Degeneration** | The tendency of maximization-based decoding to produce bland, repetitive, or looping text. |
| **Self-reinforcement effect** | The finding that each repetition of a sentence in context makes the model more likely to repeat it again. |
| **Floating-point non-associativity** | The property that, because computers round, adding the same numbers in a different order can give a slightly different result. |
| **Batch invariance** | The property that a request's result does not depend on how many other requests are processed alongside it. |
| **Context window** | The maximum number of tokens, input plus output, a model can handle in one request. |
| **KV cache** | Stored key and value vectors for every earlier token, so each new token needs only its own computation. |
| **Prefill** | The phase that processes the whole prompt in parallel; limited by arithmetic speed (compute-bound). |
| **Decode** | The phase that generates output tokens one at a time; limited by memory speed (memory-bandwidth-bound). |
| **Time to first token** | The delay before the first output token appears; mostly prefill and queueing. |
| **Batching** | Serving many requests together so that one read of the model's weights produces a token for each. |
| **Prompt caching** | Reusing the stored KV cache of an identical prompt prefix across requests to skip recomputing it. |
| **Speculative decoding** | Having a small draft model propose several tokens that the large model verifies in one pass, without changing the output distribution. |
| **Quantization** | Storing model weights (or the KV cache) with fewer bits per number to save memory and speed up decoding. |
