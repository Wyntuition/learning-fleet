---
type: index
title: Science Library
status: review
written: 2026-11-25
reviews: []
---
# Science Library

A conceptual tour of the main areas of natural science, for understanding how the world works. It assumes high-school science and favors core ideas, evidence, and common misconceptions over calculation.

Each topic is a **concept primer**: the big ideas, how we know them, what people commonly get wrong, and what is still open. Run `bun run learn -- schema concept-primer` for the structure every primer follows.

Start the path with `bun run learn -- goal set understand-the-world`. Each primer ends with **Check Your Understanding** questions. Take them with `bun run learn -- quiz` after reading (and optionally with `--pretest` before). Then `bun run learn -- review` brings each topic back at growing intervals until it sticks.

---

## Topics

### Tier 1 · Foundations

| # | Primer | What it covers |
|---|--------|----------------|
| 1 | [How Science Works](how-science-works.md) | Evidence, models, uncertainty, causation, statistics, replication, and consensus — the toolkit for judging every other claim. |
| 2 | [Motion, Forces, and Energy](motion-forces-and-energy.md) | Newton's laws, gravity, momentum, energy and its conservation, symmetry, chaos, and where Newton breaks down. |

### Tier 2 · The Physical World

| # | Primer | What it covers |
|---|--------|----------------|
| 3 | [Electromagnetism and Light](electromagnetism-and-light.md) | Charge, fields, magnetism, induction, Maxwell's synthesis, the spectrum, and how light behaves. |
| 4 | [Thermodynamics and Entropy](thermodynamics-and-entropy.md) | Heat, temperature, the laws of thermodynamics, entropy as counting arrangements, engines, and the arrow of time. |
| 5 | [Relativity: Space, Time, and Gravity](relativity.md) | The fixed speed of light, time dilation, E = mc², gravity as curved spacetime, and the tests that confirm it. |
| 6 | [The Quantum World](quantum-physics.md) | Quanta, wave-particle behavior, uncertainty, superposition, entanglement, and how quantum rules build atoms. |
| 7 | [Atoms, Bonds, and Reactions](chemistry.md) | The periodic table, bonding, molecular shape, what drives reactions, rates, equilibrium, acids and redox. |

### Tier 3 · The Living World

| # | Primer | What it covers |
|---|--------|----------------|
| 8 | [Cells and the Molecules of Life](cells-and-molecules.md) | Cells, the molecules of life, membranes, DNA to protein, energy, and cell division. |
| 9 | [Genetics and Evolution](genetics-and-evolution.md) | Mendel, alleles, mutation, natural selection, drift, new species, and the evidence. |
| 10 | [Ecology and Ecosystems](ecology.md) | Food webs, the 10% rule, nutrient cycles, populations, keystone species, biodiversity and its threats. |
| 11 | [The Human Body and Health](human-body.md) | Organ systems, homeostasis, circulation, breathing, digestion, and how medicine tests what works. |
| 12 | [Disease, Infection, and Immunity](disease-and-immunity.md) | Germs, how infections spread, innate and adaptive immunity, vaccines, antibiotics and resistance. |
| 13 | [The Brain and Mind](brain-and-mind.md) | Neurons and synapses, brain areas, perception, memory, sleep, emotion, and the hard problem. |

### Tier 4 · Earth and Cosmos

| # | Primer | What it covers |
|---|--------|----------------|
| 14 | [Earth Systems: Rock, Water, and Air](earth-systems.md) | Earth's layers, plate tectonics, the rock and water cycles, the atmosphere, and natural hazards. |
| 15 | [Climate Science](climate.md) | The energy balance, greenhouse effect, carbon cycle, evidence, feedbacks, impacts and choices. |
| 16 | [Stars, Galaxies, and the Universe](cosmology.md) | How stars shine and die, where elements come from, galaxies, the Big Bang, dark matter and dark energy. |

---

## Reading Order

The `understand-the-world` goal orders topics so every primer comes after its prerequisites:

```
How Science Works → Motion, Forces, and Energy → Electromagnetism and Light
  → Thermodynamics → Relativity → Quantum World → Chemistry → Cosmology
  → Cells → Earth Systems → Genetics and Evolution → Human Body
  → Disease and Immunity → Climate → Ecology → Brain and Mind
```

---

## Checking What You Read

Every primer starts as `status: review` with no fact check recorded. Learning a topic and checking it are the same activity:

1. Read the primer. When a claim surprises you, follow its source in Key References.
2. Fix anything wrong or unclear directly in the file.
3. Record the check: `bun run learn -- verify library/science/<primer>.md --scope facts --notes "what you checked"`.
4. Once a primer has no errors and a recorded fact check, it can be marked `--status stable`.

`bun run learn -- check library/science` shows what is complete, what is planned, and what has never been checked.
