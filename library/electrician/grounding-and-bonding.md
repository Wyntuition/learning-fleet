---
type: concept-primer
title: Grounding and Bonding
status: review
node: electrician.grounding-and-bonding
written: 2026-12-14
reviews:
  - date: 2026-12-14
    by: agent:claude-electrical-factcheck
    scope: facts
    notes: Checked 250.66 and 250.122 sizes, electrode rules and bonding terms. No
      errors.
---

# Grounding and Bonding

Grounding and bonding are the least visible parts of an electrical system and among the most misunderstood. Their job shows only when something goes wrong: a hot wire touches a metal box, lightning strikes a nearby line, or a water heater element fails. Then the right bonding path makes the breaker trip in a fraction of a second, and the wrong one leaves a metal case live, waiting for someone to touch it. Many electricians believe that a ground rod is what makes a system safe. It is not. This primer explains the words, the purposes, how a ground fault actually clears, why the earth cannot do that job, what happens at the service and at subpanels, the grounding electrode system, equipment grounding conductors, and bonding of metal piping and pools.

This primer teaches. It does not train or qualify you to do electrical work. It follows Article 250 of the 2026 NEC (NFPA 70). Check the edition and local amendments your inspector enforces.

Sister primers: [Wires, Cables and Conduit](conductors-and-raceways.md), [Electrical Safety](electrical-safety.md), [How the Electrical Code Works](electrical-code.md), [Breakers, Fuses, GFCI and AFCI](overcurrent-protection.md), [Wiring a House](residential-wiring.md), [Commercial and Industrial Wiring](commercial-wiring.md), [Solar, Batteries, EV Chargers and Pools](special-equipment.md)

---

## I. The Words

### Grounding, bonding and the grounded conductor

The words sound alike but mean different things (NEC Article 100):

- **Grounding** means connecting to the earth, or to a conductive body that extends the earth connection. A ground rod in the soil is part of grounding.
- **Bonding** means connecting metal parts together so that they are electrically continuous and can carry any current likely to be put on them. Bonding makes sure metal parts are at the same voltage and gives fault current a good path.
- The **grounded conductor** is a system conductor that is intentionally grounded, usually the neutral. It carries normal load current. It is white or gray.
- The equipment grounding conductor (EGC) is the green or bare conductor that connects metal equipment back to the source. It carries current only during a fault.
- The grounding electrode conductor (GEC) connects the system to the grounding electrodes (rods, pipes, rebar).

Mixing these up causes real mistakes. "Grounded" (the neutral) and "grounding" (the EGC) are both connected to earth at the service, but they have different jobs and must be kept apart everywhere else.

---

## II. Why We Ground and Bond

### The two purposes

The NEC gives two main purposes for grounding and bonding (NEC 250.4(A)):

1. **Grounding the system** to earth limits the voltage caused by **lightning**, line surges and accidental contact with higher-voltage lines, and keeps the system's voltage to earth stable. Without it, a 120/240 V system touched by a 7,200 V distribution line could rise to thousands of volts.
2. **Bonding** all non-current-carrying metal parts (boxes, conduit, equipment frames) and connecting them back to the source creates an **effective ground-fault current path**. This path must have low enough impedance to let enough current flow to trip the breaker or blow the fuse quickly.

The second purpose is the one that saves lives day to day. It is done by bonding, not by the earth.

### How a ground fault clears

A **ground fault** is an unintended connection between a hot conductor and metal that is normally not live, such as a box or a washing machine's frame. What happens next depends on the bonding path:

```mermaid
flowchart TD
  A["Hot wire touches<br/>a metal case"] --> B["Fault current flows<br/>through the case<br/>into the EGC"]
  B --> C["EGC carries it back<br/>to the service panel"]
  C --> D["Main bonding jumper<br/>joins EGC to neutral"]
  D --> E["Neutral carries it<br/>back to the transformer"]
  E --> F["Very large current:<br/>breaker trips in<br/>a fraction of a second"]
```

**Worked example:** A 20 A circuit uses 12 AWG copper, 100 ft from the panel. The fault loop is the hot (100 ft) plus the EGC (100 ft): about 200 ft of 12 AWG, about 0.39 Ω (NEC Chapter 9, Table 8), plus a small source impedance, say 0.05 Ω. The **fault current** is about 120 V ÷ 0.44 Ω ≈ 270 A. That is more than ten times the breaker's rating, so its magnetic trip opens the circuit almost at once. During the fault, the case rises to only part of the 120 V, and only for that fraction of a second.

### The earth is not the fault path

Many people think fault current "wants to go to ground" and that a ground rod clears faults. Current wants to return to its source, the transformer. The **earth** has far too much resistance to carry enough current to trip a breaker, and the code says plainly that the earth shall not be considered an effective ground-fault current path (NEC 250.4(A)(5)).

**Worked example:** Suppose the metal case in the last example were connected only to its own **ground rod**, with no EGC. A good rod has about 25 Ω of resistance to earth, and the current must also return through the earth to the utility's ground, adding more. Even ignoring that, the current is at most 120 V ÷ 25 Ω ≈ 4.8 A. A 20 A breaker never trips. The case stays at nearly 120 V for as long as the fault lasts, and anyone who touches it and a grounded object can be shocked (Holt 2026).

This is why every circuit needs an EGC back to the panel, and why a ground rod at a piece of equipment does not replace it.

---

## III. At the Service

### The main bonding jumper

At the **service** (the main disconnect where the utility's power enters), the neutral, the equipment grounding system and the grounding electrodes are all connected together. The link between the neutral bar and the metal enclosure and EGC bar is the **main bonding jumper**: often a green screw or a strap in the main panel (NEC 250.24, 250.28).

```mermaid
flowchart TD
  U["Utility transformer<br/>(neutral grounded there)"] --> SN["Service neutral"]
  SN --> NB["Neutral bar"]
  NB --- MBJ["Main bonding jumper"]
  MBJ --- EB["EGC bar and panel enclosure<br/>(EGCs go out to every circuit)"]
  EB --> GEC["Grounding electrode conductor"]
  GEC --> EL["Electrodes: water pipe,<br/>rebar, rods"]
```

This one connection is what lets fault current on the EGCs return to the neutral and the transformer. If the main bonding jumper is missing, the fault path is broken, and faults can leave metal parts live. It is one of the first things inspectors check.

### Subpanels: keep them apart

Downstream of the service, the neutral and the equipment grounding conductors must be kept separate (NEC 250.24(A)(5), 250.142(B)). A **subpanel** fed from the main panel has a separate neutral bar, insulated from the enclosure, and a separate grounding bar bonded to the enclosure. Its feeder has four wires: two hots, a neutral and an EGC. The bonding screw or strap that comes with many panels must be left out.

Why? If neutral and ground were joined again in the subpanel, normal neutral current would split and flow back on the EGCs, the metal conduit and any metal connected to them. The code calls this **objectionable current**. It can cause shocks from "grounded" metal, interference with electronics, and heating, and it can hide faults. One neutral-to-ground connection, at the service, is the rule.

Older houses may have two-wire circuits with no EGC at all. A grounding receptacle may replace an old two-prong one only if an EGC is added, or if the receptacle is protected by a GFCI and marked "No Equipment Ground" (NEC 406.4(D)). Never fake a ground by jumpering neutral to the ground terminal.

---

## IV. The Grounding Electrode System

### Grounding electrodes

A **grounding electrode** is a conductive object that makes contact with the earth. At each building, all of the electrodes that are present must be bonded together into one grounding electrode system (NEC 250.50, 250.52):

- A metal underground water pipe in contact with the earth for 10 ft or more. It must be supplemented by another electrode, because plastic pipe may replace it later.
- A **concrete-encased** electrode (often called a "Ufer" ground, after Herbert Ufer): at least 20 ft of bare steel reinforcing bar (½ inch or larger) or 4 AWG bare copper, in at least 2 inches of concrete near the bottom of a footing in contact with the earth. Concrete holds moisture, so this is often the best electrode a building has.
- A ground ring: bare copper encircling the building, buried at least 30 inches deep.
- Rod and pipe electrodes, and plate electrodes.

### Ground rods

A rod must be at least 8 ft long and driven so that at least 8 ft is in contact with soil (NEC 250.52(A)(5), 250.53(A)). A single rod must be supplemented by a second electrode, unless the single rod is shown to have a resistance to earth of **25 ohms** or less. The **supplemental** rod must be at least 6 ft from the first (NEC 250.53(A)(2), (A)(3)).

Most electricians simply drive two rods rather than test one, because testing earth resistance needs special equipment and soil conditions change. Remember what the rods are for: limiting voltage from lightning and surges and stabilizing the system to earth. They do not clear ground faults.

### The grounding electrode conductor

The **grounding electrode conductor** connects the service neutral (through the main bonding jumper) to the electrode system. Its size depends on the size of the service conductors (NEC Table 250.66). For example, a service with 2/0 or 3/0 copper conductors needs a 4 AWG copper GEC.

There are limits that keep it practical: the part of a GEC that runs only to rods never needs to be larger than 6 AWG copper, and the part to a concrete-encased electrode never needs to be larger than 4 AWG copper (NEC 250.66(A), (B)), because those electrodes cannot carry more current into the earth anyway. GECs must be continuous or joined only by approved methods, and connections to electrodes must use listed clamps.

---

## V. Equipment Grounding

### Equipment grounding conductors

An equipment grounding conductor can be a wire (green, green-yellow or bare), or certain metal raceways and cable armor, such as EMT and rigid conduit, when their fittings are made up tight (NEC 250.118). PVC and most flexible conduit over a short length need a wire EGC.

The EGC is sized by the rating of the overcurrent device ahead of the circuit, using **Table 250.122** (NFPA 70, 2026):

| Breaker or fuse rating (A) | Copper EGC | Aluminum EGC |
|---|---|---|
| 15 | 14 AWG | 12 AWG |
| 20 | 12 AWG | 10 AWG |
| 30–60 | 10 AWG | 8 AWG |
| 100 | 8 AWG | 6 AWG |
| 200 | 6 AWG | 4 AWG |
| 400 | 3 AWG | 1 AWG |

The EGC can be smaller than the circuit conductors, because it carries current only for the short time before the breaker opens. If the circuit conductors are made larger for voltage drop, the EGC must be increased in proportion (NEC 250.122(B)).

---

## VI. Bonding

### Bonding piping and other systems

Other metal systems in a building can become live if a fault energizes them, so they must be bonded too (NEC 250.104):

- **Metal piping** for water must be bonded to the service, usually with a conductor sized like the GEC. A jumper around a water heater or a water meter keeps the piping continuous.
- Metal gas piping must be bonded; it is usually done through the EGC of the circuit that serves the gas appliance. Some corrugated stainless steel tubing (CSST) needs a direct bonding conductor by its maker's instructions, because lightning has burned holes in it.
- Exposed structural steel that may become energized must be bonded.

Telephone, cable TV and antenna systems must bond to the building's grounding system so that all systems are at the same voltage during a lightning surge. The code requires an **intersystem bonding** termination: a bar with room for at least three connections, outside the panel, near the service (NEC 250.94).

### Pools and equipotential bonding

A swimming pool is the worst place for a voltage difference: wet skin, bare feet and water. The NEC requires **equipotential** bonding around pools (NEC 680.26). All metal parts of the pool structure, the reinforcing steel, ladders, handrails, pump motors and a perimeter of the deck are tied together with solid 8 AWG copper or the steel itself.

Equipotential bonding is not about clearing faults; it does not connect to a ground rod for that purpose. Its job is to make sure everything a swimmer can touch is at the same voltage, so even if stray voltage is present, no current flows through a person. Small voltages that are harmless on dry land can make swimmers feel a tingle or freeze in the water.

---

## VII. How We Know

- **Circuit physics.** Fault current is set by the loop impedance and Ohm's law. Calculations like the examples here are confirmed by measurements with loop-impedance testers.
- **Earth resistance tests.** Measurements of rods and concrete-encased electrodes in many soils show typical values from a few ohms to hundreds, which is why earth cannot clear faults.
- **Incident history.** Investigations of shocks at pools and of fires from objectionable current led to the bonding and separation rules (IAEI).
- **The code process.** Article 250 states its performance purposes in 250.4, and the reason for each rule is recorded by its code-making panel (NFPA 70, 2026).
- **Limits.** Grounding of large industrial, high-voltage and lightning protection systems uses engineering methods beyond this primer, such as IEEE 142 and NFPA 780.

---

## VIII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Fault current goes to ground." | It returns to its source, the transformer, through the EGC and main bonding jumper. |
| "A ground rod makes equipment safe." | The earth's resistance is too high to trip a breaker. An EGC back to the panel is needed. |
| "Neutral and ground are the same, so they can be joined anywhere." | They are joined only at the service. Joining them downstream puts neutral current on metal parts. |
| "A three-prong outlet means the circuit is grounded." | Old two-wire circuits may have had three-prong outlets installed without an EGC. Test it. |
| "Jumpering neutral to the ground screw is a fine fix for an ungrounded outlet." | This "bootleg ground" can put voltage on metal cases if the neutral opens. Use a GFCI or add an EGC. |
| "Pool bonding is for grounding the pool." | It keeps everything a swimmer can touch at the same voltage. |

---

## IX. Open Questions

- **Electrodes in changing soils.** Drought and frost change earth resistance. How much a building's electrodes vary over a year is not well measured.
- **CSST and lightning.** How best to protect corrugated gas tubing from lightning damage is still studied.
- **Stray voltage.** Small voltages on farms, docks and in pools come from many sources, and finding and stopping them is still hard.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz electrician.grounding-and-bonding` to record how you did and schedule reviews.

1. [recall] What is the difference between grounding and bonding?
   <details><summary>Answer</summary>

   Grounding connects to the earth. Bonding connects metal parts together so they are continuous and at the same voltage, and can carry fault current.
   </details>

2. [explain] Why can a ground rod not clear a ground fault?
   <details><summary>Answer</summary>

   The earth has too much resistance. With a 25 Ω rod, at most about 4.8 A flows at 120 V, far too little to trip a 20 A breaker.
   </details>

3. [apply] A fault loop has 0.4 Ω at 120 V. About what fault current flows, and what happens?
   <details><summary>Answer</summary>

   About 300 A. A 15 or 20 A breaker trips almost at once on its magnetic trip.
   </details>

4. [recall] Where are the neutral and the equipment grounding conductors connected together?
   <details><summary>Answer</summary>

   Only at the service, through the main bonding jumper.
   </details>

5. [explain] Why must neutral and ground be separate in a subpanel?
   <details><summary>Answer</summary>

   If joined, normal neutral current would flow on EGCs, conduit and metal parts (objectionable current), which can cause shocks, heat and interference.
   </details>

6. [apply] What size copper EGC does a 60 A circuit need?
   <details><summary>Answer</summary>

   10 AWG (Table 250.122, 30–60 A).
   </details>

7. [misconception] "A pool's bonding grid is there to ground the pool to earth." What is wrong?
   <details><summary>Answer</summary>

   It is equipotential bonding: it keeps all metal and water a swimmer can touch at the same voltage, so no current flows through a person.
   </details>

---

## Key References

- **NFPA.** *NFPA 70: National Electrical Code*, 2026 edition, Article 250. National Fire Protection Association, 2025. https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70
- **Holt, M.** *Understanding NEC Requirements for Grounding and Bonding*, 2026 edition. Mike Holt Enterprises, 2025. https://www.mikeholt.com/
- **IAEI.** *Soares Book on Grounding and Bonding*, current edition. International Association of Electrical Inspectors. https://www.iaei.org/
- **NCCER.** *Electrical Level 2 Trainee Guide*, 11th ed., module on grounding and bonding. Pearson, 2023. https://www.nccer.org/craft-catalog/electrical/
- **IEEE.** *IEEE Std 142-2007: Recommended Practice for Grounding of Industrial and Commercial Power Systems (Green Book).* 2007.
- **NFPA.** *NFPA 780: Standard for the Installation of Lightning Protection Systems*, 2023 edition. 2022.

---

## Glossary

| Term | Definition |
|------|------------|
| **Grounding** | Connecting to the earth or to a body that extends the earth connection. |
| **Bonding** | Connecting metal parts so they are continuous and at the same voltage. |
| **Grounded conductor** | The intentionally grounded system conductor, usually the neutral. |
| **Lightning** | A high-energy surge that grounding helps limit. |
| **Effective ground-fault current path** | A low-impedance path that lets fault current trip the breaker quickly. |
| **Ground fault** | An unintended connection between a hot conductor and normally non-live metal. |
| **Fault current** | The large current that flows during a fault. |
| **Earth** | The ground itself; too resistive to clear faults. |
| **Ground rod** | A metal rod driven into the soil as a grounding electrode. |
| **Service** | Where the utility's power enters and the main disconnect is. |
| **Main bonding jumper** | The link between neutral and equipment grounding at the service. |
| **Subpanel** | A panel fed from another panel, with neutral and ground kept apart. |
| **Objectionable current** | Neutral current flowing on grounding paths and metal parts. |
| **Grounding electrode** | A conductive object in contact with the earth. |
| **Concrete-encased** | An electrode of rebar or copper in a concrete footing (Ufer ground). |
| **25 ohms** | The rod resistance below which a single rod needs no supplement. |
| **Supplemental** | An extra electrode added to a rod or a water pipe. |
| **Grounding electrode conductor** | The conductor from the service to the electrodes. |
| **Table 250.122** | The NEC table that sizes equipment grounding conductors. |
| **Metal piping** | Water and gas pipes that must be bonded. |
| **Intersystem bonding** | The termination where phone, cable and antenna systems bond. |
| **Equipotential** | At the same voltage, so no current flows between parts. |
