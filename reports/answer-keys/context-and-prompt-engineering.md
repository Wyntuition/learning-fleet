# Answer-key check: Context Engineering and Prompt Engineering
Checked: 2026-11-25 by agent:answer-key-checker · File: library/agent-systems/context-and-prompt-engineering.md
Summary: 4 correct as written · 4 fixed · 7 primer edits · 0 prompts changed

## Q1 [explain] Why put stable, high-priority content first and per-turn dynamic context last?
Verdict: correct
Primer section: II. System Prompt Architecture (Recommended Section Ordering)
Sources: https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool ; https://www.anthropic.com/research/advanced-tool-use
Notes: Prefix caching is order-dependent, so stable content first maximizes cache hits, and churn at the end costs least. Correct and taught in §II. A learner who also cites primacy (§VII lost-in-the-middle) deserves credit; the key doesn't exclude it. Minor residual: the primer's example puts the current date at the very top, which invalidates the cache once a day (or every turn if it includes time of day). That isn't wrong at day granularity, so I left it.

## Q2 [apply] 30 inlined skills and 40 tool schemas, ~3 tools used per step. What would you change?
Verdict: fixed (wrong)
Primer section: II. System Prompt Architecture (Key Design Principles)
Sources: https://www.anthropic.com/research/advanced-tool-use ; https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool
Notes: Two problems. (1) The "~77K to ~8.7K tokens" figure was attributed to the skills-registry pattern ("AgentPatterns.ai, 2026"). It comes from Anthropic's Nov 24, 2025 Tool Search Tool announcement: deferred tool loading for a 50+ tool MCP setup, ~77K to ~8.7K tokens before any work. (2) "Tool schemas stay masked" conflates two techniques. Logit masking keeps definitions in context, so it saves no tokens. Deferred loading (`defer_loading`) keeps definitions out of context until a search surfaces them. The key now says schemas stay out of context until needed (for example via a tool-search step) and attributes the number to Anthropic's Tool Search Tool. Primer body §II fixed the same way, and an Anthropic reference was added under Key References.

## Q3 [misconception] "We have a 200K window, so fill it with every possibly relevant document."
Verdict: correct
Primer section: VII. Context Window Strategies (Lost in the Middle; The 70% Rule)
Sources: https://research.trychroma.com/context-rot ; https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
Notes: Chroma tested 18 models (GPT-4.1, Claude 4, Gemini 2.5, Qwen3) and found performance "grows increasingly unreliable as input length grows". The key quotes this correctly. Nuance left as residual: the key's "because irrelevant tokens dilute the signal" is the primer's simplification. Chroma also found degradation on controlled tasks from length alone and from distractors. The core misconception answer is unaffected.

## Q4 [explain] Why place the most important information in the first and last 15% of context?
Verdict: fixed (incomplete)
Primer section: VII. Context Window Strategies (The "Lost in the Middle" Problem)
Sources: https://arxiv.org/abs/2406.16008 ; https://arxiv.org/abs/2307.03172
Notes: The U-shaped attention pattern is correct (Liu et al. 2023; Hsieh et al. 2024, "Found in the Middle", tie it to an intrinsic U-shaped positional attention bias). The key stated "The causes are causal attention masking ... and positional encoding bias" as settled fact. These are proposed mechanisms, and Hsieh et al. say the mechanism "could be more intricate". The key and primer heading now say "Proposed causes ... still debated". I also corrected the Key References year for "Found in the Middle" from 2025 to 2024 (arXiv June 2024).

## Q5 [apply] Long debugging session, dozens of large file reads, context just passed 75%. Which technique first?
Verdict: correct
Primer section: X. Multi-Turn Conversation Management (Tool-result clearing; Implementation Guidance)
Sources: https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
Notes: Anthropic calls tool-result clearing "one of the safest lightest touch forms of compaction". The re-fetchable vs. not-re-fetchable reasoning is taught in §X. No change.

## Q6 [misconception] "Adding 'think step by step' to every prompt is a free accuracy boost."
Verdict: fixed (incomplete)
Primer section: V. Chain-of-Thought and Reasoning (Standard Chain-of-Thought); XI.7 Forced CoT on Simple Tasks
Sources: https://arxiv.org/abs/2506.07142 ; https://gail.wharton.upenn.edu/research-and-insights/tech-report-chain-of-thought/
Notes: The key said forced CoT has "zero accuracy gain", which overstates the evidence. Wharton's Prompting Science Report 2 (2025) found marginal gains for reasoning models (about 3pp for o3-mini/o4-mini, a decline for Gemini 2.5 Flash), small average gains for non-reasoning models, more answer variability, and 20-80% more response time. The key also never said why it isn't "free". It now says CoT costs tokens and latency on every call and buys little or no accuracy on simple tasks, sometimes adding variability. Primer §V and anti-pattern 7 softened from "zero" to "little or no".

## Q7 [apply] A self-hosted model must always emit schema-valid JSON. Which approach, and why not just prompt for JSON?
Verdict: correct
Primer section: VI. Structured Generation (Constrained Decoding; When to Use What)
Sources: https://arxiv.org/abs/2307.09702 ; https://github.com/dottxt-ai/outlines
Notes: Willard & Louf (Outlines) build an FSM from a regex or schema and mask invalid tokens at each step, guaranteeing structure. The key matches. Residual nuance not added (no bulk): output can still be cut off by `max_tokens`, so a length cap can still produce invalid JSON. The "~90% compliance" figure for prompt-only JSON is the primer's own number and is unsourced. Separately, §VI's "Claude uses tool_use with a schema" is outdated now that Anthropic has native structured outputs, but no key depends on it.

## Q8 [recall] How many few-shot examples does the primer recommend for most tasks?
Verdict: fixed (incomplete)
Primer section: IV. Few-Shot Prompting (How Many Examples)
Sources: https://anthropic-claude-docs.mintlify.app/en/docs/build-with-claude/prompt-engineering/multishot-prompting
Notes: "3-5" is correct and matches Anthropic's guidance ("Include 3-5 diverse, relevant examples"). But the key's "beyond five ... accuracy plateaus" conflicts with the same guidance ("More examples = better performance, especially for complex tasks") and with many-shot in-context learning results. It now says gains usually flatten, complex tasks can still improve, and more examples should be justified with evals. The primer's table row for 5+ was softened the same way.
