# Answer-key check: Computer Use and Browser Agents
Checked: 2026-11-25 by agent:answer-key-checker · File: library/agent-systems/computer-use-and-browser-agents.md
Summary: 6 correct as written · 2 fixed · 6 primer edits · 0 prompts changed

## Q1 [explain] Why do deployments feel unreliable even when benchmark scores look strong?
Verdict: correct
Primer section: VII. The Reliability Problem (Compounding failure; Benchmark reality check)
Sources: https://arxiv.org/abs/2404.07972 · https://proceedings.mlsys.org/paper_files/paper/2026/file/5edb57c05c81d04beb716ef1d542fe9e-Paper-Conference.pdf
Notes: 0.95^20 = 0.358, which matches "about 36%". "OSWorld tasks of roughly 5-15 steps" is supported. The OSWorld paper used a 15-step budget, "enough for most tasks", and OSWorld-Human's minimal human trajectories average roughly 3-13 single actions per task by application. I added the 15-step default to §VII so the claim is grounded in the primer.

## Q2 [apply] Data entry into an internal web dashboard you control, cost matters
Verdict: correct
Primer section: II. The Two Approaches (DOM-based; Hybrid approaches); XIV anti-pattern 3
Sources: none web-checked (architecture tradeoff taught in primer)
Notes: DOM-first with vision fallback is the primer's recommendation. The latency figures are the primer's ranges.

## Q3 [apply] Legacy Windows desktop app with no web UI and no API
Verdict: correct
Primer section: III (Microsoft UFO²); VIII. Desktop vs Web (Desktop-specific challenges); X (Sandboxing)
Sources: none web-checked (UFO² paper arXiv:2504.14603 is cited by the primer but I did not reopen it)
Notes: Vision-based agents or UFO²'s hybrid of native UI Automation APIs and GUI actions both fit, and the listed challenges (DPI, window management, concurrency with a human, dedicated VM) are all taught in the primer.

## Q4 [misconception] "Claude matched the OSWorld human baseline, so agents can run any enterprise workflow unattended"
Verdict: correct
Primer section: VII (Benchmark reality check); XII. Use Cases That Don't Work Well Yet; XIV anti-pattern 1
Sources: https://benchmarkingagents.com/osworld/ · https://arxiv.org/abs/2404.07972
Notes: The key's reasoning (short benchmark tasks vs. long enterprise workflows, adversarial sites, judgment, human approval for high-risk actions) stays valid and uses no numbers that age. The prompt's premise is still true but now understated: the OSWorld human baseline is 72.36%, and by November 2026 the top OSWorld-Verified entries were about 86% (general model) and 90% (agent framework, 100-step budget). The primer body presented 72.5% as the current best, so I added one sentence to §VII with the November 2026 figures. The prompt needs no change.

## Q5 [recall] What is the "set of marks" pattern?
Verdict: fixed (wrong)
Primer section: IV. DOM-Based Browser Agents (The "Set of Marks" Pattern); II (DOM-based, step 2); Glossary
Sources: https://arxiv.org/abs/2310.11441 · https://som-gpt4v.github.io/
Notes: The key, the primer, and the glossary all defined set-of-marks as a text-only DOM technique. The original Set-of-Mark prompting (Yang et al., Microsoft, 2023) is a visual prompting method: it overlays alphanumeric marks, boxes, or masks on image regions so a multimodal model can refer to them by label. Browser agents adapted it, drawing numbered labels on screenshots and/or serializing a numbered list of interactive elements. A learner who answered "numbered labels overlaid on a screenshot" would have been marked wrong against the old key. The new key states the shared idea (number the elements so the model targets IDs instead of coordinates) and accepts both the original visual form and the text form. I fixed §II step 2, the §IV section intro, and the glossary to match.

## Q6 [explain] Why should a computer use agent never type raw credentials?
Verdict: correct
Primer section: X. Security Implications (Credential theft; Credential isolation); XIV anti-pattern 5
Sources: none web-checked (security principle taught in primer)
Notes: Credentials entering the action stream and appearing in screenshots are both accurate. Session-token injection or pre-authenticated profiles is the right mitigation.

## Q7 [apply] 20-step invoice workflow at about 1/3 success; one stretch has a CRM REST API
Verdict: correct
Primer section: VII (Mitigation strategies); XIII (The hybrid strategy; State checkpointing)
Sources: none web-checked (architecture principle)
Notes: The key matches the primer: route API-capable steps through the API, decompose the work, checkpoint, and verify after each action. "About a third" is consistent with 0.95^20.

## Q8 [explain] Why is sandboxing "non-negotiable" for computer use agents?
Verdict: fixed (incomplete)
Primer section: X. Security Implications (The threat surface; Defenses)
Sources: https://arxiv.org/abs/2506.02456
Notes: The reasoning is correct. The cited figure was half of the finding: VPI-Bench reports attack success up to 51% against computer-use agents and up to 100% against browser-use agents on some platforms. The 100% figure is directly relevant to a primer that covers both. I updated the key, §X, and anti-pattern 4 to give both numbers. VPI-Bench's measurement is "attack success rate" in its conclusions, so "success" is the right word.
