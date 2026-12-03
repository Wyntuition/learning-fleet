---
type: primer
title: Model Selection and Routing
status: review
node: ai-engineering.model-selection-and-routing
written: 2026-04-06
reviews: []
---
# Model Selection and Routing

In 2026, there are more capable models available than any team can evaluate, and list prices for the current lineups in §I differ by about 80x per token from cheapest to most expensive. Picking the right model — and more importantly, building the infrastructure to route requests to the right model at the right time — has become a core engineering discipline. Get it wrong and you're either burning money on overqualified models or shipping broken answers from underqualified ones.

Hands-on lab: [Model Selection Lab](labs/model-selection-lab.md)

Sister primers: [Agentic Harness Engineering](agentic-harness-engineering.md) covers the runtime that wraps these models. [Agentic Memory Systems](agentic-memory-systems.md) covers what the model remembers across turns. [Agent Swarms and Fleets](agent-swarms-and-fleets.md) covers multi-agent coordination where model selection becomes a fleet-level concern.

Background — how the models underneath work: [Inference: From Probabilities to Text](../ai-foundations/inference-and-sampling.md), [Reasoning Models and Test-Time Compute](../ai-foundations/reasoning-models.md). Related engineering: [Embeddings Engineering](embeddings-engineering.md) for choosing embedding models, [Fine-Tuning and Training](fine-tuning-and-training.md) for when routing to a tuned model beats prompting a bigger one.

---

## I. The Model Landscape (November 2026)

The frontier has fragmented. There is no single best model — there are best models *for specific tasks at specific price points*.

As of November 2026 (list prices checked 2026-11-25; "Strengths" paraphrases each provider's own positioning):

| Provider | Model | Input $/1M | Output $/1M | Context | Strengths |
|----------|-------|-----------|-------------|---------|-----------|
| OpenAI | GPT-6.2 Astra | $8.00 | $40.00 | 1.05M (922K input) | Flagship for complex reasoning and coding |
| OpenAI | GPT-6.2 Sol | $2.00 | $10.00 | 1.05M (922K input) | Everyday work, coding, agents at scale |
| OpenAI | GPT-6.1 Terra | $1.00 | $5.00 | 1.05M (922K input) | Fast; visual reasoning, computer use, writing |
| OpenAI | GPT-6 Luna | $0.10 | $0.50 | 1.05M (922K input) | Most efficient; focused, high-volume tasks |
| OpenAI | o3 (older, deprecated) | $2.00 | $8.00 | 200K | Reasoning model, succeeded by GPT-5; kept because the self-check uses it as its reasoning-model example |
| Anthropic | Claude Fable 5.2 | $8.00 | $40.00 | 1M | Demanding reasoning, long-horizon agentic work |
| Anthropic | Claude Opus 5.5 | $4.00 | $20.00 | 1M | Anthropic's default pick; long-running agentic coding and knowledge work |
| Anthropic | Claude Sonnet 5.5 | $2.00 | $10.00 | 1M | Best balance of speed and intelligence |
| Anthropic | Claude Haiku 5.5 | $0.10 ($0.50 >100K prompt) | $0.50 ($2.50 >100K prompt) | 1M | High-volume, latency-sensitive: classification, extraction, routing |
| Google | Gemini 4 Carbon | $2.00 ($4.00 from Dec 1) | $10.00 ($20.00 from Dec 1) | 1M | Strongest reasoning: software engineering, math, science, agents |
| Google | Gemini 4 Hydrogen | $1.50 | $7.50 | 1M | Everyday coding and agentic workflows; has a free tier |
| Google | Gemini 3.5 Flash-Lite | $0.30 | $2.50 | 1M | Low latency, high throughput; text, image, video, audio, PDF input |
| Meta | Muse Spark Open | Free weights (self-hosted) | — | 1M | Open-weight 816B MoE (42B active), multimodal input; Muse Model License |
| DeepSeek | DeepSeek V4.1 Flash | $0.30 ($0.15 off-peak) | $1.20 ($0.60 off-peak) | 1M | Thinking and non-thinking modes, vision |
| DeepSeek | DeepSeek-V4-Pro-0813 | $1.32 ($0.66 off-peak) | $3.96 ($1.98 off-peak) | 1M | MIT-licensed open weights (1.6T MoE, 49B active), thinking modes |
| Mistral | Mistral Small 4 | $0.15 | $0.60 | 256K | Apache 2.0 weights (119B MoE, 6.5B active); Mistral's cost-sensitive pick |
| Alibaba | Qwen3.8-27B | Free weights (self-hosted) | — | 262K (1M extended) | Apache 2.0 dense vision-language model; runs on consumer hardware when quantized |
| Cohere | Command A+ | Not published¹ | Not published¹ | 128K | Agentic, RAG, vision, 48 languages; Apache 2.0 weights (218B MoE, 25B active) |

Standard (non-batch) global-endpoint prices. OpenAI prompts over 272K input tokens cost 2x input and 1.5x output for the whole request. DeepSeek's peak hours are 01:00–04:00 and 06:00–10:00 UTC on weekdays. ¹ Cohere's pricing page lists no per-token rate for Command A+; LiteLLM's price file shows $0 on Cohere's API, which Cohere does not confirm. Sources: [OpenAI pricing](https://platform.openai.com/docs/pricing) and [models](https://platform.openai.com/docs/models), [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing) and [models](https://platform.claude.com/docs/en/about-claude/models/overview), [Gemini pricing](https://ai.google.dev/gemini-api/docs/pricing) and [models](https://ai.google.dev/gemini-api/docs/models), [Muse Spark Open](https://dev.meta.ai/docs/muse-spark-open), [DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing), [Mistral pricing](https://docs.mistral.ai/inference/pricing), [Qwen3.8-27B card](https://huggingface.co/Qwen/Qwen3.8-27B), [Cohere models](https://docs.cohere.com/docs/models); cross-checked against [LiteLLM's price file](https://github.com/BerriAI/litellm/blob/main/model_prices_and_context_window.json).

### Key dynamics

- **Convergence on core capabilities.** Frontier models cluster near the ceiling of the older public benchmarks (see §III), and every major lineup now has the same tiers: a flagship, a balanced workhorse, and a cheap high-volume model. Choosing the tier matters as much as choosing the lab.
- **Context length no longer separates the big providers.** OpenAI, Anthropic, Google, DeepSeek, and Meta's open-weight model all advertise about 1M tokens. What differs is long-prompt surcharges (OpenAI above 272K input tokens, Haiku 5.5 above 100K) and how well each model uses the window (see anti-pattern 10).
- **Differentiation by modality and specialty.** Gemini 4 and Muse Spark Open take audio and video input natively; current Claude and GPT-6 models take text and images. Every lab markets its flagship for coding and agents, so rankings there shift with each release — rely on your own evals (§III).
- **Open weights near the frontier.** DeepSeek-V4-Pro (MIT), Mistral Small 4, Qwen3.8-27B and Command A+ (Apache 2.0), and Muse Spark Open (custom license) all ship weights. DeepSeek calls V4-Pro-0813 "broadly competitive with the strongest proprietary models"; treat that as a vendor claim to test, not a measurement.
- **Prices move in both directions.** Anthropic's Opus line fell from $15/$75 (Opus 4) to $5/$25 (Opus 4.5) to $4/$20 (Opus 5.5). But Google doubles Gemini 4 Carbon and Argon to $4/$20 on December 1, 2026, and Gemini 3.8 Flash from $0.75/$3.75 to $1.50/$7.50 on January 1, 2027.

---

## II. The Model Selection Matrix

Model selection is a constraint satisfaction problem, not a rankings exercise. You're matching capability requirements against operational constraints.

### Capability axes

| Capability | Models that excel | Notes |
|-----------|------------------|-------|
| Code generation | Claude Opus 5.5, GPT-6.2 Astra/Sol, Gemini 4 Carbon, DeepSeek-V4-Pro | Every lab positions its flagship for coding; rankings shift each release, so test on your own repos |
| Complex reasoning | GPT-6.2 Astra, Claude Fable 5.2, Gemini 4 Carbon, DeepSeek-V4-Pro (high effort) | Reasoning depth is now an effort setting on hybrid models; thinking tokens bill as output (§IV) |
| Tool calling / function use | GPT-6.2 Sol, Claude Sonnet 5.5, Gemini 4 Neon | Test your actual tool schemas — benchmark scores don't predict real-world schema adherence |
| Long context (>200K) | Current OpenAI, Anthropic, Google, and DeepSeek models and Muse Spark Open (~1M); Mistral Small 4 (256K) | Effective context < advertised context for all models; check long-prompt surcharges |
| Structured output (JSON) | GPT-6.x (structured outputs), Gemini 3.5 Flash-Lite, Mistral Small 4 | OpenAI's structured outputs guarantee valid JSON schema |
| Multilingual | Command A+ (48 languages), Mistral Large 4 (160+ languages, per Mistral), Claude and GPT-6 | For CJK, test specific models — English benchmark scores don't transfer |
| Multimodal (vision, audio) | Gemini 4 and Muse Spark Open (text, image, audio, video input); GPT-6.x and Claude 5.5 (text and image) | Claude takes images but not audio; OpenAI and Google ship separate realtime voice models |

### Constraint axes

| Constraint | Impact on selection |
|-----------|-------------------|
| Latency < 500ms TTFB | Eliminates high reasoning effort; favors Haiku 5.5, GPT-6 Luna, Flash-Lite at low effort, small local models |
| Budget < $100/day | Eliminates flagship tiers (Fable, GPT-6.2 Astra) at volume; favors Haiku, Luna, Flash-Lite, Mistral Small, or local |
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
| MMLU / MMLU-Pro | Broad knowledge (57/14 subjects) | Contaminated — inflation estimates vary by model and method (one 2026 analysis: 8–15 points) |
| HumanEval / MBPP | Code generation | Saturated — frontier models all score 90%+; poor predictor of real coding |
| SWE-bench Verified | Real-world software engineering | Dropped by OpenAI (Feb 2026) — contaminated; ≥59.4% of an audited subset of often-failed tasks had flawed tests |
| SWE-bench Pro | Successor to Verified | Newer, less contaminated, but still single-repo focused |
| GPQA Diamond | Graduate-level science questions | Currently the best reasoning discriminator |
| Chatbot Arena (LMSYS) | Human preference rankings (Elo) | Most reliable signal but slow-updating and biased toward verbosity |
| LiveBench | Monthly-refreshed questions | Anti-contamination by design; gaining traction |
| Aider polyglot | Multi-language code editing | Practical for coding agents; tests edit-apply not just generation |

### Why benchmarks mislead

**Contamination is pervasive.** OpenAI's February 2026 analysis of SWE-bench showed all frontier models could reproduce original bug fixes verbatim — they memorized the answers, not the reasoning. MMLU questions appear in training corpora with 12%+ overlap for some models. A Microsoft Research paper found models could name the file to fix from the issue text alone 76% of the time on SWE-bench Verified, but only 53% on repositories outside SWE-bench.

**Benchmark performance ≠ production performance.** HumanEval tests isolated, fully specified functions, so 90%+ pass rates say little about production-ready code in an existing enterprise codebase. The gap comes from real-world constraints that benchmarks don't test: existing code conventions, dependency management, error handling, edge cases, and integration testing.

**Style ≠ substance in Chatbot Arena.** Human evaluators consistently prefer longer, more formatted answers. A model that wraps mediocre content in clean markdown and bullet points outranks a model giving correct but terse answers.

### What to do instead

- **Build domain-specific evals.** 50–100 examples from your actual production workload, with automated scoring. This is the single highest-ROI evaluation investment.
- **A/B test in production.** Route 5–10% of traffic to a challenger model. Compare quality (human review or automated grading), latency, and cost.
- **Use LiveBench and Chatbot Arena as tiebreakers**, not primary signals.
- **Track contamination disclosures.** When a provider stops reporting a benchmark (like OpenAI dropped SWE-bench Verified), that's informative.

---

## IV. Cost Models

The sticker price (per-token rate) is the least important number. Total cost of ownership includes latency, error rates, retry costs, and human review time.

### Token pricing tiers (November 2026)

| Tier | Input $/1M | Output $/1M | Examples |
|------|-----------|-------------|---------|
| Ultra-cheap | $0.10–0.30 | $0.10–2.50 | Claude Haiku 5.5, GPT-6 Luna, Ministral 3, Mistral Small 4, DeepSeek V4.1 Flash, Gemini Flash-Lite |
| Budget | $0.66–1.32 | $1.98–5.00 | Mistral Large 4, DeepSeek-V4-Pro, Gemini 3.8 Flash, GPT-6.1 Terra |
| Standard | $1.50–3.00 | $7.50–15.00 | Claude Sonnet 5.5, GPT-6.2 Sol, Gemini 4 Hydrogen/Neon |
| Premium | $4.00–8.00 | $20.00–40.00 | Claude Opus 5.5 and Fable 5.2, GPT-6.2 Astra, Gemini 4 Carbon (from Dec 1, 2026) |

Legacy "pro" models sit above these tiers (gpt-5.5-pro lists at $30/$180). That's a **snapshot-sized range** from cheapest to most expensive. Exact pricing, cache rules, and model IDs will drift, so treat this table as a planning aid and confirm the live numbers in provider docs before you commit architecture around them. For a task that consumes 2K input and 500 output tokens, the order-of-magnitude difference between budget and premium models is still the important point.

### Prompt caching changes the math

Prompt caching stores processed KV tensors from your prompt's attention layers, so repeated prefixes skip recomputation.

| Provider | Cache write cost | Cache read cost | Savings on cache hit | TTL |
|----------|-----------------|----------------|---------------------|-----|
| Anthropic | 1.25x (5-min TTL) or 2x (1-hour TTL) | 0.10x on most models; 0.05x Opus 5.5 and Sonnet 5.5; 0.025x Fable 5.1/5.2 | 90–97.5% | 5 min (refreshed on each hit) or 1 hour |
| OpenAI | GPT-5.6 and later: 1.25x (30 min) or 2.5x (12 h, Responses API); earlier models: no write charge | 0.10x on most models; 0.05x GPT-6.1 Sol/Terra and GPT-6.2 Sol/Astra; older models vary (0.25–0.50x on GPT-4.1/4o) | 50–95% | Minimum 30 min or 12 h on GPT-5.6+; older models about 5–10 min in memory, or up to 24 h |
| Google | 1.0x (implicit, automatic) | 0.05x on Gemini 4; 0.10x on Gemini 3.8 Flash | 90–95% | Not documented for implicit caching |

Sources: [Anthropic prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), [OpenAI prompt caching](https://platform.openai.com/docs/guides/prompt-caching), [Gemini caching](https://ai.google.dev/gemini-api/docs/caching) and pricing pages, checked 2026-11-25.

**Anthropic's cache economics:** On Claude Sonnet 5.5, a $2.00/1M-token system prompt costs $0.10/1M on cache reads (0.05x). Per Anthropic's pricing docs, a 5-minute cache (1.25x write) pays for itself after one cache read and a 1-hour cache (2x write) after two. For agentic workloads with stable system prompts and tool definitions, that stable prefix — often most of each request's input — is billed at the read rate on every hit.

**Design for cache efficiency:**
- Put stable content first in your prompt: system instructions, tool definitions, persona
- Put dynamic content last: user message, recent conversation history
- Place explicit breakpoints strategically — up to 4 `cache_control` breakpoints per request on Anthropic (which also offers automatic caching), and up to four cache writes per request on OpenAI GPT-5.6 and later
- Minimum cacheable prefix varies by model: 512 tokens on current Claude 5.x models (up to 4,096 on some older ones), 1,024 on OpenAI GPT-5.6 and later, 4,096 for Gemini 4 implicit caching

### Reasoning token costs

Reasoning models (o3, DeepSeek-V4 in thinking mode, and hybrid models such as GPT-6.x, Claude, and Gemini 4 at higher effort) generate internal "thinking" tokens that you pay for but don't see in the output. A request that produces 200 output tokens might consume 3,000 thinking tokens internally.

```
Effective cost = input_tokens × input_price
               + thinking_tokens × output_price   # thinking bills as output
               + output_tokens × output_price
```

OpenAI bills reasoning tokens as output tokens, and Google's price sheet lists output prices "including thinking tokens". The risk is volume, not a premium rate: a "simple" query that triggers deep reasoning can emit many times more thinking tokens than answer tokens.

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
    model: gemini-3.5-flash-lite
    max_tokens: 1024
  code_generation:
    model: claude-sonnet-5-5
    max_tokens: 4096
  code_review:
    model: claude-sonnet-5-5
    max_tokens: 2048
  classification:
    model: mistral-small-2603
    max_tokens: 64
  complex_reasoning:
    model: gpt-6.2-astra
    max_tokens: 8192
    reasoning_effort: high
  general_chat:
    model: gpt-6-luna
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
    return { model: 'claude-sonnet-5-5', effort: 'high' };
  }
  if (taskType === 'code' && complexity <= 0.7) {
    return { model: 'gpt-6-luna' };
  }
  if (taskType === 'reasoning' && complexity > 0.8) {
    return { model: 'gpt-6.2-astra', effort: 'high' };
  }
  return { model: 'gpt-6-luna' };
}
```

The classifier itself can be a small LLM, a fine-tuned BERT, or a bag-of-keywords heuristic. The key insight, from Dekoninck et al. (ICML 2025) and echoed in Moslem and Kelleher's 2026 survey (arXiv:2603.04445): good quality estimators are the critical success factor. With poor quality estimates, even a provably optimal routing strategy makes poor choices.

**When to use:** Mixed workloads with varying complexity where a single model is either too expensive or too weak for the full distribution.

### Architecture 3: Cascade routing (try cheap, escalate on failure)

Start with the cheapest model. If the response doesn't meet quality criteria, escalate to a more capable (and expensive) model.

```typescript
async function cascadeRoute(request: AgentRequest): Promise<Response> {
  // Tier 1: cheap and fast
  const tier1 = await callModel('gpt-6-luna', request);
  if (await qualityCheck(tier1)) return tier1;

  // Tier 2: more capable
  const tier2 = await callModel('claude-sonnet-5-5', request);
  if (await qualityCheck(tier2)) return tier2;

  // Tier 3: maximum capability
  return await callModel('gpt-6.2-astra', request);
}
```

Dekoninck et al. (ICML 2025) generalize this into cascade routing, which can skip or reorder models at each step. It is provably optimal given its quality and cost estimates and beat pure routing and pure cascading in their experiments. For cascades, post-hoc quality estimation (judging an answer after it is generated) makes or breaks the result.

**When to use:** Cost-sensitive workloads where most requests are easy but some are hard, and you can build a reliable quality estimator.

**The DiSRouter alternative:** Emerging research on distributed self-routing (2025–2026) lets individual LLM agents assess their own competence on a query and route themselves. Interesting for multi-agent systems, but not production-ready as of March 2026.

---

## VI. Fallback Chains and Circuit Breakers

Model APIs go down. Rate limits get hit. Quality degrades silently. Your system needs to handle all three.

### Fallback chain architecture

```typescript
const fallbackChain = [
  { model: 'claude-sonnet-5-5', provider: 'anthropic', timeout: 30_000 },
  { model: 'gpt-6.2-sol',       provider: 'openai',    timeout: 30_000 },
  { model: 'gemini-4-neon',     provider: 'google',    timeout: 30_000 },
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
- **Half-open (testing):** After a cooldown, let a limited number of probe requests through (often just one). If they succeed, close the circuit. If a probe fails, reopen.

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
| **llama.cpp** | Single-user, consumer hardware, broadest device support | C++, GGUF format, runs on CPU/GPU/Metal. Web UI gained an MCP client (March 2026), structured output parsing. |
| **Ollama** | Developer convenience, local prototyping | Wraps llama.cpp with model management CLI + REST API. Handles 4 requests in parallel by default. |
| **vLLM** | Production multi-user serving | PagedAttention, continuous batching. 19x Ollama's peak throughput in Red Hat's Aug 2025 benchmark (793 vs 41 tokens/s, Llama 3.1 8B, one A100). FlashAttention 4 in v0.17.0. First-class ROCm support. |
| **TGI** (Hugging Face) | HF ecosystem integration | Good for teams already on HF Hub. Production-grade but less throughput than vLLM at high concurrency. |

### The quality gap (shrinking but real)

As of November 2026, the largest open-weight models (DeepSeek-V4-Pro at 1.6T parameters with 49B active, Qwen3.8-2.4T-A95B, Muse Spark Open at 816B with 42B active) are pitched by their makers as competitive with the closed frontier. Those are vendor claims; how far behind the closed flagships they are depends heavily on the task, so measure it on yours. Serving them also takes data-center hardware — the small models are what fit on a workstation.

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

### The options (November 2026)

| Layer | Type | Models | Key feature |
|-------|------|--------|------------|
| **Vercel AI SDK** | Library (TS/JS) | All major providers | Streaming-first, excellent DX, framework integrations |
| **LiteLLM** | Proxy (Python) | 100+ providers | OpenAI-compatible API, MIT license, self-hosted, ~10–20ms latency |
| **Portkey** | Gateway (managed/self-hosted) | 1,600+ models | Simple and semantic caching (semantic on select Enterprise plans), guardrails, observability; now Palo Alto Networks' Prisma AIRS AI Gateway |
| **OpenRouter** | SaaS marketplace | 600+ models from 80+ providers | One API key, zero infra, includes niche/fine-tuned models |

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

Reasoning models (o3 and DeepSeek-R1 originally; today hybrid models such as GPT-6.x, Claude 5.x, Gemini 4, and DeepSeek-V4 whose reasoning is set by an effort level) represent a distinct inference paradigm. They spend extra compute at inference time to "think through" problems before answering.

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

Current models let you control how much reasoning compute they use. On Claude, the older `budget_tokens` token cap is deprecated on the 4.6 models and rejected by later ones; you steer adaptive thinking with an effort level instead (OpenAI's equivalent is `reasoning.effort`). This is a powerful knob:

```typescript
const response = await anthropic.messages.create({
  model: 'claude-sonnet-5-5',
  max_tokens: 8192,
  output_config: {
    effort: 'medium'  // low | medium | high | xhigh | max
  },
  messages: [{ role: 'user', content: prompt }]
});
```

- **Low effort:** Cheapest and fastest. Anthropic suggests it for chat, short tool tasks, and simple high-volume requests.
- **Medium/high effort:** The defaults (medium on Opus 5.5 and Haiku 5.5, high on Sonnet 5.5 and Fable 5.2). Good for most agentic and coding work.
- **Xhigh/max effort:** Reserved for genuinely hard problems. Anthropic's guidance is to use them only where your evals show a quality gain.

Effort is a behavioral signal, not a hard cap: at low effort the model still thinks on hard problems. `max_tokens` (OpenAI: `max_output_tokens`) is the hard limit, and thinking counts toward it.

### Cost comparison for a reasoning-intensive task

Illustrative: 2K input, ~3K thinking, and 500 output tokens at the list prices in §I. Real thinking volume varies widely by model and effort, so measure yours.

| Model | Input cost | Thinking cost | Output cost | Total |
|-------|-----------|--------------|-------------|-------|
| GPT-6 Luna (`reasoning.effort: none`) | $0.0002 | — | $0.00025 | $0.0005 |
| Claude Sonnet 5.5 (adaptive thinking) | $0.004 | ~$0.030 | $0.005 | $0.039 |
| GPT-6.2 Astra (high effort) | $0.016 | ~$0.120 | $0.020 | $0.156 |
| DeepSeek-V4-Pro (thinking, peak price) | $0.003 | ~$0.012 | $0.002 | $0.017 |

Whenever a model thinks, thinking tokens dominate the bill, and at equal token counts the spread comes from the output rate. These prices say nothing about quality per dollar: compare candidates on your own evals at matched effort levels, and measure latency too, since it grows with effort.

---

## XI. Fine-Tuned vs. General-Purpose Models

The 2026 rule of thumb: start with prompting, graduate to fine-tuning when you have the data and the volume to justify it.

### When fine-tuning wins

- **High volume, narrow domain.** >500K requests/month on a well-defined task. A fine-tuned 7B model at an illustrative $0.01/1M tokens self-hosted (your real cost depends on hardware and utilization) beats a prompted frontier model at $2.00–3.00/1M input tokens — a 200–300x cost reduction for equivalent quality on the specific task.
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

**2. Choosing by benchmark alone.** "Model X scores highest on MMLU, so we'll use it." MMLU scores are inflated by contamination. Build 50 domain-specific evals. They'll tell you more than every public benchmark combined.

**3. Not monitoring model quality in production.** Model providers update models silently, and deprecated IDs can be rerouted: from December 1, 2026, Google serves `gemini-2.5-pro` requests with Gemini 3.8 Flash at Flash rates. A model that worked perfectly last month may have regressed on your specific task. Monitor output quality continuously — schema adherence, task success rate, user satisfaction — and alert on regressions.

**4. Over-engineering routing for simple use cases.** If you have one task type and one model works well, a YAML config file is a better routing layer than a classifier-based dynamic router. Build routing complexity to match workload complexity, not to show off.

**5. Ignoring prompt caching.** If your system prompt exceeds 2K tokens and you're making more than a few hundred requests/day, you're leaving most of that input cost on the table: on current Anthropic, OpenAI, and Google models, cache reads cost 90–97.5% less than uncached input. This should be day-one infrastructure.

**6. Using reasoning models for everything.** Sending a summarization request to a flagship at maximum reasoning effort is like hiring a PhD to sort mail. Match model capability to task complexity. Most requests in a production system are simple — route them to simple models.

**7. No fallback chain.** Every production system should have at least primary + secondary model configuration. Provider outages happen monthly. A single point of failure on a model API is an unforced availability risk.

**8. Fine-tuning too early.** Teams that fine-tune before they have evals, before they have 2K+ examples, or before they've exhausted prompt engineering are wasting cycles. Fine-tuning is a scaling optimization, not a capability unlock.

**9. Treating cost as a fixed constraint.** List prices move fast and in both directions. Anthropic's Opus tier went from $15/$75 (Opus 4) to $4/$20 (Opus 5.5), so a model that's too expensive today may be affordable in two quarters. But Gemini 4 Carbon doubles to $4/$20 on December 1, 2026. Build cost monitoring and make architectural decisions based on the cost trajectory, not today's price sheet — and keep routing flexible enough to move off a model that gets repriced.

**10. Confusing context window size with usable context.** A model that advertises 1M tokens doesn't deliver 1M tokens of useful comprehension. Effective context degrades well before the limit. Design for the effective window (a common rule of thumb is 50–70% of advertised, not a measured constant; test it on your task), not the maximum.

---

## Check Your Understanding

Answer each question before opening its answer. Run `bun run learn -- quiz ai-engineering.model-selection-and-routing` to record how you did and schedule reviews.

1. [explain] Why is model selection better treated as a constraint satisfaction problem than as a rankings exercise?
   <details><summary>Answer</summary>

   There is no single best model, only best models for specific tasks at specific price points. You match the capabilities you actually need against hard constraints like latency, cost ceiling, and data residency, then filter to models that satisfy both. Among the survivors you pick the cheapest one that meets your quality bar, rather than whichever tops a leaderboard.
   </details>

2. [apply] Your team wants to standardize on the model with the highest MMLU and HumanEval scores for an internal coding assistant on a large enterprise codebase. What should you do before committing?
   <details><summary>Answer</summary>

   Treat those scores as an initial filter only. MMLU is contaminated, so scores are inflated (the primer cites one estimate of 8–15 points). HumanEval is saturated and tests isolated, fully specified functions, so a 90%+ pass rate says little about code quality in a large existing codebase. Build 50–100 domain-specific evals from your actual workload with automated scoring. Then A/B test a challenger by routing 5–10% of production traffic and comparing quality, latency, and cost.
   </details>

3. [explain] Why is the quality estimator the critical component in cascade routing?
   <details><summary>Answer</summary>

   A cascade only escalates from a cheap model to a more capable one when the quality check says the cheaper response is not good enough. A bad estimator either accepts poor answers, which costs quality, or escalates answers that were fine, which pays for extra calls and latency. Dekoninck et al. prove their cascade-routing strategy optimal given its quality and cost estimates, and they identify good quality estimators as the critical factor: without reliable post-hoc quality estimation, cascading helps little.
   </details>

4. [apply] Your primary provider keeps returning HTTP 200, but responses have started failing schema validation and getting noticeably shorter. Your circuit breaker hasn't tripped. What should change?
   <details><summary>Answer</summary>

   This is quality degradation, the hardest failure mode, because status codes look healthy. Add output validation: check structured output against the expected schema, watch the response length distribution, and track refusals and downstream task success. When quality drops below a threshold, trip that provider's circuit and fall back just as you would for a 500 error.
   </details>

5. [misconception] A teammate says: "Prompt order doesn't matter for caching. Put the user's message first and the 6K-token system prompt and tool definitions after it, and the provider will still cache it." What's wrong?
   <details><summary>Answer</summary>

   Prompt caching stores processed KV tensors for repeated prefixes, so only a stable prefix can be reused. If the changing user message comes first, every request has a different prefix and the large stable block never gets a cache hit. Put system instructions, tool definitions, and persona first, and dynamic content like the user message and recent history last.
   </details>

6. [explain] How can a model that is 50% cheaper per token end up costing more than the expensive model?
   <details><summary>Answer</summary>

   The per-token rate is the least important number; total cost of ownership also includes retries, errors that need human review, and the cost of latency. If the cheaper model has twice the error rate and failures need human review, those costs can easily outweigh the token savings. Compare models on cost per successful outcome, not on the price sheet.
   </details>

7. [apply] You need to classify about 1M support tickets per month into fixed categories, with a sub-100ms latency requirement. Someone proposes routing them to o3 for accuracy. How do you respond?
   <details><summary>Answer</summary>

   Reasoning models are a poor fit: their 5–60s thinking time is incompatible with sub-100ms classification, and you pay for thinking tokens you never see. At this volume on a narrow, fixed-category task, a fine-tuned small model served locally can match a prompted frontier model at a fraction of the cost and respond in under 50ms, which the primer notes no frontier API can match. A cheap hosted model (the primer's examples are Mistral Small and Gemini Flash) only fits if the latency budget can absorb a network round-trip.
   </details>

8. [recall] What are the three states of a circuit breaker, and what happens in each?
   <details><summary>Answer</summary>

   Closed is normal operation: requests flow through and failures are counted. Open means the breaker has tripped, so all requests are blocked and immediately fall back, putting no load on the failing provider. Half-open comes after a cooldown: a limited number of probe requests (often just one) are let through, and the circuit closes if they succeed or reopens if a probe fails.
   </details>

---

## Key References

| Reference | Year | Relevance |
|-----------|------|-----------|
| Moslem & Kelleher, "Dynamic Model Routing and Cascading for Efficient LLM Inference: A Survey" (arXiv:2603.04445) | 2026 | Comprehensive survey of routing architectures and quality estimators |
| Dekoninck et al., "A Unified Approach to Routing and Cascading for LLMs" (ICML 2025) | 2025 | Proves cascade routing is theoretically optimal; quality estimator is the critical factor |
| OpenAI, "Why We No Longer Evaluate SWE-Bench Verified" | 2026 | ≥59.4% of an audited subset of often-failed tasks had flawed tests; pervasive contamination |
| Microsoft Research, "The SWE-Bench Illusion: When State-of-the-Art LLMs Remember Instead of Reason" | 2026 | Memorization vs. reasoning — buggy-file identification 76% on SWE-bench Verified vs. 53% on other repos |
| Digiteria Labs, "AI Benchmark Scores Are Lying — MMLU Inflated 8–15 Points" | 2026 | Quantifies contamination across major benchmarks |
| LMSYS, Chatbot Arena leaderboard | Ongoing | Most reliable human preference signal, updated continuously |
| Red Hat, "Ollama vs. vLLM: A deep dive into performance benchmarking" (https://developers.redhat.com/articles/2025/08/08/ollama-vs-vllm-deep-dive-performance-benchmarking) | 2025 | 19x peak throughput for vLLM (793 vs 41 tokens/s) at up to 256 concurrent users |
| Anthropic, Prompt Caching documentation (https://platform.claude.com/docs/en/build-with-claude/prompt-caching) | 2026 | Cache reads at 0.025–0.10x base input depending on model; 5-minute and 1-hour TTLs; implementation guide |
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
| **Extended thinking** | Inference mode where the model generates internal reasoning tokens before producing visible output (Anthropic's manual mode on older Claude models; current ones use adaptive thinking steered by effort) |
| **Fallback chain** | Ordered list of model providers tried sequentially when earlier ones fail |
| **KV cache** | Key-value tensors from transformer attention layers, stored to avoid recomputation on repeated prefixes |
| **LoRA** | Low-Rank Adaptation — parameter-efficient fine-tuning that trains small adapter matrices rather than full model weights |
| **MoE** | Mixture of Experts — architecture where only a subset of model parameters activate per token, reducing compute cost |
| **PagedAttention** | Memory management technique (used by vLLM) that pages KV cache like virtual memory, enabling efficient batching |
| **Prompt caching** | Provider-side storage of processed prompt prefixes to skip recomputation on subsequent requests |
| **Quality estimator** | Component that judges whether a model's output meets quality criteria — the critical element in cascade routing |
| **Reasoning tokens** | Internal chain-of-thought tokens generated by reasoning models — billed but not shown in output |
| **Static routing** | Fixed mapping from task types to models, defined at configuration time |
| **Thinking budget** | Developer control over how much a model reasons before answering: a token cap on older APIs (Claude `budget_tokens`, Gemini 2.5 thinking budgets), an effort level on current ones |
| **TTFB** | Time to First Byte — latency from request submission to first token of response |
| **TCO** | Total Cost of Ownership — full cost including tokens, retries, errors, human review, and latency |
