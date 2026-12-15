---
type: concept-primer
title: Power Electronics
status: review
node: electrical-engineering.power-electronics
written: 2026-12-14
reviews:
  - date: 2026-12-14
    by: agent:claude-electrical-factcheck
    scope: facts
    notes: Checked converter math, charger rectified voltage, EV and fast-charging
      ranges, IEEE 1547 and UL 1741. No errors.
---

# Power Electronics

Almost every electrical device needs power in a different form from the one the wall or battery gives. A phone needs 5 V DC from 120 V AC. A laptop's processor needs about 1 V at tens of amperes. An electric car's motor needs three-phase AC of changing frequency from a 400 V or 800 V battery. A solar panel's DC must become 60 Hz AC that matches the grid. Power electronics is the engineering of converters that do these jobs, and do them with almost no waste.

The key idea is to switch, not to resist. Transistors are turned fully on and fully off thousands or millions of times a second, and inductors and capacitors smooth the result. This primer explains why switching is efficient, the power switches and their losses, the buck, boost and flyback converters, power factor correction, inverters, and how power electronics runs motor drives, electric cars, solar panels and the grid. It builds on [Diodes and Transistors](semiconductors.md) and [Power Systems and Grids](power-systems.md).

Sister primers: [Diodes and Transistors](semiconductors.md), [Power Systems and Grids](power-systems.md), [Motors, Generators and Transformers](electric-machines.md), [Motors and Motor Controls](../electrician/motors-and-controls.md), [AC Circuits](ac-circuits.md), [Solar, Batteries, EV Chargers and Pools](../electrician/special-equipment.md), [Designing Electronic Products](product-design.md)

---

## I. Why Switch

### Linear versus switching

The simplest way to get 5 V from 12 V is a **linear regulator**: a transistor in series with the load acts as a variable resistor and drops the extra 7 V. It is quiet and simple, but it wastes power. At 1 A, the transistor turns 7 V × 1 A = 7 W into heat, while the load uses 5 W. The **efficiency** is 5 ÷ 12 ≈ 42%.

A **switching** converter instead turns a transistor fully on and fully off very fast. When on, it carries current with almost no voltage across it; when off, it has voltage across it but carries no current. Either way, the power in the switch (voltage times current) is near zero. Inductors and capacitors then store and release energy to smooth the chopped voltage into steady DC.

```mermaid
---
config:
  xyChart:
    width: 340
    height: 300
  themeVariables:
    xyChart:
      plotColorPalette: "#dc2626, #2563eb"
---
xychart-beta
  title "Efficiency from a 12 V input"
  x-axis "Output voltage (V)" ["2", "4", "6", "8", "10"]
  y-axis "Efficiency (%)" 0 --> 100
  line [17, 33, 50, 67, 83]
  line [88, 91, 93, 94, 95]
```

The red line is a linear regulator, whose best possible efficiency is V_out ÷ V_in. The blue line is a typical switching converter, which stays around 90% or more across the range. That difference is why phone chargers are small and cool, and why switching converters are everywhere.

### Power switches

Power converters use special semiconductor switches (see [Diodes and Transistors](semiconductors.md)):

- A **power MOSFET** switches fast, often at hundreds of kilohertz, and suits voltages up to a few hundred volts: chargers, computer supplies, battery tools.
- An **IGBT** (insulated-gate bipolar transistor) has a MOSFET's easy gate drive and a bipolar transistor's low voltage drop at high current. It suits hundreds to thousands of volts at lower switching frequencies: motor drives, trains, wind turbines.
- Power diodes carry current in one direction, for example while a switch is off. Thyristors, which latch on, are still used in the very largest converters, such as HVDC stations.

### Losses and heat

No switch is perfect, and converters lose a few percent in two main ways:

- **Conduction loss**: while on, a switch has a small resistance or voltage drop, so current through it makes heat (I²R for a MOSFET).
- **Switching loss**: during each turn-on and turn-off, for a few nanoseconds, the switch has both voltage and current, so it makes a burst of heat. This loss grows with switching frequency.

Higher switching frequency lets the inductors and capacitors be smaller, but raises switching loss. Designers pick a frequency that balances size and efficiency. The heat goes into a **heat sink**, a metal block with fins, often with a fan, that keeps the switches below their maximum temperature, typically about 150 to 175 °C at the chip.

---

## II. DC-DC Converters

### The buck converter

A **buck converter** steps DC voltage down efficiently.

```mermaid
flowchart TD
  V["DC input V_in"] --> S["Switch, on for a<br/>fraction D of each cycle"]
  S --> L["Inductor smooths the current<br/>(a diode or second switch<br/>carries it when S is off)"]
  L --> C["Capacitor smooths<br/>the voltage"]
  C --> O["DC output ≈ D × V_in"]
```

The switch connects the input to the **inductor** for a fraction of each cycle, called the **duty cycle**, D. While the switch is on, current in the inductor rises; while it is off, the inductor keeps the current flowing through the diode (or a second switch), and the current falls. The inductor and capacitor average the chopped voltage, so the output is:

V_out = D × V_in

**Worked example.** To get 5 V from 12 V, D = 5 ÷ 12 ≈ 0.42: the switch is on 42% of the time. A control loop (see [Control Systems](control-systems.md)) adjusts D to hold 5 V as the load or input changes.

The voltage regulators around a computer's processor are multi-phase buck converters that deliver around 1 V at a hundred amperes or more.

### The boost converter

A **boost converter** steps voltage up. It uses the same parts arranged differently: the inductor is connected to the input. When the switch closes, the inductor stores energy from the input. When the switch opens, the inductor's current must keep flowing, so it pushes through the diode into the output, adding its voltage to the input's. The output is:

V_out = V_in ÷ (1 − D)

At D = 0.5, the output is twice the input. Boost converters raise a single battery cell's 3.7 V to 5 V for USB, drive LED strings, and raise solar panel voltage.

### Isolated converters and the flyback

Mains-powered supplies need **isolation**: no direct electrical path between the mains and the output, so a user touching the output cannot be shocked. A transformer gives isolation, but a 60 Hz transformer is large and heavy.

The trick is to switch first. A phone charger rectifies the mains to about 170 V DC, chops it at tens to hundreds of kilohertz, and passes it through a tiny high-frequency transformer. A transformer's size falls as its frequency rises, so it can be the size of a sugar cube. The most common circuit for small chargers is the **flyback** converter, a boost-like circuit whose inductor is a two-winding transformer. A feedback signal, sent back across the isolation through an optocoupler, adjusts the switching to hold the output voltage.

---

## III. AC to DC and DC to AC

### Rectifiers and power factor correction

A simple supply rectifies the mains with a diode bridge and charges a big capacitor (see [Diodes and Transistors](semiconductors.md)). The capacitor draws current only in short spikes near the peak of each cycle. These spikes are full of **harmonics**, multiples of 60 Hz, which heat transformers and neutrals and distort the grid's voltage. They also make the power factor poor.

**Power factor correction** (PFC) fixes this. A boost converter after the rectifier is controlled so that its input current follows a sine wave in step with the voltage. The supply then looks like a resistor to the grid, with a power factor near 1. Standards such as IEC 61000-3-2 limit harmonic currents from equipment, and efficiency programs such as ENERGY STAR and 80 PLUS have pushed PFC into most computer power supplies.

### Inverters

An **inverter** makes AC from DC. The basic single-phase inverter is an **H-bridge**: four switches arranged in an H around the load. Closing the top-left and bottom-right switches puts +V across the load; closing the other pair puts −V across it.

```mermaid
flowchart TD
  D["DC source<br/>(battery or solar)"] --> H["H-bridge: four switches<br/>flip polarity fast"]
  H --> P["Sine-wave PWM:<br/>pulse widths follow a sine"]
  P --> F["Inductor filter<br/>removes switching ripple"]
  F --> A["Smooth AC output"]
```

Flipping between +V and −V 60 times a second gives a square wave, which is rough on motors and appliances. Modern inverters use **sine-wave PWM**: they switch at many kilohertz and vary the width of each pulse so that the average follows a sine wave. A small filter removes the switching ripple and leaves a clean sine wave. A three-phase inverter uses three legs of two switches, one per phase.

By changing the frequency and voltage of the sine, an inverter can drive a motor at any speed. This is the variable frequency drive in [Motors and Motor Controls](../electrician/motors-and-controls.md).

---

## IV. Applications

### Electric vehicles

An electric car is a set of power electronic converters around a battery:

- The **traction inverter** turns the battery's DC (often 400 V or 800 V) into variable-frequency three-phase AC for the motor, and works in reverse during regenerative braking.
- The onboard charger turns AC from a home or public charger into DC for the battery, with power factor correction.
- In DC **fast charging**, the converter is in the station instead, and it supplies DC straight to the battery at 50 to 350 kW or more.
- A DC-DC converter supplies the car's 12 V systems from the main battery.

### Solar, wind and the grid

A solar panel's power depends on the voltage it is held at. For each level of sunlight and temperature there is one best operating voltage. **Maximum power point tracking** (MPPT) in the converter keeps adjusting the panel's voltage, measuring the power and moving toward the peak.

A **grid-tied** inverter then turns the DC into AC in step with the grid. It must follow safety and grid rules: in the US, IEEE 1547 and UL 1741 require it to stop exporting when the grid is down, so line workers are safe, and allow it to help the grid, by riding through short voltage dips and adjusting its reactive power and output with frequency. Wind turbines use similar converters to feed constant-frequency AC from a turbine whose speed changes with the wind.

At the largest scale, HVDC converter stations of hundreds to thousands of megawatts link grids and carry power over long distances and undersea (see [Power Systems and Grids](power-systems.md)).

### Wide-bandgap switches

Silicon has been the material of power switches for decades. Two newer semiconductors, with wider band gaps, are replacing it in many uses:

- **Silicon carbide** (SiC) switches block high voltages with lower losses and can run hotter. They are now common in EV traction inverters, fast chargers and solar inverters, where they raise efficiency and shrink cooling.
- **Gallium nitride** (GaN) switches turn on and off extremely fast with very low switching loss, so they can run at high frequency. GaN made the small high-power USB-C laptop chargers of recent years possible.

---

## V. How We Know

- **Circuit analysis.** The converter formulas come from the volt-second balance of the inductor and the charge balance of the capacitor in steady state, and they match measurements closely.
- **Measurement.** Efficiency is measured with power analyzers; standards such as 80 PLUS and ENERGY STAR test real products.
- **Standards.** IEEE 1547, UL 1741 and IEC 61000-3-2 define grid behavior and harmonic limits, and products are certified by test.
- **Field data.** Large fleets of EVs, solar inverters and drives show how reliable different designs are in practice.
- **Limits.** Ideal formulas ignore losses, parasitic inductance and capacitance, and electromagnetic noise, which become important at high frequency.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A converter steps voltage down by burning off the extra." | That is a linear regulator; switching converters store and release energy with little loss. |
| "A boost converter creates power." | Output current is lower than input current; power out is slightly less than power in. |
| "Faster switching is always better." | It shrinks parts but raises switching loss and electromagnetic noise. |
| "An inverter's output is always a smooth sine wave." | Cheap inverters make square or stepped waves; good ones use sine-wave PWM and filters. |
| "Solar inverters keep running during a blackout to power the street." | Grid-tied inverters must stop exporting when the grid is down, for safety. |
| "Phone chargers are small because they are low power." | They are small because high-frequency switching shrinks the transformer. |

---

## VII. Open Questions

- **Grid-forming inverters.** As inverters replace spinning generators, they must help hold grid voltage and frequency. How to design and certify grid-forming inverters at scale is an active research area.
- **Reliability.** Power electronics are often the first parts to fail in solar plants and drives. Predicting and extending their lifetime, especially of capacitors and solder joints, is still studied.
- **Solid-state transformers.** Converters that replace 60 Hz distribution transformers could control power flow and connect DC directly, but they are still costlier and less proven than iron transformers.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz electrical-engineering.power-electronics` to record how you did and schedule reviews.

1. [apply] A linear regulator drops 24 V to 5 V at 0.5 A. How much power does it waste, and what is its efficiency?
   <details><summary>Answer</summary>

   19 V × 0.5 A = 9.5 W wasted; efficiency 5 ÷ 24 ≈ 21%.
   </details>

2. [explain] Why does a switch that is fully on or fully off waste little power?
   <details><summary>Answer</summary>

   Power is voltage times current. Fully on, the voltage across it is near zero; fully off, the current is near zero.
   </details>

3. [apply] A buck converter runs from 48 V at a duty cycle of 0.25. What is its output?
   <details><summary>Answer</summary>

   0.25 × 48 = 12 V.
   </details>

4. [apply] What duty cycle does a boost converter need to make 12 V from 3 V?
   <details><summary>Answer</summary>

   12 = 3 ÷ (1 − D), so 1 − D = 0.25 and D = 0.75.
   </details>

5. [explain] Why can a phone charger's transformer be so small?
   <details><summary>Answer</summary>

   It runs at tens to hundreds of kilohertz instead of 60 Hz, and a transformer's size falls as its frequency rises.
   </details>

6. [explain] What does power factor correction do?
   <details><summary>Answer</summary>

   It makes a supply's input current follow a sine wave in step with the voltage, cutting harmonics and raising the power factor near 1.
   </details>

7. [explain] How does sine-wave PWM make AC from an H-bridge?
   <details><summary>Answer</summary>

   It switches at many kilohertz and varies the pulse widths so the average follows a sine wave; a filter removes the ripple.
   </details>

8. [recall] Why must a grid-tied solar inverter stop when the grid fails?
   <details><summary>Answer</summary>

   So it does not energize lines that workers think are dead (IEEE 1547 and UL 1741 require it).
   </details>

---

## Key References

- **Erickson, R. W., and Maksimović, D.** *Fundamentals of Power Electronics*, 3rd ed. Springer, 2020.
- **Mohan, N., Undeland, T. M., and Robbins, W. P.** *Power Electronics: Converters, Applications and Design*, 3rd ed. Wiley, 2003.
- **IEEE.** *IEEE 1547-2018: Standard for Interconnection and Interoperability of Distributed Energy Resources with Associated Electric Power Systems Interfaces*. https://standards.ieee.org/ieee/1547/5915/
- **Hart, D. W.** *Power Electronics*. McGraw-Hill, 2011.
- **UL Standards & Engagement.** *UL 1741: Inverters, Converters, Controllers and Interconnection System Equipment for Use With Distributed Energy Resources*. https://www.ulse.org/

---

## Glossary

| Term | Definition |
|------|------------|
| **Linear regulator** | A regulator that drops extra voltage across a transistor, wasting it as heat. |
| **Switching** | Turning a transistor fully on and off fast to control power with little loss. |
| **Power MOSFET** | A fast power switch for up to a few hundred volts. |
| **IGBT** | An insulated-gate bipolar transistor, a power switch for high voltage and current. |
| **Conduction loss** | Heat from current through a switch while it is on. |
| **Switching loss** | Heat during each turn-on and turn-off, growing with frequency. |
| **Heat sink** | A finned metal block that carries heat away from switches. |
| **Buck converter** | A switching converter that steps DC voltage down. |
| **Inductor** | A coil that stores energy in its magnetic field and smooths current. |
| **Duty cycle** | The fraction of each cycle that the switch is on. |
| **Boost converter** | A switching converter that steps DC voltage up. |
| **Isolation** | No direct electrical path between input and output. |
| **Flyback** | An isolated converter that stores energy in a transformer, used in small chargers. |
| **Harmonics** | Currents at multiples of the mains frequency that distort the grid. |
| **Power factor correction** | Making a supply draw sine-wave current in step with the voltage. |
| **Inverter** | A converter that makes AC from DC. |
| **H-bridge** | Four switches that can apply either polarity to a load. |
| **Sine-wave PWM** | Varying pulse widths so their average follows a sine wave. |
| **Traction inverter** | The inverter that drives an electric vehicle's motor. |
| **Fast charging** | DC charging of an EV battery from a converter in the station. |
| **Maximum power point tracking** | Adjusting a solar panel's voltage to get the most power. |
| **Grid-tied** | An inverter that feeds AC into the grid in step with it. |
| **IEEE 1547** | The US standard for connecting inverters and other resources to the grid. |
| **Silicon carbide** | A wide-bandgap semiconductor for efficient high-voltage switches. |
| **Gallium nitride** | A wide-bandgap semiconductor for very fast, efficient switches. |
