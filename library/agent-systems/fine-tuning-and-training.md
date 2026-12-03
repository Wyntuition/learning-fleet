---
type: primer
title: Fine-Tuning and Training for Production AI Systems
status: review
node: ai-engineering.fine-tuning-and-training
written: 2026-05-04
reviews: []
---
# Fine-Tuning and Training for Production AI Systems

Fine-tuning is the most powerful — and most misused — lever in the production AI toolkit. In 2026, the gap between teams that fine-tune well and teams that fine-tune badly is wider than ever: the good teams ship 7B models that outperform GPT-4 on narrow tasks at 1/40th the cost, while the bad teams burn GPU hours on data they never validated, produce models they can't evaluate, and end up reverting to prompt engineering anyway. This primer is about being the first kind of team.

Hands-on lab: [Fine-Tuning Lab](labs/fine-tuning-lab.md)

Sister primer: [Agentic Harness Engineering](agentic-harness-engineering.md) covers orchestration and tool integration. [Agentic Memory Systems](agentic-memory-systems.md) covers what the agent remembers. [Agent Swarms and Fleets](agent-swarms-and-fleets.md) covers multi-agent coordination. [Model Selection and Routing](model-selection-and-routing.md) covers choosing the right model for each task.

Background — how the models underneath work: [Neural Networks and How They Learn](../ai-foundations/neural-networks-and-learning.md), [Post-Training: From Predictor to Assistant](../ai-foundations/post-training-and-alignment.md).

---

## I. When to Fine-Tune vs When to Prompt-Engineer

This is the first decision and most teams get it wrong. Fine-tuning is not an upgrade from prompting — it's a different tool for a different job.

### Fine-tuning wins when:

| Signal | Why |
|--------|-----|
| High-volume narrow task | Amortize training cost over millions of inferences |
| Latency-sensitive path | Smaller fine-tuned model runs faster than prompting a large one |
| Cost optimization at scale | A fine-tuned 8B model can replace GPT-4 API calls at 40–60× lower cost |
| Teaching format/style | Consistent JSON schemas, domain syntax, tone — things that drift with prompting |
| Data sovereignty | On-premise model with no external API calls |
| Edge deployment | Sub-100ms inference on constrained hardware |

### Prompting wins when:

| Signal | Why |
|--------|-----|
| Rapidly changing requirements | Rewriting a prompt takes minutes; retraining takes hours |
| Breadth of capabilities | Fine-tuning narrows; prompting preserves generality |
| Small team / no ML infra | Prompt engineering has near-zero operational overhead |
| Fast iteration | You're still figuring out what the task even is |
| Fewer than 1,000 examples | Not enough data to fine-tune reliably |

**The decision heuristic:** Start with prompting. If you hit a ceiling on quality, consistency, latency, or cost — and you have at least 500–1,000 high-quality examples — then fine-tune. If your knowledge changes frequently but your task format is stable, combine fine-tuning (for format) with RAG (for knowledge).

---

## II. The Fine-Tuning Taxonomy

Not all fine-tuning is the same. The method you choose depends on what you're trying to teach the model.

### Supervised Fine-Tuning (SFT)

The simplest and most common approach. You provide input-output pairs and train the model to minimize the loss between its output and your target. This is the starting point for almost every production fine-tuning job.

**Use when:** You have clear examples of desired behavior — instruction-response pairs, classification labels, structured outputs.

### Instruction Tuning

A specific form of SFT where the training data consists of instructions and their correct responses. This is how base models become chat models. If you're building on top of an already instruction-tuned model (Llama 3, Qwen 2.5, Mistral), you're doing *further* instruction tuning on your domain.

### Reinforcement Learning from Human Feedback (RLHF)

The original alignment technique (Ouyang et al., 2022). Train a reward model on human preference data, then use PPO to optimize the language model against that reward model. Powerful but complex: you need a separate reward model, preference data collection, and PPO's notoriously finicky training loop.

**Use when:** You have substantial engineering resources and care about nuanced preference alignment that SFT can't capture.

### Direct Preference Optimization (DPO)

Rafailov et al. (2023) showed you can skip the reward model entirely. DPO directly optimizes the policy using paired preference data (chosen vs rejected responses). Simpler than RLHF, no reward model needed, and often competitive results.

**Use when:** You have preference pairs and want alignment without the complexity of PPO. This is the default alignment method for most teams in 2025–2026.

### Group Relative Policy Optimization (GRPO)

DeepSeek's approach (DeepSeekMath, April 2024; used in DeepSeek-R1). Eliminates the critic network entirely. Instead of estimating value functions, GRPO:

1. Samples multiple responses to each prompt
2. Scores each response with a reward function
3. Normalizes advantages within the group: `(reward - mean) / std`
4. Applies clipped surrogate loss with KL divergence penalty

This is simpler than PPO, uses less memory, and has proven effective at training reasoning models. Open implementations (GRPO-Zero, Open Instruct) support training on as little as 24GB VRAM.

### Constitutional AI (CAI)

Anthropic's approach (Bai et al., 2022). The model critiques and revises its own outputs based on a set of principles ("the constitution"), generating its own preference data for RLHF. Reduces dependence on human annotators but requires careful principle design.

### Quick comparison

| Method | Requires | Complexity | Best for |
|--------|----------|------------|----------|
| SFT | Input-output pairs | Low | Format, style, domain knowledge |
| DPO | Preference pairs | Medium | Alignment, safety, tone |
| GRPO | Reward function + prompts | Medium | Reasoning, verifiable tasks |
| RLHF | Reward model + preferences | High | Nuanced alignment at scale |
| CAI | Principles + self-critique | High | Safety without human annotation |

---

## III. Parameter-Efficient Fine-Tuning (PEFT)

Full fine-tuning updates every parameter in the model. For a 70B model at BF16, that's 140GB of weights plus optimizer states — you're looking at 8× H100 GPUs minimum. For application developers, this is almost never worth it.

PEFT methods freeze the pretrained weights and inject small trainable components. You get 90–99% of the quality at 1–5% of the compute.

### LoRA (Low-Rank Adaptation)

The workhorse (Hu et al., 2021). LoRA decomposes weight updates into two low-rank matrices:

```
W' = W + BA
```

Where `W` is the frozen pretrained weight (d × d), `B` is (d × r), and `A` is (r × d). The rank `r` is typically 8–64, reducing trainable parameters by ~128×.

**Rank selection guidelines:**

| Rank | Parameters (for 7B model) | Use case |
|------|---------------------------|----------|
| 8 | ~6M | Simple format adaptation, classification |
| 16 | ~12M | Domain-specific instruction following |
| 32 | ~24M | Complex multi-task fine-tuning |
| 64 | ~48M | Near-full-fine-tune quality, rarely needed |

**Alpha:** The scaling factor, usually set to `alpha = 2 × rank`. Higher alpha means LoRA updates have more influence relative to pretrained weights.

**Target modules:** Apply LoRA to the attention layers (`q_proj`, `k_proj`, `v_proj`, `o_proj`) at minimum. Adding it to the MLP layers (`gate_proj`, `up_proj`, `down_proj`) improves quality at moderate parameter cost.

### QLoRA (Quantized LoRA)

Dettmers et al. (2023). The base model is quantized to 4-bit (NF4 format) while LoRA adapters train in BF16. Key innovations:

- **4-bit NormalFloat (NF4):** Optimal quantization for normally distributed weights
- **Double quantization:** Quantize the quantization constants themselves, saving ~0.37 bits per parameter
- **Paged optimizers:** Spill optimizer states to CPU RAM to prevent OOM errors

QLoRA enables fine-tuning a 70B-class model on a single 48GB GPU such as an RTX A6000 or L40S (the paper demonstrated 65B). Because the base weights are frozen, gradients and optimizer states exist only for the small adapters. Fine-tuning an 8B model fits comfortably on a consumer RTX 4090 (24GB).

### DoRA (Weight-Decomposed Low-Rank Adaptation)

Liu et al. (2024). DoRA decomposes pretrained weights into magnitude and direction components, then applies LoRA only to the direction component. This better approximates full fine-tuning behavior and consistently outperforms standard LoRA by 1–3% on benchmarks, with negligible additional compute.

### Adapter Layers

An older approach (Houlsby et al., 2019) that inserts small feed-forward layers between transformer blocks. Largely superseded by LoRA for LLMs but still used in vision transformers and multimodal models.

### Memory requirements (approximate, 4-bit QLoRA)

| Model size | VRAM needed | Minimum GPU |
|------------|-------------|-------------|
| 3B | 4–6 GB | RTX 3060 12GB |
| 8B | 8–12 GB | RTX 4070 12GB |
| 14B | 12–16 GB | RTX 4090 24GB |
| 32B | 20–28 GB | RTX 4090 24GB |
| 70B | 40–48 GB | A6000 48GB or 2× RTX 4090 |

---

## IV. Data Preparation

This is the most important and most neglected step. Teams spend weeks choosing hyperparameters and minutes looking at their data. Invert that ratio.

### Data quality > data quantity

500 expertly curated examples will outperform 50,000 noisy ones. Every training example teaches the model something — if the example is wrong, inconsistent, or poorly formatted, the model learns that too.

**Data quality checklist:**
- Every example is correct — would a domain expert approve it?
- Format is consistent across all examples (same JSON schema, same instruction style)
- Edge cases are represented, not just the happy path
- No contradictory examples (same input, different desired outputs)
- Duplicates removed

### Data volume guidelines

| Task complexity | Examples needed | Notes |
|-----------------|-----------------|-------|
| Simple classification | 200–500 | More helps but diminishing returns after ~1K |
| Format adaptation | 500–1,000 | Consistent formatting is the goal |
| Domain instruction following | 1,000–5,000 | Breadth of instruction types matters |
| Complex multi-task | 5,000–20,000 | Each sub-task needs adequate coverage |

These are targets for reliable results, not hard minimums: OpenAI's fine-tuning guide reports clear improvements from as few as 50–100 well-crafted examples.

### Data formats

**Chat/instruction format (most common):**

```json
{
  "messages": [
    {"role": "system", "content": "You are a Kubernetes troubleshooting assistant."},
    {"role": "user", "content": "My pod is in CrashLoopBackOff. Here's the log..."},
    {"role": "assistant", "content": "The OOMKilled exit code indicates..."}
  ]
}
```

**Tool-calling format:**

```json
{
  "messages": [
    {"role": "user", "content": "What pods are failing in production?"},
    {"role": "assistant", "tool_calls": [
      {"function": {"name": "kubectl_get", "arguments": "{\"resource\": \"pods\", \"namespace\": \"production\", \"field_selector\": \"status.phase!=Running\"}"}}
    ]},
    {"role": "tool", "content": "NAME           STATUS    RESTARTS\napi-server-x   Failed    12"},
    {"role": "assistant", "content": "There's one failing pod in production..."}
  ]
}
```

### Synthetic data generation (distillation for data)

Use a strong model (GPT-4.1, Claude Sonnet 4) to generate training data for your fine-tuning target. This is the most practical way to scale your dataset when human annotation is expensive.

**Pipeline:**
1. Write 50–100 seed examples by hand (gold standard quality)
2. Use a strong model to generate variations: new inputs, diverse phrasings, edge cases
3. Filter with a quality check (automated + human spot-check)
4. Format into your training schema
5. Hold out 10–15% as a validation set *before* any augmentation

**Critical rule:** Never generate synthetic data and use it without review. The strong model's errors become your fine-tuned model's confident mistakes.

---

## V. Training Infrastructure

### Managed fine-tuning APIs

The easiest path. Upload your data, click "train," get a model endpoint.

| Provider | Cost (per 1M tokens) | Models available | Notes |
|----------|----------------------|------------------|-------|
| Together AI | $0.48 (≤16B LoRA) | Llama 3.x, Qwen, Mistral | Cheapest API option, strong open model support |
| Fireworks AI | $0.50 (≤16B LoRA) | Llama, Qwen, Mistral | Fast iteration, good tooling |
| OpenAI | $0.20 (GPT-4.1 Nano) | GPT-4.1 family | Dramatic price drop in 2025; closed-weight models only |
| Google Vertex | $3.00 (Gemini 2.0 Flash) | Gemini family | Inference price stays same as base model |
| Anthropic | Custom pricing | Claude family | Limited availability, enterprise contracts |

**When to use managed APIs:** Small datasets (<50M tokens), fast iteration, no GPU infrastructure, closed-weight models.

### Cloud GPU rental

For self-hosted training with more control.

| Provider | A100 80GB ($/hr) | H100 80GB ($/hr) | RTX 4090 ($/hr) | Notes |
|----------|-------------------|-------------------|------------------|-------|
| RunPod | $0.79 | $1.99–2.69 | $0.34 | Best value for spot/on-demand |
| Vast.ai | $0.29–1.50 | $1.38–1.87 | $0.20–0.40 | Marketplace model, variable quality |
| Lambda | $1.10 | $2.49 | — | Reliable, good DX |
| Modal | Pay-per-second | Pay-per-second | — | Serverless; great for burst training |
| Together AI | $2.40 | — | — | More expensive for raw GPU |

**When to use cloud GPUs:** Datasets >50M tokens, need full control over training code, multi-GPU training, custom architectures.

### Local fine-tuning

The tools have matured dramatically. A single RTX 4090 can fine-tune 8B models in hours.

| Tool | Stars (2026) | Best for | Key advantage |
|------|-------------|----------|---------------|
| **Unsloth** | 54K | Speed + low VRAM | 2× faster, 70% less VRAM via custom Triton kernels |
| **LLaMA-Factory** | 68K | GUI-first workflow | Web UI (LlamaBoard), broadest model support |
| **Axolotl** | 11K | Config-driven production | YAML config, DeepSpeed/FSDP, sample packing |
| **TRL** | 18K | Alignment training | HuggingFace official, DPO/PPO/GRPO/ORPO native |

Unsloth Studio (released March 2026) added a no-code local interface with visual data pipelines and synthetic data generation. Its memory optimizations stretch consumer GPUs: by Unsloth's own minimums, QLoRA fits up to about 32B parameters on a 32GB RTX 5090, while a 70B QLoRA run needs at least 41GB (an 80GB data-center GPU or a 128GB DGX Spark).

**Example: Unsloth QLoRA training setup:**

```python
from unsloth import FastLanguageModel

model, tokenizer = FastLanguageModel.from_pretrained(
    model_name="unsloth/Qwen2.5-7B-Instruct",
    max_seq_length=4096,
    load_in_4bit=True,
)

model = FastLanguageModel.get_peft_model(
    model,
    r=16,
    lora_alpha=32,
    target_modules=["q_proj", "k_proj", "v_proj", "o_proj",
                     "gate_proj", "up_proj", "down_proj"],
    lora_dropout=0,
    use_gradient_checkpointing="unsloth",
)
```

---

## VI. Hyperparameter Tuning

The honest truth: for most production fine-tuning jobs, the defaults work. The frameworks listed above have converged on sensible defaults through thousands of community experiments. Start there, measure, and only tune if you have a specific problem.

### The defaults that work

| Hyperparameter | Recommended default | Notes |
|----------------|---------------------|-------|
| Learning rate | 2e-4 (QLoRA), 1e-4 (full LoRA) | Lower for larger models |
| Epochs | 2–3 | More epochs = more overfitting risk |
| Batch size | 4–8 (effective, with gradient accumulation) | Larger is more stable but uses more memory |
| LoRA rank | 16 | Increase to 32 only if quality plateaus |
| LoRA alpha | 2× rank | Standard scaling factor |
| Warmup ratio | 0.03–0.1 | Prevents early instability |
| Weight decay | 0.01 | Light regularization |
| Max sequence length | Match your inference use case | Don't pad to 8K if your data is 512 tokens |
| Optimizer | AdamW (8-bit via bitsandbytes) | Paged AdamW for QLoRA |

### When to deviate

- **Loss plateaus early:** Increase learning rate or rank
- **Loss spikes or diverges:** Decrease learning rate, increase warmup
- **Validation loss rises while training loss drops:** You're overfitting — fewer epochs, more data, or more dropout
- **Model forgets general capabilities:** Lower learning rate, add replay data from general-purpose instructions

### Common mistakes

**Overfitting:** The number one failure mode. Symptoms: training loss goes to near-zero, validation loss starts rising, model outputs become repetitive or overly specific. Fix: fewer epochs, more data, higher dropout, lower rank.

**Catastrophic forgetting:** The model learns your task but forgets how to do everything else. Symptoms: great on your eval set, terrible on general benchmarks. Fix: mix 10–20% general instruction data into your training set.

**Wrong learning rate:** Too high causes instability and divergence. Too low wastes compute and may not converge. The cosine schedule with warmup is the safe default.

**Training too long:** More epochs is not always better. Plot validation loss and stop when it starts rising. Most fine-tuning jobs converge in 1–3 epochs.

---

## VII. Evaluation

If you don't evaluate, you don't know if fine-tuning helped. And the eval set must be curated *before* training begins — not after, when you're tempted to cherry-pick examples that make your model look good.

### The evaluation protocol

1. **Before training:** Hold out 10–15% of your data as a validation set. Never train on this data.
2. **During training:** Monitor training loss and validation loss every N steps. Look for divergence (overfitting signal).
3. **After training:** Run your fine-tuned model and the base model on the same held-out test set. Compare.

### What to measure

| Metric | What it tells you | When to use |
|--------|-------------------|-------------|
| Validation loss | General fit quality | Always — your primary training signal |
| Task-specific accuracy | Does it actually do the job? | Always — the metric that matters |
| Format compliance | Does output match required schema? | Structured output tasks |
| Regression on general tasks | Did fine-tuning break anything? | Always — compare vs base model |
| Latency | Is inference faster than the API alternative? | When latency motivated fine-tuning |
| Human preference (A/B) | Do users prefer fine-tuned output? | Subjective quality tasks |

### The base model comparison

Every fine-tuning evaluation must include a comparison against the base model (or the base model with the best prompt you can write). If your fine-tuned model doesn't beat prompted base model on your eval set, fine-tuning wasn't worth it. This happens more often than people admit.

### Automated evaluation at scale

For structured outputs, write programmatic validators: does the JSON parse? Are required fields present? Do values fall in expected ranges? For free-text outputs, use a strong model (GPT-4.1, Claude Sonnet 4) as an LLM-as-judge with a rubric. Track both pass rates and failure modes. For a deep dive on LLM-as-judge methodology — calibration, failure modes, multi-judge panels — see [Evaluation and Testing](evaluation-and-testing.md) §IV.

---

## VIII. Distillation

Distillation is training a smaller "student" model on the outputs of a larger "teacher" model. In 2026, this is the most cost-effective path to production-quality small models.

### Why distillation works

A teacher model's outputs contain more information than hard labels. Soft probability distributions over the vocabulary encode relationships between tokens that the student can learn from. DeepSeek-R1 demonstrated that distilled small models can outperform directly-trained models of the same size.

### The practical pipeline

1. **Select teacher and student:** Teacher is the best model you can afford to run at training time (GPT-4.1, Claude Sonnet 4, Llama 3 405B). Student is the model you'll deploy (Llama 3 8B, Qwen 2.5 7B, Mistral 7B).
2. **Generate teacher outputs:** Run your prompts through the teacher. Collect completions, including chain-of-thought reasoning if applicable.
3. **Filter and curate:** Not all teacher outputs are good. Filter for quality — correct answers, proper formatting, no hallucinations.
4. **Train the student:** SFT on the curated teacher outputs. Standard QLoRA fine-tuning applies.
5. **Evaluate against teacher:** The student should reach 90–97% of teacher quality on your task-specific evals.

### The quality ceiling

Distilled models typically reach 90–97% of teacher quality on narrow tasks but degrade on out-of-distribution inputs. The student learns the teacher's *behavior* on the training distribution, not the teacher's *general intelligence*. Plan for this gap.

### Licensing constraints

This is where teams get burned. The summaries below are directional as of early 2026 — **always verify against your specific contract, account tier, and the current Terms of Service before relying on them**. License terms change; a one-line summary here is not legal advice.

- **OpenAI:** Terms generally prohibit using outputs to train competing models. Distillation for internal-use fine-tuning is permitted for most tiers — verify your tier's terms and any enterprise addenda.
- **Anthropic:** Similar restrictions on competitive training. Terms vary by agreement — check yours.
- **Meta (Llama 3):** The Llama Community License permits distillation, but the acceptable use policy has restrictions and products with >700M MAU require a separate license.
- **Google (Gemma):** Permissive license allows distillation.
- **Open-weight models (Qwen, Mistral, DeepSeek):** Generally permissive, but read the specific license. DeepSeek-R1 is MIT-licensed.

NVIDIA's NeMo Data Designer (2026) and OpenRouter's distillable endpoints provide license-compliant synthetic data pipelines that remove ambiguity about what's permitted.

**Rule of thumb:** If you're distilling from a proprietary API, read the terms of service. If you're distilling from an open-weight model to another open-weight model, you're almost certainly fine.

---

## IX. Continual Learning and Model Updates

Fine-tuning is not a one-time event. Your data changes, your requirements evolve, and the base models improve. You need a strategy for updating your fine-tuned models without starting from scratch.

### The catastrophic forgetting problem

When you fine-tune on new data, the model forgets what it learned from old data. This is the central challenge of continual learning.

**Recent solutions (2025–2026):**

- **FOREVER** (January 2026): Forgetting curve-inspired replay — schedules data replay based on "model time" (optimizer update magnitude) rather than fixed intervals. Mirrors the Ebbinghaus human forgetting curve.
- **MSSR** (March 2026): Memory-aware adaptive replay — estimates per-sample memory strength and schedules rehearsal at adaptive intervals. Strong results on reasoning benchmarks across 11 sequential tasks.
- **SuRe** (November 2025): Surprise-prioritized replay — ranks stored examples by how surprising they are (high NLL) and uses dual LoRA adapters (fast/slow) merged via exponential moving average.

### Practical strategies

**Data mixing:** The simplest approach. When retraining, mix:
- 60–70% new task data
- 20–30% previous task data (replay buffer)
- 10% general instruction data (prevents capability regression)

**LoRA merging:** Train separate LoRA adapters for each task/update, then merge them. This avoids retraining from scratch but can cause interference between adapters. Tools like `mergekit` support various merging strategies (linear, SLERP, TIES, DARE).

**Versioning discipline:** Every training run produces artifacts that must be versioned:
- Training data (hash + version tag)
- Base model + version
- LoRA adapter weights
- Training config (hyperparameters, code version)
- Eval results

Use a model registry (MLflow, Weights & Biases, HuggingFace Hub) to track the lineage from data to deployed model. If you can't reproduce a training run from its metadata, your pipeline is broken.

---

## X. Post-Training Alignment

Alignment is the process of making a model's outputs match human preferences — helpful, harmless, honest. When you fine-tune a model, you often need an alignment step after SFT to prevent the model from being too eager to comply with harmful requests or too bland in its responses.

### When you need alignment (vs SFT alone)

- **SFT is sufficient** for most production tasks: format compliance, domain adaptation, instruction following, structured outputs
- **Alignment is needed** when the model will interact directly with untrusted users, when safety/refusal behavior matters, or when subtle quality preferences (tone, verbosity, style) can't be captured by SFT alone

### The 2026 alignment landscape

| Method | Needs reward model? | Needs preference data? | Complexity | Best for |
|--------|---------------------|------------------------|------------|----------|
| DPO | No | Yes (pairs) | Low | Default choice for most teams |
| SimPO | No | Yes (pairs) | Low | Simpler than DPO, better with noisy data |
| GRPO | No (uses reward fn) | No | Medium | Reasoning tasks with verifiable answers |
| ORPO | No | Yes (pairs) | Low | Combined SFT + alignment in one step |
| KTO | No | Yes (binary) | Low | When you only have thumbs-up/thumbs-down |
| RLHF/PPO | Yes | Yes | High | Maximum control, large-scale alignment |
| DAPO | No (uses reward fn) | No | Medium | Long-horizon reasoning (ByteDance) |

**TRL v1.0** (released April 2026 by HuggingFace) provides a unified CLI and API for all of these methods, making it straightforward to experiment with different alignment approaches on the same data.

### The practical alignment pipeline

1. **SFT first:** Always start with supervised fine-tuning to establish baseline task capability
2. **Collect preference data:** Either human annotation (gold standard) or LLM-as-judge (practical at scale)
3. **Run DPO/SimPO:** Train on preference pairs for 1 epoch with a low learning rate (5e-7 to 5e-6)
4. **Evaluate:** Compare aligned model against SFT-only model on both task performance and safety/quality rubrics
5. **Iterate:** Alignment is iterative — collect more preference data on failure modes, retrain

---

## XI. Deployment of Fine-Tuned Models

You've trained a model. Now you need to serve it in production without burning money or blowing latency budgets.

### Merging LoRA weights

Before deployment, you typically merge the LoRA adapter into the base model to eliminate the adapter overhead at inference time:

```python
from peft import PeftModel

base_model = AutoModelForCausalLM.from_pretrained("base-model-id")
model = PeftModel.from_pretrained(base_model, "path/to/lora-adapter")
merged_model = model.merge_and_unload()
merged_model.save_pretrained("path/to/merged-model")
```

Alternatively, keep adapters separate if you serve multiple fine-tuned variants from the same base (vLLM and SGLang both support dynamic LoRA loading).

### Quantization for inference

After merging, quantize the model to reduce VRAM and increase throughput:

| Format | VRAM reduction | Quality vs BF16 | Best runtime | Best for |
|--------|---------------|-----------------|--------------|----------|
| AWQ (INT4) | ~4× | 96–98% | vLLM, SGLang | GPU serving, best quality |
| GGUF Q4_K_M | ~4× | 95–98% | llama.cpp, Ollama | CPU/edge, universal compatibility |
| GPTQ (INT4) | ~4× | 95–96% | vLLM, TGI | GPU serving, broad support |
| FP8 | ~2× | 99%+ | vLLM, SGLang | H100 native, minimal quality loss |
| BitsAndBytes NF4 | ~4× | 95–97% | HF Transformers | QLoRA training (not for serving) |

**The 2026 sweet spot:** AWQ for GPU serving via vLLM/SGLang. GGUF Q4_K_M for CPU/edge via llama.cpp. FP8 if you're on H100s and want maximum quality.

### The inference stack

| Engine | Best for | Key innovation |
|--------|----------|----------------|
| **vLLM** | High-throughput GPU serving | PagedAttention; broadest hardware support (NVIDIA, AMD, Intel, TPU) |
| **SGLang** | Multi-turn, structured output, RAG | RadixAttention; 3–5× faster structured output; 29% higher throughput on 8B models |
| **llama.cpp** | CPU/edge, air-gapped, portable | Pure C++; GGUF native; runs anywhere |
| **TGI** | Legacy HuggingFace deployments | Maintenance mode since Dec 2025; migrate to vLLM or SGLang |

All three production engines expose OpenAI-compatible APIs, so your application code doesn't need to know which engine is behind the endpoint.

**SGLang throughput advantage (Llama 3.1 8B, H100):** ~16,200 tok/s vs vLLM's ~12,500 tok/s. For 70B models the gap narrows to 3–5%.

### Deployment pattern

```
Training data → QLoRA fine-tune → merge LoRA → quantize (AWQ/GGUF) → serve (vLLM/SGLang/llama.cpp) → monitor
     ↑                                                                                                      |
     └──────────────────── eval feedback, new data, retrain cycle ──────────────────────────────────────────────┘
```

---

## XII. Anti-Patterns

These are the mistakes that waste the most time and money. Every one of them is common.

### 1. Fine-tuning when prompting would work

The most expensive anti-pattern. Before fine-tuning, spend a day writing the best prompt you can. Use few-shot examples, structured instructions, and output schemas. If prompted base model gets you to 85%+ quality, fine-tuning's marginal gain may not justify the operational complexity.

### 2. Training on bad data

Garbage in, confident garbage out. A model fine-tuned on incorrect examples will produce incorrect outputs with high confidence. Audit your data manually — read at least 100 random examples before training.

### 3. Not evaluating against the base model

If you don't compare fine-tuned vs prompted base model on the same eval set, you don't know if fine-tuning helped. Many teams skip this and assume fine-tuning must have improved things. It often doesn't.

### 4. Forgetting to version models and datasets

"Which data was this model trained on?" If you can't answer this question instantly, your pipeline is broken. Version everything: data, configs, adapter weights, eval results. Use content hashes for data, git tags for code, model registries for weights.

### 5. Treating fine-tuning as a one-time event

Your data changes. The base models improve. Your requirements evolve. Fine-tuning is a pipeline, not a project. Build the infrastructure for continuous retraining from day one.

### 6. Overfitting to a small dataset

Training for 10 epochs on 200 examples produces a model that memorizes your training set and fails on real-world inputs. Watch your validation loss. Stop early.

### 7. Ignoring licensing

Distilling from GPT-4 outputs to train a competing product violates OpenAI's terms of service. Using Llama weights in a product with >700M monthly active users requires a Meta license. Read the license before you train.

### 8. Skipping the eval set

"We'll evaluate later" means you won't evaluate at all. Hold out 10–15% of your data before training begins. This is non-negotiable.

### 9. Using full fine-tuning when LoRA would suffice

Full fine-tuning costs 10–100× more compute than QLoRA and rarely delivers meaningful quality improvements for application-level tasks. LoRA/QLoRA is the default. Full fine-tuning is for model builders, not application developers.

### 10. Not monitoring deployed models

Your fine-tuned model will degrade as the world changes around it. Monitor output quality, track user feedback, and set up automated eval pipelines that catch regressions before users do.

---

## Check Your Understanding

Answer each question before opening its answer. Run `bun run learn -- quiz ai-engineering.fine-tuning-and-training` to record how you did and schedule reviews.

1. [apply] A team has 300 labeled examples, their requirements change weekly, and they want more consistent JSON output. Should they fine-tune now?
   <details><summary>Answer</summary>

   Not yet. Requirements that change weekly are the decisive signal: a prompt can be rewritten in minutes, while every change would mean new training data and another run. The data is also thin: 300 examples is below the primer's 500-1,000 rule of thumb for format adaptation, although managed APIs can show gains from 50-100, so the count alone would not rule it out. They should push prompting first with explicit output schemas and few-shot examples, and consider fine-tuning once the task is stable, prompting has hit a ceiling, and the dataset has grown.
   </details>

2. [explain] How does QLoRA make it possible to fine-tune a 70B model on a single 48GB GPU?
   <details><summary>Answer</summary>

   The frozen base model is quantized to 4-bit NF4 while only small LoRA adapters train in BF16, so the bulk of the weights take a fraction of their usual memory, and gradients and optimizer states are needed only for the adapters. Double quantization also compresses the quantization constants themselves. Paged optimizers spill optimizer states to CPU RAM to avoid out-of-memory errors.
   </details>

3. [misconception] "Our fine-tuned model scores 88% on our eval set, so the fine-tuning clearly worked." What is missing from this conclusion?
   <details><summary>Answer</summary>

   There is no comparison against the base model, or the base model with the best prompt you can write, on the same held-out set. If the prompted base model scores about the same, fine-tuning was not worth its operational cost, which the primer says happens more often than people admit. You should also check for regression on general tasks.
   </details>

4. [apply] During a run, training loss drops toward zero while validation loss starts rising after epoch 3, and outputs are getting repetitive. What is happening, and what do you do?
   <details><summary>Answer</summary>

   The model is overfitting, memorizing the training set instead of generalizing. Stop when validation loss starts rising and train for fewer epochs; most jobs converge in 1-3. Adding more data, increasing dropout, or lowering LoRA rank also help.
   </details>

5. [apply] After fine-tuning on support tickets, the model is excellent on your task eval but noticeably worse at general instructions. What is this, and how do you fix it?
   <details><summary>Answer</summary>

   This is catastrophic forgetting: the model learned your task and lost general capabilities. Mix 10-20% general instruction data into training and lower the learning rate. For later retraining, the primer's data mix is 60-70% new task data, 20-30% replayed previous data, and about 10% general instruction data.
   </details>

6. [explain] Why does a distilled student model typically hold up on narrow tasks but degrade on out-of-distribution inputs?
   <details><summary>Answer</summary>

   The student learns the teacher's behavior on the training distribution, not the teacher's general intelligence. On the narrow task it was trained for, it typically reaches 90-97% of teacher quality. Inputs outside that distribution were never demonstrated, so you should plan for the gap.
   </details>

7. [misconception] "Synthetic examples generated by a strong frontier model are high quality, so we can train on them as soon as they are generated." What is wrong with this?
   <details><summary>Answer</summary>

   The strong model makes errors too, and whatever is in the training data becomes the fine-tuned model's confident mistakes. Synthetic data must be filtered with automated checks plus a human spot-check before training. Also hold out 10-15% as a validation set before any augmentation.
   </details>

8. [recall] What does DPO remove from the RLHF pipeline?
   <details><summary>Answer</summary>

   DPO removes the separate reward model and PPO's finicky training loop. It optimizes the policy directly on paired preference data (chosen versus rejected responses). That simplicity, with often competitive results, is why it is the default alignment method for most teams.
   </details>

---

## Key References

| Reference | Year | Relevance |
|-----------|------|-----------|
| Hu et al., "LoRA: Low-Rank Adaptation of Large Language Models" | 2021 | The foundational PEFT paper |
| Dettmers et al., "QLoRA: Efficient Finetuning of Quantized LLMs" | 2023 | Enabled consumer-GPU fine-tuning |
| Rafailov et al., "Direct Preference Optimization" | 2023 | Simplified alignment training |
| Liu et al., "DoRA: Weight-Decomposed Low-Rank Adaptation" | 2024 | Improved LoRA quality |
| DeepSeek, "DeepSeekMath" / "DeepSeek-R1" | 2024–2025 | Introduced GRPO for reasoning model training |
| Ouyang et al., "Training language models to follow instructions with RLHF" | 2022 | Original RLHF paper (InstructGPT) |
| Bai et al., "Constitutional AI" | 2022 | Self-supervised alignment |
| "FOREVER: Forgetting Curve-Inspired Memory Replay" (arXiv 2601.03938) | 2026 | Continual learning for LLMs |
| "MSSR: Memory-Aware Adaptive Replay" (arXiv 2603.09892) | 2026 | Adaptive replay for sequential fine-tuning |
| HuggingFace, "TRL v1.0" | 2026 | Unified post-training framework |
| Unsloth Studio release | 2026 | Local no-code fine-tuning with 70% VRAM reduction |
| NVIDIA NeMo Data Designer | 2026 | License-compliant distillation pipelines |

---

## Glossary

| Term | Definition |
|------|------------|
| **SFT** | Supervised Fine-Tuning — training on input-output pairs |
| **RLHF** | Reinforcement Learning from Human Feedback — alignment via reward model + PPO |
| **DPO** | Direct Preference Optimization — alignment via preference pairs without reward model |
| **GRPO** | Group Relative Policy Optimization — DeepSeek's critic-free RL method |
| **SimPO** | Simple Preference Optimization — simplified DPO variant with better stability |
| **ORPO** | Odds Ratio Preference Optimization — combined SFT + alignment |
| **KTO** | Kahneman-Tversky Optimization — alignment from binary feedback only |
| **DAPO** | Decoupled Clip and Dynamic sAmpling Policy Optimization — a GRPO refinement from ByteDance Seed and Tsinghua (2025) for long chain-of-thought RL |
| **LoRA** | Low-Rank Adaptation — inject trainable low-rank matrices into frozen weights |
| **QLoRA** | Quantized LoRA — LoRA with 4-bit quantized base model |
| **DoRA** | Weight-Decomposed Low-Rank Adaptation — magnitude/direction decomposition + LoRA |
| **PEFT** | Parameter-Efficient Fine-Tuning — umbrella term for LoRA, adapters, etc. |
| **NF4** | Normal Float 4-bit — optimal 4-bit quantization format for QLoRA |
| **GGUF** | GPT-Generated Unified Format — llama.cpp's model format for CPU/edge inference |
| **AWQ** | Activation-Aware Weight Quantization — GPU-optimized 4-bit quantization |
| **GPTQ** | Post-Training Quantization for GPTs — calibration-based GPU quantization |
| **FP8** | 8-bit floating point — H100-native format, 2× VRAM savings with minimal quality loss |
| **Distillation** | Training a smaller model on outputs from a larger model |
| **Catastrophic forgetting** | Loss of previously learned capabilities when fine-tuning on new data |
| **Replay buffer** | Stored examples from previous training mixed into new training to prevent forgetting |
| **Rank (LoRA)** | The dimensionality of LoRA's low-rank matrices; controls adapter capacity |
| **Alpha (LoRA)** | Scaling factor controlling LoRA update magnitude relative to pretrained weights |
| **vLLM** | High-throughput LLM inference engine using PagedAttention |
| **SGLang** | LLM serving framework with RadixAttention for structured/multi-turn workloads |
| **TRL** | Transformer Reinforcement Learning — HuggingFace's post-training library |
| **Sample packing** | Concatenating multiple short examples into one sequence to maximize GPU utilization |
| **Reward model** | A model trained to score outputs by quality, used in RLHF |
| **Preference pair** | A (chosen, rejected) pair of model outputs used for alignment training |
