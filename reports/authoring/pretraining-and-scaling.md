# Authoring notes: Pretraining and Scaling Laws
Checked: 2026-11-25 by agent:primer-writer · File: library/ai-foundations/pretraining-and-scaling.md
Summary: written from primary sources · 28 references · 8 questions (3 apply)

## Check by hand
- Llama 3 8B on 15T tokens (Meta, April 2024); 405B compute and GPU-hours from the Llama 3 paper and Llama 3.1 model card.
- "20 tokens per parameter" presented as a rule of thumb derived from Chinchilla (the paper never states it), plus Besiroglu et al.'s 2024 replication.
- Why Kaplan's allocation differed: three explanations (DeepMind, Pearce & Song, Porian et al.) presented as contested.
- Language-models-as-compressors figures (43.4% images, 16.4% audio) from the 2023 DeepMind abstract; the paper's table shows different numbers.
- Model collapse scope from the Nature text (replacing data; keeping 10% original made degradation minor).
- Phi-4 synthetic-data share (40% synthetic + 15% rewrites) and Epoch AI's data-wall window (2026–2032, median 2028).
- The reading-lifetimes comparison is the writer's own arithmetic (~2.6 billion words per lifetime).
