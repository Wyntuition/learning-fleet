---
type: index
title: How Models Work
status: review
written: 2026-11-25
reviews: []
---
# How Models Work

The ideas underneath modern AI, for understanding what a language model actually is. The [AI Engineering library](../agent-systems/README.md) teaches how to build with models; this library teaches why they behave the way they do. It assumes high-school math and no machine-learning background, and favors intuition and evidence over equations.

Each topic is a **concept primer**: the big ideas, how we know them, what people commonly get wrong, and what is still open. Run `bun run learn -- schema concept-primer` for the structure every primer follows.

Start the path with `bun run learn -- goal set how-models-work`. Each primer ends with **Check Your Understanding** questions. Take them with `bun run learn -- quiz` after reading (and optionally with `--pretest` before). Then `bun run learn -- review` brings each topic back at growing intervals until it sticks.

---

## Topics

### Tier 1 · Learning from Data

| # | Primer | What it covers |
|---|--------|----------------|
| 1 | [Neural Networks and How They Learn](neural-networks-and-learning.md) | Loss, gradient descent, backpropagation, and why networks generalize. |
| 2 | [Tokens and Embeddings: Text as Numbers](tokens-and-embeddings.md) | Tokenization, embedding vectors, and the geometry of meaning. |

### Tier 2 · The Transformer

| # | Primer | What it covers |
|---|--------|----------------|
| 3 | [Transformers and Attention](transformers-and-attention.md) | Attention, layers, the residual stream, and why transformers won. |
| 4 | [Inference: From Probabilities to Text](inference-and-sampling.md) | Next-token prediction, sampling, context windows, the KV cache. |

### Tier 3 · Training at Scale

| # | Primer | What it covers |
|---|--------|----------------|
| 5 | [Pretraining and Scaling Laws](pretraining-and-scaling.md) | Next-token pretraining, data, compute, and scaling laws. |
| 6 | [Post-Training: From Predictor to Assistant](post-training-and-alignment.md) | Instruction tuning, RLHF, preference optimization, constitutional methods. |

### Tier 4 · Capabilities and Limits

| # | Primer | What it covers |
|---|--------|----------------|
| 7 | [Reasoning Models and Test-Time Compute](reasoning-models.md) | Chain of thought, RL on verifiable tasks, thinking longer at answer time. |
| 8 | [Why Models Hallucinate and Fail](hallucination-and-limits.md) | Fluent falsehoods, calibration, brittle reasoning, sycophancy. |
| 9 | [Inside the Model: Interpretability](interpretability.md) | Features, superposition, circuits, and what they reveal. |

---

## Reading Order

The `how-models-work` goal orders topics so every primer comes after its prerequisites:

```
Neural Networks → Tokens and Embeddings → Transformers and Attention
  → Inference → Pretraining and Scaling → Post-Training
  → Reasoning Models → Hallucination and Limits → Interpretability
```

---

## Checking What You Read

Every primer starts as `status: review` with no fact check recorded. This field moves fast, so prefer claims that will hold for years (mechanisms, well-replicated results) over this quarter's leaderboard; where a primer gives a current number, it says "as of" a date.

1. Read the primer. When a claim surprises you, follow its source in Key References.
2. Fix anything wrong or unclear directly in the file.
3. Record the check: `bun run learn -- verify library/ai-foundations/<primer>.md --scope facts --notes "what you checked"`.
4. Once a primer has no errors and a recorded fact check, it can be marked `--status stable`.
