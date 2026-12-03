---
type: primer
title: Embeddings Engineering
status: review
node: ai-engineering.embeddings-engineering
written: 2026-04-06
reviews: []
---
# Embeddings Engineering

Embeddings are the bridge between human language and machine computation. Every time you search semantically, retrieve context for a prompt, or ask "have I seen something like this before?", an embedding model is doing the heavy lifting — converting variable-length text into fixed-length vectors where proximity encodes meaning. In 2026, with RAG architectures dominating production agent systems and vector databases becoming infrastructure primitives, understanding embeddings at an engineering level is no longer optional — it's table stakes.

Hands-on lab: [Embeddings Lab](labs/embeddings-lab.md)

Sister primer: [Agentic Memory Systems](agentic-memory-systems.md) covers memory architectures that consume embeddings. [RAG and Retrieval](rag-and-retrieval.md) covers the retrieval pipelines that depend on them. [Model Selection and Routing](model-selection-and-routing.md) covers how to choose the right model for the right job.

Background — how the models underneath work: [Tokens and Embeddings: Text as Numbers](../ai-foundations/tokens-and-embeddings.md).

---

## I. What Embeddings Are and Why They Matter

An embedding is a dense vector — a list of floating-point numbers — that represents the semantic meaning of a piece of text. Two sentences that mean similar things will produce vectors that are close together in high-dimensional space. Two sentences that mean different things will be far apart. That's the entire value proposition.

Why you can't skip this:

- **RAG** depends on embeddings to find relevant documents before prompting a generative model.
- **Memory systems** use embeddings to retrieve past experiences that match the current situation.
- **Semantic search** replaces keyword matching with meaning matching.
- **Classification, clustering, and anomaly detection** all become trivial once you have good vectors.

Traditional keyword search (BM25, TF-IDF) works on exact token overlap. If your query says "fix the broken deployment" and the document says "resolve the failed release pipeline," keyword search finds nothing. Embedding-based search finds it instantly because the vectors are close.

The tradeoff: embeddings are expensive to compute, expensive to store, and their quality depends entirely on the model that produced them. Bad embeddings make everything downstream worse, and you won't get an error message — just silently wrong results.

---

## II. How Embedding Models Work

### Encoder-only transformers

Most embedding models descend from BERT (2018). They use the **encoder** half of the transformer architecture — the part that reads input and produces contextual representations. During training, the model learns to map text into a vector space where semantically similar text is close together.

The dominant training paradigm is **contrastive learning**: give the model pairs of texts that should be similar (positive pairs) and pairs that should be dissimilar (negative pairs), then optimize the model to push positives together and negatives apart. This is why training data quality matters enormously — garbage pairs produce garbage embeddings.

Key encoder-only families:
- **BERT/RoBERTa** — the original, still the backbone for many models (BGE, nomic-embed)
- **XLM-RoBERTa** — multilingual variant, backbone for Jina v3
- **E5** — Microsoft's "EmbEddings from bidirectional Encoder Representations" family

### LLM-based embeddings (decoder models)

The major shift in 2024–2026: using **decoder-only** LLMs (the same architecture behind GPT, Llama, Mistral) as embedding models. This sounds backwards — decoders are trained to predict next tokens, not represent meaning. But it turns out that with the right training, a 7B decoder model produces better embeddings than a 300M encoder.

Key techniques:
- **Remove the causal attention mask** during embedding so the model can attend bidirectionally
- **Latent attention pooling** (NV-Embed) instead of naive mean pooling or last-token pooling
- **Two-stage contrastive instruction-tuning** — first train on retrieval tasks, then blend in non-retrieval tasks

The result: NV-Embed-v2 (Mistral-7B based, 4096 dimensions) topped the MTEB leaderboard with a 72.31 score. Qwen3-Embedding-8B scores 70.58 on multilingual MTEB. These models are dramatically larger but dramatically better.

**The practical question:** decoder-based embedding models are 10–20x larger than encoder-based ones. You get better quality but worse latency, higher memory requirements, and higher cost. For most production workloads in 2026, encoder-based models (300–600M parameters) remain the pragmatic choice. Use decoder-based models when quality dominates cost concerns.

---

## III. The Embedding Model Landscape (2026)

The field has fractured into tiers: cheap-and-good-enough API models, premium API models, and open-source models you self-host.

| Model | Provider | Dims | Max Tokens | MTEB (English) | Cost/1M Tokens | MRL | Special Features |
|-------|----------|------|------------|-----------------|----------------|-----|------------------|
| text-embedding-3-small | OpenAI | 1536 (flex) | 8,191 | 62.3 | $0.02 | Yes | Best cost/quality ratio for API |
| text-embedding-3-large | OpenAI | 3072 (flex) | 8,191 | 64.6 | $0.13 | Yes | Configurable down to 256 dims |
| Cohere embed-v4 | Cohere | 1536 (flex) | 128,000 | 65.2 | $0.10 | Yes | Binary/int8 output, multimodal; 256–1536 dims |
| Voyage-3-large | Voyage AI | 2048 (flex) | 32,000 | 67.1 | $0.18 | Yes | Strong on code and legal domains |
| Gemini Embedding 001 | Google | 3072 (flex) | 2,048 | 68.3 | $0.15 | Yes | Strong MTEB score; batch tier $0.075 |
| jina-embeddings-v3 | Jina AI | 1024 (flex) | 8,192 | 65.5 | $0.02 | Yes | Task-specific LoRA adapters |
| nomic-embed-text-v1.5 | Nomic AI | 768 | 8,192 | 62.3 | Free (OSS) | Yes | 137M params, Apache 2.0 |
| BGE-M3 | BAAI | 1024 | 8,192 | 64.1 | Free (OSS) | No | Dense + sparse + multi-vector |
| Snowflake arctic-embed-l-v2.0 | Snowflake | 768 | 8,192 | 65.9 | Free (OSS) | Yes | Best OSS retrieval model |
| GTE-Qwen3-8B | Alibaba | 4096 (flex) | 32,768 | 70.6 | Free (OSS) | Yes | Decoder-based, Apache 2.0 |
| NV-Embed-v2 | NVIDIA | 4096 | 32,768 | 72.3 | Free (OSS) | No | MTEB #1, Mistral-7B backbone |

*"flex" = supports Matryoshka-style dimension reduction. Scores approximate as of March 2026; Gemini price and token limit checked November 2026.*

### How to read this table

- **If cost dominates:** text-embedding-3-small ($0.02/1M) or a self-hosted open model. Gemini Embedding 001 is $0.15/1M ($0.075 batch) and accepts only 2,048 tokens per input, so chunk accordingly.
- **If quality dominates and you have GPU:** NV-Embed-v2 or GTE-Qwen3-8B.
- **If you need self-hosted, CPU-only:** nomic-embed-text or arctic-embed-l-v2.0.
- **If you need 128K context:** Cohere embed-v4 is the only API option with long-context support at this scale.
- **If you need multilingual:** BGE-M3 or Jina v3 (32+ languages, serious multilingual benchmarks).
- **If you need code embeddings:** Voyage-3 variants are measurably better for code retrieval.

---

## IV. Matryoshka Representation Learning (MRL)

MRL is the single most important practical technique in embeddings engineering since the transformer itself. Named after Russian nesting dolls, MRL trains a model so that any prefix of the embedding vector is a valid, useful embedding at a lower dimension.

### How it works

Standard training optimizes loss for the full-dimensional vector only. MRL modifies the training loss to simultaneously optimize at multiple dimensional checkpoints:

```python
# Conceptual MRL training loss
dimensions = [64, 128, 256, 512, 1024, 3072]
total_loss = 0
for d in dimensions:
    truncated = embedding[:d]
    total_loss += contrastive_loss(truncated, labels)
```

The result: the first 64 dimensions capture the coarsest semantic signal. Each additional slice adds fidelity. You don't need to retrain anything: truncate stored and query vectors to the same length, then re-normalize them, because a truncated unit vector is no longer unit length (see §VI).

### Why it matters

The original paper (Kusupati et al., NeurIPS 2022) demonstrated 14x smaller embeddings with equivalent accuracy on ImageNet-1K. By January 2024, OpenAI shipped MRL in text-embedding-3-small/large. By 2026, it's standard in nearly every serious embedding model.

**Practical dimension selection:**

| Dimensions | Relative Quality | Storage per Vector | Best For |
|-----------|-----------------|-------------------|----------|
| 64 | ~85% of full | 256 bytes (f32) | Fast filtering, pre-ranking |
| 256 | ~93% of full | 1 KB (f32) | Most production RAG |
| 512 | ~96% of full | 2 KB (f32) | High-accuracy retrieval |
| 1024+ | ~99%+ of full | 4+ KB (f32) | When every point of recall matters |

The sweet spot for most teams: **256 dimensions**. You lose ~7% quality but cut storage by 12x compared to 3072 dimensions. Run your own benchmarks on your domain to find where the quality cliff is — it varies by content type.

### Two-stage retrieval with MRL

The killer pattern: use low-dimensional embeddings (64–128d) for fast approximate search across millions of vectors, then rerank the top-k candidates using full-dimensional embeddings. This gives you the speed of small vectors and the accuracy of large ones.

---

## V. Quantization of Embeddings

MRL reduces dimensions. Quantization reduces the precision of each dimension. Combined, they slash storage and search costs by orders of magnitude.

| Format | Bits per Dim | Storage (1024d) | Quality Retention | Speed |
|--------|-------------|-----------------|-------------------|-------|
| float32 | 32 | 4 KB | 100% (baseline) | Baseline |
| float16 | 16 | 2 KB | ~99.9% | ~1.5x faster |
| int8 | 8 | 1 KB | ~99% | ~2x faster |
| binary | 1 | 128 bytes | ~90–96% | ~10x faster (Hamming) |

### Cohere's binary embeddings approach

Cohere embed-v4 natively outputs binary embeddings — not a post-hoc quantization but trained to be informative at 1-bit precision. For 250 million vectors:

- float32: **954 GB** of memory
- binary: **30 GB** of memory (32x reduction)
- Search latency: **460ms → 24ms** on 1M documents

The practical pattern: store binary embeddings in memory for fast initial search, keep float32 or int8 on disk for reranking. This is essentially the same two-stage idea from MRL but applied at the precision level.

### When quantized embeddings are good enough

- **int8:** Almost always good enough. The quality loss is within noise for most benchmarks. Use this as your default storage format unless you have a specific reason not to.
- **binary:** Good for first-pass filtering on very large datasets (10M+ vectors). Not good enough as the final similarity score.
- **float16:** If your vector database supports it (most do in 2026), this is free performance. No measurable quality loss.

---

## VI. Similarity Metrics

Three metrics, one winner, and some nuance.

### Cosine similarity

Measures the angle between two vectors, ignoring magnitude. Values range from -1 (opposite) to 1 (identical direction). This is what you want 95% of the time.

```
cosine_sim(a, b) = (a · b) / (||a|| × ||b||)
```

Why it dominates: most embedding models produce vectors of varying magnitude based on input length and content. Cosine similarity normalizes this away, comparing only the *direction* of meaning.

### Dot product (inner product)

Just `a · b` — no normalization. Faster to compute than cosine similarity. If your vectors are already L2-normalized (unit length), dot product and cosine similarity give identical rankings.

**When to use:** When your embedding model outputs normalized vectors (many do — check the docs) or when you've normalized them yourself during indexing. This saves the normalization step at query time.

### Euclidean distance (L2)

Measures the straight-line distance between two points. Lower is more similar.

**When to use:** When vector magnitude carries meaning (rare for text embeddings). More common in image embeddings or when embeddings represent positions rather than directions.

### The normalization question

If you L2-normalize all vectors at index time, cosine similarity = dot product = a ranking equivalent of Euclidean distance. Many production systems normalize on write and use dot product for search — it's the fastest option that gives cosine-equivalent results.

**Practical advice:** normalize vectors at insertion time, use dot product for search, stop thinking about it.

---

## VII. Indexing Algorithms

You have a million vectors. A query comes in. Finding the nearest neighbors by comparing against every vector (brute force) takes O(n) time. Indexing algorithms trade a small amount of accuracy for massive speed gains.

### HNSW (Hierarchical Navigable Small World)

HNSW is the dominant algorithm in production vector search. It's used by Qdrant, Weaviate, pgvector (since v0.5.0), Chroma, and most other serious vector databases.

**How it works — construction:**

1. Build a multi-layer graph. The bottom layer (layer 0) contains all vectors. Each successive layer contains a random subset (exponentially fewer nodes per layer).
2. When inserting a vector, start at the top layer. Greedily navigate to the nearest node. Drop to the next layer. Repeat.
3. At the bottom layer, connect the new vector to its `M` nearest neighbors using bidirectional edges.

**How it works — search:**

1. Enter the graph at the top layer.
2. Greedily navigate toward the query vector, finding the nearest node at each layer.
3. Drop to the next layer, using the best node from above as the entry point.
4. At the bottom layer, perform a beam search with width `efSearch` to find the final candidates.

**Key parameters:**

| Parameter | What It Controls | Typical Range | Tradeoff |
|-----------|-----------------|--------------|----------|
| `M` | Max connections per node | 8–64 | Higher = better recall, more memory, slower builds |
| `efConstruction` | Search beam width during build | 128–400 | Higher = better graph quality, slower indexing |
| `efSearch` | Search beam width at query time | 32–256 | Higher = better recall, slower queries |

**Starting configuration:** `M=16, efConstruction=128, efSearch=64`. Tune `efSearch` first — it's adjustable at query time without rebuilding. Increase `M` only if recall at high `efSearch` is still insufficient.

### IVF (Inverted File Index)

Partitions vectors into clusters using k-means. At query time, only the nearest clusters are searched. Faster build time than HNSW, but worse recall at equivalent latency. Use IVF when you need to index billions of vectors and can't afford the memory for HNSW's graph structure.

### Product Quantization (PQ)

Compresses vectors by splitting them into subvectors and quantizing each subvector to a codebook entry. Dramatic memory reduction (8–16x). Often combined with IVF (IVF-PQ) for large-scale search. Quality loss is real — PQ is a lossy compression, and the quality depends on the number of subvectors and codebook size.

### Flat index (brute force)

Compares the query against every vector. O(n) but with perfect recall. Use this for datasets under ~50K vectors — the simplicity and perfect accuracy outweigh the speed difference at small scale.

### Decision framework

| Dataset Size | Recommended Index | Why |
|-------------|-------------------|-----|
| < 50K | Flat | Perfect recall, fast enough |
| 50K – 10M | HNSW | Best recall/speed tradeoff |
| 10M – 100M | HNSW with quantized vectors | Memory-constrained HNSW |
| 100M+ | IVF-PQ or tiered HNSW | Memory is the bottleneck |

---

## VIII. Embedding Different Content Types

Not all text is the same, and the embedding strategy should reflect that.

### Asymmetric embedding (queries vs. documents)

Queries are short ("how do I fix the deployment?"). Documents are long (a runbook paragraph). These live in different linguistic registers. The best embedding models in 2026 use **separate encoding paths** for queries and documents:

- **Jina v3** exposes `retrieval.query` and `retrieval.passage` LoRA adapters
- **NV-Embed** and **GTE-Qwen** use instruction prefixes: `"Represent this query for retrieval:"` vs. `"Represent this document for retrieval:"`
- **E5 family** uses the `query:` and `passage:` prefixes

If your model supports asymmetric embedding, **always use it.** The quality difference over symmetric embedding is 5–15% on retrieval benchmarks, which is enormous.

### Instruction-prefixed embeddings

Modern embedding models accept a task instruction that tunes the embedding for a specific downstream use:

```python
# Jina v3 with task-specific LoRA
embed("deploy the app to staging", task="retrieval.query")
embed("Step 3: run kubectl apply...", task="retrieval.passage")

# E5-style instruction prefix
embed("query: how to deploy to staging")
embed("passage: Step 3: run kubectl apply...")
```

This matters more than most teams realize. The same text produces meaningfully different vectors depending on the task instruction, because the model optimizes for different notions of similarity.

### Code embeddings

Code has structure that natural language models handle poorly — variable names, indentation, syntax. Models trained on code corpora perform measurably better:

- **Voyage-3** (code variant) — trained on code retrieval tasks
- **Jina v3** — supports code through its general-purpose training
- **StarCoder-based embeddings** — specialized but less general

### Multimodal embeddings

The 2025–2026 frontier: embedding text, images, and documents into the same vector space.

- **Cohere embed-v4** — supports text + images in shared space
- **Jina Embeddings v4** (3.8B params) — text, images, and PDF pages
- **Gemini Embedding 2** (March 2026) — text, image, video, audio, PDF

For most teams, text-only embeddings are sufficient. Multimodal embeddings become necessary when you need to search across modalities — "find the architecture diagram that matches this description."

---

## IX. The Vector Database Decision

The database you store embeddings in matters less than you think for quality and more than you think for operations.

### Embedded databases (in-process)

No server, no network hop. The database runs inside your application process.

| Database | Language | Index Type | Max Scale | Notes |
|----------|----------|-----------|-----------|-------|
| sqlite-vec | C (SQLite ext) | Flat/brute | ~500K | Pre-v1, pure C, runs everywhere including WASM |
| LanceDB | Rust | IVF-PQ, flat | ~10M | Zero-copy columnar, good for local RAG |
| Chroma | Python | HNSW | ~1M | Popular for prototypes, persistent mode available |
| usearch | C++ | HNSW | ~10M | Single-header, ultra-fast, many language bindings |

**When to use:** Local-first applications, CLI tools, prototypes, edge deployments, anything under 1M vectors where you don't want to operate a server.

### Client-server databases

Dedicated vector databases with their own process, storage engine, and API.

| Database | Language | Index Types | Scale | Filtering | Notes |
|----------|----------|------------|-------|-----------|-------|
| Qdrant | Rust | HNSW | 100M+ | Rich DSL, pre-filter | Best filtering, consistent performance |
| Weaviate | Go | HNSW | 100M+ | GraphQL-like | Built-in vectorization modules |
| Milvus | Go/C++ | HNSW, IVF, PQ | 1B+ | Attribute filtering | Enterprise-grade, heavy ops |
| pgvector | C (PG ext) | HNSW, IVF | ~5M | Full SQL | Same DB as your app data |

**When to use:** Production systems with >1M vectors, multi-tenant workloads, or when you need rich metadata filtering alongside vector search.

### Managed cloud

Fully managed vector databases — no infrastructure to operate.

| Service | Based On | Scale | Pricing Model |
|---------|---------|-------|---------------|
| Pinecone | Proprietary | 1B+ | Per-vector + per-query |
| Zilliz Cloud | Milvus | 1B+ | Compute + storage |
| Qdrant Cloud | Qdrant | 100M+ | Instance-based |
| Weaviate Cloud | Weaviate | 100M+ | Instance-based |

**When to use:** When you don't want to operate infrastructure and your scale justifies the cost.

### Decision matrix

| Factor | Embedded | Client-Server | Managed Cloud |
|--------|----------|---------------|---------------|
| Ops overhead | Zero | Medium | Low |
| Latency | Microseconds | Milliseconds | Milliseconds + network |
| Scale ceiling | ~1–10M | 100M+ | 1B+ |
| Cost at small scale | Free | Server costs | $50–500/mo minimum |
| Cost at large scale | N/A (won't fit) | Proportional | Premium |
| Filtering | Limited | Rich | Rich |
| Backup/HA | Your problem | Configurable | Built-in |

**The pragmatic default in 2026:** Start with pgvector if you already run PostgreSQL. Graduate to Qdrant when you need advanced filtering or >5M vectors. Use an embedded database for local-first tools and prototypes. Use managed cloud if your team has zero infrastructure appetite.

---

## X. Evaluation

### MTEB: the standard benchmark

The Massive Text Embedding Benchmark (MTEB) is the industry-standard evaluation suite, covering 8 task categories across 50+ datasets and 112 languages:

- Bitext mining
- Classification
- Clustering
- Pair classification
- Reranking
- Retrieval
- Semantic textual similarity (STS)
- Summarization

Domain-specific variants now exist: **FinMTEB** (finance), **ChemTEB** (chemistry), **MMTEB** (massive multilingual).

### The benchmark saturation problem

MTEB scores are converging. The gap between the #1 and #10 model is often <5 points. This means:

1. **Overall MTEB score is increasingly meaningless.** The difference between 64.6 and 65.2 tells you nothing about production performance.
2. **Task-specific scores matter more.** For RAG, look at retrieval nDCG@10 specifically. For search, look at reranking scores.
3. **Your domain is not the benchmark.** A model that scores 68 on MTEB might score 45 on your internal legal documents. Always evaluate on your own data.

### Retrieval metrics that matter

| Metric | What It Measures | When to Use |
|--------|-----------------|-------------|
| nDCG@10 | Ranked quality of top 10 results | Primary metric for RAG retrieval |
| Recall@100 | Whether the right answer is in the top 100 | Important when you have a reranker downstream |
| MRR (Mean Reciprocal Rank) | How high the first correct result ranks | Good for single-answer search |
| Precision@k | Fraction of top-k results that are relevant | When all top results must be relevant |

### How to evaluate for your domain

1. **Build a test set.** 50–200 query-document pairs from your actual data, labeled by humans.
2. **Embed with candidate models.** Run each model on your test set.
3. **Measure retrieval quality.** nDCG@10 and Recall@100 at minimum.
4. **Measure latency and cost.** Embedding throughput (docs/second), cost per million tokens, vector storage size.
5. **Test edge cases.** Short queries, long documents, domain jargon, multilingual content.

A model that's 2 points worse on MTEB but 5x cheaper and 3x faster might be the right choice for your workload. Benchmarks inform; they don't decide.

---

## XI. Production Concerns

### Embedding versioning

**The hard truth: changing your embedding model invalidates every stored vector.** Vectors from model A are not compatible with vectors from model B. They exist in different vector spaces. Comparing them is meaningless.

This means:

- You need a migration strategy before you ever change models.
- Index names should encode the model version: `docs_openai-v3-small_256d_v1`.
- Never mix vectors from different models in the same index. Ever. (DevOpsNess, March 2026) The one exception is a family trained to share a space and documented as compatible, such as Voyage 4 (January 2026), where documents embedded with `voyage-4-large` can be queried with `voyage-4-lite`.

### Migration strategy

The safe approach, per production war stories from early 2026:

1. **Shadow index.** Create a new index with the new model. Re-embed your corpus into it.
2. **Replay queries.** Run real production queries against both indexes. Compare retrieval quality.
3. **Staged rollout.** Switch internal users first, then a small cohort, then everyone.
4. **Keep the old index.** Don't delete it until you're confident the new one is better in production, not just on benchmarks.
5. **Change one thing at a time.** Don't change chunking strategy and embedding model simultaneously.

### Batch vs. real-time embedding

| Approach | Latency | Cost | Use Case |
|----------|---------|------|----------|
| Batch | Minutes–hours | Lowest (bulk pricing) | Initial corpus indexing, nightly updates |
| Real-time | 10–100ms per call | Higher (per-request) | User-generated content, live search |
| Queue-based | Seconds | Medium | New documents, background processing |

Most production systems use a hybrid: batch for initial load and periodic re-embedding, real-time for new content and queries.

### Cost management

At $0.02–0.18 per million tokens, embedding costs are cheap per-call but accumulate:

- **1M documents × 500 tokens average = 500M tokens** → $10–90 for initial embedding
- **Re-embedding on model upgrade** → same cost again, every time
- **Query embedding** → typically negligible (short queries, few tokens)

Cost reduction strategies:
- Use MRL to reduce dimensions (fewer bytes stored and searched)
- Use int8 quantization (smaller storage, faster search)
- Cache frequently-queried embeddings
- Use text-embedding-3-small or Gemini Embedding 001 for cost-sensitive workloads

### Handling updates and deletes

Vector databases are append-optimized. Updates and deletes are expensive because:

1. You can't partially update a vector — you must re-embed the whole document and replace it.
2. HNSW graphs degrade with many deletions (tombstones create dead links).
3. Some databases (notably those using IVF) require periodic re-indexing after significant churn.

**Best practice:** use document IDs as primary keys, implement upsert semantics, and schedule periodic index maintenance (compaction, re-indexing) during off-peak hours.

---

## XII. Anti-Patterns

**1. Using the wrong similarity metric.** If your vectors aren't normalized and you're using dot product, your rankings are wrong. Check your model's documentation for whether it outputs normalized vectors.

**2. Embedding everything.** Not all retrieval problems need semantic search. If users search for error codes, account IDs, or exact phrases, keyword search (BM25) will be faster and more accurate. Hybrid search (vector + keyword) is the right default for most production systems.

**3. Ignoring chunk-embedding alignment.** An embedding represents the meaning of the text you embed. If you chunk a document badly (splitting mid-sentence, including irrelevant headers), the embedding will represent garbage. The quality of your chunking strategy bounds the quality of your retrieval — see the [RAG and Retrieval](rag-and-retrieval.md) primer.

**4. Never re-evaluating embedding model choice.** The model you picked 8 months ago may be dominated by something 3x cheaper and 10% better. The embedding landscape moves fast. Re-evaluate quarterly.

**5. Not normalizing vectors when using cosine similarity.** If your database uses dot product internally (many do for performance), you must L2-normalize vectors at insertion time to get cosine-equivalent results. Some models output normalized vectors; some don't. Check.

**6. Treating MTEB score as ground truth.** MTEB measures average performance across academic datasets. Your production data has different characteristics. A model that scores 3 points lower on MTEB may perform 10 points better on your legal contracts or infrastructure runbooks.

**7. Over-dimensioning.** Using 3072 dimensions when 256 would give you 93% of the quality at 8% of the storage. Always test lower dimensions with MRL-capable models before committing to full-dimensional embeddings.

**8. Skipping evaluation entirely.** "We just picked the model with the highest MTEB score" is not an evaluation strategy. Build a domain-specific test set. It takes a day. It saves months of silent quality problems.

---

## Check Your Understanding

Answer each question before opening its answer. Run `bun run learn -- quiz ai-engineering.embeddings-engineering` to record how you did and schedule reviews.

1. [explain] Why can't you switch to a better embedding model and keep querying your existing index?
   <details><summary>Answer</summary>

   Vectors from different models live in different vector spaces, so comparing a new-model query vector against old-model document vectors is meaningless. Changing the model invalidates every stored vector, and the corpus must be re-embedded. That is why indexes should encode the model version in their names and never mix vectors from different models. The only exception is a model family whose vendor explicitly guarantees a shared embedding space, such as Voyage 4.
   </details>

2. [apply] You have decided to move production retrieval from one embedding model to another. Outline a safe migration.
   <details><summary>Answer</summary>

   Build a shadow index by re-embedding the corpus with the new model, then replay real production queries against both indexes and compare retrieval quality. Roll out in stages: internal users, then a small cohort, then everyone. Keep the old index until the new one proves better in production, and do not change chunking at the same time.
   </details>

3. [misconception] "Model A has the highest MTEB score, so it will be the best choice for our legal contract search." What is wrong with this reasoning?
   <details><summary>Answer</summary>

   MTEB scores are saturated, with often less than 5 points between the #1 and #10 models, and they average across academic datasets that do not resemble your data. A model scoring 68 on MTEB might score 45 on internal legal documents. Build a 50-200 pair test set from your own data and compare candidates on nDCG@10 and Recall@100, plus latency and cost.
   </details>

4. [explain] How does Matryoshka Representation Learning let you truncate a vector to fewer dimensions without retraining?
   <details><summary>Answer</summary>

   MRL changes the training loss to optimize the embedding at several dimensional checkpoints at once (for example 64, 128, 256, and up). As a result, every prefix of the vector is itself a valid embedding: the first dimensions carry the coarsest semantic signal and each further slice adds fidelity. You cut both document and query vectors to the same size and re-normalize them before dot-product search.
   </details>

5. [apply] You need to search 30 million vectors and memory is the constraint, but final ranking quality still matters. What design does the primer point you toward?
   <details><summary>Answer</summary>

   Use a two-stage design: a compact first pass (MRL-truncated low-dimensional vectors or binary embeddings held in memory) to find candidates quickly, then rerank the top-k with full-dimensional or int8/float32 vectors kept on disk. For the index itself, the decision framework recommends HNSW with quantized vectors at 10M-100M scale. Binary is fine for filtering but not as the final similarity score.
   </details>

6. [misconception] "Our vector database uses dot product internally, so we automatically get cosine-similarity rankings." What is wrong with this?
   <details><summary>Answer</summary>

   Dot product only gives cosine-equivalent rankings when vectors are L2-normalized to unit length. If your model outputs unnormalized vectors, magnitude leaks into the score and rankings are wrong. Normalize vectors at insertion time (or confirm your model already outputs normalized vectors) and then use dot product.
   </details>

7. [apply] Users of your support search frequently type exact error codes and account IDs, and pure vector search keeps returning loosely related documents. What should you change?
   <details><summary>Answer</summary>

   Add keyword search (BM25) alongside vector search. Exact identifiers and phrases are a case where keyword matching is faster and more accurate than semantic similarity. The primer treats hybrid search (vector plus keyword) as the right default for most production systems.
   </details>

8. [recall] Which HNSW parameter should you tune first, and why?
   <details><summary>Answer</summary>

   Tune `efSearch` first, because it is adjustable at query time without rebuilding the index. Higher values improve recall at the cost of slower queries. Increase `M` only if recall is still insufficient at high `efSearch`, starting from `M=16, efConstruction=128, efSearch=64`.
   </details>

---

## Key References

### Papers

- Kusupati et al., "Matryoshka Representation Learning," NeurIPS 2022. The MRL technique now standard across the industry.
- Lee et al., "NV-Embed: Improved Techniques for Training LLMs as Generalist Embedding Models," ICLR 2025. Decoder-based embeddings that topped MTEB.
- Muennighoff et al., "MTEB: Massive Text Embedding Benchmark," EACL 2023. The benchmark suite everyone uses.
- Malkov & Yashunin, "Efficient and Robust Approximate Nearest Neighbor using Hierarchical Navigable Small World Graphs," IEEE TPAMI 2020. The HNSW algorithm paper.
- Sturua et al., "jina-embeddings-v3: Multilingual Embeddings With Task LoRA," arXiv 2409.10173, 2024. Task-specific LoRA adapters for embeddings.

### Tools and Models

- [MTEB Leaderboard](https://huggingface.co/spaces/mteb/leaderboard) — Live rankings of embedding models
- [OpenAI Embeddings](https://platform.openai.com/docs/guides/embeddings) — text-embedding-3-small/large documentation
- [Cohere Embed v4](https://docs.cohere.com/docs/embeddings) — Binary and int8 embedding support
- [Qdrant](https://qdrant.tech) — Production vector database with rich filtering
- [pgvector](https://github.com/pgvector/pgvector) — PostgreSQL vector extension
- [sqlite-vec](https://github.com/asg017/sqlite-vec) — Embedded vector search for SQLite
- [LanceDB](https://lancedb.com) — Embedded vector database with columnar storage
- [Snowflake Arctic Embed 2.0](https://github.com/Snowflake-Labs/arctic-embed) — Open-source embedding models

### Production Guidance

- "Embedding Model Upgrade Best Practices for RAG Teams," DevOpsNess, March 2026. Migration patterns from production teams.
- "A Practical Guide to Selecting HNSW Hyperparameters," OpenSearch Blog, 2025. Concrete tuning guidance.
- Cohere, "int8 & Binary Embeddings," 2024. The quantization-for-scale playbook.

---

## Glossary

| Term | Definition |
|------|-----------|
| **Embedding** | A fixed-dimensional dense vector representing the semantic meaning of text (or other content) |
| **Dense vector** | A vector where most/all dimensions have non-zero values, as opposed to sparse vectors (like TF-IDF) where most are zero |
| **Contrastive learning** | Training technique that pushes similar items together and dissimilar items apart in embedding space |
| **MRL (Matryoshka Representation Learning)** | Training technique that produces embeddings truncatable to lower dimensions without retraining |
| **Quantization** | Reducing the numerical precision of each embedding dimension (e.g., float32 → int8 → binary) to save storage and increase speed |
| **Cosine similarity** | Similarity metric measuring the angle between two vectors, ignoring magnitude. Ranges from -1 to 1 |
| **Dot product** | Inner product of two vectors. Equivalent to cosine similarity when vectors are L2-normalized |
| **L2 normalization** | Scaling a vector to unit length (magnitude = 1). Enables using dot product as a cosine similarity equivalent |
| **HNSW** | Hierarchical Navigable Small World — a multi-layer graph index for approximate nearest neighbor search. The dominant algorithm in production |
| **IVF** | Inverted File Index — partitions vectors into clusters, searches only the nearest clusters. Scales to billions |
| **Product Quantization (PQ)** | Compresses vectors by splitting into subvectors and mapping each to a codebook entry. Lossy but dramatic memory savings |
| **MTEB** | Massive Text Embedding Benchmark — the standard evaluation suite for embedding models, covering 8 task types |
| **nDCG@k** | Normalized Discounted Cumulative Gain at rank k — measures the quality of a ranked list, weighting higher positions more |
| **Recall@k** | The fraction of relevant documents found in the top k results |
| **Asymmetric embedding** | Using different encoding strategies for queries (short) vs. documents (long) to improve retrieval quality |
| **Instruction prefix** | A task description prepended to input text that tells the embedding model what kind of similarity to optimize for |
| **Shadow index** | A parallel index built with a new embedding model, used to validate quality before switching production traffic |
| **Hybrid search** | Combining vector similarity search with keyword/BM25 search in a single retrieval pipeline |
| **Benchmark saturation** | When top models score so similarly on a benchmark that the scores no longer differentiate meaningful quality differences |
