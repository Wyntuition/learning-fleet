# Answer-key check: Observability and LLMOps
Checked: 2026-11-25 by agent:answer-key-checker · File: library/agent-systems/observability-and-llmops.md
Summary: 5 correct as written · 3 fixed · 3 primer edits · 0 prompts changed

## Q1 [explain] Which traditional APM assumptions break for LLM apps, and why it matters for error detection
Verdict: correct
Primer section: I. Why Traditional Observability Fails
Sources: none fetched (general principle)
Notes: The key matches the primer's assumption table, and "all return 200 OK" is the key insight. No change.

## Q2 [apply] Wrong answer, but every LLM span looks reasonable: find the cause
Verdict: fixed (wrong)
Primer section: X. Debugging Agent Failures (The debugging workflow); XII #4
Sources: https://github.com/anthropics/anthropic-sdk-python/blob/49d639a6/src/anthropic/types/message_create_params.py ("even with temperature of 0.0, the results will not be fully deterministic")
Notes: The first half of the key, looking at retriever, tool and routing spans, was right. The replay rule said "if the output changes, the issue was non-determinism; if it stays the same, the problem is in the prompt, context, or tool". That gets the inference backwards. A failure that doesn't reproduce is intermittent, and the cause still needs investigating, typically by measuring how often it recurs. Only a failure that reproduces consistently points cleanly at the prompt, context or tool. The primer also said "set temperature to 0 and retry", but temperature 0 doesn't guarantee determinism on hosted APIs. The key and §X step 3 are both reworded.

## Q3 [explain] Why are synthetic canaries the most reliable drift detector?
Verdict: correct
Primer section: VI. Behavioral Drift Detection (Continuous probing)
Sources: none fetched (reasoning follows from controlled inputs; no perishable claim)
Notes: The reasoning (controlled inputs make output changes attributable) is sound and taught. No change.

## Q4 [apply] Spend jumped, no app code shipped: what instrumentation finds the cause?
Verdict: correct
Primer section: V. Cost Management (Cost attribution dimensions; Budget alerts); III (What to record)
Sources: (primer-internal practice)
Notes: Attribution dimensions, prompt_version/prompt_hash, and alerts that carry attribution are all taught. "500 tokens can double a bill" is illustrative and taken from §I. No change.

## Q5 [misconception] Page on latency > 3s or > 50 errors/hour
Verdict: fixed (incomplete)
Primer section: VIII. Alerting (What to alert on; Avoiding alert fatigue)
Sources: none fetched (standard alerting practice; primer §VIII)
Notes: The key covered dynamic baselines and rates over counts but missed the third flaw the primer teaches. The prompt is about *paging*, and §VIII's severity tiers put latency drift in Slack, not on the pager. A learner who said "latency drift shouldn't page at all" would have been marked down, so the key now includes that point.

## Q6 [apply] New prompt version cutting 400 tokens: PR to 100% traffic
Verdict: correct
Primer section: IX. CI/CD (Eval gates; Canary deployments; Rollback strategies)
Sources: none fetched (primer-internal example thresholds)
Notes: The key matches §IX exactly. The specific thresholds (1.5%, 20%, 10%, 5%) are this primer's example values; a learner who describes the gate, canary and ramp structure should get credit even without them. No change.

## Q7 [explain] Why grow the eval dataset from production traffic?
Verdict: correct
Primer section: XI. The Feedback Loop (Connecting production to evals); XII #5
Sources: (primer-internal practice; consistent with evaluation-and-testing §IX/§X)
Notes: Consistent with the overlapping evaluation primer. No change.

## Q8 [recall] Two competing trace specs and how they differ
Verdict: fixed (outdated)
Primer section: III. Tracing Standards
Sources: https://github.com/open-telemetry/semantic-conventions-genai/releases ; https://openinf.dev/spec/general/span-kinds.html
Notes: The OpenInference side of the key is correct: span kinds include AGENT, RETRIEVER, RERANKER, GUARDRAIL and others, plus newer DECISION and UNKNOWN values. "Still mostly experimental" was imprecise and dated. As of November 2026, *all* OTel GenAI conventions are at Development status. They moved to a dedicated `semantic-conventions-genai` repo, whose first release was v0.1.0 on 2026-11-21, with breaking changes. The key now says "experimental (Development status as of November 2026), so names can change".
Primer edits in the same section: (1) the status sentence was updated from "March 2026"; (2) the opt-in value was wrong: `OTEL_SEMCONV_STABILITY_OPT_IN=genai` → `gen_ai_latest_experimental`; (3) the YAML example used `gen_ai.system`, deprecated in favor of `gen_ai.provider.name`. Source for (2)/(3): https://github.com/open-telemetry/semantic-conventions/blob/v1.41.0/docs/gen-ai/gen-ai-spans.md

## Residual doubts (not key-relevant, unverified)
- The Helicone/Mintlify acquisition, Braintrust's $80M raise, Portkey's open-sourcing date, platform pricing, DriftWatch's "5 minutes" and the Patel et al. "23%" compounding figure were not checked.
