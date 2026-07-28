# Prompt Management

Prompts are versioned text files on disk. No prompt registry service, no LLM-generated prompts, no chained template inheritance. The simplest thing that works.

For the deeper why, see [`../principles.md`](../principles.md) §1 (agentic engineering as learning vehicle) and §6 (observable over clever).

---

## File Layout

```
prompts/
├── maintenance-agent/
│   ├── v1.md                           prompt body with frontmatter
│   ├── v1.eval.md                      what "good" looks like; eval rubric
│   └── current.txt                     single line: "v1"
├── plan-goal-interpreter/
│   ├── v1.md
│   └── current.txt
├── plan-render/
│   ├── v1.md
│   └── current.txt
├── authoring-prereqs/
│   ├── v1.md
│   └── current.txt
└── ...
```

One folder per **seam** (matches `llm-seams.md` numbering). One file per **version**. A `current.txt` pointer for "which version to use right now."

---

## Prompt File Format

Markdown with YAML frontmatter:

```markdown
---
seam: maintenance-agent
version: v1
description: "Scans recent papers, flags impacted substrate nodes, drafts refresh proposals."
model_hint: default                    # default | cheap | reasoning | <explicit>
max_iterations: 20
expected_input_vars:
  - discipline
  - since_date
  - cost_cap_usd
  - substrate_node_summaries
golden_eval: maintenance/golden
last_updated: "2026-05-20"
---

# Role
You are the substrate maintenance agent. ...

# Task (this run)
Scan recent papers in {{discipline}} since {{since_date}}. ...

# Substrate context
{{substrate_node_summaries}}

# Tools available
{{tool_descriptions}}

# Operating rules
- ...

# Output format
- ...
```

The frontmatter is parsed; the markdown body is the actual prompt text after template variable substitution.

---

## Template Syntax

`{{variable_name}}` is the only template feature. Mustache-style, no logic, no conditionals, no loops. If you need more, the caller composes the string before passing it in.

Renderer is ~20 lines of TypeScript in `packages/agent-runtime/src/prompts.ts`:

```typescript
export function renderPrompt(body: string, vars: Record<string, string>): string {
  return body.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    if (!(key in vars)) throw new MissingPromptVariable(key)
    return vars[key]
  })
}
```

Validation: the loader checks `expected_input_vars` from frontmatter against the keys passed in. Missing or extra vars throw at load time, not at LLM call time.

---

## Loading Prompts

```typescript
const prompt = await loadPrompt("maintenance-agent", {
  discipline: "ai-engineering",
  since_date: "2026-05-01",
  cost_cap_usd: "5.00",
  substrate_node_summaries: "...",
  tool_descriptions: "...",
})

// Returns:
// { body: "<rendered string>", version: "v1", model_hint: "default", max_iterations: 20 }
```

Default behavior: read `current.txt`, load that version. Override per call: `loadPrompt("maintenance-agent", vars, { version: "v2" })` — useful for evals and A/B comparisons.

---

## Versioning And Promotion

Bumping a prompt version is the unit of prompt change. Promotion rules:

1. Create new file: `prompts/<seam>/v2.md`
2. Run evals against v2: `learning-fleet eval <seam>-golden --prompt-version v2`
3. Compare results to v1 (manual review of diff in eval scores + sample outputs)
4. If v2 is better (or equal but cheaper / safer): update `current.txt` to `v2`
5. Commit the new version file and the updated `current.txt` together; reference the eval comparison in the commit message

Old versions are **never deleted**. They live alongside new ones for replay, A/B, and rollback. `current.txt` is the only thing that changes which is "in production."

Rollback = revert `current.txt`. One-line, trivially reviewable.

---

## Eval Gating

A prompt promotion requires passing the golden eval suite for that seam. See [`test-strategy.md`](test-strategy.md) for the eval mechanism.

Golden scenarios live next to the prompt:

```
prompts/maintenance-agent/v1.eval.md
```

Format is plain markdown describing the scenarios and the success rubric, plus references to the structured golden fixtures in `evals/<seam>/golden/`.

For pilot: eval is **advisory** (review the report, decide). Post-pilot: eval becomes **gating** (CI blocks promotion if regression).

---

## What's NOT Here (Intentional)

- **No template inheritance / partials.** If two prompts share a chunk, factor it as a TS constant string and concatenate. Cleverness later.
- **No prompt composition DSL.** No LangChain `PromptTemplate.compose(...)` equivalent. The agent loop assembles strings.
- **No LLM-generated prompts.** A model writing its own prompts hides the change surface from you.
- **No remote prompt registry.** Local files only. No network dependency to invoke the agent.
- **No live A/B in production.** Pilot has one user (you); the construct is meaningless. Add when meaningful.

---

## Cross-References

- [`maintenance-agent.md`](maintenance-agent.md) — first consumer of this prompt system
- [`seam-configuration.md`](seam-configuration.md) — `model: default` resolution for `model_hint`
- [`test-strategy.md`](test-strategy.md) — eval mechanism that gates promotions
- [`../principles.md`](../principles.md) §1, §6 — why simple over clever
