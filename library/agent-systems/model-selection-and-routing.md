# Model Selection and Routing

In early 2026, there are more capable models available than any team can evaluate, and the cost spread between them is over 100x for equivalent tasks. Picking the right model — and more importantly, building the infrastructure to route requests to the right model at the right time — has become a core engineering discipline. Get it wrong and you're either burning money on overqualified models or shipping broken answers from underqualified ones.

Hands-on lab: [Model Selection Lab](labs/model-selection-lab.md)

Sister primers: [Agentic Harness Engineering](agentic-harness-engineering.md) covers the runtime that wraps these models. [Agentic Memory Systems](agentic-memory-systems.md) covers what the model remembers across turns. [Agent Swarms and Fleets](agent-swarms-and-fleets.md) covers multi-agent coordination where model selection becomes a fleet-level concern.

---

## I. The Model Landscape (Early 2026)

The frontier has fragmented. There is no single best model — there are best models *for specific tasks at specific price points*.

| Provider | Model | Input $/1M | Output $/1M | Context | Strengths |
|----------|-------|-----------|-------------|---------|-----------|
| OpenAI | GPT-4.1 | $2.00 | $8.00 | 1M | Balanced general-purpose, strong tool calling |
| OpenAI | GPT-4.1 mini | $0.40 | $1.60 | 1M | Cost-efficient, fast |
| OpenAI | o3 | ~$10.00 | ~$40.00 | 200K | Top-tier reasoning (MATH 97.3%, AIME 91.7%) |
| Anthropic | Claude Sonnet 4 | $3.00 | $15.00 | 200K | Best coding quality, type safety, instruction following |
| Anthropic | Claude Opus 4 | $5.00 | $25.00 | 200K | Complex multi-step reasoning, agentic tasks |
| Anthropic | Claude Haiku 3.5 | $0.80 | $4.00 | 200K | Fast, cheap, good enough for many tasks |
| Google | Gemini 2.5 Pro | $1.25 | $10.00 | 2M | Longest context, best price-performance ratio |
| Google | Gemini 2.5 Flash | $0.15 | $0.60 | 1M | Fastest frontier model, strong multimodal |
| Meta | Llama 4 Maverick | Free (self-hosted) | — | 1M | Open-weight, 128-expert MoE, strong multilingual |
| DeepSeek | DeepSeek-V3 | $0.27 | $1.10 | 128K | Frontier quality at commodity price |
| DeepSeek | DeepSeek-R1 | $0.55 | $2.19 | 128K | Reasoning competitive with o3, MIT license |
| Mistral | Mistral Small 3.2 | $0.06 | $0.18 | 128K | Cheapest capable model, good for classification |
| Alibaba | Qwen 2.5-72B | Free (self-hosted) | — | 128K | Open-weight, strong in CJK languages |
| Cohere | Command R+ | $2.50 | $10.00 | 128K | RAG-optimized, enterprise search |

### Key dynamics

- **Convergence on core capabilities.** Most frontier models score 85%+ on standard benchmarks. The gap between #1 and #5 is narrower than the gap between any of them and models from 18 months ago.
- **Differentiation by specialty.** Claude dominates coding and instruction following. Gemini wins on context length and multimodal. o3 and R1 lead on hard reasoning. Mistral and Gemini Flash win on cost-per-quality.
- **Open-weight models closing the gap.** Llama 4, DeepSeek-V3, and Qwen 2.5 are competitive with closed models from 6–12 months prior. For many production tasks, the quality gap no longer justifies the cost premium.
- **Pricing race to the bottom.** Input token costs dropped 5–8x across the board from early 2025 to early 2026. The competitive pressure from DeepSeek and open-weight models is forcing margin compression across all providers.

---

## II. The Model Selection Matrix

Model selection is a constraint satisfaction problem, not a rankings exercise. You're matching capability requirements against operational constraints.

### Capability axes

| Capability | Models that excel | Notes |
|-----------|------------------|-------|
| Code generation | Claude Sonnet/Opus 4, GPT-4.1, DeepSeek-V3 | Claude produces the most type-safe, production-ready code |
| Complex reasoning | o3, DeepSeek-R1, Claude Opus (extended thinking) | Reasoning models use 3–10x more tokens |
| Tool calling / function use | GPT-4.1, Claude Sonnet 4, Gemini 2.5 Pro | Test your actual tool schemas — benchmark scores don't predict real-world schema adherence |
| Long context (>200K) | Gemini 2.5 Pro (2M), GPT-4.1 (1M), Llama 4 (1M) | Effective context < advertised context for all models |
| Structured output (JSON) | GPT-4.1 (constrained decoding), Claude Sonnet 4 | OpenAI's structured outputs guarantee valid JSON schema |
| Multilingual | Qwen 2.5, Llama 4, Gemini 2.5 | For CJK, test specific models — English benchmark scores don't transfer |
| Multimodal (vision, audio) | Gemini 2.5, GPT-4.1, Claude Sonnet 4 | Gemini native multimodal; Claude added vision but no audio |

### Constraint axes

| Constraint | Impact on selection |
|-----------|-------------------|
| Latency < 500ms TTFB | Eliminates reasoning models; favors Flash, Haiku, small local models |
| Budget < $100/day | Eliminates Opus, o3 at volume; favors mini, Flash, Haiku, or local |
| Data sovereignty / privacy | Eliminates US cloud providers for some orgs; favors local or EU providers |
| Offline / air-gapped | Must use local models — see §VII |
| Deterministic output | Favors constrained decoding (OpenAI structured outputs, Outlines for local) |

### The decision heuristic

1. List the capabilities you actually need (not want)
2. List your hard constraints (latency, cost ceiling, data residency)
3. Filter to models that satisfy both
4. Among candidates, pick the cheapest one that meets your quality bar
5. Build routing so you can change this answer per-request (see §V)

---

## III. Benchmarks and Why They're Broken

Benchmarks are necessary for initial filtering. They are insufficient for production decisions. Use them to narrow the field, then run your own evals.

### The standard suite (March 2026)

| Benchmark | What it measures | Status |
|-----------|-----------------|--------|
| MMLU / MMLU-Pro | Broad knowledge (57/14 subjects) | Contaminated — scores inflated 8–15 points (Digiteria Labs, 2026) |
| HumanEval / MBPP | Code generation | Saturated — frontier models all score 90%+; poor predictor of real coding |
| SWE-bench Verified | Real-world software engineering | Abandoned by OpenAI (Feb 2026) — 59.4% of test cases found flawed |
| SWE-bench Pro | Successor to Verified | Newer, less contaminated, but still single-repo focused |
| GPQA Diamond | Graduate-level science questions | Currently the best reasoning discriminator |
| Chatbot Arena (LMSYS) | Human preference rankings (Elo) | Most reliable signal but slow-updating and biased toward verbosity |
| LiveBench | Monthly-refreshed questions | Anti-contamination by design; gaining traction |
| Aider polyglot | Multi-language code editing | Practical for coding agents; tests edit-apply not just generation |

### Why benchmarks mislead

**Contamination is pervasive.** OpenAI's February 2026 analysis of SWE-bench showed all frontier models could reproduce original bug fixes verbatim — they memorized the answers, not the reasoning. MMLU questions appear in training corpora with 12%+ overlap for some models. A Microsoft Research paper demonstrated that SWE-bench accuracy drops from 76% to 53% on truly novel repositories.

**Benchmark performance ≠ production performance.** HumanEval pass rates above 90% correlate with only 61–74% production-ready code on novel enterprise codebases. The gap comes from real-world constraints that benchmarks don't test: existing code conventions, dependency management, error handling, edge cases, and integration testing.

**Style ≠ substance in Chatbot Arena.** Human evaluators consistently prefer longer, more formatted answers. A model that wraps mediocre content in clean markdown and bullet points outranks a model giving correct but terse answers.

### What to do instead

- **Build domain-specific evals.** 50–100 examples from your actual production workload, with automated scoring. This is the single highest-ROI evaluation investment.
- **A/B test in production.** Route 5–10% of traffic to a challenger model. Compare quality (human review or automated grading), latency, and cost.
- **Use LiveBench and Chatbot Arena as tiebreakers**, not primary signals.
- **Track contamination disclosures.** When a provider stops reporting a benchmark (like OpenAI dropped SWE-bench Verified), that's informative.

---

## IV. Cost Models

The sticker price (per-token rate) is the least important number. Total cost of ownership includes latency, error rates, retry costs, and human review time.

### Token pricing tiers (March 2026)

| Tier | Input $/1M | Output $/1M | Examples |
|------|-----------|-------------|---------|
| Ultra-cheap | $0.04–0.15 | $0.15–0.60 | Gemini Flash, Mistral Small |
| Budget | $0.25–0.80 | $1.00–4.00 | GPT-4.1 mini, Haiku, DeepSeek-V3 |
| Standard | $1.25–3.00 | $8.00–15.00 | GPT-4.1, Sonnet, Gemini Pro |
| Premium | $5.00–15.00 | $25.00–60.00 | Opus, o3 |

That's a **snapshot-sized range** from cheapest to most expensive. Exact pricing, cache rules, and model IDs will drift, so treat this table as a planning aid and confirm the live numbers in provider docs before you commit architecture around them. For a task that consumes 2K input and 500 output tokens, the order-of-magnitude difference between budget and premium models is still the important point.

### Prompt caching changes the math

Prompt caching stores processed KV tensors from your prompt's attention layers, so repeated prefixes skip recomputation.

| Provider | Cache write cost | Cache read cost | Savings on cache hit | TTL |
|----------|-----------------|----------------|---------------------|-----|
| Anthropic | 1.25x input price | 0.10x input price | 90% | 5 min (extended on access) |
| OpenAI | 1.0x (automatic) | 0.50x input price | 50% | 5–10 min (24h on GPT-5.1) |
| Google | 1.0x (automatic) | 0.10x input price | 90% | Varies |

**Anthropic's cache economics:** A $3.00/1M-token system prompt becomes $0.30/1M on cache reads. Breakeven at just 1.67 cache hits. For agentic workloads with stable system prompts and tool definitions (which easily exceed 4K tokens), caching saves 60–80% of input costs.

**Design for cache efficiency:**
- Put stable content first in your prompt: system instructions, tool definitions, persona
- Put dynamic content last: user message, recent conversation history
- Use `cache_control` breakpoints (Anthropic) strategically — up to 4 per request
- Minimum cacheable prefix: 1,024 tokens for both Anthropic and OpenAI

### Reasoning token costs

Reasoning models (o3, R1, Claude extended thinking) generate internal "thinking" tokens that you pay for but don't see in the output. A request that produces 200 output tokens might consume 3,000 thinking tokens internally.

```
Effective cost = input_tokens × input_price
               + thinking_tokens × thinking_price
               + output_tokens × output_price
```

For o3, thinking tokens can cost 3–5x the output token rate. A "simple" query that triggers deep reasoning becomes surprisingly expensive.

### Total cost of ownership formula

```
TCO per request = token_cost
                + (retry_rate × token_cost × avg_retries)
                + (error_rate × human_review_cost)
                + (latency_cost)   # opportunity cost of slower responses
```

A model that's 50% cheaper per token but has 2x the error rate and requires human review on failures can easily cost more than the expensive model.

---

## V. Model Routing

Routing is the infrastructure that sends different requests to different models based on task characteristics. This is where model selection becomes a runtime system rather than a design-time choice.

### Architecture 1: Static routing (task → model map)

The simplest approach. Map task types to models at configuration time.

```yaml
# routing.yaml
routes:
  summarization:
    model: gemini-2.5-flash
    max_tokens: 1024
  code_generation:
    model: claude-sonnet-4
    max_tokens: 4096
  code_review:
    model: claude-sonnet-4
    max_tokens: 2048
  classification:
    model: mistral-small-3.2
    max_tokens: 64
  complex_reasoning:
    model: o3
    max_tokens: 8192
    thinking_budget: high
  general_chat:
    model: gpt-4.1-mini
    max_tokens: 2048
```

**When to use:** You have well-defined task types, predictable workloads, and the engineering investment in dynamic routing isn't justified. This is the right starting point for most teams.

### Architecture 2: Dynamic routing (classifier-based)

A lightweight classifier (or heuristic) examines each request and picks a model.

```typescript
function routeRequest(request: AgentRequest): ModelConfig {
  const complexity = estimateComplexity(request);
  const taskType = classifyTask(request);

  if (taskType === 'code' && complexity > 0.7) {
    return { model: 'claude-sonnet-4', thinking: true };
  }
  if (taskType === 'code' && complexity <= 0.7) {
    return { model: 'gpt-4.1-mini' };
  }
  if (taskType === 'reasoning' && complexity > 0.8) {
    return { model: 'o3', thinkingBudget: 'high' };
  }
  return { model: 'gpt-4.1-mini' };
}
```

The classifier itself can be a small LLM, a fine-tuned BERT, or a bag-of-keywords heuristic. The key insight from the March 2026 survey by Chen et al. (arXiv:2603.04445): the quality estimator is the critical success factor. A perfect router with a bad quality estimator underperforms a mediocre router with a good one.

**When to use:** Mixed workloads with varying complexity where a single model is either too expensive or too weak for the full distribution.

### Architecture 3: Cascade routing (try cheap, escalate on failure)

Start with the cheapest model. If the response doesn't meet quality criteria, escalate to a more capable (and expensive) model.

```typescript
async function cascadeRoute(request: AgentRequest): Promise<Response> {
  // Tier 1: cheap and fast
  const tier1 = await callModel('gpt-4.1-mini', request);
  if (await qualityCheck(tier1)) return tier1;

  // Tier 2: more capable
  const tier2 = await callModel('claude-sonnet-4', request);
  if (await qualityCheck(tier2)) return tier2;

  // Tier 3: maximum capability
  return await callModel('o3', request);
}
```

The unified cascade-routing framework from Dekoninck et al. (ICML 2025) proves this approach is theoretically optimal when quality estimation is accurate — it dominates both pure routing and pure cascading strategies.

**When to use:** Cost-sensitive workloads where most requests are easy but some are hard, and you can build a reliable quality estimator.

**The DiSRouter alternative:** Emerging research on distributed self-routing (2025–2026) lets individual LLM agents assess their own competence on a query and route themselves. Interesting for multi-agent systems, but not production-ready as of March 2026.

---

## VI. Fallback Chains and Circuit Breakers

Model APIs go down. Rate limits get hit. Quality degrades silently. Your system needs to handle all three.

### Fallback chain architecture

```typescript
const fallbackChain = [
  { model: 'claude-sonnet-4', provider: 'anthropic', timeout: 30_000 },
  { model: 'gpt-4.1',        provider: 'openai',    timeout: 30_000 },
  { model: 'gemini-2.5-pro',  provider: 'google',    timeout: 30_000 },
];

async function callWithFallback(request: AgentRequest): Promise<Response> {
  for (const target of fallbackChain) {
    if (circuitBreaker.isOpen(target.provider)) continue;
    try {
      return await callModel(target.model, request, target.timeout);
    } catch (err) {
      circuitBreaker.recordFailure(target.provider);
      if (isRetryable(err)) continue;
      throw err;
    }
  }
  throw new Error('All providers exhausted');
}
```

### Error classification matters

| Error type | HTTP status | Action |
|-----------|-------------|--------|
| Rate limited | 429 | Retry with backoff OR fallback |
| Server error | 500, 503 | Fallback immediately |
| Timeout | — | Fallback immediately |
| Context overflow | 400 | Route to a larger-context model |
| Auth failure | 401, 403 | Alert, don't retry |
| Quality degradation | 200 (but bad output) | Hardest to detect — needs output validation |

### Circuit breaker implementation

Circuit breakers prevent you from hammering a degraded provider. Three states:

- **Closed (normal):** Requests flow through. Failures are counted.
- **Open (tripped):** All requests blocked — instant fallback. No load on the failing provider.
- **Half-open (testing):** After a cooldown, send a single probe request. If it succeeds, close the circuit. If it fails, reopen.

**Recommended defaults:**
- Open after 5 failures within 60 seconds
- Cooldown: 30 seconds before half-open probe
- Require 3 consecutive successes to close
- Use per-provider circuits, not a global one — one provider's outage should not block all LLM calls

### Quality-based circuit breaking

The hardest failure mode is a model returning HTTP 200 with degraded output. This requires output validation:

- Check for refusals or safety over-triggers
- Validate structured output against expected schemas
- Monitor response length distribution (sudden truncation or verbosity changes)
- Track user feedback or downstream task success rates

When quality drops below a threshold, trip the circuit and fall back — just like you would for a 500 error.

---

## VII. Local vs. Cloud Models

The decision to run models locally is driven by four factors: privacy, cost at scale, latency, and offline requirements.

### When to go local

| Factor | Go local when... |
|--------|-----------------|
| Privacy | Data cannot leave the machine/network (HIPAA, classified, financial PII) |
| Cost | Volume exceeds ~500K–1M requests/month on narrow tasks (fine-tuned small model beats prompted frontier model) |
| Latency | You need <50ms TTFB and control over queue depth |
| Offline | Air-gapped environments, unreliable connectivity |

### Local inference stack (March 2026)

| Tool | Best for | Notes |
|------|---------|-------|
| **llama.cpp** | Single-user, consumer hardware, broadest device support | C++, GGUF format, runs on CPU/GPU/Metal. Added MCP client support, structured output parsing. ~120 tok/s on RTX 3090. |
| **Ollama** | Developer convenience, local prototyping | Wraps llama.cpp with model management CLI + REST API. Dynamic context scaling in v0.17.7. Caps at ~4 concurrent users. |
| **vLLM** | Production multi-user serving | PagedAttention, continuous batching. 19x throughput advantage over Ollama at scale (Red Hat benchmarks). FlashAttention 4 in v0.17.0. First-class ROCm support. |
| **TGI** (Hugging Face) | HF ecosystem integration | Good for teams already on HF Hub. Production-grade but less throughput than vLLM at high concurrency. |

### The quality gap (shrinking but real)

As of March 2026, the best open-weight models (Llama 4 Maverick 400B, DeepSeek-V3 671B, Qwen 2.5-72B) match or exceed closed models from mid-2025. On current frontier tasks, they're 6–18 months behind Claude Sonnet 4 and GPT-4.1 — the gap depends heavily on the task.

For narrowly scoped tasks (classification, extraction, summarization, format conversion), a fine-tuned 7–13B model running locally often matches a prompted frontier model at 1/100th the per-request cost.

For open-ended coding, complex reasoning, and agentic tool use, the quality gap remains material. You'll notice it in edge case handling, multi-step plan coherence, and the ability to recover from errors mid-execution.

---

## VIII. Prompt Caching in Depth

Section IV already covered the provider economics. The practical takeaway for engineering teams is simpler than the repeated tables:

- put stable prompt content first
- keep user- and turn-specific content at the end
- version prompt prefixes so deploys and cache hit rates stay explainable
- treat provider cache behavior as a fast-moving implementation detail and verify the current limits in provider docs before you optimize around them

If you only remember one rule, remember this: design the prompt shape for stable prefixes first, then measure cache hit rates in production before you spend time on fine-grained tuning.

---

## IX. Model Abstraction Layers

You should not call model APIs directly. Use an abstraction layer. The question is which one.

### The options (March 2026)

| Layer | Type | Models | Key feature |
|-------|------|--------|------------|
| **Vercel AI SDK** | Library (TS/JS) | All major providers | Streaming-first, excellent DX, framework integrations |
| **LiteLLM** | Proxy (Python) | 100+ providers | OpenAI-compatible API, MIT license, self-hosted, ~10–20ms latency |
| **Portkey** | Gateway (managed/self-hosted) | 250+ models | Semantic caching (up to 80% cost reduction), guardrails, observability |
| **OpenRouter** | SaaS marketplace | 200+ models | One API key, zero infra, includes niche/fine-tuned models |

### Benefits

- **Easy model switching.** Change a model identifier, not your integration code. Critical when you're A/B testing models or need to swap providers during an outage.
- **Unified interface.** One streaming format, one error handling path, one set of types. Especially valuable in TypeScript where each provider SDK has different types.
- **Built-in fallbacks.** Most layers support automatic fallback chains at the gateway level — no application code needed.
- **Observability.** Request logging, cost tracking, latency monitoring across providers from a single dashboard.

### Risks

- **Lowest-common-denominator features.** Provider-specific capabilities (Anthropic's `cache_control`, OpenAI's structured outputs, Gemini's grounding) may be awkward or unavailable through the abstraction.
- **Version pinning challenges.** When a provider ships a new model version, the abstraction layer may not support it immediately. You're at the mercy of the layer's release cadence.
- **Additional latency.** Proxies add 5–20ms. Managed gateways add 10–50ms. For latency-critical paths, this matters.
- **Abstraction leaks under pressure.** Error formats, rate limit headers, and retry semantics differ across providers. The abstraction handles the happy path; edge cases often require provider-specific handling.

### Recommendation

Use the Vercel AI SDK for TypeScript applications — it's the most mature library-level abstraction with excellent streaming support. Layer Portkey or LiteLLM on top if you need gateway-level features (caching, guardrails, multi-provider fallbacks). Avoid OpenRouter for production workloads where you need SLA guarantees — it's excellent for prototyping and model exploration.

---

## X. Reasoning Models vs. Standard Models

Reasoning models (o3, DeepSeek-R1, Claude extended thinking, Gemini 2.5 Flash with thinking) represent a distinct inference paradigm. They spend extra compute at inference time to "think through" problems before answering.

### When to use reasoning models

| Use case | Why reasoning helps |
|---------|-------------------|
| Multi-step math/logic | Chain-of-thought reduces error accumulation |
| Complex code debugging | Systematic hypothesis testing beats pattern matching |
| Scientific analysis | Step-by-step derivation catches errors that single-pass misses |
| Strategic planning | Exploring multiple approaches before committing |
| Agentic decision-making | Better tool selection and plan formation under uncertainty |

### When to skip them

| Use case | Why standard is better |
|---------|----------------------|
| Summarization | No complex reasoning needed — standard models are faster and cheaper |
| Translation | Speed and cost matter more than deep analysis |
| Classification | Sub-100ms latency requirements incompatible with 5–60s thinking time |
| Conversational Q&A | Users won't wait 30 seconds for a chat response |
| High-throughput batch | 10–50x latency penalty destroys throughput |

### The thinking budget concept

Claude's extended thinking and some routing configurations let you control how much reasoning compute the model uses. This is a powerful knob:

```typescript
const response = await anthropic.messages.create({
  model: 'claude-sonnet-4',
  max_tokens: 8192,
  thinking: {
    type: 'enabled',
    budget_tokens: 4096  // cap reasoning tokens
  },
  messages: [{ role: 'user', content: prompt }]
});
```

- **Low budget (1K–2K tokens):** Quick sanity check, marginal quality improvement over standard
- **Medium budget (4K–8K tokens):** Good for moderately complex tasks, 2–3x quality improvement on reasoning benchmarks
- **High budget (16K+ tokens):** Reserved for genuinely hard problems. Diminishing returns beyond this for most tasks.

### Cost comparison for a reasoning-intensive task

| Model | Input cost | Thinking cost | Output cost | Total | Time |
|-------|-----------|--------------|-------------|-------|------|
| GPT-4.1 (standard) | $0.004 | — | $0.004 | $0.008 | 2s |
| Claude Sonnet 4 (extended thinking, 4K budget) | $0.006 | ~$0.012 | $0.008 | $0.026 | 8s |
| o3 (medium effort) | $0.020 | ~$0.120 | $0.020 | $0.160 | 30s |
| DeepSeek-R1 | $0.001 | ~$0.007 | $0.001 | $0.009 | 15s |

R1 is the clear winner on cost-per-reasoning-quality. o3 wins on raw accuracy. Claude extended thinking offers the best developer control over the cost/quality tradeoff.

---

## XI. Fine-Tuned vs. General-Purpose Models

The 2026 rule of thumb: start with prompting, graduate to fine-tuning when you have the data and the volume to justify it.

### When fine-tuning wins

- **High volume, narrow domain.** >500K requests/month on a well-defined task. A fine-tuned 7B model at $0.01/1M tokens beats a prompted frontier model at $3.00/1M tokens — 300x cost reduction for equivalent quality on the specific task.
- **Consistent output format.** Fine-tuned models achieve near-perfect adherence to domain-specific schemas, terminology, and formatting that prompts struggle to maintain at scale.
- **Latency-sensitive applications.** A fine-tuned small model (1–7B) serves in <50ms. No frontier API can match that.
- **Privacy/compliance.** Model weights stay on your infrastructure. No data leaves the network.

### When fine-tuning loses

- **Rapidly changing requirements.** Prompts change in seconds. Fine-tuning requires data collection, training, evaluation, and deployment — weeks of cycle time.
- **Broad capabilities needed.** Fine-tuning on a narrow dataset actively degrades the model's general capabilities (catastrophic forgetting). If your task requires general knowledge + domain expertise, prompting or RAG is usually better.
- **Small teams.** Fine-tuning requires ML ops infrastructure: data pipelines, training infrastructure, evaluation harnesses, model versioning, A/B deployment. If you don't have this, the overhead dwarfs the savings.
- **Insufficient data.** You need 1,000–5,000 high-quality labeled examples minimum. Model-generated synthetic data is tempting but produces models that mimic the teacher's errors.

### The hybrid approach

1. **Start with prompting** to validate the use case and collect production examples
2. **Build evals** from production data with human labels
3. **Fine-tune** when you have 2K+ labeled examples and volume justifies the investment
4. **Keep prompting for orchestration** — use the fine-tuned model as a specialized tool called by a prompted frontier model

Fine-tuning techniques as of early 2026: LoRA and QLoRA remain the standard for parameter-efficient fine-tuning. DPO (Direct Preference Optimization) has largely replaced RLHF for alignment tuning. Full fine-tuning is rarely justified outside foundation model labs.

---

## XII. Anti-Patterns

Patterns we see teams repeat. Avoid these.

**1. Vendor lock-in without abstraction.** Calling `openai.chat.completions.create()` directly throughout your codebase means you can't switch providers without a rewrite. Use an abstraction layer from day one — the cost is trivial, the optionality is invaluable.

**2. Choosing by benchmark alone.** "Model X scores highest on MMLU, so we'll use it." MMLU scores are inflated 8–15 points by contamination. Build 50 domain-specific evals. They'll tell you more than every public benchmark combined.

**3. Not monitoring model quality in production.** Model providers update models silently. A model that worked perfectly last month may have regressed on your specific task. Monitor output quality continuously — schema adherence, task success rate, user satisfaction — and alert on regressions.

**4. Over-engineering routing for simple use cases.** If you have one task type and one model works well, a YAML config file is a better routing layer than a classifier-based dynamic router. Build routing complexity to match workload complexity, not to show off.

**5. Ignoring prompt caching.** If your system prompt exceeds 2K tokens and you're making more than a few hundred requests/day, you're leaving 50–90% cost savings on the table by not implementing caching. This should be day-one infrastructure.

**6. Using reasoning models for everything.** Sending a summarization request to o3 is like hiring a PhD to sort mail. Match model capability to task complexity. Most requests in a production system are simple — route them to simple models.

**7. No fallback chain.** Every production system should have at least primary + secondary model configuration. Provider outages happen monthly. A single point of failure on a model API is an unforced availability risk.

**8. Fine-tuning too early.** Teams that fine-tune before they have evals, before they have 2K+ examples, or before they've exhausted prompt engineering are wasting cycles. Fine-tuning is a scaling optimization, not a capability unlock.

**9. Treating cost as a fixed constraint.** Cost-per-token drops 30–50% every 6 months. A model that's too expensive today may be affordable in two quarters. Build cost monitoring, but make architectural decisions based on the cost trajectory, not today's price sheet.

**10. Confusing context window size with usable context.** A model that advertises 1M tokens doesn't deliver 1M tokens of useful comprehension. Effective context degrades well before the limit. Design for the effective window (typically 50–70% of advertised), not the maximum.

---

## Key References

| Reference | Year | Relevance |
|-----------|------|-----------|
| Chen et al., "Dynamic Model Routing and Cascading for Efficient LLM Inference: A Survey" (arXiv:2603.04445) | 2026 | Comprehensive survey of routing architectures and quality estimators |
| Dekoninck et al., "A Unified Approach to Routing and Cascading for LLMs" (ICML 2025) | 2025 | Proves cascade routing is theoretically optimal; quality estimator is the critical factor |
| OpenAI, "Why We No Longer Evaluate SWE-Bench Verified" | 2026 | Documents 59.4% flawed test cases and pervasive contamination |
| Microsoft Research, "The SWE-Bench Illusion: When State-of-the-Art LLMs Remember Instead of Reason" | 2026 | Memorization vs. reasoning analysis — 76% → 53% accuracy on novel repos |
| Digiteria Labs, "AI Benchmark Scores Are Lying — MMLU Inflated 8–15 Points" | 2026 | Quantifies contamination across major benchmarks |
| LMSYS, Chatbot Arena leaderboard | Ongoing | Most reliable human preference signal, updated continuously |
| Red Hat, vLLM vs Ollama throughput benchmarks | 2026 | 19x throughput advantage for vLLM at production concurrency |
| Anthropic, Prompt Caching documentation | 2025–2026 | 90% cost reduction on cached tokens, implementation guide |
| NVIDIA, Nemotron-Cascade 2 | 2026 | Open 30B MoE with cascade reasoning and 3B active parameters |

---

## Glossary

| Term | Definition |
|------|-----------|
| **Cascade routing** | Sequentially trying models from cheapest to most capable, stopping when quality criteria are met |
| **Circuit breaker** | Pattern that stops sending requests to a failing service after a threshold, with automatic recovery probes |
| **Constrained decoding** | Forcing model output to conform to a grammar or schema (e.g., valid JSON), guaranteed by the inference engine |
| **Context rot** | Degradation in model attention quality as context length increases, even below the advertised maximum |
| **Dynamic routing** | Runtime selection of which model handles a request, based on request characteristics |
| **Extended thinking** | Inference mode where the model generates internal reasoning tokens before producing visible output |
| **Fallback chain** | Ordered list of model providers tried sequentially when earlier ones fail |
| **KV cache** | Key-value tensors from transformer attention layers, stored to avoid recomputation on repeated prefixes |
| **LoRA** | Low-Rank Adaptation — parameter-efficient fine-tuning that trains small adapter matrices rather than full model weights |
| **MoE** | Mixture of Experts — architecture where only a subset of model parameters activate per token, reducing compute cost |
| **PagedAttention** | Memory management technique (used by vLLM) that pages KV cache like virtual memory, enabling efficient batching |
| **Prompt caching** | Provider-side storage of processed prompt prefixes to skip recomputation on subsequent requests |
| **Quality estimator** | Component that judges whether a model's output meets quality criteria — the critical element in cascade routing |
| **Reasoning tokens** | Internal chain-of-thought tokens generated by reasoning models — billed but not shown in output |
| **Static routing** | Fixed mapping from task types to models, defined at configuration time |
| **Thinking budget** | Developer-controlled cap on how many reasoning tokens a model may generate before producing output |
| **TTFB** | Time to First Byte — latency from request submission to first token of response |
| **TCO** | Total Cost of Ownership — full cost including tokens, retries, errors, human review, and latency |
