# Authoring notes: Tokens and Embeddings: Text as Numbers
Checked: 2026-11-25 by agent:primer-writer · File: library/ai-foundations/tokens-and-embeddings.md
Summary: written from primary sources · 18 references · 8 questions (3 apply)

## Check by hand
- Token splits ("strawberry", numbers, Bulgarian and Arabic "why") come from running tiktoken; vocabulary sizes (50,257, ~100K, ~200K) from the same tool; Llama, Qwen3 and Gemma 3 sizes from their config files. Perishable: dated November 2026.
- Nissim et al. (2020): analogy accuracy falls from 0.71 to 0.21 once input words are allowed as answers.
- king − man + woman attributed to Mikolov, Yih & Zweig (2013), not the word2vec paper.
- Letter-counting cause presented as a debate: Zhang, Cao & You (2024) vs Fu et al. (2024), with Fu's quote checked against the paper.
- SolidGoldMagikarp: Rumbelow & Watkins, 5 Feb 2023; the r/counting origin came from readers' comments.
- The GPT-4o tokenizer improvement is the writer's own two-word measurement, labelled as such; not checked on Petrov's full benchmark.
