---
type: primer
title: RAG and Retrieval Systems
status: review
node: ai-engineering.rag-and-retrieval
written: 2026-04-06
reviews: []
---
# RAG and Retrieval Systems

Retrieval-Augmented Generation is the practice of fetching relevant knowledge at inference time and injecting it into an LLM's context before generation. In 2026, despite million-token context windows and models that can ingest entire codebases in a single prompt, RAG remains the dominant architecture for production AI systems — because stuffing everything into context is expensive, slow, stale, and measurably worse than retrieving the right 2K tokens surgically. The models got bigger. The attention problem didn't go away.

Hands-on lab: [RAG and Retrieval Lab](labs/rag-and-retrieval-lab.md)

Sister primers: [Agentic Harness Engineering](agentic-harness-engineering.md), [Agentic Memory Systems](agentic-memory-systems.md), [Agent Swarms and Fleets](agent-swarms-and-fleets.md)

Background — how the models underneath work: [Tokens and Embeddings: Text as Numbers](../ai-foundations/tokens-and-embeddings.md), [Why Models Hallucinate and Fail](../ai-foundations/hallucination-and-limits.md).

---

## I. Why RAG Still Matters

The "just use a bigger context window" argument fails on five axes:

| Concern | Long context | RAG |
|---------|-------------|-----|
| **Cost** | Pay per token every call — 200K tokens × $3/MTok = $0.60/call | Retrieve 2-4K tokens — $0.006-$0.012/call |
| **Latency** | TTFT scales with input length — 200K tokens → 5-15s | Retrieval adds 50-200ms, generation over small context is fast |
| **Freshness** | Current only if you re-assemble and resend the whole corpus on every change (and lose prompt-cache hits) | Index updated incrementally — minutes, and only the changed documents |
| **Access control** | Entire corpus visible to model | Filter at retrieval time by user, role, tenant |
| **Attention quality** | Degrades with context size (context rot) | You control signal density — only relevant content enters context |

### The context rot problem

Research from Chroma (2025) confirmed across 18 frontier models: performance degrades as context length increases, even well below the advertised maximum. At 100K tokens, accuracy is measurably worse than at 20K tokens when most content is noise. The "Lost in the Middle" phenomenon compounds this — models attend strongly to the beginning and end but underweight content in the middle. A critical fact at position 80K in a 200K-token context is effectively invisible.

**The engineering implication is simple:** more tokens ≠ better answers. A retrieval system that finds the right 2K tokens and places them where the model attends best will outperform brute-force context stuffing every time.

### When you don't need RAG

RAG is not always the answer. Skip it when:
- Your entire knowledge base fits comfortably in 20K tokens
- Data changes less than once a month and retraining/fine-tuning is viable
- The task is pure reasoning with no external knowledge needed
- You need the model to synthesize across the *entire* corpus simultaneously (use long context or summarization)

---

## II. The RAG Pipeline

Every RAG system decomposes into seven stages. Understanding where quality is lost at each stage is the key to building a good one.

```
┌──────────┐   ┌──────────┐   ┌───────────┐   ┌──────────┐
│ Ingestion│──▶│ Chunking │──▶│ Embedding │──▶│ Indexing  │
└──────────┘   └──────────┘   └───────────┘   └──────────┘
                                                    │
                                                    ▼
┌────────────┐   ┌───────────┐   ┌───────────┐   ┌──────────┐
│ Generation │◀──│ Reranking │◀──│ Retrieval │◀──│  Query   │
└────────────┘   └───────────┘   └───────────┘   └──────────┘
```

| Stage | What happens | Where quality is typically lost |
|-------|-------------|-------------------------------|
| **Ingestion** | Parse documents (PDF, HTML, Markdown, code) into clean text | Broken tables, lost formatting, garbled OCR |
| **Chunking** | Split text into retrieval units | Too small → lost context; too large → noise dilution |
| **Embedding** | Convert chunks to dense vectors | Weak model, dimension mismatch, domain gap |
| **Indexing** | Store vectors in a searchable structure | Wrong index type, poor parameter tuning |
| **Retrieval** | Find candidate chunks matching the query | Low recall, vocabulary mismatch, missing metadata filters |
| **Reranking** | Reorder candidates by relevance | Skipped entirely (most common failure) |
| **Generation** | LLM synthesizes answer from retrieved context | Hallucination, ignoring retrieved content, poor citation |

The full stack — semantic chunking + hybrid search + reranking — elevates end-to-end accuracy from ~60% (naive RAG) to 88-92% (Meterra, 2026). Each stage contributes. Skipping any one drops you 10-20 points.

---

## III. Chunking Strategies

Chunking is the most underestimated stage. Your retrieval quality ceiling is set by your chunking strategy — no amount of embedding or reranking fixes chunks that split a concept across two vectors.

### Strategy comparison

| Strategy | How it works | Strengths | Weaknesses |
|----------|-------------|-----------|------------|
| **Fixed-size** | Split every N tokens/characters with overlap | Simple, predictable | Splits mid-sentence, destroys document structure |
| **Recursive character** | Split by paragraph → sentence → word, recursively | Respects natural boundaries | Doesn't understand semantic coherence |
| **Semantic** | Compute sentence embeddings, split where cosine distance exceeds threshold | Keeps related content together | Slower ingestion, variable chunk sizes |
| **Document-structure** | Use headings, sections, code blocks as split points | Preserves authorial structure | Requires structured input (Markdown, HTML) |
| **Late chunking** | Embed full document first, then pool token embeddings per span | Each chunk retains full-document context | Requires long-context embedding model |
| **Agentic** | LLM decides chunk boundaries based on content understanding | Best semantic coherence | 10-100x slower, expensive at scale |

### Chunk size tradeoffs

The optimal chunk size is task-dependent, but the failure modes are universal:

- **Too small (< 128 tokens):** Individual chunks lack context. "The service runs on port 8080" is meaningless without knowing which service. Retrieval returns fragments that the LLM can't synthesize.
- **Too large (> 1024 tokens):** Chunks contain multiple topics. The embedding averages over all of them, matching none well. Signal is diluted by noise.
- **Sweet spot (256-512 tokens):** Large enough for a coherent paragraph or code function, small enough for a focused embedding. Start here and adjust based on evaluation.

### Late chunking (Jina, 2024)

Late chunking inverts the traditional pipeline. Instead of chunk → embed, it embeds → chunk:

1. Run a long-context transformer (e.g., `jina-embeddings-v3`, 8K context) over the full document
2. Each token gets a contextually-rich embedding informed by the entire document
3. Average contiguous spans of token embeddings to form chunk vectors

The result: every chunk embedding retains awareness of the full document context. A chunk about "the service" knows which service because the transformer saw the whole document before the pooling step. Jina reports meaningful retrieval improvements, particularly for documents with long-distance dependencies.

**Tradeoff:** Requires a long-context embedding model and sequential processing per document — you can't parallelize across chunks during embedding. Worth it for high-value corpora; overkill for logs.

### Practical guidance

- Start with recursive character splitting at 512 tokens with 50-token overlap
- Move to semantic chunking when you need better retrieval precision and can afford slower ingestion
- Use document-structure chunking for well-structured sources (docs, wikis, code)
- Reserve late chunking for corpora where cross-reference context matters (legal, technical manuals)
- Always include metadata: source document, section heading, page number, last-updated timestamp

---

## IV. Embedding Models

The embedding model converts text to vectors. This is a one-way transform — the quality of your embeddings sets the ceiling for everything downstream.

### The 2026 landscape

| Model | Provider | Dimensions | MTEB Score | Context | Cost (per 1M tokens) | Notes |
|-------|----------|-----------|------------|---------|----------------------|-------|
| `text-embedding-3-large` | OpenAI | 3,072 | 64.6% | 8K | $0.13 | Matryoshka support, reducible to 256d |
| `text-embedding-3-small` | OpenAI | 1,536 | 62.3% | 8K | $0.02 | Best cost/quality ratio for most use cases |
| `embed-v4` | Cohere | 256-1,536 | 66.2% | 128K | ~$0.10 | Multimodal (text + images), Matryoshka native |
| `voyage-4-large` | Voyage AI | 2,048 | 67.1%+ | 32K | $0.18 | MoE architecture, shared embedding space |
| `voyage-4-lite` | Voyage AI | 512 | ~61% | 32K | $0.02 | Open-weight nano variant available |
| `BGE-M3` | BAAI | 1,024 | 63.2% | 8K | Free (self-host) | Multi-lingual, multi-granularity |
| `nomic-embed-v2` | Nomic | 768 | 62.8% | 8K | Free (open) | Fully open source, competitive quality |
| `GTE-large-en-v1.5` | Alibaba | 1,024 | 65.4% | 8K | Free (self-host) | Strong open-source alternative |
| `jina-embeddings-v3` | Jina | 1,024 | 65.5% | 8K | $0.02 | Late chunking native, task-specific LoRA adapters |

### Matryoshka embeddings

Named after Russian nesting dolls. A Matryoshka embedding model is trained so that the first N dimensions of a vector are a valid (lower-resolution) embedding on their own. You can truncate a 3,072-dimensional vector to 256 dimensions and still get usable retrieval — at a fraction of the storage and search cost.

**When to use:** Store full-dimension embeddings but search at lower dimensions for speed. Use full dimensions for reranking or when precision matters. OpenAI's `text-embedding-3-*` and Cohere's `embed-v4` both support this natively.

### Model selection guidance

- **Default choice:** `text-embedding-3-small` — $0.02/MTok, good quality, wide ecosystem support
- **Maximum quality:** `voyage-4-large` or Cohere `embed-v4` — top MTEB scores, worth the premium for high-stakes retrieval
- **Self-hosted / air-gapped:** `BGE-M3` or `nomic-embed-v2` — run on your own GPU, no API dependency
- **Multimodal:** Cohere `embed-v4` — unified text + image embeddings in one space
- **Multilingual:** `BGE-M3` — designed for cross-lingual retrieval

**Critical rule:** Switching embedding models requires re-embedding your entire corpus, because each model maps text into its own vector space and old and new vectors can't be compared. The exception is a family documented as sharing one space, such as Voyage 4. Choose carefully upfront. If you're unsure, pick the cheapest model that meets your quality bar and budget for a re-embed if you outgrow it.

---

## V. Vector Databases and Indexing

### Indexing algorithms

All vector databases use some form of approximate nearest neighbor (ANN) search. The three dominant algorithms:

**HNSW (Hierarchical Navigable Small Worlds)** — the default everywhere.
- Builds a multi-layer graph where top layers are sparse (fast navigation) and bottom layers are dense (precise results)
- Query time: O(log n). Recall: 95-99% with proper tuning
- Tradeoff: high memory usage (each vector stores graph connections) and slow index builds
- Tune `M` (connections per node) and `efConstruction` (build quality). Higher M → better recall, more memory. M=16 is default; M=32 pushes recall from 0.95 to 0.98 at ~47% more memory per million vectors

**IVF (Inverted File Index)** — partition-based.
- Clusters vectors via k-means, then searches only the nearest clusters at query time
- Faster builds than HNSW, lower memory footprint
- Tradeoff: lower recall at boundaries between clusters. Queries near cluster edges miss relevant vectors

**PQ (Product Quantization)** — a compression technique, not a search algorithm.
- Breaks high-dimensional vectors into sub-vectors and replaces each with a codebook ID
- 10-100x compression. Enables billion-scale search in memory
- Tradeoff: lossy — similarity scores become approximations
- Typically combined with IVF or HNSW (IVF-PQ, HNSW-PQ)

**For most teams:** HNSW with default parameters is the right starting point. Move to IVF-PQ when you need billion-scale with limited memory.

### Database options

| Database | Type | Best for | Watch out for |
|----------|------|----------|---------------|
| **Pinecone** | Managed cloud | Zero-ops, fast start | Vendor lock-in, 3-8x cost vs self-hosted, no self-host option |
| **Qdrant** | Self-hosted / cloud | High throughput (~850 QPS), Rust performance | Operational overhead if self-hosted |
| **Weaviate** | Self-hosted / cloud | Hybrid search native, multi-tenancy | Complex schema-first design, steep learning curve |
| **Chroma** | Embedded (Python) | Prototyping, small datasets | Struggles above 1M vectors, Python-only |
| **pgvector** | PostgreSQL extension | Already using Postgres, <10M vectors | Plain `CREATE INDEX` blocks writes (use `CONCURRENTLY`); single-node scaling limit |
| **sqlite-vec** | SQLite extension | Embedded apps, CLI tools, edge | Early-stage, limited ecosystem |
| **LanceDB** | Embedded (multi-lang) | Serverless, multimodal, versioned data | Beta stability, smaller community |
| **Milvus** | Self-hosted / cloud | Billion-scale enterprise | Heavy operational footprint, complex deployment |

### Hosted vs. embedded — the decision framework

Choose **embedded** (Chroma, sqlite-vec, LanceDB) when:
- Your corpus is under 1M vectors
- You ship a compiled binary or CLI that must work offline
- You need zero infrastructure dependencies
- Latency budget is < 10ms (in-process is fastest)

Choose **hosted/self-hosted** (Pinecone, Qdrant, Weaviate) when:
- Corpus exceeds 1M vectors or grows continuously
- Multiple services need to query the same index
- You need multi-tenancy, access control, or replication
- You have an ops team to manage infrastructure (or budget for managed)

**pgvector deserves special mention:** If you already run PostgreSQL, pgvector eliminates an entire infrastructure dependency. It handles 2M vectors without special tuning and supports HNSW indexing since v0.5.0. But it's a single-node solution — if you outgrow one Postgres instance, you're migrating anyway. And building or rebuilding an HNSW index is slow and memory-hungry: a plain `CREATE INDEX` (or `REINDEX`) takes a lock that blocks inserts for the whole build, so use `CREATE INDEX CONCURRENTLY` / `REINDEX CONCURRENTLY`, which let writes continue at the cost of a slower build, and set `maintenance_work_mem` high enough that the graph fits in memory.

---

## VI. Hybrid Search

Pure vector search fails on exact tokens. Ask for error code `ERR_CONN_REFUSED` or SKU `WDG-4420-BL` and vector search returns semantically similar but literally wrong results. BM25 nails these. Pure BM25 fails on paraphrases and synonyms. Ask "how to fix a broken deployment" and BM25 misses documents about "remediation of failed rollouts." Vector search nails these.

Hybrid search runs both in parallel and fuses the results. It consistently outperforms either approach alone — 15-20% recall improvement in production benchmarks (Meterra, 2026).

### Architecture

```
         ┌──────────────┐
         │    Query     │
         └──────┬───────┘
                │
        ┌───────┴───────┐
        ▼               ▼
  ┌──────────┐   ┌──────────┐
  │  BM25    │   │  Vector  │
  │ (sparse) │   │ (dense)  │
  └────┬─────┘   └────┬─────┘
       │               │
       ▼               ▼
  ┌─────────────────────────┐
  │  Reciprocal Rank Fusion │
  │      (RRF, k=60)       │
  └───────────┬─────────────┘
              │
              ▼
  ┌─────────────────────────┐
  │   Reranker (optional)   │
  └───────────┬─────────────┘
              │
              ▼
  ┌─────────────────────────┐
  │    Top-K to Generator   │
  └─────────────────────────┘
```

### Reciprocal Rank Fusion (RRF)

BM25 and vector search produce scores on completely different scales. You can't just add them. RRF normalizes by rank position:

```
RRF_score(d) = Σ  1 / (k + rank_i(d))
```

Where `k` is a constant (typically 60) and `rank_i(d)` is the rank of document `d` in result list `i`. Documents ranked highly by both methods rise to the top. RRF is the zero-config default — it works well without manual weight tuning.

### SPLADE: learned sparse retrieval

SPLADE (Sparse Lexical and Expansion model) is a neural alternative to BM25. It learns sparse representations that include vocabulary expansion — the model adds related terms that aren't in the original text. SPLADE gives you BM25's exact-match strengths plus some of vector search's semantic understanding, without the full cost of dense embeddings.

### Implementation

Most vector databases now support hybrid search natively:
- **Weaviate:** Built-in BM25 + vector with configurable alpha weighting
- **Qdrant:** Sparse + dense vectors in the same collection
- **Elasticsearch:** BM25 native + dense vector via kNN plugin
- **pgvector + pg_trgm:** Combine vector similarity with trigram text matching in SQL

If your database doesn't support hybrid natively, run both searches in parallel and fuse client-side with RRF. The latency cost is minimal since both searches execute concurrently.

---

## VII. Reranking

Retrieval casts a wide net. Reranking sharpens it. A typical pipeline retrieves 50-100 candidates with fast approximate search, then reranks the top 20-50 with a more expensive model that scores each (query, document) pair directly.

### Why reranking works

Embedding models produce a single vector per text. They compress meaning into a fixed-size representation and compare documents by vector distance. This is fast but lossy — you're comparing compressed summaries, not full texts.

Rerankers see the full query and full document together. They can model fine-grained interactions between query tokens and document tokens. This is slower but dramatically more accurate.

### Reranking approaches

| Approach | How it works | Latency | Quality gain |
|----------|-------------|---------|-------------|
| **Cross-encoder** | BERT-style model scores (query, doc) pairs jointly | 100-200ms for 20 docs | +5-8% accuracy |
| **Cohere Rerank** | API-based cross-encoder, multiple model sizes | 100-300ms | Production-ready, well-calibrated |
| **ColBERT late interaction** | Multi-vector token-level matching, precomputed doc embeddings | 20-50ms | Near cross-encoder quality at lower latency |
| **BGE reranker** | Open-source cross-encoder (BAAI) | 100-200ms | Free, self-hostable, competitive quality |
| **LLM-as-reranker** | Prompt an LLM to score relevance | 500-2000ms | High quality but expensive and slow |

### ColBERT: the best of both worlds

ColBERT (Contextualized Late Interaction over BERT) deserves attention. Unlike single-vector embeddings, ColBERT produces a vector per token. At query time, it computes maximum similarity between each query token and all document tokens, then sums these scores.

The key insight: document token embeddings can be precomputed and stored. Only the query tokens need real-time encoding. This gives you cross-encoder-quality relevance scoring at near-embedding-search speed. ColBERTv2 adds residual compression (6-10x storage reduction) to make this practical at scale. Jina-ColBERT-v2 (2024) extends it to multilingual retrieval. PyLate (2025) provides a training library built on Sentence Transformers for custom late interaction models.

### The two-stage pattern

```python
# Stage 1: Fast retrieval — cast a wide net
candidates = vector_db.search(query_embedding, top_k=100)

# Stage 2: Precise reranking — sharpen the results
reranked = reranker.rank(query, candidates, top_k=10)

# Stage 3: Generate from the best results
response = llm.generate(query, context=reranked)
```

**Latency budget:** If your total latency target is 2 seconds, budget 50-200ms for retrieval, 100-300ms for reranking, and the rest for generation. Reranking is the cheapest accuracy gain in the entire pipeline — always include it.

---

## VIII. Advanced RAG Patterns

Naive RAG (retrieve → stuff into prompt → generate) gets you to 60% accuracy. These patterns push toward 90%+.

### Graph-RAG (Microsoft, 2024-2026)

Standard RAG retrieves individual chunks. Graph-RAG builds a knowledge graph from your corpus first, then retrieves over the graph structure.

**Pipeline:**
1. Extract entities and relationships from documents using an LLM
2. Build a knowledge graph with community detection (Leiden algorithm)
3. Generate summaries at each community level (hierarchical)
4. At query time, retrieve relevant communities and their summaries

**When to use:** Questions that require synthesizing information across many documents ("What are the main themes across all incident reports?"). Standard RAG retrieves individual chunks and misses the global picture. Graph-RAG captures corpus-level structure.

**Current state:** Microsoft's GraphRAG library is at v3.0.8 (March 2026), open-source, 32K+ GitHub stars. LazyGraphRAG (Nov 2024) reduced costs significantly. DRIFT search (Oct 2024) combines global and local methods.

### Self-RAG (Asai et al., 2023)

The model learns to decide whether retrieval is needed, evaluates whether retrieved passages are relevant, and critiques whether its own generation is supported by the evidence.

**Mechanism:** Special reflection tokens trained into the model:
- **[Retrieve]** — should I retrieve for this query?
- **[IsRelevant]** — is this passage relevant to the query?
- **[IsSupported]** — is my generation supported by the evidence?

Self-RAG (7B/13B) outperforms ChatGPT on open-domain QA and fact verification. The key insight: not every query needs retrieval, and not every retrieved passage is worth using.

### Corrective RAG (CRAG, 2024)

Standard RAG assumes retrieval always works. CRAG validates retrieval quality and takes corrective action when it fails:

1. Retrieve documents normally
2. Score retrieval confidence (relevant / ambiguous / irrelevant)
3. If **relevant** → proceed to generation
4. If **ambiguous** → augment with web search
5. If **irrelevant** → fall back entirely to web search or parametric knowledge

Production improvements: +36.6% accuracy on health questions, +14.9% on biographical data (Yan et al., 2024).

### HyDE (Hypothetical Document Embeddings)

Queries and documents are fundamentally different types of text. "How do I configure TLS termination?" (query) lives in a different embedding space than "TLS termination is configured by setting the `ssl.certificate` field in the ingress spec" (document).

HyDE bridges this gap:
1. Ask the LLM to generate a hypothetical document that would answer the query
2. Embed the hypothetical document (not the query)
3. Search for real documents similar to the hypothetical one

You're now comparing document-to-document instead of query-to-document. The LLM naturally includes domain terminology, common phrasings, and implicit context that the original query lacked.

**Tradeoff:** Adds an LLM call before retrieval (~200-500ms). Worth it for specialized domains where query-document vocabulary mismatch is severe. Not worth it for simple factoid retrieval.

### Multi-query retrieval

One query may have multiple facets. "Compare Kubernetes and ECS for running batch jobs" needs information about both platforms. Multi-query generates several search queries from the original:

1. LLM generates 3-5 variant queries from the original
2. Each query retrieves independently
3. Results are deduplicated and fused

This broadens recall without requiring the user to phrase a perfect query.

### Parent-child retrieval

Embed and index small chunks (children) for precision, but retrieve the larger enclosing section (parent) for context:

1. Split documents into large sections (parents, ~2000 tokens)
2. Split sections into small chunks (children, ~256 tokens)
3. Index only children
4. At retrieval time, match against children but return the parent

The child provides precise matching. The parent provides the context the LLM needs to generate a coherent answer.

---

## IX. Agentic RAG

In standard RAG, the retrieval pipeline is fixed: query comes in, chunks come out. In agentic RAG, the agent decides when, what, and how to retrieve — and can iterate.

### The shift

| Aspect | Standard RAG | Agentic RAG |
|--------|-------------|-------------|
| Retrieval trigger | Every query | Agent decides if retrieval is needed |
| Query formulation | User's query verbatim | Agent reformulates, decomposes, expands |
| Source selection | Single retriever | Agent routes to the right source |
| Iteration | One-shot | Agent retrieves, evaluates, retrieves again if insufficient |
| Memory | Stateless | Agent remembers what it already retrieved this session |

### Multi-hop retrieval

Some questions can't be answered in a single retrieval step. "Which team owns the service that had the most incidents last quarter?" requires:
1. Retrieve incident data → identify the service with most incidents
2. Retrieve service ownership data → find the owning team

The agent chains retrieval steps, using the output of one as the input to the next. This is multi-hop retrieval, and it's where agentic RAG separates from static pipelines.

### Source routing

A production agent may have access to multiple retrieval sources:
- Vector index over internal documentation
- SQL database for structured data
- Web search for current information
- Knowledge graph for entity relationships
- Code search for implementation details

The agent classifies the query and routes to the appropriate source — or queries multiple sources and synthesizes. This is retrieval orchestration, and it's a core capability of agentic RAG systems described in the SoK taxonomy (arXiv:2603.07379, March 2026).

### Risks

Agentic RAG introduces compounding failure modes (SoK, 2026):
- **Hallucination propagation** — a hallucinated intermediate result corrupts subsequent retrieval
- **Memory poisoning** — incorrect retrieved content persists in agent memory and biases future retrievals
- **Retrieval misalignment** — the agent retrieves confidently but from the wrong source
- **Cascading tool failures** — a failed retrieval triggers a chain of increasingly desperate fallback attempts

Mitigation: verify retrieval quality at each hop, set maximum retrieval depth, and monitor retrieval confidence scores.

---

## X. Evaluation

You can't improve what you don't measure. RAG evaluation splits into two layers: retrieval quality and end-to-end generation quality. Most teams only measure the latter and have no idea whether their problems are retrieval failures or generation failures.

### Retrieval metrics

| Metric | What it measures | Target |
|--------|-----------------|--------|
| **Precision@K** | Of the top K retrieved docs, how many are relevant? | > 0.7 |
| **Recall@K** | Of all relevant docs, how many appear in the top K? | > 0.8 |
| **MRR** (Mean Reciprocal Rank) | How high is the first relevant result? | > 0.8 |
| **NDCG@K** (Normalized Discounted Cumulative Gain) | Are relevant results ranked higher than irrelevant ones? | > 0.7 |

### End-to-end RAG metrics (RAGAS framework)

RAGAS (Retrieval Augmented Generation Assessment) is the standard evaluation framework, recommended by LangChain, LlamaIndex, and OpenAI. Core metrics (scored 0-1):

| Metric | What it measures | Failure mode it catches | Target |
|--------|-----------------|------------------------|--------|
| **Faithfulness** | Are claims in the answer grounded in retrieved context? | Hallucination | > 0.85 |
| **Answer relevancy** | Does the answer address the question? | Off-topic generation | > 0.8 |
| **Context precision** | Are the retrieved passages actually relevant? | Noisy retrieval | > 0.7 |
| **Context recall** | Does retrieved context cover the ground truth? | Incomplete retrieval | > 0.8 |

### Building an evaluation dataset

RAGAS generates synthetic evaluation data using an evolutionary approach (inspired by Evol-Instruct):
- **Simple** questions — direct information lookup
- **Reasoning** questions — multi-step inference
- **Multi-context** questions — require synthesizing across documents
- **Conditional** questions — include constraints or parameters

**Practical guidance:**
- Start with 100-200 hand-curated question-answer pairs covering your key use cases
- Augment with RAGAS synthetic generation for scale
- Re-evaluate after every pipeline change (new chunking, new embedding model, new reranker)
- **Evaluate retrieval and generation independently.** A faithfulness score of 0.6 could mean bad retrieval or bad generation — you need retrieval metrics to tell them apart

---

## XI. Production Concerns

### Incremental indexing

Your corpus is not static. Documents are added, updated, and deleted daily. Reindexing everything on every change is wasteful.

**Strategies:**
- **Content hashing** — hash each chunk. On update, only re-embed chunks whose hash changed
- **Timestamp-based** — track `last_indexed_at` per document. Re-process documents modified after this timestamp
- **CDC (Change Data Capture)** — for database-backed sources, use CDC streams to trigger re-indexing in near-real-time
- **Tombstoning** — mark deleted documents in the index rather than removing immediately. Batch cleanup during off-peak hours

### Document update strategies

When a document changes, you have three options:

| Strategy | How | When to use |
|----------|-----|-------------|
| **Full re-chunk** | Delete all chunks for the document, re-chunk and re-embed | Document structure changed significantly |
| **Diff-based** | Compare old and new chunks, only re-embed changed ones | Minor edits, append-only documents |
| **Version append** | Keep old chunks, add new version with higher timestamp | Audit trails, regulatory requirements |

### Access control and multi-tenancy

RAG without access control is a data leak. If user A can query the index and retrieve documents they shouldn't see, you have a security incident.

**Implementation patterns:**
- **Metadata filtering** — store `tenant_id`, `role`, `classification` as metadata on each chunk. Filter at query time: `WHERE tenant_id = :current_tenant`
- **Namespace isolation** — separate vector collections per tenant. Stronger isolation, higher operational cost
- **Pre-retrieval auth** — check permissions before retrieval. Safest but adds latency
- **Post-retrieval filtering** — retrieve first, then filter by permissions. Risks wasting retrieval budget on unauthorized documents

### Latency budgets

| Component | Target | Typical range |
|-----------|--------|--------------|
| Query embedding | 10-30ms | API call or local model |
| Vector search | 10-50ms | Depends on index size and type |
| BM25 search | 5-20ms | Elasticsearch or local |
| RRF fusion | < 5ms | Simple computation |
| Reranking (20 docs) | 100-300ms | Cross-encoder or API |
| LLM generation | 500-2000ms | Depends on model and output length |
| **Total** | **< 2.5s** | **Retrieval is not the bottleneck** |

### Cost optimization

- Use Matryoshka embeddings at lower dimensions for first-pass search, full dimensions for reranking
- Cache frequent query embeddings — the same questions come up repeatedly
- Batch embedding requests — most APIs charge per token, not per request. Larger batches amortize overhead
- Compress stored vectors with PQ when index exceeds memory budget
- Use tiered storage: hot (in-memory HNSW) for recent/frequent, warm (disk-based) for archival

---

## XII. Anti-Patterns

These are the mistakes we see repeatedly. Each one seems reasonable until you measure.

### 1. Retrieving everything

"Just retrieve the top 50 chunks and stuff them all into context." This is long-context-window abuse via RAG. You're paying for retrieval, then paying again for tokens, and the model's attention is diluted by irrelevant chunks. Retrieve 20-50, rerank, use the top 3-5.

### 2. Not evaluating retrieval separately from generation

Your RAG system returns wrong answers. Is the retriever finding the wrong documents, or is the generator ignoring the right ones? Without retrieval-specific metrics (precision@K, recall@K), you're debugging blind. Always measure both layers independently.

### 3. Ignoring metadata filtering

Vector similarity is not enough. If a user asks about "production AWS costs," and your index contains documents from dev, staging, and production — vector search can't distinguish environments. Metadata filters (`environment=production`) are not optional; they're the highest-precision retrieval signal you have.

### 4. One-size-fits-all chunking

Using 512-token fixed-size chunks for everything — code, prose, tables, configuration files — guarantees suboptimal retrieval for all of them. Code should be chunked by function/class boundaries. Tables should be kept whole. Configuration files should preserve key-value structure. Match your chunking strategy to your document type.

### 5. Skipping reranking

The most common gap. Teams invest heavily in embeddings and vector databases, then feed raw retrieval results directly to the LLM. A $0.002 reranking call on 20 candidates adds 5-8% accuracy for 100-200ms latency. There is no cheaper accuracy gain in the entire pipeline.

### 6. Embedding once, never re-evaluating

The embedding model landscape changes every 3-6 months. A model that was state-of-the-art when you built your index may be 5-10 points behind current options. Schedule periodic evaluation (quarterly) against new models. Budget for a full re-embed when the quality gain justifies the cost.

### 7. No chunk overlap

Fixed-size chunking without overlap guarantees that some concepts are split across chunk boundaries. A sentence that starts at token 510 and ends at token 520 is split in half. Use 10-15% overlap (50-75 tokens for 512-token chunks) to ensure boundary concepts appear in at least one chunk intact.

---

## Check Your Understanding

Answer each question before opening its answer. Run `bun run learn -- quiz ai-engineering.rag-and-retrieval` to record how you did and schedule reviews.

1. [explain] With million-token context windows available, why does RAG remain the dominant production architecture?
   <details><summary>Answer</summary>

   Stuffing everything into context costs more per call, raises time to first token, and can't filter content per user, role, or tenant. It also hurts answer quality: performance degrades as context grows (context rot), and models underweight content in the middle of long contexts. Retrieving the right 2K tokens and placing them where the model attends gives better answers more cheaply.
   </details>

2. [apply] Retrieval metrics show the relevant chunk is in the top results for almost every eval question, yet many answers are still wrong. What do you check first?
   <details><summary>Answer</summary>

   Because retrieval looks healthy, focus on the generation layer: measure faithfulness to see whether answers are grounded in the retrieved context or the model is ignoring it. Check how much context you send, since stuffing in dozens of chunks dilutes attention. The primer recommends retrieving 20–50, reranking, and passing only the top 3–5. Also check where the key chunk lands, because content in the middle of a long context is underweighted.
   </details>

3. [apply] Engineers search your internal docs for error codes like `ERR_CONN_REFUSED`, and pure vector search keeps returning semantically similar but wrong pages. What change do you make?
   <details><summary>Answer</summary>

   Add hybrid search: run BM25 alongside vector search and fuse the results, because BM25 handles exact tokens such as error codes and SKUs where dense embeddings fail. Merge the two result lists with Reciprocal Rank Fusion. If your database lacks native hybrid support, run both searches in parallel and fuse client-side, since concurrent execution keeps the latency cost minimal.
   </details>

4. [explain] Why does hybrid search fuse results with Reciprocal Rank Fusion instead of adding the BM25 and vector scores together?
   <details><summary>Answer</summary>

   BM25 and vector search produce scores on completely different scales, so adding them is meaningless. RRF uses only each document's rank in each list, summing 1 / (k + rank) with k typically 60. Documents ranked highly by both methods rise to the top, and it works well without manual weight tuning.
   </details>

5. [explain] Why is a cross-encoder reranker more accurate than the embedding similarity used in first-stage retrieval, and why isn't it used for the whole search?
   <details><summary>Answer</summary>

   Embedding search compares single fixed-size vectors, which are compressed and lossy summaries of each text. A cross-encoder reads the query and document together and models fine-grained interactions between their tokens, which is much more accurate but too slow to run over a whole corpus. So you use the two-stage pattern: fast retrieval of 50–100 candidates, then reranking of the top 20–50.
   </details>

6. [misconception] "Bigger chunks are always safer. We'll use 1,500-token chunks so the model never lacks context." What's wrong with this reasoning?
   <details><summary>Answer</summary>

   Chunks above roughly 1,024 tokens usually cover several topics, so the embedding averages over all of them and matches none well. Retrieval precision drops because signal is diluted by noise. Start around 256–512 tokens; if the LLM needs more surrounding context, use parent-child retrieval, which matches on small child chunks but returns the larger parent section.
   </details>

7. [apply] In your multi-tenant SaaS, a user from tenant A received an answer citing a tenant B document. What controls should have prevented this?
   <details><summary>Answer</summary>

   RAG without access control is a data leak. Store `tenant_id`, role, and classification as metadata on every chunk and filter at query time, or use separate per-tenant collections for stronger isolation. Checking permissions before retrieval is safest; filtering after retrieval risks wasting retrieval budget on documents the user can't see.
   </details>

8. [misconception] "When a better embedding model ships, we'll just switch query embeddings to it. The existing index will keep working." What's wrong?
   <details><summary>Answer</summary>

   Each embedding model maps text into its own vector space, so new-model query vectors can't be meaningfully compared with old-model document vectors and retrieval breaks. Switching models requires re-embedding the entire corpus, unless the vendor documents the two models as sharing one space (as the Voyage 4 family does). That cost is why the primer advises choosing carefully upfront and budgeting for a full re-embed. It also recommends re-evaluating new models quarterly and switching only when the quality gain justifies the cost.
   </details>

---

## Key References

### Foundational

- **Lewis et al.** "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks." NeurIPS 2020. The original RAG paper.
- **Gao et al.** "Retrieval-Augmented Generation for Large Language Models: A Survey." arXiv:2312.10997, 2023. Comprehensive taxonomy of RAG approaches.

### Advanced Patterns

- **Asai et al.** "Self-RAG: Learning to Retrieve, Generate, and Critique through Self-Reflection." arXiv:2310.11511, 2023. Reflection tokens for adaptive retrieval.
- **Yan et al.** "Corrective Retrieval Augmented Generation." arXiv:2401.15884, 2024. Retrieval quality validation with corrective fallback.
- **Gao et al.** "Precise Zero-Shot Dense Retrieval without Relevance Labels (HyDE)." arXiv:2212.10496, 2022. Hypothetical document embeddings.
- **Edge et al.** "From Local to Global: A Graph RAG Approach to Query-Focused Summarization." Microsoft Research, 2024. The GraphRAG paper.
- **Singh et al.** "SoK: Agentic Retrieval-Augmented Generation." arXiv:2603.07379, March 2026. Systematic taxonomy of agentic RAG architectures, risks, and evaluation.

### Models and Infrastructure

- **Santhanam et al.** "ColBERTv2: Effective and Efficient Retrieval via Lightweight Late Interaction." arXiv:2112.01488, 2021. Multi-vector late interaction retrieval.
- **Günther et al.** "Late Chunking in Long-Context Embedding Models." Jina AI, arXiv:2409.04701, 2024. Context-preserving chunking via post-embedding pooling.
- **Cohere.** "Introducing Embed 4: Multimodal Search for Business." April 2025. 128K context, Matryoshka, multimodal embeddings.
- **Voyage AI.** "The Voyage 4 Model Family: Shared Embedding Space with MoE Architecture." January 2026. MoE embeddings with asymmetric retrieval.

### Evaluation

- **Es et al.** "RAGAS: Automated Evaluation of Retrieval Augmented Generation." arXiv:2309.15217, 2023. The standard RAG evaluation framework.
- **Meterra.** "RAG in 2026: Beyond Naive Retrieval." Meterra Blog, 2026. Production benchmarks showing 60% → 92% accuracy across the full RAG stack.

### Industry Resources

- **Microsoft GraphRAG.** [github.com/microsoft/graphrag](https://github.com/microsoft/graphrag). v3.0.8, March 2026. Open-source graph-based RAG.
- **RAGAS.** [ragas.io](https://ragas.io). Open-source RAG evaluation framework.
- **LanceDB.** [lancedb.com](https://lancedb.com). Embedded vector database for serverless and edge deployments.

---

## Glossary

| Term | Definition |
|------|-----------|
| **RAG** | Retrieval-Augmented Generation — querying external knowledge at inference time and injecting it into context |
| **Embedding** | A fixed-dimensional vector representation of text, enabling similarity comparison via distance metrics |
| **Chunk** | A segment of a document used as the unit of retrieval — typically 256-512 tokens |
| **BM25** | Best Matching 25 — a classic keyword-based ranking function used in sparse/lexical search |
| **HNSW** | Hierarchical Navigable Small Worlds — the dominant graph-based ANN index algorithm |
| **IVF** | Inverted File Index — a partition-based ANN algorithm that clusters vectors for faster search |
| **PQ** | Product Quantization — a vector compression technique that reduces memory by 10-100x with lossy approximation |
| **Matryoshka embeddings** | Embedding models trained so that truncated (lower-dimensional) vectors remain valid, enabling adaptive precision/cost tradeoffs |
| **Cross-encoder** | A model that scores a (query, document) pair jointly, providing more accurate relevance scoring than bi-encoder similarity |
| **Late interaction** | A retrieval paradigm (ColBERT) where query and document token embeddings interact at query time, balancing speed and accuracy |
| **Reciprocal Rank Fusion (RRF)** | A rank-based method for merging results from multiple retrieval systems without score normalization |
| **Hybrid search** | Combining vector similarity search with keyword/BM25 search in a single retrieval pipeline |
| **Reranking** | A second-stage scoring pass over retrieved candidates using a more expensive, more accurate model |
| **Context rot** | Performance degradation as context window fills with tokens — more content means more noise competing for attention |
| **Faithfulness** | A RAG evaluation metric measuring whether generated claims are grounded in retrieved evidence |
| **NDCG** | Normalized Discounted Cumulative Gain — a retrieval metric that rewards relevant results appearing higher in the ranked list |
| **Graph-RAG** | RAG architecture that builds and queries a knowledge graph extracted from the corpus, capturing entity relationships and global themes |
| **HyDE** | Hypothetical Document Embeddings — generating a fake answer document to use as the search query, bridging query-document vocabulary gaps |
| **CRAG** | Corrective RAG — a pattern that evaluates retrieval confidence and falls back to alternative sources when retrieval quality is low |
| **Self-RAG** | A model architecture that uses reflection tokens to decide when to retrieve, whether passages are relevant, and whether generation is supported |
| **Multi-tenancy** | Isolating data for different users or organizations within a shared retrieval index |
| **Late chunking** | Embedding the full document first with a long-context model, then pooling token embeddings into chunk vectors — each chunk retains full-document context |
| **Agentic RAG** | RAG where an autonomous agent controls retrieval decisions — when to retrieve, what query to use, which source to query, and whether to iterate |
