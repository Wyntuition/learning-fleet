---
type: primer
title: Context Engineering and Prompt Engineering
status: review
node: ai-engineering.context-and-prompt-engineering
written: 2026-04-06
reviews: []
---
# Context Engineering and Prompt Engineering

What the model sees determines what it does. In 2026, the discipline formerly known as "prompt engineering" has been reframed as **context engineering** — the art and science of filling the context window with exactly the right information for the next step. This isn't about crafting clever sentences. It's about building systems that assemble, version, order, and manage everything the model reads before it writes a single token.

Hands-on lab: [Context and Prompt Lab](labs/context-and-prompt-lab.md)

Sister primers: [Agentic Harness Engineering](agentic-harness-engineering.md) · [Agentic Memory Systems](agentic-memory-systems.md) · [Agent Swarms and Fleets](agent-swarms-and-fleets.md)

Background — how the models underneath work: [Inference: From Probabilities to Text](../ai-foundations/inference-and-sampling.md), [Reasoning Models and Test-Time Compute](../ai-foundations/reasoning-models.md).

---

## I. From Prompt Engineering to Context Engineering

"Prompt engineering" was always a misnomer. Andrej Karpathy put it directly in mid-2025: "+1 for 'context engineering' over 'prompt engineering.'" Shopify CEO Tobi Lütke echoed it. Simon Willison noted that most people hear "prompt engineering" and think "typing things into a chatbot" — which undersells the discipline by orders of magnitude.

**The prompt is a subset of the context.** Context engineering encompasses everything the model sees:

| Component | Example |
|-----------|---------|
| System prompt | Role, constraints, tool docs, output format |
| User messages | The current request and prior conversation |
| Tool results | Output from function calls, API responses, file reads |
| Retrieved documents | RAG results, memory injections, knowledge graph extracts |
| Injected state | Current date, user identity, environment metadata |
| Conversation history | Prior turns, summaries, compacted segments |
| Few-shot examples | Input/output demonstrations |

The shift reflects a real architectural change. In 2023, most LLM applications were single-turn — a user typed a prompt, got a response. By 2026, the dominant pattern is agentic: multi-turn, tool-using, memory-augmented systems where the "prompt" the model sees is assembled dynamically from a dozen sources. The person writing the system prompt is doing maybe 20% of context engineering. The other 80% is retrieval pipelines, history management, tool-result injection, and context window strategy.

**The key insight:** The quality of the context — not the model — is the primary determinant of agent quality. Peer-reviewed research (February 2026) confirmed that frontier models benefit significantly from improved context structure, while model upgrades alone showed diminishing returns.

---

## II. System Prompt Architecture

A system prompt is not a paragraph of instructions. It is a structured document with named sections, ordered by priority, designed for both human maintenance and model attention.

### The Production Template

Top agent builders (Claude Code, Cursor, Devin, Codex) converge on a common architecture. Their system prompts use ~25 top-level XML or markdown sections as a structural scaffold. The sections serve three functions:

1. **Scoping** — rules in `<computer_use>` don't bleed into `<search_instructions>`
2. **Selective attention** — the model locates relevant sections quickly without scanning everything
3. **Cache stability** — sections update independently without invalidating the KV-cache prefix

### Recommended Section Ordering

Order matters. Place stable, high-priority content first (maximizes cache hits) and dynamic, lower-priority content last.

```xml
<!-- 1. Temporal grounding (stable, high-priority) -->
<context>
  Current date: 2026-04-06
  Environment: production
  User: platform-team/wyn
</context>

<!-- 2. Identity and role -->
<role>
  You are an infrastructure operations agent...
</role>

<!-- 3. Behavioral constraints (critical rules) -->
<constraints>
  - Never run destructive commands without approval
  - Always validate schemas before applying
</constraints>

<!-- 4. Tool documentation -->
<tools>
  <!-- Tool schemas, when/why to use each -->
</tools>

<!-- 5. Output format specifications -->
<output_format>
  Respond with structured JSON when returning findings...
</output_format>

<!-- 6. Few-shot examples (if static) -->
<examples>
  <example>...</example>
</examples>

<!-- 7. Dynamic context (injected per-turn) -->
<retrieved_context>
  <!-- Memory results, RAG results, injected state -->
</retrieved_context>
```

### Key Design Principles

**Temporal grounding at the head.** Hardcode current date, deployment environment, and user identity at the prompt opening. These facts are stable across turns and should never be invalidated by changes below them.

**Skills registry over inlined instructions.** Define skills declaratively with name, description, and filesystem path — not by inlining full instructions. The agent loads a skill's full text only when it is relevant (progressive disclosure).

**Deferred tool loading.** Keep tool definitions out of context until a step needs them, for example by discovering them through a tool-search step. Don't pay the token cost for 40 tool schemas when the agent only needs 3 for the current step. Anthropic's Tool Search Tool cut a 50+ tool MCP setup from ~77K to ~8.7K tokens of context before any work (November 2025).

**Modular composition.** Decompose system prompts into discrete, reusable components rather than monolithic instruction blocks. Production teams report up to 60% reduction in AI errors and 60–75% reduction in manual prompt maintenance time (AgentWiki, 2026).

---

## III. Instruction Design Principles

How you write instructions matters as much as what you write. These principles are empirically validated across Claude, GPT-4, and Gemini.

### Be Specific, Not Vague

| Bad | Good |
|-----|------|
| "Be careful with files" | "Never write to files outside the project directory" |
| "Respond appropriately" | "Respond with a JSON object containing `status`, `findings`, and `next_steps`" |
| "Optimize where possible" | "Use streaming responses for outputs exceeding 500 tokens" |

### Use Positive Instructions

Tell the model what to do, not what to avoid. Negative instructions ("don't hallucinate," "don't be verbose") are weaker than positive alternatives ("cite sources for every claim," "limit responses to 3 sentences").

### Structured Output Schemas

When you need structured output, specify the schema explicitly. Don't hope the model infers your desired format.

```
Respond with this exact JSON structure:
{
  "severity": "critical" | "warning" | "info",
  "resource": "<ARN or identifier>",
  "finding": "<one-sentence description>",
  "recommendation": "<actionable fix>"
}
```

### Delimiters for Section Boundaries

XML tags are the strongest delimiter for Claude. Markdown headers work well for GPT-4 and Gemini. Whatever you choose, be consistent.

```xml
<task>Analyze the IAM policy and identify overly permissive statements.</task>

<context>The policy is attached to a role assumed by GitHub Actions
for CI/CD deployments to production.</context>

<constraints>
- Flag any use of Resource: "*"
- Flag any Action that includes admin or full-access permissions
- Ignore read-only permissions on CloudWatch and S3
</constraints>
```

Claude 4.5 and later models prioritize literal interpretation over assumed intent. XML tags provide the explicit structural scaffolding these models need to avoid ambiguity. Anthropic reports 30–40% accuracy improvements on complex analysis when using `<thinking>` tags to request step-by-step reasoning.

### The "Brutal Specificity" Rule

Modern frontier models are better at following instructions — but also more sensitive to contradictions and ambiguity. A vague instruction that GPT-3.5 would charitably interpret, Claude 4.5 will follow literally and produce unexpected results. Be precise.

---

## IV. Few-Shot Prompting

Few-shot examples remain one of the most reliable techniques for steering model behavior. The key question is always: which examples, and how many?

### When to Use Few-Shot

- **Format compliance** — when the output must follow a specific structure
- **Domain-specific conventions** — when the model needs to learn your naming conventions, error formats, or reporting style
- **Edge case coverage** — showing the model how to handle unusual inputs
- **Classification tasks** — demonstrating category boundaries

### How Many Examples

| Count | Effect |
|-------|--------|
| 0 (zero-shot) | Baseline. Works for simple, well-understood tasks. |
| 1–2 | Strong accuracy gains. Best bang-per-token. |
| 3–5 | Diminishing returns begin. Sweet spot for most tasks. |
| 5+ | Token cost increases linearly while gains usually flatten. Justify with evals; complex tasks can still improve. |

### Quality Over Quantity

A single high-quality example outperforms five mediocre ones. Poorly chosen examples actively degrade performance below zero-shot baselines (Rephrase, 2026). Even single-token inconsistencies in example outputs compound into systematic errors.

**What makes a good example:**
- Covers a representative case, not an outlier
- Shows the exact output format you expect
- Includes reasoning if you want the model to show its work
- Is internally consistent — no contradictions between examples

### Dynamic Few-Shot Selection

Static examples are a blunt instrument. Dynamic few-shot selection retrieves the most relevant examples based on the current input.

**How it works:** Store your examples in an indexed dataset. At inference time, embed the current input, retrieve the top-k most similar examples, and inject them into the prompt. LangSmith and DSPy both support this natively.

**Why it matters:** Dynamic selection outperforms static examples because the model sees demonstrations that are structurally similar to the current task (LangChain, 2025). The CASE algorithm (ICML 2025) achieves 7x speedup in runtime and 87% reduction in LLM calls for exemplar selection without sacrificing performance.

---

## V. Chain-of-Thought and Reasoning

### Standard Chain-of-Thought

Prompting with "think step by step" or "explain your reasoning" forces the model to generate intermediate reasoning tokens before producing a final answer. This remains effective for multi-step problems — but with a critical caveat: on 2026 frontier models, forced CoT on simple tasks adds latency and cost with little or no accuracy gain, and it can make answers more variable.

**Rule of thumb:** Reserve explicit CoT for tasks with 3+ logical steps. Simple classification, extraction, and formatting tasks don't benefit.

### Extended Thinking and Reasoning Tokens

Extended thinking (Claude) and reasoning tokens (o3, o4-mini) are fundamentally different from prompted CoT. The model is specifically trained to use an internal thinking phase productively — generating hidden reasoning tokens before producing the final answer.

| Capability | Standard CoT | Extended Thinking (Claude) | o3/o4-mini Reasoning |
|------------|-------------|---------------------------|---------------------|
| Mechanism | User-prompted, visible tokens | Trained internal phase, hidden tokens | Trained internal phase, hidden tokens |
| Math (AIME) | ~40% | ~90% | ~90% |
| PhD-level science | ~55% | ~80% | ~80% |
| Code generation | ~30% | ~70% | ~65% |
| Simple Q&A | ~95% | ~95% (no gain) | ~95% (no gain) |

### When Extended Thinking Helps

- Multi-step logical reasoning
- Debugging complex failures (race conditions, intermittent errors)
- Architecture decisions with interacting constraints
- Security analysis
- Any task with verifiable correctness

### When It Hurts

- Simple code generation and refactoring
- Summarization
- Straightforward Q&A
- Tasks where latency matters more than accuracy

### Thinking Controls

As of November 2026, the major providers have moved from fixed thinking-token budgets to coarse effort levels, with the model deciding how much to think within them. Anthropic's current models use adaptive thinking steered by an effort setting (`low`, `medium`, `high`, and on some models `xhigh` and `max`). The older fixed `budget_tokens` mode is deprecated and rejected by Claude 4.7 and later. OpenAI exposes `reasoning.effort`. Effort is a behavioral signal, not a strict cap, so measure actual token use per task class.

| Task complexity | Starting effort |
|-----------------|-----------------|
| Simple classification, extraction, routine Q&A | `low` (or a non-reasoning model) |
| Moderate analysis | `medium` |
| Complex multi-step reasoning, debugging, security analysis | `high` |
| Hardest research-grade problems, latency no concern | `xhigh`/`max` where offered |

See [Reasoning Models and Test-Time Compute](../ai-foundations/reasoning-models.md) for why these models think, and why more thinking can be waste on easy tasks.

### Chain of Draft

An emerging alternative (Xu et al., February 2025): Chain of Draft (CoD) reduces reasoning token consumption by 80–92% compared to standard CoT while maintaining competitive accuracy. The model generates minimal intermediate steps — just enough to stay on track. Useful when you need some reasoning but can't afford full CoT token costs.

---

## VI. Structured Generation

When you need guaranteed valid output — not "please try to output JSON" but "the output will be valid JSON, always" — you need structured generation.

### API-Level JSON Mode

Most providers now offer JSON mode or structured output parameters:

```python
response = client.chat.completions.create(
    model="gpt-4o",
    response_format={"type": "json_schema", "json_schema": schema},
    messages=[...]
)
```

Claude uses `tool_use` with a schema definition to achieve the same effect. The model is constrained to produce output matching the schema.

### Constrained Decoding (Outlines, Guidance)

For self-hosted models, libraries like **Outlines** (dottxt-ai) and **Guidance** (Microsoft) apply token-level constraints during generation:

- Build a finite state machine (FSM) from a JSON schema, regex, or context-free grammar
- At each decoding step, mask logits for tokens that would produce invalid output
- Result: 100% schema compliance with zero retries

**Supported constraint types:**
- Pydantic models / JSON Schema
- Regex patterns (phone numbers, dates, identifiers)
- Context-free grammars in EBNF (code, math expressions, custom DSLs)
- Choice constraints (classification into fixed categories)

**Production integration:** Outlines works with vLLM, llama.cpp, and HuggingFace Transformers. No retry loops, no validation failures, no wasted tokens on invalid output.

### When to Use What

| Approach | Use when | Tradeoff |
|----------|----------|----------|
| Prompt-based ("respond in JSON") | Prototyping, non-critical paths | ~90% compliance, retries needed |
| API JSON mode | Using a hosted API, need reliability | Provider-dependent, slightly higher latency |
| `tool_use` schemas | Agent tool calls, function outputs | Strong compliance, natural fit for agents |
| Constrained decoding (Outlines) | Self-hosted, need 100% compliance | Requires library integration, local models only |
| Grammar-based (EBNF) | Custom DSLs, code generation | Complex setup, experimental performance |

---

## VII. Context Window Strategies

Context windows are expensive real estate. Every token you include displaces a token the model could use for reasoning. The engineering challenge is maximizing signal density.

### The "Lost in the Middle" Problem

Models exhibit a U-shaped attention pattern (Liu et al., 2023; confirmed through 2026): they attend strongly to the beginning and end of context while underweighting content in the middle. At positions 40–60% through the context, relevant information is significantly more likely to be missed.

**Proposed causes** (the mechanism is still debated):
1. **Causal attention masking** — early tokens accumulate attention from every subsequent token
2. **Positional encoding bias** — beginning and end tokens have stronger signals from initial position embeddings and recency effects

### Mitigation Strategies

| Strategy | How it works | When to use |
|----------|-------------|-------------|
| **Critical content at extremes** | Place the most important information in the first 15% and last 15% of context | Always — this is free |
| **Query-anchored placement** | Position retrieved documents by relevance to the current query, not by document order | RAG pipelines |
| **Chunking with summaries** | Break long documents into chunks with per-chunk summaries | Document processing |
| **Progressive disclosure** | Load detail on demand rather than stuffing everything upfront | Agent tool calls |
| **Attention calibration** | Google's "found-in-the-middle" technique calibrates positional bias, improving RAG performance by up to 15 percentage points | If your provider supports it |

### What to Include vs. Exclude

**Include:**
- Current task description and constraints
- Relevant tool results (recent, actively needed)
- Retrieved context that scores above a relevance threshold
- Session summary of key decisions
- Few-shot examples (if dynamic, only the most relevant)

**Exclude:**
- Full tool outputs that have already been processed (replace with references)
- Conversation turns that have been superseded by later decisions
- Boilerplate, headers, and formatting noise from retrieved documents
- Tool schemas for tools the agent won't need this turn

### The 70% Rule

Context quality degrades well before the window is full. Research from Chroma (2025) showed all 18 frontier models tested exhibit performance degradation as context length increases — even below the advertised maximum. The issue is signal dilution, not capacity.

**Practical rule:** Trigger compaction or context management when usage exceeds 70–80% of window capacity. Maintain a 20K+ token reserve for the model's working space.

---

## VIII. Prompt Versioning and Management

Prompts are code. Treat them that way.

### The Problem with Unversioned Prompts

The most common prompt anti-pattern in production: someone edits a system prompt in a config file, deploys it, and three days later nobody knows why agent quality dropped. There's no diff, no rollback, no A/B comparison. This is the "prompt-and-pray" pattern, and it is endemic.

### Prompts as Code Artifacts

| Practice | Implementation |
|----------|---------------|
| Version control | Store prompts in git alongside application code |
| Immutable versions | Every change creates a new version with a commit hash |
| Environment aliases | "production", "staging", "canary" point to specific versions |
| Diff and review | PRs for prompt changes, with side-by-side comparison |
| Rollback | Revert to a previous version without code deployment |

### Prompt Registries (2026)

Dedicated prompt registries have emerged as infrastructure:

- **MLflow Prompt Registry** — git-inspired commit-based versioning with diff views, aliases, and lineage tracking connecting prompts to experiments and evaluations
- **Vertex AI Prompt Registry** — Google's managed offering with version management and evaluation integration
- **Databricks Unity Catalog** — access control, audit trails, and prompt versioning integrated with ML platform

### CI/CD for Prompts

The 2026 state of the art: evaluation-gated deployment pipelines.

```
prompt change → run eval suite → pass threshold? → deploy to staging
                                                  → A/B test vs. production
                                                  → promote or rollback
```

- **LangSmith Eval Gates** — native CI/CD integration that blocks merges when eval scores drop
- **Langfuse 3.0** — open-source tracing with built-in A/B testing and cost attribution
- **Humanloop** — visual versioning with automatic regression testing

**The key principle:** No prompt change reaches production without an eval run. Prompt quality is measurable, and regressions are catchable — if you build the pipeline.

---

## IX. Dynamic Context Injection

Static system prompts are a starting point. Production agents assemble context dynamically at runtime.

### The Context Assembly Pipeline

```
User message arrives
  → Query memory system (vector search, graph traversal)
  → Query tool catalog (which tools are relevant?)
  → Retrieve few-shot examples (dynamic selection)
  → Check conversation state (summary, key decisions)
  → Assemble system prompt + injected context
  → Set token budget for each section
  → Send to model
```

### RAG Integration

Retrieval-Augmented Generation injects external knowledge at inference time. The engineering decisions:

| Decision | Options | Recommendation |
|----------|---------|----------------|
| Retrieval method | Vector similarity, keyword (BM25), hybrid | Hybrid (vector + keyword) for best recall |
| Chunk size | 256–2048 tokens | 512–1024 for most use cases |
| Top-k results | 1–20 | 3–5 to avoid context flooding |
| Relevance threshold | Score cutoff | Set empirically; reject low-confidence results |
| Placement in context | Before instructions, after instructions, as tool results | After instructions, clearly delimited |

### Balancing Injected Context with Instructions

There is a fixed token budget. Every token of retrieved context displaces a token of instructions or reasoning space. Production systems report 60–80% cost reductions with effective context management versus naive "stuff everything" approaches.

**Budget allocation heuristic:**
- System prompt + instructions: 15–25% of window
- Retrieved/injected context: 10–20%
- Conversation history: 20–30%
- Model working space (reasoning + output): 30–40%

### Memory System Integration

When an agent has a memory layer (see [Agentic Memory Systems](agentic-memory-systems.md)), dynamic injection is how stored knowledge reaches the model:

1. Embed the current user message
2. Query the vector/graph store for relevant memories
3. Rank by relevance × recency
4. Inject with a preamble: "Relevant context from previous sessions:"
5. Cap at a token budget (e.g., 2K–4K tokens)

---

## X. Multi-Turn Conversation Management

Conversations grow. The context window doesn't. Every multi-turn agent needs a strategy for this.

### Techniques by Sophistication

**1. Sliding window** — keep the last N messages, drop everything else. Simple and cheap but brutal — you lose context from earlier in the conversation even if it's critical.

**2. Token-based trimming** — trim history by token count, not message count. Preserve message boundaries and prioritize recency. Better than a message-count window because messages vary wildly in size.

**3. Summarization** — compress older turns into a rolling summary. Keep recent messages verbatim, summarize everything before a threshold. LangChain's `ConversationSummaryBufferMemory` implements this.

**4. Tool-result clearing** — remove the contents of old tool results while preserving the record that the call happened. The model knows "I read the file" but doesn't carry the full file contents anymore. Critical insight: tool results are re-fetchable; conversation messages are not.

**5. Server-side compaction** — Claude's compaction API (beta, January 2026) generates a high-fidelity summary server-side when input tokens exceed a threshold. The pre-compaction messages are dropped. More efficient than client-side summarization because the model's latent understanding is partially preserved.

**6. Conversation branching** — for long, multi-topic sessions, split the conversation into branches. Each branch carries its own history and context. The parent branch holds shared context. This prevents a debugging digression from polluting the context for a deployment task.

### Implementation Guidance

- **Trigger compaction proactively** — don't wait until the window is full. Trigger at 70–80% capacity.
- **Tell the user** — if context is truncated, say so. "I've lost earlier context" is better than silently degraded answers.
- **Preserve decision boundaries** — when summarizing, keep the final decision from each topic, not just a vague summary.
- **Track what was compacted** — maintain a metadata record of what was dropped. If the model needs it later, it can re-retrieve from memory or ask the user.

---

## XI. Anti-Patterns

These are the patterns that waste tokens, degrade quality, and create maintenance nightmares. Every team hits them.

### 1. Prompt Stuffing

Cramming everything into context because "more information is better." It is not. Signal dilution is real. At 100K tokens, models perform measurably worse than at 20K tokens if most of the content is noise.

### 2. The Mega-Prompt Manifesto

System prompts exceeding 800 tokens start showing instruction adherence degradation. A 400+ line system prompt with elaborate persona descriptions, backstory, and vibes creates internal contradictions and priority conflicts that the model cannot resolve.

**Fix:** Modular composition. Break the monolith into sections loaded on demand.

### 3. Instruction Contradiction

"Be concise" and "provide detailed explanations" in the same prompt. "Never use external APIs" alongside a tool definition that calls an external API. Models handle contradictions by picking one instruction semi-randomly — the one that gets more attention weight wins.

**Fix:** Audit your system prompt for contradictions. Establish explicit priority ordering when constraints genuinely conflict.

### 4. Negative Instructions

"Don't hallucinate." "Don't be verbose." "Don't make things up." Negative instructions are weaker than positive alternatives because the model must first represent the forbidden behavior, then negate it.

**Fix:** "Cite sources for every factual claim." "Limit responses to 3 sentences." "Say 'I don't know' when you lack information."

### 5. Prompt-and-Pray

Editing prompts without versioning, evaluation, or rollback capability. Someone improves the prompt for one use case and silently breaks three others.

**Fix:** Version control, eval suites, A/B testing. See §VIII.

### 6. Elaborate Persona Prompts

"You are a wise, experienced cloud architect named Sage who has been working in the industry for 30 years and values simplicity above all else..." This kind of elaborate persona prompting often hurts reliability on 2026 models by introducing task-irrelevant bias without improving output quality.

**Fix:** State the expertise level and constraints directly. "You are a cloud infrastructure expert. Prioritize security over convenience."

### 7. Forced CoT on Simple Tasks

Prepending "think step by step" to every prompt, regardless of task complexity. On 2026 frontier models, this adds latency on simple tasks with little or no accuracy benefit.

**Fix:** Reserve CoT for tasks with 3+ logical steps.

---

## XII. The Meta-Prompt: Using LLMs to Optimize Prompts

The most effective prompts in 2026 are not written by humans alone — they're optimized by LLMs.

### DSPy: Programmatic Prompt Optimization

DSPy (Stanford, 2024–2026) treats prompts as learnable parameters. Instead of hand-crafting instructions, you define the task structure and let the optimizer find the best prompt.

**How it works:**
1. Define **signatures** — input/output specifications
2. Define **modules** — reasoning strategies (ChainOfThought, ReAct, etc.)
3. Define **metrics** — scoring functions for output quality
4. Provide **training data** — examples the optimizer uses

The optimizer produces a program with tuned instructions, selected few-shot examples, and prompt structures. Benchmarks show 10–40% quality improvement over manual prompting on structured tasks.

**Key optimizers:**
- **MIPROv2** — proposes and explores better natural-language instructions through bootstrapping and discrete search
- **BootstrapFewShot** — generates complete demonstrations for every stage of a pipeline
- **GRPO** — group relative policy optimization for modular reinforcement learning

### Meta-Prompting by Hand

Even without DSPy, you can use an LLM to improve prompts:

1. Write a first-draft prompt
2. Run it on 20–50 representative inputs
3. Identify failure modes
4. Ask a separate LLM: "Here is my prompt, here are the failures. Rewrite the prompt to fix these failure modes while preserving the successes."
5. Run the revised prompt on the same inputs + new test cases
6. Iterate

This is manual prompt search — slower than DSPy but requires no framework setup.

### The Prompt Optimization Frontier

Prompt optimization is converging with fine-tuning. DSPy's **BetterTogether** strategy combines prompt optimization with weight optimization. The **BootstrapFinetune** optimizer finetunes model weights using datasets built during prompt optimization. The boundary between "prompting" and "training" is dissolving.

---

## Check Your Understanding

Answer each question before opening its answer. Run `bun run learn -- quiz ai-engineering.context-and-prompt-engineering` to record how you did and schedule reviews.

1. [explain] Why should a system prompt put stable, high-priority content (date, environment, role, constraints) first and per-turn dynamic context last?
   <details><summary>Answer</summary>

   Stable content at the head keeps the prompt prefix identical across turns, which maximizes KV-cache hits. Sections below can then change without invalidating the cached prefix above them. Dynamic content such as retrieved memories changes every turn, so it belongs at the end where its churn costs the least.
   </details>

2. [apply] Your agent's system prompt inlines full instructions for 30 skills and schemas for 40 tools, but any given step uses about 3 tools. What would you change?
   <details><summary>Answer</summary>

   Replace inlined skill instructions with a skills registry that lists each skill's name, description, and path, and load detail only when needed (progressive disclosure). Use deferred tool loading so tool schemas stay out of context until a step needs them, for example by discovering them through a tool-search step. The primer cites Anthropic's Tool Search Tool cutting a large MCP tool setup from about 77K to about 8.7K tokens of upfront context.
   </details>

3. [misconception] "Our model has a 200K-token window, so we should fill it with every document that might be relevant. More information is always better." What is wrong with this?
   <details><summary>Answer</summary>

   Quality degrades well before the window is full: Chroma found all 18 frontier models tested got worse as context grew, even below the advertised maximum, because irrelevant tokens dilute the signal. Content in the middle of long contexts is also more likely to be missed. The primer recommends triggering compaction at 70-80% usage and keeping a 20K+ token reserve for the model's working space.
   </details>

4. [explain] Why does the primer advise placing the most important information in the first and last 15% of the context?
   <details><summary>Answer</summary>

   Models show a U-shaped attention pattern ("lost in the middle"): they attend strongly to the beginning and end of context and underweight the middle, where relevant information at 40-60% depth is more likely to be missed. Proposed causes include causal attention masking, which lets early tokens accumulate attention, and positional encoding bias favoring the start and recent tokens; the mechanism is still debated. Placing critical content at the extremes costs nothing.
   </details>

5. [apply] A long debugging session has accumulated dozens of large file reads, and context usage just passed 75%. Which technique should you reach for first, and why?
   <details><summary>Answer</summary>

   Clear old tool results: remove the file contents but keep the record that each read happened. Tool results are re-fetchable, while conversation messages are not, so this frees the most space with the least loss. You are already in the 70-80% range where compaction should trigger, and you should track what was dropped so it can be re-retrieved if needed.
   </details>

6. [misconception] "Adding 'think step by step' to every prompt is a free accuracy boost." What is wrong with this claim?
   <details><summary>Answer</summary>

   It is not free: chain-of-thought spends extra tokens and latency on every call. On 2026 frontier models, forcing it on simple tasks buys little or no accuracy, and it can make answers more variable. The primer's rule of thumb is to reserve explicit CoT for tasks with 3+ logical steps. Simple classification, extraction, formatting, and summarization tasks do not benefit.
   </details>

7. [apply] A self-hosted model must emit JSON that always validates against a schema, because a downstream parser crashes on invalid input. Which approach fits, and why not just ask for JSON in the prompt?
   <details><summary>Answer</summary>

   Use constrained decoding with a library like Outlines or Guidance, which builds a finite state machine from the schema and masks logits for invalid tokens at each step. That gives 100% schema compliance with zero retries. Prompt-based "respond in JSON" achieves only about 90% compliance and needs retries, which is not acceptable when invalid output crashes the parser.
   </details>

8. [recall] How many few-shot examples does the primer recommend for most tasks?
   <details><summary>Answer</summary>

   Three to five examples is the sweet spot for most tasks, where diminishing returns begin. One or two examples give the best gain per token. Beyond five, token cost rises linearly while gains usually flatten (complex tasks can still improve, so justify more with evals), and quality matters more than count because poor examples can drop performance below zero-shot.
   </details>

---

## Key References

### Context Engineering (The Shift)
- **Karpathy, Andrej.** "+1 for 'context engineering' over 'prompt engineering.'" June 2025. The tweet that named the paradigm shift.
- **Willison, Simon.** "Context engineering." June 2025. [simonwillison.net/2025/Jun/27/context-engineering](https://simonwillison.net/2025/Jun/27/context-engineering/). Analysis of why the term matters.
- **Lütke, Tobi.** Shopify CEO's endorsement of context engineering terminology, 2025.

### System Prompt Architecture
- **AgentPatterns.ai.** "Production System Prompt Architecture and Techniques." 2026. XML-sectioned concern isolation, deferred tool loading, skills registry pattern.
- **Anthropic.** "Introducing advanced tool use on the Claude Developer Platform." November 24, 2025. [anthropic.com/research/advanced-tool-use](https://www.anthropic.com/research/advanced-tool-use). Tool Search Tool with `defer_loading`: ~77K to ~8.7K tokens of upfront context.
- **AgentWiki.** "System Prompt Composition: Building Effective System Prompts from Identity and Skills." 2026. Modular composition reducing errors by 60%.
- **Anthropic.** Claude system prompt best practices. 2026. [docs.anthropic.com/claude/docs/use-xml-tags](https://docs.anthropic.com/claude/docs/use-xml-tags).

### Reasoning and Chain-of-Thought
- **Xu et al.** "Chain of Draft: Efficient LLM Reasoning." February 2025. 80–92% token reduction vs. standard CoT.
- **Anthropic.** "Extended thinking" and "Effort" documentation. Accessed November 2026. Adaptive thinking, effort levels, and the deprecation of `budget_tokens`. https://platform.claude.com/docs/en/build-with-claude/extended-thinking

### Structured Generation
- **Outlines (dottxt-ai).** Token-level constrained generation via FSMs. JSON schema, regex, and grammar support. [github.com/dottxt-ai/outlines](https://github.com/dottxt-ai/outlines).
- **Guidance (Microsoft).** Constrained generation library. [github.com/guidance-ai/guidance](https://github.com/guidance-ai/guidance).

### Few-Shot and Dynamic Selection
- **LangChain.** "Dynamic few-shot examples with LangSmith datasets." 2025. [blog.langchain.com/dynamic-few-shot-examples-langsmith-datasets](https://blog.langchain.com/dynamic-few-shot-examples-langsmith-datasets).
- **Purohit et al.** "CASE: Sample Efficient Demonstration Selection for In-Context Learning." ICML 2025. 7x speedup, 87% reduction in LLM calls.

### Context Window Research
- **Liu et al.** "Lost in the Middle: How Language Models Use Long Contexts." 2023. The original U-shaped attention finding, confirmed through 2026.
- **Google Research.** "Found in the Middle: Calibrating Positional Attention Bias." 2024. Up to 15pp improvement on RAG tasks.
- **Chroma.** Context rot research. 2025. All 18 frontier models degrade as context increases.

### Prompt Optimization
- **DSPy (Stanford NLP).** "Declarative Self-improving Python." 2024–2026. [dspy.ai](https://dspy.ai). 10–40% quality improvement over manual prompting.
- **MLflow.** Prompt Registry. 2026. [mlflow.org/prompt-registry](https://mlflow.org/prompt-registry). Git-inspired prompt versioning.

### Prompt Management and CI/CD
- **LangSmith.** Eval gates for CI/CD. 2026. Blocks merges when eval scores drop.
- **Langfuse 3.0.** Open-source tracing with A/B testing. 2026.
- **Humanloop.** Visual prompt versioning with regression testing. 2026.

### Anti-Patterns
- **Rephrase.** "The Anti-Prompting Guide: 12 Prompt Patterns That Used to Work." 2026. Outdated patterns that now degrade model performance.
- **Rephrase.** "6 Prompt Failure Modes That Show Up at Scale." 2026. Instruction drift, priority conflicts.

---

## Glossary

| Term | Definition |
|------|-----------|
| **Context engineering** | The discipline of assembling everything the model sees — system prompt, messages, tool results, retrieved documents, injected state — to maximize output quality |
| **System prompt** | The initial instruction set provided to the model before user messages, defining role, constraints, tools, and output format |
| **Few-shot prompting** | Including input/output examples in the prompt to demonstrate desired behavior |
| **Dynamic few-shot** | Selecting few-shot examples at runtime based on similarity to the current input, rather than using a fixed set |
| **Chain-of-thought (CoT)** | Prompting the model to generate intermediate reasoning steps before producing a final answer |
| **Extended thinking** | Model-native reasoning phase (Claude, o3) using hidden tokens, trained specifically for productive internal deliberation |
| **Chain of Draft (CoD)** | A token-efficient alternative to CoT that generates minimal intermediate steps (80–92% fewer tokens) |
| **Structured generation** | Constraining model output to conform to a schema (JSON, regex, grammar) at the decoding level, not just via instructions |
| **Constrained decoding** | Token-level enforcement of output structure using FSMs and logit masking during generation |
| **Lost in the Middle** | The tendency of models to underweight content in the middle of long contexts, attending most to beginning and end |
| **Context rot** | Performance degradation as context fills with tokens, even below the maximum window size, due to signal dilution |
| **Prompt registry** | A versioned repository for prompt templates with commit history, environment aliases, and evaluation integration |
| **Eval gate** | A CI/CD checkpoint that blocks prompt deployment if evaluation scores drop below a threshold |
| **Compaction** | Replacing older conversation turns with a compressed summary to free context space |
| **Tool-result clearing** | Removing old tool output contents from context while preserving the record that the call happened |
| **Sliding window** | Keeping only the most recent N messages in context, dropping older turns |
| **Token budget** | A fixed allocation of tokens for a specific section of context (e.g., 4K tokens for retrieved memories) |
| **DSPy** | A framework that treats prompts as learnable parameters and uses optimizers to find effective instructions and examples automatically |
| **Meta-prompting** | Using an LLM to generate, evaluate, and refine prompts for another LLM |
| **Prompt-and-pray** | The anti-pattern of editing prompts without version control, evaluation, or rollback capability |
| **Signal dilution** | The mechanism by which irrelevant tokens in context compete for attention with relevant ones, reducing output quality |
| **Progressive disclosure** | Loading detail on demand rather than including everything in the initial context, reducing token cost |
| **RAG** | Retrieval-Augmented Generation — querying external knowledge at inference time and injecting it into context |
| **KV-cache** | Key-value cache that stores computed attention states, enabling faster inference when the prompt prefix is stable across turns |
