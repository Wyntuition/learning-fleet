# Answer-key check: Agent Swarms and Fleets
Checked: 2026-11-25 by agent:answer-key-checker · File: library/agent-systems/agent-swarms-and-fleets.md
Summary: 4 correct as written · 4 fixed · 5 primer edits · 0 prompts changed

## Q1 [apply] Sequential refactor across three agents; single agent at ~60%
Verdict: correct
Primer section: I. When Multiple Agents Are Worth It (The three-question decision framework)
Sources: https://arxiv.org/abs/2512.08296 ; https://research.google/blog/towards-a-science-of-scaling-agent-systems-when-and-why-agent-systems-work/
Notes: The underlying study (Kim et al., Google Research/DeepMind/MIT, 180 configurations in v1) confirms the numbers. Every multi-agent variant lost 39-70% on sequential PlanCraft, coordination showed diminishing or negative returns above a ~45% single-agent baseline, and centralized coordination gained +80.9% on parallelizable Finance-Agent. The key is correct. No change.

## Q2 [apply] Audit 40 AWS accounts + 12 Azure subscriptions independently, then merge
Verdict: fixed (incomplete)
Primer section: II. Architecture Patterns (DAG; Hub-and-Spoke)
Sources: https://arxiv.org/abs/2512.08296 (centralized coordination wins on decomposable tasks)
Notes: The key accepted only "DAG". An orchestrator that fans the audits out in parallel and synthesizes them has the same fan-out/fan-in shape, and the primer's hub-and-spoke section describes exactly that. That is a defensible answer that would have been graded wrong. The key now accepts it and says what is *not* acceptable (a sequential pipeline or a swarm). "Per-cloud" was also changed to "per-account" to match the task.

## Q3 [explain] Why must the orchestrator never execute work itself?
Verdict: correct
Primer section: II. Hub-and-Spoke (Key principle); VI #7 Orchestrator bloat; IX
Sources: https://www.anthropic.com/engineering/built-multi-agent-research-system
Notes: The key gives the primer's own reasoning (bottleneck, context bloat, debuggable control flow) and is fine. The primer body, though, attributed the rule to "Anthropic's and Google's shared guidance". I found no such statement from either vendor; the rule comes from practitioner blogs in Key References. The primer now calls it a widely repeated practitioner guideline rather than a vendor rule.

## Q4 [explain] Tradeoff between a handoff and agent-as-tool delegation
Verdict: fixed (wrong)
Primer section: III. Communication Patterns (Handoff; Agent-as-tool)
Sources: https://openai.github.io/openai-agents-python/handoffs/
Notes: The key said the receiving agent "loses the first agent's reasoning context unless that context is passed explicitly". OpenAI's Agents SDK docs say the opposite: when a handoff occurs, the new agent takes over the conversation and sees the entire previous history by default, which an `input_filter` can trim. The real tradeoff is about control. In a handoff, the first agent drops out and nobody stays in charge to synthesize or validate; the receiver gets whatever history is forwarded. In agent-as-tool, the parent keeps control but sees only a compact result. The key now says this. It also drops the unsourced "90%+ compression" figure, which the question doesn't need. The primer's handoff tradeoff line is corrected to match.

## Q5 [misconception] "Going from 10 to 20 agents will roughly double coordination overhead"
Verdict: fixed (incomplete)
Primer section: I. The coordination tax; VII. Scaling
Sources: arithmetic (C(10,2)=45, C(20,2)=190)
Notes: The numbers are right, but quadratic growth only holds when every agent can talk to every other. In hub-and-spoke, the number of links grows linearly while the orchestrator's load grows. A learner who raised topology would have been marked wrong. The key and the primer's §I sentence now state the condition.

## Q6 [explain] How MCP, A2A and AG-UI divide the work
Verdict: fixed (wrong)
Primer section: IV. The Protocol Stack
Sources: https://docs.ag-ui.com/introduction ; https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/
Notes: This was a minor error. The key called AG-UI "a typed event stream over SSE from the agent backend to the user interface". AG-UI's docs describe it as a bi-directional, event-based protocol built on HTTP/WebSockets, with SSE the common transport. The key now says "a typed event stream (typically SSE over HTTP) between the agent backend and the user interface". The primer's "unidirectional event stream (SSE over HTTP)" is fixed the same way. Separately, the primer heading credited A2A to "Google + Anthropic". Google announced A2A alone in April 2025 and donated it to the Linux Foundation in June 2025, and its launch post calls it complementary to *Anthropic's* MCP. The heading is fixed. MCP-as-vertical and A2A-as-horizontal are correct.

## Q7 [apply] Path parameters vs. query parameters from two parallel agents
Verdict: correct
Primer section: VI. Failure Modes (#5 Parallel conflicts)
Sources: (primer-internal failure taxonomy)
Notes: The key matches §VI and §IX. No change.

## Q8 [recall] What is an A2A Agent Card?
Verdict: correct
Primer section: IV. A2A (Key concepts)
Sources: https://a2a-protocol.org/latest/specification/
Notes: The spec (v1.0.0) defines the AgentCard as a JSON document served at `/.well-known/agent-card.json` that describes capabilities, skills, supported protocols and auth requirements. The key is accurate. No change.

## Residual doubts (not key-relevant, unverified)
- The "30K tokens / <10 tool calls" threshold, "64% of tasks", "42% handoff overhead", CrewAI "56%" overhead, "3.2x incidents", "3-7 agents typical" and "90%+ context compression" trace to secondary blogs. I couldn't confirm them against primary sources. The primer's own source note already flags most of them.
- Key References still point to github.com/google/A2A; the project now lives under the a2aproject org. Left as is.
