---
type: concept-primer
title: Breakers, Fuses, GFCI and AFCI
status: review
node: electrician.overcurrent-protection
written: 2026-12-14
reviews:
  - date: 2026-12-14
    by: agent:claude-electrical-factcheck
    scope: facts
    notes: Checked standard sizes, 240.4(B), 210.12 AFCI history, GFCI trip level
      and NCCER Level 2 module. No errors.
---

# Breakers, Fuses, GFCI and AFCI

Every circuit in a building starts at a protective device: a breaker or a fuse. Its job is to open the circuit before too much current overheats the wire and starts a fire. Two newer devices add protection that an ordinary breaker cannot give: the GFCI, which protects people from shock, and the AFCI, which detects the small arcs that start many house fires. Choosing and sizing these devices is a daily job for an electrician, and doing it wrong is dangerous in both directions. This primer explains the kinds of overcurrent, how breakers and fuses work, their three ratings, how to size them for a conductor and a load, where GFCI and AFCI protection is required, how devices are coordinated in larger systems, and what to do when a breaker keeps tripping.

This primer teaches. It does not train or qualify you to do electrical work. It follows the 2026 NEC (NFPA 70). Check the edition and local amendments your inspector enforces.

Sister primers: [Wires, Cables and Conduit](conductors-and-raceways.md), [Grounding and Bonding](grounding-and-bonding.md), [Electrical Safety](electrical-safety.md), [Wiring a House](residential-wiring.md), [Load Calculations](load-calculations.md), [Motors and Motor Controls](motors-and-controls.md), [Troubleshooting](troubleshooting.md), [Commercial and Industrial Wiring](commercial-wiring.md), [Solar, Batteries, EV Chargers and Pools](special-equipment.md)

---

## I. What Can Go Wrong

### Three kinds of overcurrent

Overcurrent is any current above what a conductor or piece of equipment is rated to carry. It comes in three kinds (NEC Article 100):

- An **overload** is too much current in the normal path: too many heaters on one circuit, or a motor straining against a jammed load. The current might be 1.5 or 2 times the rating. Nothing is broken yet, but the wire slowly overheats.
- A **short circuit** is a fault between conductors, such as hot to neutral, with almost no resistance. The current can jump to hundreds or thousands of amps in a fraction of a second.
- A **ground fault** is a fault between a hot conductor and grounded metal or the earth. If the bonding path is good, it behaves like a short circuit and draws a large current (see [Grounding and Bonding](grounding-and-bonding.md)). If the path is through a person or damp material, the current may be small.

Overloads need a device that waits a while and then opens; short circuits need one that opens at once. Small ground-fault currents need a different device altogether.

---

## II. Breakers and Fuses

### How a breaker trips

Most breakers in buildings are **thermal-magnetic**. They have two trip elements:

- A thermal element: a strip of two metals bonded together (a bimetal) that bends as current heats it. On an overload, it bends far enough to release the latch. The bigger the overload, the faster it heats.
- A magnetic element: a coil that pulls the latch open at once when the current is very large, as in a short circuit.

This gives an **inverse time** response: the larger the current, the shorter the time to trip. Typical behavior of a small molded-case breaker (UL 489; makers' trip curves):

| Current (× breaker rating) | Typical time to trip | Element |
|---|---|---|
| 1.0 × | Never; carries it continuously | – |
| 1.35 × | Within about 1 hour | Thermal |
| 2 × | Within a few minutes | Thermal |
| About 10 × and above | Less than a cycle (1/60 s) to a few cycles | Magnetic |

Values are typical; each breaker's exact curve is published by its maker. The slow thermal response lets motors start (they draw several times their running current for a few seconds) without tripping.

### Fuses

A **fuse** is a strip of metal that melts when too much current flows through it, opening the circuit. It must then be replaced. Fuses come in many classes (such as J, RK1, RK5 and T), each with set sizes and characteristics, so the wrong fuse cannot be put in its holder.

- A **time-delay** (dual-element) fuse has a slow element that tolerates short overloads, such as motor starting, and a fast element for short circuits.
- A fast-acting fuse opens quickly at any overcurrent, to protect sensitive electronics.
- A **current-limiting** fuse opens so fast on a large fault that it cuts off the current before it reaches its peak, in less than half a cycle. This greatly reduces the energy let through, which protects equipment and reduces arc flash (Eaton 2023).

Fuses are simple and very reliable. Breakers can be reset and are easier to use as switches. Large commercial and industrial systems use both.

### The three ratings

Every breaker and fuse has three ratings, and all three must be right:

1. The ampere rating: the current it carries continuously without opening.
2. The voltage rating: it must be at least the circuit voltage. A 120/240 V breaker must not be used on a 480 V circuit.
3. The **interrupting rating**: the largest fault current it can safely open. If a fault is larger, the device may fail to open, or may explode.

The NEC requires every device to have an interrupting rating at least equal to the **available fault current** at its line terminals (NEC 110.9). Residential breakers are often rated 10,000 A (10 kAIC); commercial equipment may need 22,000, 65,000 A or more. Equipment must also be marked with the available fault current where required (NEC 110.24).

### Estimating available fault current

The largest current a fault can draw is set mostly by the transformer that feeds the building. A transformer's **impedance**, given as a percentage on its nameplate, limits the current it can deliver into a short circuit. A simple worst-case estimate is:

Fault current = full-load current ÷ (impedance % ÷ 100)

**Worked example:** A 25 kVA single-phase utility transformer at 240 V, with 2% impedance:

1. Full-load current = 25,000 ÷ 240 ≈ 104 A.
2. Fault current at its terminals ≈ 104 ÷ 0.02 ≈ 5,200 A.

The wiring between the transformer and the panel lowers this further. So a 10 kAIC panel is fine here. A large building fed by a 1,500 kVA transformer can have 30,000 A or more at its main switchboard, which is why commercial gear needs much higher ratings. An engineer does the full calculation for larger systems.

---

## III. Sizing Protection

### Protect the conductor

The basic rule: the overcurrent device protects the conductor at its ampacity (NEC 240.4). If a wire is rated 20 A, the breaker must be 20 A or less. Breakers and fuses come in **standard sizes**: 15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100, 110, 125, 150, 175 and 200 A, and larger (NEC 240.6(A)).

When a conductor's ampacity falls between two standard sizes, the **next size up** is permitted, if the device is 800 A or less and the circuit does not feed multiple receptacles for cord-and-plug loads (NEC 240.4(B)). **Example:** A conductor with an adjusted ampacity of 52 A may be protected by a 60 A breaker.

Small conductors have fixed limits whatever the table says: 15 A for 14 AWG copper, 20 A for 12 AWG and 30 A for 10 AWG (NEC 240.4(D)). Motor circuits have their own rules, because motors draw large starting currents (NEC Article 430).

### Continuous loads

A **continuous load** is one where the maximum current is expected to last 3 hours or more, such as lighting in a store, an electric water heater or an EV charger. Breakers and conductors are tested in open air, and a breaker in a crowded panel running near its rating for hours can trip or overheat.

So the NEC requires the branch circuit's overcurrent device to be rated at least **125 percent** of the continuous load plus 100% of the non-continuous load (NEC 210.20(A)). This is the "80% rule": a breaker may carry a continuous load of only 80% of its rating.

**Worked example:** An EV charger draws 32 A continuously. The breaker must be at least 32 × 1.25 = 40 A, and the conductors must have an ampacity of at least 40 A, for example 8 AWG copper at 60 °C. Turned around: a 20 A breaker may carry at most 16 A of continuous load.

---

## IV. Protecting People and Buildings

### GFCI protection

A breaker trips at many amps. A person can be killed by a few tens of milliamps. A GFCI (ground-fault circuit interrupter) protects people: it compares the current going out on the hot with the current coming back on the neutral. If about 5 mA or more is missing, the current must be leaking to ground, perhaps through a person, and the GFCI opens. It trips faster as the leakage grows, within a fraction of a second at dangerous levels (UL 943).

The NEC requires GFCI protection for people in many places. In homes, **210.8** lists receptacles in bathrooms, kitchens, garages and accessory buildings, outdoors, crawl spaces, basements, laundry areas, boathouses, near sinks, bathtubs and showers, and in indoor damp and wet locations (NFPA 70, 2026). Since the 2023 edition it covers receptacles up to 250 V, so many 240 V appliance outlets in those places need it too. Other rules require it for pools, spas, construction sites and some outdoor equipment.

GFCI protection can be a GFCI receptacle (which can also protect outlets downstream of it), a GFCI breaker, or a portable unit. Press the test button monthly; a GFCI that does not trip when tested must be replaced.

### AFCI protection

An AFCI (arc-fault circuit interrupter) protects buildings from fires caused by arcing. Arcs happen at damaged cords, nails through cables and loose connections. Two kinds matter:

- A **series arc** is in the path of the current, at a loose connection or a broken conductor. The current is limited by the load, so it may be well below the breaker's rating, but the arc can reach thousands of degrees.
- A **parallel arc** jumps between two conductors, such as hot and neutral through damaged insulation. The current can be large but comes in short bursts that may not last long enough to trip a breaker.

An AFCI watches the shape of the current for the signs of arcing, using electronics tested to UL 1699, and opens the circuit. The NEC first required AFCIs for bedrooms in the 1999 edition, effective in 2002, and has expanded the list since. Today, 210.12 requires AFCI protection for most 120 V, 15 A and 20 A branch circuits in dwellings: kitchens, family rooms, dining and living rooms, bedrooms, closets, hallways, laundry areas and similar rooms (NFPA 70, 2026). Combination AFCI/GFCI breakers give both kinds of protection.

---

## V. Larger Systems

### Selective coordination

In a large building, power flows through several levels of protection: the main breaker, a feeder breaker, a panel and a branch breaker. When a fault happens on a branch circuit, ideally only the branch breaker opens, and everything else stays on. This is **selective coordination**.

```mermaid
flowchart TD
  M["Main breaker 2,000 A<br/>should stay closed"] --> F["Feeder breaker 400 A<br/>should stay closed"]
  F --> P["Panel main 225 A<br/>should stay closed"]
  P --> B["Branch breaker 20 A<br/>opens: only this circuit goes dark"]
  B --> X["Fault"]
```

Without coordination, a large fault might trip the feeder or the main too, blacking out a whole floor or building. For most buildings this is a reliability issue. For some systems it is a code requirement: elevators, emergency systems, legally required standby systems and the essential electrical systems of hospitals must be selectively coordinated (NEC 620.62, 700.32, 701.32; Article 517). Engineers achieve it by comparing the trip curves of each device.

### Nuisance tripping

A breaker that trips again and again is telling you something. The cause may be an overload, a failing appliance, a loose connection, a ground fault, or (for AFCIs and GFCIs) a wiring error or a device that leaks a little current.

Never "fix" **nuisance tripping** by putting in a larger breaker. A 30 A breaker on 12 AWG wire lets the wire carry up to 30 A, well past its rating, and the next sign of trouble may be a fire in the wall. Instead, measure the load with a clamp meter, look for heat and loose connections, divide the loads among circuits, or test the wiring for faults. If an AFCI or GFCI keeps tripping, unplug loads one at a time to find the cause; do not replace it with a standard breaker.

---

## VI. How We Know

- **Product standards.** UL 489 (molded-case breakers), UL 248 (fuses), UL 943 (GFCIs) and UL 1699 (AFCIs) define the tests that each device must pass, including trip times and interrupting tests.
- **Fire data.** NFPA and US Consumer Product Safety Commission studies of home electrical fires showed that arcing in wiring caused many fires that breakers did not stop. This led to AFCI requirements.
- **Shock data.** The fall in household electrocutions after GFCIs were introduced in the 1970s supported each expansion of GFCI rules (CPSC).
- **Engineering calculations.** Fault current and coordination studies follow methods in IEEE standards and makers' data, checked against tests.
- **Limits.** Real breakers vary within their published bands, and real fault currents depend on the whole system. Large systems need an engineer's study.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Breakers protect people from shock." | Breakers protect wires. GFCIs protect people. |
| "If a breaker keeps tripping, put in a bigger one." | That lets the wire overheat. Find the cause. |
| "A 20 A breaker can carry 20 A of load all day." | A continuous load may be only 80% of the rating: 16 A. |
| "Any breaker that fits the panel is fine." | It must be listed for that panel and have enough interrupting rating. |
| "An AFCI is just a sensitive breaker." | It detects the shape of arcing current, which a breaker cannot. |
| "The main breaker should trip first to be safe." | In a coordinated system only the device nearest the fault opens. |

---

## VIII. Open Questions

- **AFCI cost and benefit.** How much AFCIs have cut home fires, compared with their cost and nuisance trips, is still argued in each code cycle.
- **Electronic loads.** Chargers, inverters and LED drivers can confuse AFCI and GFCI detection. Standards are changing to handle them.
- **Electronic breakers.** "Smart" breakers that measure, report and trip by software are new. How to test and list them is still being worked out.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz electrician.overcurrent-protection` to record how you did and schedule reviews.

1. [recall] What are the three kinds of overcurrent?
   <details><summary>Answer</summary>

   Overload, short circuit and ground fault.
   </details>

2. [explain] Why does a breaker have both a thermal and a magnetic element?
   <details><summary>Answer</summary>

   The thermal element trips slowly on overloads, so motors can start. The magnetic element trips at once on the very large current of a short circuit.
   </details>

3. [explain] What is the interrupting rating, and why does it matter?
   <details><summary>Answer</summary>

   The largest fault current a device can safely open. If the available fault current is larger, the device can fail or explode.
   </details>

4. [apply] A 50 kVA transformer at 240 V has 2.5% impedance. Estimate the fault current at its terminals.
   <details><summary>Answer</summary>

   Full-load current ≈ 50,000 ÷ 240 ≈ 208 A. Fault current ≈ 208 ÷ 0.025 ≈ 8,300 A.
   </details>

5. [apply] A continuous load draws 24 A. What is the smallest standard breaker allowed?
   <details><summary>Answer</summary>

   24 × 1.25 = 30 A, so a 30 A breaker.
   </details>

6. [misconception] "A GFCI protects the wiring from overloads." What is wrong?
   <details><summary>Answer</summary>

   A GFCI detects current leaking to ground (about 5 mA) to protect people. Overload protection comes from the breaker or fuse.
   </details>

7. [recall] What is selective coordination?
   <details><summary>Answer</summary>

   Arranging protective devices so that only the one nearest a fault opens, leaving the rest of the system on.
   </details>

8. [apply] A kitchen circuit on 12 AWG keeps tripping its 20 A breaker. What should you do?
   <details><summary>Answer</summary>

   Find the cause: measure the load, check for loose connections and faults, and move loads to other circuits. Never install a larger breaker on 12 AWG.
   </details>

---

## Key References

- **NFPA.** *NFPA 70: National Electrical Code*, 2026 edition, Articles 110, 210 and 240. National Fire Protection Association, 2025. https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70
- **Eaton.** *Bussmann Series Selecting Protective Devices (SPD) Handbook*, based on the 2023 NEC. Eaton, 2023. https://www.eaton.com/us/en-us/products/electrical-circuit-protection/fuses/spd.html
- **NCCER.** *Electrical Level 2 Trainee Guide*, 11th ed. Pearson, 2023. https://www.nccer.org/craft-catalog/electrical/
- **UL.** *UL 489: Molded-Case Circuit Breakers, Molded-Case Switches and Circuit-Breaker Enclosures.* UL Standards & Engagement. https://www.ulse.org/
- **UL.** *UL 943: Ground-Fault Circuit-Interrupters.* UL Standards & Engagement. https://www.ulse.org/
- **UL.** *UL 1699: Arc-Fault Circuit-Interrupters.* UL Standards & Engagement. https://www.ulse.org/
- **CPSC.** *GFCI Fact Sheet* and electrical fire reports. US Consumer Product Safety Commission. https://www.cpsc.gov/

---

## Glossary

| Term | Definition |
|------|------------|
| **Overload** | Too much current in the normal circuit path. |
| **Short circuit** | A fault between conductors with almost no resistance. |
| **Ground fault** | A fault between a hot conductor and grounded metal or earth. |
| **Thermal-magnetic** | A breaker with a heat-sensing element for overloads and a magnetic trip for shorts. |
| **Inverse time** | The larger the current, the faster the device trips. |
| **Fuse** | A device with a metal strip that melts to open the circuit. |
| **Time-delay** | A fuse that tolerates short overloads such as motor starting. |
| **Current-limiting** | A fuse that opens before a fault current reaches its peak. |
| **Interrupting rating** | The largest fault current a device can safely open. |
| **Available fault current** | The largest current a fault could draw at a point. |
| **Impedance** | A transformer's built-in opposition to current, which limits fault current. |
| **Standard sizes** | The breaker and fuse ratings listed in NEC 240.6(A). |
| **Next size up** | The rule that allows the next standard device above a conductor's ampacity, up to 800 A. |
| **Continuous load** | A load whose maximum current lasts 3 hours or more. |
| **125 percent** | The factor for continuous loads; a breaker carries only 80% continuously. |
| **GFCI** | A device that opens when about 5 mA leaks to ground; protects people. |
| **AFCI** | A device that detects arcing and opens the circuit; protects against fire. |
| **Series arc** | An arc in the current path, such as at a loose connection. |
| **Parallel arc** | An arc between two conductors through damaged insulation. |
| **Selective coordination** | Only the device nearest a fault opens. |
| **Nuisance tripping** | Repeated tripping that points to a problem to find, not a breaker to replace. |
