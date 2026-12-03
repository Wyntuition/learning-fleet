# Answer-key check: Fine-Tuning and Training for Production AI Systems
Checked: 2026-11-25 by agent:answer-key-checker · File: library/agent-systems/fine-tuning-and-training.md
Summary: 6 correct as written · 2 fixed · 2 primer edits · 0 prompts changed

## Q1 [apply] 300 examples, weekly-changing requirements, wants consistent JSON: fine-tune now?
Verdict: fixed (incomplete)
Primer section: I. When to Fine-Tune vs When to Prompt-Engineer; IV. Data Preparation (Data volume guidelines)
Sources: https://mlteam-ai.github.io/openai-cheat-sheet/03_fine_tuning.html (quotes OpenAI's example-count guidance) · https://developers.openai.com/cookbook/examples/multimodal/vision_fine_tuning_on_gpt4o_for_visual_question_answering
Notes: The conclusion ("not yet") is right, but the key gave "fewer than 1,000 examples" equal weight with the changing requirements. That threshold is stricter than vendor guidance: OpenAI requires at least 10 examples and typically sees "clear improvements from fine-tuning on 50 to 100 training examples". It also conflicts with the primer's own data-volume table, which puts simple classification at 200-500 examples. A learner who argued "300 could be enough for a stable format task, but weekly changes rule it out" would have been graded unfairly. I rewrote the key so the changing requirements are the decisive signal and the data size is a secondary concern. I also added one sentence under the §IV data-volume table saying the figures are targets, not hard minimums, citing OpenAI's 50-100 example guidance.

## Q2 [explain] How does QLoRA fit a 70B model on one 48GB GPU?
Verdict: fixed (incomplete)
Primer section: III. Parameter-Efficient Fine-Tuning (QLoRA)
Sources: https://arxiv.org/abs/2305.14314 · https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5090/
Notes: NF4, double quantization (about 0.37 bits per parameter saved), and paged optimizers all match the paper. The key omitted a central reason the memory fits: with the base frozen, gradients and optimizer states exist only for the small adapters. I added that clause to the key and to §III. The paper demonstrated 65B on a single 48GB GPU; 70B-class models fit too, so the prompt is defensible and unchanged, and the primer now notes the paper's 65B figure. Primer error fixed in the same sentence: it named the RTX 5090 as a 48GB GPU, but the RTX 5090 has 32GB GDDR7. It now reads "RTX A6000 or L40S". Paged optimizers in the paper use NVIDIA unified memory to absorb gradient-checkpointing memory spikes; the key's "spill optimizer states to CPU RAM to avoid OOM" is an acceptable paraphrase.

## Q3 [misconception] "88% on our eval set, so fine-tuning clearly worked"
Verdict: correct
Primer section: VII. Evaluation (The base model comparison); XII anti-pattern 3
Sources: https://mlteam-ai.github.io/openai-cheat-sheet/03_fine_tuning.html
Notes: OpenAI's guide likewise recommends comparing samples from the base and fine-tuned models on the same test set. The key is correct and taught in the primer.

## Q4 [apply] Training loss near zero, validation loss rising after epoch 3, repetitive outputs
Verdict: correct
Primer section: VI. Hyperparameter Tuning (When to deviate; Common mistakes)
Sources: none web-checked (textbook overfitting diagnosis)
Notes: The diagnosis and remedies (early stopping, fewer epochs, more data, more dropout, lower rank) match the primer.

## Q5 [apply] Great on task eval, worse at general instructions after fine-tuning
Verdict: correct
Primer section: VI (Catastrophic forgetting); IX. Continual Learning (Data mixing)
Sources: none web-checked (standard replay/mixing remedy)
Notes: Catastrophic forgetting is the right diagnosis, and mixing in general data with a lower learning rate is the standard remedy. The specific percentages are the primer's rules of thumb and are presented as such.

## Q6 [explain] Why does a distilled student hold up on narrow tasks but degrade out of distribution?
Verdict: correct
Primer section: VIII. Distillation (The quality ceiling)
Sources: none web-checked
Notes: The principle (the student imitates the teacher's behavior on the training distribution, not its general capability) is sound. The "90-97% of teacher quality" range is uncited in the primer. It is not needed to answer the question, so a learner isn't penalized for omitting it. I'd treat it as illustrative. Residual inconsistency outside the key: §VIII "Why distillation works" talks about soft probability distributions, but the practical pipeline (SFT on teacher completions from an API) uses hard sequence-level targets.

## Q7 [misconception] "Frontier-model synthetic data is good enough to train on immediately"
Verdict: correct
Primer section: IV. Data Preparation (Synthetic data generation; Critical rule)
Sources: none web-checked (design principle)
Notes: The key matches the primer's pipeline and critical rule.

## Q8 [recall] What does DPO remove from the RLHF pipeline?
Verdict: correct
Primer section: II. The Fine-Tuning Taxonomy (DPO)
Sources: none web-checked (DPO paper arXiv:2305.18290; definition is standard)
Notes: DPO removes the separately trained reward model and the RL (PPO) loop, optimizing the policy directly on preference pairs. A frozen reference model is still used in its loss; the key doesn't claim otherwise, so a learner who mentions it is still graded correctly. "Default alignment method for most teams" is the primer's characterization.

## Follow-up fixes outside the answer keys (2026-11-25)

- Unsloth Studio: removed "70B on a single RTX 5090". Unsloth lists a 41GB minimum for 70B QLoRA, and the 32GB card fits about 32B. Source: https://unsloth.ai/docs/get-started/fine-tuning-for-beginners/unsloth-requirements
- Glossary: DAPO now expands to Decoupled Clip and Dynamic sAmpling Policy Optimization (ByteDance Seed and Tsinghua, 2025).
