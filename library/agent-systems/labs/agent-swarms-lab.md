---
type: lab
title: "Lab: Agent Swarms and Fleets"
status: review
node: ai-engineering.agent-swarms-and-fleets
written: 2026-04-06
reviews: []
---
# Lab: Agent Swarms and Fleets

Hands-on supplement to [Agent Swarms and Fleets](../agent-swarms-and-fleets.md)

---

## Prerequisites

- **Bun 1.1+** (or Node 20+)
- An **OpenAI API key** (or any OpenAI-compatible endpoint — Ollama works with `base_url` override)
- Estimated time: **45–60 minutes**

```bash
bun --version   # 1.1+
mkdir -p swarm-lab && cd swarm-lab
bun init -y
bun add openai zod
```

All exercises use TypeScript with Bun. The patterns apply to any language.

---

## Exercise 1: Two Specialized Agents with Sequential Orchestration

**Goal:** Build a researcher agent and a writer agent, then orchestrate them in sequence.

```typescript
// agents.ts
import OpenAI from "openai";

const client = new OpenAI();

async function researcher(topic: string): Promise<string> {
  const r = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "You are a research assistant. Given a topic, produce a concise research brief with 3-5 key facts. Output plain text, no markdown." },
      { role: "user", content: `Research this topic: ${topic}` },
    ],
  });
  return r.choices[0].message.content!;
}

async function writer(brief: string): Promise<string> {
  const r = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "You are a technical writer. Given a research brief, write a clear 2-paragraph summary suitable for a newsletter. Output plain text." },
      { role: "user", content: `Write a summary based on this research brief:\n\n${brief}` },
    ],
  });
  return r.choices[0].message.content!;
}

// Orchestrator: sequential pipeline
async function main() {
  const topic = "the current state of WebAssembly adoption in 2026";

  console.log("=== Step 1: Research ===");
  const brief = await researcher(topic);
  console.log(brief);

  console.log("\n=== Step 2: Write ===");
  const article = await writer(brief);
  console.log(article);
}

main();
```

```bash
bun run agents.ts
```

**What to look for:** Two distinct LLM calls with different system prompts. The researcher's output flows directly into the writer's input. Each agent has a single responsibility.

**What just happened:** This is the simplest multi-agent pattern — a pipeline. The orchestrator (your `main` function) decides the order. Each agent is just a function that wraps an LLM call with a specialized system prompt. No framework needed.

---

## Exercise 2: Typed Contracts Between Agents

**Goal:** Replace the free-text handoff with a structured JSON contract so agents can't miscommunicate.

```typescript
// typed_handoff.ts
import OpenAI from "openai";
import { z } from "zod";

const client = new OpenAI();

const BriefSchema = z.object({
  topic: z.string(),
  key_facts: z.array(z.string()).min(3).max(5),
  sentiment: z.enum(["positive", "negative", "neutral"]),
});
type Brief = z.infer<typeof BriefSchema>;

async function researcher(topic: string): Promise<Brief> {
  const r = await client.chat.completions.create({
    model: "gpt-4o-mini",
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: `You are a research assistant. Given a topic, produce a JSON object with: {"topic": "...", "key_facts": ["fact1", ...], "sentiment": "positive|negative|neutral"}. 3-5 key facts.` },
      { role: "user", content: `Research: ${topic}` },
    ],
  });
  const parsed = JSON.parse(r.choices[0].message.content!);
  return BriefSchema.parse(parsed);  // throws if contract violated
}

async function writer(brief: Brief): Promise<string> {
  const r = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "You are a technical writer. Given a structured research brief (JSON), write a 2-paragraph summary. Match the sentiment of the brief in your tone." },
      { role: "user", content: JSON.stringify(brief, null, 2) },
    ],
  });
  return r.choices[0].message.content!;
}

async function main() {
  const topic = "the impact of AI on open source software development";

  console.log("=== Research (structured) ===");
  const brief = await researcher(topic);
  console.log(JSON.stringify(brief, null, 2));

  console.log("\n=== Write ===");
  const article = await writer(brief);
  console.log(article);
}

main();
```

```bash
bun run typed_handoff.ts
```

**What to look for:** The researcher outputs valid JSON matching the Zod schema. If it doesn't, `BriefSchema.parse()` throws a descriptive error. The writer receives a typed object, not free text — it knows exactly what fields are available.

**What just happened:** Typed contracts are the single most important pattern for multi-agent reliability. Without them, agents pass free-text blobs and the downstream agent has to guess the structure. Zod validation at the boundary catches schema violations immediately rather than letting them propagate as subtle bugs.

---

## Exercise 3: Parallel Execution

**Goal:** Split a task into 3 independent subtasks, dispatch in parallel, and merge results.

```typescript
// parallel.ts
import OpenAI from "openai";

const client = new OpenAI();

async function analyzeAspect(topic: string, aspect: string): Promise<{ aspect: string; analysis: string }> {
  const r = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: `You are an analyst. Analyze the given topic from the perspective of: ${aspect}. Be concise — 2-3 sentences.` },
      { role: "user", content: topic },
    ],
  });
  return { aspect, analysis: r.choices[0].message.content! };
}

async function main() {
  const topic = "the shift from monolithic to microservice architectures";
  const aspects = ["technical complexity", "team organization", "operational cost"];

  console.log("Dispatching 3 agents in parallel...\n");
  const t0 = performance.now();

  const results = await Promise.all(
    aspects.map(aspect => analyzeAspect(topic, aspect))
  );

  const elapsed = ((performance.now() - t0) / 1000).toFixed(1);
  console.log(`All 3 completed in ${elapsed}s (parallel)\n`);

  for (const r of results) {
    console.log(`--- ${r.aspect} ---`);
    console.log(r.analysis + "\n");
  }

  // Compare: sequential timing
  const t1 = performance.now();
  for (const aspect of aspects) {
    await analyzeAspect(topic, aspect);
  }
  const seqElapsed = ((performance.now() - t1) / 1000).toFixed(1);
  console.log(`Sequential would take: ${seqElapsed}s`);
  console.log(`Speedup: ${(parseFloat(seqElapsed) / parseFloat(elapsed)).toFixed(1)}x`);
}

main();
```

```bash
bun run parallel.ts
```

**What to look for:** The parallel execution should complete in roughly the time of the slowest single call (~1-2s), while sequential takes ~3-6s. You should see a 2-3x speedup. All three analyses return independently.

**What just happened:** `Promise.all` dispatches three LLM calls concurrently. This is the primary reason to use multiple agents — parallelism. The key constraint: subtasks must be independent (no agent needs another's output). This is where multi-agent systems earn their keep versus single-agent sequential execution.

---

## Exercise 4: Error Handling and Graceful Degradation

**Goal:** Simulate an agent failure and show the orchestrator detecting it, retrying, and degrading gracefully.

```typescript
// error_handling.ts
import OpenAI from "openai";

const client = new OpenAI();
let callCount = 0;

async function unreliableAgent(query: string): Promise<string> {
  callCount++;
  // Simulate failure on first attempt
  if (callCount === 1) {
    await new Promise(r => setTimeout(r, 100));
    throw new Error("Simulated timeout: agent did not respond within 5s");
  }
  const r = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: query }],
  });
  return r.choices[0].message.content!;
}

async function withRetry<T>(
  fn: () => Promise<T>,
  { retries = 1, label = "agent" }: { retries?: number; label?: string } = {}
): Promise<{ ok: true; value: T } | { ok: false; error: string }> {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const value = await fn();
      if (attempt > 0) console.log(`  ✓ ${label} succeeded on retry ${attempt}`);
      return { ok: true, value };
    } catch (err: any) {
      console.log(`  ✗ ${label} attempt ${attempt + 1} failed: ${err.message}`);
      if (attempt === retries) {
        return { ok: false, error: err.message };
      }
      console.log(`  ↻ Retrying ${label}...`);
    }
  }
  return { ok: false, error: "exhausted retries" };
}

async function main() {
  console.log("=== Orchestrator with error handling ===\n");

  const tasks = [
    { label: "reliable-agent", fn: () => client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: "Say 'hello' in French" }],
      }).then(r => r.choices[0].message.content!) },
    { label: "unreliable-agent", fn: () => unreliableAgent("Say 'hello' in Japanese") },
  ];

  const results = await Promise.all(
    tasks.map(t => withRetry(t.fn, { retries: 1, label: t.label }))
  );

  console.log("\n=== Results ===");
  for (let i = 0; i < tasks.length; i++) {
    const r = results[i];
    if (r.ok) {
      console.log(`  ${tasks[i].label}: ${r.value}`);
    } else {
      console.log(`  ${tasks[i].label}: DEGRADED — ${r.error}`);
    }
  }

  const succeeded = results.filter(r => r.ok).length;
  console.log(`\n  ${succeeded}/${results.length} agents succeeded`);
}

main();
```

```bash
bun run error_handling.ts
```

**What to look for:** The unreliable agent fails on its first attempt, retries, and succeeds on the second try. If you change `retries: 0`, it degrades gracefully — the orchestrator reports the failure but doesn't crash. The reliable agent runs unaffected.

**What just happened:** In multi-agent systems, individual agent failures are expected. The `withRetry` wrapper returns a discriminated union (`ok: true | false`) so the orchestrator can handle partial failures without try/catch spaghetti. This is the foundation of resilient fleet orchestration.

---

## Exercise 5: Agent-as-Tool Pattern

**Goal:** Make the researcher available as a callable tool that the writer can invoke on-demand during generation.

```typescript
// agent_as_tool.ts
import OpenAI from "openai";

const client = new OpenAI();

async function researchTool(query: string): Promise<string> {
  const r = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "You are a research assistant. Answer the question with 2-3 concise facts." },
      { role: "user", content: query },
    ],
  });
  return r.choices[0].message.content!;
}

const tools: OpenAI.Chat.Completions.ChatCompletionTool[] = [{
  type: "function",
  function: {
    name: "research",
    description: "Look up facts about a topic. Use when you need specific information to write accurately.",
    parameters: { type: "object", properties: { query: { type: "string" } }, required: ["query"] },
  },
}];

async function writerWithTools(assignment: string): Promise<string> {
  const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
    { role: "system", content: "You are a technical writer. Write a concise article on the given topic. Use the research tool to look up facts you're unsure about. Make 1-2 research calls." },
    { role: "user", content: assignment },
  ];

  for (let step = 0; step < 5; step++) {
    const r = await client.chat.completions.create({
      model: "gpt-4o-mini", messages, tools, tool_choice: "auto",
    });
    const msg = r.choices[0].message;
    messages.push(msg);

    if (msg.tool_calls && msg.tool_calls.length > 0) {
      for (const tc of msg.tool_calls) {
        const args = JSON.parse(tc.function.arguments);
        console.log(`  [writer calls research]: "${args.query}"`);
        const result = await researchTool(args.query);
        console.log(`  [research returns]: ${result.slice(0, 100)}...`);
        messages.push({ role: "tool", tool_call_id: tc.id, content: result });
      }
    } else {
      return msg.content!;
    }
  }
  return messages[messages.length - 1].content as string ?? "max steps reached";
}

async function main() {
  console.log("=== Writer with Research Tool ===\n");
  const article = await writerWithTools("Write a short article about the history of containerization in software (Docker, Kubernetes, etc.)");
  console.log("\n=== Final Article ===");
  console.log(article);
}

main();
```

```bash
bun run agent_as_tool.ts
```

**What to look for:** The writer LLM decides *when* to call the research tool — you'll see 1-2 research calls in the console before the final article. This is different from exercise 1 where the orchestrator forced the sequence. Here, the writer agent controls the flow.

**What just happened:** The agent-as-tool pattern inverts control. Instead of the orchestrator deciding when to call each agent, one agent has another agent available as a tool and invokes it on-demand. This is more flexible than fixed pipelines — the writer only researches what it needs. The trade-off: you lose predictability about how many sub-calls will happen, making cost and latency harder to forecast.

---

## What to Try Next

1. **Add a reviewer agent** — after the writer produces output, pass it to a third agent that scores quality (1-5) and provides feedback. If the score is below 3, loop back to the writer with the feedback. Implement a max-iterations cap to prevent infinite loops.
2. **Shared memory** — create an in-memory key-value store that all agents can read/write. Have the researcher store facts, the writer read them, and the reviewer add corrections. Observe how shared state simplifies handoffs but introduces coordination complexity.
3. **Dynamic dispatch** — build an orchestrator that reads a task description and decides at runtime how many agents to spawn and what specialization each should have. Use structured output to generate the agent configurations.
