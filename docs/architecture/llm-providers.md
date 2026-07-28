# LLM Provider Abstraction

Three providers supported from day one: **Anthropic**, **OpenAI**, **Google Gemini**. A clean abstraction normalizes their differences so seams can swap models freely.

For the broader stack context, see [ADR 0004](decisions/0004-typescript-bun-workspaces.md). For where this fits in the agent loop, see [`maintenance-agent.md`](maintenance-agent.md).

---

## Why Three Providers, Not One

- **Different models excel at different things.** Anthropic Claude 3.7 has the best long-context behavior; OpenAI o4 is best at structured multi-step reasoning; Gemini 2.5 Pro has the largest context window and aggressive pricing.
- **Per-seam optimal choice.** The seam config (`model: default | cheap | reasoning`) maps to whichever provider's model fits that seam best.
- **Avoid lock-in.** Provider-specific quirks shouldn't propagate into substrate / learner-os code.
- **Vendor risk.** API outages, pricing changes, model deprecations.
- **Learning value.** Implementing three adapters teaches the actual protocol differences instead of leaving them as black boxes.

**Pilot does NOT include:** automatic failover between providers, cost-optimized routing, response merging, or model voting. Single-provider per call. Multi-provider orchestration is post-pilot.

---

## The Interface

```typescript
// packages/agent-runtime/src/llm/types.ts
import type { z } from "zod"

export type ProviderName = "anthropic" | "openai" | "gemini"

export interface LLMProvider {
  readonly name: ProviderName

  chat(req: ChatRequest): Promise<ChatResponse>
  chatWithTools(req: ChatWithToolsRequest): Promise<ChatWithToolsResponse>
  structuredOutput<T>(req: StructuredOutputRequest<T>): Promise<StructuredOutputResponse<T>>

  countTokens(text: string, model: string): Promise<number>
}

export interface ChatRequest {
  model: string
  system?: string
  messages: Message[]
  max_tokens: number
  temperature?: number
  stop_sequences?: string[]
}

export interface ChatResponse {
  text: string
  finish_reason: "stop" | "max_tokens" | "error"
  usage: { input_tokens: number; output_tokens: number }
  cost_usd: number
}

export interface ChatWithToolsRequest extends ChatRequest {
  tools: ToolDefinition[]
  tool_choice?: "auto" | "any" | { name: string }
}

export interface ChatWithToolsResponse {
  text: string
  tool_calls: ToolCall[]
  finish_reason: "stop" | "tool_use" | "max_tokens" | "error"
  usage: { input_tokens: number; output_tokens: number }
  cost_usd: number
}

export interface StructuredOutputRequest<T> {
  model: string
  system?: string
  messages: Message[]
  schema: z.ZodType<T>
  max_tokens: number
  max_retries?: number   // default 2
}

export interface StructuredOutputResponse<T> {
  data: T
  usage: { input_tokens: number; output_tokens: number }
  cost_usd: number
  attempts: number       // how many tries before valid output
}

export interface Message {
  role: "user" | "assistant"
  content: string | ContentBlock[]
}

export interface ToolDefinition {
  name: string
  description: string
  input_schema: object   // JSON Schema, derived from Zod
}

export interface ToolCall {
  id: string
  name: string
  input: unknown
}
```

The interface is **provider-agnostic but tool-use-aware**. All three providers support tool use natively; we normalize to a common shape.

---

## Adapters

```
packages/agent-runtime/src/llm/
├── types.ts                          interface above
├── registry.ts                       model_id → provider routing
├── cost-table.ts                     model_id → input/output per-1M USD
├── anthropic.ts                      AnthropicProvider implements LLMProvider
├── openai.ts                         OpenAIProvider implements LLMProvider
├── gemini.ts                         GeminiProvider implements LLMProvider
└── index.ts
```

Each adapter:
- Translates `LLMProvider` requests into the provider's native API
- Normalizes the native response back to `ChatResponse` / `ChatWithToolsResponse` / etc.
- Computes `cost_usd` from `usage` and the cost table
- Handles provider-specific tool-use protocol differences (Anthropic's `tool_use` blocks vs OpenAI's `function_call` vs Gemini's `functionCall`)
- Handles provider-specific structured-output protocols (Anthropic's tool-use trick vs OpenAI's structured outputs API vs Gemini's JSON mode)
- Retries on transient errors (5xx, rate limits) with exponential backoff
- Throws typed errors: `RateLimitError`, `ContextLengthExceededError`, `ContentPolicyError`, `ProviderError`

---

## Model Registry

```typescript
// packages/agent-runtime/src/llm/registry.ts

export const MODEL_REGISTRY = {
  // Anthropic
  "claude-3.7-opus":     { provider: "anthropic", context_tokens: 200_000, max_output: 8_192 },
  "claude-3.7-sonnet":   { provider: "anthropic", context_tokens: 200_000, max_output: 8_192 },
  "claude-3.5-haiku":    { provider: "anthropic", context_tokens: 200_000, max_output: 8_192 },

  // OpenAI
  "gpt-5":               { provider: "openai",    context_tokens: 256_000, max_output: 16_384 },
  "gpt-5-mini":          { provider: "openai",    context_tokens: 128_000, max_output: 8_192 },
  "o4":                  { provider: "openai",    context_tokens: 200_000, max_output: 32_768 },

  // Gemini
  "gemini-2.5-pro":      { provider: "gemini",    context_tokens: 2_000_000, max_output: 8_192 },
  "gemini-2.5-flash":    { provider: "gemini",    context_tokens: 1_000_000, max_output: 8_192 },
} as const

export type ModelId = keyof typeof MODEL_REGISTRY

export function providerFor(modelId: ModelId): ProviderName {
  return MODEL_REGISTRY[modelId].provider
}
```

The registry is the single place to add a new model. Adding "claude-4-opus" means one entry, no other code change.

---

## Cost Table

```typescript
// packages/agent-runtime/src/llm/cost-table.ts

export const COST_TABLE: Record<ModelId, { input_per_1m_usd: number; output_per_1m_usd: number }> = {
  "claude-3.7-opus":     { input_per_1m_usd: 15.00, output_per_1m_usd: 75.00 },
  "claude-3.7-sonnet":   { input_per_1m_usd:  3.00, output_per_1m_usd: 15.00 },
  "claude-3.5-haiku":    { input_per_1m_usd:  1.00, output_per_1m_usd:  5.00 },
  "gpt-5":               { input_per_1m_usd: 30.00, output_per_1m_usd: 60.00 },
  "gpt-5-mini":          { input_per_1m_usd:  3.00, output_per_1m_usd: 12.00 },
  "o4":                  { input_per_1m_usd: 30.00, output_per_1m_usd: 120.00 },
  "gemini-2.5-pro":      { input_per_1m_usd:  7.00, output_per_1m_usd: 30.00 },
  "gemini-2.5-flash":    { input_per_1m_usd:  0.30, output_per_1m_usd:  2.50 },
}

export function computeCost(modelId: ModelId, usage: { input_tokens: number; output_tokens: number }): number {
  const c = COST_TABLE[modelId]
  return (usage.input_tokens / 1_000_000) * c.input_per_1m_usd +
         (usage.output_tokens / 1_000_000) * c.output_per_1m_usd
}
```

Costs are updated when providers change pricing — a small chore. The cost table is the truth that the trace logger and the seam cost-cap enforcer both consult.

---

## How Seam Config Resolves To A Model

The seam config (`config/seams.yaml`) defines abstract slots:

```yaml
models:
  default: "claude-3.7-opus"
  cheap: "claude-3.5-haiku"
  reasoning: "o4"
```

A seam entry references the slot:

```yaml
seams:
  authoring.prerequisites:
    enabled: true
    model: default      # → claude-3.7-opus
```

The agent runtime resolves: seam slot → model ID → provider via `MODEL_REGISTRY` → `LLMProvider` instance.

Per-seam override is a one-line config change. Per-invocation override is a CLI flag (`--model o4`).

---

## Authentication

```
# .env (gitignored)
ANTHROPIC_API_KEY=sk-ant-...
OPENAI_API_KEY=sk-...
GEMINI_API_KEY=...
```

Each adapter reads its own env var on construction. Missing key → fail at first use of that provider, with a clear message. A single env var missing doesn't break the others.

For production: replace with a secrets manager (1Password CLI, doppler, etc.). Pilot uses dotenv.

---

## Pilot Defaults

| Slot | Model | Use |
|---|---|---|
| `default` | `claude-3.7-opus` | Long-context-heavy seams (substrate-as-context, goal interp, plan render, maintenance drift) |
| `cheap` | `claude-3.5-haiku` | High-volume seams (crosswalk diff, viz labels), background scans |
| `reasoning` | `o4` | Complex multi-step inference (planned for refresh-proposal v2; pilot defers) |

These are starting picks. Per-seam override via config; per-call override via CLI.

---

## Failures And Recovery

| Failure | Behavior |
|---|---|
| Network / transient 5xx | Adapter retries 3× with exponential backoff (1s, 2s, 4s); then throws `ProviderError` |
| Rate limit (429) | Adapter respects `Retry-After`; up to 3 retries; then throws `RateLimitError` |
| Context length exceeded | Adapter throws `ContextLengthExceededError` immediately (no retry — same input will fail again) |
| Schema-invalid structured output | `structuredOutput()` retries up to `max_retries` (default 2) with feedback; then throws `StructuredOutputFailure` with all attempted outputs preserved |
| Provider returns malformed tool call | Adapter wraps in `ToolUseProtocolError`; agent loop catches and either retries with feedback or terminates per its own policy |
| Auth failure (401) | Throws `AuthError` immediately; no retry |
| Content policy violation | Throws `ContentPolicyError`; not retried |

All errors include the model ID, usage so far, and a trace-friendly summary. They're all subclasses of `ProviderError` so callers can catch broadly or specifically.

---

## What This Does NOT Do (Pilot Scope)

- **No automatic failover.** If Anthropic is down, the seam fails. Manual override to switch provider.
- **No multi-provider routing / cost optimization.** Single explicit model per call.
- **No streaming.** Pilot is synchronous request/response. Streaming when the tutor agent ships.
- **No request batching.** One call at a time. Batching when volume justifies it.
- **No response caching.** Pilot accepts the cost of repeat calls. Cache when patterns emerge.
- **No image / audio / video inputs.** Multimodal when the bookshelf renderer ingests visual sources.

All of these are well-understood additions to add post-pilot. The interface is designed to absorb them.

---

## Cross-References

- [ADR 0004](decisions/0004-typescript-bun-workspaces.md) — stack choices
- [`seam-configuration.md`](seam-configuration.md) — where models are picked per seam
- [`maintenance-agent.md`](maintenance-agent.md) — first heavy consumer
- [`trace-format.md`](trace-format.md) — every LLM call appears in the trace with usage + cost
- [`prompt-management.md`](prompt-management.md) — `model_hint` in prompt frontmatter maps to a slot here
