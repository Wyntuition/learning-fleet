---
type: lab
title: "Lab: Observability and LLMOps"
status: review
node: ai-engineering.observability-and-llmops
written: 2026-04-06
reviews: []
---
# Lab: Observability and LLMOps

Hands-on supplement to [Observability and LLMOps](../observability-and-llmops.md)

---

## Prerequisites

- **Docker** and **Docker Compose** installed
- **Bun** (or Node 20+) and **Python 3.11+**
- An OpenAI API key (or any OpenAI-compatible endpoint — Ollama works for exercises 2-5)
- Estimated time: **60–90 minutes**

```bash
# Verify prerequisites
docker --version    # 24+ recommended
bun --version       # 1.1+
python3 --version   # 3.11+
```

---

## Exercise 1: Run Langfuse Locally and Trace LLM Calls

**Goal:** Get Langfuse running in Docker and send traced LLM calls through it.

```bash
# Clone and start Langfuse (self-hosted)
git clone https://github.com/langfuse/langfuse.git /tmp/langfuse
cd /tmp/langfuse
docker compose up -d
```

Wait ~60 seconds, then open http://localhost:3000. Create an account and a project. Copy the **public key** and **secret key** from Project Settings → API Keys.

```bash
pip install langfuse openai
```

```python
# trace_hello.py
import os
from langfuse import Langfuse
from openai import OpenAI

os.environ["LANGFUSE_PUBLIC_KEY"] = "pk-lf-..."   # paste yours
os.environ["LANGFUSE_SECRET_KEY"] = "sk-lf-..."   # paste yours
os.environ["LANGFUSE_HOST"] = "http://localhost:3000"

lf = Langfuse()
client = OpenAI()

for i in range(3):
    trace = lf.trace(name=f"hello-{i}")
    gen = trace.generation(name="chat", model="gpt-4o-mini",
                           input=[{"role": "user", "content": f"Say hello in language #{i+1}"}])
    resp = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": f"Say hello in language #{i+1}"}],
    )
    gen.end(output=resp.choices[0].message.content,
            usage={"input": resp.usage.prompt_tokens, "output": resp.usage.completion_tokens})

lf.flush()
print("Done — check http://localhost:3000")
```

```bash
python3 trace_hello.py
```

**What to look for:** In the Langfuse UI, you should see 3 traces, each with one generation span showing input, output, model, and token counts.

**What just happened:** Langfuse acts as an OpenTelemetry-style collector purpose-built for LLMs. Each `trace` is a session-level container; each `generation` is a span representing one model call with structured metadata.

---

## Exercise 2: Nested Span Tracing for a Multi-Step Agent

**Goal:** Trace an agent with nested spans — session → LLM call → tool call — and view the tree in Langfuse.

```python
# multi_step_agent.py
import os, json, time
from langfuse import Langfuse
from openai import OpenAI

os.environ["LANGFUSE_PUBLIC_KEY"] = "pk-lf-..."
os.environ["LANGFUSE_SECRET_KEY"] = "sk-lf-..."
os.environ["LANGFUSE_HOST"] = "http://localhost:3000"

lf = Langfuse()
client = OpenAI()

trace = lf.trace(name="agent-session", user_id="lab-user", metadata={"task": "weather-lookup"})

span_plan = trace.span(name="step-1-plan")
gen1 = span_plan.generation(name="llm-plan", model="gpt-4o-mini",
    input=[{"role": "user", "content": "What's the weather in Tokyo? Think step by step."}])
r1 = client.chat.completions.create(model="gpt-4o-mini",
    messages=[{"role": "user", "content": "What's the weather in Tokyo? Think step by step."}])
gen1.end(output=r1.choices[0].message.content,
         usage={"input": r1.usage.prompt_tokens, "output": r1.usage.completion_tokens})

tool_span = span_plan.span(name="tool-weather-api")
time.sleep(0.2)  # simulate tool latency
tool_span.end(output=json.dumps({"city": "Tokyo", "temp_c": 18, "condition": "cloudy"}))
span_plan.end()

span_answer = trace.span(name="step-2-answer")
gen2 = span_answer.generation(name="llm-answer", model="gpt-4o-mini",
    input=[{"role": "user", "content": "Summarize: Tokyo is 18°C and cloudy."}])
r2 = client.chat.completions.create(model="gpt-4o-mini",
    messages=[{"role": "user", "content": "Summarize: Tokyo is 18°C and cloudy."}])
gen2.end(output=r2.choices[0].message.content,
         usage={"input": r2.usage.prompt_tokens, "output": r2.usage.completion_tokens})
span_answer.end()

lf.flush()
print("Done — check the trace tree in Langfuse")
```

**What to look for:** In Langfuse, expand the trace. You should see a tree: `agent-session` → `step-1-plan` → `llm-plan` + `tool-weather-api`, then `step-2-answer` → `llm-answer`. The nesting shows parent-child relationships.

**What just happened:** Spans nest via `.span()` on a parent. This mirrors OpenTelemetry's span tree model but adds LLM-specific fields (model, tokens, cost). Production agents instrument every LLM call and tool invocation this way.

---

## Exercise 3: Cost Tracking Per Session

**Goal:** Calculate per-call cost from token counts and aggregate by session.

```python
# cost_tracker.py
MODEL_PRICING = {
    "gpt-4o-mini": {"input_per_1m": 0.15, "output_per_1m": 0.60},
    "gpt-4o":      {"input_per_1m": 2.50, "output_per_1m": 10.00},
}

def calc_cost(model: str, input_tokens: int, output_tokens: int) -> float:
    p = MODEL_PRICING[model]
    return (input_tokens * p["input_per_1m"] / 1_000_000
          + output_tokens * p["output_per_1m"] / 1_000_000)

# Simulate a session with several calls
calls = [
    {"model": "gpt-4o-mini", "input": 120, "output": 85},
    {"model": "gpt-4o-mini", "input": 340, "output": 210},
    {"model": "gpt-4o",      "input": 500, "output": 300},
]

total = 0.0
for i, c in enumerate(calls):
    cost = calc_cost(c["model"], c["input"], c["output"])
    total += cost
    print(f"  Call {i+1} ({c['model']}): ${cost:.6f}")

print(f"\n  Session total: ${total:.6f}")
```

**Expected output:** Three lines showing sub-cent costs per call, with the gpt-4o call costing ~10× more than the mini calls. Session total should be under $0.01.

**What just happened:** Cost is a first-class observability signal for LLM apps. You multiply tokens by the per-model pricing table. In production, you'd log this on every Langfuse generation via the `usage_details` or `cost_details` fields and aggregate in dashboards.

---

## Exercise 4: Build a Drift Detector

**Goal:** Detect behavioral drift by measuring output length and latency across repeated identical prompts.

```python
# drift_detector.py
import time, statistics
from openai import OpenAI

client = OpenAI()
prompt = "List exactly 5 benefits of drinking water. Be concise."

lengths, latencies = [], []
for i in range(20):
    t0 = time.time()
    r = client.chat.completions.create(model="gpt-4o-mini",
        messages=[{"role": "user", "content": prompt}], temperature=0.0)
    elapsed = time.time() - t0
    text = r.choices[0].message.content
    lengths.append(len(text))
    latencies.append(elapsed)
    print(f"  Run {i+1:2d}: {len(text):4d} chars, {elapsed:.2f}s")

for label, data in [("Length", lengths), ("Latency", latencies)]:
    mu, sigma = statistics.mean(data), statistics.stdev(data)
    print(f"\n{label}: mean={mu:.1f}, stdev={sigma:.1f}, threshold=mean±2σ=[{mu-2*sigma:.1f}, {mu+2*sigma:.1f}]")
    outliers = [i for i, v in enumerate(data) if abs(v - mu) > 2 * sigma]
    if outliers:
        print(f"  ⚠ Anomalies at runs: {outliers}")
    else:
        print(f"  ✓ No anomalies detected")
```

**What to look for:** Even with `temperature=0.0`, you'll see slight variation in output length and noticeable variation in latency. The 2σ threshold is a simple anomaly detector — production systems use sliding windows over hours/days.

**What just happened:** Drift detection compares current behavior against a baseline distribution. When a provider silently updates a model, output length, latency, or refusal rate can shift. This script is the seed of a production drift monitor.

---

## Exercise 5: Minimal Production Dashboard

**Goal:** Build a script that reads Langfuse traces and prints an ops summary.

```python
# dashboard.py
import os, statistics
from langfuse import Langfuse

os.environ["LANGFUSE_PUBLIC_KEY"] = "pk-lf-..."
os.environ["LANGFUSE_SECRET_KEY"] = "sk-lf-..."
os.environ["LANGFUSE_HOST"] = "http://localhost:3000"

lf = Langfuse()
traces = lf.fetch_traces(limit=100).data

latencies, costs, errors = [], [], 0
for t in traces:
    if t.observations:
        for obs in t.observations:
            if obs.type == "GENERATION":
                if obs.end_time and obs.start_time:
                    latencies.append((obs.end_time - obs.start_time).total_seconds())
                if obs.calculated_total_cost:
                    costs.append(obs.calculated_total_cost)
            if obs.level == "ERROR":
                errors += 1

total_calls = len(latencies)
if total_calls > 0:
    p50 = sorted(latencies)[total_calls // 2]
    p95 = sorted(latencies)[int(total_calls * 0.95)]
else:
    p50 = p95 = 0

print(f"=== LLMOps Dashboard ===")
print(f"  Traces:       {len(traces)}")
print(f"  LLM calls:    {total_calls}")
print(f"  Latency p50:  {p50:.2f}s")
print(f"  Latency p95:  {p95:.2f}s")
print(f"  Total cost:   ${sum(costs):.4f}")
print(f"  Error rate:   {errors}/{total_calls} ({(errors/max(total_calls,1))*100:.1f}%)")
```

**Expected output:** A summary table showing trace counts, latency percentiles, cost, and error rate from all the traces you created in exercises 1-4.

**What just happened:** This is the simplest version of what tools like Langfuse, LangSmith, and Braintrust provide as dashboards. The key metrics for LLMOps are latency (p50/p95), cost, error rate, and trace volume. In production, you'd run this on a schedule and alert on threshold breaches.

---

## What to Try Next

1. **Add evaluation scores** — use Langfuse's `score()` API to attach quality ratings (0-1) to traces, then add a "mean quality score" line to your dashboard.
2. **Structured logging** — replace the Langfuse SDK with plain JSONL file logging (`{"timestamp", "model", "tokens", "latency", "cost"}`) and rebuild the dashboard on flat files. This teaches you what Langfuse does under the hood.
3. **Alert on cost spikes** — extend the drift detector to monitor cost-per-session over time and send a Slack webhook when the hourly cost exceeds a threshold.
