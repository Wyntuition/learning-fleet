---
type: lab
title: "Lab: Agentic Harness Engineering"
status: review
node: ai-engineering.agentic-harness-engineering
written: 2026-04-06
reviews: []
---
# Lab: Agentic Harness Engineering

Hands-on supplement to [Agentic Harness Engineering](../agentic-harness-engineering.md)

## Prerequisites

- **Bun** ≥ 1.2 — `curl -fsSL https://bun.sh/install | bash`
- **API key** — `OPENAI_API_KEY` (exercises use `gpt-4.1-mini`)
- **Time** — 45–60 min

```bash
mkdir harness-lab && cd harness-lab && bun init -y
bun add ai @ai-sdk/openai zod
```

---

## Exercise 1 — Minimal Agent Loop

**Goal:** Build an agent with a system prompt, one tool, and a 5-turn loop.

Create `agent.ts`:

```typescript
import { generateText, tool } from "ai";
import { openai } from "@ai-sdk/openai";
import { z } from "zod";
import { readFileSync } from "fs";

const result = await generateText({
  model: openai("gpt-4.1-mini"),
  system: "You are a file-reading assistant. Use the read_file tool to answer questions about files.",
  tools: {
    read_file: tool({
      description: "Read a file from disk",
      parameters: z.object({ path: z.string() }),
      execute: async ({ path }) => {
        try { return readFileSync(path, "utf-8"); }
        catch (e) { return `Error: ${(e as Error).message}`; }
      },
    }),
  },
  maxSteps: 5,
  prompt: "What is in package.json? Summarize the dependencies.",
});
console.log("Final:", result.text);
console.log("Steps:", result.steps.length);
```

Run: `bun run agent.ts`

**Look for:** The agent reads `package.json` via the tool, then summarizes. Steps should be 2 (tool call + answer). `generateText` with `maxSteps` implements the agentic loop — call model, execute tools, feed results back, repeat.

---

## Exercise 2 — Step Budget

**Goal:** Observe what happens when the agent exhausts its step limit.

Create `budget.ts`:

```typescript
import { generateText, tool } from "ai";
import { openai } from "@ai-sdk/openai";
import { z } from "zod";

const result = await generateText({
  model: openai("gpt-4.1-mini"),
  system: "You are an investigator. Always use the search tool before answering.",
  tools: {
    search: tool({
      description: "Search for information",
      parameters: z.object({ query: z.string() }),
      execute: async ({ query }) => `Found results for "${query}". Try refining your search for more.`,
    }),
  },
  maxSteps: 3,
  prompt: "Tell me everything about Kubernetes networking.",
});
console.log("Final:", result.text);
console.log("Steps:", result.steps.length, "| Finish:", result.finishReason);
```

Run: `bun run budget.ts`

**Look for:** The agent loops 2–3 times, then stops. Without a step budget, "always search" would loop forever. This is a hard safety boundary.

---

## Exercise 3 — Tool Approval

**Goal:** Require user confirmation before executing a write tool.

Create `approval.ts`:

```typescript
import { generateText, tool } from "ai";
import { openai } from "@ai-sdk/openai";
import { z } from "zod";
import { createInterface } from "readline";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const ask = (q: string) => new Promise<string>((r) => rl.question(q, r));

const result = await generateText({
  model: openai("gpt-4.1-mini"),
  system: "You help manage files.",
  tools: {
    write_file: tool({
      description: "Write content to a file",
      parameters: z.object({ path: z.string(), content: z.string() }),
      execute: async ({ path, content }) => {
        const answer = await ask(`\n⚠️  Write to "${path}"? (y/n) `);
        if (answer.toLowerCase() !== "y") return "DENIED by user.";
        await Bun.write(path, content);
        return `Wrote ${content.length} bytes to ${path}`;
      },
    }),
  },
  maxSteps: 5,
  prompt: "Create hello.txt with 'Hello from the agent!'",
});
rl.close();
console.log("Final:", result.text);
```

Run: `bun run approval.ts` — type `y` to allow or `n` to deny.

**Look for:** The agent adapts when denied. In production, classify tools by risk: read → auto-approve, write → ask, delete → require explicit confirmation.

---

## Exercise 4 — Observability Logging

**Goal:** Log each turn's token usage and tool calls to a JSON file.

Create `observable.ts`:

```typescript
import { generateText, tool } from "ai";
import { openai } from "@ai-sdk/openai";
import { z } from "zod";
import { readFileSync, writeFileSync } from "fs";

const log: Record<string, unknown>[] = [];
const result = await generateText({
  model: openai("gpt-4.1-mini"),
  system: "You are a helpful file assistant.",
  tools: {
    read_file: tool({
      description: "Read a file",
      parameters: z.object({ path: z.string() }),
      execute: async ({ path }) => { try { return readFileSync(path, "utf-8"); } catch { return "Not found"; } },
    }),
  },
  maxSteps: 5,
  prompt: "Read package.json and tell me the project name.",
  onStepFinish: ({ stepType, toolCalls, usage }) => {
    log.push({
      ts: new Date().toISOString(), stepType,
      tools: toolCalls?.map((tc) => ({ name: tc.toolName, args: tc.args })),
      tokens: usage,
    });
  },
});
writeFileSync("agent-log.json", JSON.stringify(log, null, 2));
console.log("Final:", result.text);
console.log("Log:", log.length, "entries → agent-log.json");
```

Run: `bun run observable.ts && cat agent-log.json`

**Look for:** One entry per step with timestamps, `promptTokens`, `completionTokens`, and tool names. This is the raw data you'd ship to OpenTelemetry / cost tracking.

---

## Exercise 5 — Context Growth and Compaction

**Goal:** Watch context grow as tool results accumulate, and understand when to compact.

Create `compaction.ts`:

```typescript
import { generateText, tool } from "ai";
import { openai } from "@ai-sdk/openai";
import { z } from "zod";

const padding = "x".repeat(500);
let turn = 0;

const result = await generateText({
  model: openai("gpt-4.1-mini"),
  system: "Research topics by searching. Summarize after each search.",
  tools: {
    search: tool({
      description: "Search for information",
      parameters: z.object({ query: z.string() }),
      execute: async ({ query }) => { turn++; return `Results for "${query}":\n${padding}\nKey finding #${turn}.`; },
    }),
  },
  maxSteps: 8,
  prompt: "Research one at a time: caching, replication, sharding, load balancing, circuit breakers.",
  onStepFinish: ({ usage }) => {
    const pct = ((usage.promptTokens ?? 0) / 128000 * 100).toFixed(1);
    console.log(`  Turn ${turn} | prompt: ${usage.promptTokens} tokens (${pct}% of 128k window)`);
  },
});
console.log("\nSteps:", result.steps.length);
```

Run: `bun run compaction.ts`

**Look for:** Prompt token count climbs each turn. Every tool result stays in conversation history. In production, when usage crosses ~70%, you'd compact: summarize older turns, drop tool results, or move content to memory.

---

## What to Try Next

1. **Sliding-window compaction** — when tokens exceed a threshold, summarize the oldest N turns into one message and drop the originals.
2. **Tool result caching** — hash tool call arguments and skip re-execution for duplicate calls.
3. **Structured error handling** — wrap tool execution in try/catch, return structured error objects, observe how the model retries vs gives up.
