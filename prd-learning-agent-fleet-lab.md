# Lab: Learning Agent Fleet

Hands-on supplement to [PRD: Learning Agent Fleet](prd-learning-agent-fleet.md)

## Prerequisites

- `bun` 1.1+ installed
- `python3` optional for quick scripting
- One LLM API key as `OPENAI_API_KEY` or a local model via Ollama
- Estimated time: 60-90 minutes

This lab builds a tiny local version of the fleet from the PRD: an orchestrator, a researcher, a writer, and a reviewer. It also includes the small harness requested for v0.2 so the team can see the runtime under the fleet instead of treating it like a black box.

---

## Exercise 1: Create the Tiny Harness

**Goal:** Build the smallest readable harness that still shows the core mechanics: prompt assembly, tool calling, step budget, and logging.

```bash
mkdir -p learning-fleet-lab && cd learning-fleet-lab
bun init -y
bun add ai @ai-sdk/openai zod
```

Create `harness.ts`:

```ts
import { openai } from "@ai-sdk/openai";
import { generateText, tool } from "ai";
import { z } from "zod";

const readNote = tool({
  description: "Read a note from a tiny in-memory library",
  inputSchema: z.object({ name: z.string() }),
  execute: async ({ name }) => {
    const library: Record<string, string> = {
      "evals": "Evaluation is how you know prompt changes actually improved the system.",
      "memory": "Memory keeps important facts out of the hot context window until needed.",
    };
    return { name, content: library[name] ?? "Not found" };
  },
});

export async function runHarness(userPrompt: string) {
  const trace: unknown[] = [];
  let steps = 0;
  let lastText = "";

  while (steps < 4) {
    steps += 1;

    const result = await generateText({
      model: openai("gpt-4.1-mini"),
      system: [
        "You are a tiny learning-fleet agent.",
        "Use tools when needed.",
        "Be concise and factual.",
      ].join("\n"),
      prompt: `${userPrompt}\nPrevious answer: ${lastText}`,
      tools: { readNote },
      maxSteps: 1,
    });

    trace.push({
      step: steps,
      text: result.text,
      toolCalls: result.toolCalls,
      toolResults: result.toolResults,
    });

    lastText = result.text;

    if (!result.toolCalls?.length) break;
  }

  console.log(JSON.stringify(trace, null, 2));
}

await runHarness("Summarize what evals and memory do in a learning system.");
```

Run it:

```bash
export OPENAI_API_KEY=your_key_here
bun harness.ts
```

What to look for:
- A JSON trace with steps, text, tool calls, and tool results.

What just happened:
- You built the v0.2 reference harness in miniature. It is intentionally small enough to read end-to-end in one sitting.

---

## Exercise 2: Turn the Harness into a Mini Fleet

**Goal:** Layer role specialization on top of the same harness pattern.

Create `fleet.ts`:

```ts
type Brief = {
  topic: string;
  bullets: string[];
};

async function researcher(topic: string): Promise<Brief> {
  return {
    topic,
    bullets: [
      `${topic} matters because teams need a repeatable process.`,
      `${topic} should be stored in markdown first, then indexed later.`,
      `${topic} benefits from review and cross-linking.`,
    ],
  };
}

async function writer(brief: Brief): Promise<string> {
  return `# ${brief.topic}\n\n- ${brief.bullets.join("\n- ")}\n`;
}

async function reviewer(doc: string): Promise<{ pass: boolean; notes: string[] }> {
  const notes = [];
  if (!doc.startsWith("# ")) notes.push("Missing H1 title");
  if (!doc.includes("- ")) notes.push("Missing bullet structure");
  return { pass: notes.length === 0, notes };
}

async function orchestrator() {
  const brief = await researcher("Learning Libraries");
  const draft = await writer(brief);
  const review = await reviewer(draft);

  console.log({ brief, draft, review });
}

await orchestrator();
```

Run it:

```bash
bun fleet.ts
```

What to look for:
- One structured brief, one generated draft, and one review result.

What just happened:
- You separated roles without needing five different infrastructures. The specialization is in the contract and instructions, not the hosting model.

---

## Exercise 3: Add Typed Handoffs

**Goal:** Prevent agent miscommunication by forcing structured outputs.

Update `fleet.ts` to validate the research handoff with Zod:

```ts
import { z } from "zod";

const BriefSchema = z.object({
  topic: z.string(),
  bullets: z.array(z.string()).min(3),
});

async function safeResearcher(topic: string) {
  const raw = await researcher(topic);
  return BriefSchema.parse(raw);
}
```

Then swap:

```ts
const brief = await safeResearcher("Learning Libraries");
```

What to look for:
- If the researcher returns malformed data, the fleet now fails fast at the contract boundary instead of silently producing bad prose.

What just happened:
- You implemented the typed handoff principle from the fleet PRD.

---

## Exercise 4: Write Real Artifacts to a Markdown Library

**Goal:** Use the mini fleet to create the same kind of files the PRD describes.

Create directories and save artifacts:

```bash
mkdir -p library/demo/{primers,summaries}
```

Append this to `fleet.ts`:

```ts
import { mkdir, writeFile } from "node:fs/promises";

async function saveArtifact(path: string, content: string) {
  await mkdir(path.split("/").slice(0, -1).join("/"), { recursive: true });
  await writeFile(path, content, "utf8");
}

async function run() {
  const brief = await safeResearcher("Learning Libraries");
  const draft = await writer(brief);
  const review = await reviewer(draft);

  if (!review.pass) {
    console.error("Review failed", review.notes);
    process.exit(1);
  }

  await saveArtifact("library/demo/primers/learning-libraries.md", draft);
  await saveArtifact(
    "library/demo/README.md",
    "# Demo Library\n\n- [Learning Libraries](primers/learning-libraries.md)\n",
  );
}

await run();
```

Run it:

```bash
bun fleet.ts
```

What to look for:
- A new markdown library on disk with one primer and one index file.

What just happened:
- The PRD stopped being abstract. You now have the smallest working slice of the fleet: agent roles plus a markdown-backed library.

---

## Exercise 5: Add Review Feedback and a Retry Loop

**Goal:** Demonstrate the writer-reviewer revision cycle from the PRD.

Replace the `writer()` function temporarily with a bad draft:

```ts
async function writer(_brief: Brief): Promise<string> {
  return `Learning Libraries are useful.`;
}
```

Then wrap the orchestration in a retry loop:

```ts
async function orchestratorWithRetry() {
  const brief = await safeResearcher("Learning Libraries");

  for (let attempt = 1; attempt <= 3; attempt++) {
    const draft = await writer(brief);
    const review = await reviewer(draft);

    console.log({ attempt, review });
    if (review.pass) return draft;
  }

  throw new Error("Review failed after 3 attempts");
}
```

What to look for:
- The first attempts should fail because the draft violates the contract.
- Once you restore the good `writer()`, the loop should pass.

What just happened:
- You exercised the most important control loop in the PRD: draft, review, revise, stop after a fixed budget.

---

## What to Try Next

- Replace the stubbed `researcher()` with a real web-search-backed agent.
- Add a `librarian.ts` that updates a `.library.yaml` file every time the fleet writes a document.
- Swap the tiny in-memory harness tool for a real filesystem or search tool and compare how the trace changes.
