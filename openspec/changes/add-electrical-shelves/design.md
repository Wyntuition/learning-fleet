# Design: add the Electrical Engineering and Electrician Trade shelves

## Two shelves, not one

An engineer and an electrician learn the same physics for different jobs. The engineer designs circuits, chips and grids, with math. The electrician installs and repairs wiring to a code, safely. One shelf would mix design math with code rules. Two shelves keep each path clear, and prerequisites cross between them: the electrician path starts with DC Circuits.

## Topics

Node id is `<shelf>.<slug>`. Level is how deep the primer goes.

### Electrical Engineering (`electrical-engineering`)

| Tier | Topic (node slug) | Level | Prerequisites |
|---|---|---|---|
| 1 Circuits | DC Circuits (`dc-circuits`) | intro | science.electromagnetism-and-light |
| 1 | AC Circuits (`ac-circuits`) | intermediate | dc-circuits |
| 2 Electronics | Diodes and Transistors (`semiconductors`) | intermediate | dc-circuits |
| 2 | Amplifiers and Op-Amps (`analog-electronics`) | intermediate | semiconductors, ac-circuits |
| 2 | Digital Electronics (`digital-electronics`) | intermediate | semiconductors |
| 2 | Microcontrollers and Embedded Systems (`microcontrollers`) | intermediate | digital-electronics |
| 3 Signals, Control and Waves | Signals and Systems (`signals-and-systems`) | advanced | ac-circuits |
| 3 | Control Systems (`control-systems`) | advanced | signals-and-systems |
| 3 | Fields, Waves and Antennas (`electromagnetics`) | advanced | ac-circuits |
| 4 Power and Machines | Motors, Generators and Transformers (`electric-machines`) | intermediate | ac-circuits |
| 4 | Power Systems and Grids (`power-systems`) | intermediate | ac-circuits, electric-machines |
| 4 | Power Electronics (`power-electronics`) | advanced | semiconductors, power-systems |

Sources for outlines: OpenStax University Physics, Hambley *Electrical Engineering: Principles and Applications*, Horowitz and Hill *The Art of Electronics*, Sedra and Smith, Oppenheim and Willsky, Glover *Power System Analysis and Design*, and the topic list of the NCEES FE Electrical and Computer exam.

### Electrician Trade (`electrician`)

| Tier | Topic (node slug) | Level | Prerequisites |
|---|---|---|---|
| 1 Safety and Basics | Electrical Safety (`electrical-safety`) | intro | electrical-engineering.dc-circuits |
| 1 | Tools, Meters and Testing (`tools-and-testing`) | intro | electrical-safety |
| 2 Code, Wires and Protection | How the Electrical Code Works (`electrical-code`) | intro | electrical-safety |
| 2 | Wires, Cables and Conduit (`conductors-and-raceways`) | intermediate | electrical-code |
| 2 | Grounding and Bonding (`grounding-and-bonding`) | intermediate | conductors-and-raceways |
| 2 | Breakers, Fuses, GFCI and AFCI (`overcurrent-protection`) | intermediate | conductors-and-raceways |
| 3 Wiring Buildings | Wiring a House (`residential-wiring`) | intermediate | grounding-and-bonding, overcurrent-protection |
| 3 | Load Calculations (`load-calculations`) | intermediate | residential-wiring |
| 3 | Commercial and Industrial Wiring (`commercial-wiring`) | advanced | load-calculations, electrical-engineering.ac-circuits |
| 4 Motors, Faults and Career | Motors and Motor Controls (`motors-and-controls`) | intermediate | overcurrent-protection, electrical-engineering.ac-circuits |
| 4 | Troubleshooting (`troubleshooting`) | intermediate | tools-and-testing, residential-wiring |
| 4 | Becoming an Electrician (`becoming-an-electrician`) | intro | electrical-safety |

Sources for outlines: NFPA 70 (NEC, 2026), NFPA 70E (2024), OSHA 29 CFR 1910 Subpart S and 1910.147, the NCCER Electrical curriculum, Mike Holt's NEC study guides, and the US Department of Labor apprenticeship standards. Code section numbers are given only where they are stable between editions.

## What each topic gets

Per `docs/add-content.md` job B: node, reference outline (15 to 25 ideas from named sources), concept primer (about 300 to 450 lines, `status: review`), cards for every bite, shelf README link, map link. Procedures get worked examples. Every electrician primer says that it teaches and does not qualify.

## Map

Every node must be on the knowledge map (`learn map` fails otherwise). Existing map topics in 0713 and 0714 link the matching nodes. New map topics cover the rest. Map level equals node level. A map topic counts as written only when its node has a primer.

## Batches

1. This PR: plan, shelves, 24 planned nodes, DC Circuits, Electrical Safety.
2. AC Circuits, Tools/Meters/Testing, How the Electrical Code Works.
3. Wires/Cables/Conduit, Grounding and Bonding, Breakers/Fuses/GFCI/AFCI.
4. Wiring a House, Load Calculations, Becoming an Electrician.
5. Diodes and Transistors, Digital Electronics, Motors/Generators/Transformers.
6. The rest, in batches of 3.

## Trade-offs

- **US code only.** Trade rules differ by country. The owner chose US. Physics topics stay code-neutral.
- **Safety facts.** Shock thresholds, boundaries and PPE values are taken from OSHA and NFPA 70E. A person must check them before sign-off, because errors here can hurt someone.
- **Planned nodes on the map.** The map shows 24 new topics as unwritten until their primers exist.
