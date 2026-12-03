---
type: lab
title: "Lab: Model Selection and Routing"
status: review
node: ai-engineering.model-selection-and-routing
written: 2026-04-06
reviews: []
---
# Lab: Model Selection and Routing

Hands-on supplement to [Model Selection and Routing](../model-selection-and-routing.md)

## Prerequisites

- **Bun** ≥ 1.2 — `curl -fsSL https://bun.sh/install | bash`
- **API keys** — `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `GOOGLE_GENERATIVE_AI_API_KEY` (need at least two for Ex 1–4)
- **Ollama** (Ex 5 only) — `curl -fsSL https://ollama.com/install.sh | sh && ollama pull qwen3:4b`
- **Time** — 45–60 min

```bash
mkdir model-lab && cd model-lab && bun init -y
bun add ai @ai-sdk/openai @ai-sdk/anthropic @ai-sdk/google ollama-ai-provider
```

---

## Exercise 1 — Multi-Model Comparison

**Goal:** Call three models with the same prompt — compare quality, latency, tokens.

Create `compare.ts`:

```typescript
import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";
import { anthropic } from "@ai-sdk/anthropic";
import { google } from "@ai-sdk/google";

const models = [
  { label: "GPT-4.1-mini",   model: openai("gpt-4.1-mini") },
  { label: "Claude Sonnet",   model: anthropic("claude-sonnet-4-20250514") },
  { label: "Gemini Flash",    model: google("gemini-2.0-flash") },
];
const prompt = "Explain the CAP theorem in exactly 3 bullet points, one sentence each.";

console.log("Model".padEnd(18), "ms".padEnd(8), "Tokens".padEnd(8), "Response");
for (const { label, model } of models) {
  const t0 = performance.now();
  const r = await generateText({ model, prompt });
  const ms = Math.round(performance.now() - t0);
  const tok = (r.usage.promptTokens ?? 0) + (r.usage.completionTokens ?? 0);
  console.log(label.padEnd(18), `${ms}`.padEnd(8), `${tok}`.padEnd(8), r.text.replace(/\n/g, " ").slice(0, 70));
}
```

Run: `bun run compare.ts`

**Look for:** Flash models are 2–5× faster. Quality differences show up in instruction following (exactly 3 bullets, exactly 1 sentence each). The AI SDK's provider abstraction lets you swap models in one line.

---

## Exercise 2 — Simple Model Router

**Goal:** Route to cheap or expensive model based on input complexity.

Create `router.ts`:

```typescript
import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";

function classify(input: string): "simple" | "complex" {
  const signals = [input.length > 200, /step by step|compare|analyze/i.test(input), (input.match(/\?/g) || []).length > 1];
  return signals.filter(Boolean).length >= 2 ? "complex" : "simple";
}

const queries = [
  "What is Kubernetes?",
  "Compare service mesh vs API gateway for east-west traffic in multi-cluster K8s. Analyze latency and security step by step.",
  "What port does Redis use?",
  "Compare REST, NATS, and gRPC for a latency-sensitive trading system. Analyze tradeoffs step by step.",
];

for (const q of queries) {
  const c = classify(q);
  const model = c === "simple" ? openai("gpt-4.1-nano") : openai("gpt-4.1-mini");
  const cost = c === "simple" ? "$0.10/M" : "$0.40/M";
  const t0 = performance.now();
  await generateText({ model, prompt: q });
  console.log(`[${c.padEnd(7)}] ${cost.padEnd(8)} ${Math.round(performance.now() - t0)}ms | ${q.slice(0, 60)}`);
}
```

Run: `bun run router.ts`

**Look for:** Simple questions route to nano (cheaper, faster), complex to mini. Most real traffic is simple — a heuristic router alone can cut costs 50%+. Production routers use model-based classifiers or embedding similarity.

---

## Exercise 3 — Fallback Chain

**Goal:** Try a primary model; fall back on failure or timeout.

Create `fallback.ts`:

```typescript
import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";
import { anthropic } from "@ai-sdk/anthropic";

const chain = [
  { model: openai("gpt-4.1-mini"), label: "GPT-4.1-mini" },
  { model: anthropic("claude-sonnet-4-20250514"), label: "Claude Sonnet" },
] as const;

async function withFallback(prompt: string) {
  for (let i = 0; i < chain.length; i++) {
    try {
      console.log(`  Trying ${chain[i].label}...`);
      const r = await generateText({ model: chain[i].model, prompt, abortSignal: AbortSignal.timeout(10_000) });
      return { text: r.text, model: chain[i].label, attempt: i + 1 };
    } catch (e) {
      console.log(`  ✗ ${chain[i].label}: ${(e as Error).message.slice(0, 50)}`);
      if (i === chain.length - 1) throw e;
    }
  }
  throw new Error("unreachable");
}

const r = await withFallback("What are the three laws of thermodynamics? One sentence each.");
console.log(`\nUsed: ${r.model} (attempt ${r.attempt})\n${r.text.slice(0, 200)}`);
```

Run: `bun run fallback.ts` — to test failover, temporarily set an invalid `OPENAI_API_KEY`.

**Look for:** Primary succeeds normally. On failure the fallback picks up transparently. Layer them: fast → capable → self-hosted for production resilience.

---

## Exercise 4 — Prompt Caching

**Goal:** Observe cached vs uncached token costs with a large system prompt.

Create `caching.ts`:

```typescript
import { generateText } from "ai";
import { anthropic } from "@ai-sdk/anthropic";

const systemPrompt = `You are a cloud infrastructure analyst.\n<kb>\n${
  Array.from({ length: 80 }, (_, i) => `<s id="${i}">Service ${i}: managed infra for workload ${i}, integrates IAM/CloudWatch, supports VPC endpoints.</s>`).join("\n")
}\n</kb>\nAnswer from the knowledge base only. Be concise.`;

console.log(`System prompt: ~${Math.round(systemPrompt.length / 4)} tokens\n`);
for (let i = 1; i <= 3; i++) {
  const r = await generateText({
    model: anthropic("claude-sonnet-4-20250514"),
    system: systemPrompt,
    prompt: `What does service ${i * 10} do?`,
    experimental_providerMetadata: { anthropic: { cacheControl: { type: "ephemeral" } } },
  });
  const u = r.usage as Record<string, number>;
  console.log(`Call ${i}: prompt=${u.promptTokens} cache_read=${u.cacheReadInputTokens ?? 0} cache_create=${u.cacheCreationInputTokens ?? 0}`);
}
```

Run: `bun run caching.ts`

**Look for:** Call 1 shows `cache_create` (full price). Calls 2–3 show `cache_read` billed at a small fraction of the input price (5–10% on current flagship models as of November 2026). The system prompt is stored server-side for ~5 min. For agents with big system prompts, this cuts input costs dramatically.

---

## Exercise 5 — Local vs API Model

**Goal:** Run a local model via Ollama alongside an API model — compare quality and latency.

```bash
ollama list  # verify qwen3:4b is available
```

Create `local-vs-api.ts`:

```typescript
import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";
import { ollama } from "ollama-ai-provider";

const prompt = "Write a bash function that retries a command up to 3 times with exponential backoff.";
const models = [
  { label: "GPT-4.1-mini (API)", model: openai("gpt-4.1-mini") },
  { label: "Qwen3 4B (local)",   model: ollama("qwen3:4b") },
];

for (const { label, model } of models) {
  const t0 = performance.now();
  const r = await generateText({ model, prompt });
  console.log(`\n=== ${label} === ${Math.round(performance.now() - t0)}ms`);
  console.log(r.text.slice(0, 400));
}
```

Run: `bun run local-vs-api.ts`

**Look for:** API model is often faster for short prompts (network < local inference on CPU). Local model quality varies — may miss edge cases. Local models shine for classification, routing, and embeddings where quality requirements are lower and data stays on-premise.

---

## What to Try Next

1. **Cost tracker** — log token usage per call, multiply by per-token price, print a running cost summary.
2. **Quality-based router** — use a judge model to score responses from two models, auto-pick the higher scorer per query type.
3. **Local model benchmark** — pull 3 Ollama models, run the same 10 prompts, build a comparison table of quality/latency/memory.
