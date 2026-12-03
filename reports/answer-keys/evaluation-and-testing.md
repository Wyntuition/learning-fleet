# Answer-key check: Evaluation and Testing for AI Agents and LLM Applications
Checked: 2026-11-25 by agent:answer-key-checker · File: library/agent-systems/evaluation-and-testing.md
Summary: 6 correct as written · 2 fixed · 2 primer edits · 0 prompts changed

## Q1 [explain] Why does eval-driven development write evals before prompts?
Verdict: correct
Primer section: I. Why Evals Are the Most Important Thing (The eval-driven development loop)
Sources: https://arxiv.org/abs/2406.12045 (non-determinism / pass^k motivation)
Notes: General principle; the key matches the primer's argument (non-determinism, evals define "good" first). No change.

## Q2 [apply] Claude as an LLM judge for Claude outputs: how to set it up
Verdict: correct
Primer section: IV. LLM-as-Judge (Known failure modes; Calibration approaches); V. Human Evaluation (Practical approach)
Sources: https://arxiv.org/abs/2603.05399 (judge fragility; self-preference bias is a well-established LLM-judge bias, not re-fetched)
Notes: Self-enhancement/self-preference bias is well documented; cross-family judge, order randomization, panels and human-calibration sampling are standard. The 50-100 examples, 75% agreement and 5-10% sampling figures are the primer's own rules of thumb (no external source); they're taught in §IV/§V so the key is fair. Residual: the primer attributes the Judge Reliability Harness paper to "Dev et al. (RAND)"; the arXiv/RAND pages list it as a RAND Corporation work. Not key-relevant, so I left it unchanged.

## Q3 [misconception] "Completed the task in 3 of 4 runs, so it's ready for production"
Verdict: fixed (outdated)
Primer section: VI. Benchmarks (TAU-bench deserves special attention)
Sources: https://arxiv.org/abs/2406.12045 ; https://taubench.com/leaderboard/
Notes: The key said "even state-of-the-art agents drop to about 25% consistency when the same task is repeated 8 times", stated as a current fact. The source says something narrower: in the 2024 paper, GPT-4o had ~61% pass^1 and <25% pass^8 *on τ-retail*. Frontier models have moved since then, and τ²/τ³-bench now exist. The key now dates the figure to the 2024 paper and the retail domain. It also adds that 4 runs is too small a sample and that 0.75⁸ ≈ 10%, so a learner who argues sample size or compounding gets credit. Primer §VI now gives the same dated figures. It names τ²-bench and τ³-bench as successors and adds a current example as context: on the τ³-banking leaderboard (October 2026), the best pass^1 is ~55% and pass^4 is ~35%.

## Q4 [explain] How can a response score high on ROUGE yet be wrong, and vice versa?
Verdict: correct
Primer section: III. Automated Metrics (ROUGE and BLEU)
Sources: none fetched (textbook property of ROUGE/BLEU; no perishable claim)
Notes: Surface n-gram overlap vs. meaning is the core idea; the BERTScore/LLM-judge mention is supplementary, not demanded. No change.

## Q5 [apply] PATCH-level wording clarification fails the existing eval suite
Verdict: fixed (incomplete)
Primer section: VII. Regression Testing (Prompt versioning + eval pinning); I (non-determinism)
Sources: https://arxiv.org/abs/2406.12045 (run-to-run variance in agent outcomes)
Notes: The key's logic matches the primer. However, a learner who first checks whether the failure is just run-to-run noise from non-deterministic outputs would have been marked down. The key now says to rerun the failing cases to rule out noise before concluding that behavior changed. The primer teaches non-determinism in §I.

## Q6 [misconception] ">95% on HumanEval, so it will handle our codebase well"
Verdict: correct
Primer section: VI. Benchmarks (major benchmarks table; Benchmark limitations)
Sources: none fetched (benchmark saturation/contamination is well established; no specific number in the key)
Notes: HumanEval is saturated by frontier models, contamination-prone, and function-level, which doesn't match repo work. The key is right and durable. No change.

## Q7 [apply] Quality slipped 1-2% per update over six months unnoticed
Verdict: correct
Primer section: VII. Regression Testing (Preventing silent degradation)
Sources: (primer-internal practice; no perishable external claim)
Notes: The key matches the four defenses the primer teaches. The 3% threshold is labeled as an example. No change.

## Q8 [recall] Recommended size and composition of a starting eval set
Verdict: correct
Primer section: X. The Eval Infrastructure (Dataset management)
Sources: (primer-internal heuristic)
Notes: 50-200 examples split 60/25/15 matches §X. §XII's "50 minimum" and "100-200" are consistent with it. This is primer-specific recall, but the prompt scopes it to "the primer", so it's fair. No change.

## Other primer edits (not tied to a key)
- §II Behavioral evals: "EU AI Act enforcement begins August 2026" was outdated. The Digital Omnibus on AI (Regulation (EU) 2026/1744, in force 27 July 2026) moved high-risk obligations to 2 Dec 2027 (Annex III) and 2 Aug 2028 (Annex I). The primer now says so. Source: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113
- Unverified, left as is: the Lovelytics "~6x / 12% / 70% / 85%" production-success figures in §I.
