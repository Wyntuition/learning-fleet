---
type: lab
title: "Lab: RAG and Retrieval"
status: review
node: ai-engineering.rag-and-retrieval
written: 2026-04-06
reviews: []
---
# Lab: RAG and Retrieval

Hands-on supplement to [RAG and Retrieval](../rag-and-retrieval.md)

## Prerequisites

- **Python 3.11+** with `pip`
- **OpenAI API key** (`OPENAI_API_KEY` env var)
- **A markdown file to use as a knowledge base** — any doc with 2000+ words works; use one of the primers from this repo
- **~45 minutes**

```bash
pip install openai numpy rank-bm25 sqlite-vec
```

## Exercise 1: Minimal RAG Pipeline

**Goal:** Build end-to-end RAG — chunk, embed, store, retrieve, generate — in a single script.

Create `rag.py`:

```python
import os, struct, sqlite3, sys
import numpy as np
from openai import OpenAI
import sqlite_vec

client = OpenAI()
SOURCE = sys.argv[1] if len(sys.argv) > 1 else "../agentic-harness-engineering.md"

with open(SOURCE) as f:
    text = f.read()

# Fixed-size chunking
CHUNK_SIZE = 500
chunks = [text[i:i+CHUNK_SIZE] for i in range(0, len(text), CHUNK_SIZE)]
print(f"Chunked into {len(chunks)} pieces of ~{CHUNK_SIZE} chars each")

# Embed all chunks
all_vecs = []
for i in range(0, len(chunks), 50):
    batch = chunks[i:i+50]
    resp = client.embeddings.create(model="text-embedding-3-small", input=batch)
    all_vecs.extend([d.embedding for d in resp.data])

# Store in sqlite-vec
def serialize(vec):
    return struct.pack(f"{len(vec)}f", *vec)

db = sqlite3.connect(":memory:")
db.enable_load_extension(True)
sqlite_vec.load(db)
db.execute("CREATE VIRTUAL TABLE chunks USING vec0(embedding float[1536])")
for i, v in enumerate(all_vecs):
    db.execute("INSERT INTO chunks(rowid, embedding) VALUES (?, ?)", (i, serialize(v)))

# Retrieve
query = "How should tools be designed for agents?"
q_resp = client.embeddings.create(model="text-embedding-3-small", input=[query])
q_vec = q_resp.data[0].embedding

rows = db.execute(
    "SELECT rowid, distance FROM chunks WHERE embedding MATCH ? ORDER BY distance LIMIT 3",
    (serialize(q_vec),),
).fetchall()

context = "\n---\n".join(chunks[r[0]] for r in rows)
print(f"\nRetrieved {len(rows)} chunks for: '{query}'\n")

# Generate
completion = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[
        {"role": "system", "content": f"Answer using ONLY this context:\n\n{context}"},
        {"role": "user", "content": query},
    ],
)
print("=== Answer ===")
print(completion.choices[0].message.content)
```

```bash
python rag.py ../agentic-harness-engineering.md
```

**Expected output:** The script prints how many chunks were created, shows the retrieved chunks, and produces an answer grounded in the source document. If the answer includes info not in the context, that's a hallucination — a problem we'll address later.

**What happened:** You built the canonical RAG loop: split text into chunks, embed them, store vectors, retrieve the top-k most similar to the query, and pass them as context to the LLM for grounded generation.

## Exercise 2: Compare Chunking Strategies

**Goal:** See how different chunking methods affect which content gets retrieved.

Create `chunking.py`:

```python
import os, re, struct, sqlite3, sys
import numpy as np
from openai import OpenAI
import sqlite_vec

client = OpenAI()
SOURCE = sys.argv[1] if len(sys.argv) > 1 else "../agentic-harness-engineering.md"
with open(SOURCE) as f:
    text = f.read()

def chunk_fixed(text, size=500):
    return [text[i:i+size] for i in range(0, len(text), size)]

def chunk_recursive(text, size=500, overlap=50):
    separators = ["\n\n", "\n", ". ", " "]
    chunks = []
    start = 0
    while start < len(text):
        end = min(start + size, len(text))
        if end < len(text):
            for sep in separators:
                last = text[start:end].rfind(sep)
                if last > size // 2:
                    end = start + last + len(sep)
                    break
        chunks.append(text[start:end])
        start = end - overlap
    return chunks

def chunk_markdown(text):
    sections = re.split(r'\n(#{1,3} .+)', text)
    chunks, current = [], ""
    for part in sections:
        if re.match(r'^#{1,3} ', part):
            if current.strip():
                chunks.append(current.strip())
            current = part + "\n"
        else:
            current += part
    if current.strip():
        chunks.append(current.strip())
    return [c[:800] for c in chunks if len(c.strip()) > 50]

strategies = {
    "fixed-500": chunk_fixed(text),
    "recursive": chunk_recursive(text),
    "markdown-header": chunk_markdown(text),
}

query = "How should tools be designed for agents?"
q_resp = client.embeddings.create(model="text-embedding-3-small", input=[query])
q_vec = np.array(q_resp.data[0].embedding)

for name, chunks in strategies.items():
    vecs = []
    for i in range(0, len(chunks), 50):
        resp = client.embeddings.create(model="text-embedding-3-small", input=chunks[i:i+50])
        vecs.extend([np.array(d.embedding) for d in resp.data])

    mat = np.array(vecs)
    sims = mat @ q_vec / (np.linalg.norm(mat, axis=1) * np.linalg.norm(q_vec))
    top3 = np.argsort(-sims)[:3]

    print(f"\n=== {name} ({len(chunks)} chunks) ===")
    for idx in top3:
        preview = chunks[idx][:100].replace("\n", " ")
        print(f"  [{idx}] sim={sims[idx]:.4f}  {preview}...")
```

```bash
python chunking.py ../agentic-harness-engineering.md
```

**Expected output:** Each strategy produces a different number of chunks and retrieves different content. Markdown-header chunking typically retrieves more coherent sections because chunk boundaries align with topic boundaries.

**What happened:** Fixed-size chunking is simple but splits mid-sentence. Recursive splitting tries to break at natural boundaries. Markdown-aware chunking preserves document structure. The best strategy depends on your source format.

## Exercise 3: Hybrid Search with BM25

**Goal:** Combine sparse keyword search (BM25) with dense vector search using reciprocal rank fusion.

Create `hybrid.py`:

```python
import os, struct, sqlite3, sys
import numpy as np
from openai import OpenAI
from rank_bm25 import BM25Okapi
import sqlite_vec

client = OpenAI()
SOURCE = sys.argv[1] if len(sys.argv) > 1 else "../agentic-harness-engineering.md"
with open(SOURCE) as f:
    text = f.read()

chunks = [text[i:i+500] for i in range(0, len(text), 400)]
tokenized = [c.lower().split() for c in chunks]
bm25 = BM25Okapi(tokenized)

vecs = []
for i in range(0, len(chunks), 50):
    resp = client.embeddings.create(model="text-embedding-3-small", input=chunks[i:i+50])
    vecs.extend([np.array(d.embedding) for d in resp.data])
mat = np.array(vecs)

# Pick a query where a specific keyword matters
query = "OPENAI_API_KEY environment variable configuration"
q_resp = client.embeddings.create(model="text-embedding-3-small", input=[query])
q_vec = np.array(q_resp.data[0].embedding)

# Vector search
v_sims = mat @ q_vec / (np.linalg.norm(mat, axis=1) * np.linalg.norm(q_vec))
v_ranked = np.argsort(-v_sims)[:10]

# BM25 search
bm_scores = bm25.get_scores(query.lower().split())
bm_ranked = np.argsort(-bm_scores)[:10]

# Reciprocal Rank Fusion (k=60)
def rrf(rankings_list, k=60):
    scores = {}
    for rankings in rankings_list:
        for rank, idx in enumerate(rankings):
            scores[idx] = scores.get(idx, 0) + 1.0 / (k + rank + 1)
    return sorted(scores.items(), key=lambda x: -x[1])

hybrid = rrf([v_ranked, bm_ranked])[:5]

print(f"Query: {query}\n")
print("=== Vector only (top 3) ===")
for idx in v_ranked[:3]:
    print(f"  [{idx}] {chunks[idx][:80].replace(chr(10), ' ')}...")

print("\n=== BM25 only (top 3) ===")
for idx in bm_ranked[:3]:
    print(f"  [{idx}] {chunks[idx][:80].replace(chr(10), ' ')}...")

print("\n=== Hybrid RRF (top 3) ===")
for idx, score in hybrid[:3]:
    print(f"  [{idx}] rrf={score:.4f}  {chunks[idx][:80].replace(chr(10), ' ')}...")
```

```bash
python hybrid.py ../agentic-harness-engineering.md
```

**Expected output:** BM25 finds chunks containing the exact keyword "OPENAI_API_KEY". Vector search finds semantically related chunks about configuration. Hybrid RRF surfaces chunks that are both keyword-relevant and semantically relevant — typically the best results.

**What happened:** BM25 is a term-frequency algorithm that excels at exact-match recall. Vector search captures meaning but can miss specific terms. RRF merges both ranked lists by giving each result a score based on its rank position, without needing to normalize different score scales.

## Exercise 4: LLM Reranking

**Goal:** Use the LLM to rerank retrieved chunks before generation. Compare output quality.

Create `rerank.py`:

```python
import os, sys
import numpy as np
from openai import OpenAI

client = OpenAI()
SOURCE = sys.argv[1] if len(sys.argv) > 1 else "../agentic-harness-engineering.md"
with open(SOURCE) as f:
    text = f.read()

chunks = [text[i:i+500] for i in range(0, len(text), 400)]

vecs = []
for i in range(0, len(chunks), 50):
    resp = client.embeddings.create(model="text-embedding-3-small", input=chunks[i:i+50])
    vecs.extend([np.array(d.embedding) for d in resp.data])
mat = np.array(vecs)

query = "How should tools be designed for agents?"
q_resp = client.embeddings.create(model="text-embedding-3-small", input=[query])
q_vec = np.array(q_resp.data[0].embedding)
v_sims = mat @ q_vec / (np.linalg.norm(mat, axis=1) * np.linalg.norm(q_vec))
top6 = np.argsort(-v_sims)[:6]
candidates = [(int(idx), chunks[idx]) for idx in top6]

# LLM reranking
scores = []
for idx, chunk in candidates:
    resp = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content":
            f"Rate 1-10 how relevant this passage is to the query.\n"
            f"Query: {query}\nPassage: {chunk[:400]}\n"
            f"Reply with ONLY a number 1-10."}],
        max_tokens=3,
    )
    score = int("".join(c for c in resp.choices[0].message.content if c.isdigit()) or "0")
    scores.append((idx, score))

reranked = sorted(scores, key=lambda x: -x[1])

print(f"Query: {query}\n")
print("=== Before reranking (vector similarity order) ===")
for idx, chunk in candidates[:3]:
    print(f"  [{idx}] {chunk[:80].replace(chr(10), ' ')}...")

print("\n=== After LLM reranking ===")
for idx, score in reranked[:3]:
    print(f"  [{idx}] score={score}  {chunks[idx][:80].replace(chr(10), ' ')}...")

# Generate with reranked context
context = "\n---\n".join(chunks[idx] for idx, _ in reranked[:3])
answer = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[
        {"role": "system", "content": f"Answer using ONLY this context:\n\n{context}"},
        {"role": "user", "content": query},
    ],
)
print("\n=== Answer (reranked context) ===")
print(answer.choices[0].message.content)
```

```bash
python rerank.py ../agentic-harness-engineering.md
```

**Expected output:** The LLM assigns higher scores to chunks that directly address tool design, potentially reordering the vector-similarity ranking. The final answer should be more focused because the context contains higher-quality passages.

**What happened:** Vector similarity is a coarse relevance signal — it matches topic but not necessarily the specific question. LLM reranking applies deeper comprehension to re-sort candidates. The tradeoff is latency: one LLM call per candidate chunk.

## Exercise 5: Evaluate the Pipeline

**Goal:** Measure faithfulness and relevance on 5 test questions with known answers.

Create `eval_rag.py`:

```python
import os, sys
import numpy as np
from openai import OpenAI

client = OpenAI()
SOURCE = sys.argv[1] if len(sys.argv) > 1 else "../agentic-harness-engineering.md"
with open(SOURCE) as f:
    text = f.read()

chunks = [text[i:i+500] for i in range(0, len(text), 400)]
vecs = []
for i in range(0, len(chunks), 50):
    resp = client.embeddings.create(model="text-embedding-3-small", input=chunks[i:i+50])
    vecs.extend([np.array(d.embedding) for d in resp.data])
mat = np.array(vecs)

test_cases = [
    {"q": "What is the tool loop pattern?", "expected_keyword": "loop"},
    {"q": "How does error handling work in agent harnesses?", "expected_keyword": "error"},
    {"q": "What role does the system prompt play?", "expected_keyword": "system prompt"},
    {"q": "How are tool results passed back to the model?", "expected_keyword": "tool"},
    {"q": "What is structured output?", "expected_keyword": "structured"},
]

def rag_answer(query):
    q_resp = client.embeddings.create(model="text-embedding-3-small", input=[query])
    q_vec = np.array(q_resp.data[0].embedding)
    sims = mat @ q_vec / (np.linalg.norm(mat, axis=1) * np.linalg.norm(q_vec))
    top3 = np.argsort(-sims)[:3]
    context = "\n---\n".join(chunks[i] for i in top3)
    resp = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": f"Answer using ONLY this context:\n\n{context}"},
            {"role": "user", "content": query},
        ],
    )
    return resp.choices[0].message.content, context

print(f"{'#':<3} {'Faithful':<10} {'Relevant':<10} Question")
print("-" * 60)

for i, tc in enumerate(test_cases):
    answer, context = rag_answer(tc["q"])

    judge = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content":
            f"Evaluate this RAG output.\n\n"
            f"Question: {tc['q']}\n"
            f"Context provided:\n{context[:600]}\n\n"
            f"Answer generated:\n{answer}\n\n"
            f"1. FAITHFULNESS: Is the answer supported by the context? (yes/no)\n"
            f"2. RELEVANCE: Does the context contain info relevant to the question? (yes/no)\n"
            f"Reply in format: faithful=yes/no relevant=yes/no"}],
        max_tokens=20,
    )
    verdict = judge.choices[0].message.content.lower()
    faithful = "yes" in verdict.split("faithful=")[-1].split()[0] if "faithful=" in verdict else "?"
    relevant = "yes" in verdict.split("relevant=")[-1].split()[0] if "relevant=" in verdict else "?"

    print(f"{i+1:<3} {str(faithful):<10} {str(relevant):<10} {tc['q']}")

print("\nDone. Review any 'False' entries — they indicate retrieval or generation failures.")
```

```bash
python eval_rag.py ../agentic-harness-engineering.md
```

**Expected output:** A table showing each question with faithful/relevant verdicts. Most should be `True/True`. Any `False` for faithfulness means the LLM hallucinated beyond the context. Any `False` for relevance means retrieval missed the right chunks.

**What happened:** You implemented LLM-as-judge evaluation — the same model family grades its own RAG pipeline. This is a lightweight proxy for human evaluation. In production you'd use a stronger judge model and more test cases.

## What to Try Next

- **Parent-document retrieval:** Store small chunks for search but retrieve the full parent section for context. Compare answer quality vs the basic pipeline.
- **Query transformation:** Before retrieval, use the LLM to rewrite the user query into a better search query. Test on ambiguous questions.
- **Streaming RAG:** Modify Exercise 1 to stream the LLM response token-by-token using `stream=True`. Measure time-to-first-token.
