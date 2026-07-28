# Seam Configuration

Every LLM seam (see [`llm-seams.md`](llm-seams.md)) is **configurable per job**. This document specifies the configuration system: where it lives, what defaults are used, how to override per invocation, and the operational discipline around it.

The principle: **be deliberate about every LLM call.** Defaults reflect the verdict map (necessary → on, valuable → mostly on, "valuable but noisy" → off). Anything off-by-default is an opt-in.

---

## Configuration File

```
config/
├── seams.yaml                      ← global default config (committed)
├── seams.local.yaml                ← user-local overrides (gitignored)
└── jobs/
    ├── deep-author.yaml            ← named job preset, opts into more seams
    ├── light-refresh.yaml          ← named job preset for fast refreshes
    └── ...
```

**Resolution order (later overrides earlier):**

1. `config/seams.yaml` — the committed defaults
2. `config/seams.local.yaml` — your machine-local opt-ins
3. `config/jobs/<job-name>.yaml` — named preset for this invocation
4. CLI flags — `--seam <id>=true|false`, `--model <id>`, etc.

A given LLM call resolves its config by walking this stack, last-writer-wins.

---

## Seam Entry Schema

Each entry in `seams.yaml`:

```yaml
seams:
  <category>.<seam_name>:
    enabled: true | false           # default behavior
    model: default | cheap | reasoning | <explicit-id>
    review_required: true | false   # human gate before write
    schedule: null | hourly | daily | weekly | monthly  # for scheduled seams
    max_iterations: 1 | <n>         # for iterative/agentic seams
    cost_cap_usd: null | <n>        # hard stop per invocation
    notes: "free text"
```

`enabled: false` means **the seam is wired up but not invoked**. The code path exists; the LLM call is short-circuited. To turn it on, override in `seams.local.yaml`, in a job preset, or via CLI.

---

## Default Configuration

Reflects the verdict map plus explicit user overrides. The defaults below match `docs/architecture/llm-seams.md`.

```yaml
# config/seams.yaml
schema_version: "1.0"

models:
  default: "claude-3.7-opus"        # long context + structured outputs
  cheap: "claude-3.5-haiku"         # high-volume / low-stakes seams
  reasoning: "o4"                   # complex multi-step inference

seams:

  # ──────────── Substrate Authoring ────────────
  authoring.factual_fields:                # #1 — Valuable
    enabled: true
    model: default
    review_required: true

  authoring.canonical_refs:                # #2 — Valuable
    enabled: true
    model: default
    review_required: true

  authoring.surface_text:                  # #3 — Valuable
    enabled: true
    model: default
    review_required: true

  authoring.prerequisites:                 # #4 — Necessary
    enabled: true
    model: default
    review_required: true

  authoring.outcomes:                      # #5 — Valuable
    enabled: true
    model: default
    review_required: true

  authoring.syllabus:                      # #6 — Valuable
    enabled: true
    model: default
    review_required: true

  authoring.related_links:                 # #7 — Valuable, DEFAULT OFF
    enabled: false
    model: default
    notes: "Embedding-based cross-linking. Opt-in to avoid noisy related edges."

  authoring.duplicate_detection:           # #8 — Valuable, DEFAULT OFF
    enabled: false
    model: default
    notes: "Embedding similarity over node summaries. Opt-in for periodic substrate hygiene."

  authoring.quality_review:                # #9 — Necessary at scale, DEFAULT OFF
    enabled: false
    model: default
    notes: "LLM-as-judge against rubric. Enable when scaling beyond personal review."

  authoring.shelf_curation:                # #10 — Valuable
    enabled: true
    model: default
    review_required: true

  # ──────────── Substrate Maintenance ────────────
  maintenance.drift_detection:             # #11 — Necessary
    enabled: true
    model: default
    schedule: weekly
    cost_cap_usd: 5.00
    notes: "Reads new papers in active disciplines, flags impacted nodes."

  maintenance.refresh_proposal:            # #12 — Necessary
    enabled: true
    model: default
    review_required: true
    cost_cap_usd: 2.00
    notes: "Drafts diff against current node when drift is detected."

  maintenance.crosswalk_drift:             # #13 — mostly deterministic
    enabled: true
    model: cheap
    schedule: monthly
    notes: "Diff against ISCED/OpenAlex/Wikidata; LLM only resolves ambiguous mappings."

  maintenance.multi_source_synthesis:      # #14 — Necessary, deferred
    enabled: false
    model: default
    notes: "Enable once multiple new papers per node accumulate; v3 capability."

  # ──────────── Learner OS ────────────
  learner.goal_interpretation:             # #15 — Necessary
    enabled: true
    model: default

  learner.conversational_assessment:       # #16 — Necessary, opt-in surface
    enabled: false
    model: default
    notes: "Alternative to questionnaire. Enable when conversation surface ships."

  learner.explain_back:                    # #17 — Necessary, opt-in surface
    enabled: false
    model: default
    notes: "Per-node mastery check. Enable when assessment surface ships."

  learner.repo_scan:                       # #18 — Necessary, opt-in
    enabled: false
    model: default
    notes: "Optional artifact scan. Opt-in per learner."

  learner.jd_parsing:                      # #19 — Necessary, opt-in
    enabled: false
    model: default
    notes: "Job-spec gap analysis. Opt-in per use."

  learner.personalized_artifact:           # #20 — Necessary, opt-in per request
    enabled: false
    model: default
    notes: "On-demand custom primer/lab generation."

  learner.tutor_agent:                     # #21 — Necessary, requires tutor surface
    enabled: false
    model: default
    notes: "Conversational Q&A grounded in substrate. Not in pilot."

  learner.feedback_synthesis:              # #22 — Valuable
    enabled: false
    model: default
    schedule: monthly
    notes: "Pattern-match across plan ratings. Enable after pilot accumulates feedback."

  # ──────────── Plan Generator ────────────
  plan.goal_interpretation:                # #23 — Necessary
    enabled: true
    model: default

  plan.route_compute:                      # #24 — Deterministic
    enabled: true                          # always on; not an LLM call

  plan.render:                             # #25 — Valuable
    enabled: true
    model: default

  plan.adaptive_replan:                    # #26 — Necessary, deferred
    enabled: false
    model: default
    notes: "Mid-stream replan when learner says 'skip this'. Pilot v2."

  # ──────────── Visualization ────────────
  viz.section_labels:                      # #27 — Valuable, DEFAULT OFF
    enabled: false
    model: cheap
    notes: "LLM-suggested section labels. Opt-in."

  viz.hover_cards:                         # #28 — Valuable, DEFAULT OFF
    enabled: false
    model: cheap
    notes: "Per-learner personalized hover blurbs. Opt-in."
```

---

## Default-Off Seams (Summary)

These are explicitly off-by-default. Two reasons categories:

### Off because nice-to-have / noisy if always on

| Seam | Why off |
|---|---|
| `authoring.related_links` (#7) | Embedding-based cross-linking can produce noisy `related` edges. Opt-in for periodic enrichment. |
| `authoring.duplicate_detection` (#8) | Periodic hygiene job, not per-node. |
| `authoring.quality_review` (#9) | LLM-as-judge is overhead until you scale beyond personal review. |
| `viz.section_labels` (#27) | Visualization seam; defer until bookshelf renderer ships. |
| `viz.hover_cards` (#28) | Visualization seam; defer until bookshelf renderer ships. |

### Off because feature-gated (capability not yet wired)

| Seam | Why off |
|---|---|
| `maintenance.multi_source_synthesis` (#14) | Enable when multiple new papers per node accumulate. |
| `learner.conversational_assessment` (#16) | Requires conversation surface. |
| `learner.explain_back` (#17) | Requires assessment surface. |
| `learner.repo_scan` (#18) | Optional per-learner; opt-in only. |
| `learner.jd_parsing` (#19) | Per-use feature. |
| `learner.personalized_artifact` (#20) | Per-request generation. |
| `learner.tutor_agent` (#21) | Requires tutor Q&A surface. Not in pilot. |
| `learner.feedback_synthesis` (#22) | Enable after pilot accumulates feedback data. |
| `plan.adaptive_replan` (#26) | Pilot v2 capability. |

---

## Job Presets

Common patterns get named presets in `config/jobs/`. CLI invokes them by name.

### Example: `config/jobs/deep-author.yaml`

Heavy authoring run that opts into more seams.

```yaml
# config/jobs/deep-author.yaml
description: "Author a node with all assists and quality review"
extends: ../seams.yaml
overrides:
  authoring.related_links:
    enabled: true
  authoring.quality_review:
    enabled: true
    model: reasoning
```

### Example: `config/jobs/light-refresh.yaml`

Fast refresh of an existing node.

```yaml
# config/jobs/light-refresh.yaml
description: "Refresh refs and aliases only; cheap model"
extends: ../seams.yaml
overrides:
  authoring.factual_fields:
    model: cheap
  authoring.canonical_refs:
    model: cheap
  authoring.prerequisites:
    enabled: false
  authoring.syllabus:
    enabled: false
```

### Invocation

```bash
# Use defaults
learning-fleet author-node ai-engineering.rag-and-retrieval.chunking-strategies

# Use a preset
learning-fleet author-node ... --job deep-author

# One-off override
learning-fleet author-node ... --seam authoring.quality_review=true --model reasoning
```

---

## Operating Discipline

For every enabled LLM seam, the runtime must:

1. **Log** the prompt, model, token counts, cost, and field group (per ADR 0003 instrumentation).
2. **Validate** output against the relevant schema before persisting.
3. **Gate** writes through human review when `review_required: true`.
4. **Respect cost caps** — abort the seam if `cost_cap_usd` would be exceeded.
5. **Honor schedules** — scheduled seams run via cron / systemd timer / equivalent; the runtime never invokes scheduled seams ad hoc unless explicitly forced.

Disabled seams are short-circuits: the code path exists, but invocation returns a no-op result with `skipped: true` in the log.

---

## Why Configurable, Not Hardcoded

Three reasons:

1. **Cost control.** Different jobs warrant different LLM spend. Bootstrapping the substrate is heavy; weekly maintenance is light. One config dial covers both.
2. **Iteration speed.** Toggling a seam off lets you skip a slow step during development without removing the code path.
3. **Per-discipline tuning.** Some disciplines (medicine) need MeSH crosswalks; others don't. Some disciplines need quality review; AI engineering primers from your hand probably don't. Per-discipline preset overrides become straightforward.

---

## Future Additions

- Per-discipline overrides (e.g., `config/disciplines/medicine.yaml`)
- Per-learner overrides for learner-OS seams
- Eval-gated rollouts (a prompt change must pass golden eval before being used by `enabled: true` seams)
- Cost budget per period (monthly cap across all seams)
- Live observability dashboard for seam invocations
