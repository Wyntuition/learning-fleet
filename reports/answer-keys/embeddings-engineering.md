# Answer-key check: Embeddings Engineering
Checked: 2026-11-25 by agent:answer-key-checker · File: library/agent-systems/embeddings-engineering.md
Summary: 6 correct as written · 2 fixed · 3 primer edits · 0 prompts changed

## Q1 [explain] Why can't you switch to a better embedding model and keep querying your existing index?
Verdict: fixed (incomplete)
Primer section: XI. Production Concerns (Embedding versioning)
Sources: https://blog.voyageai.com/2026/01/15/voyage-4/ · https://docs.voyageai.com/docs/embeddings
Notes: The core reason (different models produce different vector spaces) is correct and remains the general rule. But "never mix vectors from different models" is no longer universally true. Since January 2026, the Voyage 4 family (voyage-4-large, voyage-4, voyage-4-lite, voyage-4-nano) is trained to share one embedding space, and Voyage documents querying voyage-4-large documents with voyage-4-lite. The RAG primer already lists this feature. I added a one-sentence exception to the key and to §XI, scoped to families whose vendor explicitly documents compatibility.

## Q2 [apply] Outline a safe embedding-model migration
Verdict: correct
Primer section: XI. Production Concerns (Migration strategy)
Sources: none web-checked (general engineering practice with no specific vendor or number claims); cross-checked for consistency with https://blog.voyageai.com/2026/01/15/voyage-4/
Notes: Shadow index, query replay, staged rollout, keeping the old index, and changing one variable at a time are standard, durable practice. The key matches the primer's five steps.

## Q3 [misconception] "Highest MTEB score means best for our legal contract search"
Verdict: correct
Primer section: X. Evaluation (The benchmark saturation problem; How to evaluate for your domain)
Sources: none web-checked (principle-level answer; the numbers are the primer's hypothetical examples)
Notes: The principle (benchmark averages don't transfer to your domain, so evaluate on your own labeled set) is sound. "68 vs 45" is the primer's hypothetical, and the key presents it as one ("might score"). The test-set size and metrics are given as primer recommendations, not graded requirements.

## Q4 [explain] How does MRL let you truncate without retraining?
Verdict: fixed (incomplete)
Primer section: IV. Matryoshka Representation Learning (How it works)
Sources: https://arxiv.org/abs/2205.13147 · https://developers.openai.com/api/docs/guides/embeddings.md
Notes: The training explanation is correct. MRL optimizes the loss at O(log d) nested sizes, and the paper shows accuracy also interpolates at intermediate sizes. But the key ended with "You simply cut the vector", and the primer said to "just truncate the vector at query time". Both are incomplete in a way that silently breaks retrieval. Stored vectors and query vectors must be cut to the same length. A truncated unit vector is no longer unit length, so it must be re-normalized before dot-product search; OpenAI's docs say this explicitly. Without that step, Q6's failure mode appears. I fixed both the key and the §IV sentence. The paper's "14x smaller at the same accuracy on ImageNet-1K" claim, quoted in the primer, checks out.

## Q5 [apply] 30M vectors, memory-constrained, ranking quality matters
Verdict: correct
Primer section: IV (Two-stage retrieval with MRL), V. Quantization of Embeddings, VII. Indexing Algorithms (Decision framework)
Sources: https://arxiv.org/abs/2205.13147 (MRL coarse-to-fine prefixes, adaptive retrieval)
Notes: A compact first pass (low-dimension or binary vectors) followed by reranking with full-precision vectors is the standard pattern. The key draws on three primer sections, and all of them teach it. "HNSW with quantized vectors at 10M-100M" is the primer's own framework, cited as such.

## Q6 [misconception] "Our DB uses dot product internally, so we automatically get cosine rankings"
Verdict: correct
Primer section: VI. Similarity Metrics (The normalization question); XII anti-pattern 5
Sources: https://developers.openai.com/api/docs/guides/embeddings.md
Notes: Dot product equals cosine similarity only for unit-length vectors. This is a mathematical fact.

## Q7 [apply] Exact error codes and account IDs return loosely related results
Verdict: correct
Primer section: XII. Anti-Patterns (2. Embedding everything)
Sources: https://cormack.uwaterloo.ca/cormacksigir09-rrf.pdf (fusion method the RAG primer pairs with this fix)
Notes: Hybrid BM25 plus vector search is the correct fix, and the key agrees with the RAG primer (§VI, Q3).

## Q8 [recall] Which HNSW parameter should you tune first, and why?
Verdict: correct
Primer section: VII. Indexing Algorithms (HNSW key parameters)
Sources: https://pgxn.org/dist/vector/0.5.0/README.html · https://github.com/pgvector/pgvector/blob/v0.5.0/CHANGELOG.md
Notes: `efSearch` is a query-time setting (for example, pgvector's `hnsw.ef_search`, set per query with `SET LOCAL`), while `M` and `efConstruction` are fixed at build time. The key is correct. The starting values (M=16, efConstruction=128, efSearch=64) are the primer's suggestions, not library defaults (pgvector defaults to 16/64/40), and the key presents them as a starting point. Related primer fix in the same section: "pgvector (as of v0.7+)" was wrong. pgvector added HNSW in v0.5.0 (August 2023, per its changelog), so I corrected it (the RAG primer had the same error).

## Follow-up fixes outside the answer keys (2026-11-25)

- Model table: Gemini Embedding 001 corrected to $0.15/1M ($0.075 batch) with a 2,048-token input limit, instead of $0.004 and 8,192. Source: https://aistudio.google.com/docs/pricing
- Model table: Cohere embed-v4 corrected to 1536 dims with Matryoshka (256–1536), matching the RAG primer.
