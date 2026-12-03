# Answer-key check: Safety, Guardrails, and Governance for AI Agents
Checked: 2026-11-25 by agent:answer-key-checker · File: library/agent-systems/safety-guardrails-and-governance.md
Summary: 7 correct as written · 1 fixed · 3 primer edits · 0 prompts changed

## Q1 [explain] Why is prompt injection fundamentally unsolved, unlike SQL injection?
Verdict: correct
Primer section: III. Prompt Injection (Why it's inherently hard)
Sources: none fetched (general principle; no perishable claim in the key)
Notes: The key covers the core idea: one token channel, no prepared-statement equivalent, and mitigations that lower ASR but can't eliminate attacks. No change.

## Q2 [explain] Why is indirect prompt injection more dangerous than direct?
Verdict: fixed (wrong)
Primer section: III. Prompt Injection (Indirect injection)
Sources: https://arxiv.org/abs/2602.09222 (v1 and v2); https://swarmsignal.net/prompt-injection-attacks-on-ai-agents-indirect-prompt-inject/
Notes: The key said "MUZZLE found that 92% of web agents tested could be hijacked through content hidden in HTML comments and CSS styling." Neither version of the MUZZLE paper reports a 92% figure or an HTML-comment/CSS finding. The paper reports 37 new end-to-end attacks in v1 (44 in v2) on 4 web apps, planted in user-postable content such as Gitea issue *comments*. The "92% hijack rate against unprotected agents" appears only in a secondary blog's takeaways, and "comments" was apparently turned into "HTML comments". The key now teaches the durable reason: the attacker needs no access to the conversation and every source the agent reads is a vector. It cites MUZZLE only as a hedged example. The primer body had the same error in three places (§III, the §XI table and Key References); all three are corrected.

## Q3 [apply] Agent reads web pages and has kubectl on prod: contain a successful injection
Verdict: correct
Primer section: II. Defense in Depth; V. Action Guardrails (Permission tiers, Blast radius, Dry-run, Sandboxing)
Sources: none fetched (primer-internal design; `kubectl --dry-run=server` is a standard flag)
Notes: Action gating that works independently of the model, a Block tier, pre-execution approval, dry-run and sandboxing all match the primer. No change.

## Q4 [misconception] Regex filter for "ignore all previous instructions" + "never reveal your system prompt"
Verdict: correct
Primer section: XII. Anti-Patterns (Security theater); II. Defense in Depth
Sources: none fetched (general principle)
Notes: The key is accurate and fully taught in the primer. No change.

## Q5 [apply] Five output guards at ~90% pass-through each; users complain
Verdict: correct
Primer section: IV. Output Guardrails (The false-positive math)
Sources: arithmetic (1 − 0.9⁵ = 0.4095)
Notes: The key's ~41% figure under independence is right. The primer body was wrong, though: it said this means "an illustrative worst case where every fifth legitimate request gets blocked". 41% is about two in five, not one in five, and independence isn't the worst case either (fully disjoint false positives would give 50%). The primer now says "an illustrative case where roughly two in five legitimate requests get blocked."

## Q6 [misconception] Prod DB writes run immediately, posted to Slack for review afterward
Verdict: correct
Primer section: V. Action Guardrails (Approval workflow architecture; Permission tiers)
Sources: https://app-lab.ai/blog/ai-agent-approval-gates/
Notes: The principle that approval after execution is incident documentation and the gate must sit before side effects is widely stated and correct. I couldn't find the primer's "Cordum (2026)" attribution, but the key doesn't depend on it. No change.

## Q7 [apply] Approval every 30 seconds; reviewers rubber-stamp
Verdict: correct
Primer section: VIII. Human-in-the-Loop Patterns (Keeping throughput high); XII (Approving everything)
Sources: (primer-internal practice)
Notes: Batching, category approvals, smart routing and rich context are all taught. No change.

## Q8 [explain] Why must audit logs be immutable and stored separately?
Verdict: correct
Primer section: IX. Audit and Compliance (Immutable audit trails)
Sources: none fetched (standard WORM / hash-chain properties)
Notes: WORM prevents deletion, hash chaining makes tampering detectable, and separate storage keeps logs out of the agent's reach. The key states this accurately. No change.

## Other primer edits (not tied to a key)
- §VII EU AI Act, §IX regulatory table and Key References: "high-risk requirements enforceable August 2, 2026" was outdated. Under Regulation (EU) 2026/1744 (Digital Omnibus on AI, in force 27 July 2026), Chapter III Sections 1-3 apply from 2 Dec 2027 (Annex III) and 2 Aug 2028 (Annex I). Article 12 logging sits in Section 2, so the table row was updated too. Sources: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113 ; https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force
- Unverified, left as is: AgentVigil "71% vs o3-mini", Kill-Chain Canaries ASR figures, the CortexHub "67%" figure, and the on-prem "8-month break-even".
