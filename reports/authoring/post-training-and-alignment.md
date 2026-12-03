# Authoring notes: Post-Training: From Predictor to Assistant
Checked: 2026-11-25 by agent:primer-writer · File: library/ai-foundations/post-training-and-alignment.md
Summary: written from primary sources · 24 references · 8 questions (2 apply)

## Check by hand
- GPT-4 calibration error 0.007 → 0.074 after post-training: the numbers appear only in Figure 8 of the GPT-4 technical report, read via secondary reproductions. Most worth checking.
- InstructGPT scope: 1.3B preferred over 175B GPT-3 on held-out customer prompts, judged by OpenAI labelers; 85±3% and 71±4%; 21% vs 41% closed-domain hallucination.
- Goodhart (1975 wording) vs Strathern (1997, "when a measure becomes a target").
- Spec dates: OpenAI Model Spec first published 8 May 2024, latest 29 Oct 2026; Anthropic's new constitution January 2026.
- Sycophancy numbers (Sharma et al.: 42–98% admit-mistake rates; 95% and 45% preference-model results) and the GPT-4o rollback timeline (24–28 April 2025).
- XSTest refusal rates for Llama 2 70B Chat (38% full, 21.6% partial) and GPT-4 (6.4%).
