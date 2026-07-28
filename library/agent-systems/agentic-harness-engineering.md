# Agentic Harness Engineering

An agent harness is the infrastructure layer that wraps an AI model and manages its lifecycle, context, tool access, verification, and safety in production. As of 2026, harness engineering has eclipsed model selection as the primary differentiator for agentic products. The model is commodity. The harness is moat.

This primer covers the architecture, components, patterns, instruction systems, and operational concerns for building a production agentic harness — particularly a CLI-based one.

Hands-on lab: [Harness Engineering Lab](labs/harness-engineering-lab.md)

---

## I. What Is a Harness (and What Isn't)

A harness is **not** a prompt template, a tool-calling wrapper, or a chatbot UI. It is a runtime that:

- Controls how many steps the agent takes and when it stops
- Curates what the model sees at each step (context engineering)
- Connects the model to external systems with safety boundaries (tool integration)
- Validates outputs before they reach the user or affect the world (verification)
- Tracks costs, handles failures, and prevents runaway behavior (operations)

Without a harness, you have a demo. With one, you have a product.

---

## II. The Six Core Components

### 1. Orchestration

The execution engine. Controls the agent loop — what happens each turn, when to call tools, when to think, when to stop.

**Key responsibilities:**
- **Execution loop** — the think → act → observe cycle (see §III for loop types)
- **Step budget** — maximum turns, maximum tokens, maximum wall-clock time. An agent in a loop is a billing event.
- **Decision routing** — at each step, should the agent call a tool, ask a clarifying question, deliver an answer, or escalate?
- **Termination conditions** — explicit "done" criteria prevent agents from running forever or stopping prematurely

**Implementation guidance:**
- Use a state machine, not ad-hoc conditionals. States like `thinking`, `tool_calling`, `awaiting_approval`, `delivering`, `error` make the flow debuggable and extensible.
- Make the loop observable — emit events at each state transition for logging and telemetry.
- Always have a hard ceiling. Even if the soft budget is "as many turns as needed," there must be a max after which the agent is forcibly stopped.

### 2. Context Management

What the model sees determines what it does. Context management is the highest-leverage component in a harness.

**Key responsibilities:**
- **System prompt assembly** — instructions, tool definitions, conversation history, injected context
- **Window management** — monitoring token usage, deciding when and how to compact
- **Working memory** — offloading large artifacts to filesystem or external storage, referencing by handle
- **History curation** — which messages to keep, summarize, or drop as context grows

**Compaction strategies (2026 state of the art):**
- **Token-based trimming** — trim history by token count, not message count. Preserve conversation boundaries and recency.
- **Auto-compaction with reserve** — trigger compaction when usage exceeds ~70-80% of window capacity. Maintain a 20k token reserve for the model's working space.
- **Preventive filtering** — reduce context at ingestion rather than reactively compacting. Don't inject large tool outputs into context when a summary or file reference suffices.
- **Server-side compaction** — some providers offer compaction endpoints that preserve the model's latent understanding more efficiently than client-side summarization.

**Critical rule:** When context is truncated, tell the user. "I've lost earlier context" is better than silently degraded answers. Transparency about context state is a trust issue.

### 3. Tool Integration

How the agent affects the outside world.

**Key responsibilities:**
- **Tool catalog** — the set of tools available to the agent, with typed schemas (Zod, JSON Schema)
- **Execution** — actually calling tools, handling errors, timeouts, retries
- **Result injection** — feeding tool results back into context efficiently
- **Safety boundaries** — which tools require approval, which are auto-approved, which are forbidden

**Design principles (from MCP best practices, 2026):**
- **Outcomes, not operations** — design tools around what the agent wants to achieve, not 1:1 REST endpoint mappings. A `deploy_service` tool is better than separate `build_image`, `push_image`, `update_deployment` tools that the agent must choreograph.
- **Flatten arguments** — use top-level primitives and constrained types. Avoid nested dictionaries that models struggle to construct correctly.
- **Keep the action space small** — start with compact primitives (file ops, search/read, code execution, planning, subagent delegation). Every additional tool increases the probability of misuse and the token cost of tool descriptions.
- **Stateless by default** — tools should not depend on state from previous tool calls unless absolutely necessary. Stateless tools are easier to retry, test, and reason about.

**MCP (Model Context Protocol):**
MCP has become the standard interface for tool integration in 2026. Key points:
- One clear domain and auth boundary per MCP server
- Strict input/output schemas with explicit side effects and documented errors
- Use Streamable HTTP transport for cloud deployments (replacing SSE)
- Consider an MCP Gateway for centralized auth, rate limiting, and audit in multi-server setups

### 4. Verification

Validates that the agent's outputs are correct before they reach the user or affect external systems.

**Patterns:**
- **Reflection loop** — treat agent output as a draft subject to scrutiny. A generate → evaluate → correct cycle catches errors before delivery.
- **Structured validation** — parse outputs against expected schemas. If the agent was supposed to produce JSON, validate it. If it was supposed to modify a file, lint it.
- **Decision routing** — after verification, decide: deliver, retry, escalate to human, or abort.
- **Verification before exit** — force the agent to validate its own work before marking a task complete. Don't let it return the first thing it produces.

**Self-correction pitfalls (2026 finding):**
Agents frequently misinterpret tool errors as reasoning errors. A timeout or rate limit gets treated as a formatting mistake, triggering cascading retries and plan rewrites that make things worse. Guard against this by classifying errors before triggering correction loops:
- **Transient** (timeout, rate limit) → retry the same action
- **Persistent** (wrong credentials, missing resource) → surface to user
- **Fundamental** (goal is impossible) → abort with explanation

### 5. Operations

The production surface area — cost, observability, failure handling.

**Token & cost tracking:**
- Track input and output tokens separately (output tokens cost 3-5x more)
- Track per-invocation cost, not just session aggregates. Users need to see "that command cost $0.42."
- Set budget guardrails — hard limits per session, per user, per agent. Throttle or suspend at 100%.
- Alert on anomalies — if an agent's daily spend spikes 5x, something is wrong.
- A single misconfigured agent or reasoning loop can increase daily costs from $200 to $16,800 overnight.

**Failure handling:**
- Classify failures (transient vs. persistent vs. fundamental) and route accordingly
- Never swallow errors — log context, preserve the original cause chain
- For long-running agents, implement checkpointing so work isn't lost on failure

**Observability:**
- Agents generate 10-100x more telemetry than traditional applications. Design your telemetry pipeline for this volume.
- Essential metrics: token consumption per request, tool call frequency per session, cost attribution by agent/team/model, error rates by tool and error type
- Teams that launch with monitoring configured spend ~39% less on LLM API costs in month one

### 6. Safety & Guardrails

Enforcement lives in the runtime, not the prompt.

**Approval gates:**
- Classify tools by risk: read-only (auto-approve), side-effectful (require approval), destructive (require explicit confirmation)
- Provide `--approve-all` for CI/scripted use, with clear warnings about what that means
- Consider a two-layer classifier (fast pass / chain-of-thought review for ambiguous cases) for auto-mode operation

**Sandboxing:**
- OS-level sandboxing constrains spawned commands, not just built-in file operations
- Write access confined to project directory; reads can access system libraries
- Instruction-level constraints (AGENTS.md) should be complemented with OS-level enforcement for when instruction-following fails

**Audit trail:**
- Log every tool invocation with inputs, outputs, and timing
- This is not optional for a production harness — it's the forensics layer for "why did the agent do that?"
- Append-only event logs are ideal: they enable replay, auditability, and deterministic recovery

---

## III. Harness Archetypes & Loop Types

### Reflex Agent
Direct input-to-action mapping. No reasoning trace. Suited for high-volume triage with strict latency requirements. Think: a classifier that routes tickets, or a linter that auto-fixes.

**Loop:** `input → action → output` (single pass, no iteration)

### ReAct Agent (Reasoning + Acting)
The dominant pattern in 2026. The agent verbalizes reasoning before executing actions, creating an audit trail.

**Loop:** `think → act → observe → think → ...` (iterative until done or budget exhausted)

**Performance data:** Multi-step research achieves 42% zero-shot vs. 78% with 5 ReAct iterations vs. 85% with 10 iterations. The reasoning trace reduces logical errors by ~45%.

### Planner-Executor
Separates planning from execution. A planning phase produces a structured task list, then an execution phase works through it.

**Loop:** `plan → execute(task1) → execute(task2) → ... → verify`

**When to use:** When the task is decomposable into independent subtasks, or when you want human review of the plan before execution begins.

### Reflection Agent
Adds a self-evaluation step after each output. The agent critiques its own work and iterates.

**Loop:** `generate → evaluate → correct → evaluate → ... → deliver`

**When to use:** When output quality matters more than speed. Code review, writing, analysis tasks.

### Hierarchical / Multi-Agent
A manager agent decomposes goals, delegates to specialist subagents, reviews outputs, and iterates.

**Loop:** `decompose → delegate(subagent1, subagent2, ...) → collect → review → deliver`

**Benefits:**
- Context compression — subagents reduce parent context by 90%+ by returning summaries rather than full traces
- Parallel execution — independent subtasks run concurrently
- Specialization — each subagent can have its own tools, instructions, and model

**Coordination complexity:** Hierarchical patterns reduce coordination from O(n²) to O(n) compared to peer-to-peer multi-agent systems.

### Subagent Delegation Patterns

Three patterns for delegating to subagents:

| Pattern | Mechanism | Use when |
|---------|-----------|----------|
| **Sync** | Parent spawns subagent and blocks for results | The response shapes the next step |
| **Async** | Parent fires off work without blocking | Parallel exploration or independent tasks |
| **Scheduled** | Defers execution to a later time | Background work without blocking the user |

### Long-Running / Infinite Agents (HarnessOS pattern)
For agents that operate indefinitely (monitoring, continuous improvement):
- **Context rotation** — periodically summarize and reset context to prevent cliff-edge degradation at ~70% capacity
- **Goal evolution** — agents can generate next objectives after task completion
- **Failure classification routing** — transient vs. persistent vs. fundamental, with different recovery strategies for each
- **Hypothesis-driven debugging** — 43-50% better on causal/assumption bugs vs. pattern-matching retry

---

## IV. Instruction Systems: AGENTS.md, Rules, and Skills

### AGENTS.md

An open, tool-agnostic standard (adopted by the Agentic AI Foundation under the Linux Foundation, 2025). Used by 60,000+ repositories. Works across Codex, Cursor, GitHub Copilot, Gemini CLI, Windsurf, and others.

**What it is:** A markdown file that provides persistent context to AI agents on every turn. It is policy for agents, not documentation for humans.

**Where it lives — the hierarchy:**

```
~/.config/agents/AGENTS.md          # User-level defaults (proposed XDG standard)
  ↓
/project-root/AGENTS.md             # Project-wide rules
  ↓
/project-root/cli/AGENTS.md         # Package/module-specific rules
  ↓
/project-root/cli/src/AGENTS.md     # Directory-specific rules (rarely needed)
```

**Discovery order:** Tools walk from project root down to the current working directory, collecting and concatenating all `AGENTS.md` files found along the path. Files closer to the working directory override (or supplement) earlier guidance.

**Override variant:** `AGENTS.override.md` replaces rather than supplements parent instructions. Use sparingly.

**Optimal length:**
- **Target: under 32 KB (~600-800 lines).** This is the standard truncation limit across most tools.
- Longer files cause instruction adherence to drop. A 331 KB AGENTS.md consumes ~83,000 tokens — 81% of a 128K context window before any work begins.
- Files exceeding the limit are silently truncated by some tools (Codex), or trigger explicit warnings (Claude Code).

**What to put in AGENTS.md:**
- Exact commands to build, test, lint, deploy — command-first, not descriptions
- Architecture overview — just enough for the agent to navigate the codebase
- Key constraints — "zod is pinned, do not upgrade," "never commit .env files"
- Explicit "done" criteria — what constitutes a completed task
- File/directory map — where things live, what each module does
- Testing conventions — where tests go, how to run them, what patterns to follow

**What NOT to put in AGENTS.md:**
- Prose paragraphs without actionable commands
- Ambiguous directives ("be careful," "optimize where possible")
- Full API documentation (link to it instead)
- Contradictory priorities with no clear precedence
- Auto-generated content (reduces success rates by ~3% while increasing costs by 20%)

**Writing style:**
- Write for operations, not documentation
- Be command-first with exact invocations
- Use scannable lists/tables, not paragraphs
- Define explicit closure conditions
- Keep it human-maintained — human-curated files provide ~4% performance gain over auto-generated ones

### CLAUDE.md (Anthropic-specific)

Anthropic's native configuration format, optimized for Claude Code. Uses pure Markdown with free-form sections. Supports hierarchical file systems, path-scoped rules, and an import system (e.g., `@AGENTS.md` to import).

**Relationship to AGENTS.md:** Claude Code reads both. Use `CLAUDE.md` as a lightweight pointer (`@AGENTS.md`) and put the substance in the tool-agnostic `AGENTS.md`.

### Cursor Rules (`.cursor/rules/*.mdc`)

Deterministic, always-on rules configured via YAML frontmatter with `alwaysApply` or glob patterns.

**Use for:**
- Universal standards that should never be skipped (naming conventions, import order)
- "Never do this" constraints ("never use `eval`," "never commit secrets")
- File-type-specific patterns (glob-matched to `*.test.ts`, `*.md`, etc.)

**Characteristics:**
- Always loaded — no agent decision about relevance
- Low token cost per rule (small, focused files)
- Deterministic — same rules every time

### Skills (`.cursor/skills/*/SKILL.md`)

Intelligent-loading instruction sets. The agent reads skill descriptions and decides whether to load them based on task relevance.

**Use for:**
- Domain-specific workflows (deployment checklists, feature flag setup, incident response)
- Task-specific knowledge that's relevant only sometimes
- Multi-step procedures with decision trees
- When you want to preserve context window by loading only what's needed

**Characteristics:**
- Loaded on demand — token-efficient
- Agent decides relevance — may not load when you expect (53% load rate without explicit instructions, per Vercel data)
- Best for knowledge that is deep but narrow

### The Layered Approach (2026 Consensus)

Combine all three mechanisms:

| Layer | Mechanism | Purpose | Token cost |
|-------|-----------|---------|------------|
| **Foundation** | AGENTS.md | Project-wide context, architecture, commands | Always paid |
| **Guardrails** | Cursor Rules | Universal standards, constraints | Always paid (small) |
| **Expertise** | Skills | Domain workflows, task-specific knowledge | Paid only when relevant |

**Key insight:** AGENTS.md achieved a 100% pass rate in Vercel's evaluations while Skills alone topped out at 53%. Use AGENTS.md as your foundation; use Skills for depth.

---

## V. State Management

### Session State
State that lives for the duration of a single agent session.

- **Conversation history** — the full message/tool-call sequence
- **Working memory** — scratchpad, todo list, intermediate results
- **Approval state** — which tools have been pre-approved, which require per-call confirmation
- **Cost accumulators** — tokens used, dollars spent

**Implementation:** Use append-only event logs with typed state snapshots. This enables:
- Cache stability (stable prefix for KV-cache hits)
- Replay capability (deterministic session reproduction)
- Crash recovery (resume from last snapshot)

### Persistent State
State that survives across sessions.

- **Configuration** — user preferences, model selection, connected systems
- **Context memory** — learned facts about the user's environment (prior investigations, system topology)
- **Telemetry** — session history, usage patterns

**Storage:** Filesystem under XDG-compliant paths (`~/.config/`, `~/.local/share/`). Use structured formats (JSON) with schema validation at load time. Never store secrets in plain text — delegate to OS keychain or credential helpers.

### Filesystem as Working Memory
A critical 2026 pattern: treat the filesystem as the agent's extended memory.

- Large tool outputs → write to a file, inject a reference into context (not the full content)
- Plans and todo lists → write to a file, read back when needed
- Investigation notes → append to a scratchpad file

This keeps the context window lean and prevents the cliff-edge degradation that occurs when context fills beyond ~70% capacity.

---

## VI. Cost & Token Economics

### The Numbers
- Output tokens cost 3-5x input tokens
- A single misconfigured loop can spike daily costs from $200 to $16,800
- Teams with monitoring configured spend ~39% less in month one
- Semantic caching reduces token usage by 30-90% on repetitive tasks

### What to Track
1. **Per-invocation cost** — users need to see "that command cost $0.42," not just monthly totals
2. **Token breakdown** — input vs. output vs. cached, per model
3. **Tool call frequency** — which tools are called most, which fail most
4. **Cost attribution** — by agent, by user, by workflow, by model
5. **Budget utilization** — percentage of hard limit consumed

### Budget Guardrails
- Set hard limits per session and per user
- Warn at 80% of budget
- Throttle or suspend at 100%
- Provide a `--max-cost` flag for scripted use
- Alert operators when any agent's daily spend spikes 5x+

### Optimization Levers
- **Model routing** — route to the cheapest model that meets quality requirements for each subtask
- **Prompt optimization** — shorter system prompts reduce input token costs on every turn
- **Caching** — stable prompt prefixes maximize KV-cache hits; semantic caching handles repetitive queries
- **Subagent compression** — subagents return summaries, not full traces, reducing parent context by 90%+

---

## VII. Safety Architecture

### Three Layers of Defense

**Layer 1: Instruction-level (AGENTS.md, rules)**
- Define allowed/forbidden actions in the agent's instructions
- Cheap and flexible, but relies on instruction-following fidelity
- Necessary but not sufficient alone

**Layer 2: Runtime enforcement (approval gates, classifiers)**
- Deterministic policy checks before tool execution
- Two-layer AI classifiers for ambiguous cases (fast pass + chain-of-thought review)
- Claude Code's Auto Mode classifier: 0.4% false positive rate, 5.7% false negative rate on synthetic exfiltration attempts
- The classifier should be "reasoning-blind" — it sees only user messages and tool calls, not the agent's reasoning, to prevent persuasive justifications from bypassing safety checks

**Layer 3: OS-level sandboxing**
- Constrains all spawned commands, not just built-in file operations
- Write access confined to project directory
- Network access restricted to allowed hosts
- For CI/headless use, sandboxing is the primary safety mechanism (no human in the loop)

### Risk Classification for Tools

| Risk level | Examples | Approval policy |
|------------|----------|-----------------|
| **Read-only** | File read, grep, glob, semantic search | Auto-approve |
| **Side-effectful** | File write, git commit, package install | Require approval (or pre-approve by category) |
| **Destructive** | `rm -rf`, `git push --force`, production deploy | Always require explicit confirmation |
| **Network-exfiltrating** | `curl`, arbitrary HTTP, `scp` | Block or require approval with URL inspection |

### Prompt Injection Defense
For agents that process untrusted input (user-provided files, web content, API responses):
- Never concatenate untrusted content directly into system prompts
- Use structured tool results with clear boundaries
- The safety classifier should evaluate tool calls against the original user intent, not the agent's potentially-manipulated reasoning

---

## VIII. Observability & Debugging

### Session Replay
Save the full message history (system prompt, user messages, assistant messages, tool calls with inputs/outputs) to a session file. This enables:
- **Post-mortem debugging** — "why did the agent do that?"
- **Regression testing** — replay sessions against new harness versions
- **Quality evaluation** — review agent decisions at each step

### Structured Telemetry
- **Session-level:** duration, total cost, tool call count, error count, outcome (success/failure/abort)
- **Turn-level:** thinking tokens, action tokens, tool called, tool result size, latency
- **Anomaly-level:** budget exceeded, context compacted, tool error, model fallback triggered

### The Debug Affordance
When `--debug` is on:
- Print the full system prompt (with secrets masked)
- Print token counts at each turn
- Print tool call inputs and outputs
- Print context window utilization percentage
- Print compaction events
- Print model selection decisions (if using model routing)

---

## IX. Testing an Agentic Harness

Beyond standard harness and CLI testing basics:

| What to test | How |
|--------------|-----|
| **Tool execution** | Unit test each tool in isolation with mocked external systems |
| **Approval gates** | Verify side-effectful tools are blocked without approval |
| **Budget enforcement** | Simulate a runaway loop and verify the harness stops it |
| **Context compaction** | Feed a long conversation and verify compaction triggers correctly |
| **Error classification** | Verify transient errors trigger retry, persistent errors surface to user |
| **Signal handling** | Send SIGINT mid-tool-call and verify cleanup + partial result handling |
| **Subagent lifecycle** | Verify subagents are spawned, collected, and cleaned up correctly |
| **Deterministic replay** | Save a session log, replay it, verify same tool calls are made |
| **Sandbox escape** | Attempt to write outside project dir, access forbidden networks, etc. |

---

## X. Production Readiness Checklist

### Orchestration
```
[ ] Step budget enforced (max turns, max tokens, max wall-clock)
[ ] Explicit termination conditions defined
[ ] State machine is observable (events emitted at transitions)
[ ] Double Ctrl+C force-exits even mid-tool-call
```

### Context
```
[ ] Auto-compaction triggers before context fills
[ ] User is informed when context is truncated
[ ] Large tool outputs are offloaded to files, not injected into context
[ ] System prompt is stable prefix (maximizes KV-cache hits)
```

### Tools
```
[ ] Every tool has a typed input schema (Zod / JSON Schema)
[ ] Every tool has a timeout
[ ] Tool errors are classified (transient / persistent / fundamental)
[ ] Read-only tools are auto-approved; side-effectful tools require approval
[ ] Audit log captures every tool call with inputs, outputs, timing
```

### Cost
```
[ ] Per-invocation cost is surfaced to the user
[ ] Budget guardrails enforce hard limits
[ ] Token usage is tracked by input/output/cached
[ ] Anomaly detection alerts on spend spikes
```

### Safety
```
[ ] Approval gates are enforced at runtime, not just in prompts
[ ] OS-level sandboxing constrains all spawned commands
[ ] Secrets are never logged or included in tool call traces
[ ] Prompt injection defenses are in place for untrusted input
```

### Instruction System
```
[ ] AGENTS.md is under 32 KB and human-maintained
[ ] AGENTS.md uses commands, not prose
[ ] Nested AGENTS.md files exist for distinct modules
[ ] Skills load only when relevant (not always-on)
[ ] Rules enforce universal constraints
```

### Observability
```
[ ] Full session replay is possible from saved logs
[ ] Structured telemetry captures session, turn, and anomaly metrics
[ ] --debug mode shows system prompt, token counts, tool traces
[ ] Crash reports are saved to disk with full context
```
