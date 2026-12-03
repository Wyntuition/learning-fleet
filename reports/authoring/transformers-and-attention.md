# Authoring notes: Transformers and Attention
Checked: 2026-11-25 by agent:primer-writer · File: library/ai-foundations/transformers-and-attention.md
Summary: written from primary sources · 33 references · 8 questions (3 apply)

## Check by hand
- "Attention Is All You Need": the random author-order footnote, Gomez's Toronto affiliation, and the English–German results (28.4 BLEU, 3.5 days on 8 P100s). The English–French score was left out because the paper's abstract (41.8) and body (41.0) disagree.
- FlashAttention is exact (not an approximation), with its 15% / 3× / Path-X results.
- Mamba's "5× throughput" and "matches transformers twice its size" are the authors' own reported results.
- Mixture-of-experts sizes, dated as of November 2026: Mixtral 47B/13B, DeepSeek-V3 671B/37B, gpt-oss-120b 117B/5.1B, IBM Granite 4.0's 9:1 Mamba-to-attention ratio.
- Clark et al. (2019) head-reading figures and Voita et al.'s 38-of-48 heads pruned for a 0.15 BLEU drop.
- Contested points framed as debates: attention-as-explanation, facts stored in feed-forward layers, induction heads, why decoder-only won.
