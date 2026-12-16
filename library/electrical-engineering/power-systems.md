---
type: concept-primer
title: Power Systems and Grids
status: review
node: electrical-engineering.power-systems
written: 2026-12-14
reviews:
  - date: 2026-12-14
    by: agent:claude-electrical-factcheck
    scope: facts
    notes: Checked voltage levels, loss math, EIA 5 percent, ERCOT 59.3 Hz, 2003
      blackout and NERC 2007, Uri 20 GW. No errors.
  - date: 2026-12-15
    by: agent:claude-electrical-factcheck
    scope: facts
    notes: "Checked added per-unit bite: 1,203 A and 20,900 A math, Fortescue 1918,
      IEEE 1584, IEEE 3000 series replacing Color Books."
---

# Power Systems and Grids

A power grid is one of the largest machines ever built. In North America, the Eastern Interconnection alone links hundreds of thousands of miles of lines and thousands of generators, and every one of those generators turns in step at 60 cycles a second. The grid has almost no storage, so at every instant the power made must equal the power used. Power system engineers design, protect and run this machine so that it keeps working when a line falls, a plant trips or a heat wave doubles demand.

This primer explains how a grid is built, why it uses three-phase AC at high voltage, how operators keep supply and demand in balance, how power flows through the network, how protection clears faults, why blackouts happen, and how wind, solar and batteries are changing the grid. It builds on [AC Circuits](ac-circuits.md) and [Motors, Generators and Transformers](electric-machines.md). For a gentler overview, start with [How Electricity Reaches You](../technology/how-electricity-reaches-you.md).

Sister primers: [How Electricity Reaches You](../technology/how-electricity-reaches-you.md), [Motors, Generators and Transformers](electric-machines.md), [AC Circuits](ac-circuits.md), [Power Electronics](power-electronics.md), [Control Systems](control-systems.md)

---

## I. The Grid

### From power plant to customer

A grid has four parts:

```mermaid
flowchart TD
  G["Generation:<br/>plants at 13 to 25 kV"] --> SU["Step-up substation"]
  SU --> T["Transmission:<br/>115 to 765 kV lines"]
  T --> SD["Step-down substation"]
  SD --> D["Distribution:<br/>feeders at 4 to 35 kV"]
  D --> C["Customers:<br/>120/240 V, 480 V and more"]
```

- **Generation.** Power plants make electricity, usually at 13 to 25 kV for large generators. Wind and solar farms connect through power electronics.
- **Transmission.** A meshed network of high-voltage lines, from 115 kV to 765 kV in the US, carries bulk power over long distances and links regions, so one region can help another.
- **Substation.** Substations hold transformers, breakers and switches. They step voltage up or down and connect lines together.
- **Distribution.** Feeders, often at 12.47 kV, carry power from substations through towns. Pole-top or pad-mounted transformers step it down for customers.

The US and Canada have three main AC grids, called interconnections: Eastern, Western and Texas (ERCOT). Each runs at one frequency, and they are linked only through a few DC ties.

### Why three-phase

Almost every grid uses **three-phase** AC: three conductors carry three sine waves, each 120° apart. When the three phases carry equal loads, they are **balanced**, and three advantages follow:

- **Steady power.** The total power of a balanced three-phase system is constant, not pulsing like single-phase power. Large generators and motors run smoothly, without vibration.
- **Fewer conductors.** The currents in a balanced system add to zero, so no return conductor needs to carry them. Three wires carry three times the power of one single-phase circuit that needs two wires.
- **Rotating fields.** Three-phase currents make a rotating magnetic field, which runs induction motors without extra starting parts (see [Motors, Generators and Transformers](electric-machines.md)).

### Why high voltage

A line's resistance turns some of its power into heat. The **losses** are I²R, so they grow with the square of the current. For the same power, a higher voltage means less current.

**Worked example.** A line carries 100 MW of three-phase power at unity power factor. Current is P ÷ (√3 × V).

- At 138 kV: 100,000,000 ÷ (1.732 × 138,000) ≈ 418 A.
- At 345 kV: 100,000,000 ÷ (1.732 × 345,000) ≈ 167 A.

The current falls to 40%, so the losses fall to 0.4² = 16% of what they were. This is why the **transmission voltage** rises with distance and power. Transformers make it cheap to raise and lower the voltage, which is a main reason grids use AC. For very long distances or undersea cables, high-voltage DC (HVDC) lines, with converter stations at each end, lose less.

In the US, about 5% of electricity is lost in transmission and distribution (EIA).

---

## II. Keeping Balance

### Frequency shows the balance

Large generators store energy in their spinning rotors, and every synchronous generator on the grid turns in step. The grid's **frequency** shows the balance between supply and **demand**:

- If demand is more than supply, the missing energy comes from the rotors, which slow down, and the frequency falls.
- If supply is more than demand, the rotors speed up and the frequency rises.

The stored energy of all those spinning masses is the grid's **inertia**. It slows the change in frequency and gives the controls time to act.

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
  title "After a large plant trips"
  x-axis "Time (s)" ["0", "2", "4", "6", "8", "10", "20", "30"]
  y-axis "Frequency (Hz)" 59.6 --> 60.05
  line [60.0, 59.85, 59.76, 59.73, 59.74, 59.76, 59.82, 59.85]
```

The chart is a typical shape, not one event. When a large plant trips, the frequency falls quickly at first, reaches a low point (the nadir) within seconds, and settles at a slightly lower value. If it fell too far, around 59.3 Hz in Texas, automatic relays would disconnect blocks of customers (under-frequency load shedding) to save the rest of the grid.

### Reserves and control

Operators keep **reserves**, spare generating capacity ready to respond, and three layers of control restore the frequency:

1. **Primary response** (seconds). Each generator's governor senses the frequency drop and opens its steam or water valve a little more. This stops the fall, but leaves the frequency slightly low.
2. **Automatic generation control** (AGC, minutes). The operator's computers adjust chosen generators to bring frequency back to exactly 60 Hz and restore planned flows between regions.
3. **Tertiary control** (tens of minutes). Operators start other plants and restore the reserves for the next event.

Batteries can now respond in a fraction of a second, faster than any governor, and are used more and more for this job.

### Dispatch and the merit order

Demand changes through the day and the year: low at night, high on hot afternoons. Operators **dispatch** plants to follow it, usually in **merit order**: the plants with the lowest running cost first (wind, solar, nuclear, hydro), then efficient gas plants, then costly peaking plants that run only a few hours a year.

In much of the US, independent system operators (ISOs) such as PJM, CAISO and ERCOT run markets where generators bid to supply power, and the market chooses the cheapest set that keeps the system secure. Wind and solar have almost no running cost, so they come first when available, and the other plants must ramp up and down around them.

---

## III. Power Flow and Voltage

### How power flows

Nobody routes power along a chosen path. It flows through every parallel line in a network, split by the lines' impedances. On a transmission line, whose reactance X is much larger than its resistance, the real **power flow** from bus 1 to bus 2 is:

P = (V₁ × V₂ ÷ X) × sin δ

where δ is the **phase angle** between the voltages at the two ends. Power flows from the bus whose voltage leads to the one whose voltage lags. The larger the angle, the more power, up to a limit at 90°. Real lines run at much smaller angles, to keep a margin for stability. Reactive power behaves differently: it flows mainly from the end with the higher voltage magnitude to the end with the lower, which is why operators control voltage and reactive power together.

### Reactive power and voltage

Motors, transformers and lines need **reactive power** to build their magnetic fields (see [AC Circuits](ac-circuits.md)). It does no net work, but it must flow, and it strongly affects **voltage**: where reactive power is short, voltage sags; where there is too much, it rises.

Operators keep voltages within about ±5% of normal by controlling the reactive output of generators, switching capacitor banks and reactors, and changing transformer taps. When reactive support runs out in a heavily loaded area, voltage can collapse. That was part of several major blackouts.

---

## IV. Protection and Reliability

### Clearing faults

A **fault** is an unintended path for current, such as a tree touching a line, lightning flashing over an insulator, or a failed cable. Fault current can be tens of thousands of amperes, enough to melt conductors and destroy transformers, and it pulls down voltages across the region.

```mermaid
flowchart TD
  F["Fault: tree contact,<br/>lightning, failed cable"] --> CT["Instrument transformers<br/>measure current and voltage"]
  CT --> R["Protective relay decides:<br/>is the fault in my zone?"]
  R --> B["Circuit breaker opens<br/>in about 3 to 5 cycles"]
  B --> RC["Reclose: many faults<br/>clear by themselves"]
```

A protective **relay** watches the current and voltage through instrument transformers. When it sees a fault in its zone, it signals a **circuit breaker** to open. High-voltage breakers interrupt the current within a few cycles (about 50 to 80 ms) by stretching and cooling the arc in gas or vacuum. Most faults on overhead lines are temporary, such as a lightning flashover, so the breaker recloses after a short pause, and power returns.

Protection must be selective: only the breakers nearest the fault should open. Each zone has backup protection that acts if the primary fails, after a short delay.

### Per-unit values and engineering studies

Power engineers rarely work in raw volts and ohms. They use the **per-unit** system: each quantity is divided by a chosen base, such as 100 MVA and the nominal voltage, so a value near 1.0 is normal everywhere, whatever the voltage level. A transformer nameplate gives its impedance this way, as a percent of its own rating, usually about 5 to 8%.

Per-unit values make a quick fault estimate easy. **Worked example.** A 1,000 kVA, 480 V transformer has an impedance of 5.75%. Its full-load current is 1,000,000 ÷ (1.732 × 480) ≈ 1,203 A. With an unlimited source behind it, a bolted three-phase fault at its terminals draws about 1,203 ÷ 0.0575 ≈ 20,900 A. Every breaker downstream must be able to interrupt that current.

Most faults are not balanced: one line touches ground, or two lines touch. Charles Fortescue showed in 1918 that any unbalanced set of three-phase quantities can be split into three balanced sets, the **symmetrical components** (positive, negative and zero sequence). Engineers use them to calculate single-line-to-ground faults, the most common kind.

In industry, these calculations become formal **engineering studies** that a utility, a plant or a data center keeps on file and updates when the system changes:

- A load-flow study checks voltages and loading in normal operation and in contingencies.
- A short-circuit study finds the fault current at each bus, so equipment ratings can be checked.
- A protective-device coordination study plots time-current curves so the nearest device trips first.
- An arc-flash study calculates the incident energy at each panel by the IEEE 1584 method, and its results go on the labels that NFPA 70E requires (see [Electrical Safety](../electrician/electrical-safety.md)).

Each study starts from a one-line diagram and is done with software such as ETAP, SKM PowerTools or EasyPower. IEEE's 3000 Standards Collection, which replaced its "Color Books", gives the recommended practices.

### The N-1 rule

The grid is planned and run so that it survives the loss of any one element, a line, a transformer or a generator, without customers losing power or other equipment being overloaded. This is the **N-1** criterion: with N elements in service, the system must still work with N − 1. Each possible loss is a **contingency**, and control-room software studies thousands of them every few minutes.

In North America, **NERC** (the North American Electric Reliability Corporation), overseen by the Federal Energy Regulatory Commission, sets mandatory reliability standards, including N-1 planning, vegetation management near lines, and protection rules. Reliability coordinators and system operators enforce them in real time.

### Blackouts

A **blackout** usually starts small and grows. When one line trips, its power moves to parallel lines; if they overload and trip too, the power moves again. This **cascading** failure can spread across a region in minutes.

- **August 14, 2003.** In Ohio, overloaded lines sagged into trees, and a failed alarm system kept operators from seeing the problem. The cascade cut power to about 50 million people in the US and Canada. The joint task force report led to mandatory NERC standards in 2007.
- **February 2021, Texas.** During Winter Storm Uri, many power plants and gas supplies froze while demand soared. The frequency fell close to the level at which generators protect themselves by tripping off. Operators ordered rolling outages of up to about 20 GW to save the grid. Millions of customers lost power for days, and hundreds of people died.

Both events led to new rules: the first on monitoring and tree trimming, the second on winterizing plants and fuel supply.

---

## V. The Changing Grid

### Inverters, storage and the future grid

Wind turbines, solar panels and batteries do not have spinning masses locked to the grid. They connect through inverters (see [Power Electronics](power-electronics.md)), so they are called **inverter-based** resources. As they replace large spinning generators, the grid has less natural inertia, and frequency can change faster after a trip.

Engineers are adapting:

- Inverters can be programmed to respond to frequency within milliseconds, faster than a governor, and "grid-forming" inverters can set the voltage and frequency themselves.
- Battery **storage** stores midday solar for the evening peak and gives fast reserves. Battery capacity on the US grid has grown quickly in the 2020s.
- New high-voltage lines move wind and solar power from where it is plentiful to where it is needed, but they can take ten years or more to plan, permit and build.
- Distribution grids, once one-way, now carry power from rooftop solar back up the feeder, which changes how voltages and protection must be managed.

---

## VI. How We Know

- **Physics and models.** Power flow and stability are computed from circuit laws and machine models. Operators compare these models with real measurements every few seconds.
- **Measurements.** Phasor measurement units (PMUs), synchronized by GPS, measure voltage angles across the grid many times per second and show how it behaves in real events.
- **Event reports.** NERC and joint task forces publish detailed reports after major events, such as the 2003 and 2021 blackouts, and their findings become standards.
- **Statistics.** The US Energy Information Administration publishes data on generation, demand and losses.
- **Limits.** Models depend on data about thousands of devices, and real inverters, loads and weather do not always behave as modeled. Several blackouts revealed model errors.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Power plants make power and send it along a chosen path." | Power flows through every parallel path, split by impedance. |
| "The grid stores electricity." | It has almost no storage; supply must match demand every instant, though batteries are growing. |
| "Grid frequency is fixed at exactly 60 Hz." | It changes slightly all the time; controls hold it near 60 Hz. |
| "Higher voltage lines are used because they carry more current." | They carry less current for the same power, which cuts losses. |
| "One failed line causes a blackout." | Blackouts are cascades of several failures, often with human and software causes. |
| "Wind and solar cannot help keep the grid stable." | Their inverters can respond faster than spinning generators if designed to. |

---

## VIII. Open Questions

- **Low-inertia grids.** How to keep a grid stable when nearly all generation is inverter-based is a major research area. Grid-forming inverters are promising but not yet proven at full scale.
- **Building transmission.** The grid needs many more long lines for clean energy and growing demand from data centers and electrification. How to plan, pay for and permit them faster is a policy and engineering question.
- **Extreme weather.** Heat waves, cold snaps, wildfires and hurricanes stress grids more often. How much to spend on resilience, and where, is debated.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz electrical-engineering.power-systems` to record how you did and schedule reviews.

1. [recall] What are the four main parts of a grid?
   <details><summary>Answer</summary>

   Generation, transmission, substations and distribution.
   </details>

2. [explain] Name two advantages of three-phase power.
   <details><summary>Answer</summary>

   Steady total power for smooth machines, fewer conductors for the same power, and rotating fields for induction motors (any two).
   </details>

3. [apply] A line's voltage is doubled for the same power. By how much do its resistive losses change?
   <details><summary>Answer</summary>

   Current halves, so losses fall to one quarter (0.5² = 0.25).
   </details>

4. [explain] Why does grid frequency fall when a large plant trips?
   <details><summary>Answer</summary>

   Demand now exceeds supply, so the missing energy comes from the spinning rotors of the other generators, which slow down.
   </details>

5. [recall] What are the three layers of frequency control, from fastest to slowest?
   <details><summary>Answer</summary>

   Primary response by governors (seconds), automatic generation control (minutes), and tertiary control by operators (tens of minutes).
   </details>

6. [explain] What does the N-1 criterion require?
   <details><summary>Answer</summary>

   The grid must keep working, without overloads or lost customers, after the loss of any single element.
   </details>

7. [explain] How did the 2003 Northeast blackout grow from a local problem?
   <details><summary>Answer</summary>

   Lines sagged into trees and tripped, an alarm failure hid the problem, and the power moved to other lines that overloaded and tripped in a cascade.
   </details>

8. [explain] Why does more wind and solar reduce grid inertia?
   <details><summary>Answer</summary>

   They connect through inverters instead of spinning synchronous generators, so they add no stored rotating energy unless their controls provide it.
   </details>

---

## Key References

- **Glover, J. D., Overbye, T. J., and Sarma, M. S.** *Power System Analysis and Design*, 6th ed. Cengage, 2017.
- **von Meier, A.** *Electric Power Systems: A Conceptual Introduction*. Wiley-IEEE Press, 2006.
- **U.S.-Canada Power System Outage Task Force.** *Final Report on the August 14, 2003 Blackout in the United States and Canada*. 2004. https://www.energy.gov/sites/prod/files/oeprod/DocumentsandMedia/BlackoutFinal-Web.pdf
- **FERC and NERC.** *The February 2021 Cold Weather Outages in Texas and the South Central United States*. 2021. https://www.ferc.gov/media/february-2021-cold-weather-outages-texas-and-south-central-united-states-ferc-nerc-and
- **U.S. Energy Information Administration.** Frequently asked questions: how much electricity is lost in transmission and distribution? https://www.eia.gov/tools/faqs/faq.php?id=105&t=3

---

## Glossary

| Term | Definition |
|------|------------|
| **Transmission** | High-voltage lines that carry bulk power over long distances. |
| **Substation** | A site with transformers and breakers that changes voltage and connects lines. |
| **Three-phase** | AC on three conductors, 120° apart. |
| **Balanced** | Equal loads on all three phases. |
| **Transmission voltage** | The high voltage used for bulk transmission, 115 to 765 kV in the US. |
| **Frequency** | Grid cycles per second, which shows the supply-demand balance. |
| **Inertia** | The stored rotating energy of generators that slows frequency changes. |
| **Reserves** | Spare capacity ready to respond to a loss. |
| **Primary response** | Governor action in seconds that stops a frequency fall. |
| **Automatic generation control** | Computer control that returns frequency to normal over minutes. |
| **Dispatch** | Choosing which plants run and how much. |
| **Merit order** | Running plants from the lowest running cost up. |
| **Power flow** | How real power moves through the network. |
| **Phase angle** | The angle between voltages at two points, which drives power flow. |
| **Reactive power** | Power that builds magnetic and electric fields and supports voltage. |
| **Fault** | An unintended path for current, such as a short circuit. |
| **Relay** | A device that detects a fault and signals a breaker. |
| **Circuit breaker** | A switch that interrupts fault current. |
| **N-1** | The rule that the grid must survive the loss of any one element. |
| **Contingency** | A possible loss of an element that the grid must survive. |
| **NERC** | The North American Electric Reliability Corporation, which sets reliability standards. |
| **Blackout** | A loss of power over a wide area. |
| **Cascading** | Failures that spread as each trip overloads other equipment. |
| **Inverter-based** | Resources such as solar, wind and batteries that connect through inverters. |
| **Storage** | Batteries and other means to store energy for later use. |
