---
type: lab
title: "Lab: Fine-Tuning and Training"
status: review
node: ai-engineering.fine-tuning-and-training
written: 2026-04-06
reviews: []
---
# Lab: Fine-Tuning and Training

Hands-on supplement to [Fine-Tuning and Training for Production AI Systems](../fine-tuning-and-training.md)

---

## Prerequisites

- **Python 3.11+**, **pip**
- **GPU with ≥8 GB VRAM** for exercises 2-4 (NVIDIA; CUDA 12.x). No GPU? Use a cloud instance — RunPod ($0.40/hr for an RTX 4090) or vast.ai. Exercise 1 and 5 run on CPU.
- An **OpenAI** or **Together AI** API key for exercise 5
- Estimated time: **90–120 minutes** (most is training time)

```bash
python3 --version          # 3.11+
nvidia-smi                 # confirm GPU + CUDA (exercises 2-4)
pip install --upgrade pip
```

---

## Exercise 1: Prepare a Fine-Tuning Dataset

**Goal:** Create 50 instruction-response pairs in OpenAI chat JSONL format for a narrow task.

We'll build a dataset for natural-language-to-SQL conversion against a simple `employees` table.

```python
# gen_dataset.py
import json, random

TEMPLATES = [
    ("Show all employees",                          "SELECT * FROM employees;"),
    ("List employees in the {dept} department",     "SELECT * FROM employees WHERE department = '{dept}';"),
    ("How many employees earn more than {sal}?",    "SELECT COUNT(*) FROM employees WHERE salary > {sal};"),
    ("What is the average salary in {dept}?",       "SELECT AVG(salary) FROM employees WHERE department = '{dept}';"),
    ("Who was hired after {year}-01-01?",           "SELECT * FROM employees WHERE hire_date > '{year}-01-01';"),
    ("Find the highest paid employee",              "SELECT * FROM employees ORDER BY salary DESC LIMIT 1;"),
    ("List names and salaries sorted by salary",    "SELECT name, salary FROM employees ORDER BY salary;"),
    ("Count employees per department",              "SELECT department, COUNT(*) FROM employees GROUP BY department;"),
    ("Delete employees in the {dept} department",   "DELETE FROM employees WHERE department = '{dept}';"),
    ("Update salary to {sal} for employee {name}",  "UPDATE employees SET salary = {sal} WHERE name = '{name}';"),
]
DEPTS = ["Engineering", "Sales", "Marketing", "HR", "Finance"]
NAMES = ["Alice", "Bob", "Carol", "Dan", "Eve"]

rows = []
for i in range(50):
    t = TEMPLATES[i % len(TEMPLATES)]
    q = t[0].format(dept=random.choice(DEPTS), sal=random.randint(50,150)*1000,
                    year=random.randint(2018,2025), name=random.choice(NAMES))
    a = t[1].format(dept=q.split("'")[-2] if "'" in t[1] else "",
                    sal=q.split()[-1].rstrip("?") if "{sal}" in t[0] else "",
                    year=q.split()[-1].rstrip("?") if "{year}" in t[0] else "",
                    name=q.split()[-1].rstrip("?") if "{name}" in t[0] else "")
    # Simpler: just regenerate the SQL from the same random values
    dept = random.choice(DEPTS); sal = random.randint(50,150)*1000
    year = random.randint(2018,2025); name = random.choice(NAMES)
    q = t[0].format(dept=dept, sal=sal, year=year, name=name)
    a = t[1].format(dept=dept, sal=sal, year=year, name=name)
    rows.append({"messages": [
        {"role": "system", "content": "Convert the user's natural language query to SQL for the employees table (columns: id, name, department, salary, hire_date)."},
        {"role": "user", "content": q},
        {"role": "assistant", "content": a}
    ]})

with open("nl2sql_train.jsonl", "w") as f:
    for r in rows:
        f.write(json.dumps(r) + "\n")

print(f"Wrote {len(rows)} examples to nl2sql_train.jsonl")
```

```bash
python3 gen_dataset.py
head -2 nl2sql_train.jsonl | python3 -m json.tool
```

**What to look for:** Each line is a JSON object with `messages` containing system, user, and assistant turns. This is the OpenAI chat fine-tuning format — it works with OpenAI, Together AI, and can be converted for local training.

**What just happened:** Data preparation is 80% of fine-tuning work. Template-based generation gives you volume; in production you'd supplement with real user queries and human-verified SQL.

---

## Exercise 2: Fine-Tune Locally with Unsloth + QLoRA

**Goal:** Load a small base model, apply QLoRA, train on your dataset, and save the adapter.

> **Requires GPU with ≥8 GB VRAM.** Skip to exercise 5 if you only have CPU.

```bash
pip install unsloth transformers datasets trl peft bitsandbytes
```

```python
# train_local.py
from unsloth import FastLanguageModel
from trl import SFTTrainer
from transformers import TrainingArguments
from datasets import load_dataset
import json

model, tokenizer = FastLanguageModel.from_pretrained(
    model_name="unsloth/Llama-3.2-1B-Instruct",
    max_seq_length=512,
    load_in_4bit=True,
)

model = FastLanguageModel.get_peft_model(model,
    r=16, lora_alpha=16, lora_dropout=0,
    target_modules=["q_proj","k_proj","v_proj","o_proj","gate_proj","up_proj","down_proj"],
)

dataset = load_dataset("json", data_files="nl2sql_train.jsonl", split="train")

def format_chat(example):
    return {"text": tokenizer.apply_chat_template(example["messages"], tokenize=False)}

dataset = dataset.map(format_chat)

trainer = SFTTrainer(
    model=model, tokenizer=tokenizer, train_dataset=dataset,
    dataset_text_field="text", max_seq_length=512,
    args=TrainingArguments(
        output_dir="./nl2sql-lora",
        num_train_epochs=3,
        per_device_train_batch_size=4,
        learning_rate=2e-4,
        logging_steps=5,
        save_strategy="no",
    ),
)

trainer.train()
model.save_pretrained("./nl2sql-lora")
tokenizer.save_pretrained("./nl2sql-lora")
print("Adapter saved to ./nl2sql-lora")
```

```bash
python3 train_local.py
```

**What to look for:** Training loss should drop over 3 epochs (watch the logging output). Final loss under 0.5 is reasonable for 50 examples. The `nl2sql-lora/` directory contains only the LoRA adapter weights (~10–50 MB), not the full model.

**What just happened:** QLoRA freezes the base model and trains a small set of low-rank adapter matrices. Unsloth optimizes the training loop with fused kernels, making it 2× faster than stock HuggingFace on the same GPU.

---

## Exercise 3: Evaluate Base vs Fine-Tuned

**Goal:** Run 10 test queries through both models and compare accuracy.

```python
# eval_compare.py
from unsloth import FastLanguageModel

model, tokenizer = FastLanguageModel.from_pretrained(
    "unsloth/Llama-3.2-1B-Instruct", max_seq_length=512, load_in_4bit=True)
FastLanguageModel.for_inference(model)

from peft import PeftModel
ft_model = PeftModel.from_pretrained(model, "./nl2sql-lora")

test_cases = [
    ("Show all employees", "SELECT * FROM employees;"),
    ("Count employees in Engineering", "SELECT COUNT(*) FROM employees WHERE department = 'Engineering';"),
    ("Who earns more than 100000?", "SELECT * FROM employees WHERE salary > 100000;"),
    ("Average salary in Sales", "SELECT AVG(salary) FROM employees WHERE department = 'Sales';"),
    ("List names sorted by hire date", "SELECT name FROM employees ORDER BY hire_date;"),
]

sys_msg = "Convert the user's natural language query to SQL for the employees table (columns: id, name, department, salary, hire_date)."

for query, expected in test_cases:
    msgs = [{"role": "system", "content": sys_msg}, {"role": "user", "content": query}]
    inputs = tokenizer.apply_chat_template(msgs, return_tensors="pt", add_generation_prompt=True).to("cuda")

    base_out = model.generate(inputs, max_new_tokens=100, temperature=0.0)
    base_sql = tokenizer.decode(base_out[0][inputs.shape[1]:], skip_special_tokens=True).strip()

    ft_out = ft_model.generate(inputs, max_new_tokens=100, temperature=0.0)
    ft_sql = tokenizer.decode(ft_out[0][inputs.shape[1]:], skip_special_tokens=True).strip()

    base_match = "✓" if expected.lower() in base_sql.lower() else "✗"
    ft_match = "✓" if expected.lower() in ft_sql.lower() else "✗"
    print(f"Q: {query}")
    print(f"  Base [{base_match}]: {base_sql[:80]}")
    print(f"  Fine [{ft_match}]: {ft_sql[:80]}")
    print()
```

**What to look for:** The fine-tuned model should produce closer-to-expected SQL, especially for patterns seen in training. The base 1B model will likely hallucinate extra text or get column names wrong.

**What just happened:** Side-by-side evaluation against known-good outputs is the minimum viable eval. In production, you'd use exact-match, execution-match (run both SQLs against a test DB), and semantic similarity.

---

## Exercise 4: Merge LoRA and Export to GGUF

**Goal:** Merge adapter weights into the base model and convert to GGUF for local inference.

```python
# merge_and_export.py
from unsloth import FastLanguageModel

model, tokenizer = FastLanguageModel.from_pretrained(
    "unsloth/Llama-3.2-1B-Instruct", max_seq_length=512, load_in_4bit=True)

from peft import PeftModel
model = PeftModel.from_pretrained(model, "./nl2sql-lora")
model = model.merge_and_unload()

model.save_pretrained("./nl2sql-merged")
tokenizer.save_pretrained("./nl2sql-merged")
print("Merged model saved")
```

```bash
# Convert to GGUF (requires llama.cpp)
pip install llama-cpp-python
git clone https://github.com/ggerganov/llama.cpp /tmp/llama.cpp
cd /tmp/llama.cpp && pip install -r requirements/requirements-convert_hf_to_gguf.txt
python3 convert_hf_to_gguf.py ~/nl2sql-merged --outtype q4_k_m --outfile nl2sql.gguf

# Test with llama.cpp
./llama-cli -m nl2sql.gguf -p "Convert to SQL: Show all employees" -n 50
```

**What to look for:** The GGUF file should be ~700 MB for a Q4_K_M quantized 1B model. Inference should produce SQL output similar to what you saw in exercise 3.

**What just happened:** Merging bakes the LoRA weights into the base model permanently. GGUF is the standard format for local inference (llama.cpp, Ollama, LM Studio). You now have a self-contained model file with no Python dependencies needed to run it.

---

## Exercise 5: Fine-Tune via API

**Goal:** Use an API provider to fine-tune on the same dataset and compare the experience.

```bash
pip install openai
```

```bash
# Upload and fine-tune with OpenAI
openai api files.create -f nl2sql_train.jsonl -p fine-tune
# Note the file ID from the output (file-abc123)

openai api fine_tuning.jobs.create \
  -m gpt-4o-mini-2024-07-18 \
  -t file-abc123 \
  --suffix "nl2sql-lab"

# Check status (takes 10-30 minutes)
openai api fine_tuning.jobs.list --limit 1
```

```python
# test_api_ft.py — run after fine-tuning completes
from openai import OpenAI
client = OpenAI()

# Replace with your fine-tuned model ID from the job output
model_id = "ft:gpt-4o-mini-2024-07-18:your-org::abc123"
r = client.chat.completions.create(model=model_id, messages=[
    {"role": "system", "content": "Convert natural language to SQL for the employees table."},
    {"role": "user", "content": "Who earns more than 100000?"},
])
print(r.choices[0].message.content)
```

**What to look for:** API fine-tuning takes longer to start (queuing) but requires zero GPU management. The resulting model runs on OpenAI's infrastructure. Compare the SQL quality to your local model from exercise 3.

**What just happened:** API fine-tuning is a managed service — you upload data and get back a model endpoint. The trade-off: simpler ops, but you pay per-token for inference, can't inspect weights, and can't run it offline. Local fine-tuning gives you full control and zero marginal inference cost.

---

## What to Try Next

1. **Expand the dataset** — generate 500+ examples with more SQL patterns (JOINs, subqueries, GROUP BY + HAVING). Re-train and measure the improvement.
2. **Try DPO alignment** — create preference pairs (good SQL vs bad SQL for the same query) and train with DPO using TRL. This teaches the model which outputs are *preferred*, not just what's correct.
3. **Benchmark inference speed** — compare latency of your GGUF model (llama.cpp) vs the API fine-tuned model vs the base model with few-shot prompting. Plot tokens/second vs accuracy.
