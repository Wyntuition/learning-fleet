# Answer-key check: Agentic Memory Systems
Checked: 2026-11-25 by agent:answer-key-checker · File: library/agent-systems/agentic-memory-systems.md
Summary: 6 correct as written · 2 fixed · 3 primer edits · 0 prompts changed

## Q1 [explain] Why doesn't a larger context window solve the memory problem?
Verdict: correct
Primer section: I. Why Context Windows Aren't Memory
Sources: https://www.trychroma.com/research/context-rot · https://arxiv.org/abs/2307.03172
Notes: Chroma's Context Rot report evaluated 18 LLMs and found performance degrades as input length grows, even on simple tasks. Lost in the Middle (Liu et al.) confirms the U-shaped position effect: best at the beginning and end, worst in the middle. The "2K vs 100K" figures are the primer's illustration, not a cited measurement; the key uses them only as an example, which is fine.

## Q2 [explain] Why keep an L2 session summary if L3 already stores past decisions?
Verdict: correct
Primer section: III. Tiered Memory Architecture (The query-dependence problem)
Sources: none web-checked (design principle with no vendor or number claims)
Notes: This is a design principle, not a vendor claim. The key matches the primer's design rule word for word in substance.

## Q3 [apply] Vector-store-only agent asked a multi-hop ownership/role question
Verdict: fixed (incomplete)
Primer section: IV. Knowledge Graphs vs. Context Graphs (Graph-RAG: The Hybrid)
Sources: https://aaia.app/research/graph-rag-agent-memory · https://arxiv.org/abs/2502.11371
Notes: The core answer (needs multi-hop traversal, so add a knowledge graph or graph-RAG) is right. But the key's last sentence leaned on "the primer's benchmarks". Those are the AAIA figures (+1% simple, +53% comparative, +165% multi-hop, +322% causal), which match AAIA's page but come from a vendor blog with no published method. An independent controlled comparison (Han et al., 2025) found smaller gains, concentrated on relational, temporal, and comparison questions, with vector RAG still ahead on single-hop lookups and hybrids best. I rewrote the last sentence of the key to state the principle (the graph helps with multi-hop and relational questions but adds little for single-hop lookups) without relying on the numbers. I also added two sentences to §IV that flag the AAIA figures as directional and summarize the independent result.

## Q4 [apply] Old 5,000-line file read in context: compaction or tool-result clearing first?
Verdict: correct
Primer section: VII. Context Engineering Patterns (1. Compaction, 2. Tool-Result Clearing)
Sources: https://platform.claude.com/cookbook/tool-use-context-engineering-context-engineering-tools · https://platform.claude.com/docs/en/build-with-claude/context-editing
Notes: Anthropic's cookbook describes tool-result clearing as "one of the safest, lightest-touch ways" to recover space, because results are re-fetchable, and calls compaction "lossy by design". That matches the key. Residual nuance: Anthropic's context-editing page now calls server-side compaction "the primary strategy" for most long-running conversations. That doesn't change the answer for this scenario, where the bloat is a single re-fetchable tool result.

## Q5 [misconception] "A context graph is just a bigger knowledge graph"
Verdict: correct
Primer section: IV. Knowledge Graphs vs. Context Graphs (Context Graph)
Sources: none web-checked (definitional; checked against the primer's own §IV text)
Notes: The key lists the dimensions the primer teaches: temporal validity, provenance, confidence, and decision traces. "Context graph" is emerging terminology rather than a settled standard, so the key is graded against the primer's definition. I did not open the primer's cited source (thecontextgraph.co).

## Q6 [apply] Classify three stored items as episodic, semantic, or procedural
Verdict: correct
Primer section: II. The Memory Taxonomy
Sources: none web-checked (standard episodic/semantic/procedural taxonomy, which the primer attributes to Tulving and CoALA)
Notes: Each item has one defensible classification, and the key matches the primer's definitions of each memory type.

## Q7 [explain] Why SQLite rather than DuckDB for Oscar's memory layer?
Verdict: fixed (wrong)
Primer section: V. Storage Options for Local-First Agents (Comparison: SQLite vs. DuckDB)
Sources: https://duckdb.org/docs/2.0/connect/concurrency · https://sqldocs.org/sqlite-write-ahead-logging/ (quoting sqlite.org/wal.html)
Notes: The key listed "it is single-writer" as a point against DuckDB. That contrast is wrong: SQLite also allows only one writer at a time, even in WAL mode. The real difference is multi-process access. In SQLite WAL mode, readers in other processes keep working while one process writes. A DuckDB read-write process locks the file, so no other process can open it, although writer threads inside that one process can run concurrently. I rewrote that sentence of the key and the matching comparison-table row. The rest is confirmed: DuckDB's docs still call vss "an experimental extension" (DuckDB 2.0 docs), and its persistent HNSW index sits behind an experimental flag.
Related primer fix: the §V table said sqlite-vec provides an "HNSW index". It does not. Stable sqlite-vec does exact brute-force KNN, and ANN indexes (rescore, DiskANN, plus IVF compiled out by default) exist only in v0.1.10 alpha builds (https://github.com/asg017/sqlite-vec/releases/tag/v0.1.10-alpha.1); there is no HNSW. This also contradicted the embeddings primer, which correctly says "Flat/brute". I fixed the row, and changed "combine cosine similarity with FTS5 match scores" to rank fusion, to agree with the RAG primer's point that raw scores aren't comparable.

## Q8 [recall] What is meta-memory, and what failure does it prevent?
Verdict: correct
Primer section: II. The Memory Taxonomy (5. Meta-Memory)
Sources: none web-checked (definitional; checked against the primer's §II text)
Notes: This is a definitional question, and the key matches the primer. "Meta-memory" is used loosely across agent-memory literature, so the key's broad definition (awareness of what it knows, what it doesn't, and how fresh it is) is a fair grading target.
