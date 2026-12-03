# Answer-key check: Agentic Harness Engineering — Primer
Checked: 2026-11-25 by agent:answer-key-checker · File: library/agent-systems/agentic-harness-ops-primer.md
Summary: 8 correct as written · 0 fixed · 0 primer edits · 0 prompts changed

## Q1 [explain] Why must an ops agent's LLM never be the system of record for infrastructure state?
Verdict: correct
Primer section: Language Work vs Infrastructure Truth
Sources: https://www.anthropic.com/engineering/building-effective-agents
Notes: The key restates the slide (language work vs. source of truth; fact/inference/proposal/approved_action tags). This is a design principle, not a vendor claim. Consistent with the full harness primer's verification and safety sections.

## Q2 [apply] A specialist returns "rollback is safe" with no evidence handles and stale data. What should the verifier do?
Verdict: correct
Primer section: Specialist & Verifier Contracts
Sources: https://www.anthropic.com/engineering/building-effective-agents
Notes: The verifier contract lists "claims have evidence" and "data freshness met" as checks, with outcomes pass / retry_with_feedback / escalate_for_human / fail. Not passing and returning retry_with_feedback or escalate_for_human is defensible. A learner who answers "fail" has the core idea (don't pass); a grader should accept it. Left unchanged.

## Q3 [misconception] "Let the orchestrator read the raw logs and diagnose the incident itself."
Verdict: correct
Primer section: Orchestrator Boundaries; Tool Outputs: Inject vs Store
Sources: https://www.anthropic.com/engineering/building-effective-agents
Notes: Matches the "Does / Does not" slide and the inject-vs-store slide exactly.

## Q4 [apply] A change plan updates a security group shared by staging and production. What happens before and after?
Verdict: correct
Primer section: Execution Pipeline; DevOps Guardrails
Sources: https://www.anthropic.com/engineering/claude-code-auto-mode (blast-radius misjudgment as a named threat)
Notes: Blast-radius visibility before approval, recording scope as a production action, stricter approval boundary, reversible change with rollback metadata, and post-action verification through deterministic sources all come from those two slides.

## Q5 [explain] Why does the deck choose hub-and-spoke over a decentralized swarm for ops?
Verdict: correct
Primer section: Architecture Options
Sources: https://www.anthropic.com/engineering/building-effective-agents
Notes: Restates the pros/cons table. Consistent with agent-swarms-and-fleets.md's caution about uncoordinated multi-agent systems.

## Q6 [explain] Why is replay one of the strongest signals that you have a real harness?
Verdict: correct
Primer section: Replay & Observability; Ops Harness Components (AppendOnlyEventStore)
Sources: https://martinfowler.com/eaaDev/EventSourcing.html
Notes: Full message history plus tool calls lets you reconstruct a run, which enables post-mortems, regression testing, and quality review. Matches the deck and event-sourcing practice.

## Q7 [apply] A tool call yields a policy decision, a top-5 failing-pods list, and 30k tokens of raw logs. What goes into context?
Verdict: correct
Primer section: Tool Outputs: Inject vs Store
Sources: https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
Notes: Matches the slide's examples exactly, including the artifact-handle example.

## Q8 [recall] What are the four tool risk tiers, and what policy applies to each?
Verdict: correct
Primer section: Tool Risk Tiers
Sources: https://www.anthropic.com/engineering/claude-code-auto-mode
Notes: Matches the deck and the full primer's §VII risk table (read-only auto-approve; side-effectful approval; destructive explicit confirmation; network-exfiltrating block or inspect). No inconsistency between the two harness primers.

Residual: I didn't verify the reference entry for A2A "latest release v1.0.0" because it isn't used by any answer key.
