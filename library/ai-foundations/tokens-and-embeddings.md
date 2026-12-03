---
type: concept-primer
title: "Tokens and Embeddings: Text as Numbers"
status: review
node: ai-foundations.tokens-and-embeddings
written: 2026-11-25
reviews: []
---
# Tokens and Embeddings: Text as Numbers

To GPT-4o, "strawberry" is not one thing. At the start of a line, OpenAI's own tokenizer splits it into three pieces, "st", "raw", and "berry"; after a space, " strawberry" is a single piece with an entirely different ID number. The model never receives the letters s-t-r-a-w-b-e-r-r-y, only those numbers, which is one proposed reason so many fluent chatbots, asked in 2024 how many r's "strawberry" contains, got it wrong. Before a language model can do anything with text, the text must become numbers, and that happens in two steps. **Tokenization** chops text into pieces from a fixed menu and replaces each piece with an ID. **Embedding** swaps each ID for a long list of numbers that the model learned during training, arranged so that pieces used in similar ways end up near each other. These two steps explain a surprising share of model quirks: trouble with spelling and arithmetic, higher bills for speakers of some languages, "unspeakable" words that made chatbots misbehave, and the famous claim that king − man + woman = queen.

Sister primers: [Neural Networks and How They Learn](neural-networks-and-learning.md), [Transformers and Attention](transformers-and-attention.md)

---

## I. Why Models Need Numbers

A neural network, as the sister primer describes, is a very large arithmetic machine. Numbers go in, get multiplied and added, and numbers come out; learning means nudging the multipliers until the outputs improve. There is no slot for the letter "q" or the word "queen". So every language model begins by converting text into numbers and ends by converting numbers back into text.

The obvious conversion, using the code numbers computers already assign to characters, preserves the text but tells the model nothing about it. In the Unicode standard, "a" is 97 and "b" is 98, but "b" is not "more" than "a" in any useful sense, and the codes for "cat" say nothing about cats. Modern models use two stages instead:

1. **Tokenization** (Sections II–IV). Split the text into chunks called **tokens**, drawn from a fixed list called the **vocabulary**, and replace each chunk with its ID number. This is a fixed program, settled before the model is trained, and it never changes afterward.
2. **Embedding** (Sections V–VIII). Replace each ID with a list of hundreds or thousands of numbers, called a **vector**, that the model learns during training. These vectors are where something like meaning first shows up.

The output end runs the pipeline backward. The model produces a score for every token in its vocabulary, one token is chosen, and its ID is turned back into text. How that choice is made belongs to the inference primer in this tier. Everything the model ever reads or writes passes through the vocabulary, so the vocabulary's quirks become the model's quirks.

---

## II. Choosing the Pieces: Characters, Words, or Something Between

What should count as one token? There are three broad options, and each has a cost.

| Unit | Vocabulary | Strength | Weakness |
|------|------------|----------|----------|
| Characters | Small for one alphabet; Unicode defines well over 100,000 characters | Can write anything, spelling is visible | Sequences are long, and the model must learn from scratch that c-a-t is a unit |
| Whole words | Enormous and never complete | Short sequences, each unit meaningful | Names, typos, compounds, and new words have no entry |
| Subwords | Tens to hundreds of thousands of pieces | Common words are one piece; rare words are built from parts | Splits can be arbitrary and hide spelling |

**Characters** keep everything but make sequences several times longer. Longer sequences mean more computation for every sentence, and the model has to spend effort assembling letters into words before it can do anything interesting.

**Whole words** fail on anything outside the list. Rico Sennrich and colleagues noted in 2016 that neural translation systems of the time typically limited their vocabularies to 30,000–50,000 words, so anything else (a rare name, a fresh compound like the German *Abwasserbehandlungsanlage*, "sewage water treatment plant") was replaced with a generic "unknown" placeholder.

**Subwords** split the difference. Frequent words get their own token, and rarer words are assembled from reusable pieces. In all three of OpenAI's published tokenizers, " tokenization" becomes " token" + "ization". Because the menu always includes the smallest units (single characters, or single bytes), every possible string can still be written, just with more pieces. Nearly every major language model today uses subwords, and the dominant way of choosing them is byte-pair encoding.

---

## III. Byte-Pair Encoding

### A compression trick turned into a vocabulary

In 1994 Philip Gage published a simple data-compression method in *The C Users Journal*: find the most common pair of adjacent bytes in a file, replace every occurrence with a single unused byte, and repeat. He called it **byte-pair encoding (BPE)**. In a paper posted in 2015 and published at ACL in 2016, Rico Sennrich, Barry Haddow, and Alexandra Birch of the University of Edinburgh adapted it to build a translation vocabulary. The procedure:

1. Write every word in the training text as a sequence of single characters, plus an end-of-word marker (shown here as `_`).
2. Count every pair of adjacent symbols across the whole text.
3. Merge the most frequent pair into a new symbol and add it to the vocabulary.
4. Repeat until the vocabulary reaches a chosen size. The final size is the starting characters plus the number of merges, and the number of merges is the only setting.

Here is the toy word list from the code in Sennrich's paper, run through the first five merges. The text contains "low" 5 times, "lower" 2 times, "newest" 6 times, and "widest" 3 times.

| Merge | Pair merged | Times the pair appears | Effect |
|-------|-------------|------------------------|--------|
| 1 | e + s → es | 9 (in newest and widest) | n e w **es** t _ |
| 2 | es + t → est | 9 | n e w **est** _ |
| 3 | est + _ → est_ | 9 | n e w **est_** |
| 4 | l + o → lo | 7 (in low and lower) | **lo** w _ |
| 5 | lo + w → low | 7 | **low** _ and **low** e r _ |

After five merges, the word "lowest", which never appeared in the training text, comes out as **low** + **est_**: two meaningful pieces instead of an "unknown" placeholder. To tokenize new text, the tokenizer replays the learned merges in the order it learned them. Frequent words end up as single tokens; rare words split into familiar parts. Sennrich's team found that this let their translation system handle and even produce words it had never seen, and it beat a dictionary-lookup baseline by up to 1.1 and 1.3 BLEU points (a standard translation-quality score) on English→German and English→Russian.

### Byte-level BPE

Starting from characters has a problem: Unicode is huge. When OpenAI built GPT-2, Alec Radford and colleagues (2019) noted that a character-based starting vocabulary would exceed 130,000 symbols before a single merge. Their fix was to start from **bytes** instead. Computers store any text, whether English, Arabic, emoji, or program code, as a sequence of bytes using the UTF-8 standard, and there are only 256 possible byte values. Starting BPE from those 256 means nothing is ever "unknown": in the worst case, a string is spelled out byte by byte. They also stopped merges from crossing between letters, digits, and punctuation (so "dog", "dog.", and "dog!" don't each consume separate vocabulary slots), with an exception for spaces.

GPT-2's released files show the result: 256 byte tokens, 50,000 learned merges, and one special end-of-text marker, for a vocabulary of 50,257. Two consequences from GPT-2's design persist in its descendants:

- **The space belongs to the word that follows it.** " strawberry" (with a leading space) and "strawberry" are different tokens, and so is "Strawberry". The model must learn separately that these are the same word.
- **Byte fallback is uneven.** A character not covered by merges costs one token per byte, and many non-Latin characters take two to four bytes each (Section IV).

Other families use relatives of the same idea. Google's Gemma 3 uses the SentencePiece toolkit (Taku Kudo and John Richardson, 2018) with "byte fallback" for anything not in its vocabulary.

### How big are vocabularies?

Vocabularies have grown steadily. The figures below are the number of rows in each model's embedding table as published in its configuration file or tokenizer library; they can include reserved and special-purpose slots.

| Tokenizer or model family | Released | Vocabulary size (as of November 2026) |
|---------------------------|----------|---------------------------------------|
| GPT-2 | 2019 | 50,257 |
| Llama 2 (Meta) | 2023 | 32,000 |
| GPT-3.5 and GPT-4 (`cl100k_base`) | 2023 | about 100,000 |
| Llama 3 (Meta) | 2024 | 128,256 |
| GPT-4o (`o200k_base`) | 2024 | about 200,000 |
| Qwen3 (Alibaba) | 2025 | 151,936 |
| Gemma 3 (Google) | 2025 | 262,144 |

Bigger vocabularies mean fewer tokens per sentence, so more text fits in the same computation. Meta's Llama 3 report (2024) says its new 128K-token vocabulary, which combined 100,000 tokens from OpenAI's tiktoken tokenizer with 28,000 extra tokens for non-English languages, improved compression on a sample of English from 3.17 to 3.94 characters per token compared with Llama 2's tokenizer. For English prose, OpenAI's help documentation gives a rule of thumb of about 4 characters, or three-quarters of a word, per token. The price of a big vocabulary is that every token needs its own row of learned numbers (Section V).

---

## IV. What Tokenization Explains

### Spelling and counting letters

The model receives "st", "raw", "berry" as three ID numbers. Nothing in an ID says which letters it contains. A model can only learn that "berry" contains two r's indirectly, for example from text where words are spelled out letter by letter. So asking a model to count letters means asking about information that is, at best, stored implicitly.

How much tokenization explains letter-counting failures is debated:

- **The tokenization account.** Xiang Zhang, Juntai Cao, and Chenyu You (2024) argued that grouping letters into tokens is a key barrier. When they separated the items to be counted with spaces or commas so that each fell into its own token, counting accuracy improved substantially (by 13–40% over plain BPE in their tests), and it was best when every letter was its own token.
- **The counting account.** Tairan Fu, Pedro Reviriego, and colleagues (December 2024) tested many models on many words and found that the models could identify which letters a word contains but failed to count them. Errors rose sharply when a letter appeared more than once, and the error rate was similar whether the two copies sat in the same token or in different tokens. They concluded that tokenization "is not the fundamental issue" and that the difficulty is the counting itself.

"Strawberry" fits both stories: two of its three r's sit inside one token ("berry"), and the hard part is a repeated letter. The question is still open; what both accounts agree on is that the model is not looking at letters the way a reader does.

### Numbers and arithmetic

Numbers get chopped up too, and how they are chopped differs by tokenizer. Running OpenAI's open-source tiktoken library on "1234567":

| Tokenizer | Pieces |
|-----------|--------|
| GPT-2 | 123 · 45 · 67 |
| `cl100k_base` (GPT-3.5, GPT-4) and `o200k_base` (GPT-4o) | 123 · 456 · 7 |

GPT-2's split follows the accidents of BPE frequency counts: some three-digit strings happened to get tokens and others didn't. Aaditya Singh (University College London) and DJ Strouse (Google DeepMind) illustrated this in 2024 with GPT-3's tokenizer, where "710" is a single token but "711" splits into "7" and "11". Later designs imposed rules. OpenAI's `cl100k_base` cuts numbers into chunks of up to three digits starting from the left; Meta's Llama 1 and 2, Google's PaLM, and Mistral split every digit separately, and the Gemma 3 report says its tokenizer does too.

The direction matters. When you add numbers on paper, you line them up by their last digit, because ones go with ones and thousands with thousands. Chunking from the left breaks that alignment whenever two numbers have different lengths. Singh and Strouse tested GPT-3.5 on adding numbers of 7 to 9 digits with eight worked examples in the prompt. With the default left-to-right chunks it was right 75.6% of the time; when commas were inserted every three digits from the right (1,234,567), forcing chunks that line up by place value, it was right 97.8% of the time. When the answer was longer than both inputs because of a final carry, left-to-right accuracy fell to 8.25%, and the mistakes were strikingly regular: the model almost always got the fourth digit wrong. Later GPT-4 versions narrowed the gap but did not close it.

### Not every language costs the same

In a NeurIPS 2023 paper titled "Language Model Tokenizers Introduce Unfairness Between Languages," Aleksandar Petrov, Emanuele La Malfa, Philip Torr, and Adel Bibi of the University of Oxford measured this directly. They used FLORES-200, a set of the same 2,000 sentences translated by people into 200 languages, and counted how many tokens each of 17 tokenizers needed for each language relative to English (the **tokenization premium**). For `cl100k_base`, the tokenizer behind ChatGPT and GPT-4 at the time:

| Language | Tokens needed relative to English |
|----------|-----------------------------------|
| English | 1.00 |
| Portuguese | 1.48 |
| Italian | 1.64 |
| Chinese (Simplified) | 1.91 |
| Bulgarian | 2.64 |
| Standard Arabic | 3.04 |
| Burmese | 11.70 |
| Shan | 15.05 |

The authors spelled out three consequences. Services that charge per token cost more for the same content. More tokens take longer to process. And a fixed-size context window holds less text, so some users can fit far less material into a single request.

The cause is the tokenizer's training text. A vocabulary built mostly from English spends its merges on English pieces; other scripts fall back toward single bytes. The Bulgarian word "защо" ("why") has four letters, but each Cyrillic letter is two bytes in UTF-8, and GPT-2 needed six tokens for it. Newer, larger vocabularies help. Running tiktoken in November 2026, "защо" takes 6 tokens in GPT-2, 4 in `cl100k_base`, and 2 in `o200k_base`; the Arabic "لماذا" ("why") takes 5, 5, and 2. Simply dropping tokenizers doesn't fix fairness either: Petrov's team found that the same text written as raw bytes is over four times longer for Burmese or Tibetan than for Chinese, because scripts differ in how many bytes they spend per character.

### Glitch tokens: SolidGoldMagikarp

On February 5, 2023, Jessica Rumbelow and Matthew Watkins, working in the SERI-MATS research program, published a post titled "SolidGoldMagikarp (plus, prompt generation)." While studying the embedding vectors of GPT-style models (Section V), they found a cluster of odd tokens sitting closest to the center of the whole cloud of 50,257 token vectors: strings such as " SolidGoldMagikarp", " TheNitromeFan", " petertodd", and "cloneembedreportprint". When they asked GPT-3 models and ChatGPT to simply repeat these strings, the models often couldn't. They evaded, insulted the user, or substituted other words. Asked to repeat " SolidGoldMagikarp", one GPT-3 model answered "distribute".

The leading explanation is a mismatch between two datasets. The tokenizer's vocabulary was built from one collection of text, and the model was trained on another, more filtered one. Strings that were frequent in the first but nearly absent from the second got their own tokens, but the model almost never saw them during training, so their learned vectors were barely trained (Section V explains why). Readers of the post traced several of the strings to usernames of extremely prolific posters on r/counting, a Reddit forum where people count upward one comment at a time. The authors reported on February 14, 2023, that ChatGPT appeared to have been patched; in OpenAI's later `cl100k_base` tokenizer, " SolidGoldMagikarp" is no longer one token but five ordinary ones. In 2024, Sander Land and Max Bartolo of Cohere published methods to detect such **under-trained tokens** automatically from a model's weights, and found them across a wide range of model families.

---

## V. Embeddings: A Learned Lookup Table

Once text is a list of IDs, the model's first step is almost embarrassingly simple. It keeps a table, the **embedding table** or **embedding matrix**, with one row for every token in the vocabulary. Each row is a vector: a list of numbers whose length is called the **dimension**. Token ID 1234 means "fetch row 1234". There is no calculation, only a lookup.

The dimension varies by model: 768 numbers per token in the smallest GPT-2, 4,096 in Meta's Llama 3.1 8B. The table can be large. Llama 3.1 8B's vocabulary of 128,256 tokens times 4,096 numbers per row is about 525 million numbers, roughly 6.5% of the model's 8 billion parameters, spent on the input table alone. This is the cost side of the vocabulary-size trade-off in Section III.

The numbers are **learned**. Before training, every row is random. During training (the sister primer explains gradient descent), each time a token appears in a training example, its row gets nudged in whatever direction would have made the model's prediction slightly better. Over billions of examples, rows for tokens that behave similarly get pushed into similar positions. A token that never appears in training never gets nudged and keeps a nearly meaningless vector. That is the glitch-token story from Section IV, seen from the inside.

Why a long list of numbers rather than one number per token? One number can only place tokens along a single line, where every token is either "more" or "less" than another. With thousands of coordinates, a token can be close to another in some respects and far in others: "Paris" can be near "London" (both capitals) and near "French" (same country) at once. Training does not attach labels to individual coordinates. Nothing tells coordinate 17 to mean "gender" or "plural"; whatever structure exists shows up in **directions** and **distances** that involve many coordinates together.

The usual way to compare two vectors is **cosine similarity**: it measures whether two vectors point in the same direction, ignoring how long they are. Pointing the same way scores 1, perpendicular scores 0, and opposite scores −1. The [Embeddings Engineering](../agent-systems/embeddings-engineering.md) primer covers the practical choices among similarity measures.

---

## VI. The Geometry of Meaning

### "You shall know a word by the company it keeps"

Why should training on prediction put similar words near each other? The idea predates neural networks by decades. In "Distributional Structure" (1954), the linguist Zellig Harris argued that "difference of meaning correlates with difference of distribution": words that mean similar things occur in similar surroundings. His example was that "oculist" and "eye-doctor" appear in almost the same contexts, while "oculist" and "lawyer" do not. In 1957 the British linguist J. R. Firth put it memorably: "You shall know a word by the company it keeps!" Together these ideas are called the **distributional hypothesis**.

A model trained to predict words exploits this automatically. If "oculist" and "eye-doctor" must help predict the same neighbors ("appointment", "glasses", "examined"), the simplest way to serve both is to give them similar vectors. Meaning, on this view, is read off from patterns of use. Whether that is all meaning is a separate argument (Section XI).

### word2vec

In 2013 Tomas Mikolov, Kai Chen, Greg Corrado, and Jeffrey Dean at Google introduced **word2vec**, two deliberately simple models for learning word vectors from raw text. One, skip-gram, learns to predict the words around a given word; the other, continuous bag-of-words, predicts a word from the words around it. They were cheap enough to train on billions of words; the paper reports learning high-quality vectors from a 1.6-billion-word dataset in under a day. Google released 300-dimensional vectors for 3 million words and phrases, trained on about 100 billion words of Google News. The project page shows the flavor: the nearest words to "france" were spain, belgium, netherlands, italy, and switzerland. No one told the model these are countries; it inferred that from how the words are used.

### King − man + woman

That same year, Mikolov, Wen-tau Yih, and Geoffrey Zweig at Microsoft Research reported that relationships between words often show up as consistent **offsets**: the step from "apple" to "apples" points roughly the same way as the step from "car" to "cars". Their most famous example was that "King − Man + Woman" lands very close to "Queen." In words: find the direction that leads from "man" to "woman", start at "king", take that step, and look for the nearest word.

To measure this at scale, the Google team built an analogy test with 8,869 semantic questions (Paris is to France as Tokyo is to ?) and 10,675 grammatical ones (big is to bigger as small is to ?), scored as correct only on an exact match. The project page reports best results above 70%. The result became the standard illustration that word vectors capture meaning.

### What the famous example hides

Later work found the picture was messier.

- **The answer is never allowed to be an input.** In the original word2vec code, and in the popular gensim library, the search for the answer skips the three words in the question. In "Fair Is Better than Sensational: Man Is to Doctor as Woman Is to Doctor" (*Computational Linguistics*, 2020), Malvina Nissim, Rik van Noord, and Rob van der Goot of the University of Groningen removed that restriction and reran the standard analogy test on the Google News vectors. Accuracy with the standard method fell from 0.71 to 0.21. Most often the "answer" was simply one of the inputs, as in "man is to king as woman is to king". In other words, the computed point is frequently still closest to "king"; the rule that excludes "king" is doing much of the work.
- **Neighborhoods do some of the work.** Nissim's team cite earlier analyses, including Tal Linzen's in 2016, arguing that much of the apparent success reflects which words already sit near each other rather than a clean "gender direction". "Queen" is near "king" to begin with.
- **Biased analogies need the same care.** A widely cited 2016 paper by Tolga Bolukbasi and colleagues was titled "Man is to Computer Programmer as Woman is to Homemaker?" Nissim and colleagues argued that several famous biased analogies were distorted by the exclusion rule (a query like "man is to doctor as woman is to ?" cannot return "doctor") and by researchers choosing which outputs to report. They are explicit that embeddings do encode human biases; Aylin Caliskan, Joanna Bryson, and Arvind Narayanan demonstrated that in *Science* in 2017 using a different, association-based test. Their point is that analogies are a poor tool for measuring it.

The durable finding is the general one: vectors learned from patterns of use place related words near each other, and some relationships form rough, consistent directions. The tidy arithmetic is an idealization.

---

## VII. One Word, Many Meanings: Static vs. Contextual Embeddings

word2vec gives each word exactly one vector, a **static embedding**. That creates a problem for a word like "bank". In "we sat on the bank of the river" and "the bank approved the loan", the word means different things, but a static model has one vector for both, a blend weighted by how often each sense appears in its training text.

A modern language model's embedding table is also static: the token " bank" has one row, fetched identically in both sentences. But that row is only the starting point. Each layer of the model updates every token's vector using information from the surrounding tokens (the mechanism, attention, is the subject of the [Transformers and Attention](transformers-and-attention.md) primer). By the upper layers, " bank" next to "river" and " bank" next to "loan" carry different vectors. These are **contextual embeddings**. They were popularized in 2018 by ELMo, from Matthew Peters and colleagues at the Allen Institute for AI and the University of Washington, and by BERT, from Jacob Devlin and colleagues at Google.

Kawin Ethayarajh of Stanford measured how contextual these vectors really are (EMNLP 2019), examining ELMo, BERT, and GPT-2. Two findings matter here:

- Vectors for the same word in different sentences stayed more similar to each other than to other words' vectors, but much less so in upper layers. In every layer, on average less than 5% of the variation in a word's contextual vectors could be captured by any single static vector for that word.
- The vectors were **anisotropic**: crowded into a narrow cone rather than spread evenly in all directions. As a result, even unrelated words can have fairly high cosine similarity, which makes raw internal vectors a poor ruler for meaning.

So the answer to "what is the vector for 'bank'?" depends on where you look. At the input there is one vector per token; inside the model there is a different vector for every occurrence, at every layer.

---

## VIII. Sentence Embeddings for Search Are a Different Thing

Search engines and retrieval systems built on "embeddings" use yet another kind of vector: one vector for a whole sentence, paragraph, or document, so that a question and the passage that answers it sit close together. These are not the model's input token embeddings, and they are not its raw internal vectors either.

| Kind of vector | One per | Trained to | Used for |
|----------------|---------|------------|----------|
| Token embedding (input table) | Token in the vocabulary | Be a good starting point for next-token prediction | First step inside a language model |
| Contextual vector | Token occurrence, at each layer | Support the model's own prediction task | Internal computation |
| Sentence embedding | Whole text | Place matching texts close and non-matching texts far apart | Search, clustering, retrieval |

The gap between the second and third rows was measured by Nils Reimers and Iryna Gurevych of TU Darmstadt in their 2019 Sentence-BERT paper. They tested BERT's raw outputs as sentence vectors on seven benchmarks that score how well a system's similarity judgments agree with human ratings. Averaging BERT's output vectors scored 54.81 on average, and using BERT's special summary token scored 29.19. Both were worse than simply averaging static GloVe word vectors, which scored 61.32. BERT could be used to judge similarity by reading two sentences together, but finding the most similar pair among 10,000 sentences that way takes about 50 million passes through the model, around 65 hours by their estimate. Their fix was to fine-tune BERT on pairs of sentences labeled by how they relate (for example, whether one implies or contradicts the other, or how similar people judged them), producing one vector per sentence, so that each sentence is processed once (about 5 seconds for the same 10,000) and comparisons become cheap vector arithmetic.

Dedicated sentence-embedding models today are built on the same principle, often starting from a large language model and then training on matched pairs. Which one to choose, how many dimensions to keep, and how to store and search millions of vectors are engineering questions covered in [Embeddings Engineering](../agent-systems/embeddings-engineering.md).

---

## IX. How We Know

- **Tokenizers are inspectable.** Many tokenizers are published, so anyone can check how text splits. The splits for "strawberry", "1234567", "защо", and " SolidGoldMagikarp" in this primer come from running OpenAI's open-source tiktoken library in November 2026.
- **Subwords beat word lists (Sennrich, Haddow, and Birch, 2016).** BPE subwords let translation systems handle unseen words and improved quality on the WMT 2015 English→German and English→Russian tasks by up to 1.1 and 1.3 BLEU over a dictionary baseline.
- **Byte-level BPE (Radford and colleagues, 2019).** The GPT-2 report and its released files document the 256-byte starting point and the 50,257-token vocabulary.
- **Language premiums (Petrov and colleagues, 2023).** Token counts for the same 2,000 FLORES-200 sentences across 200 languages and 17 tokenizers.
- **Number tokenization and arithmetic (Singh and Strouse, 2024).** Changing only how digits were grouped moved GPT-3.5's 8-shot addition accuracy from 75.6% to 97.8%, with stereotyped errors at token boundaries.
- **Letter counting (Zhang, Cao, and You, 2024; Fu and colleagues, 2024).** Controlled tests that point to tokenization and to counting itself, respectively.
- **Glitch tokens (Rumbelow and Watkins, 2023; Land and Bartolo, 2024).** Found first by inspecting embedding geometry, then detected systematically from model weights across many models.
- **Word vectors and analogies (Mikolov and colleagues, 2013).** A 19,544-question analogy test on which offset arithmetic scored above 70%.
- **The analogy caveat (Nissim, van Noord, and van der Goot, 2020).** The same test with input words allowed: accuracy fell from 0.71 to 0.21.
- **Contextuality (Ethayarajh, 2019).** Self-similarity of a word's vectors falls in upper layers; under 5% of their variation is captured by a single static vector.
- **Sentence vectors (Reimers and Gurevych, 2019).** Raw BERT outputs scored below averaged GloVe vectors on similarity benchmarks until trained on sentence pairs.

---

## X. Common Misconceptions

| Misconception | What's actually true |
|---------------|----------------------|
| A language model reads letters and words the way we do. | It receives token IDs. Spelling is not directly visible; "strawberry" arrives as three numbers (or one, after a space). |
| One token is one word. | OpenAI's rule of thumb for English is about three-quarters of a word per token, and the ratio varies widely: the same sentence can take many times more tokens in another language. |
| Letter-counting failures are fully explained by tokenization. | That is one proposed explanation. Fu and colleagues (2024) found errors track repeated letters, not token boundaries; Zhang and colleagues (2024) found separating letters into tokens helps. The question is open. |
| Every language costs the same to process. | Petrov and colleagues (2023) found `cl100k_base` needed about 1.5 times as many tokens as English for Portuguese, 3 times for Arabic, and 15 times for Shan for the same content. |
| king − man + woman = queen shows word vectors do clean analogy arithmetic. | The standard method forbids returning any input word. With that rule removed, accuracy on the standard test fell from 0.71 to 0.21, usually because the closest word was an input such as "king". |
| Each coordinate of an embedding stands for a feature like "gender" or "royalty". | Training assigns no labels to coordinates. Regularities show up as directions and distances involving many coordinates at once. |
| Inside a chatbot, every word has one fixed vector. | Only at the input. Each layer updates the vector using context, so "bank" by a river and "bank" with a loan diverge in upper layers. |
| The vectors a search system stores are the same as a chatbot's internal embeddings. | Search uses separate sentence-embedding models trained on matched pairs. Raw internal vectors from BERT scored worse than averaged GloVe word vectors on similarity benchmarks. |

---

## XI. Open Questions

- **Can models drop tokenizers entirely?** Byte-level and character-level models avoid fixed vocabularies but face much longer sequences. In December 2024, Artidoro Pagnoni and colleagues at Meta introduced the Byte Latent Transformer, which groups bytes into variable-length patches on the fly, and reported that it matched Llama 3 in compute-matched tests at up to 8 billion parameters while being more robust to typos and better at character-level tasks. As of November 2026, the open model families in Section III's table still use fixed subword vocabularies.
- **What would a fair tokenizer look like?** Petrov and colleagues argued for tokenizers that give every language similar token counts for the same content. Bigger, more multilingual vocabularies help, but each extra token costs a row of learned numbers and needs enough training text to learn it well, as glitch tokens show.
- **Why exactly do models fail at letter counting?** The tokenization and counting accounts make different predictions, and the 2024 studies disagree. Models that see bytes directly offer one way to test it.
- **How much of meaning is in the geometry?** Emily Bender and Alexander Koller (2020) argued that a system trained only on the form of language cannot learn meaning, because meaning connects words to things and intentions outside language. Steven Piantadosi and Felix Hill (2022) countered that language models may capture important aspects of meaning through the relationships among their internal representations, much as some theories of human concepts propose. The debate is unresolved.
- **How linear is the structure?** Analogy arithmetic turned out to be partly an artifact, yet some relationships do form consistent directions. Whether concepts generally correspond to directions inside contextual models is an active research question, taken up in the interpretability primer in this tier.

---

## Check Your Understanding

Answer each question before opening its answer. Run `bun run learn -- quiz ai-foundations.tokens-and-embeddings` to record how you did and schedule reviews.

1. [recall] How does byte-pair encoding build a vocabulary, and what does GPT-2's byte-level version start from?
   <details><summary>Answer</summary>

   It starts with the smallest units, counts every pair of adjacent symbols in the training text, merges the most frequent pair into a new symbol, and repeats until the vocabulary reaches a chosen size; new text is split by replaying the merges in the order they were learned. GPT-2's byte-level version starts from the 256 possible byte values instead of characters, so any text can be represented without an "unknown" token, and its vocabulary ends at 50,257 tokens.
   </details>

2. [explain] Why does the same sentence cost far more tokens in Burmese or Shan than in English under a tokenizer like `cl100k_base`?
   <details><summary>Answer</summary>

   The tokenizer's merges were learned from mostly English text, so English words and word pieces got their own tokens while other scripts fall back toward single characters or single bytes, and many non-Latin characters take two to four bytes each in UTF-8. Petrov and colleagues measured this on the same FLORES-200 sentences: `cl100k_base` needed about 11.7 times as many tokens for Burmese and 15 times for Shan as for English. That means higher per-token costs, slower processing, and less content fitting in the context window.
   </details>

3. [explain] Why did asking a model to repeat " SolidGoldMagikarp" produce strange behavior?
   <details><summary>Answer</summary>

   The string had its own token because it was frequent in the text used to build the tokenizer, but it almost never appeared in the more filtered text used to train the model. Embedding rows only get adjusted when their token appears in training, so this token's vector stayed nearly untrained, and Rumbelow and Watkins found it sitting near the center of the token cloud. The model had essentially no learned sense of the token, so it evaded, substituted words like "distribute", or behaved erratically.
   </details>

4. [misconception] A friend says king − man + woman = queen proves word vectors do exact analogy arithmetic. What is missing from that claim?
   <details><summary>Answer</summary>

   The standard search never allows the answer to be one of the input words. Nissim, van Noord, and van der Goot (2020) removed that restriction and reran the standard test on the Google News vectors. Accuracy fell from 0.71 to 0.21, usually because the computed point was still closest to an input word, as in "man is to king as woman is to king." Related words do cluster and some relationships form rough directions, but the tidy arithmetic depends heavily on the exclusion rule.
   </details>

5. [misconception] Is it true that, inside a modern language model, the word "bank" has one vector that it uses in every sentence?
   <details><summary>Answer</summary>

   Only at the input. The embedding table has one row for the token " bank", and it is fetched identically in every sentence. Each layer then updates that vector using the surrounding words, so "bank" near "river" and "bank" near "loan" end up with different contextual vectors. Ethayarajh (2019) found that in upper layers a word's vectors across sentences become much less similar to one another, and that a single static vector captures under 5% of their variation.
   </details>

6. [apply] A model asked to spell "Mississippi" one letter per line does it perfectly, yet when asked directly how many s's the word has, it answers wrong. Which side of the letter-counting debate does this observation support, and what prompt change would you try?
   <details><summary>Answer</summary>

   It fits the counting account of Fu and colleagues: the model evidently knows which letters the word contains, but Mississippi has four s's (and four i's), and their study found errors rise sharply when a letter appears more than once. It does not rule out a tokenization contribution. A practical fix draws on Zhang and colleagues' finding that counting improves when each item sits in its own token: have the model write the letters out separately first, then count them from that list.
   </details>

7. [apply] A team builds a new chat model, but reuses a tokenizer that was trained mostly on program source code from GitHub, while the model itself is trained mostly on novels. Predict two problems this mismatch could cause.
   <details><summary>Answer</summary>

   First, the vocabulary will be full of code-specific strings (variable names, markup fragments) that are rare in novels. Their embedding rows would barely be trained, creating under-trained "glitch" tokens like SolidGoldMagikarp that could trigger erratic behavior if they appear in a prompt. Second, everyday prose words that were uncommon in code would not have earned their own merges, so ordinary sentences would split into more, smaller tokens. This is the same mechanism that makes languages a tokenizer underrepresents more expensive: higher cost, slower processing, and less text per context window.
   </details>

8. [apply] To build a search feature that matches user questions to FAQ answers, a developer averages the rows of a chatbot's input embedding table for the words in each text and compares the averages with cosine similarity. Why will this likely work poorly, and what should they use instead?
   <details><summary>Answer</summary>

   Input embedding rows are static and carry no context, so "bank" in a question about rivers looks the same as "bank" in a question about loans, and the table was trained as a starting point for next-token prediction, not to place matching texts close together. Taking the model's raw internal vectors instead would not fully fix it: Reimers and Gurevych found averaged BERT outputs scored below even averaged GloVe vectors on similarity benchmarks, and Ethayarajh found such vectors crowd into a narrow cone. They should use a dedicated sentence-embedding model trained on matched text pairs, which produces one vector per text designed for this comparison.
   </details>

---

## Key References

- **Harris, Z. S.** "Distributional Structure." *Word* 10(2–3), 146–162, 1954. The distributional hypothesis. https://doi.org/10.1080/00437956.1954.11659520
- **Firth, J. R.** "A Synopsis of Linguistic Theory, 1930–1955." In *Studies in Linguistic Analysis* (Special volume of the Philological Society), 1–32. Oxford: Blackwell, 1957. Source of "You shall know a word by the company it keeps!" (p. 11).
- **Gage, P.** "A New Algorithm for Data Compression." *The C Users Journal* 12(2), 23–38, February 1994. The original byte-pair encoding.
- **Sennrich, R., Haddow, B. & Birch, A.** "Neural Machine Translation of Rare Words with Subword Units." *Proceedings of ACL 2016*, 1715–1725. arXiv:1508.07909. https://arxiv.org/abs/1508.07909
- **Radford, A., Wu, J., Child, R., Luan, D., Amodei, D. & Sutskever, I.** "Language Models are Unsupervised Multitask Learners." OpenAI, 2019. Byte-level BPE in GPT-2. https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf
- **Mikolov, T., Chen, K., Corrado, G. & Dean, J.** "Efficient Estimation of Word Representations in Vector Space." ICLR Workshop, 2013. word2vec and the analogy test set. arXiv:1301.3781. https://arxiv.org/abs/1301.3781
- **Mikolov, T., Yih, W. & Zweig, G.** "Linguistic Regularities in Continuous Space Word Representations." *Proceedings of NAACL-HLT 2013*, 746–751. The king − man + woman example. https://aclanthology.org/N13-1090/
- **Nissim, M., van Noord, R. & van der Goot, R.** "Fair Is Better than Sensational: Man Is to Doctor as Woman Is to Doctor." *Computational Linguistics* 46(2), 487–497, 2020. https://doi.org/10.1162/coli_a_00379
- **Petrov, A., La Malfa, E., Torr, P. H. S. & Bibi, A.** "Language Model Tokenizers Introduce Unfairness Between Languages." NeurIPS 2023. arXiv:2305.15425. https://arxiv.org/abs/2305.15425
- **Singh, A. K. & Strouse, D. J.** "Tokenization Counts: The Impact of Tokenization on Arithmetic in Frontier LLMs." 2024. arXiv:2402.14903. https://arxiv.org/abs/2402.14903
- **Rumbelow, J. & Watkins, M.** "SolidGoldMagikarp (plus, prompt generation)." LessWrong, February 5, 2023. The original glitch-token report. https://www.lesswrong.com/posts/aPeJE8bSo6rAFoLqg/solidgoldmagikarp-plus-prompt-generation
- **Land, S. & Bartolo, M.** "Fishing for Magikarp: Automatically Detecting Under-trained Tokens in Large Language Models." EMNLP 2024. arXiv:2405.05417. https://arxiv.org/abs/2405.05417
- **Fu, T., Ferrando, R., Conde, J., Arriaga, C. & Reviriego, P.** "Why Do Large Language Models (LLMs) Struggle to Count Letters?" 2024. arXiv:2412.18626. https://arxiv.org/abs/2412.18626
- **Zhang, X., Cao, J. & You, C.** "Counting Ability of Large Language Models and Impact of Tokenization." 2024. arXiv:2410.19730. https://arxiv.org/abs/2410.19730
- **Ethayarajh, K.** "How Contextual are Contextualized Word Representations? Comparing the Geometry of BERT, ELMo, and GPT-2 Embeddings." EMNLP 2019. arXiv:1909.00512. https://arxiv.org/abs/1909.00512
- **Reimers, N. & Gurevych, I.** "Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks." EMNLP 2019. arXiv:1908.10084. https://arxiv.org/abs/1908.10084
- **Grattafiori, A. et al. (Llama Team, Meta).** "The Llama 3 Herd of Models." 2024. Vocabulary design and compression figures. arXiv:2407.21783. https://arxiv.org/abs/2407.21783
- **Pagnoni, A. et al. (FAIR at Meta).** "Byte Latent Transformer: Patches Scale Better Than Tokens." 2024. arXiv:2412.09871. https://arxiv.org/abs/2412.09871

---

## Glossary

| Term | Definition |
|------|------------|
| **Token** | One chunk of text from a model's fixed vocabulary: a word, part of a word, a character, or a byte. |
| **Tokenizer** | The fixed program that splits text into tokens and converts them to ID numbers, and back. |
| **Vocabulary** | The complete list of tokens a model can read and write, each with its ID number. |
| **Token ID** | The integer that stands for a token; the model's actual input. |
| **Subword** | A token smaller than a whole word, such as "ization", used to build rare words from common parts. |
| **Byte-pair encoding (BPE)** | A method that builds a vocabulary by repeatedly merging the most frequent adjacent pair of symbols. |
| **Merge** | One step of BPE: combining a frequent pair of symbols into a new vocabulary entry. |
| **Byte-level BPE** | BPE that starts from the 256 possible byte values, so any text can be represented without unknown tokens. |
| **UTF-8** | The standard way computers store Unicode text as bytes, using one to four bytes per character. |
| **Tokenization premium** | How many tokens a language needs for some content relative to a reference language, usually English. |
| **Glitch token** | A token that exists in the vocabulary but was nearly absent from training, so the model handles it erratically. |
| **Under-trained token** | The general term for a token whose embedding received little or no training. |
| **Context window** | The maximum number of tokens a model can take in at once. |
| **Vector** | An ordered list of numbers, treated as a point or direction in a space with many dimensions. |
| **Dimension** | The number of entries in a vector, such as 768 or 4,096. |
| **Embedding** | The learned vector that represents a token, word, or text. |
| **Embedding table (matrix)** | The learned table with one vector per vocabulary token; looking up a token ID returns its row. |
| **Cosine similarity** | A measure of whether two vectors point the same way: 1 for the same direction, 0 for perpendicular, −1 for opposite. |
| **Distributional hypothesis** | The idea, from Harris (1954) and Firth (1957), that words occurring in similar contexts have similar meanings. |
| **word2vec** | Google's 2013 method for learning static word vectors by predicting nearby words. |
| **Static embedding** | One fixed vector per word or token, regardless of the sentence it appears in. |
| **Contextual embedding** | A vector for a token occurrence that reflects its surrounding words, produced by a model's layers. |
| **Anisotropy** | The tendency of a model's vectors to crowd into a narrow cone, making unrelated items look similar. |
| **Sentence embedding** | One vector for a whole piece of text, trained so that texts with matching meaning sit close together. |
