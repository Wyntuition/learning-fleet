---
type: concept-primer
title: Motors, Generators and Transformers
status: review
node: electrical-engineering.electric-machines
written: 2026-12-14
reviews: []
---

# Motors, Generators and Transformers

Almost all the electricity you use was made by a generator, passed through several transformers, and much of it ends in a motor. These three machines run on the same two facts about magnetism: a current in a magnetic field feels a force, and a changing magnetic field makes a voltage. Engineers have used these facts since the 1830s, and the machines built on them are among the most efficient ever made. A large transformer wastes less than 1% of the power through it.

This primer explains the two principles, how a transformer changes voltage, how DC, induction, synchronous and brushless motors work, how generators make AC at the right frequency, and how stepper motors move to an exact position. It builds on [AC Circuits](ac-circuits.md). For the trade work of wiring and protecting motors, see [Motors and Motor Controls](../electrician/motors-and-controls.md).

Sister primers: [AC Circuits](ac-circuits.md), [Motors and Motor Controls](../electrician/motors-and-controls.md), [Power Systems and Grids](power-systems.md), Power Electronics, [Electromagnetism and Light](../science/electromagnetism-and-light.md)

---

## I. Two Principles

### The motor principle: force on a current

A wire that carries a current through a **magnetic field** feels a **force**. If the wire is at right angles to the field, the force is:

F = BIL

where B is the field strength in teslas, I is the current in amperes, and L is the length of wire in the field in meters. The force is at right angles to both the wire and the field.

**Worked example.** A wire 0.2 m long carries 10 A at right angles to a field of 0.8 T. The force is 0.8 × 10 × 0.2 = 1.6 N. A motor puts hundreds of such wires on a rotor, at a distance from the shaft, so the forces add up to a turning force.

### The generator principle: induction

In 1831, Michael Faraday found the reverse effect. **Faraday's law** says that when the magnetic **flux** through a loop of wire changes, a voltage is induced in the loop. The voltage is proportional to how fast the flux changes and to the number of turns:

V = N × (change in flux ÷ change in time)

The flux can change because a magnet moves, because the coil moves, or because the current in a nearby coil changes. **Lenz's law** gives the direction: the induced current flows so that its own magnetic field opposes the change that made it. This is why a generator gets harder to turn when it supplies more current, and why a motor makes a voltage that opposes its supply.

### Energy goes both ways

Every rotating machine can work both ways. Feed it electricity and it turns (a motor); turn it and it makes electricity (a generator). An electric car uses this when it brakes: its motor becomes a generator and charges the battery.

```mermaid
flowchart TD
  E["Electrical energy<br/>(volts × amps)"] -->|"motor"| M["Magnetic field<br/>in the air gap"]
  M -->|"motor"| K["Mechanical energy<br/>(torque × speed)"]
  K -->|"generator"| M2["Magnetic field<br/>in the air gap"]
  M2 -->|"generator"| E2["Electrical energy<br/>back out"]
```

The turning force of a machine is its **torque**, in newton-meters (N·m). Mechanical power is torque times rotational speed in radians per second: P = T × ω. This **energy conversion** is never perfect, but large machines reach 95 to 99% efficiency.

**Worked example.** A motor gives 10 N·m at 1750 rpm. ω = 1750 × 2π ÷ 60 ≈ 183 rad/s, so P ≈ 10 × 183 = 1830 W, about 2.5 hp.

---

## II. Transformers

### How a transformer works

A **transformer** has two coils wound on one iron core. AC in the **primary** coil makes a changing magnetic flux in the core. The core carries this flux through the **secondary** coil, where, by Faraday's law, it induces a voltage. There is no electrical connection between the coils, only a magnetic one.

```mermaid
flowchart TD
  P["Primary coil, N₁ turns<br/>AC voltage V₁ in"] --> C["Laminated iron core<br/>carries the changing flux"]
  C --> S["Secondary coil, N₂ turns<br/>voltage V₂ out"]
```

Both coils see the same flux, so the voltage per turn is the same in each. The voltages are in the **turns ratio**:

V₂ ÷ V₁ = N₂ ÷ N₁

Power in is almost equal to power out, so the current changes the other way: I₂ ÷ I₁ = N₁ ÷ N₂.

**Worked example.** A pole-top transformer steps 7200 V down to 240 V. The turns ratio is 7200 ÷ 240 = 30 to 1. If the house draws 100 A at 240 V, the primary carries about 100 ÷ 30 ≈ 3.3 A.

A transformer works only with AC, because only a changing current makes a changing flux. This is the main reason the world's grids use AC: transformers make it easy to raise the voltage for long lines and lower it for use (see [Power Systems and Grids](power-systems.md)).

### Losses and efficiency

A transformer loses a little power in two ways:

- **Core loss.** The changing flux heats the iron, by magnetizing it back and forth (hysteresis) and by inducing small eddy currents in it. Cores are made of thin insulated steel sheets (laminations) to block eddy currents. Core loss is about the same at any load.
- **Copper loss.** The current heats the coil wire's resistance, by I²R. It grows with the square of the load.

A transformer is most efficient where the two losses are about equal. Large power transformers reach **efficiency** above 99%. The US Department of Energy sets minimum efficiency levels for distribution transformers. Even so, because so much power passes through so many transformers, their losses add up to a noticeable share of all grid losses.

---

## III. Motors

### The DC motor

The simplest motor to understand is the brushed **DC motor**. A coil on the rotor sits in the field of fixed magnets. Current through the coil makes a force on each side, by F = BIL, and the rotor turns.

When the coil turns half a turn, the forces would reverse and stop it. A **commutator**, a split ring on the shaft, with carbon brushes pressing on it, reverses the current in the coil every half turn so the torque always acts the same way.

As the rotor turns, its coil cuts the field and, by Faraday's law, makes a voltage that opposes the supply. This is the **back EMF**, and it is proportional to speed. The motor speeds up until the back EMF is almost equal to the supply voltage; then only enough current flows to supply the load. At start, the back EMF is zero, so the starting current is large. To change a DC motor's speed, change its voltage. Brushes wear out and spark, so brushed motors are now used mainly in small, cheap devices.

### The induction motor

The **induction motor**, patented by Nikola Tesla in 1888 and developed in the same years by Galileo Ferraris, is the most common motor in industry. Three-phase currents in the stator windings make a **rotating magnetic field**. The field sweeps past the rotor's bars, induces currents in them, and drags the rotor along.

The rotor must turn a little slower than the field; the difference is the **slip**, usually 2 to 5% at full load. At 60 Hz, a 4-pole motor's field turns at 1800 rpm and its rotor at about 1750 rpm. More load means more slip, more rotor current and more torque.

The **torque-speed** curve shows how the torque changes from start to full speed:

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
  title "Induction motor torque"
  x-axis "Speed (% of sync)" ["0", "20", "40", "60", "80", "90", "95", "97", "100"]
  y-axis "Torque (% rated)" 0 --> 250
  line [150, 145, 155, 180, 240, 200, 120, 100, 0]
```

The curve is typical of a general-purpose motor. It starts with about 150% of rated torque, reaches a peak (the breakdown torque) of over 200%, and runs at rated torque near 97% of synchronous speed. If the load needs more than the breakdown torque, the motor stalls. Induction motors have no brushes and no magnets, so they are cheap and very reliable.

### Synchronous machines

A **synchronous machine** has a rotor with its own magnetic field, from DC in a winding or from permanent magnets. The rotor locks onto the stator's rotating field and turns at exactly the synchronous speed, with no slip:

Speed (rpm) = 120 × f ÷ P

where P is the number of **poles**. A synchronous motor's speed is fixed by the supply frequency, whatever the load, up to its limit. Large synchronous motors drive compressors and mills, and they can also correct a plant's power factor. Almost all large generators are synchronous machines.

---

## IV. Generators

### Making AC at the right frequency

A **generator** turns mechanical energy into electrical energy. In a power plant, a turbine spins the rotor of a large synchronous **alternator** (an AC generator). The rotor's DC field sweeps past the three stator windings and induces three-phase AC.

The **frequency** depends on the speed and the number of poles: f = P × rpm ÷ 120.

- A steam or gas turbine spins fast, so its generator has 2 poles and turns at 3600 rpm for 60 Hz (3000 rpm for 50 Hz).
- A hydro turbine turns slowly, so its generator has many poles. A 40-pole generator turns at 180 rpm for 60 Hz.

Every synchronous generator on a grid must turn in step, which is how the grid holds one frequency (see [Power Systems and Grids](power-systems.md)). Wind turbines and solar panels connect differently, through power electronics.

A car's alternator is a small three-phase generator with a built-in diode rectifier that charges the 12 V battery. Its output is controlled by changing the current in its rotor winding.

---

## V. Modern Machines

### Brushless permanent magnet motors

A **brushless** DC motor (BLDC) turns the DC motor inside out. **Permanent magnet** poles sit on the rotor, and the coils sit on the stator, where they are easy to cool. An electronic controller switches the current in the coils in sequence, using the rotor position from sensors or from the back EMF. The electronics do the job of the commutator, so there are no brushes to wear.

These motors are efficient, light and powerful for their size, and they are controlled by Power Electronics. They drive computer fans, drones, power tools, heat pump compressors and most electric cars. Most EVs use permanent magnet synchronous motors, which are the same idea driven with smooth sine-wave currents; some use induction motors. Strong magnets use rare-earth metals such as neodymium, whose supply is a concern.

### Stepper motors and servos

Some machines need an exact position rather than a speed:

- A **stepper motor** moves in fixed steps, often 200 per turn (1.8° each), each time its controller switches the coils to the next pattern. Count the steps and you know the position without a sensor. 3D printers and small machine tools use steppers. If the load is too great, a stepper can skip steps without knowing it.
- A **servo** is any motor with a position sensor and a feedback controller that corrects errors (see Control Systems). Industrial servos, usually brushless motors with encoders, position robot arms and machine tools to thousandths of a millimeter.

---

## VI. How We Know

- **Experiments.** Faraday's induction experiments (1831) and Ampère's work on forces between currents gave the laws; every motor and transformer tests them daily.
- **Theory.** Maxwell's equations (1860s) unify these laws, and machine design software uses them to compute fields inside real machines.
- **Testing standards.** IEEE and IEC standards define how to measure motor and transformer efficiency, and regulators use those tests to set minimum efficiency rules.
- **History.** Tesla's and Ferraris's induction motors, and Westinghouse's AC system at Niagara Falls (1895), showed in practice that AC machines could power cities.
- **Limits.** Simple formulas ignore saturation, heating and losses. Real machines are designed with detailed models and checked by test.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A transformer makes power." | It changes voltage and current; power out is slightly less than power in. |
| "Transformers work on DC." | Only a changing current makes the changing flux a transformer needs. |
| "An induction motor turns at synchronous speed." | Its rotor slips a little slower; only synchronous machines turn exactly in step. |
| "A motor draws the same current at start as at full speed." | At start there is no back EMF, so current is several times higher. |
| "Motors and generators are different machines." | The same machine can do both; EVs use this for regenerative braking. |
| "Brushless motors have no electronics." | They need an electronic controller to switch their coils. |

---

## VIII. Open Questions

- **Rare-earth magnets.** EV and wind turbine motors use neodymium magnets, mined and processed mostly in a few countries. Motors that use fewer or no rare earths are an active research area.
- **Higher efficiency.** New materials, such as amorphous metal cores for transformers and silicon carbide drives for motors, cut losses. How fast they spread depends on cost.
- **Superconducting machines.** Superconducting generators and motors could be smaller and lighter, for wind turbines and aircraft, but cooling them is still difficult and costly.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz electrical-engineering.electric-machines` to record how you did and schedule reviews.

1. [apply] A 0.5 m wire carries 20 A at right angles to a 0.4 T field. What force does it feel?
   <details><summary>Answer</summary>

   F = BIL = 0.4 × 20 × 0.5 = 4 N.
   </details>

2. [explain] Why does a generator get harder to turn when it supplies more current?
   <details><summary>Answer</summary>

   By Lenz's law, the induced current makes a field that opposes the motion that causes it, so more current means more opposing torque.
   </details>

3. [apply] A transformer has 1000 primary turns and 50 secondary turns. The primary is at 480 V. What is the secondary voltage?
   <details><summary>Answer</summary>

   480 × 50 ÷ 1000 = 24 V.
   </details>

4. [explain] Why does a DC motor draw a large current at start?
   <details><summary>Answer</summary>

   Back EMF is proportional to speed. At start it is zero, so only the coil resistance limits the current.
   </details>

5. [apply] What speed does a 6-pole synchronous motor turn at on 50 Hz?
   <details><summary>Answer</summary>

   120 × 50 ÷ 6 = 1000 rpm.
   </details>

6. [apply] A hydro generator must make 60 Hz at 120 rpm. How many poles does it need?
   <details><summary>Answer</summary>

   P = 120 × f ÷ rpm = 120 × 60 ÷ 120 = 60 poles.
   </details>

7. [misconception] "A transformer can step up voltage, so it adds power." What is wrong?
   <details><summary>Answer</summary>

   When voltage goes up, current goes down by the same ratio. Power out is slightly less than power in because of losses.
   </details>

---

## Key References

- **Chapman, S. J.** *Electric Machinery Fundamentals*, 5th ed. McGraw-Hill, 2012.
- **Hughes, A., and Drury, B.** *Electric Motors and Drives*, 5th ed. Newnes, 2019.
- **OpenStax.** *University Physics Volume 2*, chapters 11, 13 and 14. Rice University, 2016. https://openstax.org/books/university-physics-volume-2/pages/13-introduction
- **US Department of Energy.** Electric motors and distribution transformers efficiency standards. https://www.energy.gov/eere/buildings/appliance-and-equipment-standards-program

---

## Glossary

| Term | Definition |
|------|------------|
| **Magnetic field** | The region around a magnet or current where magnetic forces act, measured in teslas. |
| **Force** | A push or pull; on a current in a field, F = BIL. |
| **BIL** | Field times current times length: the force on a wire at right angles to a field. |
| **Faraday's law** | A changing magnetic flux through a coil induces a voltage. |
| **Flux** | The amount of magnetic field passing through a loop. |
| **Lenz's law** | An induced current opposes the change that caused it. |
| **Torque** | Turning force, in newton-meters. |
| **Energy conversion** | Changing energy from electrical to mechanical form, or back. |
| **Transformer** | Two coils on a core that change AC voltage by magnetic coupling. |
| **Primary** | The transformer coil connected to the source. |
| **Secondary** | The transformer coil connected to the load. |
| **Turns ratio** | The ratio of secondary to primary turns, equal to the voltage ratio. |
| **Core loss** | Power lost in a transformer's iron from hysteresis and eddy currents. |
| **Copper loss** | Power lost as heat in the coils' resistance. |
| **Efficiency** | Power out divided by power in. |
| **DC motor** | A motor run on DC, with a commutator or electronics to switch its coils. |
| **Commutator** | A split ring with brushes that reverses a DC motor's coil current each half turn. |
| **Back EMF** | The voltage a turning motor makes that opposes its supply. |
| **Induction motor** | An AC motor whose rotor current is induced by a rotating field. |
| **Rotating magnetic field** | A field made by three-phase currents that turns around the stator. |
| **Slip** | How much slower an induction motor's rotor turns than its field. |
| **Torque-speed** | The curve of a motor's torque at each speed. |
| **Synchronous machine** | A machine whose rotor turns exactly with the rotating field. |
| **Poles** | The number of magnetic poles in a machine, which sets its speed for a frequency. |
| **Generator** | A machine that turns mechanical energy into electrical energy. |
| **Alternator** | An AC generator. |
| **Frequency** | Cycles per second of AC, set by a generator's speed and poles. |
| **Brushless** | A motor with electronic switching instead of brushes. |
| **Permanent magnet** | A magnet that keeps its field without current, used in efficient motors. |
| **Stepper motor** | A motor that moves in fixed steps. |
| **Servo** | A motor with a position sensor and feedback control. |
