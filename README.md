# Engineering Learning Library

This directory contains both the **curriculum** and the **meta-docs** that explain how the curriculum was created, maintained, and automated.

Use it in two ways:
- If you want to **learn AI engineering**, start with the curriculum index: [AI Engineering Primer Library](agent-systems/README.md)
- If you want to **extend or automate the library**, read the meta-docs below

---

## Start Here

### Curriculum

- [AI Engineering Primer Library](agent-systems/README.md)
  This is the main table of contents for the 12-topic AI engineering curriculum and its hands-on labs.

### Meta Docs

- [Learning Strategy: Engineering Primer Libraries](LEARNING-STRATEGY.md)
  The methodology for generating, reviewing, and maintaining a primer library.
- [Learning Strategy Lab](learning-strategy-lab.md)
  A local-machine walkthrough for reproducing a small primer library from scratch.
- [PRD: Learning Agent Fleet](prd-learning-agent-fleet.md)
  Product requirements for an agent fleet that can build and maintain libraries like this.
- [Learning Agent Fleet Lab](prd-learning-agent-fleet-lab.md)
  A local-machine walkthrough for a tiny harness and mini fleet.

---

## Suggested Reading Order

- For readers: `agent-systems/README.md` -> pick a topic track -> run the matching lab
- For maintainers: `LEARNING-STRATEGY.md` -> `prd-learning-agent-fleet.md` -> `agent-systems/README.md`
- For builders: `prd-learning-agent-fleet.md` -> `prd-learning-agent-fleet-lab.md` -> `LEARNING-STRATEGY.md`

---

## Directory Guide

- `agent-systems/`
  The AI engineering curriculum itself: primers plus topic labs.
- `LEARNING-STRATEGY.md`
  The canonical artifact taxonomy and content-generation workflow.
- `prd-learning-agent-fleet.md`
  The system design for automating this learning workflow.

Markdown files are the current source of truth. Anything more structured or indexed should be derived from these files, not replace them.
