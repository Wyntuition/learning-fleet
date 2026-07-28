ass# Lab: Learning Strategy

Hands-on supplement to [Learning Strategy: Engineering Primer Libraries](LEARNING-STRATEGY.md)

## Prerequisites

- `bun` or `node` installed
- `python3` installed
- One LLM API key available as `OPENAI_API_KEY` or `ANTHROPIC_API_KEY`
- Estimated time: 45-75 minutes

This lab walks through reproducing a tiny version of the primer-library process on your local machine. You will build a two-topic library in markdown, generate an index, and leave behind a structure you can expand later.

---

## Exercise 1: Create a Tiny Library Skeleton

**Goal:** Build the same filesystem shape the strategy document recommends.

```bash
mkdir -p learning-strategy-lab/demo-discipline/{primers,summaries,briefs,decisions,playbooks}
cd learning-strategy-lab

cat > README.md <<'EOF'
# Demo Learning Library

This is a small local sandbox for testing the primer-library workflow.
EOF

cat > .library.yaml <<'EOF'
library:
  name: "Demo Discipline"
  created: "2026-04-03"
  style_guide: "STYLE-GUIDE.md"
  review_cadence: quarterly

documents: []
EOF
```

What to look for:
- You should now have a directory tree with one root `README.md`, one `.library.yaml`, and five empty content folders.

What just happened:
- You created the minimum viable storage layer from the strategy doc: markdown files as source of truth plus a small metadata file.

---

## Exercise 2: Pick a Mini Discipline and Define the Boundary

**Goal:** Practice the first strategy step: define a clean boundary before writing.

Create `demo-discipline/README.md`:

```bash
cat > demo-discipline/README.md <<'EOF'
# Browser Automation Mini Library

Boundary statement:
Browser automation engineering is the discipline of building, testing, and operating software that controls web interfaces reliably and safely.

Initial topics:
1. DOM-based automation
2. Browser reliability and anti-bot handling
EOF
```

What to look for:
- The boundary should be one sentence and should make it obvious what is in scope and out of scope.

What just happened:
- You turned a fuzzy interest into a bounded learning domain. That makes the rest of the writing process much easier.

---

## Exercise 3: Generate Two Seed Primers

**Goal:** Produce a pair of short primers using a repeatable prompt and save them as markdown.

Create a reusable prompt file:

```bash
cat > primer-prompt.txt <<'EOF'
Write a practical engineering primer in markdown.

Rules:
- 8-10 sections with Roman numeral headings
- opinionated, practitioner tone
- include anti-patterns
- end with Key References and Glossary
- target 120-180 lines

Topic: {{TOPIC}}
Audience: engineers building local tooling
EOF
```

Then create two starter primer files manually or with your preferred LLM workflow:

```bash
cat > demo-discipline/primers/dom-based-automation.md <<'EOF'
# DOM-Based Automation

This is a placeholder primer generated from the shared prompt. Replace this line with model output.
EOF

cat > demo-discipline/primers/browser-reliability.md <<'EOF'
# Browser Reliability

This is a placeholder primer generated from the shared prompt. Replace this line with model output.
EOF
```

If you want to actually invoke an API locally, this tiny script is enough:

```python
# save as generate_primer.py
import os
from openai import OpenAI

client = OpenAI(api_key=os.environ["OPENAI_API_KEY"])
prompt = open("primer-prompt.txt").read().replace("{{TOPIC}}", "DOM-Based Automation")

resp = client.responses.create(
    model="gpt-4.1-mini",
    input=prompt,
)

print(resp.output_text)
```

Run it:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install openai
python3 generate_primer.py > demo-discipline/primers/dom-based-automation.md
```

What to look for:
- Both files should share a visible shape and voice because they came from the same prompt template.

What just happened:
- You created the first reusable content-generation primitive in the strategy: a style-constrained prompt that keeps the library coherent.

---

## Exercise 4: Create a Discipline Index

**Goal:** Build the top-level TOC and quick-reference flow that makes the library usable.

```bash
cat > demo-discipline/README.md <<'EOF'
# Browser Automation Mini Library

## Table of Contents

| # | Primer | What It Covers |
|---|--------|----------------|
| 1 | [DOM-Based Automation](primers/dom-based-automation.md) | Parsing and acting on browser structure instead of pixels. |
| 2 | [Browser Reliability](primers/browser-reliability.md) | Waits, retries, anti-bot issues, and failure handling. |

## Quick Start

- If you want to automate a page: start with Primer 1
- If your automation already works but fails intermittently: start with Primer 2
EOF
```

What to look for:
- A new reader should be able to land in `demo-discipline/README.md` and know where to start.

What just happened:
- You implemented the indexing step from the strategy doc. Without this, a pile of markdown files is a folder; with it, it becomes a library.

---

## Exercise 5: Run a Review Pass

**Goal:** Test the quality checklist against your tiny library.

Create a lightweight review script:

```python
# save as review_library.py
from pathlib import Path

root = Path("demo-discipline")
primers = list((root / "primers").glob("*.md"))

checks = {
    "has_readme": (root / "README.md").exists(),
    "has_at_least_2_primers": len(primers) >= 2,
    "all_primers_have_h1": all(p.read_text().startswith("# ") for p in primers),
    "all_primers_mention_antipatterns": all("Anti-Patterns" in p.read_text() for p in primers),
}

for name, ok in checks.items():
    print(f"{name}: {'PASS' if ok else 'FAIL'}")
```

Run it:

```bash
python3 review_library.py
```

Expected output:

```text
has_readme: PASS
has_at_least_2_primers: PASS
all_primers_have_h1: PASS
all_primers_mention_antipatterns: FAIL
```

What just happened:
- You turned the strategy doc from advice into checks. That is the point where a learning process becomes repeatable.

---

## What to Try Next

- Expand the mini library from 2 primers to 5 and organize them into tiers.
- Add one `summaries/` paper summary and one `decisions/` ADR to test the multi-format library shape.
- Replace the manual generation step with a small orchestrator script that reads topics from a YAML file and generates the files automatically.
