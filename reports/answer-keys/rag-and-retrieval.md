# Answer-key check: RAG and Retrieval Systems
Checked: 2026-11-25 by agent:answer-key-checker · File: library/agent-systems/rag-and-retrieval.md
Summary: 7 correct as written · 1 fixed · 2 primer edits · 0 prompts changed

## Q1 [explain] With million-token windows available, why does RAG remain dominant?
Verdict: correct
Primer section: I. Why RAG Still Matters
Sources: https://www.trychroma.com/research/context-rot · https://arxiv.org/abs/2307.03172
Notes: Chroma tested 18 LLMs and found degradation with input length. Lost in the Middle confirms the position effect. The cost, latency, and access-control arguments are standard. Residual issue (not in the key): the primer's §I table says long context is "frozen at training cutoff". That conflates parametric knowledge with context stuffing, since a long-context prompt can carry fresh documents. The key doesn't rely on that row, so I left the table unchanged and flag it here.

## Q2 [apply] Retrieval metrics look healthy but answers are still wrong
Verdict: correct
Primer section: X. Evaluation (Evaluate retrieval and generation independently); XII anti-patterns 1-2; I (Lost in the Middle)
Sources: https://arxiv.org/abs/2307.03172
Notes: Checking faithfulness (generation), context volume, and the position of the key chunk are the right first checks once retrieval is ruled out. All three are taught in the primer.

## Q3 [apply] Error codes like `ERR_CONN_REFUSED` return wrong pages from pure vector search
Verdict: correct
Primer section: VI. Hybrid Search
Sources: https://cormack.uwaterloo.ca/cormacksigir09-rrf.pdf
Notes: BM25 plus vector search, fused with RRF, is the standard fix. Consistent with the embeddings primer's Q7.

## Q4 [explain] Why RRF instead of adding BM25 and vector scores?
Verdict: correct
Primer section: VI. Hybrid Search (Reciprocal Rank Fusion)
Sources: https://cormack.uwaterloo.ca/cormacksigir09-rrf.pdf
Notes: The formula sum of 1/(k + rank) with k = 60 matches Cormack, Clarke & Büttcher (SIGIR 2009). The paper says k = 60 "was fixed during a pilot investigation" and that the choice "was not critical", which fits the key's "typically 60".

## Q5 [explain] Why is a cross-encoder more accurate than embedding similarity, and why not use it for everything?
Verdict: correct
Primer section: VII. Reranking (Why reranking works; The two-stage pattern)
Sources: none web-checked (standard bi-encoder vs cross-encoder principle)
Notes: The key accurately states the joint query-document attention vs. compressed single-vector tradeoff. The candidate counts are the primer's examples.

## Q6 [misconception] "Bigger chunks are always safer: use 1,500-token chunks"
Verdict: correct
Primer section: III. Chunking Strategies (Chunk size tradeoffs); VIII (Parent-child retrieval)
Sources: none web-checked (heuristic thresholds are the primer's)
Notes: The core idea (multi-topic chunks blur the embedding and parent-child retrieval resolves the tension) is sound. The 256-512 and roughly 1,024 thresholds are heuristics, and the key hedges them ("roughly", "usually", "start around"), which keeps grading fair.

## Q7 [apply] Tenant A user received a tenant B document
Verdict: correct
Primer section: XI. Production Concerns (Access control and multi-tenancy)
Sources: none web-checked (security design principle)
Notes: Metadata filtering at query time, per-tenant namespaces, and pre-retrieval authorization are all taught in the primer. A learner who also says the tenant filter must come from the authenticated session rather than from the query would be right, and the key doesn't contradict that.

## Q8 [misconception] "Switch query embeddings to the new model; the existing index will keep working"
Verdict: fixed (incomplete)
Primer section: IV. Embedding Models (Critical rule)
Sources: https://blog.voyageai.com/2026/01/15/voyage-4/ · https://docs.voyageai.com/docs/embeddings
Notes: The old key said re-embedding is required but never said why, which is the point of a misconception question, and the primer body didn't explain it either. I added the reason (each model has its own vector space, so new query vectors can't be compared with old document vectors) to the key and to the §IV critical rule. I also added the documented exception: the Voyage 4 family, launched January 2026, shares one embedding space across its models. The primer's own model table already lists that feature, so without the exception the key contradicted the primer. Consistent now with the embeddings primer's Q1.
Related primer fix: §V said pgvector "supports HNSW indexing as of v0.7". HNSW arrived in v0.5.0 (2023-08-28, per https://github.com/pgvector/pgvector/blob/v0.5.0/CHANGELOG.md), so I corrected it.

## Follow-up fixes outside the answer keys (2026-11-25)

- pgvector: a plain `CREATE INDEX` / `REINDEX` blocks inserts; the `CONCURRENTLY` variants do not. This replaces the claim that the `ShareUpdateExclusiveLock` blocks inserts.
- Long context vs RAG table: the freshness row no longer says long context is "frozen at training cutoff", which confused training data with prompt content. It now names the real cost: re-sending the whole corpus on every change.
