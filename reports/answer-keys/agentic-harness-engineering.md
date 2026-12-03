# Answer-key check: Agentic Harness Engineering
Checked: 2026-11-25 by agent:answer-key-checker · File: library/agent-systems/agentic-harness-engineering.md
Summary: 5 correct as written · 3 fixed · 6 primer edits · 0 prompts changed

## Q1 [explain] Why does the primer insist that safety enforcement lives in the runtime rather than in the prompt?
Verdict: correct
Primer section: II.6 Safety & Guardrails; VII. Safety Architecture (Three Layers of Defense)
Sources: https://www.anthropic.com/engineering/claude-code-sandboxing ; https://www.anthropic.com/engineering/claude-code-auto-mode
Notes: Instruction-level controls are necessary but not sufficient; runtime checks and OS sandboxing hold when instruction-following fails; sandboxing is the primary layer when there is no human in the loop. All three points are in §VII and agree with Anthropic's sandboxing and auto-mode posts. No change.

## Q2 [apply] Deployment-status API returns HTTP 429; the agent rewrites its whole plan. What should the harness have done?
Verdict: fixed (incomplete)
Primer section: II.4 Verification (Self-correction pitfalls)
Sources: https://platform.claude.com/docs/en/api/errors ; https://www.anthropic.com/engineering/claude-code-auto-mode
Notes: The core idea (classify as transient, retry instead of replanning) is right, but "simply retry the same action" omits backoff. Retrying a 429 immediately makes rate limiting worse. Anthropic's API docs say to honor `retry-after`, use backoff, and cap retries, and note that some 429s (spend caps) keep failing, so a 429 is not always transient. The key now says: retry after a backoff honoring `Retry-After`, with a retry cap, and treat it as persistent if retries run out. Primer body §II.4 had the same gap; the "Transient" bullet now says the same thing.

## Q3 [apply] A log-search tool returns ~30,000 tokens; the agent needs a few lines. How should the harness handle it?
Verdict: fixed (wrong)
Primer section: V. State Management (Filesystem as Working Memory)
Sources: https://research.trychroma.com/context-rot ; https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
Notes: The remedy (write to a file, inject a reference plus summary, read back on demand) is correct. The key's justification, "the degradation that sets in as context passes ~70% capacity", describes a threshold cliff that the research does not show. Chroma's context-rot study (18 models) and Anthropic's context-engineering post both describe degradation that grows with input length, well before the window is full. 70-80% is a compaction trigger heuristic, not where degradation starts. The key now says quality degrades as context grows, well before the window is full. The same "cliff-edge at ~70%" framing in the primer body was fixed in three places: §III (Long-Running agents), §V (Filesystem as Working Memory), and §X (anti-pattern table). This now matches the context-and-prompt-engineering primer's "70% Rule" section.

## Q4 [misconception] "Skills load on demand and save tokens, so move everything out of AGENTS.md into Skills."
Verdict: correct
Primer section: IV. Instruction Systems (Skills; The Layered Approach)
Sources: https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals
Notes: Checked against Vercel's post (Jan 27, 2026). The skill was never invoked in 56% of cases; skills by default scored 53%, the same as the no-docs baseline; 79% with explicit instructions; the AGENTS.md docs index scored 100%. The primer quotes these correctly, and the key's reasoning (Skills may not load; AGENTS.md is always present) matches Vercel's explanation. No change.

## Q5 [explain] Why should a safety classifier be "reasoning-blind"?
Verdict: correct
Primer section: VII. Safety Architecture (Layer 2); Prompt Injection Defense
Sources: https://www.anthropic.com/engineering/claude-code-auto-mode
Notes: Anthropic: the classifier "sees only user messages and the agent's tool calls; we strip out Claude's own messages and tool outputs". Assistant text is stripped "so the agent can't talk the classifier into making a bad call". The key matches. Anthropic also strips tool outputs as its main prompt-injection defense at that layer; the key doesn't need this to answer "why reasoning-blind", so I left it out. I also confirmed the primer's stats: 0.4% FPR on n=10,000 real traffic and 5.7% FNR on n=1,000 synthetic exfiltration. The post also reports a 17% FNR on n=52 real overeager actions, which the primer omits; that doesn't affect this key.

## Q6 [explain] What does an append-only event log buy you over mutating state in place?
Verdict: correct
Primer section: V. State Management (Session State); II.6 (Audit trail); VIII (Session Replay)
Sources: https://martinfowler.com/eaaDev/EventSourcing.html
Notes: Stable prefix for KV-cache hits, deterministic replay, crash recovery, and an audit trail are all taught in §V/§II.6/§VIII and match standard event-sourcing benefits. No change.

## Q7 [apply] Migrate twelve independent services; the user wants to approve the step list first. Which archetype?
Verdict: correct
Primer section: III. Harness Archetypes (Planner-Executor)
Sources: https://www.anthropic.com/engineering/building-effective-agents
Notes: Planner-Executor matches the primer's "when to use" text exactly. A learner who adds parallel subagents for execution is still compatible with the key. No change.

## Q8 [recall] What size target does the primer give for AGENTS.md, and what happens to files that exceed it?
Verdict: fixed (wrong)
Primer section: IV. Instruction Systems (AGENTS.md: Optimal length)
Sources: https://developers.openai.com/codex/guides/agents-md ; https://code.claude.com/docs/en/memory
Notes: "Under 32 KB" is the primer's target, but "the standard truncation limit across most tools" is false. 32 KiB is Codex's default `project_doc_max_bytes` for combined instruction files; Codex stops adding content past it. Claude Code's docs target under 200 lines per CLAUDE.md, the CLI warns on large memory files (about 40k characters on 200K-window models), and it skips files over 4 MiB. The key now says 32 KB is Codex's default and names which tool truncates and which warns. Primer body fixed to match. While in §IV I also fixed two other errors: (1) "~83,000 tokens — 81% of a 128K window" is arithmetically wrong (83K/128K ≈ 65%), now "about 65%". (2) "Claude Code reads both" is outdated: per the current memory docs, Claude Code reads AGENTS.md directly only when no CLAUDE.md exists. The question is recall of a vendor-specific number, which is perishable; the prompt is still unambiguous, so I left it unchanged.
