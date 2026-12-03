---
type: design-note
title: Customization for Domains
status: review
written: 2026-05-06
reviews: []
---
# Customization for Domains

You probably do **not** want a completely separate harness for every domain.

What you want is:

- one **core runtime/harness**
- plus **domain packs** or **workflow packs**

## Do You Need Many Harnesses?
Usually no. A good architecture is:

- `Core harness/runtime`
  - run lifecycle
  - state machine
  - event log
  - replay
  - approvals
  - verifier pipeline
  - budgeting
  - memory/artifact handling
- `Domain layer`
  - specialist roster
  - tool/MCP bindings
  - routing rules
  - policy tiers
  - schemas
  - verification rules
  - evaluation suite
  - output contracts

So the customization per domain should mostly live in:
- prompts/instructions
- tool boundaries
- output schemas
- verifier checks
- policy engine rules
- memory strategy
- evals

Not in a fully different runtime.

A useful analogy is:
- one Kubernetes control plane
- many CRDs/controllers/workloads for different domains

Or:
- one operating system
- many apps, drivers, and permission policies

### When a separate harness does make sense
A separate harness can make sense if a domain changes the runtime itself, for example:
- totally different approval model
- radically different memory consistency needs
- hard real-time or very low-latency constraints
- special replay/compliance requirements
- different execution substrate, like browser agents vs code agents vs voice agents

So for most teams:
- one core harness
- several domain-specialized harness profiles

That is more likely than “a brand new harness for finance, another for DevOps, another for legal.”

## How Domain Customization Usually Happens
The cutting-edge pattern is not “duplicate the runtime.” It is more like:

- `Domain policies`
  - what is allowed, blocked, approval-required
- `Domain specialists`
  - finance/news/risk/compliance
  - DevOps/observability/change-planning/execution
- `Domain contracts`
  - input/output schemas
  - evidence requirements
- `Domain memory`
  - what gets persisted
  - what gets summarized
  - temporal consistency rules
- `Domain verifier`
  - how completion is judged
- `Domain eval suite`
  - what “good” means in that workflow

That is where the workflow customization lives.

## Protocols And External Verification
Domain customization should also declare:

- `Protocol boundaries`
  - which integrations are `MCP` tools
  - whether any remote specialists need `A2A`
  - how user-facing consumers receive progress events
- `External verification`
  - what deterministic systems must validate outputs before completion
  - which checks are advisory versus blocking

Examples:
- a finance domain pack may use `MCP` for data providers, keep specialists inside one runtime, and require external deterministic checks for portfolio metrics and mandate rules
- a Cloud Ops domain pack may use `MCP` or direct adapters for infrastructure systems, use `A2A` only if remote agent services are real organizational boundaries, and require external deterministic verification from deployment controllers, policy engines, and observability systems

This is important because domain expertise is not only about better prompts. It is also about:
- choosing the right protocol boundary
- deciding what evidence must come from deterministic systems
- defining what the verifier can approve without external proof
