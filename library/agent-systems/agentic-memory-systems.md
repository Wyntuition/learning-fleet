---
type: primer
title: Agentic Memory Systems
status: review
node: ai-engineering.agentic-memory-systems
written: 2026-04-06
reviews: []
---
# Agentic Memory Systems

Memory is the missing layer in most agent architectures. An agent without memory is stateless — it re-learns its world every turn, forgets decisions it made three messages ago, and has no idea what happened last session. Bolting a million-token context window onto this problem is like giving someone a bigger desk instead of a filing cabinet. The desk overflows, important papers get buried, and you're paying premium rent per square foot for surface area the model can't effectively attend to.

This primer covers the architecture, components, tradeoffs, and implementation options for building memory into a production agentic system — particularly a local-first CLI agent that ships compiled binaries and cannot depend on cloud infrastructure.

Hands-on lab: [Memory Systems Lab](labs/memory-systems-lab.md)

Sister primer: [Agentic Harness Engineering](agentic-harness-engineering.md) covers orchestration, tool integration, verification, and safety. This document focuses on what the agent remembers, how it retrieves it, and how that shapes what it does.

---

## I. Why Context Windows Aren't Memory

A context window is a scratchpad. Memory is a library. They solve different problems.

| Property | Context window | Memory system |
|----------|---------------|---------------|
| Persistence | Dies when the session ends | Survives across sessions |
| Capacity | Fixed (128K–2M tokens) | Unbounded (disk, database) |
| Access pattern | Everything is visible every turn | Relevant subsets are retrieved on demand |
| Cost model | Pay per token, every turn | Pay once to store, cheap to query |
| Attention quality | Degrades with size (context rot) | Constant — you control what enters context |

### The context rot problem

Research from Chroma (2025) and confirmed by multiple labs: all 18 frontier models tested show degraded performance as context length increases, even well below the advertised maximum. At 100K tokens, performance is measurably worse than at 20K tokens if most of the content is noise. The issue is not the window size — it's signal dilution. Irrelevant tokens compete for attention with relevant ones, and the model can't tell the difference.

The "Lost in the Middle" phenomenon compounds this: models attend strongly to the beginning and end of context but underweight content in the middle. A critical decision you made at turn 47 of a 200-turn conversation is effectively invisible.

**Implication for agent builders:** Stuffing more history into context is not free. It costs tokens (money), degrades attention (quality), and increases latency (time). A memory system that retrieves the right 2K tokens and injects them surgically will outperform a context window with 100K tokens of raw history.

---

## II. The Memory Taxonomy

Memory in agent systems mirrors the taxonomy from cognitive science. This isn't metaphor — the categories map to distinct engineering components with different storage, retrieval, and lifecycle characteristics.

### 1. Working Memory (In-Context)

What the model sees right now. The current system prompt, recent conversation turns, pending tool results, and active plan state. This is the context window.

**Characteristics:**
- Ephemeral — dies with the session
- High bandwidth — everything in working memory is visible to the model every turn
- Expensive — every token costs money and attention
- Limited — must fit in the context window

**Engineering concern:** Working memory is the bottleneck. Every other memory tier exists to keep working memory lean and high-signal.

### 2. Episodic Memory (What Happened)

Records of specific events, interactions, and experiences. "Last Tuesday I investigated the S3 bucket permissions issue in account 123456789012 and found the bucket policy was too permissive." Episodic memory is autobiographical — it captures *what the agent did*, not abstract facts.

**Characteristics:**
- Time-stamped — when it happened matters
- Contextual — who, what, where, why
- Decays — older episodes are less relevant unless they match the current situation
- Queryable by similarity — "have I seen something like this before?"

**Engineering concern:** Episodic memory grows unboundedly. You need a consolidation strategy — raw episodes get compressed into summaries over time, with details discarded unless they're frequently accessed.

### 3. Semantic Memory (What Is True)

Facts, relationships, and knowledge. "Account 123456789012 is the production account. It runs in us-east-1. The security team owns the IAM policies." Semantic memory is the agent's world model.

**Characteristics:**
- Relatively stable — facts change slowly
- Structured — entities and relationships, not free text
- Shared — multiple sessions and agents can reference the same facts
- Queryable by entity — "what do I know about this account?"

**Engineering concern:** Semantic memory is where knowledge graphs live. The data model matters: entity-relationship graphs outperform flat vector stores for multi-hop reasoning ("which accounts are connected to the VPC that has the misconfigured security group?").

### 4. Procedural Memory (How To Do Things)

Learned procedures, workflows, and patterns. "When the user asks for a cost report, first check which accounts are connected, then query the warehouse, then format as a table." Procedural memory is the agent's skill library.

**Characteristics:**
- Relatively static — procedures change only when skills are updated
- Conditional — procedures are triggered by matching situations
- Executable — not just knowledge, but instructions to follow

**Engineering concern:** In most agent systems today (including Oscar), procedural memory is encoded in skills (SKILL.md files), system prompts, and tool descriptions. It's not learned from experience — it's authored. The frontier is agents that learn new procedures from successful episodes and encode them for reuse.

### 5. Meta-Memory (What Do I Know About What I Know)

Awareness of the agent's own memory state. "I have detailed cost data for the last 3 months but nothing before that." "I investigated this issue before but my notes are from 6 months ago — they may be stale."

**Engineering concern:** Most systems skip this entirely. The result is agents that confabulate — they act as if they have information they don't, or ignore information they do have. A meta-memory layer lets the agent express confidence about its own knowledge.

---

## III. Tiered Memory Architecture

The pattern emerging in production systems (2025–2026) is not one memory — it's a tiered stack, analogous to CPU cache hierarchies.

```
┌─────────────────────────────────────────────┐
│  L1: Working Memory (in-context)            │  ← Fast, expensive, small
│  Current conversation, active plan, tool    │
│  results, injected context                  │
├─────────────────────────────────────────────┤
│  L2: Session Summary (in-context)           │  ← Compressed representation of
│  Key decisions, open questions, agreed      │    earlier conversation turns
│  facts from this session                    │
├─────────────────────────────────────────────┤
│  L3: Retrieval Memory (out-of-context)      │  ← Vector/graph store, queried
│  Past sessions, historical decisions,       │    per-turn, results injected
│  investigation cases, entity knowledge      │    into L1
├─────────────────────────────────────────────┤
│  L4: Archive (cold storage)                 │  ← Raw transcripts, full episode
│  Full conversation logs, raw telemetry,     │    history, rarely accessed
│  audit trail                                │
└─────────────────────────────────────────────┘
```

### How the tiers interact

1. **Ingestion**: New information enters L1 (working memory) as conversation turns and tool results.
2. **Compression**: When L1 grows too large, older content is summarized into L2 (session summary). The raw content moves to L4 (archive).
3. **Extraction**: After each turn (or periodically), the system extracts facts and entities from L1 and stores them in L3 (retrieval memory) as embeddings, graph nodes, or structured records.
4. **Retrieval**: At the start of each turn, the current prompt is used to query L3. Relevant results are injected into L1, alongside the L2 summary.
5. **Eviction**: L3 entries decay over time. Frequently accessed entries are reinforced. Stale entries are archived to L4 or deleted.

### The query-dependence problem

L3 retrieval is only as good as the query. If the current prompt doesn't surface the right keywords or semantic match, critical context stays in L3 and never reaches L1. This is why L2 (session summary) exists as a safety net — it's always in context, ensuring that key decisions from this session are never lost even if retrieval misses them.

**Design rule:** Never rely solely on retrieval for critical context. The session summary is your insurance policy.

---

## IV. Knowledge Graphs vs. Context Graphs

These terms are often confused. They solve different problems.

### Knowledge Graph

A knowledge graph stores **facts and relationships** between entities. It answers: *what is true?*

```
[Account 123456789012] --runs_in--> [us-east-1]
[Account 123456789012] --owned_by--> [Platform Team]
[Account 123456789012] --has_role--> [GitHubActionsRole]
```

**Strengths:**
- Multi-hop reasoning: "Which accounts are owned by the Platform Team and have roles assumed by GitHub Actions?" requires traversing relationships that flat vector search cannot express.
- Structured queries: you can ask precise questions about entities and relationships.
- Shared world model: multiple agents and sessions reference the same graph.

**Weaknesses:**
- Static — doesn't capture *when* a fact was true or *why* a decision was made
- Schema-dependent — you need to define entity types and relationship types upfront (or use an extraction pipeline to populate them)
- No temporal reasoning: "Was this account in us-east-1 last month?" is not a native query

**When to use:** Entity-heavy domains where relationships matter. Cloud infrastructure (accounts, resources, roles, teams), org charts, dependency maps.

### Context Graph

A context graph extends a knowledge graph with **decision traces, temporal validity, and provenance**. It answers: *what is valid, authorized, and applicable right now?*

```
[Account 123456789012] --runs_in--> [us-east-1]
    valid_from: 2024-01-15
    decided_by: migration-ticket-4521
    confidence: 0.95

[Account 123456789012] --cost_anomaly--> [S3 spike]
    detected_at: 2026-03-28
    investigated: true
    case_id: case-abc123
    disposition: Expected (seasonal data load)
```

**Additional dimensions over knowledge graphs:**
- Temporal validity — when a fact applies (not just that it's true, but *when* it's true)
- Provenance — who decided, what evidence, which session
- Confidence — how sure are we? (useful for stale or uncertain facts)
- Decision traceability — links from facts back to the investigations or conversations that established them

**When to use:** When the agent needs to make decisions, not just answer questions. Investigation workflows, compliance, audit trails, operational runbooks where "why was this decision made?" matters.

### Graph-RAG: The Hybrid

Graph-RAG combines knowledge/context graphs with vector similarity search. Entities and relationships are stored in a graph; descriptions and content are embedded for semantic retrieval.

Benchmarks (AAIA, 2026):
- Simple search: graph-RAG is +1% over vector-only RAG
- Comparative analysis: +53%
- Multi-hop logic: +165%
- Causal linkage: +322%

Treat these vendor figures as directional: they come without a published method. An independent controlled comparison (Han et al., 2025, arXiv:2502.11371) found smaller gains, concentrated on relational, temporal, and comparison questions, with vector RAG still ahead on single-hop lookups and hybrids best overall. The direction holds: the advantage grows with reasoning complexity. For "what's the capital of France?" vector search is fine. For "which infrastructure changes in the last month could have caused the latency regression in the payment service?" you need the graph.

---

## V. Storage Options for Local-First Agents

A local-first CLI agent (like Oscar) cannot depend on a running server process, cloud APIs, or infrastructure the user needs to set up. The storage layer must be:

- **Zero-config** — works out of the box, no `docker-compose up`
- **Single-file** — portable, backupable, ships with the binary
- **Embeddable** — library, not a service
- **Cross-platform** — macOS, Linux, Windows

### SQLite + sqlite-vec

Oscar already uses SQLite for context memory (cases, observations, evidence). Adding vector search requires the `sqlite-vec` extension.

| Property | Value |
|----------|-------|
| Vector search | Exact brute-force KNN via sqlite-vec's `vec0` tables (ANN indexes only in pre-v1 alpha builds as of late 2026) |
| Full-text search | FTS5 (already used in Oscar) |
| Hybrid search | Fuse the vector and FTS5 result rankings (e.g., Reciprocal Rank Fusion) |
| Embedding dimensions | Configurable (384 for MiniLM, 1536 for text-embedding-3-small) |
| Cross-platform | Yes — sqlite-vec ships as a loadable extension |
| Infrastructure | Zero — single .db file |

**Tradeoff:** sqlite-vec is newer and less battle-tested than dedicated vector databases. For the scale of a single-user CLI agent (thousands to tens of thousands of entries), it's more than sufficient.

### DuckDB + vss extension

Oscar already ships DuckDB bindings for cost analytics. The `vss` extension adds HNSW-based vector similarity search.

| Property | Value |
|----------|-------|
| Vector search | HNSW index via vss extension |
| Distance metrics | L2, cosine, inner product |
| SQL interface | Standard SQL with `array_cosine_distance()` |
| Analytical queries | Excellent — DuckDB's strength |
| Cross-platform | Yes — already shipping binaries for 5 targets |

**Tradeoff:** DuckDB is columnar/analytical and optimized for scan-heavy workloads. It's not ideal for high-frequency point lookups (single-entity retrieval). The vss extension is still experimental. Using DuckDB for both cost analytics *and* memory would consolidate dependencies but might be forcing a round peg into a square hole for the memory workload.

### Comparison: SQLite vs. DuckDB for agent memory

| Concern | SQLite | DuckDB |
|---------|--------|--------|
| Already in Oscar | Yes (context memory) | Yes (cost warehouse) |
| Point lookups | Fast (B-tree) | Slower (columnar scan) |
| Analytical queries | Adequate | Excellent |
| Vector extension maturity | sqlite-vec (2024, active) | vss (2024, experimental) |
| FTS | FTS5 (mature) | Limited |
| Graph-style queries | Possible with recursive CTEs | Possible with recursive CTEs |
| Multi-process access | WAL mode: many readers alongside one writer at a time, from any process | One read-write process locks the file; other processes can't open it meanwhile |
| Operational fit | Memory is read-heavy, point-lookup-heavy → good fit | Memory is not analytical → mediocre fit |

**Recommendation for Oscar:** Use SQLite for the memory layer (extend the existing context-memory database). Use DuckDB for what it's good at (cost analytics). Don't force one database to do both jobs.

### Embedding models for local-first

If you want to avoid API calls for embeddings (true local-first):

| Model | Dimensions | Speed | Quality | Size |
|-------|-----------|-------|---------|------|
| all-MiniLM-L6-v2 | 384 | Fast (~5ms/embed) | Good for semantic similarity | ~80MB |
| nomic-embed-text-v1.5 | 768 | Moderate | Better for diverse content | ~275MB |
| text-embedding-3-small (API) | 1536 | Network-bound | Best quality | 0 (cloud) |

For a CLI tool, the tradeoff is binary size vs. embedding quality. Shipping a local model adds 80–275MB to the install. Calling an API adds latency and requires connectivity. A pragmatic approach: use the API when available, fall back to a local model when offline.

---

## VI. The Infrastructure Landscape

Understanding the full landscape of storage engines helps you make informed decisions about what to use and when. These break into three categories: vector databases, graph databases, and hybrid/multi-model systems.

### Vector Databases

Vector databases store embeddings (fixed-dimensional numeric vectors) and retrieve them by similarity. They answer: "what have I seen that's similar to this?"

#### Pinecone

- **Type:** Fully managed cloud service (no self-hosting)
- **Architecture:** Serverless, scales automatically
- **Strengths:** Zero operational overhead. Enterprise support. 4,000+ paying customers. Consistent ~45ms P95 latency at 10M vectors.
- **Weaknesses:** Proprietary — no self-hosting option at all. Vendor lock-in. ~$70/month at 10M vectors.
- **Best for:** Teams that want managed infrastructure and don't care about self-hosting. Not an option for local-first CLI tools.

#### Qdrant

- **Type:** Open-source vector database (Rust). Cloud and self-hosted options.
- **Architecture:** HNSW indexing, native namespace isolation via collections, MVCC concurrency
- **Performance:** Fastest in benchmarks — 22ms P95 at 10M vectors, 2x faster than Pinecone. Indexes 1M vectors in 6 minutes (2,778 vectors/sec).
- **Strengths:** Best raw performance. Self-hostable. Native multi-agent support via collection isolation. $45/month on Qdrant Cloud at 10M vectors.
- **Weaknesses:** Requires a running server process (Docker or binary). Not embeddable as a library.
- **Best for:** Production multi-agent systems that can run a server. The performance leader.

#### Weaviate

- **Type:** Open-source vector database (Go). Cloud and self-hosted.
- **Architecture:** Hybrid search (vector + keyword/BM25) built in. Native multi-tenancy.
- **Strengths:** Best hybrid search — combines vector similarity with keyword matching in a single query. Handles 50+ concurrent agents with built-in multi-tenancy. Good for knowledge graph-style queries.
- **Weaknesses:** Heavier than Qdrant. 38–50ms P95 latency. Requires a running server.
- **Best for:** Applications that need hybrid search (semantic + keyword) and multi-tenant isolation.

#### Chroma

- **Type:** Open-source, embeddable vector database (Python)
- **Architecture:** In-process library or client-server mode
- **Strengths:** Developer-friendly. Embeddable — runs in-process without a server. Free. MCP server available for agent integration. Good for prototyping.
- **Weaknesses:** Struggles above 1M vectors (180ms+ P95). Not recommended above 3 concurrent agents. Python-native — not ideal for non-Python stacks.
- **Best for:** Prototyping, small-scale applications, single-agent systems. The "SQLite of vector databases."

#### Milvus

- **Type:** Open-source, distributed vector database
- **Architecture:** Cloud-native, horizontally scalable, handles billions of vectors
- **Strengths:** Enterprise-grade scale. GPU-accelerated indexing. Mature ecosystem.
- **Weaknesses:** Heavy operational footprint (etcd, MinIO, Pulsar dependencies). Overkill for single-user applications.
- **Best for:** Large-scale enterprise deployments with dedicated infrastructure teams.

#### Summary: Vector Databases

| Database | Self-host | Embeddable | P95 latency (10M) | Cost (10M managed) | Best for |
|----------|-----------|------------|-------------------|--------------------|----|
| Pinecone | No | No | 45ms | $70/mo | Managed cloud |
| Qdrant | Yes | No | 22ms | $45/mo | Performance-critical production |
| Weaviate | Yes | No | 38–50ms | $65/mo | Hybrid search + multi-tenancy |
| Chroma | Yes | Yes | 180ms+ | Free | Prototyping, small scale |
| Milvus | Yes | No | ~30ms | Varies | Enterprise billions-scale |
| sqlite-vec | Yes | Yes | N/A (small scale) | Free | Embedded, local-first |
| DuckDB vss | Yes | Yes | N/A (small scale) | Free | Analytical + vector hybrid |

### Graph Databases

Graph databases store entities and relationships as nodes and edges. They answer: "how are things connected?" and enable multi-hop traversal queries that vector databases cannot express.

#### Neo4j

- **Type:** The dominant graph database. Open-source community edition + commercial enterprise.
- **Query language:** Cypher (declarative graph query language, now an open standard — openCypher)
- **Architecture:** Native graph storage with index-free adjacency. ACID transactions.
- **Strengths:** Most mature graph database. Largest ecosystem. Best tooling and visualization (Neo4j Browser, Bloom). Cypher is intuitive and powerful. Strong AI/ML integrations — Zep/Graphiti is built on Neo4j. Neo4j Labs has dedicated agent memory tools (`create-context-graph`, `neo4j-agent-memory`).
- **Weaknesses:** Heavy — requires a JVM process. Not embeddable. Community edition has clustering limitations. Performance: ~46,900ms P99 for complex multi-hop queries in some benchmarks (though this depends heavily on query and graph structure).
- **Deployment:** Server process (Docker, cloud, or bare metal). Neo4j AuraDB for managed cloud.
- **Best for:** Rich knowledge graphs where relationship traversal is the primary access pattern. Investigation workflows, compliance, entity resolution. The default choice when you need a "real" graph database.

#### FalkorDB

- **Type:** Ultra-fast, lightweight graph database. Open-source. Built on Redis architecture.
- **Query language:** Cypher-compatible (openCypher subset)
- **Architecture:** In-memory graph with Redis-based persistence. Multi-graph isolation.
- **Strengths:** Dramatically faster than Neo4j — P99 under 140ms vs. Neo4j's 46,900ms for comparable operations. Complex 7-hop queries in under 350ms. Multi-tenant by design (10K+ isolated graphs). Integrates with Mem0, Graphiti, and Cognee. Hybrid vector + graph search.
- **Weaknesses:** Requires a Redis-compatible server process. Smaller ecosystem than Neo4j. Cypher support is a subset, not full Neo4j feature parity. Newer — less battle-tested at enterprise scale.
- **Deployment:** Docker container or managed cloud.
- **Best for:** Performance-sensitive graph workloads. Multi-tenant agent systems. A lighter alternative to Neo4j when you need graph traversal but not Neo4j's full ecosystem.

#### SQLite (as a graph)

- **Type:** Not a graph database, but can model graphs using relational tables + recursive CTEs
- **Architecture:** Nodes table + edges table + `WITH RECURSIVE` queries for traversal
- **Strengths:** Zero infrastructure. Already in the stack. Works offline. Portable single file.
- **Weaknesses:** No native graph query language — you write recursive SQL. Performance degrades on deep traversals (5+ hops). No graph-specific optimizations (index-free adjacency, etc.). Verbose compared to Cypher.
- **Best for:** Simple entity-relationship models (2–3 hop depth) where adding a graph database is not justified. Bootstrapping a graph before committing to Neo4j or FalkorDB.

#### Summary: Graph Databases

| Database | Self-host | Embeddable | Query language | Multi-hop perf | Infrastructure |
|----------|-----------|------------|---------------|---------------|----------------|
| Neo4j | Yes | No | Cypher | Good (varies) | JVM server |
| FalkorDB | Yes | No | Cypher subset | Excellent (<140ms P99) | Redis server |
| SQLite | Yes | Yes | Recursive SQL | Adequate (2-3 hops) | Zero |

### Hybrid / Multi-Model Systems

#### Redis

- **Type:** In-memory data structure store. Now includes vector search (RediSearch) and graph capabilities natively in Redis 8+.
- **Architecture:** Key-value core with modules: RediSearch (vector + full-text), RedisGraph (deprecated, replaced by FalkorDB), RedisJSON
- **Agent memory features:** Redis released a dedicated **Agent Memory Server** (v0.15.1, March 2026) with:
  - Two-tier memory: working memory (session-scoped) + long-term memory (persistent)
  - Semantic search with metadata filtering
  - REST API, MCP server, and Python SDK
  - Multi-provider LLM support (OpenAI, Anthropic, Bedrock, Ollama)
  - Automatic memory extraction, deduplication, and contextual grounding
- **Strengths:** Extremely fast (in-memory). Unified platform for caching, vector search, session state, and pub/sub. Agent Memory Server is purpose-built for the use case.
- **Weaknesses:** Requires a running server. Memory-bound (dataset must fit in RAM or use Redis on Flash). Not embeddable. RedisGraph was deprecated in favor of FalkorDB — graph support requires FalkorDB as a separate component.
- **Best for:** Server-side agent architectures where you already run Redis. Real-time memory with sub-millisecond latency requirements. Not suitable for local-first CLI tools.

---

### Mem0

- **Architecture:** Dual-store — vector database + optional knowledge graph (graph is Pro tier only, $249/mo)
- **How it works:** An LLM extracts "important facts" from conversations, embeds them, stores in vector DB. Retrieval by semantic similarity.
- **Self-hostable:** Yes (Apache 2.0 open source for the vector tier)
- **Strengths:** Simple API, widely adopted, good documentation
- **Weaknesses:** Knowledge graph is paywalled. Vector-only tier can't do multi-hop reasoning. Depends on LLM calls for extraction (cost, latency).

### Zep (Graphiti)

- **Architecture:** Graph-first — temporal knowledge graph where time is a first-class dimension
- **How it works:** Conversations are decomposed into entities, relationships, and temporal attributes. Every edge gets validity windows and confidence levels.
- **Self-hostable:** Requires managing Graphiti + Neo4j (operational complexity)
- **Strengths:** Best temporal reasoning. Multi-hop queries. LOCOMO benchmark: 63.8% (vs. Mem0's 49.0%).
- **Weaknesses:** Heavy infrastructure (Neo4j). Not local-first.

### VEKTOR

- **Architecture:** 4-layer Associative Graph Memory (MAGMA) — semantic, temporal, causal, and entity sub-graphs
- **How it works:** Three-tier lifecycle: raw input → consolidated memory scenes → core identity blocks. Local-first using SQLite.
- **Self-hostable:** Yes — local-only by design
- **Strengths:** No API costs. Local embeddings. Rich graph structure.
- **Weaknesses:** Newer, less proven at scale.

### sqlite-memory

- **Architecture:** SQLite extension with hybrid vector + FTS5 search, markdown-aware chunking, local embeddings via llama.cpp
- **Self-hostable:** Yes — single SQLite file
- **Strengths:** True zero-infrastructure. Offline-first. Hybrid search.
- **Weaknesses:** Early stage. Limited community.

### Evaluation criteria for Oscar

| Criterion | Weight | Notes |
|-----------|--------|-------|
| Local-first / zero-infrastructure | High | Oscar is a CLI tool. Users don't run databases. |
| Cross-platform | High | macOS, Linux, Windows |
| No mandatory cloud dependency | High | Must work offline or with spotty connectivity |
| Multi-hop reasoning | Medium | Investigation cases involve entity relationships |
| Temporal awareness | Medium | "When did I last check this?" matters |
| Self-hostable | Required | Oscar is not a SaaS product |
| Binary size impact | Medium | Adding 200MB of embedding model matters |

Given these constraints, the most natural path for Oscar is extending the existing SQLite context-memory database with sqlite-vec for vector search, using API embeddings when connected and a small local model as fallback. This avoids new infrastructure dependencies and leverages what's already shipping.

---

## VII. Context Engineering Patterns

These are the practical techniques for managing what enters and exits the context window. They sit between the memory system and the model.

### 1. Compaction

Replace old conversation turns with a compressed summary. Claude's compaction API (beta, January 2026) does this server-side, generating a high-fidelity summary when input tokens exceed a threshold (default 150K). The pre-compaction messages are dropped, and the conversation continues from the summary.

**When to use:** Long sessions where the full history no longer fits. Compaction is lossy — details are discarded. Use it after reversible strategies (offloading, tool-result clearing) are exhausted.

### 2. Tool-Result Clearing

Remove the contents of old tool results while preserving the record that the call happened. The model knows "I read the file at path X" but doesn't carry the full file contents in context anymore.

**When to use:** After tool results have been processed and their content is no longer needed for immediate reasoning. Particularly valuable for large file reads, API responses, and search results.

**Key insight:** Tool results are *re-fetchable*. If the model needs the file again, it can re-read it. Conversation messages are not re-fetchable — they're the only record of what was said.

### 3. Structured Memory Files

Persist state to a file the model can read and write. Claude Code uses `CLAUDE.md` for project conventions, and a `memory.md` or `todo.md` for session state. The model writes key decisions and progress to the file, then reads it at the start of each turn.

**When to use:** For information that must survive compaction. If a decision is written to a memory file, it's safe even if the conversation history is compressed. Good for project-level knowledge that should persist across sessions.

### 4. Dynamic Context Injection

At the start of each turn, query the memory system (L3) and inject relevant results into the system prompt or as a synthetic "memory retrieval" message. The model sees a curated set of relevant memories, not the entire history.

**When to use:** Always, once you have a retrieval memory layer. This is how L3 reaches L1.

**Design considerations:**
- Set a token budget for injected context (e.g., 2K–4K tokens). Don't let retrieval flood the window.
- Include a preamble: "The following are relevant memories from previous sessions:" — so the model knows these are retrieved, not part of the current conversation.
- Rank by relevance and recency. Recent memories with high similarity to the current query go first.

### 5. Subagent Context Isolation

Delegate tasks to subagents that have their own context windows. The parent agent sends a task description; the subagent works in isolation; the parent receives a summary result. This achieves 90%+ context compression — the subagent's full reasoning trace stays in its own window.

**When to use:** Tasks that require deep investigation (file exploration, debugging, research) where the intermediate steps are not valuable to the parent.

---

## VIII. Building a Memory System: Implementation Sequence

If you're adding memory to an existing agent system (like Oscar), here's the incremental path from simplest to most sophisticated. Each level builds on the previous one.

### Level 0: Conversation history only (current state)

What most agents ship with. The full conversation history is in context. No persistence across sessions. Works fine for short sessions.

### Level 1: Session summary + structured memory file

Add a compaction/summarization step when context grows large. Write key decisions to a persistent file (`~/.config/opscanvas/oscar/memory.md`). Read it at session start.

**What you get:** Decisions survive compaction. Cross-session continuity for project-level knowledge. No new dependencies.

**What you don't get:** Semantic retrieval. The memory file is read in full every session — if it grows large, it becomes noise.

### Level 2: Case-based memory with FTS (Oscar's current context memory)

Structured records (cases, observations, evidence) stored in SQLite. Full-text search via FTS5. The agent can search its own investigation history by keyword.

**What you get:** Structured recall of past investigations. Keyword search. Persistence.

**What you don't get:** Semantic similarity search ("find cases similar to this one, even if the words are different"). Entity relationships. Temporal reasoning beyond timestamps.

### Level 3: Vector-augmented retrieval

Add embeddings to the existing SQLite database via sqlite-vec. Embed case summaries, observations, and conversation excerpts. At each turn, query the vector index with the current prompt and inject relevant results.

**What you get:** Semantic retrieval across sessions. "Have I seen something like this before?" even when the exact keywords differ. The tiered memory architecture described in §III.

**New dependencies:** sqlite-vec extension (loadable, cross-platform). Embedding model (API or local).

### Level 4: Entity/knowledge graph

Extract entities and relationships from conversations and store them as a graph (in SQLite, using tables for nodes and edges, or in a dedicated graph database). Enable multi-hop queries.

**What you get:** Structured world model. "Which accounts are connected to this VPC?" without needing to re-read every investigation. Graph-RAG capabilities.

**New dependencies:** Entity extraction pipeline (LLM-based or rule-based). Graph query interface.

### Level 5: Context graph with temporal reasoning

Extend the knowledge graph with temporal validity, provenance, confidence scores, and decision traces. Every fact carries metadata about when it was learned, how confident the agent is, and what investigation established it.

**What you get:** Decision governance. "Why did we conclude this was expected?" Stale-fact detection. Audit trail for autonomous agent decisions. The full context graph.

**Complexity:** Significant. Schema design, maintenance, and extraction quality all become critical. This is where Zep/Graphiti lives.

---

## IX. Anti-Patterns

| Anti-pattern | Why it fails | Do this instead |
|--------------|--------------|-----------------|
| **A bigger context window as the memory strategy** | Context rot and "Lost in the Middle" mean more raw history dilutes attention. Every token is paid for on every turn, and it all dies when the session ends. | Build tiered memory: retrieve the right ~2K tokens from L3 and inject them, instead of carrying 100K tokens of raw history (§I, §III). |
| **Relying on retrieval alone for critical context** | L3 retrieval is query-dependent. If the current prompt doesn't match, a key decision never reaches L1. | Keep an L2 session summary in context at all times as the safety net for this session's decisions. |
| **Flat vector search for relational questions** | Vector similarity can't express multi-hop traversals like "which accounts are connected to the VPC with the bad security group?" | Store entities and relationships in a knowledge graph, or use graph-RAG when questions span several hops (§IV). |
| **Unbounded episodic memory** | Raw episodes pile up, retrieval gets noisier, and stale entries compete with relevant ones. | Consolidate episodes into summaries over time, reinforce frequently accessed entries, and decay or archive stale ones to L4. |
| **Compacting first** | Compaction is lossy: once older turns are summarized, their details are gone. | Use reversible strategies first, such as tool-result clearing and offloading to files, and compact only after those are exhausted (§VII). |
| **Unbudgeted context injection** | Retrieval results can flood the window, and unlabeled memories get mistaken for the current conversation. | Cap injected memories (e.g., 2K-4K tokens), add a preamble marking them as retrieved, and rank by relevance and recency. |
| **No meta-memory** | The agent acts as if it has information it lacks, or ignores what it has, and confabulates. | Track what the agent knows, how fresh it is, and how confident it is, so it can state the limits of its knowledge. |
| **Adding server infrastructure to a local-first CLI** | Server-backed stores need a running process the user must set up, which breaks the zero-config, single-file requirement. | Extend the embedded SQLite database with sqlite-vec, and let DuckDB do only what it is good at: analytics (§V). |

---

## Check Your Understanding

Answer each question before opening its answer. Run `bun run learn -- quiz ai-engineering.agentic-memory-systems` to record how you did and schedule reviews.

1. [explain] Why doesn't a larger context window solve the memory problem?
   <details><summary>Answer</summary>

   A context window dies when the session ends, so it gives no persistence. Within a session, more tokens dilute the signal: models degrade as context grows (context rot) and underweight content in the middle. You also pay for every token on every turn, plus extra latency, so surgically retrieving the right 2K tokens beats carrying 100K tokens of raw history.
   </details>

2. [explain] If L3 retrieval memory already stores past decisions, why does the tiered architecture also keep an L2 session summary in context?
   <details><summary>Answer</summary>

   Retrieval is only as good as the query. If the current prompt doesn't surface the right keywords or semantic match, a critical decision stays in L3 and never reaches working memory. The L2 summary is always in context, so key decisions from this session survive even when retrieval misses them. The design rule is never to rely on retrieval alone for critical context.
   </details>

3. [apply] An agent is asked, "Which accounts are owned by the Platform Team and have roles assumed by GitHub Actions?" Its only memory is a vector store of investigation notes. Will it answer well, and what would you add?
   <details><summary>Answer</summary>

   Probably not. The question needs multi-hop traversal across entities and relationships (account → owner, account → role → assumer), which flat vector similarity can't express. A knowledge graph, or graph-RAG that combines graph traversal with vector search, fits this question. The graph's advantage grows with reasoning complexity: it adds little for single-hop lookups but helps on multi-hop, relational questions like this one.
   </details>

4. [apply] Twenty turns ago your agent read a 5,000-line file it has finished analyzing, and the context is filling up. Should you reach for compaction or tool-result clearing first?
   <details><summary>Answer</summary>

   Tool-result clearing. It removes the file contents while keeping the record that the read happened, and tool results can be re-fetched if the agent needs the file again. Compaction is lossy and summarizes away conversation details that can't be recovered, so the primer recommends it only after reversible strategies are exhausted.
   </details>

5. [misconception] A design doc says: "A context graph is just a bigger knowledge graph with more entities." What does this miss?
   <details><summary>Answer</summary>

   A context graph isn't about size. It adds dimensions on top of a knowledge graph: temporal validity (when a fact applies), provenance (who decided, from what evidence), confidence, and decision traces back to the investigations that established each fact. A knowledge graph answers "what is true?" A context graph answers "what is valid, authorized, and applicable right now?"
   </details>

6. [apply] Classify each of these stored items by memory type: (a) "On 3 March I traced the latency spike to a bad config deploy." (b) "The payments service runs in eu-west-1." (c) "For an incident summary, pull the alerts first, then the deploy log."
   <details><summary>Answer</summary>

   (a) is episodic memory: a time-stamped record of something the agent did. (b) is semantic memory: a relatively stable fact about the world, queryable by entity. (c) is procedural memory: a conditional, executable how-to, which in most systems today is authored as a skill rather than learned.
   </details>

7. [explain] Oscar already ships both SQLite and DuckDB. Why does the primer recommend SQLite for the memory layer?
   <details><summary>Answer</summary>

   The memory workload is read-heavy and dominated by point lookups, which SQLite's B-tree serves quickly. DuckDB is columnar and built for analytical scans, so single-entity retrieval is slower, and its vss extension is still experimental. Both allow only one writer at a time, but SQLite in WAL mode lets several processes read while one writes, whereas a DuckDB read-write process locks other processes out of the file. The recommendation is to use each database for what it is good at: SQLite for memory, DuckDB for cost analytics.
   </details>

8. [recall] What is meta-memory, and what failure does it prevent?
   <details><summary>Answer</summary>

   Meta-memory is the agent's awareness of its own memory state: what it knows, what it doesn't, and how stale or reliable that knowledge is. Without it, agents confabulate, acting as if they have information they lack or ignoring information they have. With it, the agent can express confidence about its own knowledge.
   </details>

---

## X. Key References

### Foundational

- **Tulving, Endel.** "Episodic and Semantic Memory." (1972). The original taxonomy that the field still uses.
- **Sumers et al.** "Cognitive Architectures for Language Agents." (2023). Maps cognitive science memory models onto LLM agent architectures.

### Agent Memory (2025–2026)

- **AgeMem.** "Agentic Memory: Learning Unified Long-Term and Short-Term Memory Management for LLM Agents." January 2026. [arxiv.org/abs/2601.01885](https://arxiv.org/abs/2601.01885). Treats memory operations as tool-based actions the agent can learn to use autonomously.
- **Memory for Autonomous LLM Agents.** "Mechanisms, Evaluation, and Emerging Frontiers." March 2026. [arxiv.org/abs/2603.07670](https://arxiv.org/abs/2603.07670). Comprehensive survey categorizing agent memory along temporal scope, representational substrate, and control policy. Identifies five mechanism families.
- **MEMORA.** "Harmonic Memory Representation for Agent Memory." February 2026. [arxiv.org/abs/2602.03315](https://arxiv.org/abs/2602.03315). Balances abstraction and specificity through cue anchors for multi-aspect retrieval.
- **FluxMem.** "Choosing How to Remember: Adaptive Memory Structures for LLM Agents." February 2026. [arxiv.org/abs/2602.14038](https://arxiv.org/abs/2602.14038). Agents choose among complementary memory structures based on interaction features.

### Graph Memory

- **AAIA.** "Graph-RAG: Combining Knowledge Graphs & Vector Search for Agentic Memory." 2026. [aaia.app/research/graph-rag-agent-memory](https://aaia.app/research/graph-rag-agent-memory). Benchmarks showing 165% improvement on multi-hop logic over vector-only RAG.
- **The Context Graph.** "Context Graph vs Knowledge Graph: Key Differences." 2026. [thecontextgraph.co/context-graph-vs-knowledge-graph](https://thecontextgraph.co/context-graph-vs-knowledge-graph). Defines the five additional dimensions context graphs add over knowledge graphs.

### Context Engineering

- **Anthropic.** "Context Engineering: Memory, Compaction, and Tool Clearing." 2026. [platform.claude.com/cookbook](https://platform.claude.com/cookbook/tool-use-context-engineering-context-engineering-tools). Production patterns for managing Claude agent context.
- **Anthropic.** "Compaction." 2026. [platform.claude.com/docs/build-with-claude/compaction](https://platform.claude.com/docs/en/build-with-claude/compaction). Server-side compaction API documentation.
- **Chroma.** Context rot research (2025). Finding that all 18 frontier models degrade as context increases — signal dilution, not window limits, is the constraint.

### Infrastructure — Embeddable / Local-First

- **DuckDB vss extension.** [duckdb.org/docs/extensions/vss](https://duckdb.org/docs/lts/core_extensions/vss). HNSW-based vector similarity search for DuckDB. Experimental.
- **sqlite-vec.** Vector similarity search extension for SQLite. [github.com/asg017/sqlite-vec](https://github.com/asg017/sqlite-vec).
- **sqlite-memory.** SQLite extension for AI agent persistent memory with hybrid vector + FTS5 search. [github.com/sqliteai/sqlite-memory](https://github.com/sqliteai/sqlite-memory).

### Infrastructure — Vector Databases

- **Pinecone.** [pinecone.io](https://www.pinecone.io). Fully managed serverless vector database. No self-hosting. 45ms P95 at 10M vectors.
- **Qdrant.** [qdrant.tech](https://qdrant.tech). Rust-powered, self-hostable. Fastest in 2026 benchmarks: 22ms P95 at 10M vectors. Native namespace isolation.
- **Weaviate.** [weaviate.io](https://weaviate.io). Hybrid vector + keyword search. Native multi-tenancy for 50+ agent systems.
- **Chroma.** [trychroma.com](https://www.trychroma.com). Embeddable Python vector database. Good for prototyping, struggles above 1M vectors.
- **Milvus.** [milvus.io](https://milvus.io). Enterprise-grade, handles billions of vectors. Heavy operational footprint.

### Infrastructure — Graph Databases

- **Neo4j.** [neo4j.com](https://neo4j.com). Dominant graph database. Cypher query language. Largest ecosystem. Neo4j Labs agent memory tools: `create-context-graph`, `neo4j-agent-memory`. Zep/Graphiti is built on Neo4j.
- **FalkorDB.** [falkordb.com](https://falkordb.com). Ultra-fast lightweight graph database (Redis architecture). P99 <140ms vs Neo4j's ~46,900ms. Cypher-compatible. Multi-tenant (10K+ graphs). Integrates with Mem0, Graphiti, Cognee.

### Infrastructure — Hybrid / Multi-Model

- **Redis.** [redis.io](https://redis.io). In-memory data store. Redis 8+ includes RediSearch (vector + FTS) natively. Dedicated Agent Memory Server (v0.15.1, March 2026) with two-tier memory, MCP server, multi-provider LLM support. [github.com/redis/agent-memory-server](https://github.com/redis/agent-memory-server).

### Memory Services

- **Mem0.** [mem0.ai](https://mem0.ai). Dual-store (vector + optional knowledge graph). Apache 2.0 open source for vector tier. Knowledge graph requires Pro tier ($249/mo).
- **Zep / Graphiti.** [getzep.com](https://www.getzep.com). Temporal knowledge graph engine built on Neo4j. LOCOMO benchmark leader (63.8% vs Mem0's 49.0%). Time as a first-class dimension.
- **VEKTOR.** [github.com/Vektor-Memory/Vektor-memory](https://github.com/Vektor-Memory/Vektor-memory). 4-layer associative graph memory. Local-first, SQLite-based.
- **FalkorDB + Mem0.** [github.com/FalkorDB/mem0-falkordb](https://github.com/FalkorDB/mem0-falkordb). Graph memory plugin for Mem0 using FalkorDB. One-line integration.

---

## XI. Glossary

| Term | Definition |
|------|-----------|
| **Working memory** | The content currently visible to the model in the context window — system prompt, conversation history, tool results |
| **Episodic memory** | Time-stamped records of specific events and interactions the agent experienced |
| **Semantic memory** | Stable facts, entities, and relationships — the agent's world model |
| **Procedural memory** | Learned procedures and workflows — how to perform tasks (skills, instructions) |
| **Meta-memory** | The agent's awareness of what it knows and doesn't know, including confidence and staleness |
| **Context rot** | Performance degradation as context window fills with tokens, even below the maximum limit |
| **Lost in the Middle** | The tendency of models to underweight content in the middle of long contexts |
| **Compaction** | Replacing older conversation turns with a compressed summary to free context space |
| **Knowledge graph** | A structured representation of entities and their relationships — answers "what is true?" |
| **Context graph** | A knowledge graph extended with temporal validity, provenance, confidence, and decision traces — answers "what is valid and applicable right now?" |
| **Graph-RAG** | Hybrid retrieval combining knowledge graph traversal with vector similarity search |
| **Embedding** | A fixed-dimensional vector representation of text, enabling similarity comparison via distance metrics |
| **HNSW** | Hierarchical Navigable Small Worlds — the dominant index structure for approximate nearest neighbor search in vector databases |
| **FTS5** | SQLite's full-text search engine — keyword-based retrieval, distinct from semantic/vector search |
| **Tiered memory** | Architecture with multiple memory layers (working, session, retrieval, archive) at different cost/speed tradeoffs |
| **Dynamic context injection** | Querying the memory system per-turn and inserting relevant results into the model's working context |
| **Tool-result clearing** | Removing old tool output contents from context while preserving the record that the call happened |
| **Cypher** | Declarative graph query language used by Neo4j and FalkorDB — the SQL equivalent for graph databases |
| **Index-free adjacency** | Graph storage optimization where each node directly references its neighbors, enabling O(1) traversal without index lookups |
| **Multi-tenancy** | Isolating data for different users/agents within a shared database instance |
| **Hybrid search** | Combining vector similarity search with keyword/BM25 search in a single query for better retrieval quality |
| **RAG** | Retrieval-Augmented Generation — querying external knowledge at inference time and injecting it into context |
