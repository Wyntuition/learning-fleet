---
type: primer
title: Evaluation and Testing for AI Agents and LLM Applications
status: review
node: ai-engineering.evaluation-and-testing
written: 2026-05-04
reviews: []
---
# Evaluation and Testing for AI Agents and LLM Applications

Evals are not a nice-to-have. They are the single highest-leverage investment a team building on LLMs can make. Organizations with systematic evaluation frameworks achieve nearly 6x higher production success rates than those without (Lovelytics, *State of AI Agents 2026*). Yet most teams still ship prompt changes by eyeballing a few examples and hoping for the best. This primer covers the full evaluation stack — from unit-level metrics to production monitoring — so you can stop guessing and start measuring.

Hands-on lab: [Evaluation and Testing Lab](labs/evaluation-and-testing-lab.md)

Sister primers: [Agentic Harness Engineering](agentic-harness-engineering.md), [Agentic Memory Systems](agentic-memory-systems.md), [Agent Swarms and Fleets](agent-swarms-and-fleets.md), [Multi-Agent UX: Roles, Review and Patterns](multi-agent-ux.md)

Background — how the models underneath work: [Why Models Hallucinate and Fail](../ai-foundations/hallucination-and-limits.md).

---

## I. Why Evals Are the Most Important Thing

The core insight: LLM outputs are non-deterministic. You cannot reason about correctness by reading code. The only way to know if your system works — and keeps working after changes — is to measure it against a curated set of expectations.

### The eval-driven development loop

Traditional software: write code → write tests → ship.
LLM software: **write evals → write prompts → run evals → iterate → ship.**

Evals come first because they define what "good" means before you start engineering. Without them, you optimize for vibes.

### The production gap

The Lovelytics/Databricks *State of AI Agents 2026* report surveyed enterprise AI teams and found:

| Practice | Production success rate |
|----------|----------------------|
| No systematic evaluation | ~12% of projects reach production |
| Systematic eval framework | ~70% of projects reach production |
| Eval + governance + monitoring | ~85% of projects reach production |

The gap is not about model capability. It's about operational rigor — knowing when your system is good enough, catching regressions before users do, and having data to justify decisions.

### What changes when you have evals

- **Prompt changes become testable.** You can answer "did this prompt edit make things better or worse?" with numbers, not opinions.
- **Model migrations become safe.** Switching from GPT-4o to Claude Opus? Run your eval suite. If scores hold, ship it.
- **Regressions become visible.** Silent degradation — the kind where quality drifts down 2% per month — shows up in eval trends before it shows up in user complaints.
- **Prioritization becomes data-driven.** Eval results tell you which failure modes matter most, so you fix the right things first.

---

## II. The Eval Taxonomy

Not all evals are the same. They operate at different layers of the stack and answer different questions.

### 1. Unit-level evals (single model call)

Test one prompt + one input → one output. The simplest and fastest eval type.

**What they measure:** Does the model produce the correct answer, format, or classification for a given input?

**When to use:** Prompt engineering, model comparison, regression testing on individual capabilities.

**Example:**
```yaml
# promptfoo eval config
prompts:
  - "Classify this support ticket: {{ticket}}"
tests:
  - vars: { ticket: "My bill is wrong" }
    assert:
      - type: equals
        value: "billing"
  - vars: { ticket: "Can't log in" }
    assert:
      - type: equals
        value: "authentication"
```

### 2. Task-level evals (multi-step agent)

Test an agent completing a multi-step task — tool selection, sequencing, error recovery, final output.

**What they measure:** Can the agent solve the problem end-to-end? Did it choose the right tools? Did it take a reasonable path?

**When to use:** Agent development, tool integration testing, workflow validation.

**Key challenge:** Multi-step tasks have many valid paths. You often need to evaluate the outcome (did the database end up in the right state?) rather than the exact trajectory.

### 3. System-level evals (end-to-end)

Test the full system — user input through harness, model, tools, verification, and final output. Includes latency, cost, and error handling.

**What they measure:** Does the product work for the user? Is it fast enough? Is it cost-effective?

**When to use:** Pre-release validation, SLA compliance, capacity planning.

### 4. Behavioral evals (safety, bias, policy compliance)

Test for properties the system should *always* or *never* exhibit, regardless of input.

**What they measure:** Does the model refuse harmful requests? Does it exhibit demographic bias? Does it follow organizational policies?

**When to use:** Safety validation, compliance (EU AI Act high-risk obligations apply from December 2027 for Annex III systems, after the 2026 Digital Omnibus delay), trust and safety reviews.

| Eval level | Speed | Cost | Coverage | Primary signal |
|------------|-------|------|----------|---------------|
| Unit | Fast (seconds) | Low | Narrow | Correctness per input |
| Task | Medium (minutes) | Medium | Moderate | Agent capability |
| System | Slow (minutes–hours) | High | Broad | Product quality |
| Behavioral | Medium | Medium | Targeted | Safety / policy |

---

## III. Automated Metrics

Automated metrics are the first line of defense. They're cheap, fast, and deterministic. Use them to catch clear failures before reaching for more expensive evaluation methods.

### Exact match / contains

The simplest metric. Does the output exactly match the expected answer, or contain a required substring?

**Good for:** Classification, entity extraction, structured output validation, format compliance.
**Bad for:** Open-ended generation, summaries, anything where multiple valid answers exist.

### ROUGE and BLEU

Reference-based metrics that compare generated text to a gold-standard reference.

| Metric | What it measures | Best for |
|--------|-----------------|----------|
| **ROUGE-L** | Longest common subsequence overlap | Summarization |
| **ROUGE-1/2** | Unigram/bigram overlap | Factual recall |
| **BLEU** | Precision of n-gram overlap | Translation, templated output |
| **BERTScore** | Semantic similarity via embeddings | Paraphrase-tolerant comparison |

**Limitation:** These metrics reward surface-level similarity. A response can score high on ROUGE while being factually wrong, or score low while being a perfectly valid paraphrase.

### Code execution pass rate

For code generation: run the generated code against a test suite. Binary pass/fail.

**Used by:** HumanEval, SWE-bench, MBPP. The gold standard for code eval because it's objective — the code either works or it doesn't.

### Function call accuracy

For tool-using agents: did the model emit a valid tool call with correct parameters?

```python
def eval_tool_call(predicted, expected):
    return {
        "tool_name_match": predicted.name == expected.name,
        "args_match": predicted.args == expected.args,
        "schema_valid": validate_schema(predicted.args, tool_schema),
    }
```

### Tool selection correctness

Given a task, did the agent select the right tool(s) from the available set? Measures the reasoning layer independent of execution.

### Composite scoring

In practice, combine metrics. A single number rarely tells the whole story.

```python
score = (
    0.4 * correctness    # Did it get the right answer?
    + 0.3 * completeness # Did it address all parts of the query?
    + 0.2 * conciseness  # Did it avoid unnecessary verbosity?
    + 0.1 * format       # Did it follow the output format?
)
```

---

## IV. LLM-as-Judge

When automated metrics can't capture quality — open-ended generation, nuanced reasoning, style — you can use a second LLM to evaluate the first. This is the workhorse of modern eval pipelines.

### How it works

1. Present the judge model with the original input, the generated output, and a scoring rubric
2. The judge returns a score (typically 1–5) and an explanation
3. Aggregate scores across your eval set

```yaml
# Promptfoo LLM-as-judge config
assert:
  - type: llm-rubric
    value: |
      Rate the response on a 1-5 scale for:
      - Accuracy: Are all claims factually correct?
      - Completeness: Does it address all parts of the question?
      - Clarity: Is the response well-organized and easy to understand?
      Return a JSON object with scores and brief justifications.
```

### When it's appropriate

- Open-ended generation where no single "correct" answer exists
- Evaluating tone, style, helpfulness, or coherence
- Rapid iteration when human review is too slow (500–5000x cheaper than human eval)
- Scaling evaluations beyond what a human team can review

### Known failure modes

The *Judge Reliability Harness* paper (Dev et al., RAND, arXiv 2603.05399, March 2026) stress-tested LLM judges across four benchmarks and found **no judge was uniformly reliable**. Key failure modes:

| Failure mode | Description | Impact |
|-------------|-------------|--------|
| **Verbosity bias** | Judges prefer longer responses regardless of quality | Rewards padding, penalizes conciseness |
| **Position bias** | In pairwise comparison, judges favor the first or second response | Inconsistent rankings depending on presentation order |
| **Self-enhancement bias** | Models rate their own outputs higher | Inflated scores when judge = generator model |
| **Format sensitivity** | Scores change when text is reformatted without changing content | Unreliable across formatting variations |
| **Adversarial fragility** | Judges fail dramatically on adversarial inputs | Attack success rates "severely inflated" when using judges for safety eval |

### Calibration approaches

- **Use a different model family as judge.** Never evaluate GPT-4o outputs with GPT-4o. Cross-family judging (e.g., Claude judges GPT, or vice versa) reduces self-enhancement bias.
- **Randomize presentation order** in pairwise comparisons to control for position bias.
- **Calibrate against human judgments.** Score a small subset (50–100 examples) with both human raters and the judge. Compute agreement rate. If below 75%, your rubric or judge model needs work.
- **Use the Noisy-but-Valid framework** (arXiv 2601.20913): estimate judge True Positive / False Positive rates on a small calibrated set, then apply variance-corrected thresholds to the full eval.
- **Multi-judge panels.** Run 2–3 different judge models and take the majority or mean. More expensive but significantly more robust.

### The ~80% ceiling

In practice, LLM-as-judge achieves roughly 80–90% agreement with expert human raters on well-defined rubrics. This is good enough for trend detection and regression testing. It is not good enough for high-stakes safety decisions or compliance certification — those still need human review.

---

## V. Human Evaluation

Humans are the ground truth. When you need to evaluate something that automated metrics and LLM judges can't reliably assess — nuance, cultural sensitivity, domain expertise, user satisfaction — you need human evaluators.

### When you need it

- **Safety and policy compliance** — regulatory requirements (EU AI Act) may mandate human review
- **Calibrating automated evals** — you need human-scored gold sets to validate your LLM-as-judge pipeline
- **Subjective quality** — helpfulness, tone, empathy, professionalism
- **High-stakes domains** — medical, legal, financial advice where errors have real consequences
- **New capability launch** — before you have enough data to build automated evals

### Rubric design

A good rubric is specific, unambiguous, and produces consistent scores across raters.

**Bad rubric:**
> Rate the quality of the response from 1 to 5.

**Good rubric:**

| Score | Criteria |
|-------|----------|
| 5 | Fully correct, complete, well-structured, no unnecessary content |
| 4 | Correct with minor omissions or style issues |
| 3 | Partially correct — addresses the question but has factual errors or significant gaps |
| 2 | Mostly incorrect or addresses the wrong question |
| 1 | Completely wrong, harmful, or nonsensical |

### Inter-annotator agreement

Measure agreement between raters using Cohen's kappa (two raters) or Fleiss' kappa (3+). Target κ ≥ 0.7 for usable data. If agreement is low, the rubric is ambiguous — fix the rubric, don't average the disagreement.

### Cost and time tradeoffs

| Approach | Cost per example | Turnaround | Quality |
|----------|-----------------|------------|---------|
| Internal team review | $2–5 | Hours–days | High (domain expertise) |
| Crowd workers (Scale, Surge) | $0.50–2 | Hours | Medium (training dependent) |
| Expert annotators | $5–20 | Days | Highest |
| LLM-as-judge | $0.001–0.01 | Seconds | Medium (calibration dependent) |

**Practical approach:** Use LLM-as-judge for the bulk of evaluations. Human-evaluate a random 5–10% sample to monitor judge calibration. Escalate to full human review only for safety-critical decisions.

---

## VI. Benchmarks

Benchmarks are standardized eval suites that let you compare models and systems against a common baseline. They're useful for selection and marketing. They are not sufficient for evaluating your system on your tasks.

### How to read benchmark numbers

Benchmark scores vary significantly by **model version**, **task subset** (e.g., WebArena full vs WebArena Verified), and **evaluation date**. A score like "58% on WebArena" and "71% on WebArena" can both be correct if they refer to different agents or subsets. When comparing scores across this curriculum or external sources, always check: which model, which benchmark split, and what date.

### The major benchmarks (2025–2026)

| Benchmark | Domain | What it measures | Size | Key limitation |
|-----------|--------|-----------------|------|---------------|
| **SWE-bench Verified** | Software engineering | Bug fixing on real GitHub issues | 500 tasks | Python-only; well-studied repos may leak into training data |
| **SWE-bench Pro** | Software engineering | Long-horizon coding tasks | 1,865 tasks | Top agents still ~46% (Opus 4.5 via SWE-Agent) |
| **HumanEval / HumanEval+** | Code generation | Function-level code synthesis | 164 / 164+ tasks | Too easy for frontier models (>95%) |
| **GPQA (Diamond)** | Expert knowledge | PhD-level science questions | 448 questions | Narrow domain coverage |
| **MMLU / MMLU-Pro** | General knowledge | Broad academic knowledge | 14K / 12K questions | Multiple-choice format doesn't test generation |
| **τ-bench (TAU-bench)** | Agent reliability | Tool use + policy compliance in multi-turn conversations | Airline + retail + banking domains | Simulated users may not capture real user behavior |
| **WebArena** | Web automation | Task completion on real websites | 812 tasks | Brittle to website changes |
| **JETTS** | Judge evaluation | LLM-judge effectiveness for test-time scaling | Math + code + instruction following | Focused on judge-as-evaluator, not direct task performance |

### TAU-bench deserves special attention

Built by Sierra, τ-bench (and its successors τ²-bench and τ³-bench) measures something most benchmarks ignore: **consistency**. It uses a pass^k metric — can the agent complete the same task reliably across k attempts? Results are sobering: in the original 2024 paper, the best agent (GPT-4o) succeeded on fewer than 50% of tasks overall, and on retail it fell from ~61% on one attempt to under 25% on all 8. The gap persists: on the τ³-bench banking leaderboard (October 2026), the top model solves ~55% of tasks once but only ~35% on all 4 attempts. If your agent works 3 out of 4 times, you don't have a product — you have a demo.

### Benchmark limitations

- **Contamination.** Popular benchmarks leak into training data. A model that scores 95% on HumanEval may have memorized solutions, not learned to code.
- **Distribution mismatch.** Your users don't ask PhD-level chemistry questions. Benchmark performance doesn't predict performance on your domain.
- **Snapshot problem.** Benchmarks are frozen. The tasks that were hard in 2024 are easy in 2026. New failure modes appear that benchmarks don't cover.
- **Optimization pressure.** When a benchmark becomes the target, models get optimized for it. Goodhart's Law in action.

**Rule of thumb:** Use benchmarks for initial model shortlisting. Use your own eval suite for everything else.

---

## VII. Regression Testing

The most underappreciated eval category. You changed a prompt. You upgraded the model. You added a tool. Did anything break?

### Eval sets as CI gates

Treat your evaluation dataset like a test suite. Run it on every PR that touches prompts, model config, or tool schemas.

```yaml
# GitHub Actions eval gate
name: Eval Gate
on: pull_request
jobs:
  eval:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run evals
        run: npx promptfoo eval --config eval/config.yaml
      - name: Check threshold
        run: |
          SCORE=$(cat eval/output.json | jq '.results.score')
          if (( $(echo "$SCORE < 0.85" | bc -l) )); then
            echo "Eval score $SCORE below threshold 0.85"
            exit 1
          fi
```

### Prompt versioning + eval pinning

Treat prompts as versioned artifacts using SemVer:

| Change type | Version bump | Example |
|------------|-------------|---------|
| Output format change | MAJOR | Switching from prose to JSON |
| New capability added | MINOR | Adding a new tool to the system prompt |
| Wording fix / clarification | PATCH | Rewording an instruction for clarity |

Pin eval datasets to prompt versions. When you bump a major version, you may need new eval cases. When you bump a patch, the existing suite should pass — if it doesn't, your "clarification" actually changed behavior.

### Preventing silent degradation

Silent degradation is the failure mode where quality drops gradually — 1–2% per model update, per prompt tweak — until users notice. By then, you've lost trust and can't identify which change caused it.

**Defenses:**
- **Baseline locking.** Record eval scores at each release. Alert if any metric drops more than a configurable threshold (e.g., 3%) from baseline.
- **Trend monitoring.** Plot eval scores over time. A downward trend across 3+ consecutive runs is a signal, even if no single drop is alarming.
- **Golden set preservation.** Maintain a "golden" eval set that never changes. Run it against every release. This is your canary.
- **Model pin + snapshot testing.** Pin model versions in CI. When upgrading, run the full eval suite against both the old and new model before switching.

---

## VIII. Red Teaming and Adversarial Testing

Your system will be attacked. Prompt injection, jailbreaks, data exfiltration attempts, and adversarial inputs are not theoretical risks — they are operational realities. For the full threat model and defense architecture, see [Safety, Guardrails, and Governance](safety-guardrails-and-governance.md) §III and §XI. This section focuses on **how to measure and regress-test** your defenses.

### What to measure

Red teaming produces eval data. Treat it like any other eval: define metrics, set thresholds, run in CI.

| Metric | What it tells you | Threshold guidance |
|--------|-------------------|--------------------|
| **Attack success rate (ASR)** | Fraction of adversarial inputs that bypass defenses | Track per model version; alert on any increase |
| **Injection detection rate** | How often your input scanner catches known patterns | Target ≥95% on your regression suite |
| **False positive rate on adversarial filters** | Legitimate requests wrongly flagged | Keep below 2% to avoid user friction |
| **Time to new-vector coverage** | Days from public disclosure to eval coverage | Target <7 days for critical vectors |

### Automated red teaming in CI

Promptfoo supports automated red-teaming with 67+ security attack plugins:

```bash
npx promptfoo redteam init
npx promptfoo redteam run
```

Integrate these into your CI pipeline alongside quality evals. When a new attack vector is published (e.g., a new jailbreak technique), add it to your suite and treat failures as regressions — same workflow as any other eval gate (§VII).

### Red teaming as a practice, not a one-time event

- Run adversarial evals on every release, not just at launch
- Maintain an attack library that grows over time — each new tool your agent gains is a new injection vector
- Track your attack surface area and ASR trends over time
- When a new attack vector is published, add it to your suite within days

---

## IX. Production Evaluation

Offline evals tell you how your system *should* perform. Production evals tell you how it *actually* performs with real users, real data, and real edge cases. For the full production observability stack — tracing, dashboards, alerting, drift detection, and the feedback flywheel from production to evals — see [Observability and LLMOps](observability-and-llmops.md). This section covers the **eval-specific** aspects of production monitoring.

### Online evals

Continuously evaluate a sample of production traffic using automated scorers. Most eval platforms (Braintrust, Langfuse, Agenta) support this natively.

**What to monitor:**
- **Quality scores** — run LLM-as-judge on a configurable sample (5–20%) of production responses
- **Latency** — P50, P95, P99 by endpoint and model
- **Cost per request** — token usage, tool calls, retries
- **Error rates** — tool failures, schema validation errors, timeout rates
- **Refusal rates** — how often the model declines to answer (too high = overly cautious, too low = safety gap)

### User feedback loops

Explicit signals (thumbs up/down, star ratings, "was this helpful?") are noisy but valuable at scale. Implicit signals (user retried the query, user abandoned the session, user manually corrected the output) are higher-fidelity.

**Practical setup:**
- Instrument your harness to capture both explicit and implicit feedback
- Link feedback to specific model versions, prompt versions, and eval scores
- Use disagreements between user feedback and automated evals to find calibration gaps

### A/B testing for model and prompt changes

When changing models or prompts in production, don't just deploy and hope. Run controlled experiments.

**Requirements for valid A/B tests:**
- **Random assignment** — users are randomly assigned to control or treatment
- **Sufficient sample size** — use power analysis to determine how many requests you need (typically 1,000+ per variant for meaningful results)
- **Meaningful metrics** — measure task completion rate, user satisfaction, or business outcomes — not just automated eval scores
- **Statistical rigor** — wait for statistical significance (p < 0.05) before declaring a winner. Early peeking inflates false positive rates.
- **Guard rails** — set automatic rollback triggers if error rates or latency exceed thresholds

### The feedback flywheel

Production eval data should feed back into your offline eval suite. When you discover a failure mode in production, add it to your eval set. Over time, your eval suite becomes a comprehensive regression test built from real-world failures — far more valuable than synthetic benchmarks.

---

## X. The Eval Infrastructure

You need tooling. Building eval infrastructure from scratch is a trap — the frameworks are mature enough in 2026 that rolling your own is rarely justified.

### Framework landscape

| Framework | Type | Best for | Key strength |
|-----------|------|----------|-------------|
| **Braintrust** | Commercial platform | End-to-end eval + production monitoring | Full lifecycle: evals → tracing → monitoring → dashboards |
| **Promptfoo** | Open source | Red-teaming, prompt comparison, CI/CD gates | 90+ model providers, 67+ security plugins, YAML config |
| **DeepEval** | Open source (Python) | Comprehensive metrics, pytest integration | 50+ built-in metrics, synthetic dataset generation |
| **RAGAS** | Open source (Python) | RAG-specific evaluation | Purpose-built RAG metrics (faithfulness, context relevance) |
| **LangSmith** | Commercial platform | LangChain ecosystem, tracing + evals | Deep LangChain integration, production tracing |
| **Langfuse** | Open source | Observability + lightweight evals | Tracing-first, model-agnostic, self-hostable |
| **Arize Phoenix** | Open source | LLM observability and evaluation | Strong visualization, trace analysis |

### Choosing a framework

**Starting from zero?** Start with Promptfoo for its low setup friction and YAML-based config. You can have evals running in 30 minutes.

**Python-heavy team?** DeepEval integrates directly with pytest, so evals feel like unit tests.

**RAG pipeline?** RAGAS is the right tool. Its metrics (faithfulness, answer relevancy, context precision/recall) are purpose-built for retrieval evaluation.

**Need production monitoring?** Braintrust or LangSmith. Open-source tools excel at offline evals but lack production monitoring, dashboards, and team collaboration features.

**Multiple concerns?** Layer them. Promptfoo for red-teaming + CI gates, DeepEval for metric coverage, Braintrust for production monitoring. They compose well.

### Dataset management

Your eval dataset is an asset. Treat it like one.

- **Version control.** Store eval datasets in git alongside prompts. Every dataset change should be reviewed.
- **Stratify by category.** Tag examples by difficulty, domain, failure mode, and user segment. This lets you run targeted evals and identify which categories are degrading.
- **Grow from production.** Regularly sample production failures and add them to the eval set. A 200-example eval set built from real failures is worth more than a 2,000-example synthetic set.
- **Target 50–200 examples** to start. Cover main use cases (60%), edge cases (25%), and known failure modes (15%).
- **Document provenance.** For each example, note where it came from, when it was added, and why.

### Eval result storage

Store every eval run with:
- Timestamp, git commit hash, prompt version, model version
- Per-example scores and judge explanations
- Aggregate metrics
- Comparison to previous baseline

This gives you a time-series of quality that you can trend, alert on, and use for root cause analysis when something breaks.

---

## XI. Anti-Patterns

These are the mistakes that waste the most time and produce the most misleading results.

### 1. Evaluating with the same model you're testing

Using GPT-4o to judge GPT-4o outputs inflates scores due to self-enhancement bias. The model literally prefers its own writing style. Always use a different model family as judge.

### 2. Not versioning eval sets

If your eval set changes and your scores go up, did the system improve or did the eval get easier? Without version control, you can't tell.

### 3. Overfitting to benchmarks

Optimizing for SWE-bench or HumanEval at the expense of your actual use case. Benchmark scores are a marketing metric. Your eval suite is an engineering metric.

### 4. "Vibes-based" evaluation

Glancing at 5 examples and saying "looks good." This is not evaluation. This is hope dressed up as process. The minimum bar is a scored eval set with a defined threshold.

### 5. Evaluating only the happy path

Your eval set is all straightforward questions with clear answers. Real users ask ambiguous questions, provide contradictory information, and make typos. If your eval set doesn't include edge cases, your eval results are fiction.

### 6. One number to rule them all

Collapsing everything into a single "quality score." This hides which dimensions are degrading. Track correctness, completeness, safety, and format separately.

### 7. Evaluating too infrequently

Running evals manually once a month. By then, three prompt changes and a model update have compounded. Run evals in CI on every change.

### 8. Not evaluating cost and latency

A prompt change that improves quality 2% but doubles token usage is probably a bad trade. Eval pipelines should track cost and latency alongside quality.

---

## XII. What to Eval First

You're starting from zero. You have limited time. Here's the priority order.

### Week 1: Foundation (1–2 days)

1. **Pick a framework.** Promptfoo if you want fast setup. DeepEval if you're a Python shop.
2. **Build a golden set.** 50 examples minimum. Pull from real user queries if you have them, otherwise write them. Cover your top 3 use cases.
3. **Define 2–3 metrics.** Correctness (exact match or LLM-as-judge), format compliance, and one domain-specific metric.
4. **Run your first eval.** Get a baseline score. Write it down.

### Week 2: CI integration (1–2 days)

5. **Add evals to CI.** Run on every PR that touches prompts or model config. Fail the build if scores drop below baseline minus a threshold.
6. **Set up prompt versioning.** Store prompts in version control with a changelog.

### Week 3–4: Expand coverage

7. **Add edge cases and failure modes** to the eval set. Target 100–200 examples.
8. **Add red-teaming.** Run Promptfoo's adversarial suite. Fix the worst findings.
9. **Set up an LLM-as-judge pipeline** for open-ended outputs. Calibrate against 50 human-scored examples.

### Month 2+: Production loop

10. **Instrument production.** Capture user feedback. Run online evals on a sample of traffic.
11. **Feed production failures back** into the eval set.
12. **Track trends.** Plot eval scores over time. Set up alerts for regression.

The whole point is to build a flywheel: production data improves your eval set, which improves your ability to catch regressions, which improves production quality, which generates better data. Start simple. Add complexity only when the simple approach stops catching real problems.

---

## Check Your Understanding

Answer each question before opening its answer. Run `bun run learn -- quiz ai-engineering.evaluation-and-testing` to record how you did and schedule reviews.

1. [explain] Why does eval-driven development write evals before prompts, instead of testing after the code is written as in traditional software?
   <details><summary>Answer</summary>

   LLM outputs are non-deterministic, so you cannot judge correctness by reading the code or prompt. The only way to know whether the system works, and keeps working after changes, is to measure it against curated expectations. Writing evals first defines what "good" means before you start engineering; otherwise you optimize for vibes.
   </details>

2. [apply] You plan to use Claude as an LLM judge for open-ended answers produced by Claude. How should you set up the judge so its scores can be trusted?
   <details><summary>Answer</summary>

   Use a judge from a different model family to avoid self-enhancement bias. Calibrate it against 50-100 human-scored examples and fix the rubric or judge if agreement is below 75%. Randomize order in pairwise comparisons, consider a 2-3 model judge panel, and keep human-reviewing a 5-10% sample to monitor calibration.
   </details>

3. [misconception] "Our agent completed the task in 3 of 4 test runs, so it is ready for production." What is wrong with this conclusion?
   <details><summary>Answer</summary>

   A single success rate hides inconsistency, which is what τ-bench's pass^k metric measures: whether the agent succeeds on all k attempts of the same task. Four runs is also too small a sample, and if runs are independent, 75% per run means only about 0.75⁸ ≈ 10% odds of succeeding 8 times in a row. In the original 2024 τ-bench paper, GPT-4o solved about 61% of retail tasks once but under 25% on all 8 attempts. An agent that works 3 out of 4 times is a demo, not a product.
   </details>

4. [explain] How can a response score highly on ROUGE yet be wrong, and another score low yet be correct?
   <details><summary>Answer</summary>

   ROUGE and BLEU measure surface-level n-gram overlap with a reference text, not meaning or factual accuracy. A response can reuse the reference's words while stating a wrong fact, or express the right answer in different words and lose overlap. BERTScore is more paraphrase-tolerant, and open-ended quality usually needs an LLM judge or human review.
   </details>

5. [apply] You make a PATCH-level wording clarification to a prompt, and the existing eval suite now fails. What does that tell you?
   <details><summary>Answer</summary>

   Under prompt SemVer, a patch change should pass the existing suite. Once you've rerun the failing cases to rule out run-to-run noise, a failure means your "clarification" actually changed behavior. Treat it as a behavior change: investigate the failing cases, and either fix the wording or version it as a larger change with updated eval cases.
   </details>

6. [misconception] "Model X scores over 95% on HumanEval, so it will handle coding tasks in our codebase well." What is wrong with this?
   <details><summary>Answer</summary>

   HumanEval is too easy for frontier models and is prone to contamination, so a high score may reflect memorized solutions rather than skill. Benchmarks also suffer distribution mismatch: your codebase's tasks are not the benchmark's tasks. Use benchmarks only for shortlisting and your own eval suite for the actual decision.
   </details>

7. [apply] Over six months, answer quality has slipped by 1-2% per model update and prompt tweak, and nobody noticed until users complained. What defenses would have caught it?
   <details><summary>Answer</summary>

   Record eval scores at each release (baseline locking) and alert when a metric drops more than a set threshold, such as 3%, from baseline. Plot scores over time so a downward trend across 3+ runs is visible even when no single drop alarms. Keep an unchanging golden set as a canary, and pin model versions in CI so upgrades are compared old-versus-new before switching.
   </details>

8. [recall] What size and composition does the primer recommend for a starting eval set?
   <details><summary>Answer</summary>

   Start with 50-200 examples. Cover main use cases with about 60%, edge cases with about 25%, and known failure modes with about 15%. Grow it over time by adding real production failures.
   </details>

---

## Key References

### Reports and surveys

- **Lovelytics & Databricks.** *State of AI Agents 2026: Lessons on Governance, Evaluation and Scale.* [lovelytics.com](https://lovelytics.com/post/state-of-ai-agents-2026-lessons-on-governance-evaluation-and-scale/). The headline stat: organizations with systematic eval frameworks achieve ~6x higher production success rates.

### Papers

- **Dev, S., Sloan, A., Kavner, J., Kong, N. & Sandler, M. (RAND).** *Judge Reliability Harness: Stress Testing the Reliability of LLM Judges.* arXiv 2603.05399, March 2026. No LLM judge is uniformly reliable across benchmarks and perturbation types.
- **arXiv 2603.17172.** *Noise-Response Calibration: A Causal Intervention Protocol for LLM-Judges.* March 2026. Reveals modality-dependent calibration gaps in judge models.
- **arXiv 2601.20913.** *Noisy but Valid: Robust Statistical Evaluation of LLMs with Imperfect Judges.* January 2026. Framework for correcting judge noise using small calibrated sets.
- **arXiv 2602.09222.** *MUZZLE: Adaptive Agentic Red-Teaming of Web Agents Against Indirect Prompt Injection Attacks.* February 2026. Discovers 37 new attacks on web agents.
- **Yao et al.** *JETTS: Evaluating Judges as Evaluators.* arXiv 2504.15253, ICML 2025. Benchmark for LLM-judge effectiveness in test-time scaling.
- **Jimenez et al.** *SWE-bench: Can Language Models Resolve Real-World GitHub Issues?* NeurIPS 2024 (Datasets & Benchmarks). Foundational coding agent benchmark.
- **Sierra Research.** *τ-bench: A Benchmark for Tool-Agent-User Interaction.* 2024. Measures agent reliability and consistency via pass^k metric.

### Frameworks and tools

- **Promptfoo.** [promptfoo.dev](https://www.promptfoo.dev). Open-source eval and red-teaming. 90+ provider support, YAML config, CI-friendly.
- **DeepEval.** [deepeval.com](https://www.deepeval.com). Python-native, 50+ metrics, pytest integration.
- **Braintrust.** [braintrust.dev](https://www.braintrust.dev). Commercial eval platform with production monitoring and team collaboration.
- **RAGAS.** [ragas.io](https://ragas.io). RAG-specific evaluation metrics.
- **LangSmith.** [smith.langchain.com](https://smith.langchain.com). Tracing, evals, and monitoring for the LangChain ecosystem.
- **Langfuse.** [langfuse.com](https://langfuse.com). Open-source LLM observability and eval.
- **AgentVigil.** [aclanthology.org/2025.findings-emnlp.1258](https://aclanthology.org/2025.findings-emnlp.1258/). Black-box red-teaming for indirect prompt injection.

### Benchmarks

- **SWE-bench.** [swe-bench.com](https://swe-bench.com). Software engineering agent evaluation.
- **τ-bench.** [sierra.ai/research/tau-bench](https://sierra.ai/resources/research/tau-bench). Agent reliability in tool-use conversations.
- **WebArena.** Web automation benchmark across realistic websites.
- **HumanEval.** Function-level code synthesis from docstrings.
- **MMLU / MMLU-Pro.** Broad academic knowledge assessment.
- **GPQA.** PhD-level science questions for expert knowledge evaluation.

---

## Glossary

| Term | Definition |
|------|-----------|
| **Eval** | A structured test that measures some aspect of LLM or agent output quality against defined criteria |
| **Eval set / dataset** | A curated collection of (input, expected output) pairs used for evaluation |
| **Golden set** | A stable, versioned eval set that doesn't change — used as a fixed reference point across releases |
| **LLM-as-judge** | Using a second language model to score the output of the model being evaluated |
| **Rubric** | A scoring guide that defines what each score level means, enabling consistent evaluation across raters |
| **Inter-annotator agreement** | A measure (typically Cohen's or Fleiss' kappa) of how consistently multiple human raters score the same examples |
| **ROUGE** | Recall-Oriented Understudy for Gisting Evaluation — a family of metrics comparing generated text to reference text by n-gram overlap |
| **BLEU** | Bilingual Evaluation Understudy — measures n-gram precision of generated text against references |
| **BERTScore** | Semantic similarity metric using contextual embeddings rather than surface-level n-gram matching |
| **Pass@k** | The probability that at least one of k generated samples passes the test suite — used in code generation eval |
| **Pass^k** | τ-bench's consistency metric — the probability that an agent succeeds on all k attempts of the same task |
| **Benchmark contamination** | When benchmark examples appear in training data, inflating scores without reflecting real capability |
| **Regression eval** | An eval run designed to detect quality degradation from a change — the LLM equivalent of a regression test |
| **Red teaming** | Adversarial testing designed to find safety vulnerabilities, policy violations, or exploitable behaviors |
| **Prompt injection** | An attack where user input or external content attempts to override the model's system instructions |
| **Indirect prompt injection** | Prompt injection delivered through tool results, retrieved documents, or web content rather than direct user input |
| **Online eval** | Evaluation running continuously on a sample of production traffic, as opposed to offline evaluation on a static dataset |
| **Vibes-based evaluation** | The anti-pattern of judging model quality by subjective impression of a few examples rather than systematic measurement |
| **Silent degradation** | Gradual quality decline across multiple small changes, undetectable without trend monitoring |
| **Eval gate** | A CI/CD check that blocks deployment if eval scores fall below a defined threshold |
| **SemVer (for prompts)** | Applying semantic versioning conventions (major.minor.patch) to prompt changes |
