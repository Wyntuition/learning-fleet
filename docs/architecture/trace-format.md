# Agent Trace Format

Every agent run produces an append-only JSONL trace file. This is the **canonical record** of what happened — for debugging, replay, evaluation, and learning.

For the broader observability rationale, see [`../principles.md`](../principles.md) §1 (agentic engineering as learning vehicle), §6 (observable over clever).

---

## File Layout

```
traces/
├── maintenance/
│   ├── 2026-05-20-01HXYZ123ABCDEF.jsonl
│   ├── 2026-05-20-01HXYZ456GHIJKL.jsonl
│   └── ...
├── plan-generator/
│   └── ...
└── bootstrap/
    └── ...
```

Naming: `traces/<agent-id>/<YYYY-MM-DD>-<run-id>.jsonl`

- `<agent-id>` matches the agent that ran (maintenance, plan-generator, etc.)
- `<run-id>` is a [ULID](https://github.com/ulid/spec) — sortable, no collision risk, time-prefixed
- The `<YYYY-MM-DD>` prefix on the filename is for human browsing; the ULID would already be enough

Traces are **gitignored by default** (they accumulate fast). A separate command promotes a trace to `evals/captures/` when it's interesting enough to preserve.

---

## File Format

JSONL: one JSON object per line. No comments, no header line, no trailing summary. The first line is always a `run_start` event; the last line is always a `run_end` event.

Each event has at minimum:

```typescript
{
  t: number      // seconds since run_start (float, monotonic)
  event: string  // discriminator
  // ... event-specific fields
}
```

---

## Event Schema

The full discriminated union, in Zod:

```typescript
// packages/agent-runtime/src/trace/events.ts
import { z } from "zod"

export const TraceEventSchema = z.discriminatedUnion("event", [

  // ─────────── Lifecycle ───────────
  z.object({
    t: z.literal(0),
    event: z.literal("run_start"),
    run_id: z.string(),                       // ULID
    agent_id: z.string(),                     // "maintenance", "plan-generator", ...
    invocation: z.object({
      command: z.string(),                    // e.g., "learning-fleet maintenance scan"
      args: z.record(z.unknown()),
      caller: z.string(),                     // user@host or "ci" or "schedule"
    }),
    config_snapshot: z.object({               // resolved seam config for this run
      seams: z.record(z.unknown()),
      cost_cap_usd: z.number().nullable(),
      hard_timeout_s: z.number(),
    }),
    prompt: z.object({
      path: z.string(),                       // "prompts/maintenance-agent/v1.md"
      version: z.string(),                    // "v1"
      hash: z.string(),                       // sha256 of resolved prompt body
    }),
    started_at: z.string(),                   // ISO-8601 UTC
  }),

  z.object({
    t: z.number(),
    event: z.literal("run_end"),
    status: z.enum([
      "complete",                             // agent terminated normally
      "terminated_by_agent",                  // agent called request_termination
      "cost_cap_hit",                         // runtime forced termination at budget
      "timeout",                              // runtime forced termination at hard timeout
      "error",                                // unrecoverable error
    ]),
    total_cost_usd: z.number(),
    total_input_tokens: z.number(),
    total_output_tokens: z.number(),
    proposals_count: z.number(),
    observations_count: z.number(),
    errors_count: z.number(),
    duration_s: z.number(),
    ended_at: z.string(),                     // ISO-8601 UTC
  }),

  // ─────────── LLM steps ───────────
  z.object({
    t: z.number(),
    event: z.literal("llm_step"),
    step: z.number(),                         // 1-indexed, monotonic in the run
    provider: z.enum(["anthropic", "openai", "gemini"]),
    model: z.string(),
    request_summary: z.object({
      input_messages: z.number(),
      input_tokens_estimated: z.number().optional(),
      max_tokens: z.number(),
      tools_offered: z.array(z.string()),     // tool names available this step
    }),
    response: z.object({
      reasoning_text: z.string().optional(),  // "thinking" output if present
      text: z.string().optional(),            // assistant text response
      tool_calls: z.array(z.object({
        id: z.string(),                       // tool_call id (for matching with results)
        name: z.string(),
        input: z.unknown(),
      })).default([]),
      finish_reason: z.enum(["tool_use", "stop", "max_tokens", "error"]),
    }),
    usage: z.object({
      input_tokens: z.number(),
      output_tokens: z.number(),
    }),
    cost_usd: z.number(),
    duration_ms: z.number(),
  }),

  // ─────────── Tool execution ───────────
  z.object({
    t: z.number(),
    event: z.literal("tool_call"),
    step: z.number(),                         // matches the llm_step that requested it
    tool_call_id: z.string(),                 // matches llm_step.response.tool_calls[].id
    tool: z.string(),
    input: z.unknown(),
  }),

  z.object({
    t: z.number(),
    event: z.literal("tool_result"),
    step: z.number(),
    tool_call_id: z.string(),
    tool: z.string(),
    duration_ms: z.number(),
    status: z.enum(["ok", "error"]),
    output: z.unknown().optional(),
    error: z.object({
      kind: z.string(),
      message: z.string(),
      recoverable: z.boolean(),
    }).optional(),
  }),

  // ─────────── Budget tracking ───────────
  z.object({
    t: z.number(),
    event: z.literal("cost_checkpoint"),
    spent_usd: z.number(),
    cap_usd: z.number().nullable(),
    fraction_used: z.number(),                // 0–1; >0.7 triggers soft warning
    soft_warning_emitted: z.boolean(),
  }),

  // ─────────── Outputs ───────────
  z.object({
    t: z.number(),
    event: z.literal("proposal_written"),
    proposal_id: z.string(),                  // ULID
    proposal_kind: z.enum(["diff", "new_node", "flag"]),
    path: z.string(),                         // e.g., "proposals/diff-01HXYZ.md"
    target_node_id: z.string().optional(),    // for diff and flag
    rationale_summary: z.string(),            // 1-line for the trace; full reasoning in the proposal file
  }),

  z.object({
    t: z.number(),
    event: z.literal("observation"),
    kind: z.string(),                         // free-form: "candidate_paper", "borderline_skip", etc.
    text: z.string(),
  }),

  // ─────────── Errors and recovery ───────────
  z.object({
    t: z.number(),
    event: z.literal("error"),
    step: z.number().optional(),
    kind: z.string(),                         // "tool_result_invalid", "schema_validation_failed", etc.
    message: z.string(),
    recoverable: z.boolean(),
    will_retry: z.boolean(),
    retry_attempt: z.number().optional(),
  }),

  z.object({
    t: z.number(),
    event: z.literal("retry"),
    step: z.number(),
    reason: z.string(),
    attempt: z.number(),
  }),
])

export type TraceEvent = z.infer<typeof TraceEventSchema>
```

---

## Worked Example

A truncated trace from a hypothetical maintenance run:

```jsonl
{"t":0.000,"event":"run_start","run_id":"01HXYZ123ABCDEF","agent_id":"maintenance","invocation":{"command":"learning-fleet maintenance scan","args":{"discipline":"ai-engineering","since":"2026-05-13"},"caller":"wyn@host"},"config_snapshot":{"cost_cap_usd":5.0,"hard_timeout_s":600,"seams":{}},"prompt":{"path":"prompts/maintenance-agent/v1.md","version":"v1","hash":"sha256:abc..."},"started_at":"2026-05-20T14:30:00Z"}
{"t":0.512,"event":"llm_step","step":1,"provider":"anthropic","model":"claude-3.7-opus","request_summary":{"input_messages":1,"input_tokens_estimated":31200,"max_tokens":4096,"tools_offered":["search_arxiv","search_openalex_new_works","get_substrate_node","compare_paper_to_node","propose_node_diff","request_termination"]},"response":{"reasoning_text":"I'll start by searching arXiv for recent papers in cs.LG and cs.CL since the cutoff date.","tool_calls":[{"id":"toolu_01","name":"search_arxiv","input":{"categories":["cs.LG","cs.CL","cs.AI"],"since":"2026-05-13","max":20}}],"finish_reason":"tool_use"},"usage":{"input_tokens":31180,"output_tokens":124},"cost_usd":0.477,"duration_ms":2300}
{"t":2.815,"event":"tool_call","step":1,"tool_call_id":"toolu_01","tool":"search_arxiv","input":{"categories":["cs.LG","cs.CL","cs.AI"],"since":"2026-05-13","max":20}}
{"t":4.122,"event":"tool_result","step":1,"tool_call_id":"toolu_01","tool":"search_arxiv","duration_ms":1307,"status":"ok","output":{"papers":[{"arxiv_id":"2605.01234","title":"...","abstract":"..."}]}}
{"t":4.200,"event":"llm_step","step":2,"...":"..."}
{"t":47.100,"event":"cost_checkpoint","spent_usd":1.42,"cap_usd":5.00,"fraction_used":0.284,"soft_warning_emitted":false}
{"t":52.800,"event":"proposal_written","proposal_id":"01HXYZ987PROPOSAL","proposal_kind":"diff","path":"proposals/diff-01HXYZ987PROPOSAL.md","target_node_id":"ai-engineering.rag-and-retrieval","rationale_summary":"Paper 2605.01234 introduces a new chunking strategy not currently covered."}
{"t":89.612,"event":"run_end","status":"complete","total_cost_usd":3.81,"total_input_tokens":124300,"total_output_tokens":4120,"proposals_count":1,"observations_count":3,"errors_count":0,"duration_s":89.612,"ended_at":"2026-05-20T14:31:30Z"}
```

---

## Redaction

Some content must never enter a trace:

- **API keys, bearer tokens, OAuth tokens.** Adapter wrappers redact `Authorization: Bearer ...`, `?api_key=...`, and known env-var-derived values before logging.
- **User personal info** (if learner state ever syncs PII). Pilot doesn't have this; framework reserved.

Redaction is applied at the trace-write boundary, not at the source. A central `redact()` function knows the patterns.

---

## Storage And Retention

- **Gitignored by default** — traces accumulate at ~1MB per maintenance run; tens of MB per week of active use.
- **Local retention:** indefinitely during pilot; you have the disk space.
- **Promotion to evals:** `learning-fleet trace promote <run-id> --as <scenario-name>` copies a trace plus its tool fixtures into `evals/captures/` for replay/regression.
- **Compaction:** `learning-fleet trace compact --before 2026-01-01` archives old traces as gzipped tarballs. Defer until needed.

---

## CLI Surface

```bash
# Live tail a running trace
learning-fleet trace tail <run-id>

# Pretty-print a complete trace (with summary header)
learning-fleet trace show <run-id>

# Replay a trace with captured tool results (no LLM cost)
learning-fleet trace replay <run-id>

# Promote a trace to the eval corpus
learning-fleet trace promote <run-id> --as drift-hit-rag-paper

# Summarize a trace: total cost, tool call counts, step distribution
learning-fleet trace summary <run-id>

# List recent runs
learning-fleet trace list --agent maintenance --since 2026-05-01
```

All trace-reading is offline and trivially cheap. No service running in the background.

---

## What You Get From Traces

- **Debugging:** when an agent produces a bad proposal, the trace tells you exactly which paper, which prompt step, which tool result fooled it.
- **Cost forensics:** which step burned the budget? Long-context input? Many retries? A tool that returned too much data?
- **Replay-driven prompt iteration:** capture a bad run, replay it with a new prompt version, compare.
- **Eval scenarios for free:** any real run worth keeping becomes a golden scenario.
- **Learning the agent loop:** read traces. Watch what the agent decides. Refine your tool surface and prompts based on what it does, not what you imagined it would do.

This is the operational embodiment of principle #1.

---

## Cross-References

- [`maintenance-agent.md`](maintenance-agent.md) — first consumer
- [`llm-providers.md`](llm-providers.md) — every LLM call emits exactly one `llm_step` event
- [`seam-configuration.md`](seam-configuration.md) — `cost_cap_usd` enforcement appears in cost checkpoints
- [`test-strategy.md`](test-strategy.md) — eval scenarios derive from promoted traces
- [`../principles.md`](../principles.md) §1, §6
