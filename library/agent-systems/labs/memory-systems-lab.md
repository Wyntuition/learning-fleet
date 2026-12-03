---
type: lab
title: "Lab: Agentic Memory Systems"
status: review
node: ai-engineering.agentic-memory-systems
written: 2026-04-06
reviews: []
---
# Lab: Agentic Memory Systems

Hands-on supplement to [Agentic Memory Systems](../agentic-memory-systems.md)

## Prerequisites

- **Bun** ≥ 1.2, **Python** ≥ 3.10 (Ex 3), `OPENAI_API_KEY` — **Time:** 60–75 min

```bash
mkdir memory-lab && cd memory-lab && bun init -y
bun add ai @ai-sdk/openai better-sqlite3 zod && bun add -d @types/better-sqlite3
```

---

## Exercise 1 — Episodic Memory Store

**Goal:** Store and retrieve agent interactions in SQLite by timestamp and metadata.

Create `episodic.ts`:

```typescript
import Database from "better-sqlite3";
const db = new Database("memory.db");
db.exec(`CREATE TABLE IF NOT EXISTS episodic (
  id INTEGER PRIMARY KEY AUTOINCREMENT, timestamp TEXT DEFAULT (datetime('now')),
  role TEXT NOT NULL, content TEXT NOT NULL, session_id TEXT NOT NULL, metadata TEXT)`);

const ins = db.prepare("INSERT INTO episodic (role,content,session_id,metadata) VALUES (?,?,?,?)");
db.transaction(() => {
  ins.run("user","What services are running in us-east-1?","s1",'{"intent":"query"}');
  ins.run("assistant","Found 12 services: 3 ECS, 5 Lambda, 4 RDS.","s1",'{"tools":["ecs_list","lambda_list"]}');
  ins.run("user","Which RDS instances use outdated engines?","s1",'{"intent":"query"}');
  ins.run("assistant","2/4 run PostgreSQL 13 (EOL Nov 2025). Upgrade to 16.","s1",'{"finding":"outdated-rds"}');
  ins.run("user","Create a ticket to upgrade them.","s1",'{"intent":"action"}');
  ins.run("assistant","Created JIRA ticket OPS-1234.","s1",'{"tools":["jira_create"]}');
})();

console.log("=== Recent (last 3) ===");
for (const r of db.prepare("SELECT timestamp,role,content FROM episodic ORDER BY id DESC LIMIT 3").all() as any[])
  console.log(`  [${r.timestamp}] ${r.role}: ${r.content}`);
console.log("\n=== With tool calls ===");
for (const r of db.prepare("SELECT content,metadata FROM episodic WHERE json_extract(metadata,'$.tools') IS NOT NULL").all() as any[])
  console.log(`  ${r.content} | tools: ${JSON.parse(r.metadata).tools}`);
```

Run: `bun run episodic.ts`

**Look for:** Recency queries and metadata filtering via `json_extract` — the agent's raw interaction log without vector search.

---

## Exercise 2 — Semantic Memory (Entity-Relationship Graph)

**Goal:** Build an entity graph in SQLite and answer multi-hop queries with JOINs.

Create `semantic.ts`:

```typescript
import Database from "better-sqlite3";
const db = new Database("memory.db");
db.exec(`CREATE TABLE IF NOT EXISTS entities (id INTEGER PRIMARY KEY, name TEXT UNIQUE, type TEXT);
  CREATE TABLE IF NOT EXISTS rels (id INTEGER PRIMARY KEY, src INTEGER, tgt INTEGER, rel TEXT)`);

const ent = db.prepare("INSERT OR IGNORE INTO entities (name,type) VALUES (?,?)");
const rel = db.prepare(`INSERT INTO rels (src,tgt,rel) VALUES (
  (SELECT id FROM entities WHERE name=?),(SELECT id FROM entities WHERE name=?),?)`);
db.transaction(() => {
  ent.run("orders-api","service"); ent.run("users-api","service"); ent.run("payments-api","service");
  ent.run("orders-db","database"); ent.run("users-db","database"); ent.run("us-east-1","region");
  rel.run("orders-api","orders-db","depends_on"); rel.run("orders-api","users-api","calls");
  rel.run("payments-api","orders-db","depends_on"); rel.run("users-api","users-db","depends_on");
  rel.run("orders-db","us-east-1","located_in"); rel.run("users-db","us-east-1","located_in");
})();

console.log("=== Services depending on databases in us-east-1 ===");
for (const r of db.prepare(`SELECT s.name svc, d.name db FROM entities s
  JOIN rels r1 ON s.id=r1.src AND r1.rel='depends_on' JOIN entities d ON r1.tgt=d.id AND d.type='database'
  JOIN rels r2 ON d.id=r2.src AND r2.rel='located_in' JOIN entities reg ON r2.tgt=reg.id AND reg.name='us-east-1'
`).all() as any[]) console.log(`  ${r.svc} → ${r.db}`);
console.log("\n=== orders-api dependencies ===");
for (const r of db.prepare(`SELECT t.name,t.type,r.rel FROM rels r
  JOIN entities t ON r.tgt=t.id WHERE r.src=(SELECT id FROM entities WHERE name='orders-api')
`).all() as any[]) console.log(`  ${r.rel} → ${r.name} (${r.type})`);
```

Run: `bun run semantic.ts`

**Look for:** Multi-hop JOIN returns `orders-api→orders-db`, `payments-api→orders-db`. This is how an agent knows infrastructure topology without re-querying.

---

## Exercise 3 — Vector Search with sqlite-vec

**Goal:** Add embedding-based similarity search to episodic memory.

```bash
pip install sqlite-vec && bun add sqlite-vec
```

Create `vector-search.ts`:

```typescript
import Database from "better-sqlite3";
import * as sqliteVec from "sqlite-vec";
import { embedMany, embed } from "ai";
import { openai } from "@ai-sdk/openai";

const db = new Database("vector-memory.db");
sqliteVec.load(db);
db.exec(`CREATE TABLE IF NOT EXISTS memories (id INTEGER PRIMARY KEY, content TEXT);
  CREATE VIRTUAL TABLE IF NOT EXISTS mem_vec USING vec0(id INTEGER PRIMARY KEY, emb float[1536])`);

const texts = [
  "Deployed orders-api v2.4.1. Health checks passed.",
  "RDS orders-db CPU spiked to 87% during peak.",
  "502 errors on checkout — orders-api OOM killed.",
  "Scaled orders-api 3→5 replicas for Black Friday.",
  "Index on orders.customer_id — query time dropped 60%.",
  "Security audit: 2 critical IAM findings, remediated.",
];
const { embeddings } = await embedMany({ model: openai.embedding("text-embedding-3-small"), values: texts });
db.transaction(() => {
  const im = db.prepare("INSERT INTO memories (content) VALUES (?)");
  const iv = db.prepare("INSERT INTO mem_vec (id,emb) VALUES (?,?)");
  for (let i = 0; i < texts.length; i++) { const r = im.run(texts[i]); iv.run(r.lastInsertRowid, new Float32Array(embeddings[i])); }
})();

for (const q of ["database performance issues", "security problems", "deployment activity"]) {
  const { embedding } = await embed({ model: openai.embedding("text-embedding-3-small"), value: q });
  const hits = db.prepare(`SELECT m.content, v.distance FROM mem_vec v
    JOIN memories m ON m.id=v.id WHERE emb MATCH ? AND k=2 ORDER BY distance`).all(new Float32Array(embedding));
  console.log(`"${q}":`);
  for (const h of hits as any[]) console.log(`  [${h.distance.toFixed(3)}] ${h.content}`);
}
```

Run: `bun run vector-search.ts`

**Look for:** Each query returns the 2 most similar memories by meaning, not keywords. sqlite-vec runs fully local — no vector DB needed.

---

## Exercise 4 — Working Memory Manager

**Goal:** Track context window usage and compact when it fills past 70%.

Create `working-memory.ts`:

```typescript
import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";

const MAX = 8000, THRESHOLD = 0.7;
type Msg = { role: "user"|"assistant"|"system"; content: string; tokens: number };
const wm: Msg[] = [], archive: string[] = [];
let total = 0;
const add = (role: Msg["role"], content: string) => { const t = Math.ceil(content.length/4); wm.push({role,content,tokens:t}); total+=t; };
const usage = () => total / MAX;
const compact = () => {
  const n = Math.floor(wm.length / 2), old = wm.splice(0, n);
  archive.push(old.map(m=>`[${m.role}] ${m.content.slice(0,80)}`).join("\n"));
  total = wm.reduce((s,m)=>s+m.tokens, 0); return n;
};

add("system", "You are an infrastructure assistant. Answer concisely.");
for (const q of ["List all EC2 instances in us-east-1.", "Which use outdated instance types?",
  "Cost savings if we upgrade?", "Migration plan grouped by team.", "Add monitoring alerts during migration."]) {
  add("user", q);
  process.stdout.write(`[${(usage()*100).toFixed(1)}% | ${wm.length} msgs] `);
  if (usage() > THRESHOLD) { const n = compact(); process.stdout.write(`⚡compact(-${n}) → ${(usage()*100).toFixed(1)}% `); }
  const r = await generateText({ model: openai("gpt-4.1-mini"), messages: wm.map(m=>({role:m.role,content:m.content})) });
  add("assistant", r.text.slice(0, 200));
  console.log(r.text.slice(0, 60));
}
console.log(`\nFinal: ${wm.length} msgs, ${archive.length} archive entries`);
```

Run: `bun run working-memory.ts`

**Look for:** Usage climbs each turn, then compaction fires — oldest messages move to archive, usage drops. Working memory is limited-capacity and actively managed.

---

## Exercise 5 — Memory Consolidation

**Goal:** Compress raw episodic memories into themed summaries with an LLM.

Create `consolidation.ts`:

```typescript
import { generateObject } from "ai";
import { openai } from "@ai-sdk/openai";
import { z } from "zod";

const raw = [
  "03-10: Deployed orders-api v2.4.1 to staging. Health checks passed.",
  "03-10: Load test P99 340ms, up from 280ms in v2.4.0.",
  "03-11: Found N+1 query in order history. Fixed with eager loading.",
  "03-11: Re-ran load test. P99 dropped to 250ms.",
  "03-12: Deployed v2.4.1 to prod. Canary 10%, clean 2h, promoted 100%.",
  "03-13: Slow checkout — payments-api timeout. Bumped 5s→10s temp fix.",
  "03-14: Payments fix deployed. Reverted timeout. Weekly: 0.02% errors, P99 245ms.",
];
const schema = z.object({ summaries: z.array(z.object({
  title: z.string(), content: z.string(), dates: z.array(z.string()), metrics: z.record(z.string()).optional(),
}))});
const r = await generateObject({ model: openai("gpt-4.1-mini"), schema,
  prompt: `Consolidate into 2-3 summaries. Preserve numbers/versions/dates.\n\n${raw.map((m,i)=>`${i+1}. ${m}`).join("\n")}`,
});
for (const s of r.object.summaries)
  console.log(`📋 ${s.title}\n   ${s.content}\n   Dates: ${s.dates.join(", ")}${s.metrics?` | ${JSON.stringify(s.metrics)}`:""}\n`);
console.log(`Compression: ${Math.round(r.object.summaries.map(s=>s.content).join(" ").length / raw.join(" ").length * 100)}% of original`);
```

Run: `bun run consolidation.ts`

**Look for:** 7 memories → 2–3 themed summaries with key metrics preserved, 50–70% size reduction. Run consolidation end-of-session or nightly.

---

## What to Try Next

1. **Decay + relevance** — rank by `recency × similarity` where recency decays exponentially.
2. **Full pipeline** — working memory (Ex 4) → episodic store (Ex 1) → vector index (Ex 3) → consolidation (Ex 5).
3. **Cross-session** — persist SQLite between runs, inject prior-session memories into the system prompt.
