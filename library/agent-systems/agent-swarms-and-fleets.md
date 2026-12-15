---
type: primer
title: Agent Swarms and Fleets
status: review
node: ai-engineering.agent-swarms-and-fleets
written: 2026-05-04
reviews: []
---
# Agent Swarms and Fleets

Most agent systems today are single-agent: one model, one context window, one tool set, one conversation. This works until it doesn't. When the task requires specialized expertise across multiple domains, parallel execution of independent subtasks, or more context than a single window can hold, you need multiple agents working together.

But here is the uncomfortable truth the industry is learning in 2026: **multi-agent systems fail more than they succeed.** The pattern across field reports is consistent even when the exact percentages differ: most teams underestimate the coordination overhead, error amplification, and operational complexity, then discover too late that a single well-built agent would have been simpler and more reliable.

This primer covers when multiple agents are actually worth it, the architecture patterns that work, the protocols that connect them, the frameworks available, and — critically — the failure modes that kill multi-agent systems in production.

Hands-on lab: [Agent Swarms Lab](labs/agent-swarms-lab.md)

Sister primers: [Agentic Harness Engineering](agentic-harness-engineering.md) covers single-agent architecture. [Agentic Memory Systems](agentic-memory-systems.md) covers memory and context management. [Multi-Agent UX: Roles, Review and Patterns](multi-agent-ux.md) covers the critic role, isolated reviewers and patterns per kind of work.

---

## I. When Multiple Agents Are Worth It (and When They Aren't)

The most important section in this primer. Get this wrong and you'll spend months building a system that is slower, more expensive, and less reliable than a single well-configured agent.

### The 30K token threshold

A controlled study from Google and MIT (2025, 180 configurations) established a practical decision boundary: **single agents remain viable for tasks under ~30K tokens of context with fewer than 10 tool calls.** Multi-agent gains only emerge past this threshold, and only for parallelizable tasks.

### The three-question decision framework

Research from Charles Browne (2026) distills the decision to three questions:

1. **Is the task sequential?** If yes, use a single agent. Multi-agent coordination degrades sequential reasoning performance by 39–70%.
2. **Is baseline single-agent performance ≥45%?** If yes, keep the single agent. Coordination overhead exceeds marginal gains above this threshold.
3. **Does the task have parallelizable subtasks?** Multi-agent only wins here — and it wins decisively: +80.9% performance improvement on parallelizable tasks.

### The benchmark reality

Single agents matched or outperformed multi-agent systems on **64% of benchmarked tasks** when given equivalent tools and context. Multi-agent earned its keep only on:

- Tasks requiring genuinely parallel work across independent domains
- Tasks exceeding single-context capacity (many files, many systems)
- Tasks requiring different cost/reliability tradeoffs per subtask (fast triage agent + careful analysis agent)

### The coordination tax

Multi-agent is not free. Every agent you add costs:

| Overhead | Measured impact |
|----------|----------------|
| Token cost | 1.5–2.5x higher than single agent (CrewAI measured 56% overhead) |
| Latency | +50–200ms per coordination step |
| Error amplification | 4.4x to 17.2x depending on architecture |
| Operational incidents | 3.2x more than single-agent systems |

A single handoff between two agents costs 42% overhead (5.93 seconds of a 13.93-second total). When agents talk peer-to-peer, communication complexity grows quadratically: 10 agents = 45 communication pairs; 20 agents = 190 pairs. Hub-and-spoke keeps links linear but concentrates the load on the orchestrator.

### When to split a single agent into multiple

Split when **and only when**:
- A single context window cannot hold the state required for two concurrent workstreams
- You need different models per subtask (cheap/fast for triage, expensive/careful for analysis)
- Tool set isolation matters — one agent should not have access to another's destructive tools
- Parallel execution provides a real latency benefit (not just architectural elegance)

---

## II. Architecture Patterns

Four fundamental patterns, each with distinct tradeoffs.

### 1. Hub-and-Spoke (Central Orchestrator)

A coordinator agent receives the task, decomposes it, delegates subtasks to specialist agents, collects results, and synthesizes the final answer.

```
          ┌──────────┐
          │Orchestrator│
          └─────┬────┘
        ┌───────┼───────┐
        ▼       ▼       ▼
   ┌────────┐ ┌────┐ ┌────────┐
   │Research│ │Code│ │Review  │
   └────────┘ └────┘ └────────┘
```

**Strengths:** Deterministic control flow. Easy to debug — all decisions trace back to the orchestrator. Clean context separation — each specialist has a narrow, focused prompt.

**Weaknesses:** The orchestrator is a bottleneck. Single point of failure. Context in the orchestrator grows with the number of agents and results.

**When to use:** Most production multi-agent systems. Customer support triage, code review pipelines, investigation workflows.

**Key principle (2026):** The orchestrator must never execute. It decomposes, delegates, validates, and escalates — but it does not write code, make API calls, or perform analysis itself. This is a widely repeated practitioner guideline (see Key References), not a vendor rule.

### 2. Pipeline (Sequential Chain)

Agents call each other directly in a linear chain. Output from agent A becomes input to agent B.

```
┌──────┐   ┌──────┐   ┌──────┐   ┌──────┐
│Parse │──▶│Enrich│──▶│Verify│──▶│Format│
└──────┘   └──────┘   └──────┘   └──────┘
```

**Strengths:** Simple to reason about. No coordination logic. Each agent has a single, well-defined input and output.

**Weaknesses:** No parallelism. Total latency is the sum of all stages. A failure in any stage blocks everything downstream. Error amplification — each stage passes errors forward.

**When to use:** Data transformation pipelines. ETL with AI enrichment. Document processing.

### 3. DAG (Directed Acyclic Graph)

Agents organized as a dependency graph. Agents with satisfied dependencies run in parallel; others wait.

```
        ┌──────┐
        │Parse │
        └──┬───┘
      ┌────┴────┐
      ▼         ▼
  ┌──────┐  ┌──────┐
  │AWS   │  │Azure │
  │Audit │  │Audit │
  └──┬───┘  └──┬───┘
     └────┬────┘
          ▼
      ┌──────┐
      │Merge │
      └──────┘
```

**Strengths:** Maximum parallelism for independent subtasks. Well-understood execution model (same as CI pipeline DAGs, Airflow, Make).

**Weaknesses:** Complex to maintain. DAG definition must be correct — cycles cause hangs, missing edges cause data races. Harder to debug than linear pipelines.

**When to use:** Tasks with independent subtasks that can be parallelized and then merged. Multi-account audits, parallel research, multi-file code analysis.

### 4. Swarm (Decentralized)

Agents vote, debate, and correct each other with no hierarchy. Consensus emerges from interaction.

```
  ┌──────┐   ┌──────┐
  │Agent │◄─►│Agent │
  │  A   │   │  B   │
  └──┬───┘   └──┬───┘
     │    ╲╱    │
     │    ╱╲    │
  ┌──┴───┐   ┌─┴────┐
  │Agent │◄─►│Agent │
  │  C   │   │  D   │
  └──────┘   └──────┘
```

**Strengths:** Robustness — no single point of failure. Collective decision-making. Good for tasks where multiple perspectives improve quality (e.g., code review, risk assessment).

**Weaknesses:** Slow — consensus takes multiple rounds. Computationally intensive. Hard to debug — emergent behavior is inherently unpredictable. Communication grows quadratically.

**When to use:** Rarely in production. Useful for high-stakes decisions where multiple independent assessments are valuable (fraud detection, security review). Not suitable for time-sensitive tasks.

### Which pattern to use

| Pattern | Parallelism | Determinism | Complexity | Production maturity |
|---------|------------|-------------|-----------|-------------------|
| Hub-and-spoke | Medium | High | Medium | High — most common |
| Pipeline | None | High | Low | High |
| DAG | High | High | High | Medium |
| Swarm | High | Low | Very high | Low |

---

## III. Communication Patterns

How agents talk to each other determines reliability, latency, and debuggability.

### Handoff (transfer of control)

One agent transfers the full conversation to another. The receiving agent "takes over" — the handing-off agent is done. Used by OpenAI's Agents SDK.

**When to use:** Triage → specialist routing. "This is a billing question, routing to the billing agent."

**Tradeoff:** Clean separation, but the handing-off agent drops out, so nobody stays in charge to synthesize or validate. The receiver sees only the history the handoff forwards (in OpenAI's SDK, the full conversation by default, optionally filtered); conclusions not in that history must be passed explicitly.

### Agent-as-tool (delegation)

A parent agent calls a child agent as a tool. The parent stays in control and receives the child's result. Used by Anthropic (Claude subagents) and Google ADK.

**When to use:** The orchestrator pattern. The parent decomposes, delegates via tool calls, and synthesizes.

**Tradeoff:** The parent maintains context and control, but the child's full reasoning trace is compressed into a tool result. 90%+ context compression — beneficial for the parent's context window, but the parent can't inspect the child's intermediate steps.

### Message passing

Agents exchange messages through a shared channel or direct messaging. Each agent processes messages and optionally responds. Used by AutoGen.

**When to use:** Debate, negotiation, peer review. Tasks where multiple agents need to interact conversationally.

**Tradeoff:** Flexible but expensive. Every message costs tokens for every agent that reads it. Conversation management becomes a scaling challenge.

### Publish-subscribe

Agents publish events to topics. Other agents subscribe to topics they care about. Decoupled, scalable.

**When to use:** Event-driven architectures. Monitoring systems where findings from one agent trigger analysis by another.

**Tradeoff:** Fast and scalable, but ordering and delivery guarantees are harder. Debugging requires tracing events across topics.

---

## IV. The Protocol Stack (2026)

Three protocols are converging into a standard stack for agent communication. Understanding what each does (and doesn't do) prevents confusion.

### MCP — Model Context Protocol (Anthropic, 2024)

**What it does:** Connects an agent to external tools and data sources. An MCP server exposes tools (functions the agent can call), resources (data the agent can read), and prompts (templates). The agent's harness connects to MCP servers as a client.

**Analogy:** USB for agents — plug in a tool, the agent can use it.

**Maturity:** 97M+ monthly SDK downloads. 75+ official connectors. Adopted by OpenAI, AWS, Google, and most frameworks. Production-proven.

**Scope:** Vertical integration — one agent connecting to many tools. Does not handle agent-to-agent communication.

### A2A — Agent-to-Agent Protocol (Google, 2025; now a Linux Foundation project)

**What it does:** Enables agents built on different frameworks, by different vendors, to discover each other and collaborate on tasks — without exposing internal state, memory, or proprietary logic.

**Key concepts:**
- **Agent Cards**: JSON descriptors of an agent's capabilities, published at a well-known URL. Other agents discover capabilities by fetching the card.
- **Tasks**: The unit of work. An agent sends a task to another agent. Tasks have lifecycle states (submitted, working, completed, failed).
- **Opaque collaboration**: Agents interact through task descriptions and results. Neither agent sees the other's internal reasoning, tools, or context.

**Analogy:** HTTP for agents — a standard way for any agent to talk to any other agent.

**Maturity:** v1.0.0 released March 2026. 23,000 GitHub stars, 140+ contributors, 150+ supporting organizations (Atlassian, Salesforce, SAP, PayPal, etc.). Still early in production adoption.

**Scope:** Horizontal integration — agent-to-agent. Complements MCP (agent-to-tool).

### AG-UI — Agent-User Interaction Protocol (CopilotKit, 2025)

**What it does:** Standardizes communication between an agent backend and a user-facing frontend. A typed event stream (typically SSE over HTTP; WebSockets also supported) carries structured events: run lifecycle, text streaming, tool calls, state deltas, step progress.

**Key concepts:**
- Event-driven, not request-response. The frontend sends one POST; the agent streams events back.
- Events are typed and validated (Zod schemas): `RUN_STARTED`, `TEXT_MESSAGE_CONTENT`, `TOOL_CALL_START`, `STATE_DELTA`, etc.
- Supports cancel and resume, generative UI, multimodal attachments.

**Analogy:** WebSocket for agents — real-time, structured communication from agent to UI.

**Maturity:** Rapid adoption across LangGraph, CrewAI, Microsoft Agent Framework, Google ADK. CopilotKit provides TypeScript and Python SDKs.

**Scope:** Agent-to-user interface. The "last mile" between agent reasoning and user experience.

### How they compose

```
┌──────────────────────────────────────────┐
│               User Interface             │
│         (React, CLI, Dashboard)          │
└────────────────┬─────────────────────────┘
                 │ AG-UI (events over SSE)
┌────────────────▼─────────────────────────┐
│            Agent Harness                 │
│   (orchestrator, planner, reasoner)      │
├──────────┬──────────────┬────────────────┤
│  MCP     │              │   A2A          │
│(tools)   │              │ (other agents) │
▼          │              ▼                │
┌────┐ ┌────┐       ┌──────────┐          │
│Git │ │AWS │       │External  │          │
│Hub │ │CLI │       │Agent     │          │
└────┘ └────┘       └──────────┘          │
```

MCP connects the agent to tools (vertical). A2A connects agents to each other (horizontal). AG-UI connects agents to users (presentation). A production system uses all three.

---

## V. Frameworks (April 2026)

The framework landscape is consolidating fast. Here are the ones that matter, with honest assessments.

### LangGraph (LangChain)

- **Architecture:** Graph-based state machines. Explicit nodes, edges, and state.
- **Language:** Python, TypeScript (LangGraph.js)
- **Multi-agent:** Agents as nodes in a graph. Supports parallel branches, conditional routing, cycles.
- **State management:** First-class — state is the graph's data, persisted and checkpointed.
- **Strengths:** Most mature for complex stateful workflows. Best production track record. Surpassed CrewAI in GitHub stars in early 2026 due to enterprise adoption. 9% token overhead vs. raw API calls (lowest). Human-in-the-loop built in.
- **Weaknesses:** Steepest learning curve. Requires thinking in graphs. Over-engineered for simple use cases.
- **Benchmark:** Research synthesis: 14.1s median latency. Code review: 8.3s. $41.70 per 1,000 research tasks.

### CrewAI

- **Architecture:** Role-based "crews." Each agent has a role, goal, and backstory.
- **Language:** Python
- **Multi-agent:** Agents collaborate as a crew with defined roles. Sequential or hierarchical execution.
- **Strengths:** Most beginner-friendly. First-agent setup in ~25 minutes. Integration complexity: 3.5/10. Good abstractions for business-oriented teams.
- **Weaknesses:** Less control than LangGraph for complex workflows. 56% token overhead measured in benchmarks. Less suitable for low-level orchestration.
- **Benchmark:** Research synthesis: 18.4s. Code review: 9.1s. $48.20 per 1,000 research tasks.

### AutoGen (Microsoft)

- **Architecture:** Conversation-based. Agents communicate through message-passing protocols.
- **Language:** Python
- **Multi-agent:** Dynamic, emergent collaboration through multi-agent chat. Supports cyclic graphs and flexible negotiation patterns.
- **Strengths:** Most flexible for research-intensive conversational patterns. Strong support for agent debate and consensus-building.
- **Weaknesses:** Highest operational complexity. 31% token overhead. Hardest to debug. Research synthesis: 22.7s. $67.40 per 1,000 tasks.

### OpenAI Agents SDK

- **Architecture:** Handoff-based. Five primitives: Agents, Tools, Handoffs, Guardrails, Tracing.
- **Language:** Python, TypeScript (added 2026)
- **Multi-agent:** Two patterns: agents-as-tools (parent delegates) and handoffs (agent transfers control to another).
- **Strengths:** Simplest mental model. Production-grade replacement for the experimental Swarm. Built-in tracing and visualization. 19,000+ GitHub stars. Session-based persistent memory. Hosted tools (WebSearch, FileSearch, CodeInterpreter).
- **Weaknesses:** Tied to OpenAI models for full feature set. Less flexible than LangGraph for complex DAGs.

### Google ADK (Agent Development Kit)

- **Architecture:** Hierarchical agent trees. Coordinator + specialist pattern.
- **Language:** Python, Java (1.0.0, March 2026), Go, TypeScript
- **Multi-agent:** Three subagent modes: Chat (interactive), Task (clarification-capable), Single-turn (parallel-safe). ADK 2.0 (alpha, March 2026) adds graph-based workflows for deterministic control.
- **Strengths:** Native A2A protocol support. Multi-language. Specialized workflow agents (SequentialAgent, ParallelAgent, LoopAgent). Integrated with Vertex AI.
- **Weaknesses:** ADK 2.0 is alpha — not production-ready. Tighter coupling to Google ecosystem.

### AWS Strands Agents

- **Architecture:** Model-driven. The LLM plans and orchestrates rather than following hardcoded workflows.
- **Language:** Python, TypeScript (1.0.0-rc.2, March 2026)
- **Multi-agent:** Primitives for handoffs, swarms, and graph workflows. Built-in A2A support.
- **Strengths:** Used internally by Amazon Q Developer, AWS Glue, VPC Reachability Analyzer. Model-agnostic (Bedrock, Anthropic, OpenAI, Ollama). Native MCP integration. Apache 2.0 open source.
- **Weaknesses:** Newest framework (2025). Smaller community than LangGraph or CrewAI. Stronger AWS integration bias.

### Anthropic (Claude Code / subagents)

- **Architecture:** Orchestrator/subagent via tool calls. Subagents are tools that take task descriptions and return results.
- **Language:** TypeScript (Claude Code SDK)
- **Multi-agent:** Subagents with configurable models, tool allowlists, permission modes, memory scopes, max turns, and lifecycle hooks. Parallel execution supported.
- **Strengths:** Deep integration with Claude models. Subagent configuration via frontmatter (model, tools, permissions). Context isolation by design — subagents have their own windows.
- **Weaknesses:** Claude-specific. No A2A protocol support (yet). Less of a "framework" and more of a runtime capability.
- **Key rule:** Subagents must be invoked via the Task tool, never via shell commands.

### Framework comparison

| Framework | Pattern | Learning curve | Token overhead | Production maturity | Multi-lang |
|-----------|---------|---------------|---------------|--------------------|----|
| LangGraph | Graph/state machine | High | 9% | Highest | Py, TS |
| CrewAI | Role-based crews | Low | 56% | Medium | Py |
| AutoGen | Conversation/debate | High | 31% | Medium | Py |
| OpenAI SDK | Handoff/delegation | Low | N/A | High | Py, TS |
| Google ADK | Hierarchical tree | Medium | N/A | Low (2.0 alpha) | Py, Java, Go, TS |
| Strands | Model-driven | Medium | N/A | Medium | Py, TS |
| Claude | Subagent/tool | Low | N/A | High | TS |

---

## VI. Failure Modes

Multi-agent systems fail in specific, predictable ways. Knowing these in advance is more valuable than knowing the architecture patterns.

### 1. Task interference

Agents working on overlapping subtasks produce conflicting outputs. Agent A refactors a function. Agent B modifies the same function. Neither knows about the other. The merge is broken.

**Mitigation:** Decompose tasks so subtask boundaries don't overlap. Use file-level or module-level locking. Have the orchestrator assign non-overlapping scopes explicitly.

### 2. State desynchronization

Context is lost between handoffs. Agent A investigates and concludes "the issue is the IAM policy." Agent B receives a task description but not the full reasoning. Agent B re-investigates from scratch, reaches a different conclusion, and wastes tokens.

**Mitigation:** Pass structured data (JSON) between agents, not free-form text. Include the parent's conclusions and constraints in the task description. Anthropic's guidance: structured inter-agent data makes pipelines testable.

### 3. Error cascades

Upstream agents produce subtly wrong output. Downstream agents treat it as ground truth. Errors amplify through the chain. Measured amplification: 4.4x to 17.2x depending on architecture.

**Mitigation:** Verification steps between stages. The orchestrator should validate specialist output before passing it downstream. Don't trust tool results blindly.

### 4. Context amnesia

Subagents re-explore files and systems the parent already understood. The subagent doesn't know what the parent knows, so it repeats the investigation. Burns tokens and sometimes reaches different conclusions than the parent.

**Mitigation:** Include relevant parent context in the subagent's task description. Pre-read key files and pass summaries. Tell the subagent what you already know and what you need it to discover.

### 5. Parallel conflicts

Independent agents make incompatible decisions on shared state. Agent A designs a REST API with path parameters. Agent B designs the client expecting query parameters. Both are internally consistent but mutually incompatible.

**Mitigation:** The orchestrator defines the interface contract before dispatching parallel agents. Shared decisions go in a coordination document that all agents read.

### 6. Cost explosion

Demo workflows costing $5–50 per run become $18,000–90,000/month in production. Token costs multiply by the number of agents, plus coordination overhead, plus retries on failures.

**Mitigation:** Set per-agent token budgets. Monitor cost per task, not just per session. Use cheaper models for simple subtasks (triage, formatting) and expensive models only where reasoning quality matters.

### 7. Orchestrator bloat

The orchestrator's context grows with every specialist result. After collecting outputs from five agents, the orchestrator's context is massive, expensive, and attention-degraded.

**Mitigation:** Require specialists to return summaries, not full reasoning traces. The orchestrator should see conclusions and evidence, not the full investigation transcript.

---

## VII. Fleet Operations

Running multiple agents in production is fundamentally different from running one. It shifts from application management to fleet management — closer to managing a Kubernetes cluster than managing a web app.

### Observability

Traditional monitoring asks "is it up?" Agent fleet monitoring asks "is it behaving correctly?" The distinction matters because an agent can be running, responding, and completing tasks — but producing wrong answers, burning excessive tokens, or drifting from its intended behavior. For the generic LLM observability stack (tracing, dashboards, drift detection, cost management), see [Observability and LLMOps](observability-and-llmops.md). This section covers fleet-specific signals built on top of that foundation.

**What to monitor:**
- **Per-agent cost** — tokens consumed, dollars spent, per task and per session
- **Task success rate** — not just "did it complete" but "did it produce a correct result"
- **Latency distribution** — P50, P95, P99 per agent and per task type
- **Error rate by type** — tool failures, model refusals, timeout, context overflow
- **Coordination overhead** — what fraction of total tokens/time is spent on inter-agent communication vs. actual work
- **Behavioral drift** — are agent outputs changing over time without configuration changes? (configuration drift is "the silent killer")

### Credential management

Each agent may need different credentials (AWS roles, GitHub tokens, API keys). Sharing credentials across agents violates least privilege. Rotating credentials for a fleet of agents is operationally different from rotating for one.

**Pattern:** Vault-based credential injection with per-agent scoping. Each agent gets the minimum credentials for its task. Rotation is automated and monitored.

### Circuit breakers

When an agent starts failing (model errors, tool timeouts, context overflow), the fleet should detect and isolate the failure before it cascades.

**Pattern:** Per-agent circuit breakers with configurable thresholds. After N consecutive failures, the agent is suspended and the orchestrator is notified. Manual or automatic reset after investigation.

### Scaling

Agent fleets scale differently from traditional services. Adding agents adds coordination overhead (quadratic communication growth). The optimal fleet size depends on the task structure, not just the workload volume.

**Rule of thumb:** Start with the minimum number of agents that covers the task decomposition. Add agents only when monitoring shows a bottleneck that parallelism would solve. Most production systems use 3–7 agents, not dozens.

---

## VIII. The Single-Agent-First Principle

After reviewing the research, benchmarks, failure modes, and operational costs, the strongest recommendation in this primer is also the simplest:

**Start with one agent. Add more only when you've proven the single agent can't do the job.**

The path:

1. **Single agent with tools** — one agent, well-configured, with access to the tools it needs. This handles 64% of tasks as well or better than multi-agent.
2. **Single agent with subagents for context isolation** — the same agent, but it delegates to subagents for tasks that would overflow its context window. The subagents are tools, not peers. This is what Claude Code does.
3. **Orchestrator + specialists** — only when different subtasks require fundamentally different tool sets, models, or cost profiles. The orchestrator never executes; it coordinates.
4. **DAG / parallel execution** — only when independent subtasks can run concurrently and the latency benefit justifies the coordination cost.
5. **Full swarm** — almost never in production. Reserved for high-stakes consensus tasks where multiple independent assessments are worth the cost.

Each step adds complexity, cost, and failure surface. Move to the next step only when the current step demonstrably fails.

---

## IX. Anti-Patterns

| Anti-pattern | Why it fails | Do this instead |
|--------------|--------------|-----------------|
| **Multi-agent by default** | Coordination degrades sequential reasoning, and single agents matched or beat multi-agent systems on most benchmarked tasks. You pay the coordination tax for nothing. | Start with one agent. Split only for parallelizable work, context overflow, per-subtask model choices, or tool isolation (§I, §VIII). |
| **An orchestrator that executes** | Doing the work itself makes the orchestrator a bottleneck and fills its context with results until it is expensive and attention-degraded. | The orchestrator decomposes, delegates, validates, and escalates. Specialists do the work and return summaries, not full traces. |
| **Free-form text handoffs** | The receiving agent gets a task but not the reasoning, re-investigates from scratch, and may reach a different conclusion (state desynchronization, context amnesia). | Pass structured data (JSON) that carries the parent's conclusions, constraints, and what is already known. |
| **Trusting upstream output as ground truth** | Subtle errors flow downstream and amplify through the chain, from 4.4x to 17.2x depending on architecture. | Put verification steps between stages. The orchestrator validates specialist output before passing it on. |
| **Dispatching parallel agents without a contract** | Each agent makes internally consistent but mutually incompatible decisions, like path parameters on one side and query parameters on the other. | Define the interface contract before fan-out, assign non-overlapping scopes, and keep shared decisions in a coordination document. |
| **Scaling by adding agents** | Communication pairs grow quadratically (10 agents = 45 pairs, 20 = 190), so each new agent adds more overhead than the last. | Use the minimum number of agents that covers the decomposition. Add one only when monitoring shows a bottleneck that parallelism would solve. |
| **Shared credentials across the fleet** | Every agent gets more access than its task needs, which violates least privilege and makes rotation harder. | Inject per-agent, minimally scoped credentials from a vault, with automated and monitored rotation. |
| **Monitoring only "is it up?"** | An agent can be running and completing tasks while producing wrong answers, burning tokens, or drifting from its intended behavior. | Track task success, per-agent cost, coordination overhead, and behavioral drift, and add per-agent circuit breakers. |

---

## Check Your Understanding

Answer each question before opening its answer. Run `bun run learn -- quiz ai-engineering.agent-swarms-and-fleets` to record how you did and schedule reviews.

1. [apply] A team wants to split a step-by-step refactor, where each change depends on the previous one, across three agents. Their single agent already passes about 60% of the eval suite. What does the three-question framework recommend?
   <details><summary>Answer</summary>

   Keep the single agent. The task is sequential, and multi-agent coordination degrades sequential reasoning. The baseline is also above the ~45% threshold, where coordination overhead tends to exceed the marginal gains. Multi-agent wins decisively only when the task has parallelizable subtasks, and this one doesn't.
   </details>

2. [apply] You need to audit 40 AWS accounts and 12 Azure subscriptions independently, then merge the findings into one report. Which architecture pattern fits, and why?
   <details><summary>Answer</summary>

   A DAG: a parse step fans out to independent per-account audit agents that run in parallel, then a merge step combines their results. An orchestrator that fans the audits out in parallel and synthesizes them is also a fair answer, since it has the same fan-out/fan-in shape; a sequential pipeline or a swarm is not. This is the case multi-agent is good at, genuinely parallel work across independent subtasks. The cost is a DAG definition that must be correct, since missing edges cause data races and cycles cause hangs.
   </details>

3. [explain] Why does the primer say the orchestrator must never execute work itself?
   <details><summary>Answer</summary>

   The orchestrator is already the bottleneck and single point of failure in hub-and-spoke, and its context grows with every specialist result. If it also writes code or runs analysis, it bloats faster and loses the clean, debuggable control flow that makes the pattern work. Its job is to decompose, delegate, validate, and escalate.
   </details>

4. [explain] What is the tradeoff between a handoff and agent-as-tool delegation?
   <details><summary>Answer</summary>

   In a handoff, control transfers completely: the receiving agent takes over the conversation and the first agent is done, so nobody stays in charge to combine or check results. The receiver gets only the history the handoff forwards (the full conversation by default in OpenAI's Agents SDK, optionally filtered), so anything not in it must be passed explicitly. In agent-as-tool, the parent keeps control and receives the child's work as a compact tool result, which is good for the parent's window, but the parent can't inspect the child's intermediate steps.
   </details>

5. [misconception] An architect argues: "Going from 10 agents to 20 will roughly double our coordination overhead." What is wrong with this estimate?
   <details><summary>Answer</summary>

   When agents can all talk to each other, communication complexity grows quadratically, not linearly. Ten agents have 45 communication pairs and twenty have 190, more than four times as many. A hub-and-spoke topology keeps links linear, but piles that load onto the orchestrator. That is why the primer advises the minimum number of agents and notes most production systems use 3-7, not dozens.
   </details>

6. [explain] How do MCP, A2A, and AG-UI divide the work in a production agent stack?
   <details><summary>Answer</summary>

   MCP is vertical integration: it connects one agent to many tools and data sources. A2A is horizontal: it lets agents from different frameworks or vendors discover each other through Agent Cards and collaborate on tasks without exposing internal state. AG-UI is the presentation layer: a typed event stream (typically SSE over HTTP) between the agent backend and the user interface.
   </details>

7. [apply] Two agents run in parallel. One designs a REST API with path parameters, and the other builds the client expecting query parameters. Which failure mode is this, and how should the orchestrator have prevented it?
   <details><summary>Answer</summary>

   This is a parallel conflict: each agent is internally consistent, but their decisions are mutually incompatible. The orchestrator should define the interface contract before dispatching the parallel agents. Shared decisions should go in a coordination document that every agent reads.
   </details>

8. [recall] What is an A2A Agent Card?
   <details><summary>Answer</summary>

   A JSON descriptor of an agent's capabilities, published at a well-known URL. Other agents fetch the card to discover what the agent can do before sending it tasks. It is part of how A2A enables opaque collaboration across frameworks and vendors.
   </details>

---

## X. Key References

### Architecture and patterns

- **Origin 137.** "Multi-Agent Orchestration: Complete Architecture and Patterns." 2026. [o137.ai/en/blog/multi-agent-orchestration-architecture-patterns-complete-2026](https://www.o137.ai/en/blog/multi-agent-orchestration-architecture-patterns-complete-2026). Comprehensive taxonomy of hub-and-spoke, pipeline, DAG, and swarm patterns with communication protocols.
- **Towards AI.** "Multi-Agent or Single Agent? A Practitioner's Perspective." February 2026. [pub.towardsai.net](https://pub.towardsai.net/multi-agent-or-single-agent-a-practitioners-guide-to-choosing-the-right-architecture-e1f489917156). Practitioner framework for choosing architecture.
- **Towards AI.** "Why Your AI Orchestrator Should Never Write Code." March 2026. [building.theatlantic.com](https://building.theatlantic.com/why-your-ai-orchestrator-should-never-write-code-a1b5d1a2807d). The principle that coordinators decompose and delegate, never execute.

### Benchmarks and failure modes

> **Source note:** The quantitative claims in §I–§VI draw heavily from industry blogs and benchmark aggregators listed below. Where the original primary study (e.g., the Google/MIT controlled study) is available, prefer it; the blog posts are secondary summaries and their exact numbers have not been independently verified.

- **Swarm Signal.** "Single Agent vs Multi-Agent Systems 2026: When Swarms Help." 2026. [swarmsignal.net/single-vs-multi-agent-comparison-2026](https://swarmsignal.net/single-vs-multi-agent-comparison-2026/). Secondary analysis summarizing the Google/MIT study: 30K token threshold, 80.9% gain on parallelizable tasks, 39–70% degradation on sequential tasks, 64% of tasks single-agent wins.
- **Swarm Signal.** "Your Multi-Agent System Is Colliding." 2026. [swarmsignal.net/multi-agent-coordination-failure-modes-and-mitigation](https://swarmsignal.net/multi-agent-coordination-failure-modes-and-mitigation/). Blog: task interference, state desync, error cascades.
- **CrabTalk.** "Why multi-agent workflows fail in production." 2026. [crabtalk.ai/blog/multi-agent-coordination](https://www.crabtalk.ai/blog/multi-agent-coordination). Blog: context amnesia, parallel conflicts, cost explosion — practitioner failure analysis, not a controlled study.
- **Medium.** "The Multi-Agent Coordination Tax." February 2026. Blog: 42% coordination overhead on single handoffs, quadratic communication scaling.
- **Agent Harness.** "Multi-Agent Orchestration Frameworks Benchmark." 2026. [agent-harness.ai](https://agent-harness.ai/blog/multi-agent-orchestration-frameworks-benchmark-crewai-vs-langgraph-vs-autogen-performance-cost-and-integration-complexity/). Head-to-head latency, cost, and complexity benchmarks: LangGraph, CrewAI, AutoGen.

### Protocols

- **Google.** "Announcing the Agent2Agent Protocol (A2A)." April 2025. [developers.googleblog.com](https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability). A2A v1.0.0 (March 2026). 23K stars, 150+ organizations, JSON-RPC 2.0 over HTTPS. [github.com/google/A2A](https://github.com/google/A2A).
- **CopilotKit.** "Introducing AG-UI: The Protocol Where Agents Meet Users." 2025. [copilotkit.ai/blog/introducing-ag-ui](https://www.copilotkit.ai/blog/introducing-ag-ui-the-protocol-where-agents-meet-users). Event-driven agent-to-UI protocol over SSE.
- **Vishal Mysore.** "A2A, MCP, AG-UI: The Essential 2026 AI Agent Protocol Stack." Medium, 2026. How MCP (vertical/tools), A2A (horizontal/agents), and AG-UI (presentation/users) compose into a full stack.
- **Apigene.** "MCP vs A2A: When to Use Each Protocol." 2026. [apigene.ai/blog/mcp-vs-a2a-when-to-use-each-protocol](https://apigene.ai/blog/mcp-vs-a2a-when-to-use-each-protocol). MCP at 97M+ monthly downloads; A2A at v1.0.0.

### Frameworks

- **OpenAI.** Agents SDK. [openai.github.io/openai-agents-python](https://openai.github.io/openai-agents-python). Handoff-based multi-agent with five primitives. 19K+ stars.
- **AWS.** Strands Agents SDK. [strandsagents.com](https://strandsagents.com). Model-driven orchestration. Python + TypeScript. Apache 2.0. Used by Amazon Q Developer internally.
- **Google.** ADK 2.0 Alpha. [google.github.io/adk-docs](https://google.github.io/adk-docs/get-started/about/). Graph-based workflows, A2A native, multi-language.
- **Anthropic.** Claude subagents. [docs.anthropic.com/en/docs/claude-code/sub-agents](https://docs.anthropic.com/en/docs/claude-code/sub-agents). Subagent configuration via frontmatter, Task tool invocation, parallel execution.
- **Dev.to.** "The Multi-Agent Framework Wars: What Actually Works in Production (March 2026)." [dev.to/tahseen_rahman](https://dev.to/tahseen_rahman/the-multi-agent-framework-wars-what-actually-works-in-production-march-2026-4l6m).

### Fleet management

> Market-sizing numbers and incident-rate claims below come from analyst blogs, not peer-reviewed research. Treat them as directional, not precise.

- **Zylos Research.** "AI Agent Fleet Management and Multi-Instance Orchestration." February 2026. [zylos.ai/research/2026-02-19-ai-agent-fleet-management](https://zylos.ai/research/2026-02-19-ai-agent-fleet-management). Analyst report: market sizing ($7.8B → $52B by 2030), cloud platform comparison, configuration drift.
- **Zylos Research.** "AI Agent Observability: Health Monitoring and Diagnostic Patterns." March 2026. [zylos.ai/research/2026-03-07-ai-agent-observability](https://zylos.ai/research/2026-03-07-ai-agent-observability-health-monitoring-diagnostic-patterns). Analyst report: behavioral monitoring beyond uptime.
- **AI Magicx.** "Managing AI Agent Fleets: The Operations Playbook No One Is Talking About." 2026. [aimagicx.com/blog/managing-ai-agent-fleets](https://www.aimagicx.com/blog/managing-ai-agent-fleets-operations-playbook-2026). Blog: 3.2x more incidents with fleets vs. single agents (reported, not independently verified).

---

## XI. Glossary

| Term | Definition |
|------|-----------|
| **Orchestrator** | A coordinator agent that decomposes tasks and delegates to specialists without executing work itself |
| **Specialist / worker** | An agent with a narrow domain focus, invoked by an orchestrator for specific subtasks |
| **Handoff** | Transfer of full conversation control from one agent to another — the handing-off agent is done |
| **Agent-as-tool** | Invoking a child agent via a tool call — the parent stays in control and receives the result |
| **Swarm** | A set of agents that interact as peers with no hierarchy, reaching consensus through debate or voting |
| **Fleet** | A collection of agent instances managed as a group, sharing infrastructure, credentials, and observability |
| **Coordination tax** | The overhead (tokens, latency, errors) incurred by multi-agent communication and synchronization |
| **Error cascade** | When errors from upstream agents are accepted as valid input by downstream agents, amplifying mistakes |
| **Context amnesia** | When a subagent lacks the parent's context and redundantly re-discovers information already known |
| **Task interference** | When agents working on overlapping scopes produce conflicting outputs |
| **State desynchronization** | Loss of shared context or decisions during agent handoffs or transitions |
| **Configuration drift** | Gradual, undetected divergence of agent behavior from intended specifications |
| **Agent Card** | A2A concept: a JSON descriptor of an agent's capabilities, published at a well-known URL for discovery |
| **MCP** | Model Context Protocol — standard for connecting agents to tools and data sources (vertical integration) |
| **A2A** | Agent-to-Agent Protocol — standard for inter-agent collaboration across frameworks (horizontal integration) |
| **AG-UI** | Agent-User Interaction Protocol — event-driven standard for agent-to-frontend communication |
| **DAG** | Directed Acyclic Graph — a dependency graph where agents execute in topological order with parallelism |
| **Circuit breaker** | A pattern that suspends a failing agent after N consecutive errors to prevent cascade failures |
| **Hub-and-spoke** | Architecture where a central orchestrator delegates to peripheral specialist agents |
