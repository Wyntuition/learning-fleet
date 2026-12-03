---
type: lab
title: "Lab: Embeddings Engineering"
status: review
node: ai-engineering.embeddings-engineering
written: 2026-04-06
reviews: []
---
# Lab: Embeddings Engineering

Hands-on supplement to [Embeddings Engineering](../embeddings-engineering.md)

## Prerequisites

- **Python 3.11+** with `pip`
- **Bun or Node.js** (for sqlite-vec)
- **OpenAI API key** (`OPENAI_API_KEY` env var) — or **Ollama** installed locally for free/offline use
- **~30 minutes**

```bash
pip install openai numpy sqlite-vec
# For local/free alternative:
# curl -fsSL https://ollama.com/install.sh | sh
# ollama pull nomic-embed-text
```

## Exercise 1: Generate Embeddings

**Goal:** Produce vector embeddings for 10 sentences and inspect their shape.

Create `embed.py`:

```python
import os, json
from openai import OpenAI

client = OpenAI()

sentences = [
    "Kubernetes pods can be scheduled across multiple nodes.",
    "The cat sat on the warm windowsill.",
    "Container orchestration simplifies deployment at scale.",
    "She baked a chocolate cake for the party.",
    "Helm charts package Kubernetes manifests together.",
    "The dog chased squirrels in the backyard.",
    "Terraform manages infrastructure as code.",
    "He read a novel by the fireplace.",
    "Load balancers distribute traffic across healthy targets.",
    "The children played soccer in the park.",
]

resp = client.embeddings.create(model="text-embedding-3-small", input=sentences)

for i, item in enumerate(resp.data):
    vec = item.embedding
    print(f"[{i}] dims={len(vec)}  first_5={vec[:5]}")
```

```bash
python embed.py
```

**Expected output:** Each line shows `dims=1536` and five float values near zero (±0.05). All vectors share the same dimensionality — that's the fixed output size of `text-embedding-3-small`.

**What happened:** The API tokenized each sentence, ran it through the model's transformer layers, and returned a normalized 1536-dimensional vector that captures the sentence's semantic meaning.

## Exercise 2: Cosine Similarity

**Goal:** Show that semantically related sentences cluster together in embedding space.

Create `similarity.py`:

```python
import os, json
import numpy as np
from openai import OpenAI

client = OpenAI()

pairs = [
    ("Kubernetes pods can be scheduled across multiple nodes.",
     "Container orchestration simplifies deployment at scale."),
    ("The cat sat on the warm windowsill.",
     "The dog chased squirrels in the backyard."),
    ("Kubernetes pods can be scheduled across multiple nodes.",
     "She baked a chocolate cake for the party."),
]

def cosine_sim(a, b):
    a, b = np.array(a), np.array(b)
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))

for s1, s2 in pairs:
    resp = client.embeddings.create(model="text-embedding-3-small", input=[s1, s2])
    v1, v2 = resp.data[0].embedding, resp.data[1].embedding
    sim = cosine_sim(v1, v2)
    print(f"sim={sim:.4f}")
    print(f"  A: {s1[:60]}")
    print(f"  B: {s2[:60]}\n")
```

```bash
python similarity.py
```

**Expected output:** The infra-infra pair scores ~0.75+, animals pair ~0.55+, and infra-baking pair ~0.15-0.30. Semantic relatedness maps directly to cosine similarity.

**What happened:** Cosine similarity measures the angle between two vectors. Vectors for related concepts point in similar directions regardless of surface-level word overlap.

## Exercise 3: Matryoshka Truncation

**Goal:** Demonstrate that truncating embeddings to fewer dimensions preserves relative similarity rankings.

Create `matryoshka.py`:

```python
import os
import numpy as np
from openai import OpenAI

client = OpenAI()

sentences = [
    "Kubernetes manages container workloads.",
    "Docker containers package applications.",
    "The cat slept on the couch.",
    "Helm charts define K8s deployments.",
    "She painted a landscape in watercolors.",
]

resp = client.embeddings.create(model="text-embedding-3-small", input=sentences)
full_vecs = [np.array(d.embedding) for d in resp.data]

def cosine_sim(a, b):
    return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))

def rank_similarities(vecs, query_idx=0):
    sims = []
    for i, v in enumerate(vecs):
        if i == query_idx:
            continue
        sims.append((i, cosine_sim(vecs[query_idx], v)))
    return sorted(sims, key=lambda x: -x[1])

print("=== Full 1536-dim rankings (query: sentence 0) ===")
for idx, sim in rank_similarities(full_vecs):
    print(f"  [{idx}] {sim:.4f}  {sentences[idx][:50]}")

trunc_vecs = [v[:256] / np.linalg.norm(v[:256]) for v in full_vecs]

print("\n=== Truncated 256-dim rankings ===")
for idx, sim in rank_similarities(trunc_vecs):
    print(f"  [{idx}] {sim:.4f}  {sentences[idx][:50]}")
```

```bash
python matryoshka.py
```

**Expected output:** The top-ranked results should be the same in both lists (K8s/Docker/Helm cluster together, cat/painting stay at the bottom). Exact scores differ but rankings hold.

**What happened:** OpenAI's `text-embedding-3-small` is trained with Matryoshka Representation Learning. The most important semantic information is packed into the first dimensions, so you can truncate for cheaper storage without losing ranking quality.

## Exercise 4: Vector Search with sqlite-vec

**Goal:** Store embeddings in sqlite-vec and run nearest-neighbor queries.

Create `vec_search.py`:

```python
import os, struct, sqlite3
import numpy as np
from openai import OpenAI
import sqlite_vec

client = OpenAI()

sentences = [
    "Kubernetes pods run on worker nodes.",
    "Terraform provisions cloud infrastructure.",
    "The cat napped on the sunny porch.",
    "Load balancers route HTTP traffic.",
    "She grew tomatoes in the garden.",
    "Helm charts simplify K8s deployments.",
    "The dog fetched the tennis ball.",
    "CI/CD pipelines automate software delivery.",
    "He brewed coffee every morning.",
    "Service meshes handle east-west traffic.",
]

resp = client.embeddings.create(model="text-embedding-3-small", input=sentences)
vecs = [d.embedding for d in resp.data]

def serialize(vec):
    return struct.pack(f"{len(vec)}f", *vec)

db = sqlite3.connect(":memory:")
db.enable_load_extension(True)
sqlite_vec.load(db)

db.execute("CREATE VIRTUAL TABLE docs USING vec0(embedding float[1536])")
for i, v in enumerate(vecs):
    db.execute("INSERT INTO docs(rowid, embedding) VALUES (?, ?)", (i, serialize(v)))

query = "How do I deploy containers?"
q_resp = client.embeddings.create(model="text-embedding-3-small", input=[query])
q_vec = q_resp.data[0].embedding

rows = db.execute(
    "SELECT rowid, distance FROM docs WHERE embedding MATCH ? ORDER BY distance LIMIT 3",
    (serialize(q_vec),),
).fetchall()

print(f"Query: {query}\n")
for rowid, dist in rows:
    print(f"  [{rowid}] dist={dist:.4f}  {sentences[rowid]}")
```

```bash
python vec_search.py
```

**Expected output:** The top-3 results are infra-related sentences (K8s, Helm, CI/CD). The `distance` values are low for relevant results. sqlite-vec uses exact search over the full vectors — same results as brute-force cosine but through SQL.

**What happened:** sqlite-vec stores vectors as binary blobs in SQLite virtual tables and supports `MATCH` queries that compute L2 distance. For small datasets this is exact search; no index approximation involved.

## Exercise 5: Benchmark Brute-Force vs Indexed Search

**Goal:** Embed 100 documents, compare search latency between brute-force numpy and sqlite-vec.

Create `benchmark.py`:

```python
import os, time, struct, sqlite3
import numpy as np
from openai import OpenAI
import sqlite_vec

client = OpenAI()

docs = [f"Document {i}: " + ["Kubernetes", "Terraform", "Docker", "CI/CD",
    "Monitoring", "Networking", "Security", "Storage", "DNS", "Logging"][i % 10]
    + f" topic content paragraph {i}." for i in range(100)]

# Embed in batches of 50
all_vecs = []
for batch_start in range(0, len(docs), 50):
    batch = docs[batch_start:batch_start+50]
    resp = client.embeddings.create(model="text-embedding-3-small", input=batch)
    all_vecs.extend([d.embedding for d in resp.data])

q_resp = client.embeddings.create(model="text-embedding-3-small", input=["container orchestration"])
q_vec = np.array(q_resp.data[0].embedding)

# Brute-force cosine
mat = np.array(all_vecs)
t0 = time.perf_counter_ns()
for _ in range(1000):
    sims = mat @ q_vec / (np.linalg.norm(mat, axis=1) * np.linalg.norm(q_vec))
    top3_bf = np.argsort(-sims)[:3]
bf_ns = (time.perf_counter_ns() - t0) / 1000
print(f"Brute-force: {bf_ns/1000:.1f} µs/query (avg over 1000 runs)")
print(f"  Top 3: {[docs[i][:40] for i in top3_bf]}")

# sqlite-vec
def serialize(vec):
    return struct.pack(f"{len(vec)}f", *vec)

db = sqlite3.connect(":memory:")
db.enable_load_extension(True)
sqlite_vec.load(db)
db.execute("CREATE VIRTUAL TABLE docs USING vec0(embedding float[1536])")
for i, v in enumerate(all_vecs):
    db.execute("INSERT INTO docs(rowid, embedding) VALUES (?, ?)", (i, serialize(v)))

t0 = time.perf_counter_ns()
for _ in range(1000):
    rows = db.execute(
        "SELECT rowid, distance FROM docs WHERE embedding MATCH ? ORDER BY distance LIMIT 3",
        (serialize(q_vec.tolist()),),
    ).fetchall()
sv_ns = (time.perf_counter_ns() - t0) / 1000
print(f"\nsqlite-vec:  {sv_ns/1000:.1f} µs/query (avg over 1000 runs)")
print(f"  Top 3: {[docs[r[0]][:40] for r in rows]}")
print(f"\nSpeedup: {bf_ns/sv_ns:.1f}x")
```

```bash
python benchmark.py
```

**Expected output:** Both return the same top-3 documents. At 100 docs, brute-force numpy is often faster than sqlite-vec due to low overhead. The crossover where sqlite-vec wins typically happens at 10k+ documents — the point is seeing how both approaches produce identical results at small scale.

**What happened:** You measured the per-query cost of linear scan (numpy) vs SQLite virtual table scan. In production, sqlite-vec scales better because it avoids loading all vectors into memory and supports disk-backed storage.

## What to Try Next

- **Swap to Ollama:** Replace OpenAI calls with `ollama.embed(model="nomic-embed-text", input=...)` — compare dimensions (768) and similarity quality.
- **Multi-tenancy:** Add a `tenant_id` column to the sqlite-vec table, filter queries by tenant, and benchmark the overhead of metadata filtering.
- **Quantization:** Convert float32 embeddings to int8 using `np.clip(np.round(v * 127), -128, 127).astype(np.int8)`. Compare storage size and similarity ranking accuracy.
