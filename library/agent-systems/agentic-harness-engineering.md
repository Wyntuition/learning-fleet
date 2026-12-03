---
type: primer
title: Agentic Harness Engineering
status: review
node: ai-engineering.agentic-harness-engineering
written: 2026-04-06
reviews: []
---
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
- **Transient** (timeout, rate limit) → retry the same action with backoff (honor `Retry-After`) and a retry cap; if it keeps failing, treat it as persistent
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
- **Context rotation** — periodically summarize and reset context before quality degrades as the window fills (compact by ~70-80%)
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
- **Target: under 32 KB (~600-800 lines).** That is Codex's default cap on combined instruction files (`project_doc_max_bytes`); other tools set their own limits, and Claude Code's docs target under 200 lines per CLAUDE.md.
- Longer files cause instruction adherence to drop. A 331 KB AGENTS.md consumes ~83,000 tokens — about 65% of a 128K context window before any work begins.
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

**Relationship to AGENTS.md:** Recent Claude Code versions read `AGENTS.md` directly only when no `CLAUDE.md` exists. Use `CLAUDE.md` as a lightweight pointer (`@AGENTS.md`) and put the substance in the tool-agnostic `AGENTS.md`.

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
- Agent decides relevance — may not load when you expect (in Vercel's evals the skill was never invoked in 56% of cases without explicit instructions)
- Best for knowledge that is deep but narrow

### The Layered Approach (2026 Consensus)

Combine all three mechanisms:

| Layer | Mechanism | Purpose | Token cost |
|-------|-----------|---------|------------|
| **Foundation** | AGENTS.md | Project-wide context, architecture, commands | Always paid |
| **Guardrails** | Cursor Rules | Universal standards, constraints | Always paid (small) |
| **Expertise** | Skills | Domain workflows, task-specific knowledge | Paid only when relevant |

**Key insight:** AGENTS.md achieved a 100% pass rate in Vercel's evaluations. Skills scored 53% by default, no better than having no docs at all, and reached 79% only when the agent was explicitly told to use them. Use AGENTS.md as your foundation; use Skills for depth.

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

This keeps the context window lean. Quality degrades gradually as context grows, well before the window is full (context rot), which is why compaction triggers at ~70-80%.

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
- Claude Code's Auto Mode classifier: 0.4% false positive rate on 10,000 real tool calls, and a 5.7% false negative rate on a separate set of 1,000 synthetic exfiltration attempts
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

## X. Anti-Patterns

| Anti-pattern | Why it fails | Do this instead |
|--------------|--------------|-----------------|
| **Prompt-only safety** | Instruction-level constraints depend on instruction-following fidelity. When the model ignores or misreads them, nothing stops the action. | Enforce in the runtime: approval gates before tool execution, plus OS-level sandboxing for every spawned command (§VII). |
| **Treating every error as a reasoning error** | A timeout or rate limit gets read as a mistake in the plan, triggering cascading retries and plan rewrites that make things worse. | Classify first: retry transient errors, surface persistent ones to the user, abort with an explanation on fundamental ones (§II.4). |
| **Dumping full tool output into context** | Large outputs fill the window, and quality degrades as context grows, well before the window is full. | Write large outputs to a file and inject a reference or summary. Read it back only when needed (§V). |
| **Silent truncation** | The agent keeps answering from partial context, and the user can't tell why quality dropped. | Tell the user when context is truncated or compacted. Transparency about context state is a trust issue. |
| **No hard ceiling** | A loop with only a soft budget can run indefinitely. One misconfigured loop can take daily spend from $200 to $16,800. | Enforce max turns, tokens, and wall-clock time, plus hard cost limits per session and user that throttle or suspend at 100%. |
| **One tool per REST endpoint** | The agent must choreograph many low-level calls, and every extra tool raises misuse risk and description token cost. | Design outcome-level tools (`deploy_service`), keep the action space small, flatten arguments, and stay stateless by default. |
| **Bloated or auto-generated AGENTS.md** | Past ~32 KB, files get truncated or adherence drops. Auto-generated content lowers success rates and raises cost. | Keep AGENTS.md human-maintained, command-first, and under 32 KB. Move deep, narrow knowledge into Skills. |
| **Shipping the first draft** | The agent marks a task complete with output nobody checked: invalid JSON, a file that doesn't lint. | Verify before exit: run a reflection loop and validate output against its expected schema, then route to deliver, retry, escalate, or abort. |

---

## XI. Production Readiness Checklist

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

---

## Check Your Understanding

Answer each question before opening its answer. Run `bun run learn -- quiz ai-engineering.agentic-harness-engineering` to record how you did and schedule reviews.

1. [explain] Why does the primer insist that safety enforcement lives in the runtime rather than in the prompt?
   <details><summary>Answer</summary>

   Instruction-level constraints such as AGENTS.md rules only work as well as the model follows instructions, so they are necessary but not sufficient. Runtime enforcement applies deterministic policy checks before a tool executes, and OS-level sandboxing constrains every spawned command, so both still hold when instruction-following fails. In CI or headless use, where no human approves anything, sandboxing becomes the primary safety mechanism.
   </details>

2. [apply] Mid-task, your agent's call to a deployment-status API returns HTTP 429 (rate limited). The agent responds by rewriting its whole plan. What should the harness have done instead?
   <details><summary>Answer</summary>

   A rate limit is a transient error, so the harness should classify it and retry the same action after a backoff (honoring any `Retry-After` header), with a retry cap, rather than trigger a correction loop. Treating tool errors as reasoning errors is the self-correction pitfall the primer warns about: it causes cascading retries and plan rewrites that make things worse. If retries run out, treat the error as persistent and surface it to the user; fundamental errors end in an abort with an explanation.
   </details>

3. [apply] A log-search tool returns about 30,000 tokens of output, and the agent only needs a few lines from it. How should the harness handle the result?
   <details><summary>Answer</summary>

   Write the full output to a file and inject a reference plus a short summary into context, rather than the raw content. This treats the filesystem as working memory and keeps the window lean, which matters because quality degrades as context grows, well before the window is full. If the agent later needs details, it reads the file back.
   </details>

4. [misconception] A teammate says: "Skills load on demand and save tokens, so let's move everything out of AGENTS.md into Skills." What is wrong with this plan?
   <details><summary>Answer</summary>

   Skills load only when the agent decides they are relevant, so they may not load when you expect. AGENTS.md is always in context, which is why it is the foundation layer for commands, architecture, and constraints. The layered approach keeps AGENTS.md as the foundation, Rules for universal constraints, and Skills for deep but narrow, task-specific knowledge.
   </details>

5. [explain] Why should a safety classifier be "reasoning-blind"?
   <details><summary>Answer</summary>

   The classifier sees only user messages and tool calls, not the agent's own reasoning. That stops a persuasive justification, possibly produced by prompt-injected content, from talking the classifier into approving a dangerous call. It judges each tool call against the user's original intent rather than the agent's possibly manipulated reasoning.
   </details>

6. [explain] What does storing session state as an append-only event log buy you over mutating a state object in place?
   <details><summary>Answer</summary>

   An append-only log with typed snapshots gives a stable prefix for KV-cache hits, deterministic replay of a session, and crash recovery from the last snapshot. It also doubles as the audit trail, the forensics layer for answering "why did the agent do that?" Replay then supports post-mortem debugging and regression testing against new harness versions.
   </details>

7. [apply] A user wants an agent to migrate twelve independent services, and they want to approve the list of steps before anything runs. Which harness archetype fits, and why?
   <details><summary>Answer</summary>

   Planner-Executor. The planning phase produces a structured task list the user can review before execution begins, and the execution phase then works through the independent tasks and ends with verification. The primer recommends it for exactly this case: decomposable work, or work where a human should review the plan first.
   </details>

8. [recall] What size target does the primer give for AGENTS.md, and what happens to files that exceed it?
   <details><summary>Answer</summary>

   Under 32 KB, roughly 600-800 lines. That figure is Codex's default cap on combined instruction files; other tools set their own limits. Longer files lower instruction adherence and eat context before work begins. Some tools (Codex) silently truncate oversized files, and others (Claude Code) show explicit warnings.
   </details>

---

## Key References

- **Yao, S. et al.** "ReAct: Synergizing Reasoning and Acting in Language Models." 2022 (ICLR 2023). [arxiv.org/abs/2210.03629](https://arxiv.org/abs/2210.03629). The original think → act → observe pattern behind the ReAct archetype in §III.
- **Shinn, N. et al.** "Reflexion: Language Agents with Verbal Reinforcement Learning." 2023 (NeurIPS 2023). [arxiv.org/abs/2303.11366](https://arxiv.org/abs/2303.11366). Self-reflection on task feedback, the basis for reflection loops and reflection agents.
- **Schluntz, E. and Zhang, B. (Anthropic).** "Building effective agents." December 19, 2024. [anthropic.com/engineering/building-effective-agents](https://www.anthropic.com/engineering/building-effective-agents). Workflow vs. agent patterns, including orchestrator-workers and evaluator-optimizer loops, plus stopping conditions.
- **Anthropic.** "Writing effective tools for agents — with agents." September 11, 2025. [anthropic.com/research/writing-tools-for-agents](https://www.anthropic.com/research/writing-tools-for-agents). Argues for fewer, consolidated, workflow-level tools over thin API wrappers.
- **Anthropic.** "Effective context engineering for AI agents." September 29, 2025. [anthropic.com/research/effective-context-engineering-for-ai-agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents). Context as a finite resource: compaction, structured note-taking, and subagents that return summaries.
- **Anthropic.** "Beyond permission prompts: making Claude Code more secure and autonomous." October 20, 2025. [anthropic.com/engineering/claude-code-sandboxing](https://www.anthropic.com/engineering/claude-code-sandboxing). OS-level filesystem and network isolation that covers spawned subprocesses.
- **Anthropic.** "How we built Claude Code auto mode: a safer way to skip permissions." March 25, 2026. [anthropic.com/research/claude-code-auto-mode](https://www.anthropic.com/research/claude-code-auto-mode). The two-stage, reasoning-blind transcript classifier. Its 0.4% false-positive rate (10,000 real tool calls) and 5.7% false-negative rate (1,000 synthetic exfiltration attempts) come from separate datasets.
- **Gao, J. (Vercel).** "AGENTS.md outperforms skills in our agent evals." January 27, 2026. [vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals). Source for the AGENTS.md vs. Skills comparison in §IV.
- **Linux Foundation.** "Linux Foundation Announces the Formation of the Agentic AI Foundation (AAIF)." December 9, 2025. [linuxfoundation.org/press](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation). AGENTS.md and MCP contributed as founding projects.
- **Model Context Protocol.** Specification revision 2025-03-26, "Transports." 2025. [modelcontextprotocol.io](https://modelcontextprotocol.io/specification/2025-03-26/basic/transports). Introduces Streamable HTTP as the replacement for the HTTP+SSE transport.

---

## Glossary

| Term | Definition |
|------|-----------|
| **Agent harness** | The runtime that wraps a model and manages its loop, context, tools, verification, operations, and safety |
| **Orchestration** | The execution engine that runs the agent loop and decides when to call tools, think, or stop |
| **Step budget** | Hard limits on turns, tokens, and wall-clock time that forcibly stop an agent |
| **Termination condition** | An explicit "done" criterion that keeps an agent from running forever or stopping too early |
| **Context management** | Curating what the model sees each step: prompt assembly, window monitoring, history curation |
| **Compaction** | Shrinking conversation history, by trimming or summarizing, when the window nears capacity |
| **Working memory** | Scratchpad state for the current task, often offloaded to files and referenced by handle |
| **Tool catalog** | The set of tools available to the agent, each with a typed input schema |
| **MCP** | Model Context Protocol, the standard interface for connecting agents to tools and data |
| **Streamable HTTP** | The MCP transport for cloud deployments that replaced HTTP+SSE |
| **Reflection loop** | A generate → evaluate → correct cycle that treats agent output as a draft |
| **Error classification** | Sorting failures into transient (retry), persistent (surface to user), or fundamental (abort) |
| **Approval gate** | A runtime check that blocks a tool call until it is approved, based on its risk level |
| **Sandboxing** | OS-level limits on file writes and network access for every command the agent spawns |
| **Audit trail** | An append-only log of every tool call with inputs, outputs, and timing |
| **Reasoning-blind classifier** | A safety classifier that sees user messages and tool calls but not the agent's reasoning |
| **Prompt injection** | Untrusted content that tries to redirect the agent's behavior |
| **ReAct** | Reasoning + Acting: an iterative think → act → observe loop |
| **Planner-Executor** | An archetype that produces a task list first, then executes and verifies it |
| **Subagent** | A delegated agent with its own context that returns a summary to its parent |
| **AGENTS.md** | An open, tool-agnostic markdown file giving agents persistent project instructions on every turn |
| **Skill** | An instruction set the agent loads on demand when it judges the task relevant |
| **Cursor Rules** | Always-loaded, deterministic rule files scoped by `alwaysApply` or glob patterns |
| **Session replay** | Re-running a saved session log to debug, regression-test, or evaluate agent decisions |
| **KV-cache hit** | Reuse of a cached, stable prompt prefix, which cuts cost and latency on each turn |
