# Substrate Maintenance Agent

The substrate maintenance agent is the cutting-edge piece of the system. It reads new papers, identifies which substrate nodes they impact, and drafts refresh proposals for human review.

This document specifies the agent's runtime architecture, tool surface, prompt structure, observability requirements, and evaluation harness. It is also a deliberate **learning vehicle for agentic engineering** — see [`../principles.md`](../principles.md). The build is fully tool-using, fully observable, and explicitly designed for iterative improvement.

---

## Trigger Model (Pilot)

**Manual / human-invoked.** No cron, no webhooks, no schedules during pilot.

```bash
learning-fleet maintenance scan \
  --discipline ai-engineering \
  --since 2026-05-01 \
  --max-papers 30 \
  --cost-cap-usd 5.00
```

Rationale:
- Manual trigger keeps the loop observable — you watch it run, learn how it behaves, refine its tools and prompts before automating.
- No infrastructure work on schedulers / cron / event subscribers.
- Cost is intrinsically bounded by how often *you* run it.

Migration to scheduled triggers (`schedule: weekly` in seam config) is a one-line change once the agent's behavior is trusted. Defer until pilot loop has been exercised end-to-end ≥10 times.

---

## Agent Loop Shape

**Tool-using agent**, full build. Not single-shot.

```
┌──────────────────────────────────────────────────────────────────┐
│  Human invokes:                                                   │
│  $ learning-fleet maintenance scan --discipline ai-engineering   │
└──────────────────────────────────────────────────────────────────┘
                              │
                              ▼
              ┌──────────────────────────────┐
              │  System prompt + task        │
              │  + tool definitions          │
              │  + substrate context summary │
              └──────────────────────────────┘
                              │
                              ▼
        ┌─────────────────────────────────────────┐
        │                                         │
        │  ┌─────────────────────────────────┐    │
        │  │ LLM step                        │    │
        │  │  → reasoning trace              │    │
        │  │  → tool call OR final response  │    │
        │  └─────────────────────────────────┘    │
        │              │                          │
        │     ┌────────┴────────┐                 │
        │     ▼                 ▼                 │
        │  [tool call]    [final response]        │
        │     │                 │                 │
        │     ▼                 ▼                 │
        │  Execute tool    EXIT loop              │
        │     │                                   │
        │     ▼                                   │
        │  Tool result → back into context        │
        │                                         │
        └─────────────────────────────────────────┘
                              │
                              ▼
              ┌──────────────────────────────┐
              │  Emit run report:            │
              │  - papers scanned: N         │
              │  - nodes impacted: M         │
              │  - proposals written: K      │
              │  - total cost: $X.XX         │
              │  - trace file: traces/<id>   │
              └──────────────────────────────┘
                              │
                              ▼
              ┌──────────────────────────────┐
              │  Human reviews proposals/    │
              │  Edits, accepts, rejects.    │
              │  Runs: maintenance apply     │
              └──────────────────────────────┘
```

The agent decides which tools to call in which order. The runtime enforces termination conditions (max iterations, cost cap, hard timeout).

---

## Tool Surface

Tools are first-class. Each tool has a stable signature, structured input/output, and is callable by the agent via the model's native tool-use protocol.

### Discovery Tools

| Tool | Input | Output |
|---|---|---|
| `search_arxiv` | `{categories: [str], since: date, until: date, max: int}` | `[{arxiv_id, title, abstract, authors, date, categories}]` |
| `search_openalex_new_works` | `{concept_ids: [str], since: date, max: int}` | `[{openalex_id, doi, title, abstract, authors, date, concepts}]` |
| `fetch_paper_metadata` | `{id: arxiv_id \| doi}` | `{title, abstract, authors, refs, openalex_concepts, ...}` |
| `fetch_paper_fulltext` | `{id: arxiv_id, max_pages: int}` | `{text: str, sections: [...], tables: [...]}` |

### Substrate Read Tools

| Tool | Input | Output |
|---|---|---|
| `list_substrate_nodes` | `{discipline: str, depth_range: [int, int]}` | `[{id, title, one_liner, last_updated}]` |
| `get_substrate_node` | `{node_id: str}` | full substrate node YAML |
| `get_node_neighbors` | `{node_id: str, edge_type: parent\|child\|related\|prereq}` | `[{id, title, one_liner}]` |
| `search_substrate` | `{query: str, top_k: int}` | `[{node_id, score, snippet}]` |

### Analysis Tools

| Tool | Input | Output |
|---|---|---|
| `compare_paper_to_node` | `{paper_text: str, node_id: str}` | `{relevance_score: 0-1, impacted_fields: [str], rationale: str}` |
| `assess_drift` | `{node_id: str, candidate_papers: [paper_id]}` | `{drift_score: 0-1, dimensions: {refs_outdated, contributors_missing, eras_obsolete, syllabus_stale}, evidence: [...]}` |

### Write Tools

| Tool | Input | Output |
|---|---|---|
| `propose_node_diff` | `{node_id: str, changes: {<field>: <new_value>}, rationale: str, evidence: [refs]}` | `{proposal_id: str, path: str}` |
| `propose_new_node` | `{candidate_id: str, parent: str, draft_node: <full node>, rationale: str}` | `{proposal_id: str, path: str}` |
| `flag_for_human` | `{node_id: str, concern: str, severity: low\|med\|high}` | `{flag_id: str}` |

### Meta Tools

| Tool | Input | Output |
|---|---|---|
| `record_observation` | `{kind: str, text: str}` | `{ok: true}` — appended to the agent's scratchpad, surfaces in run report |
| `request_termination` | `{reason: str, summary: str}` | (ends the loop cleanly) |

Tools never have side effects outside of `propose_*` and `flag_for_human` (which write to `proposals/`). The agent cannot modify the substrate directly. Human review + `maintenance apply` is the only path to substrate writes.

---

## System Prompt Skeleton

Stored as a versioned file at `prompts/maintenance-agent/v1.md`. See [`../substrate/node-schema.md`](../substrate/node-schema.md) for the substrate node structure referenced.

```markdown
# Role
You are the substrate maintenance agent. Your job is to keep substrate
nodes current as the field evolves.

# Task (this run)
Scan recent papers in {discipline} since {date}. For each, determine
whether any substrate node is meaningfully impacted. If yes, draft a
proposed update with evidence.

# Substrate context
{substrate_node_summaries}      ← ~50 node summaries, ~30k tokens

# Tools available
{tool_descriptions}

# Operating rules
- Search papers via search_arxiv and search_openalex_new_works.
- For each candidate paper, fetch metadata first; only fetch full text
  if abstract suggests substantive impact.
- Compare each candidate to substrate nodes via compare_paper_to_node.
- Threshold: only draft proposals when relevance_score ≥ 0.6 AND
  the paper introduces new content not already in the node.
- Every proposal must cite specific evidence (paper passage or new ref).
- Stay under cost cap ${cost_cap_usd}. If approaching, call
  request_termination with a summary.

# Output format
Use propose_node_diff or propose_new_node tools to write proposals.
Use record_observation for anything noteworthy that doesn't merit a
proposal. Use request_termination when done.
```

Prompts live in `prompts/<agent>/<version>.md`. Bumping the version is the unit of prompt change. See [`prompt-management.md`](prompt-management.md) (TBD).

---

## Observability and Tracing

Every agent run produces a structured trace, **non-negotiable** because the project-value is to learn agentic engineering by watching the agent.

### Trace File Format

`traces/maintenance/<run-id>.jsonl` — append-only JSONL, one event per line.

```jsonl
{"t": 0.0,   "event": "run_start",       "run_id": "...", "config": {...}, "system_prompt_hash": "..."}
{"t": 0.5,   "event": "llm_step",        "step": 1, "input_tokens": 28430, "output_tokens": 412, "reasoning": "...", "tool_call": {"name": "search_arxiv", "input": {...}}}
{"t": 1.8,   "event": "tool_result",     "step": 1, "tool": "search_arxiv", "output": {...}, "duration_ms": 1300}
{"t": 1.9,   "event": "llm_step",        "step": 2, ...}
{"t": 5.2,   "event": "tool_result",     "step": 2, ...}
{"t": 12.4,  "event": "proposal_written","proposal_id": "...", "node_id": "...", "path": "..."}
{"t": 47.1,  "event": "cost_checkpoint", "spent_usd": 1.42, "cap_usd": 5.00}
{"t": 89.6,  "event": "run_end",         "status": "complete", "total_cost_usd": 3.81, "proposals": 4, "papers_scanned": 27}
```

### Live Trace Viewer (Minimum)

`learning-fleet trace tail <run-id>` — streams the trace as it happens, with reasoning + tool calls + results inline. CLI-first; no web UI in pilot.

### Replay

`learning-fleet trace replay <run-id>` — rerun the agent using captured tool results (offline, deterministic, no real LLM cost). Used for debugging prompt or tool-handler changes against historical inputs.

---

## Eval Harness

The agent's behavior must be measurable. Without evals, prompt changes are vibes.

### Golden Run Set

`evals/maintenance/golden/<scenario-id>/` — each scenario contains:
- `input.yaml` — the agent invocation parameters
- `fixtures/` — captured tool responses (arXiv search results, paper metadata, etc.)
- `expected.yaml` — expected proposals (node IDs + impact dimensions; not exact text)
- `notes.md` — what this scenario tests

Starter scenarios:
- **Drift hit:** A real-world paper that should clearly trigger a proposal on `rag-and-retrieval`. Expects ≥1 proposal on that node.
- **Drift miss:** A paper unrelated to AI engineering. Expects 0 proposals.
- **Multi-node impact:** A paper that touches RAG, evals, and safety. Expects proposals on all three.
- **Borderline:** A paper slightly relevant but not enough. Expects no proposal but a `record_observation` flagging it.
- **Budget exhaustion:** Force budget to $0.50. Expects clean termination via `request_termination`, not crash.

### Eval Run

```bash
learning-fleet eval maintenance --suite golden
```

Replays each scenario, compares output against expected, prints pass/fail summary. Used before merging any prompt-version or tool change.

---

## Cost Governance

- **Per-invocation cap**: `cost_cap_usd` from seam config or CLI flag.
- **Tracked in trace**: every LLM call adds to `spent_usd`; tool calls themselves are free (no model cost).
- **Soft warning at 70% of cap**: agent receives a tool result reminder it's approaching budget.
- **Hard stop at 100%**: runtime injects a `request_termination` and writes whatever proposals are pending.
- **Per-day cap (planned, post-pilot)**: aggregate cap across all runs in a day.

---

## Failure Modes and Recovery

| Failure | Detection | Recovery |
|---|---|---|
| Tool returns malformed response | Schema validation per tool output | Tool wrapper retries once; if still bad, returns error to agent; agent decides what to do |
| LLM returns invalid tool call | Pre-execution validation | Inject error message back to agent; up to 3 retries; then `request_termination` with `error` status |
| Agent makes no progress (no tool calls for 2 steps) | Step counter | Inject "you must call a tool or terminate" reminder; if still no progress, force terminate |
| Cost cap hit | Per-step accounting | Inject `request_termination` |
| Hard timeout (10 min default) | Wall clock | Kill agent, write partial run report, preserve trace |
| Schema-invalid proposal output | Validation before write | Quarantine to `proposals/quarantine/<run-id>/`, flag in run report |
| arXiv / OpenAlex API down | Tool wrapper catches | Return error to agent; agent can try other source |

All failures preserve the trace. Nothing is silent.

---

## Pilot Build Sequence for the Maintenance Agent

1. **Tool implementations first.** Each tool gets a function with stubbed responses, returns realistic fixture data. The agent can be tested end-to-end before any real API calls.
2. **Local LLM runner.** A thin wrapper around the model's tool-use API (Anthropic's tool-use, OpenAI's function calling, etc.) with structured outputs.
3. **Trace logger.** JSONL append. Wire it into every LLM call and every tool execution.
4. **Eval harness.** Build 5 golden scenarios. Run them with stubbed tools first to validate the agent loop without real cost.
5. **Real tool implementations.** Swap stubs for arXiv API, OpenAlex API, etc.
6. **First real run on AI engineering substrate.** Watch it carefully. Refine prompts and tools based on what you see.
7. **Iterate to passing golden evals.** Don't promote prompt v1 → v2 until golden evals pass.

This sequence makes the agent buildable as **observable software**, not a black box.

---

## Why This Build Is Worth the Pilot Scope

The user-stated meta-goal is to *get good at agentic engineering*. That requires:

- Building a real tool-using agent (not single-shot LLM calls)
- Seeing it succeed and fail in instrumented detail
- Iterating on prompts and tools with eval-gated changes
- Operating it under real cost constraints

The substrate maintenance agent is the right vehicle: it's bounded (one task, one trigger), valuable (substrate freshness is the system's strategic edge), and bidirectionally tied to the rest of the system (it reads substrate, writes proposals, learner-OS consumes the refreshed substrate). Skill in agent design transfers directly to substrate-authoring agents (next), tutor agents (v2), and the eventual multi-agent fleet.

See [`../principles.md`](../principles.md) for the broader meta-goals this serves.
