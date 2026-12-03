---
type: primer
title: Observability and LLMOps
status: review
node: ai-engineering.observability-and-llmops
written: 2026-05-04
reviews: []
---
# Observability and LLMOps

Your LLM application is a black box that hallucinates, costs money per keystroke, and changes behavior when the provider ships a silent model update on a Tuesday afternoon. Traditional observability — metrics, logs, dashboards — was built for deterministic systems where the same input produces the same output. That assumption is gone. LLMOps is the operational discipline that replaces it: tracing non-deterministic execution, tracking cost as a first-class signal, detecting behavioral drift without ground truth, and closing the loop from production observations back to evals and prompts.

Hands-on lab: [Observability Lab](labs/observability-lab.md)

Sister primers: [Agentic Harness Engineering](agentic-harness-engineering.md), [Agentic Memory Systems](agentic-memory-systems.md), [Agent Swarms and Fleets](agent-swarms-and-fleets.md)

---

## I. Why Traditional Observability Fails for LLM Applications

Traditional APM assumes three things: outputs are deterministic, correctness is binary, and drift requires a code change. LLM applications violate all three.

| Assumption | Traditional Software | LLM Application |
|---|---|---|
| Determinism | Same input → same output | Same input → different output every time |
| Correctness | Assert on exact values | No ground truth at runtime — "good enough" is subjective |
| Drift trigger | Code deploy, config change | Provider model update, prompt decay, retrieval quality shift |
| Cost model | Fixed per request (compute) | Variable per request (tokens × price × retries) |
| Error semantics | Exceptions, HTTP status codes | Hallucination, refusal, off-topic, unsafe content — all return 200 OK |

### The four problems you must solve

**1. Non-deterministic outputs.** You cannot write an assertion that says "the response should be X." You need statistical quality signals: output length distributions, tool call patterns, embedding similarity to known-good responses, and LLM-as-judge evaluations run asynchronously.

**2. No ground truth at runtime.** In classification, you eventually get labels. In generative AI, the user may never tell you the output was wrong. You need proxy signals: thumbs up/down, implicit signals (did the user retry? did they use the tool output?), and periodic human review of sampled outputs.

**3. Behavioral drift without code changes.** OpenAI, Anthropic, and Google update models behind stable API version strings. Your application changes behavior without a single line of code changing. You need behavioral baselines and continuous monitoring against them.

**4. Cost as a first-class operational concern.** A single agentic session can cost $0.002 or $2.00 depending on the task. A prompt regression that adds 500 tokens per call can double your monthly bill. Cost must be tracked per-call, attributed per-feature, and alerted on like latency.

---

## II. The Observability Stack for Agents

An agent's execution is a tree, not a line. A user query triggers an LLM call, which triggers tool calls, which trigger sub-LLM calls, which trigger retrievals. Traditional request-response tracing captures none of this structure.

### The trace tree model

```
Trace: "Deploy the service to staging"
├── Agent Span (root reasoning step)
│   ├── LLM Span (plan generation — Claude 4 Sonnet)
│   │   └── input_tokens: 4200, output_tokens: 890, cost: $0.018
│   ├── Tool Span (check_cluster_status)
│   │   └── duration: 1.2s, result: "healthy"
│   ├── LLM Span (decide next action)
│   │   └── input_tokens: 5100, output_tokens: 340, cost: $0.014
│   ├── Tool Span (deploy_service)
│   │   └── duration: 34s, result: "deployed, 3 replicas"
│   ├── LLM Span (verify and summarize)
│   │   └── input_tokens: 5800, output_tokens: 220, cost: $0.015
│   └── Total: 3 LLM calls, 2 tool calls, $0.047, 37.4s
```

### Key span types

| Span Kind | What It Captures | Key Attributes |
|---|---|---|
| **Agent** | A reasoning step — the full turn of think → act → observe | step_number, total_steps, termination_reason |
| **LLM** | A single model API call | model, input_tokens, output_tokens, cost, latency, finish_reason |
| **Tool** | A tool invocation (MCP, function call) | tool_name, arguments, result_summary, duration, error |
| **Retriever** | A vector search or knowledge base query | query, top_k, num_results, relevance_scores |
| **Chain** | Deterministic orchestration logic | chain_type (prompt_format, routing, validation) |
| **Guardrail** | Safety/policy check | check_type, passed, triggered_rules |

Every span carries: `trace_id`, `span_id`, `parent_span_id`, `start_time`, `end_time`, `status`. This lets you reconstruct the full execution tree for any session, which is essential for debugging agent failures (§X).

---

## III. Tracing Standards

Two competing specifications define how LLM traces are structured. As of early 2026, both are actively used and neither has won outright.

### OpenTelemetry GenAI Semantic Conventions

The OpenTelemetry GenAI Special Interest Group (active since April 2024) is building standardized semantic conventions for AI workloads on top of existing OTel primitives. All GenAI conventions remain **experimental** ("Development" status) as of November 2026, after moving to a dedicated `semantic-conventions-genai` repo (first release v0.1.0, November 2026), but major vendors — Datadog (native since OTel v1.37), Grafana, New Relic — already support them.

Key attributes:

```yaml
gen_ai.provider.name: "anthropic"   # replaced the deprecated gen_ai.system
gen_ai.request.model: "claude-4-sonnet-20260301"
gen_ai.response.model: "claude-4-sonnet-20260301"
gen_ai.operation.name: "chat"
gen_ai.usage.input_tokens: 4200
gen_ai.usage.output_tokens: 890
gen_ai.request.temperature: 0.7
gen_ai.request.max_tokens: 4096
gen_ai.response.finish_reasons: ["stop"]
```

The conventions also cover agent spans, MCP tool calls, and prompt/completion events. Opt-in via `OTEL_SEMCONV_STABILITY_OPT_IN=gen_ai_latest_experimental` to use the latest experimental version.

**Strength:** Vendor-neutral, backed by the CNCF, integrates with existing OTel infrastructure (Jaeger, Grafana Tempo, Datadog).
**Weakness:** Still experimental — attribute names may change. Agent-specific conventions (task tracking, memory management) are still in draft.

### OpenInference (Arize)

OpenInference is a separate semantic convention spec built on OTel but specifically designed for AI workloads. It defines richer span kinds than the current OTel GenAI conventions:

- `AGENT`, `LLM`, `TOOL`, `RETRIEVER`, `CHAIN`, `EMBEDDING`, `RERANKER`, `GUARDRAIL`, `EVALUATOR`, `PROMPT`

Each span kind has purpose-built attributes. A `RETRIEVER` span includes `retrieval.documents` with content and scores. An `LLM` span includes structured `input.messages` and `output.messages` with role/content pairs.

**Strength:** More mature AI-specific semantics, especially for agent traces. Already supported by Arize Phoenix and several open-source tools.
**Weakness:** Single-vendor origin. May converge with OTel GenAI conventions over time, or may not.

### What to record on every LLM call

At minimum, capture these attributes regardless of which spec you follow:

| Attribute | Why |
|---|---|
| `model` | Which model was used (including version/snapshot) |
| `prompt_hash` | Content-hash of the prompt template — detects prompt changes |
| `input_tokens`, `output_tokens` | Token economics |
| `latency_ms` | Time to first token and total time |
| `cost_usd` | Computed cost based on model pricing |
| `finish_reason` | `stop`, `max_tokens`, `tool_calls`, `content_filter` |
| `tool_calls` | List of tools invoked (name, arguments hash) |
| `retrieval_results` | Number of chunks retrieved, relevance scores |
| `error` | Error type and message if the call failed |
| `session_id`, `user_id` | For attribution and debugging |
| `prompt_version` | Which version of the prompt template was used |

---

## IV. The Observability Platform Landscape (2026)

The market is crowded, moving fast, and consolidating. Here is the state of play as of April 2026.

| Platform | Model | Self-Host | Tracing | Evals | Prompt Mgmt | Cost Tracking | Pricing (entry) |
|---|---|---|---|---|---|---|---|
| **Langfuse** | Open-source (MIT) | Yes | Full trace trees | Built-in | Versioning + A/B | Per-call | Free / $50/mo cloud |
| **Braintrust** | Commercial | No | Agent traces | CI/CD-native eval gates | Yes | Per-call attribution | $249/mo (Pro) |
| **LangSmith** | Commercial | No | Auto-trace (LangChain) | Suite | Playground | Basic | Free 5K traces / $39/mo |
| **Arize Phoenix** | Open-source | Yes | OpenInference | Clustering, drift | No | No | Free / $50/mo cloud |
| **Portkey** | Gateway + observability | Partial (gateway OSS) | Via gateway proxy | No | No | Real-time | Free tier / usage-based |
| **Helicone** | Commercial (acquired) | No | Proxy-based | Basic | No | Yes | Maintenance mode* |
| **Lunary** | Open-source | Yes | Basic | Basic | No | Yes | Free / $50/mo |
| **OpenLIT** | Open-source (OTel-native) | Yes | OTel-native | No | No | Yes | Free |

*Helicone was acquired by Mintlify in March 2026 and placed into maintenance mode — no new features, bug fixes only. Avoid for new projects.

### How to choose

**If you want full control and self-hosting:** Langfuse or Arize Phoenix. Langfuse has the broader feature set (tracing + evals + prompt management). Phoenix has stronger drift detection and clustering.

**If you want eval-gated CI/CD as the core workflow:** Braintrust. Its evaluation-first approach with deployment gates is the most mature. Raised $80M in February 2026.

**If you're deep in the LangChain ecosystem:** LangSmith gives you automatic tracing with zero instrumentation. But the coupling is a liability if you ever migrate frameworks.

**If you want a gateway with observability as a side effect:** Portkey. It open-sourced its AI gateway in March 2026 (handles 1T+ tokens daily, 200+ providers). Observability comes from being in the request path.

**If you just want OTel-native instrumentation and already have Grafana/Datadog:** OpenLIT. One-line instrumentation, ships data to your existing OTel backend.

---

## V. Cost Management

LLM cost is not like server cost. It varies per-request by 1000x depending on input size, output length, model choice, and retry count. A runaway agent loop can burn $50 in minutes. Cost management must be structural, not an afterthought.

### Per-call cost tracking

Compute cost on every LLM call:

```typescript
function computeCost(model: string, inputTokens: number, outputTokens: number): number {
  const pricing: Record<string, { input: number; output: number }> = {
    'claude-4-sonnet':   { input: 3.00 / 1_000_000, output: 15.00 / 1_000_000 },
    'claude-4-opus':     { input: 15.00 / 1_000_000, output: 75.00 / 1_000_000 },
    'gpt-4.1':           { input: 2.00 / 1_000_000, output: 8.00 / 1_000_000 },
    'gpt-4.1-mini':      { input: 0.40 / 1_000_000, output: 1.60 / 1_000_000 },
  };
  const p = pricing[model];
  return (inputTokens * p.input) + (outputTokens * p.output);
}
```

Attach cost to every span. Aggregate up the trace tree: trace cost = sum of all LLM span costs within it.

### Cost attribution dimensions

Track cost along multiple axes simultaneously:

| Dimension | Why |
|---|---|
| **User / tenant** | Billing, abuse detection, per-user budgets |
| **Feature / endpoint** | Know which feature is expensive |
| **Agent / skill** | Know which agent behavior is costly |
| **Model** | Track spend per model, identify optimization targets |
| **Prompt version** | Detect when a prompt change increases cost |
| **Environment** | Separate dev/staging/production spend |

### Budget alerts

Do not wait for the monthly invoice. Implement:

- **Daily pace alerts:** If today's spend extrapolated to month-end exceeds the budget by >20%, alert.
- **Per-session caps:** Hard-stop agent loops after $X per session. This is a safety mechanism, not optimization.
- **Anomaly detection:** Alert when daily spend deviates >2σ from the trailing 7-day average.
- **Root cause attribution:** Every cost alert must include *why* — which feature, which prompt version, which user cohort drove the increase. An alert without attribution is just a panic notification (Opsmeter, 2026).

### The prompt optimization ↔ cost relationship

Prompt optimization is cost optimization. Reducing prompt length by 30% directly reduces input token costs by 30%. Concrete tactics:

- **Prompt compression:** Remove verbose instructions the model doesn't need. Test with evals to verify quality holds.
- **Model routing:** Use a cheap model (GPT-4.1 Mini, Haiku) for simple tasks, expensive model (Opus, Sonnet) for complex ones. Route by estimated complexity.
- **Caching:** Cache identical prompt+model combinations. Anthropic's prompt caching and OpenAI's predicted outputs reduce costs for repetitive prompts.
- **Output length control:** Set `max_tokens` appropriately. Don't let the model generate 4000 tokens when 400 suffice.

---

## VI. Behavioral Drift Detection

Your application's behavior will change without any code deploy. The model provider updates weights. The retrieval index drifts as new documents are added. The distribution of user queries shifts seasonally. You need to detect these changes before users report them.

### Why drift happens in LLM applications

| Drift Type | Cause | Example |
|---|---|---|
| **Model drift** | Provider updates model weights behind a stable API | GPT-4o becomes more concise after a January update; your summaries lose detail |
| **Data drift** | Upstream retrieval sources change | New docs added to the knowledge base contain jargon the prompt doesn't handle |
| **Behavioral drift** | Accumulated context pressure, prompt decay | Agent starts refusing tasks it previously handled confidently |
| **Configuration drift** | Untracked changes to temperature, system prompt, tool definitions | Someone bumps temperature from 0.3 to 0.7 in a config file |

Research from arXiv (Patel et al., January 2026 — "Agent Drift: Quantifying Behavioral Degradation in Multi-Agent Systems") found that in multi-step agent pipelines, a 5% accuracy degradation per step compounds to a 23% end-to-end failure rate. Small drift has large consequences.

### Detection approaches (no ground truth required)

You cannot check if outputs are "correct" — but you can check if they are *consistent* with historical behavior.

**Statistical baselines:**
- **Output length distribution:** Track p50/p95 of output token counts per endpoint. A sudden shift means something changed.
- **Tool call frequency:** If your agent normally calls 2.3 tools per session and suddenly averages 4.1, investigate.
- **Error/refusal rate:** Track refusals, content filter triggers, and parsing failures as rates, not counts.
- **Finish reason distribution:** A spike in `max_tokens` finish reasons means outputs are being truncated.

**Embedding-based methods:**
- Embed a sample of outputs daily. Track the centroid of the embedding cluster. If the centroid moves beyond a threshold (cosine distance > 0.05 from the 30-day baseline), flag it.
- Compare embedding distributions using statistical tests (MMD, KL divergence) between weekly windows.

**Behavioral fingerprinting:**
- Define a "fingerprint" of structured signals: average response length, tone score, policy compliance rate, tool selection distribution, answer structure patterns.
- Score new outputs against the fingerprint. Alert on deviation.

**Continuous probing (synthetic canaries):**
- Run a fixed set of test prompts on a schedule (hourly, daily). Compare outputs against known-good baselines using LLM-as-judge or deterministic checks.
- This is the most reliable method — you control the inputs, so output changes are attributable to the model or system, not user behavior.

Tools: DriftWatch (open-source, supports GPT-4o/Claude/Gemini — detects drift within 5 minutes), Arize Phoenix (embedding drift clustering), custom probing pipelines.

---

## VII. Production Monitoring Dashboards

A production LLM dashboard is not an APM dashboard. The signals are different. Here is what belongs on it.

### The essential panels

**Latency:**
- Time to first token (TTFT) p50 / p95 / p99
- Total generation time p50 / p95 / p99
- Breakdown by model and endpoint
- Latency over time (detect provider degradation)

**Error rates:**
- By error type: API errors, timeouts, rate limits, content filter, parsing failures
- Refusal rate (model refuses to answer)
- Tool call failure rate
- Hallucination rate (if you run async evals)

**Cost:**
- Cost per session (p50, p95)
- Daily spend by feature / model / environment
- Token usage: input vs output, trending over time
- Cost per user (for multi-tenant systems)
- Month-to-date vs budget with projected end-of-month

**Quality proxy signals:**
- Output token length distribution (sudden changes indicate drift)
- Tool calls per session distribution
- Cache hit rate (prompt cache, retrieval cache)
- Model fallback rate (how often the primary model is unavailable and fallback is used)
- Retrieval relevance scores (if using RAG)

**Operational:**
- Requests per second / minute
- Active sessions
- Queue depth (for async/batch processing)
- Rate limit utilization (% of provider rate limit consumed)

### Dashboard layout recommendation

```
┌──────────────────────────────────────────────────────────┐
│  Row 1: KPI cards — today's cost, error rate, p95       │
│         latency, active sessions, cache hit rate         │
├──────────────────────────────────────────────────────────┤
│  Row 2: Time series — latency p50/p95, error rate,      │
│         cost per hour (last 24h)                         │
├──────────────────────────────────────────────────────────┤
│  Row 3: Breakdowns — cost by model, errors by type,     │
│         token usage by feature                           │
├──────────────────────────────────────────────────────────┤
│  Row 4: Drift signals — output length distribution,     │
│         tool call frequency, embedding distance          │
├──────────────────────────────────────────────────────────┤
│  Row 5: Operational — rate limit %, fallback rate,       │
│         queue depth, requests/min                        │
└──────────────────────────────────────────────────────────┘
```

---

## VIII. Alerting for LLM Applications

Alert fatigue kills observability programs. LLM applications are noisy by nature — output varies, latency fluctuates with provider load, costs spike on complex queries. Alert on things that are *actionable*, not things that are *variable*.

### What to alert on

| Signal | Threshold Pattern | Why |
|---|---|---|
| **Latency spike** | p95 > 2× trailing 7-day p95 for 10+ minutes | Provider degradation or prompt bloat |
| **Error rate** | > 5% for 5+ minutes (vs baseline < 1%) | API issues, rate limiting, breaking changes |
| **Cost anomaly** | Daily pace > 2σ above 7-day average | Runaway loops, prompt regression, abuse |
| **Safety filter triggers** | > 0.5% of requests trigger content filter | Prompt injection, adversarial inputs |
| **Refusal rate spike** | > 3× baseline for 15+ minutes | Model update changed refusal boundaries |
| **Tool call anomaly** | Tool call frequency deviates > 2σ | Agent stuck in a loop or tool is broken |
| **Cache hit rate drop** | Falls below 50% of baseline | Cache invalidation, prompt template change |
| **Model fallback rate** | Primary model unavailable > 5% of requests | Provider outage, need to activate backup |

### Avoiding alert fatigue

- **Use anomaly detection, not static thresholds.** LLM workloads are bursty. A static "latency > 3s" alert will fire constantly. Use dynamic baselines.
- **Deduplicate and group.** A provider outage triggers latency, error, and cost alerts simultaneously. Group correlated signals.
- **Severity tiers.** Page on: cost runaway (money burning), safety filter spikes (reputation risk), full provider outage. Slack on: latency drift, cache hit drops, tool call anomalies. Email on: weekly drift reports.
- **Alert on rates, not counts.** "50 errors" means nothing without knowing total volume. "5% error rate sustained 10 minutes" is actionable.

---

## IX. CI/CD for LLM Applications

The prompt is code. The retrieval config is code. The model selection logic is code. Treat them with the same rigor as application code: version control, review, automated testing, staged rollout. [Evaluation and Testing](evaluation-and-testing.md) §VII covers prompt versioning from the eval-gating perspective; this section focuses on the operational deployment pipeline.

### Prompt versioning

Store prompts as versioned artifacts alongside application code. Each prompt version is an immutable snapshot.

```
prompts/
├── deploy-planner/
│   ├── v1.0.0.md        # Initial version
│   ├── v1.1.0.md        # Added safety checks
│   ├── v1.2.0.md        # Reduced token count
│   └── metadata.yaml    # Version history, author, rationale
├── cost-analyzer/
│   ├── v2.0.0.md
│   └── metadata.yaml
```

```yaml
# metadata.yaml
versions:
  - version: "1.2.0"
    date: "2026-03-15"
    author: "team-infra"
    rationale: "Reduced prompt by 400 tokens (-30% cost) while maintaining quality"
    model: "claude-4-sonnet-20260301"
    eval_pass_rate: 0.94
    known_edge_cases:
      - "Struggles with multi-region deployments"
```

**Pin versions in production.** Never deploy "latest." A `prompt_version` field on every LLM span lets you correlate quality changes to specific prompt releases.

### Eval gates before deployment

Every prompt change runs through an evaluation pipeline before it reaches production:

```
PR with prompt change
    → CI triggers eval suite
    → Run candidate prompt on eval dataset (100-500 examples)
    → Compare to baseline: quality, latency, cost, safety
    → Gate criteria:
        - Quality pass rate: must not drop > 1.5%
        - Latency: must not increase > 20%
        - Cost: must not increase > 10% (without explicit approval)
        - Safety: zero regressions on safety evals
    → If all gates pass → merge
    → If any gate fails → block merge, require review
```

Braintrust (2026) and LangSmith both offer native CI/CD integration that blocks merges when eval scores drop. Langfuse 3.0 added prompt management with A/B testing capabilities.

### Canary deployments for prompt changes

Don't flip 100% of traffic to a new prompt version. Roll out gradually:

1. Deploy new prompt version alongside current version
2. Route 5% of traffic to new version
3. Monitor quality signals, cost, latency for 24-48 hours
4. If metrics hold, increase to 25%, then 50%, then 100%
5. Keep the previous version pinned for instant rollback

### Rollback strategies

- **Instant rollback:** Switch `prompt_version` pointer back to the previous version. Takes effect immediately — no deployment needed.
- **Model rollback:** If a model update causes degradation, fall back to a pinned model snapshot (e.g., `claude-4-sonnet-20260101` instead of `claude-4-sonnet-20260301`).
- **Feature flags:** Gate new agent behaviors behind feature flags. Kill switch for individual capabilities without rolling back the entire system.

---

## X. Debugging Agent Failures

When an agent fails — produces a wrong answer, gets stuck in a loop, calls the wrong tool, hallucinates a resource that doesn't exist — you need to understand *where in the execution tree* things went wrong. This is fundamentally different from debugging a web request.

### The debugging workflow

**1. Start with the trace.** Pull the full trace tree for the failed session. Every LLM call, tool call, and reasoning step should be visible as a span with inputs and outputs.

**2. Identify the divergence point.** Walk the trace from the beginning. At which step did the agent's reasoning diverge from what you'd expect? Common patterns:

| Failure Pattern | What to look for in the trace |
|---|---|
| **Wrong plan** | First LLM call — did the model misunderstand the task? Check the system prompt and user message. |
| **Wrong tool selection** | LLM span where `tool_calls` contains an unexpected tool. Check if tool descriptions are ambiguous. |
| **Tool call with bad arguments** | Tool span — inspect the arguments. Often the model fabricates IDs or paths. |
| **Tool returned unexpected data** | Tool span — inspect the result. Did the API change? Did permissions expire? |
| **Lost context** | Compare context window usage across spans. Did compaction drop critical information? |
| **Infinite loop** | Count agent spans. If step_number exceeds your budget, the termination condition failed. |
| **Hallucinated completion** | Final LLM span — model declared success without actually completing the task. |

**3. Replay the trace.** Re-run the exact sequence of LLM calls with the same inputs, several times. If the failure doesn't reproduce, it is intermittent sampling variance: measure how often it recurs (temperature 0 reduces but doesn't guarantee determinism on hosted APIs). If it reproduces consistently, the issue is in the prompt, context, or tool.

**4. Compare prompt variants.** If you suspect the prompt, create a variant with more explicit instructions for the failure case. Run both against the same input. A/B comparison in Langfuse or Braintrust makes this easy.

### Tooling for debugging

- **Langfuse / Braintrust:** Visual trace explorer with span-level input/output inspection, prompt comparison, session replay
- **Arize Phoenix:** Trace clustering to find similar failures, embedding visualization
- **Custom logging:** At minimum, log the full prompt and completion for every LLM call with a trace ID. Without this, debugging is guesswork.

---

## XI. The Feedback Loop: Observability → Evals → Improvement

Observability without action is surveillance. The value of production monitoring comes from feeding observations back into the development cycle. This section is the canonical reference for the production feedback loop; [Evaluation and Testing](evaluation-and-testing.md) §IX covers the eval-methodology side of production evaluation.

### The flywheel

```
Production traffic
    → Observe: trace, measure, detect anomalies
    → Curate: sample interesting cases (failures, edge cases, drift)
    → Evaluate: add curated cases to eval datasets
    → Improve: update prompts, retrieval, tools based on eval results
    → Deploy: ship improvements through eval-gated CI/CD
    → Monitor: observe the impact in production
    → (repeat)
```

### Connecting production to evals

**Failure sampling:** Automatically flag traces where: the user retried, the safety filter triggered, the agent exceeded its step budget, or output embedding distance was >2σ from the centroid. Add these to a review queue.

**Golden dataset expansion:** When a human reviewer confirms a production failure, add the input (and the corrected expected output) to the eval dataset. Over time, your eval set becomes a comprehensive regression suite built from real production scenarios.

**A/B prompt testing:** Run two prompt versions in production simultaneously. Collect quality signals on both. The winning version becomes the new baseline, and the eval dataset grows to include the test cases that differentiated them.

**Retrieval quality feedback:** Track which retrieved chunks the model actually used (cited, referenced, or incorporated into the answer) versus which were retrieved but ignored. Feed this back to re-rank tuning and chunk strategy.

### What this looks like in practice

```
Week 1: Ship v1 prompt. Monitor.
Week 2: Drift detected — refusal rate up 2%. Investigate.
         Root cause: model update changed safety boundaries.
         Action: adjust prompt to be more explicit about allowed actions.
Week 3: Ship v1.1 prompt through eval gate. 12 new eval cases from
         production failures added to the suite.
Week 4: Cost anomaly — a new feature drives 3x token usage.
         Action: optimize retrieval to reduce context size.
         Action: route simple queries to cheaper model.
Week 5: Eval suite now has 340 cases (up from 200 at launch).
         Quality pass rate: 96% (up from 91%).
```

The teams that run this loop weekly improve fast. The teams that treat observability as "dashboards we check during incidents" improve never.

---

## XII. Anti-Patterns

These are the mistakes we see repeatedly. Avoid them.

### 1. Logging everything with no structure

Dumping raw prompts and completions into CloudWatch or a JSON file is not observability. Without trace IDs, span relationships, and structured attributes, you cannot query, aggregate, or alert on anything meaningful. The data is write-only.

**Fix:** Use a tracing standard (OTel GenAI or OpenInference). Structured spans with typed attributes. Invest 2 days in instrumentation and save months of debugging.

### 2. Not tracking costs until the bill arrives

"We'll optimize costs later" is how you get a $40K surprise on your March invoice. One prompt regression, one runaway agent loop, one user who discovers they can make the agent write novels — any of these can blow your budget.

**Fix:** Compute cost on every LLM call. Attribute to user/feature/prompt. Set daily budget alerts from day one.

### 3. Treating LLM observability as optional

"The model works fine in testing, we don't need production monitoring." It works fine until the provider ships a model update, or your retrieval index gets stale, or usage patterns shift. Without monitoring, you find out from user complaints.

**Fix:** Observability is part of the MVP. If you can't trace a production session end-to-end, you're not production-ready.

### 4. Monitoring only model API calls

You trace the LLM call but not the retrieval step that fed it bad context, not the tool call that returned stale data, not the routing logic that picked the wrong model. The LLM call is one node in a tree. The failure is usually in a different node.

**Fix:** Instrument the full agent loop. Every retrieval, tool call, routing decision, guardrail check, and orchestration step gets a span.

### 5. Static eval datasets that never grow

You launch with 50 hand-written eval cases and never add more. Production reveals failure modes you never imagined. Your eval suite doesn't cover them. You can't regression-test fixes.

**Fix:** Run the flywheel (§XI). Sample production failures, curate them, add them to the eval suite. Your eval dataset should grow every week.

### 6. Alerting on everything

Twenty alerts firing on a normal Tuesday morning. The team ignores all of them. When a real incident happens, nobody notices.

**Fix:** Alert on actionable signals with dynamic baselines (§VIII). Page on money and safety. Slack on trends. Email on reports.

### 7. Ignoring the orchestration layer

You have great visibility into individual LLM calls but no visibility into the agent's decision-making process. Why did it choose that tool? Why did it stop after 3 steps instead of 5? Why did it retry?

**Fix:** Emit agent-level spans with step metadata: step_number, decision_rationale, termination_reason, tools_considered. The orchestration layer is where most agent bugs live.

### 8. Treating fleet monitoring as single-agent monitoring at scale

Multi-agent fleets introduce fleet-specific signals — coordination overhead, per-agent behavioral drift, credential rotation, circuit breakers — that single-agent dashboards don't cover. If you're running agent fleets, see [Agent Swarms and Fleets](agent-swarms-and-fleets.md) §VII for fleet-specific observability patterns built on top of the generic LLM monitoring described here.

---

## Check Your Understanding

Answer each question before opening its answer. Run `bun run learn -- quiz ai-engineering.observability-and-llmops` to record how you did and schedule reviews.

1. [explain] Which assumptions of traditional APM break for LLM applications, and why does that matter for error detection?
   <details><summary>Answer</summary>

   Traditional APM assumes deterministic outputs, binary correctness, and drift that only follows a code or config change. LLM applications produce different outputs for the same input, have no ground truth at runtime, and drift when providers update models behind stable version strings. Their worst failures, such as hallucinations, refusals, and off-topic or unsafe content, all return 200 OK, so status codes and exceptions don't reveal them.
   </details>

2. [apply] An agent gave a user a wrong answer, but every LLM span in the trace looks reasonable. How do you find the cause?
   <details><summary>Answer</summary>

   The LLM call is one node in a tree, and the failure is usually in a different node. Walk the full trace from the start to find the divergence point, inspecting retriever spans for bad context, tool spans for fabricated arguments or unexpected results, and routing decisions. Then replay the trace with the same inputs: if the failure doesn't reproduce, it is intermittent sampling variance, so measure how often it recurs; if it reproduces consistently, the problem is in the prompt, context, or tool.
   </details>

3. [explain] Why are synthetic canaries considered the most reliable way to detect behavioral drift?
   <details><summary>Answer</summary>

   A synthetic canary runs a fixed set of test prompts on a schedule and compares the outputs to known-good baselines. Because you control the inputs, any change in output can be attributed to the model or system rather than to shifts in user behavior. Statistical signals from live traffic, such as output length or tool call frequency, can move just because users started asking different things.
   </details>

4. [apply] Daily spend has jumped well above its usual level, but nobody shipped application code. What instrumentation lets you find the cause quickly?
   <details><summary>Answer</summary>

   Compute cost on every LLM call and attribute it by user or tenant, feature, agent, model, prompt version, and environment. With `prompt_version` and `prompt_hash` on every span, you can see whether a prompt change added tokens, since a 500-token regression per call can double a bill. Cost alerts such as daily pace and >2σ anomaly detection should include that attribution, because an alert without the why is just a panic notification.
   </details>

5. [misconception] A teammate proposes paging on-call whenever latency exceeds 3 seconds or more than 50 errors occur in an hour. What's wrong with this design?
   <details><summary>Answer</summary>

   LLM workloads are bursty, so a static latency threshold will fire constantly and cause alert fatigue. Use dynamic baselines instead, such as p95 above twice the trailing 7-day p95 for 10+ minutes. Alert on rates rather than counts, because 50 errors means nothing without total volume, while a 5% error rate sustained for minutes is actionable. Also reserve paging for money burning, safety spikes, and full outages; latency drift belongs in a Slack-tier alert.
   </details>

6. [apply] You have a new prompt version that cuts 400 tokens. Describe how it should get from pull request to 100% of production traffic.
   <details><summary>Answer</summary>

   The PR triggers an eval suite that compares the candidate against the baseline. It merges only if quality drops no more than 1.5%, latency rises no more than 20%, cost rises no more than 10% without approval, and there are zero safety regressions. Then canary it: route 5% of traffic for 24–48 hours, move to 25%, 50%, and 100% if metrics hold, and keep the previous version pinned so you can roll back instantly by switching the `prompt_version` pointer.
   </details>

7. [explain] Why should an eval dataset grow from production traffic rather than stay as the hand-written set you launched with?
   <details><summary>Answer</summary>

   Production reveals failure modes nobody imagined at launch, and a static suite can't regression-test fixes for them. The flywheel samples suspicious traces, such as user retries, safety filter triggers, exceeded step budgets, or outlier embedding distance, for human review. Each confirmed failure becomes a new eval case, so the suite turns into a regression set built from real scenarios.
   </details>

8. [recall] What are the two competing specifications for structuring LLM traces, and how do they differ?
   <details><summary>Answer</summary>

   The OpenTelemetry GenAI Semantic Conventions are vendor-neutral, backed by the CNCF, and integrate with existing OTel backends, but are still experimental (Development status as of November 2026), so names can change. OpenInference, which originated at Arize, is also built on OTel but defines richer AI-specific span kinds such as `AGENT`, `RETRIEVER`, `RERANKER`, and `GUARDRAIL`. Its weakness is its single-vendor origin.
   </details>

---

## Key References

| Reference | Year | Relevance |
|---|---|---|
| OpenTelemetry GenAI Semantic Conventions — GenAI SIG | 2024–2026 | The emerging standard for vendor-neutral LLM tracing |
| OpenInference Specification — Arize AI | 2024–2026 | AI-native tracing spec with rich span kinds for agents |
| "Agent Drift: Quantifying Behavioral Degradation in Multi-Agent Systems" — Patel et al., arXiv:2601.04170 | Jan 2026 | Quantifies compounding drift in multi-step agent pipelines |
| Langfuse 3.0 — open-source LLM observability | 2025–2026 | Framework-agnostic tracing, prompt management, evals |
| Braintrust — eval-first observability | 2025–2026 | CI/CD-native eval gates, $80M raise Feb 2026 |
| Portkey AI Gateway — open-sourced March 2026 | 2026 | Handles 1T+ tokens daily, 200+ providers, OSS gateway |
| DriftWatch — open-source drift detection | 2025–2026 | Detects behavioral drift in GPT-4o, Claude, Gemini within 5 min |
| Opsmeter — LLM budget alerts | 2026 | Root-cause cost attribution, no-proxy integration pattern |
| "Prompt Version Control" — Supergood Solutions | 2026 | Treat prompts like production code: semver, pinning, metadata |
| Agent Stability Index (ASI) framework | 2026 | Composite metric across 12 dimensions for measuring agent drift |

---

## Glossary

| Term | Definition |
|---|---|
| **Behavioral drift** | Change in model output distribution over time without code changes, caused by provider updates, data shifts, or prompt decay |
| **Content filter** | Provider-side safety mechanism that blocks or modifies outputs deemed unsafe; triggers appear as `finish_reason: content_filter` |
| **Embedding distance** | Cosine or Euclidean distance between vector representations of outputs; used to quantify output similarity over time |
| **Eval gate** | Automated quality check in CI/CD that blocks deployment if evaluation scores fall below thresholds |
| **Finish reason** | Why the model stopped generating: `stop` (natural end), `max_tokens` (hit limit), `tool_calls` (wants to call a tool), `content_filter` (blocked) |
| **Generation** | A single LLM API call that produces output tokens — the atomic unit of LLM observability |
| **LLM-as-judge** | Using a language model to evaluate the quality of another model's output, replacing human evaluation at scale |
| **LLMOps** | Operational practices for running LLM applications in production: monitoring, cost management, deployment, drift detection |
| **OpenInference** | Arize-originated semantic convention spec for AI observability, built on OpenTelemetry with AI-native span kinds |
| **OTel GenAI** | OpenTelemetry's GenAI semantic conventions — standardized attributes for LLM calls, agent spans, and tool invocations |
| **Prompt hash** | Content-addressable hash of a prompt template; enables detecting prompt changes without storing full prompt text |
| **Prompt versioning** | Treating prompt templates as versioned, immutable artifacts with semantic versioning, metadata, and change rationale |
| **Span** | A single unit of work in a distributed trace — an LLM call, tool invocation, retrieval query, or agent reasoning step |
| **Synthetic canary** | A fixed test prompt run on a schedule against production systems to detect behavioral changes proactively |
| **Token** | The atomic unit of LLM input/output; roughly ¾ of a word for English text. The basis of both cost and context window accounting |
| **Trace** | The complete execution record of a request, organized as a tree of spans from user input to final response |
| **TTFT** | Time to first token — latency from request submission to first output token; the most user-perceptible latency metric |
