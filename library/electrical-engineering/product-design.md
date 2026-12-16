---
type: concept-primer
title: Designing Electronic Products
status: review
node: electrical-engineering.product-design
written: 2026-12-15
reviews:
  - date: 2026-12-15
    by: agent:claude-electrical-factcheck
    scope: facts
    notes: Checked FCC SDoC (FCC 17-93, effective 2017-11-02), Class A/B, UL 62368-1
      replacing 60950-1 (US, Dec 2020), IPC-2221 trace width (computed 0.30 mm
      for 1 A, 10 C, 1 oz external), IPC-A-610 classes, MTBF and quiz math. No
      errors found.
---

# Designing Electronic Products

A circuit that works on a lab bench is not yet a product. A product must work in thousands of copies, made by a factory, over years, in heat and cold, next to other equipment, without shocking anyone or jamming the neighbor's radio. Most electrical engineers in industry spend their days on this work: choosing parts, drawing schematics, laying out printed circuit boards, reviewing each other's designs, passing compliance tests, and helping the factory build and test the product.

This primer follows a product from idea to production. It explains the stages of development, how to read a datasheet, schematics and design reviews, printed circuit boards and good layout, EMC and safety compliance, reliability, and testing in production. It builds on [Amplifiers and Op-Amps](analog-electronics.md), [Digital Electronics](digital-electronics.md) and [Microcontrollers and Embedded Systems](microcontrollers.md), and uses ideas from [Fields, Waves and Antennas](electromagnetics.md).

Sister primers: [Microcontrollers and Embedded Systems](microcontrollers.md), [Fields, Waves and Antennas](electromagnetics.md), [Power Electronics](power-electronics.md)

---

## I. From Idea to Product

### The development stages

A hardware product starts with **requirements**: a written list of what it must do and the limits it must meet. For example: "runs 8 hours on a battery, works from −20 to +60 °C, passes FCC Class B, costs under $12 to build." Every later decision is checked against this list.

The design then goes through a series of **prototype** builds. Many companies use three named stages:

```mermaid
flowchart TD
  A["Requirements<br/>and architecture"] --> B["Schematic, simulation<br/>and design review"]
  B --> C["PCB layout<br/>and layout review"]
  C --> D["EVT: does the<br/>design work?"]
  D --> E["DVT: does it meet every<br/>requirement and pass<br/>compliance tests?"]
  E --> F["PVT: can the factory<br/>build it at rate?"]
  F --> G["Mass production"]
```

- **EVT** (engineering validation test): the first boards, built to prove that the circuits work.
- DVT (design validation test): near-final boards, tested against every requirement, including temperature, drop, EMC and safety.
- PVT (production validation test): boards built on the real production line, to prove the factory can make them in volume with a good yield.

Each stage usually finds problems that send the design back for a new revision. The cost of a fix grows at each stage: a wrong pin found in a schematic review costs minutes; the same error found after 10,000 units are built costs a recall. This is why companies spend so much effort on reviews early.

### Reading a datasheet

Every part is chosen from its **datasheet**, the maker's document that says what the part does and how far it can be trusted. Engineers learn to read it with care:

- **Absolute maximum ratings** are limits that must never be exceeded, even for an instant. They are not operating conditions: a part run at its absolute maximum may be damaged or wear out early.
- Recommended operating conditions are the range in which the part is meant to work and meets its specifications.
- Electrical characteristics give minimum, typical and maximum values. Only minimum and maximum values are guaranteed. A "typical" value is what most parts do, so a design must still work at the worst-case limits.
- Application notes and reference designs from the maker show proven circuits and layouts.

**Worked example.** A voltage regulator lists an absolute maximum input of 6 V and a recommended input of 2.7 to 5.5 V. A design that feeds it 5 V ± 5% (up to 5.25 V) is inside the recommended range. A design that feeds it from a 6 V battery pack is not, even though it might seem to work on the bench.

Parts are also chosen for supply. A part that only one company makes, or that is near the end of its life, is a risk. Engineers prefer parts with a **second source**, a compatible part from another maker, and they check each part's lifecycle status before it goes into the design.

---

## II. Schematic and Board

### Schematics, the bill of materials and reviews

The **schematic** is the drawing of the circuit: every part, with its symbol, value and reference designator (R12, C7, U3), and every connection. It is drawn in an electronic design automation (EDA) tool such as Altium Designer, Cadence OrCAD or the free KiCad. The tool links each symbol to the part's footprint on the board and to its order number.

From the schematic, the tool makes the **bill of materials** (BOM): the list of every part, its quantity, maker and part number. The BOM decides the product's cost and what the factory must buy.

Before a board is built, engineers check the design:

- Simulation, often in SPICE, tests analog circuits, filters and power supplies (see [DC Circuits](dc-circuits.md)).
- Worst-case analysis checks that the circuit still works at every part's tolerance limits and at the temperature extremes.
- A **design review** is a meeting, or a written checklist, in which other engineers check the schematic line by line: pin numbers, power ratings, pull-up resistors, unused inputs, voltage levels between chips, and protection at every connector.

**Example.** A review finds that a 3.3 V microcontroller pin connects straight to a 5 V sensor output. The fix, a level shifter or a resistor divider, costs a few cents now and saves a damaged chip on every prototype.

### Printed circuit boards

A **printed circuit board** (PCB) holds the parts and connects them. It is a stack of thin layers: copper foil, patterned into conductors, separated by an insulating glass-epoxy material called FR-4.

```mermaid
flowchart TD
  A["Top copper: parts<br/>and signal traces"] --> B["FR-4 insulation"]
  B --> C["Inner copper:<br/>ground plane"]
  C --> D["FR-4 insulation"]
  D --> E["Inner copper:<br/>power plane"]
  E --> F["FR-4 insulation"]
  F --> G["Bottom copper:<br/>signal traces"]
  V["Vias: plated holes<br/>join the layers"] -.-> C
```

- A **trace** is a copper path on a layer, the board's wire.
- A **via** is a small plated hole that connects traces on different layers.
- A simple board has 2 layers; phones and computers use 8 to 16 or more.

A trace must be wide enough for its current. The IPC-2221 standard gives the width for a chosen temperature rise. **Worked example.** On an outer layer of standard 1 oz copper (about 35 µm thick), a trace carrying 1 A needs to be about 0.3 mm wide for a rise of 10 °C (IPC 2012). Power traces are made much wider, or use whole copper areas.

When the layout is done, the tool checks it against the board maker's rules (design rule check). It then outputs the manufacturing files: **Gerber** files (one per layer), a drill file, a placement file for the assembly machines, and the BOM.

### Good layout

At high frequencies and fast edges, a PCB is a set of transmission lines and antennas (see [Fields, Waves and Antennas](electromagnetics.md)). Most layout rules come from one fact: current always flows in a loop, and every signal's current must return to its source. That return current takes the path of lowest impedance, which at high frequency is directly under the signal trace.

- A solid **ground plane**, a whole layer of copper, gives every signal a short **return path** right under it. This keeps current loops small, and small loops radiate and pick up little noise.
- A slot or gap in the ground plane under a fast trace forces the return current around it. The loop grows, and the board may fail its emissions test.
- A **decoupling capacitor**, often 0.1 µF ceramic, sits next to each power pin of each chip. Chips draw current in sharp pulses; the capacitor supplies them locally, so the pulses do not travel along long power traces.
- Fast or sensitive signals are kept short, away from board edges, and away from noisy switching power supplies.

Chip makers such as Texas Instruments and Analog Devices publish layout guides for their parts, and engineers follow them closely.

---

## III. Compliance

### EMC: emissions and immunity

Every electronic product emits some radio noise, and every product is exposed to noise from others. **EMC** (electromagnetic compatibility) means a product does not interfere with other equipment, and is not upset by normal interference. It has two halves: emissions (what the product sends out) and immunity (what it can withstand, such as electrostatic discharge from a finger, or a nearby radio).

In the US, the rules are in **FCC Part 15** (47 CFR Part 15). A product with digital circuits that is not meant to transmit is an "unintentional radiator", and must keep its emissions under set limits:

| | Class A | **Class B** |
|---|---|---|
| Where used | Commercial and industrial | Homes (residential) |
| Limits | Looser | About 10 dB stricter |
| Approval | Supplier's Declaration of Conformity (SDoC) | SDoC |
| Example | A server or a factory controller | A laptop, a smart speaker |

Under the SDoC process, adopted by the FCC in 2017, the company tests its own product (usually at a test lab) and keeps the records; no FCC filing is needed. A product with a radio, such as Wi-Fi or Bluetooth, is an intentional radiator and needs certification: an accredited body reviews the test results and grants an FCC ID. Many companies use a pre-certified radio module, which saves much of that work.

In Europe, the same goals are met through CE marking under the EMC and Radio Equipment Directives, with test standards such as CISPR 32 for emissions. Because these tests are expensive, engineers often run a cheap pre-compliance scan on early prototypes to find problems before the formal test.

### Product safety

A product must not cause shock, fire or burns, even when a part fails. For IT, audio and video equipment, the safety standard is **UL 62368-1** (IEC 62368-1 outside the US). It replaced the older UL 60950-1 and UL 60065 in the US in December 2020.

62368-1 is hazard-based. It classifies each energy source in the product by how dangerous it is, for example electrical energy classes ES1 (safe to touch), ES2 and ES3 (can cause injury or death). Between a dangerous source and a person, the design must place a **safeguard**: insulation, an enclosure, a fuse, or a protective earth connection. Typical rules:

- Mains voltage and the parts a user can touch are separated by reinforced or double insulation, often across an isolating transformer or optocoupler (see [Power Electronics](power-electronics.md)).
- On the PCB, conductors at mains voltage are kept apart from low-voltage circuits by set distances through air (clearance) and along the board surface (**creepage**). Engineers sometimes cut slots in the board to lengthen the creepage path.
- Fuses and flame-rated plastics limit what happens if a part fails.

A test lab such as UL, Intertek or TÜV evaluates the product, and its mark on the label shows that it was tested.

---

## IV. Test and Production

### Reliability

Customers expect a product to work for years. Engineers design for this in several ways:

- **Derating**: running each part well below its rating, so it lasts longer. For example, a capacitor rated 25 V is used on a 12 V rail, and a resistor rated 0.25 W carries at most about half that. Ceramic capacitors also lose much of their capacitance at high DC voltage, so their datasheet curves must be checked.
- Thermal design: heat is the main enemy of electronics. Hot parts get copper areas, heat sinks and airflow, and the board is tested at the highest ambient temperature.
- Accelerated tests: products are cycled between hot and cold, shaken and run at high temperature to find weak points quickly.

Failure rates over a product's life follow a **bathtub curve**: a high rate early (infant mortality, from manufacturing defects), a low steady rate during useful life, and a rising rate at wear-out. Burn-in and good production tests catch the early failures. **MTBF** (mean time between failures) describes the steady rate. An MTBF of 1,000,000 hours does not mean a unit lasts 114 years; it means that in a large fleet, about 1 in 114 units fails each year during the useful-life period. Handbooks such as Telcordia SR-332 give part failure rates for these predictions.

### Bring-up, production test and change control

When the first boards arrive, engineers do **bring-up**: they power each board slowly, with a current-limited supply, check each power rail, then load firmware and test each block. Problems are fixed with "bodge" wires and noted for the next revision.

In production, every board is tested, because some will have assembly defects:

- Automated optical inspection (AOI) checks solder joints with cameras, and X-ray checks joints hidden under chips.
- In-circuit test (ICT) uses a bed of spring pins to touch test points and check that each part is present and correct.
- A **functional test** powers the board, runs it through its real functions and records the results.

The quality of assembly is judged against **IPC-A-610**, the industry standard for acceptable solder joints and parts. It has three classes: Class 1 for general electronics, Class 2 for dedicated service equipment such as most consumer and business products, and Class 3 for high-reliability products such as medical and aerospace.

Every change after release is controlled. Each design has a **revision** (Rev A, Rev B and so on), and an engineering change order (ECO) records what changed, why, and which units are affected. The factory always builds from a released, controlled set of files.

---

## V. How We Know

- **Standards.** IPC standards, FCC Part 15, CISPR 32 and UL/IEC 62368-1 are written by committees of engineers from many companies and labs, and they are revised as technology changes.
- **Testing.** Accredited labs measure emissions in shielded chambers and test safety by applying faults and high voltages. Products are approved on measured results, not on claims.
- **Field data.** Returns and failure analysis show which parts and designs fail. Companies feed this back into their design rules and checklists.
- **Physics.** Layout rules follow from electromagnetics: loop area sets inductance and radiation, and return current follows the path of least impedance.
- **Limits.** Reliability predictions such as MTBF are estimates. Real failure rates depend on use, environment and manufacturing quality.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "If it works on the bench, the design is done." | It must still work at worst-case tolerances and temperatures, pass EMC and safety tests, and be buildable in volume. |
| "Absolute maximum ratings are safe operating limits." | They are damage limits. Design within the recommended operating conditions. |
| "Typical values in a datasheet are guaranteed." | Only minimum and maximum values are guaranteed. |
| "Ground is just a wire, so any path will do." | Return current follows the lowest-impedance path; a poor ground plane causes noise and failed EMC tests. |
| "An MTBF of a million hours means it lasts a century." | It describes the failure rate of a large fleet during useful life, not the life of one unit. |
| "Compliance testing is a formality at the end." | Failing it late forces a board redesign; engineers design and pre-scan for it from the start. |

---

## VII. Open Questions

- **Supply chains.** Part shortages in 2021 and 2022 showed how much a design depends on parts that may not be available. How to design for supply resilience is still an active topic.
- **Faster edges, harder EMC.** Wide-bandgap power switches and faster digital interfaces switch in nanoseconds, which makes emissions harder to control.
- **AI in design.** Tools now suggest parts, check schematics and route boards. How far they can be trusted without human review is still being learned.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz electrical-engineering.product-design` to record how you did and schedule reviews.

1. [recall] What are EVT, DVT and PVT?
   <details><summary>Answer</summary>

   Engineering validation (does it work), design validation (does it meet every requirement and pass compliance), and production validation (can the factory build it at rate).
   </details>

2. [explain] Why must a design not rely on a datasheet's "typical" values?
   <details><summary>Answer</summary>

   Only minimum and maximum values are guaranteed; many parts will be away from typical, so the design must work at the worst-case limits.
   </details>

3. [apply] A chip's absolute maximum supply is 4 V and its recommended range is 1.8 to 3.6 V. Can it run from a 3.7 V lithium cell that reaches 4.2 V when charged?
   <details><summary>Answer</summary>

   No. 4.2 V exceeds even the absolute maximum. It needs a regulator.
   </details>

4. [explain] Why does a slot in the ground plane under a fast signal trace cause trouble?
   <details><summary>Answer</summary>

   The return current must flow around the slot, making a large loop that radiates and picks up noise, which can fail EMC tests.
   </details>

5. [recall] What is the difference between FCC Class A and Class B?
   <details><summary>Answer</summary>

   Class A is for commercial and industrial use with looser limits; Class B is for homes, with limits about 10 dB stricter.
   </details>

6. [explain] What does a safeguard do in UL 62368-1?
   <details><summary>Answer</summary>

   It stands between a dangerous energy source and a person, such as insulation, an enclosure, a fuse or a protective earth.
   </details>

7. [apply] A fleet of 10,000 units has an MTBF of 500,000 hours. About how many fail per year in useful life?
   <details><summary>Answer</summary>

   A year is about 8,760 hours. 10,000 × 8,760 ÷ 500,000 ≈ 175 failures per year.
   </details>

8. [misconception] "Compliance testing is a formality at the end of a project." What is wrong?
   <details><summary>Answer</summary>

   A late failure forces a board redesign. Engineers design for EMC and safety from the start and pre-scan prototypes.
   </details>

---

## Key References

- **IPC.** *IPC-2221B: Generic Standard on Printed Board Design.* IPC, 2012. https://www.ipc.org/
- **IPC.** *IPC-A-610: Acceptability of Electronic Assemblies.* IPC. https://www.ipc.org/
- **FCC.** *47 CFR Part 15: Radio Frequency Devices.* https://www.ecfr.gov/current/title-47/chapter-I/subchapter-A/part-15
- **FCC.** *Amendment of Parts 0, 1, 2, 15 and 18 regarding authorization of radiofrequency equipment* (Supplier's Declaration of Conformity), FCC 17-93. *Federal Register* 82, 2017. https://govinfo.gov/link/fr/82/50828
- **UL.** *UL 62368-1: Audio/video, information and communication technology equipment, Part 1: Safety requirements.* UL Standards & Engagement. https://www.ulse.org/
- **Horowitz, P., and Hill, W.** *The Art of Electronics*, 3rd ed. Cambridge University Press, 2015.
- **Ott, H. W.** *Electromagnetic Compatibility Engineering.* Wiley, 2009.

---

## Glossary

| Term | Definition |
|------|------------|
| **Requirements** | The written list of what a product must do and the limits it must meet. |
| **Prototype** | An early build of a product, used to test the design. |
| **EVT** | Engineering validation test: the first build, to prove the circuits work. |
| **Datasheet** | A maker's document describing a part and its guaranteed limits. |
| **Absolute maximum ratings** | Limits a part must never exceed, even briefly. |
| **Second source** | A compatible part from another maker. |
| **Schematic** | The drawing of a circuit's parts and connections. |
| **Bill of materials** | The list of every part, quantity and part number. |
| **Design review** | A check of a design by other engineers before it is built. |
| **Printed circuit board** | A layered board of copper and insulation that holds and connects parts. |
| **Trace** | A copper path on a PCB. |
| **Via** | A plated hole that joins PCB layers. |
| **Gerber** | The file format that describes each PCB layer for manufacturing. |
| **Ground plane** | A solid copper layer used as the ground and return path. |
| **Return path** | The route a signal's current takes back to its source. |
| **Decoupling capacitor** | A capacitor next to a chip's power pin that supplies its current pulses. |
| **EMC** | Electromagnetic compatibility: not causing or suffering interference. |
| **FCC Part 15** | The US rules for emissions from electronic devices. |
| **Class B** | The FCC emissions class for home products, with stricter limits. |
| **UL 62368-1** | The hazard-based safety standard for IT and audio-video equipment. |
| **Safeguard** | A barrier between a dangerous energy source and a person. |
| **Creepage** | The distance along a surface between two conductors. |
| **Derating** | Using a part well below its rated limits so it lasts longer. |
| **MTBF** | Mean time between failures, a measure of failure rate in useful life. |
| **Bathtub curve** | The pattern of failure rates: high early, low in useful life, rising at wear-out. |
