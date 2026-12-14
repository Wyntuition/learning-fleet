---
type: concept-primer
title: Diodes and Transistors
status: review
node: electrical-engineering.semiconductors
written: 2026-12-14
reviews: []
---

# Diodes and Transistors

Every phone, computer, LED bulb and solar panel is built from semiconductors. By adding tiny amounts of other elements to pure silicon, engineers make materials whose conduction they can control. Join two kinds of silicon and you get a diode, which lets current flow one way. Add a third layer, or a control electrode, and you get a transistor, a switch with no moving parts that can turn on and off billions of times a second, or an amplifier that makes a weak signal strong.

This primer explains what a semiconductor is, how doping and the pn junction work, how diodes rectify AC and make light, how the two main kinds of transistor work, and how a transistor is used as a switch and as an amplifier. It builds on [DC Circuits](dc-circuits.md).

Sister primers: [DC Circuits](dc-circuits.md), [AC Circuits](ac-circuits.md), [Amplifiers and Op-Amps](analog-electronics.md), [Digital Electronics](digital-electronics.md), [How Computers Work](../technology/how-computers-work.md)

---

## I. Semiconductors

### Between a conductor and an insulator

In a metal, many electrons are free to move, so it conducts well. In an insulator such as glass, almost every electron is tightly bound, so it hardly conducts. A **semiconductor** is in between. Pure **silicon**, the most used semiconductor, conducts a little, and more when it is warmed or lit.

Physicists explain this with energy bands. Electrons in a solid can only have energies in certain bands. To conduct, an electron must jump from the full valence band to the empty conduction band, across an energy gap called the **band gap**. In silicon, the band gap is about 1.1 electron-volts: small enough that heat and light lift some electrons across it, but large enough that pure silicon is a poor conductor at room temperature. In an insulator the gap is much larger; in a metal there is no gap.

Each silicon atom has four outer electrons and shares them with four neighbors in a crystal. This regular crystal is the starting point for every chip.

### Doping: n-type and p-type

Pure silicon is not very useful by itself. Engineers add tiny amounts of other elements, a process called **doping**, often about one atom in a million or less.

- Add phosphorus, which has five outer electrons. Four bond with silicon and the fifth is free to move. This is **n-type** silicon: its extra charge carriers are negative electrons.
- Add boron, which has three outer electrons. One bond is missing an electron. This gap is called a **hole**, and a nearby electron can jump into it, which moves the hole the other way. A hole acts like a moving positive charge. This is **p-type** silicon.

Both kinds of doped silicon are still electrically neutral overall. What changes is how many carriers are free to move, and by doping different regions of one crystal differently, engineers build devices.

---

## II. Diodes

### The pn junction

Make one side of a silicon crystal p-type and the other n-type, and you get a **pn junction**. Near the boundary, free electrons from the n side move across and fill holes on the p side. This leaves a thin layer with no free carriers, called the **depletion region**. The fixed charges left behind make an electric field across it, which acts as a barrier.

```mermaid
flowchart TD
  P["p-type side<br/>holes free to move<br/>(anode)"] --> D["Depletion region<br/>no free carriers,<br/>built-in electric field"]
  D --> N["n-type side<br/>electrons free to move<br/>(cathode)"]
```

The barrier is the key to the diode. Push current one way and it shrinks; push the other way and it grows. A diode is a pn junction with two leads: the anode on the p side and the cathode on the n side. On a diode, a stripe marks the cathode.

### Forward and reverse bias

Connect the anode to the positive terminal, and the diode is in **forward bias**. The applied voltage pushes against the barrier. Below about 0.6 V almost no current flows; above about **0.7 V** for silicon, the current rises steeply, and a small voltage increase gives a large current increase.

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
  title "Silicon diode, forward bias"
  x-axis "Voltage (V)" ["0", "0.2", "0.4", "0.5", "0.6", "0.65", "0.7", "0.75"]
  y-axis "Current (mA)" 0 --> 30
  line [0, 0, 0.01, 0.1, 1, 4, 10, 30]
```

Reverse the connection and the diode is in **reverse bias**. The barrier grows, and only a tiny leakage current flows, often nanoamps. If the reverse voltage is too high, the diode breaks down and conducts heavily, which destroys an ordinary diode.

For circuit work, a simple model is enough: a forward-biased silicon diode is a closed switch with a 0.7 V drop, and a reverse-biased one is an open switch.

### Rectifiers

The most common use of diodes is a **rectifier**, which turns AC into DC. Every phone charger and computer power supply starts with one.

```mermaid
flowchart TD
  A["AC in<br/>(sine wave)"] --> B["Bridge of four diodes<br/>flips the negative halves"]
  B --> C["Pulsing DC<br/>(all positive humps)"]
  C --> D["Smoothing capacitor<br/>fills the gaps"]
  D --> E["DC with small ripple"]
```

A single diode gives half-wave rectification: it passes the positive half of each cycle and blocks the negative half. A **bridge** of four diodes gives full-wave rectification: in each half cycle, two of the diodes conduct, so current always flows the same way through the load.

The output is a series of positive humps. A large **smoothing** capacitor charges to the peak of each hump and supplies the load between them, leaving only a small ripple. With 12 V RMS in, the peak is 12 × 1.414 ≈ 17 V, minus two diode drops (1.4 V) in a bridge, so the capacitor charges to about 15.6 V.

### LEDs, solar cells and Zener diodes

Some diodes are made for special jobs:

- An **LED** (light-emitting diode) gives off light when forward biased. Electrons fall across the band gap and release their energy as light. The color depends on the band gap of the material: red LEDs drop about 2 V, blue and white ones about 3 V. LEDs are much more efficient than filament bulbs.
- A **solar cell** works the other way. Light knocks electrons across the band gap near a pn junction, and the junction's field pushes them out as current. One silicon cell gives about 0.5 to 0.6 V, so panels connect many cells in series.
- A **Zener** diode is made to break down safely at a set reverse voltage, such as 5.1 V. In reverse bias, it holds that voltage across itself over a range of currents, so it is used as a simple voltage reference.

### Sizing an LED's resistor

An LED must have something to limit its current, because above its **forward voltage** its current rises steeply and it burns out. The simplest way is a **series resistor**.

**Worked example.** A red LED with a forward voltage of 2.0 V should carry 10 mA from a 5 V supply.

- The resistor must drop 5 − 2.0 = 3.0 V.
- R = V ÷ I = 3.0 ÷ 0.010 = 300 Ω. Use the next standard size, 330 Ω, which gives about 9 mA.
- The resistor's power is 3.0 V × 0.009 A ≈ 0.027 W, so a small 0.25 W resistor is fine.

LED bulbs for lighting use a driver circuit that controls the current directly, which is more efficient.

---

## III. Transistors

### The bipolar junction transistor

The first transistors, from 1947, were bipolar. A **BJT** (bipolar junction transistor) is a sandwich of three doped layers, n-p-n or p-n-p, with a lead on each: the **emitter**, the thin middle **base**, and the **collector**.

In an NPN transistor, a small current into the base lets a much larger current flow from the collector to the emitter. The ratio is the **current gain**, called β (beta) or h_FE, often about 100:

I_C = β × I_B

So 1 mA into the base can control about 100 mA through the collector. The base-emitter junction is a diode, so the base must be about 0.7 V above the emitter for the transistor to conduct.

### The MOSFET

Almost every transistor made today is a MOSFET (metal-oxide-semiconductor field-effect transistor). A **MOSFET** has three terminals: the **gate**, the **drain** and the **source**. The gate sits on a very thin layer of insulating oxide over the silicon, so almost no current flows into it.

When the gate voltage rises above the **threshold voltage**, typically 1 to 4 V for power MOSFETs and lower for those in chips, its electric field draws carriers to the surface of the silicon and forms a conducting channel between drain and source. The higher the gate voltage, the lower the channel's resistance.

Because a MOSFET is controlled by voltage, not current, it needs almost no power to hold it on. This is why chips can pack billions of them. Power MOSFETs switch tens of amperes with an on-resistance of a few milliohms.

---

## IV. Using Transistors

### The transistor as a switch

The most common job of a transistor is a **switch**. Fully on (in saturation for a BJT), it has a small voltage across it; fully off, almost no current flows. Either way, it wastes little power.

A small logic signal, for example 3.3 V from a microcontroller pin that can supply only a few milliamps, can switch a load that needs much more current, such as a motor, a relay or a strip of LEDs:

- Connect the load between the supply and the drain of an N-channel MOSFET, and the source to ground.
- Drive the gate from the logic pin, through a small resistor. Choose a "logic-level" MOSFET that turns fully on at 3.3 V.
- If the load is a coil, such as a relay or a motor, connect a **flyback diode** across it, pointing back to the supply. When the transistor turns off, the coil's current keeps flowing for a moment, and without a path it makes a voltage spike that can destroy the transistor. The diode gives that current a safe path.

See [Microcontrollers and Embedded Systems](microcontrollers.md) for how a program drives these switches.

### The transistor as an amplifier

Between fully off and fully on, a transistor acts as an **amplifier**. In this **active region**, a small change in base current (BJT) or gate voltage (MOSFET) makes a proportional, larger change in collector or drain current. A resistor in the collector turns that current change into a larger voltage change.

A single transistor amplifier can have a voltage gain of tens to hundreds. To work well, it must be biased: resistors set a steady operating point in the middle of the active region, so the signal can swing up and down without hitting off or saturation. Real amplifiers combine many transistors, and most designers today use op-amps, built from them, instead (see [Amplifiers and Op-Amps](analog-electronics.md)).

### From one transistor to billions

```mermaid
flowchart TD
  A["1947: first transistor<br/>(Bell Labs)"] --> B["1958-59: integrated<br/>circuit (Kilby, Noyce)"]
  B --> C["1959: MOSFET<br/>(Atalla and Kahng)"]
  C --> D["1963: CMOS logic<br/>(Wanlass)"]
  D --> E["1965: Moore's<br/>prediction"]
  E --> F["1971: Intel 4004,<br/>about 2,300 transistors"]
  F --> G["2020s: chips with more<br/>than 100 billion transistors"]
```

In 1947, John Bardeen, Walter Brattain and William Shockley at Bell Labs made the first transistor. In 1958 and 1959, Jack Kilby and Robert Noyce made the first **integrated circuit**: several transistors and their connections on one piece of semiconductor. Mohamed Atalla and Dawon Kahng made the first MOSFET in 1959.

**CMOS** (complementary MOS) logic pairs an N-channel and a P-channel MOSFET so that one is always off, and the pair draws almost no current except while switching. Almost all chips use it today. In 1965, Gordon **Moore** predicted that the number of transistors on a chip would keep doubling at a steady rate, later stated as about every two years. The trend held for decades. It has slowed as transistors approach the size of a few dozen atoms.

---

## V. How We Know

- **Quantum physics.** Band theory, developed in the 1930s, explains why silicon is a semiconductor and how doping works. It predicts measured properties such as the band gap.
- **Measurement.** Diode and transistor curves are measured with curve tracers, and every datasheet gives the measured values for its part.
- **The 1956 Nobel Prize.** Bardeen, Brattain and Shockley won the Nobel Prize in Physics for the transistor, after their results were repeated by labs around the world.
- **Industry data.** Transistor counts of real chips track Moore's prediction over 50 years.
- **Limits.** The simple models (0.7 V drop, constant β) are approximations. β varies widely between parts and with temperature, so good designs do not depend on its exact value.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Holes are just missing electrons, so they do not matter." | Holes move and carry current like positive charges; p-type devices depend on them. |
| "A diode conducts as soon as any forward voltage is applied." | A silicon diode needs about 0.6 to 0.7 V before significant current flows. |
| "You can connect an LED straight to a battery." | Without a resistor or driver, its current rises until it burns out. |
| "A transistor makes energy to amplify." | It controls energy from the power supply; the signal only steers it. |
| "A MOSFET gate needs current to stay on." | The gate is insulated; it needs voltage, and current only to charge it when switching. |
| "Moore's law is a law of nature." | It was a prediction about industry progress, and it has slowed. |

---

## VII. Open Questions

- **Beyond silicon.** Wide-band-gap materials such as silicon carbide and gallium nitride now lead in power electronics and fast chargers. Which materials will follow silicon for logic is still open.
- **The end of shrinking.** Transistors are a few nanometers across. New shapes (gate-all-around) and stacking chips in 3D extend progress, but how far is unknown.
- **New devices.** Spintronics, two-dimensional materials and quantum devices are studied as successors, but none is yet ready to replace CMOS.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz electrical-engineering.semiconductors` to record how you did and schedule reviews.

1. [recall] What is the difference between n-type and p-type silicon?
   <details><summary>Answer</summary>

   n-type is doped with an element such as phosphorus and has extra free electrons. p-type is doped with an element such as boron and has holes, which act as positive carriers.
   </details>

2. [explain] Why does a diode conduct in only one direction?
   <details><summary>Answer</summary>

   The pn junction has a depletion region with a built-in field. Forward bias shrinks the barrier and lets current flow; reverse bias widens it and blocks current.
   </details>

3. [apply] A bridge rectifier is fed 24 V RMS. About what DC voltage does its smoothing capacitor charge to?
   <details><summary>Answer</summary>

   Peak = 24 × 1.414 ≈ 33.9 V, minus two diode drops (1.4 V), about 32.5 V.
   </details>

4. [apply] A blue LED drops 3.0 V and should carry 15 mA from a 9 V battery. What resistor do you need?
   <details><summary>Answer</summary>

   (9 − 3.0) ÷ 0.015 = 400 Ω; use 390 Ω or 470 Ω.
   </details>

5. [apply] An NPN transistor has β = 150. What collector current does a base current of 0.2 mA allow?
   <details><summary>Answer</summary>

   150 × 0.2 mA = 30 mA (if the circuit allows that much).
   </details>

6. [explain] Why must a relay coil driven by a transistor have a flyback diode?
   <details><summary>Answer</summary>

   When the transistor turns off, the coil's current makes a voltage spike that can destroy the transistor. The diode gives that current a safe path.
   </details>

7. [misconception] "A transistor amplifier creates extra energy." What is wrong?
   <details><summary>Answer</summary>

   The energy comes from the power supply. The small input signal controls how much flows.
   </details>

---

## Key References

- **Sedra, A. S., and Smith, K. C.** *Microelectronic Circuits*, 8th ed. Oxford University Press, 2020.
- **Horowitz, P., and Hill, W.** *The Art of Electronics*, 3rd ed. Cambridge University Press, 2015.
- **OpenStax.** *University Physics Volume 3*, chapter 9, Condensed Matter Physics. Rice University, 2016. https://openstax.org/books/university-physics-volume-3/pages/9-introduction
- **Nobel Prize Outreach.** The Nobel Prize in Physics 1956. https://www.nobelprize.org/prizes/physics/1956/summary/
- **Computer History Museum.** *The Silicon Engine*: timeline of semiconductors in computers. https://www.computerhistory.org/siliconengine/

---

## Glossary

| Term | Definition |
|------|------------|
| **Semiconductor** | A material whose conduction is between a conductor and an insulator and can be controlled. |
| **Silicon** | The most used semiconductor, with four outer electrons. |
| **Band gap** | The energy an electron needs to jump into the conduction band; about 1.1 eV in silicon. |
| **Doping** | Adding small amounts of other elements to change a semiconductor's carriers. |
| **N-type** | Silicon doped to have extra free electrons. |
| **P-type** | Silicon doped to have holes. |
| **Hole** | A missing electron in a bond, which moves like a positive charge. |
| **Pn junction** | The boundary between p-type and n-type regions in one crystal. |
| **Depletion region** | The thin layer at a junction with no free carriers. |
| **Forward bias** | Anode positive: the barrier shrinks and current flows. |
| **Reverse bias** | Cathode positive: the barrier grows and current is blocked. |
| **0.7 V** | The typical forward voltage drop of a silicon diode. |
| **Rectifier** | A circuit that turns AC into DC. |
| **Bridge** | Four diodes arranged for full-wave rectification. |
| **Smoothing** | Using a capacitor to fill the gaps between rectified humps. |
| **LED** | A diode that gives off light when forward biased. |
| **Solar cell** | A pn junction that makes current from light. |
| **Zener** | A diode that holds a set voltage in reverse breakdown. |
| **Forward voltage** | The voltage across a diode or LED when it conducts. |
| **Series resistor** | A resistor that limits an LED's current. |
| **BJT** | A bipolar junction transistor, controlled by base current. |
| **Emitter** | The BJT terminal that current leaves (NPN). |
| **Base** | The thin middle layer of a BJT that controls it. |
| **Collector** | The BJT terminal that the main current enters (NPN). |
| **Current gain** | β, the ratio of collector current to base current. |
| **MOSFET** | A field-effect transistor controlled by gate voltage. |
| **Gate** | The insulated control terminal of a MOSFET. |
| **Drain** | The MOSFET terminal that the main current enters (N-channel). |
| **Source** | The MOSFET terminal that the main current leaves (N-channel). |
| **Threshold voltage** | The gate voltage at which a MOSFET starts to conduct. |
| **Switch** | A transistor used fully on or fully off. |
| **Flyback diode** | A diode across a coil that gives its current a safe path at turn-off. |
| **Amplifier** | A circuit that makes a signal larger. |
| **Active region** | The range where a transistor's output is proportional to its input. |
| **Integrated circuit** | Many transistors and their connections on one chip. |
| **CMOS** | Logic built from paired N- and P-channel MOSFETs, used in almost all chips. |
| **Moore** | Gordon Moore, who predicted steady doubling of transistors per chip. |
