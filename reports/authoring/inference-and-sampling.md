# Authoring notes: Inference: From Probabilities to Text
Checked: 2026-11-25 by agent:primer-writer · File: library/ai-foundations/inference-and-sampling.md
Summary: written from primary sources · 16 references · 8 questions (3 apply)

## Check by hand
- Thinking Machines nondeterminism post (Horace He et al., 10 Sept 2025): 1,000 runs at temperature 0 gave 80 unique completions; divergence at token 103 (992 vs 8); 26 s / 55 s / 42 s timings.
- Anthropic's API reference: models after Claude Opus 4.6 accept only temperature 1.0 and top_p ≥ 0.99. Perishable, dated November 2026.
- Prices, context windows and long-context surcharges from vendor pages, dated November 2026: Opus 5.5 $4/$20, GPT-6.2 Astra $8/$40 with a 1,050,000-token window, OpenAI's double rate above 272K tokens.
- Prompt-cache read prices of 5–10% of input on current flagship models.
- The writer's own back-of-envelope numbers: Llama 3.1 70B KV cache ≈ 0.33 MB per token (≈ 40 GB at 128K), and ≈ 200 tokens/s cap for an 8B model on an H100.
- Repetition causes presented as a debate: exposure bias (Ranzato 2015) vs copying shortcut (Xu et al. 2022).
