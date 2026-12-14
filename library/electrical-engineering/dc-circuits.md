---
type: concept-primer
title: DC Circuits
status: review
node: electrical-engineering.dc-circuits
written: 2026-12-13
reviews:
  - date: 2026-12-14
    by: agent:claude-electrical-factcheck
    scope: facts
    notes: Checked constants, all worked examples, Ohm 1827, Kirchhoff 1845,
      Thevenin 1883, SI 2019, SPICE. No errors.
---

# DC Circuits

Every electrical device is a circuit: a closed path in which a source pushes charge through parts that use its energy. A torch, a phone charger and the control board of a washing machine all follow the same few rules. This primer teaches those rules for direct current (DC), where the current flows in one direction. You will learn what current, voltage and resistance are, how Ohm's law links them, how to combine parts in series and in parallel, and how Kirchhoff's two laws let you solve any circuit. Each rule comes with a worked example. Alternating current (AC) builds on all of this and has its own primer.

Sister primers: [How Electricity Reaches You](../technology/how-electricity-reaches-you.md), [Electromagnetism and Light](../science/electromagnetism-and-light.md), [Electrical Safety](../electrician/electrical-safety.md), [AC Circuits](ac-circuits.md), [Tools, Meters and Testing](../electrician/tools-and-testing.md), [Wires, Cables and Conduit](../electrician/conductors-and-raceways.md), [Diodes and Transistors](semiconductors.md)

---

## I. Charge, Current and Voltage

### Charge and current

**Charge** is a property of particles, like mass. It comes in two kinds, positive and negative. A proton carries one unit of positive charge and an electron carries one unit of negative charge. The SI unit of charge is the coulomb (C). One electron carries about 1.6 × 10⁻¹⁹ C, so one coulomb is about 6.24 × 10¹⁸ electrons (BIPM 2019).

**Current** is the rate at which charge flows past a point. Its unit is the **ampere** (A, or "amp"): one coulomb per second. In a metal wire, the charge carriers are free electrons. A phone charger cable carries about 1–3 A. An LED indicator light needs only about 0.01–0.02 A, which is 10–20 milliamps (mA).

The electrons themselves move slowly. In a copper wire that carries a few amps, their average drift speed is less than a millimeter per second (OpenStax 2016). But the wire is already full of electrons, so when a source starts to push, all of them start to move almost at once. This is why a lamp lights immediately when you close a switch.

### Conventional current

Before scientists knew about electrons, they agreed to say that current flows from the positive terminal of a source to the negative terminal. This direction is called **conventional current**. We now know that in metal wires the electrons move the other way, from negative to positive.

Engineers still use conventional current in every circuit diagram and every textbook. The direction you choose does not change any calculation: a flow of negative charge to the left has the same effect as a flow of positive charge to the right. In this primer, "current" always means conventional current.

### Voltage

**Voltage** is the energy that each coulomb of charge gains or loses between two points. Its unit is the volt (V): one joule per coulomb. A 9 V battery gives each coulomb 9 joules of energy as the charge passes through it. The charge then gives that energy to the parts of the circuit, for example as light and heat in a lamp.

Voltage is always measured *between* two points. "The voltage at this point" has a meaning only if we agree on a reference point. Engineers call that reference **ground** and give it the value 0 V. In a battery-powered circuit, ground is usually the negative terminal of the battery. The voltage across a part is also called the voltage drop or potential difference.

### A closed loop

A **circuit** is a closed loop. Current flows out of the source, through the parts, and back into the source. If the loop is broken anywhere, current stops everywhere in that loop. A break is called an **open circuit**. A switch is a deliberate break that you can open and close.

```mermaid
flowchart TD
  B["Battery<br/>(source, 9 V)"] -->|current out of +| S["Switch<br/>(closed)"]
  S --> L["Lamp<br/>(load)"]
  L -->|current back to −| B
```

The parts of the simplest circuit are a source (a battery), a load (a lamp) and the wires that connect them. The source does not "fill up" the load with charge. The same amount of charge that leaves the source returns to it each second. Only energy is transferred.

---

## II. Resistance and Ohm's Law

### Resistance

**Resistance** is how much a part opposes the flow of current. Its unit is the ohm (Ω). A long, thin wire has more resistance than a short, thick wire of the same metal. The material matters too. Each material has a **resistivity**, written ρ (rho). The resistance of a wire is:

R = ρ × length ÷ cross-sectional area

Copper has a resistivity of about 1.68 × 10⁻⁸ Ω·m (OpenStax 2016). **Worked example:** 100 m of copper wire with a cross-section of 1.5 mm² (1.5 × 10⁻⁶ m²) has R = 1.68 × 10⁻⁸ × 100 ÷ 1.5 × 10⁻⁶ ≈ 1.1 Ω. That is small, but it is not zero. At 10 A, the wire turns about 110 W into heat (see Power, below). This is why long cable runs need thicker wire.

Plastics and rubber have a resistivity more than 10²⁰ times higher than copper. They are used as insulation.

### Ohm's law

**Ohm's law** says that the current through a resistor is proportional to the voltage across it:

V = I × R, so I = V ÷ R and R = V ÷ I

**Worked example 1:** A 450 Ω resistor is connected across a 9 V battery. The current is I = 9 ÷ 450 = 0.02 A, or 20 mA.

**Worked example 2 (choose a resistor for an LED):** An LED needs about 20 mA, and about 2 V appears across it when it is on. With a 9 V battery, the resistor in series with the LED must take the other 7 V. So R = 7 V ÷ 0.02 A = 350 Ω. Resistors come in standard values, so you pick the next value up, 390 Ω. The current is then 7 ÷ 390 ≈ 18 mA, which is safe for the LED.

Parts that obey Ohm's law, such as resistors and metal wires at a steady temperature, are called ohmic. Many parts are not ohmic. An LED passes almost no current below about 2 V and then a lot of current just above it. A lamp filament's resistance rises as it heats up. Ohm's law still defines resistance as V ÷ I at a given moment, but for these parts the value changes.

### Power

**Power** is the rate at which a part converts electrical energy into another form, such as heat, light or motion. Its unit is the **watt** (W): one joule per second.

P = V × I

Combine this with Ohm's law and you get two more forms: P = I² × R and P = V² ÷ R.

**Worked example:** A 4 Ω heating element is connected to a 12 V supply. The current is 12 ÷ 4 = 3 A. The power is 12 × 3 = 36 W. Check with the other form: I² × R = 3² × 4 = 36 W.

Resistors turn all their electrical energy into heat. Each resistor has a power rating, for example ¼ W. If a ¼ W resistor had to carry the 36 W of this example, it would burn within seconds. When you choose a part, always check that the power is well below its rating.

### Real sources

An ideal **source** keeps the same voltage whatever current you take from it. Real batteries and power supplies are not ideal. A battery behaves like an ideal source in series with a small **internal resistance**. When a large current flows, some voltage is lost inside the battery, and the voltage at its terminals drops.

**Worked example:** A car battery has an open-circuit voltage of 12.6 V and an internal resistance of about 0.01 Ω. The starter motor draws 200 A. The voltage lost inside is 200 × 0.01 = 2 V, so the terminals show only about 10.6 V while the engine is cranking. This is why the headlights dim when you start the car. As a battery ages or gets cold, its internal resistance rises and the drop becomes larger.

---

## III. Series and Parallel

### Series circuits

Parts are in **series** when they are connected end to end in one path. The same current flows through each of them. Their resistances add:

R_total = R1 + R2 + R3 + …

The source voltage divides among the parts in proportion to their resistance. Two resistors in series make a **voltage divider**, the most common way to get a smaller voltage from a larger one.

```mermaid
flowchart TD
  P["+12 V"] --> R1["R1 = 8 kΩ"]
  R1 --> M(("Vout"))
  M --> R2["R2 = 4 kΩ"]
  R2 --> G["Ground (0 V)"]
```

**Worked example:** In the divider above, R_total = 8 kΩ + 4 kΩ = 12 kΩ. The current is 12 V ÷ 12 kΩ = 1 mA. The voltage across R2 is 1 mA × 4 kΩ = 4 V, so Vout = 4 V. The general rule is Vout = Vin × R2 ÷ (R1 + R2) = 12 × 4 ÷ 12 = 4 V.

A weakness of series circuits: if one part opens, the whole loop stops. Old strings of Christmas lights went dark when one bulb failed for this reason.

### Parallel circuits

Parts are in **parallel** when both their ends connect to the same two points. Each part has the same voltage across it. The currents through the parts add up to the total current. The **equivalent resistance** of parallel parts is always smaller than the smallest of them:

1 ÷ R_total = 1 ÷ R1 + 1 ÷ R2 + …

For two resistors, a short form is R_total = (R1 × R2) ÷ (R1 + R2), "product over sum".

**Worked example:** A 6 Ω and a 3 Ω resistor are in parallel across 12 V. Each one has 12 V across it. The currents are 12 ÷ 6 = 2 A and 12 ÷ 3 = 4 A, so the total is 6 A. The equivalent resistance is (6 × 3) ÷ (6 + 3) = 2 Ω. Check: 12 V ÷ 2 Ω = 6 A.

The outlets and lights in a building are wired in parallel. Each device gets the full supply voltage, and you can switch one off without affecting the others. Every extra device adds current, so the total current in the supply wire rises.

### Reducing a network

Many circuits mix series and parallel parts. To find the total current, replace groups of parts with their equivalent resistance, one step at a time, until one resistor is left. Then work back out to find each current and voltage.

```mermaid
flowchart TD
  A["Find a group that is<br/>purely series or<br/>purely parallel"] --> B["Replace it with its<br/>equivalent resistance"]
  B --> C{"One resistor<br/>left?"}
  C -->|no| A
  C -->|yes| D["Total current =<br/>V ÷ R_total"]
  D --> E["Work back out:<br/>voltages and currents<br/>in each part"]
```

**Worked example:** A 12 V source feeds R1 = 4 Ω in series with a parallel pair, R2 = 6 Ω and R3 = 3 Ω.

1. The parallel pair has an equivalent resistance of 2 Ω (from the example above).
2. That 2 Ω is in series with R1, so R_total = 4 + 2 = 6 Ω.
3. The total current is 12 ÷ 6 = 2 A. All of it flows through R1.
4. The voltage across R1 is 2 A × 4 Ω = 8 V. The rest, 4 V, is across the pair.
5. The currents in the pair are 4 ÷ 6 ≈ 0.67 A in R2 and 4 ÷ 3 ≈ 1.33 A in R3. They add to 2 A, as they must.

### Short circuits

A **short circuit** is a path with almost no resistance between two points that should have a voltage between them. By Ohm's law, a very small resistance means a very large current. If a metal spanner touches both terminals of a car battery, the current can be hundreds or even thousands of amps, limited only by the battery's internal resistance. The spanner can get red hot and the battery can be damaged or burst.

In a building, a short circuit is a fault between conductors. Fuses and circuit breakers exist to open the circuit before the large current overheats the wiring. The [Electrical Safety](../electrician/electrical-safety.md) primer covers the danger to people.

---

## IV. Kirchhoff's Laws

### Kirchhoff's current law

A **node** is a point where two or more parts connect. **Kirchhoff's current law** (KCL) says that the total current flowing into a node equals the total current flowing out. Charge cannot pile up at a point or disappear, so what goes in must come out. Gustav Kirchhoff published this law and the voltage law in 1845 (Kirchhoff 1845).

**Example:** In the reducing-a-network example, 2 A flows into the node where R2 and R3 meet. 0.67 A leaves through R2 and 1.33 A leaves through R3. In: 2 A. Out: 0.67 + 1.33 = 2 A.

### Kirchhoff's voltage law

A **loop** is any closed path around a circuit. **Kirchhoff's voltage law** (KVL) says that the voltages around any loop add to zero. Count a rise in voltage (through a source from − to +) as positive and a drop (across a resistor in the direction of current) as negative. KVL follows from conservation of energy: a charge that goes around a loop and returns to its start has the same energy it began with.

**Example:** In the same circuit, go around the loop through the source, R1 and R3. Rise of 12 V in the source, drop of 8 V across R1, drop of 4 V across R3: 12 − 8 − 4 = 0.

### Nodal analysis

Series-parallel reduction does not work for every circuit. **Nodal analysis** is a method that works for all of them:

1. Choose one node as ground (0 V).
2. Give each other unknown node a voltage name, such as V_A.
3. At each unknown node, write KCL. Use Ohm's law for each current: the current through a resistor is (voltage at one end − voltage at the other end) ÷ R.
4. Solve the equations.

**Worked example:** Use the same circuit again. Call the node between R1 and the pair V_A. The current into the node through R1 is (12 − V_A) ÷ 4. The currents out are V_A ÷ 6 and V_A ÷ 3. KCL gives:

(12 − V_A) ÷ 4 = V_A ÷ 6 + V_A ÷ 3

Multiply both sides by 12: 3(12 − V_A) = 2V_A + 4V_A, so 36 = 9V_A and V_A = 4 V. This is the same answer as before. Circuit simulators such as SPICE use a form of this method to solve circuits with thousands of nodes (Nagel 1975).

---

## V. Circuit Tools

### Thevenin equivalents

**Thevenin**'s theorem says that any linear circuit, seen from two terminals, acts like one voltage source V_th in series with one resistor R_th. Léon Charles Thévenin published it in 1883 (Hambley 2018). To find them:

- V_th is the voltage between the terminals with nothing connected (the open-circuit voltage).
- R_th is the resistance between the terminals when every voltage source is replaced by a wire.

**Worked example:** Take the 12 V divider with R1 = 8 kΩ and R2 = 4 kΩ. With nothing connected, Vout = 4 V, so V_th = 4 V. With the source replaced by a wire, R1 and R2 are in parallel between the terminals: R_th = (8 × 4) ÷ (8 + 4) ≈ 2.67 kΩ. Now connect a 10 kΩ load. The load sees a 4 V source behind 2.67 kΩ, so its voltage is 4 × 10 ÷ (10 + 2.67) ≈ 3.16 V, not 4 V. The Thevenin equivalent shows at once why a divider's output sags under load.

**Norton**'s theorem gives the same circuit as a current source I_N = V_th ÷ R_th in parallel with R_th. For the divider above, I_N = 4 V ÷ 2.67 kΩ = 1.5 mA. The two forms are interchangeable. For larger circuits, engineers write Kirchhoff's current law at each node (nodal analysis) or Kirchhoff's voltage law around each loop (mesh analysis), and solve the equations, often with circuit simulation software such as SPICE.

### Superposition

The principle of **superposition** says that in a linear circuit with several sources, the voltage or current anywhere is the sum of the effects of each source acting alone. To turn a voltage source off, replace it with a wire.

**Worked example:** A 10 V source and a 5 V source each connect through a 1 kΩ resistor to a node A. A third 1 kΩ resistor goes from A to ground.

1. The 10 V source alone: the other two resistors are in parallel (500 Ω). V_A = 10 × 500 ÷ 1500 ≈ 3.33 V.
2. The 5 V source alone: by the same reasoning, V_A = 5 × 500 ÷ 1500 ≈ 1.67 V.
3. Both together: V_A = 3.33 + 1.67 = 5 V.

Check with nodal analysis: (10 − V_A) + (5 − V_A) = V_A (in mA, with all resistors 1 kΩ), so V_A = 5 V. Superposition does not work for power, because power depends on the square of the current.

---

## VI. Capacitors and Time

### Capacitors and the RC time constant

A **capacitor** is two conductors separated by an insulator. When a voltage is applied, charge collects on the plates, and the capacitor stores energy in the electric field between them. Its capacitance C, in farads (F), is the charge stored per volt. Practical values range from picofarads to thousands of microfarads.

When a capacitor charges through a resistor, its voltage does not jump at once. It rises fast at first and then more slowly. The **time constant** τ (tau) = R × C sets the pace. After one time constant, the capacitor reaches about 63% of the source voltage; after five, it is above 99% and is treated as full (OpenStax 2016).

```mermaid
---
config:
  xyChart:
    width: 340
    height: 300
  themeVariables:
    xyChart:
      plotColorPalette: "#2563eb"
---
xychart-beta
  title "Charging from 9 V, tau = RC = 1 s"
  x-axis "Time (s)" [0, 1, 2, 3, 4, 5]
  y-axis "Capacitor voltage (V)" 0 --> 9
  line [0, 5.69, 7.78, 8.55, 8.84, 8.94]
```

**Worked example:** R = 10 kΩ and C = 100 µF give τ = 10,000 × 0.0001 = 1 s. From a 9 V source, the voltage is 5.7 V after 1 s and 8.9 V after 5 s. In a DC circuit, once a capacitor is full, no more current flows through it: it acts as an open circuit. RC circuits set the timing in blinking lights, smooth the output of power supplies, and filter noise from signals.

An inductor in series with a resistor behaves the same way, but for current. When the voltage is switched on, the current rises toward V ÷ R along the same curve, with a time constant τ = L ÷ R. When the current through an inductor is suddenly interrupted, the inductor makes a high voltage spike to keep the current flowing. This is why relay coils need a flyback diode (see [Diodes and Transistors](semiconductors.md)).

---

## VII. Measuring and Drawing Circuits

### Meters

A **voltmeter** measures the voltage between two points, so you connect it in parallel with the part, across its two ends. A good voltmeter has a very high resistance (about 10 MΩ for a digital meter), so it draws almost no current and does not change the circuit (Horowitz and Hill 2015).

An **ammeter** measures the current through a part, so you must break the circuit and connect the ammeter in series. It has a very low resistance so that it does not reduce the current. Never connect an ammeter across a source: its low resistance makes a short circuit.

A **multimeter** combines a voltmeter, an ammeter and an ohmmeter in one tool. To measure resistance, the part must be disconnected from power, because the meter supplies its own small test current.

### Schematics

A **schematic** is a diagram that shows how parts are connected, using standard symbols: a zigzag or a small rectangle for a resistor, long and short lines for a battery, a circle with a cross for a lamp, and a triangle with a bar for a diode. Lines are wires. A dot shows where wires join; lines that cross without a dot do not connect.

A schematic shows connections, not layout. Two parts drawn far apart may sit next to each other on a real board, and the length of a line means nothing. To read a schematic, trace each loop from the source and back, and name the nodes. Then apply the tools in this primer.

---

## VIII. How We Know

- **Experiments.** Georg Ohm measured current against voltage in wires of different lengths and published the law in 1827 (Ohm 1827). It has been confirmed in every lab course since.
- **Conservation laws.** Kirchhoff's laws follow from conservation of charge and of energy, two of the best-tested laws of physics (Kirchhoff 1845).
- **Units.** Since 2019 the ampere is defined by fixing the charge of the electron, so current can be measured against a constant of nature (BIPM 2019).
- **Simulation.** Circuit simulators such as SPICE, built on nodal analysis, predict the behavior of chips with billions of transistors before they are made (Nagel 1975).
- **Limits.** Ohm's law is a model, not a law of nature. It fails for diodes, transistors, very hot conductors and very small wires where quantum effects matter.

---

## IX. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A lamp uses up current, so less current comes out than goes in." | The same current flows in and out (KCL). The lamp uses energy, not charge. |
| "Electrons race through the wire at near the speed of light." | Electrons drift at less than a millimeter per second. The push travels fast because the wire is already full of electrons. |
| "A battery always gives the same current." | A battery gives a roughly fixed voltage. The current depends on the resistance of the circuit. |
| "Adding a resistor in parallel increases the total resistance." | It adds another path, so the total resistance falls and the total current rises. |
| "Voltage flows through a circuit." | Current flows. Voltage is a difference in energy per charge between two points. |
| "A short circuit means less current." | A short has almost no resistance, so the current becomes very large. |

---

## X. Open Questions

DC circuit theory is settled. The open questions are at its edges:

- **Room-temperature superconductors.** Some materials have zero resistance when very cold. A material that does this at room temperature would change power cables and machines, but no claim of one has yet been confirmed.
- **Very small conductors.** In wires a few atoms wide, quantum effects change how current flows, and the simple rules of this primer need correction.
- **Better energy storage.** Engineers still look for batteries and capacitors that store more energy, charge faster and last longer.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz electrical-engineering.dc-circuits` to record how you did and schedule reviews.

1. [recall] State Ohm's law and the units of each quantity.
   <details><summary>Answer</summary>

   V = I × R. Voltage in volts, current in amperes, resistance in ohms.
   </details>

2. [apply] A 12 V supply drives 0.5 A through a heater. What is its resistance and its power?
   <details><summary>Answer</summary>

   R = 12 ÷ 0.5 = 24 Ω. P = 12 × 0.5 = 6 W.
   </details>

3. [apply] What is the equivalent resistance of 10 Ω and 40 Ω in parallel?
   <details><summary>Answer</summary>

   (10 × 40) ÷ (10 + 40) = 400 ÷ 50 = 8 Ω, smaller than either one.
   </details>

4. [explain] Why does Kirchhoff's current law have to be true?
   <details><summary>Answer</summary>

   Charge is conserved and cannot pile up at a node, so the charge that flows in each second must flow out.
   </details>

5. [apply] A voltage divider has R1 = 3 kΩ on top and R2 = 1 kΩ to ground, fed from 8 V. What is Vout?
   <details><summary>Answer</summary>

   Vout = 8 × 1 ÷ (3 + 1) = 2 V.
   </details>

6. [explain] Why do a car's headlights dim when the starter motor runs?
   <details><summary>Answer</summary>

   The starter draws a very large current. The battery's internal resistance turns that current into a voltage drop inside the battery, so less voltage reaches the lights.
   </details>

7. [misconception] "The bulb nearest the battery in a series circuit gets the most current." What is wrong?
   <details><summary>Answer</summary>

   In a series circuit the same current flows through every part. Current is not used up along the way.
   </details>

8. [recall] How do you connect a voltmeter and an ammeter to measure a resistor?
   <details><summary>Answer</summary>

   The voltmeter goes in parallel, across the resistor. The ammeter goes in series, in the path of the current.
   </details>

---

## Key References

- **OpenStax.** *University Physics Volume 2*, chapters 9 (Current and Resistance) and 10 (Direct-Current Circuits). Rice University, 2016. https://openstax.org/books/university-physics-volume-2/pages/9-introduction
- **Hambley, A. R.** *Electrical Engineering: Principles and Applications*, 7th ed. Pearson, 2018.
- **Horowitz, P., and Hill, W.** *The Art of Electronics*, 3rd ed. Cambridge University Press, 2015.
- **College Board.** *AP Physics 2: Algebra-Based Course and Exam Description.* 2024. https://apcentral.collegeboard.org/courses/ap-physics-2
- **BIPM.** *The International System of Units (SI)*, 9th ed. Bureau International des Poids et Mesures, 2019. https://www.bipm.org/en/publications/si-brochure
- **Nagel, L. W.** *SPICE2: A Computer Program to Simulate Semiconductor Circuits.* Memorandum ERL-M520, University of California, Berkeley, 1975.
- **Ohm, G. S.** *Die galvanische Kette, mathematisch bearbeitet.* Berlin: T. H. Riemann, 1827.
- **Kirchhoff, G.** "Ueber den Durchgang eines elektrischen Stromes durch eine Ebene, insbesondere durch eine kreisförmige." *Annalen der Physik* 64, 1845.

---

## Glossary

| Term | Definition |
|------|------------|
| **Charge** | A property of particles, positive or negative, measured in coulombs. |
| **Current** | The rate of flow of charge. |
| **Ampere** | The unit of current: one coulomb per second. |
| **Conventional current** | Current taken to flow from + to −, opposite to electron flow. |
| **Voltage** | Energy per unit charge between two points, in volts. |
| **Ground** | The reference point of a circuit, taken as 0 V. |
| **Circuit** | A closed loop through which current flows. |
| **Open circuit** | A break in a loop, so no current flows. |
| **Resistance** | Opposition to current, in ohms. |
| **Resistivity** | How strongly a material opposes current, for a standard size. |
| **Ohm's law** | V = I × R. |
| **Power** | The rate of energy conversion: P = V × I. |
| **Internal resistance** | The resistance inside a real source that makes its voltage sag under load. |
| **Series** | Connected end to end in one path; same current. |
| **Parallel** | Connected across the same two points; same voltage. |
| **Equivalent resistance** | One resistance that can replace a group of resistors. |
| **Voltage divider** | Two series resistors that give a fraction of the input voltage. |
| **Short circuit** | A path with almost no resistance, so the current is very large. |
| **Kirchhoff's current law** | Current into a node equals current out. |
| **Kirchhoff's voltage law** | Voltages around any loop add to zero. |
| **Nodal analysis** | Solving a circuit by writing KCL at each node. |
| **Thevenin equivalent** | One source and one resistor that act like a whole circuit at two terminals. |
| **Superposition** | Adding the effects of each source acting alone. |
| **Capacitor** | A part that stores charge and energy in an electric field. |
| **Time constant** | τ = R × C: the time to reach about 63% of the final voltage. |
