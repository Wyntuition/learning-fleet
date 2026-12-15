---
type: index
title: Electrical Engineering
status: review
written: 2026-12-13
reviews: []
---
# Electrical Engineering

How engineers design with electricity: circuits, electronic parts and chips, signals and control, and the machines and grids that make and use power. It assumes school algebra. Calculus helps in tier 3, and each primer explains what it uses.

For how the grid reaches your home, start with [How Electricity Reaches You](../technology/how-electricity-reaches-you.md). For the trade of wiring buildings safely, see the [Electrician Trade](../electrician/README.md) shelf.

Each topic is a **concept primer**: the big ideas, how we know them, what people commonly get wrong, and what is still open. Each primer ends with **Check Your Understanding** questions. Take them with `bun run learn -- quiz` after reading. Then `bun run learn -- review` brings each topic back at growing intervals until it sticks.

---

## Topics

### Tier 1 · Circuits

| # | Primer | Level | What it covers |
|---|--------|-------|----------------|
| 1 | [DC Circuits](dc-circuits.md) | intro | Charge, current, voltage and resistance; Ohm's law, power, series and parallel circuits, Kirchhoff's laws, and how to analyze a circuit. |
| 2 | [AC Circuits](ac-circuits.md) | intermediate | Sine waves, capacitors and inductors, impedance and phasors, resonance, and real, reactive and apparent power. |

### Tier 2 · Electronics

| # | Primer | Level | What it covers |
|---|--------|-------|----------------|
| 3 | [Diodes and Transistors](semiconductors.md) | intermediate | How doped silicon makes diodes, LEDs, solar cells and transistors, and how a transistor works as a switch and an amplifier. |
| 4 | [Amplifiers and Op-Amps](analog-electronics.md) | intermediate | Gain, feedback, operational amplifiers, filters, and how sensors are connected to the rest of a circuit. |
| 5 | [Digital Electronics](digital-electronics.md) | intermediate | Binary, logic gates, Boolean algebra, flip-flops, counters and memory, and how gates become a processor. |
| 6 | [Microcontrollers and Embedded Systems](microcontrollers.md) | intermediate | Small computers inside devices: inputs and outputs, sensors, timers, interrupts and programming hardware. |
| 7 | [Designing Electronic Products](product-design.md) | intermediate | How companies turn a circuit into a product: requirements, datasheets, schematics, PCB layout, design reviews, EMC and safety compliance, testing and manufacturing. |

### Tier 3 · Signals, Control and Waves

| # | Primer | Level | What it covers |
|---|--------|-------|----------------|
| 8 | [Signals and Systems](signals-and-systems.md) | advanced | Signals in time and frequency, sampling, the Fourier transform, filters and linear systems. |
| 9 | [Control Systems](control-systems.md) | advanced | Feedback, stability, PID controllers and how machines hold a speed, a temperature or a position. |
| 10 | [Fields, Waves and Antennas](electromagnetics.md) | advanced | Electric and magnetic fields, Maxwell's equations in practice, transmission lines, radio waves and antennas. |
| 11 | [Communication Systems](communication-systems.md) | advanced | How information travels by wire and radio: AM and FM, digital modulation, noise, channel capacity, error correction and sharing the spectrum. |

### Tier 4 · Power and Machines

| # | Primer | Level | What it covers |
|---|--------|-------|----------------|
| 12 | [Motors, Generators and Transformers](electric-machines.md) | intermediate | How magnetism turns electricity into motion and back, and how transformers change voltage. |
| 13 | [Power Systems and Grids](power-systems.md) | intermediate | Three-phase power, generation, transmission, protection and keeping a grid stable. |
| 14 | [Power Electronics](power-electronics.md) | advanced | Converters and inverters that drive motors, charge batteries and connect solar and wind to the grid. |

---

## Reading Order

Start with **DC Circuits**, then **AC Circuits**. After that, follow your interest: electronics (Diodes and Transistors → Amplifiers and Op-Amps → Digital Electronics → Microcontrollers → Designing Electronic Products), signals, control and communication (Signals and Systems → Control Systems; Fields, Waves and Antennas → Communication Systems), or power (Motors, Generators and Transformers → Power Systems and Grids → Power Electronics).
