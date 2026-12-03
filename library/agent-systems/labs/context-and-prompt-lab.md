---
type: lab
title: "Lab: Context and Prompt Engineering"
status: review
node: ai-engineering.context-and-prompt-engineering
written: 2026-04-06
reviews: []
---
# Lab: Context and Prompt Engineering

Hands-on supplement to [Context Engineering and Prompt Engineering](../context-and-prompt-engineering.md)

## Prerequisites

- **Bun** ≥ 1.2 — `curl -fsSL https://bun.sh/install | bash`
- **API key** — `OPENAI_API_KEY` (exercises use `gpt-4.1-mini`)
- **Time** — 40–50 min

```bash
mkdir prompt-lab && cd prompt-lab && bun init -y
bun add ai @ai-sdk/openai zod
```

---

## Exercise 1 — Structured System Prompt

**Goal:** Compare output quality between a flat prompt and an XML-structured prompt.

Create `structured-prompt.ts`:

```typescript
import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";

const flat = "You are a senior engineer. Review code for bugs. Be concise. Output JSON with fields: issue, severity, suggestion.";
const structured = `<role>Senior software engineer performing code review.</role>
<rules>Focus on bugs, not style. One sentence per issue. Severity: critical | warning | info.</rules>
<output_format>JSON array: [{ "issue": string, "severity": string, "line": number, "suggestion": string }]</output_format>`;

const code = `function divide(a, b) { return a / b; }
function getUser(id) {
  const users = JSON.parse(localStorage.getItem("users"));
  return users.find(u => u.id == id);
}`;

for (const [label, system] of [["FLAT", flat], ["STRUCTURED", structured]]) {
  const r = await generateText({ model: openai("gpt-4.1-mini"), system, prompt: `Review:\n\`\`\`js\n${code}\n\`\`\`` });
  console.log(`\n=== ${label} ===\n${r.text}`);
}
```

Run: `bun run structured-prompt.ts`

**Look for:** The structured prompt produces cleaner JSON with consistent fields. XML sections reduce ambiguity — the model attends to labeled boundaries rather than guessing what "concise" means.

---

## Exercise 2 — Lost in the Middle

**Goal:** Show that models retrieve facts at the beginning/end of context better than the middle.

Create `lost-middle.ts`:

```typescript
import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";

const filler = Array.from({ length: 40 }, (_, i) =>
  `Doc ${i + 1}: Division ${i + 1} showed moderate growth with no anomalies.`
).join("\n");
const needle = "Doc SECRET: The infrastructure budget was approved at exactly $4,271,839.";

const positions = {
  beginning: [needle, filler].join("\n"),
  middle: [filler.split("\n").slice(0, 20).join("\n"), needle, filler.split("\n").slice(20).join("\n")].join("\n"),
  end: [filler, needle].join("\n"),
};

for (const [pos, context] of Object.entries(positions)) {
  const r = await generateText({
    model: openai("gpt-4.1-mini"),
    prompt: `Given these documents:\n${context}\n\nWhat was the exact infrastructure budget amount?`,
  });
  const found = r.text.includes("4,271,839") || r.text.includes("4271839");
  console.log(`${pos.padEnd(10)} | Found: ${found} | ${r.text.slice(0, 80)}`);
}
```

Run: `bun run lost-middle.ts`

**Look for:** Beginning and end succeed; middle may miss or hallucinate. This is the "Lost in the Middle" effect (Liu et al. 2023). Put critical instructions in system prompts (beginning) and recency-sensitive data at the end.

---

## Exercise 3 — Few-Shot vs Zero-Shot

**Goal:** Compare classification accuracy with and without examples.

Create `few-shot.ts`:

```typescript
import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";

const zero = "Classify as: billing, technical, account, feature_request. Reply with only the category.";
const few = `${zero}\n\nExamples:
"Charged twice for my subscription." → billing
"API returns 500 on large POST payloads." → technical
"Need to change my account email." → account`;

const tickets = [
  "My invoice shows a charge for a plan I never signed up for.",
  "Can you add dark mode to the dashboard?",
  "Webhook endpoint keeps timing out after 30 seconds.",
  "Forgot my password, reset email never arrives.",
  "403 errors on /v2/users since yesterday's deploy.",
];

console.log("Ticket".padEnd(55), "Zero".padEnd(18), "Few-Shot");
for (const t of tickets) {
  const [z, f] = await Promise.all([
    generateText({ model: openai("gpt-4.1-mini"), system: zero, prompt: t }),
    generateText({ model: openai("gpt-4.1-mini"), system: few, prompt: t }),
  ]);
  console.log(t.slice(0, 53).padEnd(55), z.text.padEnd(18), f.text);
}
```

Run: `bun run few-shot.ts`

**Look for:** Both work for clear cases, but few-shot produces more consistent formatting (exact category names, no extra text). Examples anchor output format and decision boundaries.

---

## Exercise 4 — Structured Output

**Goal:** Get guaranteed-valid JSON using Vercel AI SDK's `generateObject`.

Create `structured-output.ts`:

```typescript
import { generateObject } from "ai";
import { openai } from "@ai-sdk/openai";
import { z } from "zod";

const schema = z.object({
  summary: z.string(),
  language: z.enum(["typescript", "javascript", "python", "go", "other"]),
  complexity: z.enum(["low", "medium", "high"]),
  issues: z.array(z.object({ description: z.string(), severity: z.enum(["critical", "warning", "info"]) })),
});

const code = `async function fetchUsers() {
  const res = await fetch("/api/users");
  const data = res.json();  // missing await
  return data.filter(u => u.active == true);
}`;

const r = await generateObject({ model: openai("gpt-4.1-mini"), schema, prompt: `Analyze:\n\`\`\`\n${code}\n\`\`\`` });
console.log(JSON.stringify(r.object, null, 2));
console.log("\nType-safe:", r.object.issues.length, "issues,", r.object.complexity, "complexity");
```

Run: `bun run structured-output.ts`

**Look for:** A perfectly-typed JSON object matching the Zod schema — no markdown wrapping, no prose. `generateObject` uses native JSON mode, so output is guaranteed to match the schema.

---

## Exercise 5 — Prompt Versioning

**Goal:** Save two prompt variants, run both against test inputs, compare results.

Create `versions.ts`:

```typescript
import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";
import { writeFileSync, mkdirSync } from "fs";

mkdirSync("prompts", { recursive: true });
const v1 = "Summarize the following text in one sentence.";
const v2 = `<role>Technical writer</role>
<task>Summarize in one sentence.</task>
<constraints>Include the key metric. Use active voice.</constraints>`;
writeFileSync("prompts/v1.txt", v1);
writeFileSync("prompts/v2.txt", v2);

const inputs = [
  "Our pipeline processed 14,392 builds last month. Average build time decreased from 8.2 to 5.1 minutes after migrating to incremental compilation.",
  "The team shipped 47 PRs across 12 repos. Review turnaround improved from 18 to 6 hours after automated first-pass reviews.",
  "Database P99 latency dropped from 230ms to 138ms after adding read replicas in us-west-2.",
];

console.log("Input".padEnd(45), "V1".padEnd(42), "V2");
console.log("-".repeat(130));
for (const input of inputs) {
  const [r1, r2] = await Promise.all([
    generateText({ model: openai("gpt-4.1-mini"), system: v1, prompt: input }),
    generateText({ model: openai("gpt-4.1-mini"), system: v2, prompt: input }),
  ]);
  console.log(input.slice(0, 43).padEnd(45), r1.text.slice(0, 40).padEnd(42), r2.text.slice(0, 45));
}
console.log("\nPrompts saved to prompts/v1.txt, prompts/v2.txt");
```

Run: `bun run versions.ts`

**Look for:** V2 (constrained) includes specific numbers more reliably. In production, you'd run variants against eval datasets and track quality metrics in CI.

---

## What to Try Next

1. **Prompt template engine** — load prompt files, inject variables (`{{context}}`), assemble sections from multiple files.
2. **Automated evaluation** — use a judge model to score prompt variant outputs on accuracy, conciseness, format compliance.
3. **Dynamic context assembly** — given a query, select which documents to include based on relevance within a token budget.
