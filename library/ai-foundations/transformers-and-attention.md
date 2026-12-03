---
type: concept-primer
title: "Transformers and Attention"
status: review
node: ai-foundations.transformers-and-attention
written: 2026-11-25
reviews: []
---
# Transformers and Attention

Nearly every large language model whose architecture has been described publicly, from OpenAI's GPT-3 to Meta's Llama and Google's Gemini, is built from a blueprint in a 2017 Google paper about translating English into German. That paper's central move sounds backward: stop reading sentences in order. Instead of passing a summary from word to word, let every word look directly at every other word at once and decide which ones matter to it. This mechanism is called **attention**, and the architecture built around it is the **transformer**. The biggest model in the paper trained for 3.5 days on eight graphics processors and beat the best published English-to-German translation scores, including those of combinations of several models. Within a few years the same design was reading web pages, writing code, and classifying images. This primer explains what attention computes, what the other parts of a transformer do, why the design suited modern hardware so well, and where its costs and open problems lie.

Sister primers: [Neural Networks and How They Learn](neural-networks-and-learning.md), [Tokens and Embeddings: Text as Numbers](tokens-and-embeddings.md), [Inference: From Probabilities to Text](inference-and-sampling.md)

---

## I. The Problem: Reading One Word at a Time

The sister primers set the stage. Text is split into **tokens**, and each token becomes a vector: a list of a few hundred to a few thousand numbers. A neural network transforms those vectors, layer by layer, and is trained by gradient descent to make better predictions. The question this primer answers is how a network should combine the vectors of different tokens. The word "bank" needs different meanings in "river bank" and "bank loan," and only its neighbors can tell it which one it has.

### Recurrent networks

Before 2017 the standard answer was the **recurrent neural network** (RNN). An RNN reads tokens one at a time, left to right. It carries a **hidden state**, a single vector that summarizes everything read so far. At each step it combines the current token with the previous hidden state to produce a new one. Picture reading a book through a keyhole, one word at a time, while keeping notes on an index card of fixed size: every new word forces you to rewrite the card.

This design has two built-in problems.

- **It is sequential.** Step 50 cannot begin until step 49 has finished, because it needs step 49's hidden state. Graphics processors (GPUs) are fast because they do thousands of arithmetic operations at the same moment. An RNN leaves most of that capacity idle, since the work along a sentence comes in a chain.
- **It forgets.** Information from the first word must survive dozens of rewrites of the hidden state to influence the fiftieth. During training, the learning signal must travel back through the same chain, and it tends to shrink toward nothing or blow up along the way. Sepp Hochreiter analyzed this **vanishing gradient problem** in his 1991 diploma thesis, and Yoshua Bengio, Patrice Simard, and Paolo Frasconi showed in 1994 why gradient descent struggles to learn long-range dependencies in recurrent networks.

In 1997 Hochreiter and Jürgen Schmidhuber introduced the **long short-term memory** network (LSTM), which adds a protected memory cell and learned "gates" that decide what to write, keep, and erase. LSTMs carried information much further and became the workhorse of language processing for two decades. But they were still sequential, and the memory was still one fixed-size vector.

### The bottleneck in translation

In 2014 Ilya Sutskever, Oriol Vinyals, and Quoc Le at Google, and separately Kyunghyun Cho and colleagues at the Université de Montréal, built neural translation systems from two recurrent networks. An **encoder** read the source sentence into a single fixed-length vector, and a **decoder** generated the translation from that vector. Everything the decoder knew about a 40-word sentence had to fit in the same space as a 5-word one. Cho and colleagues reported that the basic encoder-decoder's translation quality dropped sharply as sentences got longer.

### Attention's first job

Later in 2014, Dzmitry Bahdanau (then at Jacobs University Bremen), working with Cho and Bengio at the Université de Montréal, proposed a fix. Keep the encoder's vector for *every* source word instead of only the last summary. Then, each time the decoder is about to produce a word, let it score how relevant each source position is right now, turn those scores into weights that add up to 1, and take the weighted average of the source vectors. The authors described this as letting the model "(soft-)search" the source sentence. In one of their examples, translating "European Economic Area" into French as "zone économique européenne," the model put its weight on "Area" when writing "zone," jumping over the two words before it, because French puts the noun first. Nobody told it where to look; it learned the alignment from translation examples alone.

On their test set, the basic encoder-decoder's quality fell steeply on long sentences, while Bahdanau's best attention model showed no deterioration even for sentences of 50 words or more. Attention worked. By 2016 Google's production translation system, described by Yonghui Wu and colleagues, used eight LSTM layers in the encoder and eight in the decoder, joined by attention. But attention was still an add-on to a recurrent network, and the recurrent part was still a chain.

---

## II. "Attention Is All You Need"

In June 2017 eight researchers at Google Brain and Google Research posted "Attention Is All You Need" (Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan Gomez, Łukasz Kaiser, and Illia Polosukhin; Gomez listed the University of Toronto as his affiliation, with the work done at Google Brain). A footnote states that the "Listing order is random" and that all contributed equally. The same footnote credits Uszkoreit with proposing to replace RNNs with self-attention, and Shazeer with scaled dot-product attention, multi-head attention, and the position representation described below. The paper was presented at the NeurIPS conference that December.

The proposal was to drop recurrence entirely. In **self-attention**, every token in a sequence attends to the tokens of that same sequence, all at once. Stack several such layers, interleave them with small per-token networks, and you have the transformer.

The results, measured with **BLEU** (an automatic score from 0 to 100 of how much a machine translation overlaps with human reference translations):

- On a standard English-to-German benchmark (WMT 2014), the large transformer scored 28.4 BLEU, more than 2 points above the best previously reported results, including ensembles that combine several models.
- The large model trained for 3.5 days on one machine with eight NVIDIA P100 GPUs. The smaller "base" model trained for 12 hours and still beat all previously published models and ensembles on English-to-German, at a fraction of their training cost.

The original model kept the encoder-decoder shape of translation systems: a stack of six encoder layers and six decoder layers. Within about a year, others had pulled the halves apart. OpenAI's first GPT model (Alec Radford and colleagues, June 2018) used only a decoder stack, and Google's BERT (Jacob Devlin and colleagues, October 2018) used only an encoder stack. Section VII explains the difference.

---

## III. Attention, Step by Step

Take the sentence "Maria handed the book to her brother because he had asked for it." To be useful, the vector for "he" must pick up information from "brother," and the vector for "it" from "book." Attention is the mechanism that moves that information.

### Query, key, value

Each token's vector is multiplied by three different learned matrices to produce three new vectors:

- A **query**: what this token is looking for. ("I am a pronoun; I need a male person mentioned earlier.")
- A **key**: what this token advertises about itself, for matching against queries. ("I am a male person noun.")
- A **value**: the content this token hands over if someone attends to it.

An analogy is a library search. You type a query; each book has an index card (its key); and what you carry away is the book's content (its value). The difference is that attention never picks one book. It takes a little from every book, in proportion to how well each card matched.

The words in parentheses are our gloss, not something anyone programs. The three matrices start random and are tuned by gradient descent, like every other weight in the network. Whatever "questions" and "advertisements" emerge are whatever turned out to help predict text.

### The computation

For one token, attention does four things:

1. **Score.** Compare its query with every token's key using a **dot product**: multiply the two vectors entry by entry and add up the results. The dot product is large when the two vectors point in similar directions and small or negative when they don't.
2. **Scale.** Divide every score by the square root of the vector length. Vaswani and colleagues gave their suspected reason: with long vectors, dot products grow large, which pushes the next step into an almost all-or-nothing regime where learning signals become tiny. Dividing keeps the scores in a workable range.
3. **Normalize.** Apply the **softmax** function, which turns any list of scores into positive weights that add up to 1, exaggerating the gaps between them. (It raises a constant to the power of each score and then divides by the total.)
4. **Mix.** Take the weighted sum of all the value vectors. That blend is the attention output for this token, and it is added to the token's running representation.

The paper writes all of this as one line: Attention(Q, K, V) = softmax(QKᵀ / √d_k) V. In words: stack every token's query into a table Q and every key into a table K; one matrix multiplication (QKᵀ) gives the score for every query-key pair at once; divide by the square root of the key length d_k; softmax each row into weights; and multiply by the table of values V to get every token's blend at once.

Here is what one attention head *might* do for "he." The weights below are illustrative, not measured from a real model:

| Token | Illustrative weight for "he" |
|-------|------------------------------|
| Maria | 0.08 |
| handed | 0.03 |
| book | 0.04 |
| brother | 0.71 |
| because | 0.05 |
| he (itself) | 0.06 |
| other tokens | 0.03 total |

The output for "he" is then mostly the value vector of "brother," with small contributions from everything else. After this layer, the vector at the position of "he" carries information about the brother.

### Why this suits GPUs

Notice what is missing: there is no chain. Every token's query, key, and value can be computed at the same time, and the full grid of scores comes out of a single matrix multiplication, the operation GPUs are built to do fastest. Vaswani and colleagues compared layer types in a table that makes the trade-off explicit:

| | Recurrent layer | Self-attention layer |
|-|-----------------|----------------------|
| Steps that must happen one after another | Grows with sequence length | A fixed number, regardless of length |
| Hops between two distant tokens | Up to the full sequence length | One |
| Arithmetic per layer | Grows with length × width² | Grows with length² × width |

Attention wins on the first two rows, which is why it trains faster and why distant words can influence each other directly. It loses on the third once sequences get long, because every token is compared with every other. That cost is the subject of Section VIII.

### Self-attention and cross-attention

When queries, keys, and values all come from the same sequence, it is self-attention. In an encoder-decoder model, the decoder also has **cross-attention** layers, where its queries are matched against keys and values from the encoder's output. That is Bahdanau's original translation attention, rebuilt without the recurrent network.

---

## IV. Many Heads at Once

One attention operation produces one weighted average per token. But a word usually needs several kinds of information at once: which noun a pronoun refers to, which verb a noun is the object of, what the previous word was. A single softmax average would blur them together.

**Multi-head attention** runs several smaller attention operations, called **heads**, side by side. Each head has its own query, key, and value matrices and works on shorter vectors. Their outputs are joined end to end and mixed by one more learned matrix. The original base model split its 512-number vectors into 8 heads of 64 numbers each, so the total computation was about the same as one large head. Heads can work in parallel, and each is free to learn a different pattern of looking.

### What heads turn out to do

- **The original ablation.** Vaswani and colleagues varied the number of heads while keeping computation fixed. A single head was 0.9 BLEU worse than the best setting, and quality also dropped with too many heads.
- **Specialized heads in BERT.** In 2019 Kevin Clark, Urvashi Khandelwal, Omer Levy, and Christopher Manning examined each head in BERT-base. No single head did well at grammar overall, but some heads tracked specific relations with high accuracy: in one head, direct objects attended to their verbs 86.8% of the time (against 40.0% for the best simple baseline of "look a fixed number of words back"); in another, determiners like "the" attended to their noun 94.3% of the time. One head linked a mention to an earlier mention of the same entity (coreference) 65% of the time.
- **Most heads can go.** Also in 2019, Elena Voita and colleagues pruned heads from a translation transformer's encoder. On English-to-Russian, removing 38 of 48 encoder heads cost only 0.15 BLEU, and the heads with clear, interpretable roles were the last to be removed.

Heads also cooperate across layers. Catherine Olsson and colleagues at Anthropic described **induction heads** in 2022: a pair of heads in successive layers that implements "if A was followed by B earlier, and A appears again, predict B." Section XII returns to how much that explains.

---

## V. Inside a Block: MLPs, the Residual Stream, and Normalization

Attention is only one of two sublayers in each transformer layer, or **block**. The other is a small neural network applied to each token separately, and the two are wired together in a particular way.

### The feed-forward (MLP) layer

After attention, each token's vector passes through a **feed-forward layer**, also called an **MLP** (multilayer perceptron): the two-layer network from the sister primer. It widens the vector (in the original model, from 512 numbers to 2,048), applies a simple nonlinear function, and narrows it back. The same weights are used at every position, and no information moves between tokens here. A useful slogan: **attention moves information between positions; the MLP processes information within each position.** Because each token is processed independently, the MLP's cost grows in direct proportion to the number of tokens.

The MLPs hold most of a standard transformer's weights. Attention uses four square matrices per layer (query, key, value, and output), while an MLP that widens by a factor of four uses two matrices that are each four times as large. That is 8 units of weights against 4, so about two-thirds of each layer's parameters sit in the MLP, as Mor Geva and colleagues noted in a 2021 paper.

What do those weights store? Geva and colleagues proposed that MLP layers act like key-value memories: rows of the first matrix detect patterns in the input, and the matching rows of the second matrix push the prediction toward words that typically follow those patterns. They found lower layers responding to shallow patterns and upper layers to more semantic ones. In 2022 Kevin Meng and colleagues traced factual recall ("The Eiffel Tower is in…") to MLPs in the middle layers and edited facts by changing those weights. In 2023 Peter Hase and colleagues found that where such tracing locates a fact does not predict which layer is best to edit, so whether facts are stored in a specific location remains an open question.

### The residual stream

Each sublayer does not replace a token's vector; it *adds* to it. In symbols, x becomes x + Attention(x), and then x + MLP(x). This **residual connection** came from Kaiming He and colleagues at Microsoft Research, who used it in 2015 to train image-recognition networks 152 layers deep.

In a transformer, the running vector for each token is called the **residual stream**. A helpful picture, laid out by Nelson Elhage and colleagues at Anthropic in 2021, is a shared workspace that runs through the whole model. Each attention layer and MLP *reads* from the workspace and *writes* its result back by adding to it. Information written early stays available to every later layer unless something writes over it. An attention head in layer 3 can leave a note ("this token is the subject") that an MLP in layer 20 picks up.

The design also makes deep stacks trainable. Because each layer only adds a correction, the learning signal has a direct path from the output back to early layers, and a layer that has nothing useful to add can contribute nearly zero instead of scrambling what came before.

At the top of the model, the final vector at a position is converted into a score for every token in the vocabulary, and those become next-token probabilities. The [inference primer](inference-and-sampling.md) picks up from there.

### Layer normalization

Across dozens of layers, the numbers in the residual stream could drift very large or very small. **Layer normalization**, introduced by Jimmy Ba, Jamie Kiros, and Geoffrey Hinton in 2016, rescales a token's vector so its entries have an average of 0 and a typical spread of 1, then applies a learned scale and shift.

Where it goes turns out to matter. The original transformer normalized *after* adding each sublayer's output. OpenAI's GPT-2 (2019) moved normalization to the *input* of each sublayer, a placement called **Pre-LN**. In 2020 Ruibin Xiong and colleagues showed why this helps: with the original placement, gradients near the output are large when training starts, which forces a slow "warm-up" period of small learning steps; with Pre-LN, gradients are well behaved from the start. Pre-LN has a tidy interpretation in the workspace picture: each layer normalizes its own copy of what it reads, and the residual stream itself is never rescaled. Many recent models use **RMSNorm** (Biao Zhang and Rico Sennrich, 2019), a simpler variant that skips subtracting the average.

### One block, stacked

```
token vectors (+ position information)
    │
    ├──► normalize ──► multi-head attention ──► add back into the stream
    │
    ├──► normalize ──► MLP ──────────────────► add back into the stream
    │
    │    (repeat for every layer)
    │
    └──► normalize ──► convert to next-token scores
```

| Model | Published | Layers | Residual stream width | Parameters |
|-------|-----------|--------|-----------------------|------------|
| Original transformer, base | 2017 | 6 encoder + 6 decoder | 512 | 65 million |
| GPT-3 | 2020 | 96 | 12,288 | 175 billion |
| gpt-oss-120b | August 2025 | 36 | 2,880 | 117 billion total, 5.1 billion used per token |

The last row uses mixture-of-experts layers (Section IX), which is why it has two parameter counts.

---

## VI. Where Am I? Positional Information

Attention, as described so far, has no idea of word order. Each score depends only on the contents of a query and a key, not on where the tokens sit. Without a causal mask (Section VII), shuffle the input and each token's output is the same as before, just in a shuffled position. "Dog bites man" and "man bites dog" would look identical. So transformers add position information. Three main approaches have been used.

### Sinusoidal encodings

The original paper added a fixed pattern to each token's vector before the first layer. Each entry of the pattern is a wave (a sine or cosine) at a different frequency, with wavelengths spread from very short to very long. Think of a clock with many hands turning at different speeds: the combination of hand positions is different at every moment, so each position gets a unique signature, and nearby positions get similar ones. The authors chose waves because they hoped the model could handle sequences longer than any it saw in training.

### Learned positions

The alternative is to give each position slot (1st, 2nd, 3rd, …) its own trainable vector. Vaswani and colleagues tried this and got nearly identical results. GPT-1, GPT-2, and BERT used learned positions, which have a hard limit: there is no vector for a position beyond the last slot trained (512 tokens for BERT, 1,024 for GPT-2). In 2021 Ofir Press, Noah Smith, and Mike Lewis showed that the sinusoidal hope did not pan out either: models with those encodings did not handle much longer inputs efficiently. Their alternative, **ALiBi**, simply subtracts a penalty from each attention score in proportion to the distance between the two tokens.

### Rotary position embedding (RoPE)

In 2021 Jianlin Su and colleagues introduced **rotary position embedding** (RoPE). Instead of adding anything to the token vectors, RoPE rotates each query and key, treating pairs of their numbers as arrows on a dial, by an angle proportional to the token's position. Different pairs turn at different speeds, like the clock hands above.

The trick is in what the dot product sees. The score between two rotated arrows depends on the angle *between* them, and that angle depends only on how far apart the two positions are, not on where they sit in absolute terms. A query at position 105 and a key at position 100 relate the same way as positions 5 and 0. RoPE thus encodes absolute positions but makes attention scores depend on relative distance, which is usually what matters in language. As of 2025, published open-weight models including Meta's LLaMA (2023) and OpenAI's gpt-oss (2025) used RoPE.

One complication: decoder models (Section VII) may not strictly need any of this. In 2022 Adi Haviv and colleagues trained decoder language models with no positional encoding at all and found them competitive with standard models. Probing showed the models had learned positions anyway; the authors conjectured that the causal mask lets each token infer its position from how many earlier tokens it can see.

---

## VII. Encoders, Decoders, and Causal Masking

The original transformer had two halves. Later models kept one or both, and the choice decides what each token is allowed to see.

### Three shapes

- **Encoder-only (BERT).** Every token attends to every other token, both before and after it. This is **bidirectional** attention. BERT was trained by hiding some words and asking the model to fill them in, and it set new records on eleven natural-language processing tasks when it was released in 2018. Encoders suit jobs where the whole input is available and the output is a judgment about it: classifying text, extracting answers, or producing a vector for search.
- **Decoder-only (GPT).** Each token attends only to itself and tokens *before* it. GPT-1 was a 12-layer stack of this kind, trained to predict the next token (the [pretraining primer](pretraining-and-scaling.md) covers how that training works at scale). GPT-2, GPT-3, LLaMA, and gpt-oss are decoder-only, and Google's 2023 Gemini report describes those models as building "on top of Transformer decoders." For labs that have not published their architecture, this primer makes no claim.
- **Encoder-decoder (the original, and T5).** An encoder reads the input bidirectionally, and a decoder generates output one token at a time, using cross-attention to consult the encoder. Google's T5 (Colin Raffel and colleagues, 2019) framed every task, from translation to summarizing, as "text in, text out" with this shape.

### The causal mask

A decoder's restriction is enforced with a **causal mask**. Picture the grid of attention scores with one row per query and one column per key. Every cell where the key comes later than the query, the upper-right triangle of the grid, has its score set to negative infinity before the softmax, which turns those weights into exactly zero. No information can flow backward from the future.

The mask is what makes decoder training efficient. Feed in a 2,000-token passage and, in one parallel pass, every position predicts the token that follows it: 2,000 training examples at once. Each prediction is honest, because no position can see the answer it is being asked for. Remove the mask and training would collapse into cheating: each position could simply read the next token off the input, the training error would fall to nearly nothing, and the model would have learned nothing it can use when it has to generate text it hasn't seen. An RNN can also learn from every position, but it must take 2,000 steps in sequence to do it.

### Why decoders took over

Why the large general-purpose models are almost all decoder-only is partly a matter of debate. One proposed explanation is simplicity: a single stack, one training objective, every token supplies a training signal, and generation works the same way as training. The evidence is mixed in its details. In 2022 Thomas Wang, Adam Roberts, and colleagues trained models with over 5 billion parameters in several configurations and found that decoder-only models trained on next-token prediction generalized best to unseen tasks after plain pretraining, but that models allowed to see their whole input in both directions, trained by filling in masked words, did best after an additional round of multi-task fine-tuning. Architecture, objective, and later training all interact.

---

## VIII. The Quadratic Bill

Every token scores every other token, so a sequence of n tokens needs n × n scores, in every head of every layer. That is the **quadratic cost** of attention:

| Tokens in context | Query-key scores per head, per layer |
|-------------------|--------------------------------------|
| 1,000 | 1 million |
| 8,000 | 64 million |
| 128,000 | about 16 billion |

Double the context and the attention scores quadruple. (A causal mask skips about half the grid, but half of a quadratic is still quadratic.) Two caveats keep this in proportion. First, the MLPs' cost grows only in proportion to length, and at short lengths the MLPs, not attention, dominate the arithmetic; attention's share grows as contexts lengthen. Second, a straightforward implementation must also *store* the full grid of scores in the GPU's main memory, so memory, not just arithmetic, grows quadratically.

Researchers have attacked this bill from several directions.

### FlashAttention: same answer, less memory traffic

In 2022 Tri Dao, Daniel Fu, Stefano Ermon, Atri Rudra, and Christopher Ré (Stanford University and the University at Buffalo) introduced **FlashAttention**. It computes **exact** attention, the same result as the standard method apart from ordinary rounding, not an approximation. The insight is about hardware: a GPU has a small amount of very fast memory on the chip and a large amount of slower main memory, and standard attention spent much of its time writing the giant score grid to the slow memory and reading it back. FlashAttention splits the queries, keys, and values into blocks, computes attention block by block inside the fast memory, and keeps running totals so the softmax still comes out right. The full grid is never stored, and for training it is recomputed on the chip instead of read back.

The arithmetic is still quadratic, but memory use grows only in proportion to sequence length, and the time saved on memory traffic made training faster: the authors reported 15% faster BERT-large training than the then-record MLPerf 1.1 result, and 3 times faster GPT-2 training at about 1,000 tokens than widely used implementations. The longer contexts it enabled let a transformer score better than chance on Path-X, a benchmark task with inputs of about 16,000 tokens, for the first time.

### Sparse attention: skip most pairs

**Sparse attention** lets each token score only a chosen subset of others, such as nearby tokens plus a few long-range ones. Rewon Child, Scott Gray, Alec Radford, and Ilya Sutskever at OpenAI introduced Sparse Transformers in 2019, cutting the cost from n × n to roughly n times the square root of n. GPT-3 alternated ordinary (dense) attention layers with "locally banded" sparse ones, in which each token sees only a window of nearby tokens; as of August 2025, OpenAI described gpt-oss as using the same alternation. Unlike FlashAttention, this changes what the model computes: some pairs of tokens never interact directly in a sparse layer.

### Linear attention: change the formula

In 2020 Angelos Katharopoulos and colleagues replaced the softmax with a different similarity function that lets the multiplications be done in another order, bringing the cost down to linear in sequence length. The resulting model can run like an RNN with a fixed-size state. Such methods are faster, but in Albert Gu and Tri Dao's 2023 assessment, sub-quadratic alternatives, including linear attention, had "not performed as well as attention on important modalities such as language."

### State-space models: an open alternative

**State-space models** go further and drop attention altogether. Like an RNN, they keep a fixed-size state updated token by token, but they are built so that training can still run in parallel. In December 2023 Albert Gu (Carnegie Mellon University) and Tri Dao (Princeton University) introduced **Mamba**, whose key change is that the update rules depend on the current token, so the model can choose what to keep and what to forget. They reported 5 times higher inference throughput than transformers and cost linear in sequence length, and in their evaluations Mamba-3B outperformed transformers of the same size and matched transformers twice its size. In 2024 Dao and Gu showed that these models and attention variants are closely related mathematically.

The fixed-size state is also a limit. In 2024 Samy Jelassi and colleagues proved that a fixed-size state limits how long a string a model can copy from its input, and found that pretrained transformers dramatically outperformed state-space models at copying and retrieving information from context. A transformer can look back at any earlier token directly; a state-space model can only consult its summary. **Hybrid** models combine the two. AI21 Labs' Jamba (2024) interleaves transformer and Mamba layers, and IBM's Granite 4.0 hybrid models (October 2025) use nine Mamba-2 blocks for every transformer block. Whether attention will remain the core of the largest models is an open question (Section XII).

---

## IX. Mixture of Experts

A different scaling trick targets the MLP, not attention. In a **mixture-of-experts** (MoE) layer, the single MLP is replaced by many separate MLPs, called **experts**, plus a small **router** that looks at each token's vector and sends it to a few experts. Their outputs are combined, weighted by the router's scores. The attention layers are unchanged and shared by all tokens.

This splits a model's size into two numbers. **Total parameters** count every expert; all of them must be stored in memory to run the model. **Active parameters** count only the shared parts plus the experts a token is actually routed to; that sets the arithmetic per token. An MoE model can hold far more learned weights than a dense model with the same cost per token.

- **Origins.** Noam Shazeer and colleagues at Google introduced the sparsely gated MoE layer in 2017, placing up to thousands of experts between LSTM layers, with models of up to 137 billion parameters. In 2021 William Fedus, Barret Zoph, and Shazeer's **Switch Transformer** routed each token to just one expert, trained models with up to a trillion parameters, and reported up to 7 times faster pretraining than comparable dense models given the same computing resources.
- **Mixtral 8x7B** (Mistral AI, January 2024): 8 experts per layer, 2 chosen per token. The name suggests 8 × 7 = 56 billion parameters, but only the MLP blocks are duplicated and attention is shared, so the total is 47 billion, of which 13 billion are active per token.
- **DeepSeek-V3** (DeepSeek-AI, December 2024): 671 billion total parameters, 37 billion active per token.
- **gpt-oss-120b** (OpenAI, August 2025): 128 experts per MoE layer, 4 chosen per token; 117 billion total, 5.1 billion active.

"Expert" is a loose word. The router chooses separately for every token at every layer, and the specialization it learns need not match human subjects. When Mistral AI analyzed Mixtral's routing, they did not observe obvious patterns by topic: expert choices were similar for arXiv papers, biology abstracts, and philosophy texts, and seemed more aligned with syntax than with subject matter.

---

## X. How We Know

- **Attention fixes the long-sentence problem (2014).** Bahdanau, Cho, and Bengio plotted translation quality against sentence length: the plain encoder-decoder fell off sharply, while their attention model held steady past 50 words.
- **Attention alone suffices (2017).** Vaswani and colleagues beat the best English-to-German results with no recurrence at all, at a fraction of the training cost, and published ablations: one head did worse than eight, and learned and sinusoidal positions performed about the same.
- **The architecture transfers.** BERT (2018) set records on eleven language tasks using only the encoder. GPT-1 (2018) and its successors scaled the decoder; GPT-3 (2020) had 175 billion parameters. In 2020 Alexey Dosovitskiy and colleagues at Google showed that a standard transformer applied to 16 × 16-pixel patches of an image, treated like tokens, could match leading image-recognition networks when pretrained on large image collections, so nothing in the design is specific to language.
- **Heads specialize, but many are redundant (2019).** Clark and colleagues found BERT heads tracking specific grammatical relations; Voita and colleagues pruned most of a translation model's encoder heads with little loss.
- **Normalization placement matters (2020).** Xiong and colleagues showed in theory and in experiments that Pre-LN transformers can be trained without the learning-rate warm-up stage, explaining the shift practitioners had already made with GPT-2.
- **Exact attention can be fast (2022).** FlashAttention's speed and memory gains came with no change to the mathematical result, and let transformers solve tasks with 16,000-token inputs they previously could not fit.
- **Alternatives have measurable trade-offs (2023–2024).** Mamba matched transformers twice its size in its authors' language-modeling tests, while Jelassi and colleagues showed state-space models falling well short of transformers at copying from context.
- **Interpretability opens the box (2021 onward).** Elhage, Olsson, and colleagues at Anthropic reverse-engineered small transformers into readable circuits, and Geva, Meng, and others probed what MLP layers store. These methods are newer and less settled than the benchmark results above.

---

## XI. Common Misconceptions

| Misconception | What's actually true |
|---------------|----------------------|
| Attention was invented by the 2017 transformer paper. | Bahdanau, Cho, and Bengio introduced neural attention for translation in 2014, on top of a recurrent network. The 2017 contribution was removing the recurrence and building the whole model around attention. |
| A transformer reads text left to right, one word at a time, like a person. | During training, a transformer processes every position of a passage in one parallel pass. A decoder's causal mask stops each position from seeing later ones, but nothing is read in sequence. (Generating new text does happen one token at a time; see the inference primer.) |
| A transformer knows word order because of how attention works. | Attention by itself ignores order: shuffle the input and each token's output just moves with it. Order comes from positional information such as sinusoids, learned positions, or RoPE, or, in decoders, partly from the causal mask itself. |
| An attention map shows why the model made its decision. | It shows where one head in one layer drew information from. Information also flows through MLPs and the residual stream. Sarthak Jain and Byron Wallace argued in 2019 that attention weights often fail as explanations, finding for example that very different attention patterns can yield the same prediction; Sarah Wiegreffe and Yuval Pinter replied the same year that this depends on how "explanation" is defined and tested. The debate is not settled. |
| Attention is where a transformer's knowledge is stored. | In a standard transformer about two-thirds of the parameters are in the MLP layers. One proposed account treats MLPs as key-value memories for patterns and facts; attention mainly routes information between positions. |
| Each attention head is assigned a job, like "find the subject." | Nobody assigns roles; heads learn whatever reduces prediction error. Some end up with interpretable specialties, many do not, and many can be removed with little loss. |
| FlashAttention approximates attention to save time. | FlashAttention computes exact attention. It saves time and memory by reorganizing the work to avoid moving the full score grid in and out of slow GPU memory. Sparse and linear attention are the methods that change the result. |
| Doubling the context doubles the cost. | The attention scores quadruple, while the MLP work doubles. At short lengths the MLPs dominate the total, so the overall cost grows somewhere in between, approaching quadruple as context gets long. |
| A mixture-of-experts model is a panel of separate specialist models, such as a math model and a poetry model. | Experts are MLP blocks inside one model, chosen per token at every layer by a router. In Mistral AI's analysis of Mixtral, expert choice did not follow topics in any obvious way. |
| Transformers have been replaced by state-space models like Mamba. | State-space models are a serious alternative with real speed advantages on long inputs, but they have measurable weaknesses, such as copying from context. Hybrids that combine the two are one active response. The question is open. |

---

## XII. Open Questions

- **Will attention stay at the core?** State-space models, linear attention, and hybrids are cheaper on long inputs. Whether they can match attention's ability to look up any earlier token, at the largest scales and on the hardest tasks, has not been settled. Hybrid production models suggest one possible answer: a little attention may go a long way.
- **How well do models use long contexts?** A model accepting 128,000 tokens does not mean it uses them all equally well. In 2023 Nelson Liu and colleagues found that models' accuracy on question answering and retrieval was often highest when the relevant information was at the beginning or end of the input, and dropped significantly when it sat in the middle, even for models built for long contexts.
- **What do the components actually compute?** Olsson and colleagues presented what they called "preliminary and indirect evidence" that induction heads might be the mechanism for most in-context learning in large transformers: strong causal evidence in small attention-only models, and only correlational evidence in larger ones. Whether facts live in specific MLP layers is similarly contested (Meng and colleagues versus Hase and colleagues). The [interpretability primer](interpretability.md) takes these questions up.
- **Why did decoder-only models win?** Simplicity, training efficiency, and the fact that they generate the way they train are leading explanations, but controlled comparisons show the answer depends on the training objective and on what happens after pretraining.
- **How should position work at lengths never seen in training?** Learned positions stop at a fixed limit, and sinusoids did not extrapolate as hoped. For RoPE models, Shouyuan Chen and colleagues at Meta reported in 2023 that pushing positions past the trained range could produce extreme attention scores that break the model; they extended LLaMA models to 32,768 tokens by squeezing positions back into the trained range plus brief fine-tuning. Haviv and colleagues' finding that decoders learn position without any encoding suggests the question is not only about encodings.
- **Is quadratic cost the real barrier?** FlashAttention showed that much of attention's practical cost was memory traffic rather than arithmetic. How much further hardware-aware exact methods can go, compared with changing the computation itself, is still being worked out.

---

## Check Your Understanding

Answer each question before opening its answer. Run `bun run learn -- quiz ai-foundations.transformers-and-attention` to record how you did and schedule reviews.

1. [recall] In attention, each token produces a query, a key, and a value. What role does each play, and how are they combined into the token's output?
   <details><summary>Answer</summary>

   The query represents what the token is looking for, the key is what each token advertises for matching against queries, and the value is the content a token hands over when attended to. The token's query is compared with every key by a dot product; the scores are divided by the square root of the vector length and passed through a softmax, which turns them into positive weights that sum to 1; and the output is the weighted sum of all the value vectors. All three vectors come from learned matrices, not hand-written rules.
   </details>

2. [explain] Why does each sublayer of a transformer add its output to the token's vector instead of replacing it, and why does that help?
   <details><summary>Answer</summary>

   The running vector for each token, the residual stream, acts as a shared workspace: every attention layer and MLP reads from it and writes by adding its result, so information written by an early layer stays available to all later ones. Because each layer only adds a correction, a layer with nothing useful to contribute can add nearly zero instead of scrambling what came before, and the learning signal has a direct path back to early layers. That is what makes stacks dozens of layers deep trainable, as residual connections did for 152-layer image networks in 2015.
   </details>

3. [explain] Why does a transformer need positional information at all, and how does RoPE make attention depend on the distance between tokens?
   <details><summary>Answer</summary>

   Attention scores depend only on the contents of queries and keys, so without positional information, shuffling the input just shuffles the outputs and "dog bites man" looks the same as "man bites dog." RoPE rotates each query and key by an angle proportional to its position, with different pairs of numbers turning at different speeds. The dot product between two rotated vectors depends on the angle between them, which depends only on how far apart the two positions are, so the attention score reflects relative distance rather than absolute location.
   </details>

4. [apply] A team doubles a decoder model's context window from 8,000 to 16,000 tokens and changes nothing else. By what factor does the number of attention scores per head per layer grow, how does the MLP work change, and how does the memory for attention scores change with a standard implementation compared with FlashAttention?
   <details><summary>Answer</summary>

   Attention scores grow fourfold, from 64 million to 256 million per head per layer, because every token is scored against every other (the causal mask skips about half, but the growth is still fourfold). MLP work only doubles, since each token passes through the MLP independently. A standard implementation stores the full score grid, so that memory also quadruples; FlashAttention never stores the grid and its memory grows in proportion to length, so it only doubles, while still producing exactly the same attention result.
   </details>

5. [apply] A hypothetical mixture-of-experts model has 32 layers. Each layer has 16 expert MLPs of 0.5 billion parameters each, and the router picks 2 experts per token. Attention and embeddings add another 3 billion parameters, shared by all tokens. What are the total and active parameter counts, and which one determines the memory needed to run it?
   <details><summary>Answer</summary>

   Total: 32 × 16 × 0.5 = 256 billion in experts, plus 3 billion shared, so 259 billion. Active per token: 32 × 2 × 0.5 = 32 billion in chosen experts, plus the 3 billion shared, so 35 billion. The active count sets the arithmetic per token, but every expert must be stored because any token might be routed to any of them, so memory depends on the 259 billion total. This is the same split as Mixtral's 47 billion total and 13 billion active.
   </details>

6. [apply] You need two models: one that labels whole customer reviews as positive or negative, and one that suggests the next line of code as a programmer types. Which attention pattern suits each, and what would go wrong if you trained the code model without its causal mask?
   <details><summary>Answer</summary>

   The review labeler sees the whole review before judging it, so an encoder-style model with bidirectional attention, where every token can look both before and after itself, fits well. The code model must predict what comes next without seeing it, so it should be a decoder with a causal mask; the mask also lets it train on every position of a file in one parallel pass. Without the mask, each position could read the very token it is supposed to predict, training error would fall to nearly nothing, and the model would learn nothing it can use when generating code it has not seen.
   </details>

7. [misconception] A colleague shows an attention heatmap in which the word "refund" attends strongly to "broken" and concludes, "This proves the model decided on the refund because the product was broken." What is wrong with this reasoning?
   <details><summary>Answer</summary>

   An attention map shows where one head in one layer drew information from, not the reason for the model's output. Information also flows through other heads, the MLP layers, and the residual stream. Jain and Wallace argued in 2019 that attention weights often fail as explanations, for example because very different attention patterns can produce the same prediction; Wiegreffe and Pinter replied that it depends on how explanation is defined and tested. At most the heatmap is a clue worth checking with other methods, and the question remains debated.
   </details>

8. [misconception] "FlashAttention makes long contexts affordable by approximating attention, trading some accuracy for speed." What is wrong with this statement?
   <details><summary>Answer</summary>

   FlashAttention computes exact attention, the same result as the standard method apart from ordinary rounding. Its gains come from hardware awareness: it works through queries, keys, and values in blocks inside the GPU's small, fast on-chip memory and never writes the full score grid to slow main memory, so memory grows only in proportion to sequence length. The arithmetic is still quadratic. Methods that do change the result are sparse attention, which skips some token pairs, and linear attention, which replaces the softmax.
   </details>

---

## Key References

- **Bahdanau, D., Cho, K. & Bengio, Y.** "Neural Machine Translation by Jointly Learning to Align and Translate." arXiv:1409.0473, 2014 (ICLR 2015). The original neural attention mechanism. https://arxiv.org/abs/1409.0473
- **Hochreiter, S. & Schmidhuber, J.** "Long Short-Term Memory." *Neural Computation* 9(8), 1735–1780, 1997. https://doi.org/10.1162/neco.1997.9.8.1735
- **Bengio, Y., Simard, P. & Frasconi, P.** "Learning Long-Term Dependencies with Gradient Descent Is Difficult." *IEEE Transactions on Neural Networks* 5(2), 1994. https://doi.org/10.1109/72.279181
- **Sutskever, I., Vinyals, O. & Le, Q. V.** "Sequence to Sequence Learning with Neural Networks." arXiv:1409.3215, 2014. https://arxiv.org/abs/1409.3215
- **Vaswani, A., Shazeer, N., Parmar, N., Uszkoreit, J., Jones, L., Gomez, A. N., Kaiser, Ł. & Polosukhin, I.** "Attention Is All You Need." NeurIPS 2017. arXiv:1706.03762. https://arxiv.org/abs/1706.03762
- **Radford, A., Narasimhan, K., Salimans, T. & Sutskever, I.** "Improving Language Understanding by Generative Pre-Training." OpenAI, 2018. https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf
- **Devlin, J., Chang, M.-W., Lee, K. & Toutanova, K.** "BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding." arXiv:1810.04805, 2018. https://arxiv.org/abs/1810.04805
- **Raffel, C. et al.** "Exploring the Limits of Transfer Learning with a Unified Text-to-Text Transformer" (T5). arXiv:1910.10683, 2019. https://arxiv.org/abs/1910.10683
- **Brown, T. B. et al.** "Language Models are Few-Shot Learners" (GPT-3). arXiv:2005.14165, 2020. https://arxiv.org/abs/2005.14165
- **He, K., Zhang, X., Ren, S. & Sun, J.** "Deep Residual Learning for Image Recognition." arXiv:1512.03385, 2015. https://arxiv.org/abs/1512.03385
- **Ba, J. L., Kiros, J. R. & Hinton, G. E.** "Layer Normalization." arXiv:1607.06450, 2016. https://arxiv.org/abs/1607.06450
- **Xiong, R. et al.** "On Layer Normalization in the Transformer Architecture." arXiv:2002.04745, 2020. https://arxiv.org/abs/2002.04745
- **Elhage, N. et al.** "A Mathematical Framework for Transformer Circuits." Anthropic, December 2021. https://transformer-circuits.pub/2021/framework/index.html
- **Su, J., Lu, Y., Pan, S., Murtadha, A., Wen, B. & Liu, Y.** "RoFormer: Enhanced Transformer with Rotary Position Embedding." arXiv:2104.09864, 2021. https://arxiv.org/abs/2104.09864
- **Press, O., Smith, N. A. & Lewis, M.** "Train Short, Test Long: Attention with Linear Biases Enables Input Length Extrapolation" (ALiBi). arXiv:2108.12409, 2021. https://arxiv.org/abs/2108.12409
- **Chen, S., Wong, S., Chen, L. & Tian, Y.** "Extending Context Window of Large Language Models via Positional Interpolation." Meta, arXiv:2306.15595, 2023. https://arxiv.org/abs/2306.15595
- **Haviv, A., Ram, O., Press, O., Izsak, P. & Levy, O.** "Transformer Language Models without Positional Encodings Still Learn Positional Information." arXiv:2203.16634, 2022. https://arxiv.org/abs/2203.16634
- **Clark, K., Khandelwal, U., Levy, O. & Manning, C. D.** "What Does BERT Look At? An Analysis of BERT's Attention." BlackboxNLP 2019. arXiv:1906.04341. https://arxiv.org/abs/1906.04341
- **Voita, E., Talbot, D., Moiseev, F., Sennrich, R. & Titov, I.** "Analyzing Multi-Head Self-Attention: Specialized Heads Do the Heavy Lifting, the Rest Can Be Pruned." arXiv:1905.09418, 2019. https://arxiv.org/abs/1905.09418
- **Jain, S. & Wallace, B. C.** "Attention is not Explanation." arXiv:1902.10186, 2019; and **Wiegreffe, S. & Pinter, Y.** "Attention is not not Explanation." arXiv:1908.04626, 2019. https://arxiv.org/abs/1902.10186 and https://arxiv.org/abs/1908.04626
- **Geva, M., Schuster, R., Berant, J. & Levy, O.** "Transformer Feed-Forward Layers Are Key-Value Memories." EMNLP 2021. arXiv:2012.14913. https://arxiv.org/abs/2012.14913
- **Meng, K., Bau, D., Andonian, A. & Belinkov, Y.** "Locating and Editing Factual Associations in GPT." arXiv:2202.05262, 2022; and **Hase, P., Bansal, M., Kim, B. & Ghandeharioun, A.** "Does Localization Inform Editing?" arXiv:2301.04213, 2023. https://arxiv.org/abs/2202.05262 and https://arxiv.org/abs/2301.04213
- **Olsson, C. et al.** "In-context Learning and Induction Heads." Anthropic, 2022. arXiv:2209.11895. https://arxiv.org/abs/2209.11895
- **Wang, T., Roberts, A. et al.** "What Language Model Architecture and Pretraining Objective Work Best for Zero-Shot Generalization?" arXiv:2204.05832, 2022. https://arxiv.org/abs/2204.05832
- **Dao, T., Fu, D. Y., Ermon, S., Rudra, A. & Ré, C.** "FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness." arXiv:2205.14135, 2022. https://arxiv.org/abs/2205.14135
- **Child, R., Gray, S., Radford, A. & Sutskever, I.** "Generating Long Sequences with Sparse Transformers." arXiv:1904.10509, 2019. https://arxiv.org/abs/1904.10509
- **Katharopoulos, A., Vyas, A., Pappas, N. & Fleuret, F.** "Transformers are RNNs: Fast Autoregressive Transformers with Linear Attention." arXiv:2006.16236, 2020. https://arxiv.org/abs/2006.16236
- **Gu, A. & Dao, T.** "Mamba: Linear-Time Sequence Modeling with Selective State Spaces." arXiv:2312.00752, 2023. https://arxiv.org/abs/2312.00752
- **Jelassi, S., Brandfonbrener, D., Kakade, S. M. & Malach, E.** "Repeat After Me: Transformers are Better than State Space Models at Copying." arXiv:2402.01032, 2024. https://arxiv.org/abs/2402.01032
- **Shazeer, N. et al.** "Outrageously Large Neural Networks: The Sparsely-Gated Mixture-of-Experts Layer." arXiv:1701.06538, 2017; and **Fedus, W., Zoph, B. & Shazeer, N.** "Switch Transformers." arXiv:2101.03961, 2021. https://arxiv.org/abs/1701.06538 and https://arxiv.org/abs/2101.03961
- **Jiang, A. Q. et al. (Mistral AI).** "Mixtral of Experts." arXiv:2401.04088, 2024. https://arxiv.org/abs/2401.04088
- **OpenAI.** "gpt-oss-120b & gpt-oss-20b Model Card." August 2025. arXiv:2508.10925. https://arxiv.org/abs/2508.10925
- **Liu, N. F. et al.** "Lost in the Middle: How Language Models Use Long Contexts." arXiv:2307.03172, 2023. https://arxiv.org/abs/2307.03172

---

## Glossary

| Term | Definition |
|------|------------|
| **Transformer** | A neural network architecture built from stacked blocks of attention and feed-forward layers, joined by a residual stream; introduced by Vaswani and colleagues in 2017. |
| **Recurrent neural network (RNN)** | A network that reads a sequence one token at a time, carrying a fixed-size hidden state from step to step. |
| **LSTM** | Long short-term memory: an RNN with a protected memory cell and learned gates, designed to carry information over longer spans. |
| **Encoder-decoder** | A two-part design in which an encoder reads the input and a decoder generates the output while consulting the encoder. |
| **Attention** | A mechanism in which each token computes a weighted average of other tokens' values, with weights based on how well its query matches their keys. |
| **Self-attention** | Attention in which queries, keys, and values all come from the same sequence. |
| **Cross-attention** | Attention in which a decoder's queries are matched against keys and values from an encoder's output. |
| **Query, key, value** | Three vectors each token computes from its own vector with learned matrices: what it looks for, what it advertises, and what it hands over. |
| **Softmax** | A function that turns a list of scores into positive weights summing to 1, exaggerating the differences between them. |
| **Attention head** | One independent attention operation with its own query, key, and value matrices; multi-head attention runs several side by side. |
| **Feed-forward layer (MLP)** | A small two-layer network applied to each token separately within every transformer block; holds most of a standard transformer's parameters. |
| **Residual stream** | The running vector for each token that every layer reads from and adds its output to; a shared workspace through the model. |
| **Layer normalization** | Rescaling a token's vector to a standard average and spread so values stay in a workable range across many layers. |
| **Pre-LN** | Placing layer normalization at the input of each sublayer rather than after the addition, which makes training more stable. |
| **Positional encoding** | Information added to or built into a transformer so that attention can take word order into account. |
| **RoPE** | Rotary position embedding: rotating queries and keys by position-dependent angles so attention scores depend on relative distance. |
| **Causal mask** | A rule that blocks each position from attending to later positions, by setting those scores to negative infinity before the softmax. |
| **Decoder-only model** | A transformer using only causally masked self-attention, trained to predict the next token; the GPT family's design. |
| **Encoder-only model** | A transformer using bidirectional self-attention, in which every token sees the whole input; BERT's design. |
| **Quadratic cost** | The growth of attention's work with the square of sequence length, because every token is scored against every other. |
| **FlashAttention** | An exact, hardware-aware way of computing attention in blocks within fast on-chip memory, cutting memory use and memory traffic. |
| **Sparse attention** | Attention in which each token scores only a chosen subset of other tokens, such as a nearby window. |
| **State-space model** | A sequence model that updates a fixed-size state token by token but can be trained in parallel; Mamba is an example. |
| **Mixture of experts (MoE)** | A layer with many expert MLPs and a router that sends each token to a few of them, so total parameters far exceed active ones. |
| **Active parameters** | The parameters actually used to process a given token in a mixture-of-experts model, as opposed to all the parameters stored. |
