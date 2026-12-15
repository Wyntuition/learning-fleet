---
type: index
title: AI Engineering Primer Library
status: review
written: 2026-05-06
reviews: []
---
# AI Engineering Primer Library

A comprehensive reference for building production AI agent systems. Thirteen primers covering the full discipline — from the runtime that wraps a model to the evals that tell you if it's working.

Written April 2026. Each primer is opinionated, practical, and focused on engineering decisions rather than academic theory.

For the curriculum methodology and the automation plan behind this library, see:
- [Engineering Learning Library](../../README.md)
- [Learning Strategy: Engineering Primer Libraries](../../LEARNING-STRATEGY.md)
- [PRD: Learning Agent Fleet](../../prd-learning-agent-fleet.md)

---

## How to Read This

The primers are self-contained but cross-referenced. Start wherever your current problem is. If you're building from scratch, the suggested reading order follows the layers of the stack from bottom to top.

---

## Table of Contents

### The Agent Runtime

| # | Primer | What It Covers |
|---|--------|----------------|
| 1 | [Agentic Harness Engineering](agentic-harness-engineering.md) | Orchestration, tool integration, verification, safety boundaries, instruction systems. The runtime that wraps a model and turns it into a product. |
| 2 | [Context and Prompt Engineering](context-and-prompt-engineering.md) | System prompt architecture, instruction design, few-shot, chain-of-thought, structured generation, prompt versioning. Everything the model sees before it writes a token. |
| 3 | [Model Selection and Routing](model-selection-and-routing.md) | The 2026 model landscape, cost models, routing architectures, fallback chains, prompt caching, reasoning models vs standard, local vs cloud. |

### Knowledge and Retrieval

| # | Primer | What It Covers |
|---|--------|----------------|
| 4 | [Agentic Memory Systems](agentic-memory-systems.md) | Tiered memory (working, episodic, semantic, procedural), knowledge graphs, context graphs, storage options for local-first agents. |
| 5 | [Embeddings Engineering](embeddings-engineering.md) | Embedding models, Matryoshka representations, similarity metrics, HNSW indexing, vector databases, production concerns. |
| 6 | [RAG and Retrieval](rag-and-retrieval.md) | Chunking, hybrid search, reranking, Graph-RAG, agentic RAG, evaluation with RAGAS, production indexing. |

### Quality and Safety

| # | Primer | What It Covers |
|---|--------|----------------|
| 7 | [Evaluation and Testing](evaluation-and-testing.md) | Eval taxonomy, automated metrics, LLM-as-judge, benchmarks, regression gates, red teaming, production evals. |
| 8 | [Safety, Guardrails, and Governance](safety-guardrails-and-governance.md) | Prompt injection, OWASP/MAESTRO threat models, output filtering, action gating, NIST AI RMF, EU AI Act, audit trails. |
| 9 | [Observability and LLMOps](observability-and-llmops.md) | Tracing, cost management, behavioral drift detection, CI/CD for prompts, the feedback flywheel from production to evals. |

### Scaling and Specialization

| # | Primer | What It Covers |
|---|--------|----------------|
| 10 | [Agent Swarms and Fleets](agent-swarms-and-fleets.md) | Multi-agent architectures, orchestration patterns, MCP/A2A/AG-UI protocols, frameworks, failure modes, fleet operations. |
| 11 | [Fine-Tuning and Training](fine-tuning-and-training.md) | When to fine-tune vs prompt, SFT/DPO/GRPO, LoRA/QLoRA, data preparation, distillation, deployment of fine-tuned models. |
| 12 | [Computer Use and Browser Agents](computer-use-and-browser-agents.md) | Vision vs DOM approaches, browser automation, reliability challenges, security, hybrid API+GUI agents. |
| 13 | [Multi-Agent UX: Roles, Review and Patterns](multi-agent-ux.md) | The critic role, fresh-context and read-only reviewers, cross-model checks, patterns per kind of work, and where the person sits. |

---

## Hands-On Labs

Every primer now has a local-machine supplement under `labs/`. Read the primer for the mental model, then run the lab to make the ideas concrete.

| Primer | Lab |
|--------|-----|
| [Agentic Harness Engineering](agentic-harness-engineering.md) | [Harness Engineering Lab](labs/harness-engineering-lab.md) |
| [Context and Prompt Engineering](context-and-prompt-engineering.md) | [Context and Prompt Lab](labs/context-and-prompt-lab.md) |
| [Model Selection and Routing](model-selection-and-routing.md) | [Model Selection Lab](labs/model-selection-lab.md) |
| [Agentic Memory Systems](agentic-memory-systems.md) | [Memory Systems Lab](labs/memory-systems-lab.md) |
| [Embeddings Engineering](embeddings-engineering.md) | [Embeddings Lab](labs/embeddings-lab.md) |
| [RAG and Retrieval](rag-and-retrieval.md) | [RAG and Retrieval Lab](labs/rag-and-retrieval-lab.md) |
| [Evaluation and Testing](evaluation-and-testing.md) | [Evaluation and Testing Lab](labs/evaluation-and-testing-lab.md) |
| [Safety, Guardrails, and Governance](safety-guardrails-and-governance.md) | [Safety and Guardrails Lab](labs/safety-guardrails-lab.md) |
| [Observability and LLMOps](observability-and-llmops.md) | [Observability Lab](labs/observability-lab.md) |
| [Agent Swarms and Fleets](agent-swarms-and-fleets.md) | [Agent Swarms Lab](labs/agent-swarms-lab.md) |
| [Fine-Tuning and Training](fine-tuning-and-training.md) | [Fine-Tuning Lab](labs/fine-tuning-lab.md) |
| [Computer Use and Browser Agents](computer-use-and-browser-agents.md) | [Computer Use Lab](labs/computer-use-lab.md) |

---

## Decision Records

Use `decisions/` for durable architecture choices that sit on top of the primers.

- [Visible Agent Harness](decisions/visible-agent-harness.md) — adopt an observability-first harness contract for `learning-fleet` and use it to judge candidate runtimes.
- [Portfolio Analysis Harness](decisions/portfolio-analysis-harness.md) — adapt the visible harness contract to stock and portfolio analysis with deterministic finance systems as the source of truth.
- [DevOps and Cloud Ops Harness](decisions/devops-cloud-ops-harness.md) — adapt the visible harness contract to infrastructure investigation and change workflows with strict approval and verification boundaries.

---

## Design Notes

Use these for architecture walkthroughs, design-session material, and implementation-oriented runtime notes that are more concrete than the primers but less final than decision records.

- [Agentic Harness System Design Session](agentic-harness-system-design-session.md) — facilitator-friendly walkthrough of a fleet-first visible harness with runtime states, event model, policy flow, replay, and protocol boundaries.
- [Cloud Ops Runtime Architecture](cloud-ops-runtime-architecture.md) — practical runtime stack for a domain-expert Cloud Ops agent system, including policy, approvals, memory, verifier, and tool gateway boundaries.
- [Portfolio Analysis Runtime Architecture](portfolio-analysis-runtime-architecture.md) — practical runtime stack for a domain-expert stock and portfolio analysis fleet, including evidence enforcement, recommendation scope, deterministic finance truth, and verifier design.
- [Customization for Domains](customization-for-domains.md) — why most domains need a customized shared harness (tools, policy, prompts, evals) rather than a separate runtime, and when a separate one is justified.
- [Cutting-Edge Players](cutting-edge-players.md) — the 2026 shortlist of agent frameworks and runtime stacks worth watching, and what each is good for.

The [Agentic Harness Engineering talk-through deck](agentic-harness-ops-primer.md) condenses primer 1 into slides for presenting it.

---

## Dependency Map

Primers reference each other where concepts overlap. This map shows the strongest connections.

```
                    ┌─────────────────────┐
                    │   Harness (1)       │
                    │   The runtime       │
                    └──┬──────┬───────┬───┘
                       │      │       │
              ┌────────▼──┐ ┌─▼─────┐ │
              │Context (2)│ │Model  │ │
              │& Prompt   │ │Select │ │
              └─────┬─────┘ │& Route│ │
                    │       │  (3)  │ │
                    │       └───┬───┘ │
         ┌──────────▼───────────▼─────▼──────┐
         │       Knowledge & Retrieval        │
         │  Memory (4) ◄─► Embeddings (5)     │
         │       ▲              ▲              │
         │       └──── RAG (6) ─┘              │
         └────────────────┬───────────────────┘
                          │
         ┌────────────────▼───────────────────┐
         │         Quality & Safety            │
         │  Evals (7) ── Safety (8)            │
         │       └──── Observability (9) ──┘   │
         └────────────────┬───────────────────┘
                          │
         ┌────────────────▼───────────────────┐
         │       Scaling & Specialization      │
         │  Swarms (10)  Fine-Tune (11)        │
         │         Computer Use (12)           │
         └────────────────────────────────────┘
```

---

## Quick Reference: When to Read What

| You want to... | Start with |
|----------------|------------|
| Build an agent from scratch | Harness (1) → Context (2) → Model (3) |
| Add memory to an existing agent | Memory (4) → Embeddings (5) |
| Connect an agent to a knowledge base | RAG (6) → Embeddings (5) → Memory (4) |
| Ship with confidence | Evals (7) → Observability (9) |
| Secure an agent for production | Safety (8) → Evals (7) |
| Reduce costs | Model (3) → Fine-Tune (11) → Embeddings (5) |
| Coordinate multiple agents | Swarms (10) → Harness (1) |
| Add an independent reviewer or design the human side | Multi-Agent UX (13) → Evals (7) |
| Automate GUI workflows | Computer Use (12) → Safety (8) |
| Understand the full stack | Read 1 through 13 in order |
