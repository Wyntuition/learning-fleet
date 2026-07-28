# Plan: Learning Management System

## Overview

The learning-management system is a later component that sits on top of the knowledge libraries produced by the Learning Agent Fleet. The library-generation system creates durable, structured markdown artifacts. The learning-management system uses those artifacts to help a person or team decide what to study, track progress, practice, review, and retain knowledge over time.

This is intentionally not part of the first implementation. The first step is to build high-quality libraries that can accumulate before the learner is ready to use them.

---

## Product Boundary

### Consumes From The Library System

- Primers, summaries, briefs, decisions, playbooks, runbooks, labs, glossaries, and comparison matrices
- Discipline indexes and dependency maps
- Metadata such as tags, prerequisites, source recency, related topics, and declared learning outcomes
- Library health reports, stale-document flags, and known topic gaps

### Owns In The Learning System

- Learner profiles
- Self-assessments and questionnaires
- Reading, practice, review, and skip history
- Personalized recommendations
- Spaced review and retention workflows
- Quizzes, applied exercises, and "explain it back" checks
- Individual or team progress snapshots

### Does Not Own

- Researching and writing source library documents
- Maintaining canonical topic indexes
- Updating stale primers or briefs
- Replacing human judgment about expertise
- Formal certification or grading

---

## User Jobs

1. **"Help me decide what to learn next."**
   The system compares my goal and current state against the library's topic map and recommends a path.

2. **"Help me remember what I already learned."**
   The system tracks what I read, practiced, reviewed, and need to revisit.

3. **"Help me turn reading into ability."**
   The system routes me from primers into labs, exercises, playbooks, and decision scenarios.

4. **"Help a team see its knowledge gaps."**
   The system combines self-assessment and optional repo/docs evidence into a team-level snapshot.

---

## Initial Scope

### In Scope

- Local filesystem learner-state storage
- One profile per person or team
- A baseline questionnaire
- Explicit tracking of read, practiced, reviewed, retained, skipped, and deferred topics
- Recency tracking so stale knowledge is different from fresh knowledge
- Confidence tracking based on self-assessment and observed artifacts
- Recommendation generation from learner state plus library metadata
- Simple progress outputs:
  - current-state snapshot
  - topic heatmap or status table
  - recommended learning path
  - follow-up questions when confidence is low

### Out Of Scope

- Rich web UI
- Multi-user collaboration workflows
- Deep psychometric assessment
- Automatic grading of expertise without user review
- Invasive scanning of systems beyond files the user explicitly provides
- Production analytics or hosted account state

---

## Suggested Directory Shape

```text
library/
├── learners/
│   ├── people/
│   │   └── alice/
│   │       ├── profile.yaml
│   │       ├── questionnaire-2026-04-03.md
│   │       ├── current-state.md
│   │       ├── history.md
│   │       └── recommendations.md
│   └── teams/
│       └── platform-team/
│           ├── profile.yaml
│           ├── questionnaire-2026-04-03.md
│           ├── repo-scan.md
│           ├── docs-scan.md
│           ├── current-state.md
│           ├── history.md
│           └── recommendations.md
```

---

## Suggested Profile Schema

```yaml
id: "platform-team"
kind: "team"
updated_at: "2026-04-03"
goals:
  - "Build production AI agent systems"
  - "Improve eval and safety maturity"
preferences:
  depth: "working_knowledge"
  format: ["primers", "labs", "playbooks"]
  weekly_time_budget_hours: 3
topics:
  evaluation-and-testing:
    familiarity: 2
    confidence: "medium"
    evidence: ["questionnaire", "repo_scan"]
    last_read: "2026-03-28"
    last_practiced: null
    status: "developing"
  safety-guardrails-and-governance:
    familiarity: 1
    confidence: "low"
    evidence: ["questionnaire"]
    last_read: null
    last_practiced: null
    status: "gap"
recommended_next:
  - id: "evaluation-and-testing-lab"
    reason: "Primer familiarity exists, but no practice evidence yet."
  - id: "safety-guardrails-and-governance"
    reason: "High-priority topic gap for the stated goal."
```

---

## Recommendation Inputs

- **Questionnaire:** the fastest way to get a first baseline
- **Library metadata:** prerequisites, outcomes, artifact type, tags, and related topics
- **Reading and practice history:** what the learner actually touched
- **Repo scan:** optional evidence from tests, prompts, eval configs, tracing, retrieval code, safety checks, CI, and docs
- **Docs scan:** optional evidence from team terminology, standards, and existing knowledge artifacts
- **Recent developments:** optional signal that a topic should be revisited

Repo and docs scans should be treated as evidence, not truth. A repository can contain code the team does not understand well, and a questionnaire can overstate confidence. The system should combine signals and surface uncertainty explicitly.

---

## Success Metrics

| Metric | Target |
|--------|--------|
| Recommendation usefulness | > 4/5 user rating |
| Baseline setup time | < 15 minutes |
| Recommended path completion | > 60% for first path |
| Lab/practice conversion | > 40% of recommended primers lead to a practice artifact |
| Revisit accuracy | Users agree stale topics were worth revisiting > 70% of the time |

---

## Dependency On Library System

The learning-management system should wait until the library system has:

- Stable document IDs
- Artifact types
- Tags and disciplines
- Prerequisite fields
- Related-topic fields
- Declared reading outcomes
- Generated discipline indexes
- At least one complete library with primers and supporting artifacts

Without those, recommendations will rely too much on ad hoc text search and too little on intentional curriculum structure.
