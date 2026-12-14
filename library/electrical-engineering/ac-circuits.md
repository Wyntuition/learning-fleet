---
type: concept-primer
title: AC Circuits
status: review
node: electrical-engineering.ac-circuits
written: 2026-12-13
reviews:
  - date: 2026-12-14
    by: agent:claude-electrical-factcheck
    scope: facts
    notes: Checked all worked examples, ANSI C84.1, IEEE 1459, Steinmetz 1893. No
      errors.
---

# AC Circuits

The electricity in every wall outlet is alternating current (AC): the voltage swings from positive to negative and back, 60 times a second in North America and 50 times in most other places. AC is used because transformers can raise and lower its voltage easily. But AC adds something that DC does not have: time. Capacitors and inductors, which do nothing interesting in a steady DC circuit, now pass current, store energy and give it back every cycle. This primer explains sine waves and RMS values, reactance and impedance, phasors, resonance and filters, the three kinds of AC power, and the three-phase systems that run motors and buildings. It builds directly on [DC Circuits](dc-circuits.md); every rule there still holds, with impedance in place of resistance.

Sister primers: [DC Circuits](dc-circuits.md), [How Electricity Reaches You](../technology/how-electricity-reaches-you.md), [Electrical Safety](../electrician/electrical-safety.md), [Load Calculations](../electrician/load-calculations.md), [Motors and Motor Controls](../electrician/motors-and-controls.md), [Diodes and Transistors](semiconductors.md), [Amplifiers and Op-Amps](analog-electronics.md), [Motors, Generators and Transformers](electric-machines.md), [Power Systems and Grids](power-systems.md), [Signals and Systems](signals-and-systems.md), [Fields, Waves and Antennas](electromagnetics.md), [Power Electronics](power-electronics.md)

---

## I. Sine Waves

### The shape of AC

A generator that spins at a steady speed makes a voltage shaped like a **sine wave**. The wave is described by three numbers:

- The **amplitude** (or peak) is the largest value the wave reaches, above or below zero.
- The **frequency** f is how many full cycles happen each second, in hertz (Hz). The US grid runs at 60 Hz.
- The **period** T is the time for one cycle: T = 1 ÷ f. At 60 Hz, T = 1 ÷ 60 ≈ 16.7 ms.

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
  title "120 V RMS, 60 Hz: one cycle"
  x-axis "Time (ms)" [0, 2.1, 4.2, 6.3, 8.3, 10.4, 12.5, 14.6, 16.7]
  y-axis "Voltage (V)" -180 --> 180
  line [0, 120, 170, 120, 0, -120, -170, -120, 0]
```

The voltage is written v(t) = V_peak × sin(2πft). The quantity 2πf is called the angular frequency, ω (omega), in radians per second. At 60 Hz, ω ≈ 377 rad/s.

### RMS values

The average of a sine wave over a full cycle is zero, so the average is useless for saying how "strong" it is. Engineers use the **RMS** (root-mean-square) value instead. The RMS value of an AC voltage is the DC voltage that would heat a resistor by the same amount. For a sine wave:

V_RMS = V_peak ÷ √2 ≈ 0.707 × V_peak

**Worked example:** US outlets are 120 V RMS (ANSI C84.1). The **peak** voltage is 120 × √2 ≈ 170 V, and the voltage swings from +170 V to −170 V, so peak-to-peak it is about 340 V. When people say "120 volts", they mean RMS. Meters marked "true RMS" measure it correctly even when the wave is not a perfect sine; cheaper meters assume a sine and can be wrong on distorted waves.

### Phase

Two sine waves of the same frequency can be shifted in time. The shift is called the **phase** difference, measured in degrees: a full cycle is 360°. If one wave reaches its peak a quarter of a cycle before another, it is 90° ahead.

Phase matters because in AC circuits the current and the voltage are often not in step. In a resistor they rise and fall together (0° difference). In capacitors and inductors they do not, as the next section shows. Phase is also how the three conductors of a three-phase system differ: each is 120° from the others.

---

## II. Capacitors and Inductors in AC

### Capacitive reactance

A capacitor blocks steady DC once it is charged. With AC, the voltage keeps changing, so the capacitor keeps charging and discharging, and current flows back and forth through the circuit. Its opposition to AC is its **capacitive reactance**, in ohms:

X_C = 1 ÷ (2πfC)

The higher the frequency, the smaller X_C: a capacitor passes high frequencies easily and blocks low ones. At 0 Hz (DC) the reactance is infinite.

**Worked example:** A 10 µF capacitor at 60 Hz has X_C = 1 ÷ (2π × 60 × 0.00001) ≈ 265 Ω. Connected to 120 V, it draws 120 ÷ 265 ≈ 0.45 A. At 6 kHz the same capacitor has only 2.65 Ω.

### Inductive reactance

An **inductor** is a coil of wire. Current through it makes a magnetic field, and the field stores energy. When the current tries to change, the changing field induces a voltage that opposes the change (Faraday's and Lenz's laws). So an inductor resists changes in current. Its inductance L is measured in henries (H). Its opposition to AC is its **inductive reactance**:

X_L = 2πfL

X_L rises with frequency: an inductor passes DC and low frequencies easily and blocks high ones, the opposite of a capacitor.

**Worked example:** A 100 mH inductor at 60 Hz has X_L = 2π × 60 × 0.1 ≈ 37.7 Ω. Motors, transformers and fluorescent-lamp ballasts all contain large inductances.

### Current leads or lags

In a capacitor, the current is largest when the voltage is changing fastest, which is when the voltage crosses zero. So the current peaks a quarter cycle *before* the voltage: the current **leads** the voltage by 90°. In an inductor, the opposite happens: the current **lags** the voltage by 90°.

Students remember this with "ELI the ICE man": in an inductor (L), voltage (E) comes before current (I); in a capacitor (C), current (I) comes before voltage (E). Because the peaks of current and voltage do not line up, ideal capacitors and inductors take energy in for part of each cycle and give all of it back for the rest. Over a full cycle they use no energy.

---

## III. Impedance and Phasors

### Phasors

Adding sine waves with different phases by drawing them is slow. Engineers use **phasors** instead. A phasor is an arrow whose length is the RMS value and whose angle is the phase. Because all the waves in a circuit have the same frequency, you can drop the time part and work only with these arrows. Charles Steinmetz introduced this method in 1893, and it made AC circuit design practical (Steinmetz 1893).

A phasor can also be written as a **complex** number. Engineers use j for √−1 (because i is already used for current). A rotation of +90° is multiplying by j, and −90° is multiplying by −j.

```mermaid
flowchart LR
  V["Voltage phasor V<br/>angle 0° (reference)"]
  V --- R["Current in a resistor<br/>in phase: 0°"]
  V --- C["Current in a capacitor<br/>leads: +90° (j)"]
  V --- L["Current in an inductor<br/>lags: −90° (−j)"]
```

### Impedance

**Impedance** Z is the AC version of resistance. It combines resistance R and reactance X as one complex number:

Z = R + jX, where X = X_L − X_C

Its size is |Z| = √(R² + X²), in ohms, and its angle θ = arctan(X ÷ R) is the phase shift between voltage and current. Ohm's law becomes V = I × Z, and the series and parallel rules from DC circuits work unchanged with complex numbers.

**Worked example:** A motor winding acts like R = 30 Ω in series with X_L = 40 Ω, on 120 V, 60 Hz.

1. Z = 30 + j40 Ω. |Z| = √(30² + 40²) = 50 Ω.
2. The angle is arctan(40 ÷ 30) ≈ 53°. The current lags the voltage by 53°.
3. The current is 120 ÷ 50 = 2.4 A RMS.

With only the 30 Ω resistance, the current would be 4 A. The inductance limits the current without using energy itself.

---

## IV. Resonance and Filters

### Resonance

In a circuit with both L and C, X_L rises with frequency and X_C falls. At one frequency they are equal and cancel. This is **resonance**, and that frequency is the **resonant frequency**:

f₀ = 1 ÷ (2π√(LC))

In a series RLC circuit at f₀, the impedance is only R, so the current is largest. Energy swings back and forth between the inductor's magnetic field and the capacitor's electric field, like a child on a swing.

**Worked example:** L = 10 mH and C = 1 µF. LC = 0.01 × 0.000001 = 10⁻⁸, and √(LC) = 10⁻⁴. So f₀ = 1 ÷ (2π × 10⁻⁴) ≈ 1,590 Hz. An old radio tuner used a variable capacitor to move f₀ to the station's frequency.

### Quality factor and bandwidth

How sharp a resonance is depends on how much resistance the circuit has. The **quality factor** Q of a series RLC circuit is Q = X_L ÷ R at f₀. The **bandwidth** is the range of frequencies around f₀ where the circuit still responds strongly (above about 70.7% of the peak current). Bandwidth = f₀ ÷ Q.

**Example:** In the circuit above, X_L at 1,590 Hz is 2π × 1,590 × 0.01 ≈ 100 Ω. With R = 10 Ω, Q = 10 and the bandwidth is about 159 Hz. With R = 1 Ω, Q = 100 and the bandwidth is only about 16 Hz: a much more selective tuner.

### Filters

A filter passes some frequencies and blocks others. The simplest is a resistor and a capacitor:

- A **low-pass** filter (R in series, C to ground, output across C) passes low frequencies and blocks high ones, because C acts like a short at high frequency.
- A **high-pass** filter (C in series, R to ground) does the opposite.

The **cutoff frequency** is where the output falls to 70.7% of the input (−3 dB): f_c = 1 ÷ (2πRC).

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
  title "RC low-pass, cutoff 1 kHz"
  x-axis "Frequency (Hz)" ["10", "100", "1k", "10k", "100k"]
  y-axis "Gain" 0 --> 1
  line [1.0, 0.995, 0.707, 0.0995, 0.01]
```

**Worked example:** R = 1 kΩ and C = 0.159 µF give f_c = 1 ÷ (2π × 1,000 × 0.000000159) ≈ 1,000 Hz. Each tenfold rise in frequency above f_c cuts the output by about ten times. Filters like this remove hiss from audio, smooth sensor readings and keep radio noise out of circuits.

---

## V. AC Power

### Real, reactive and apparent power

In AC circuits, there are three kinds of power (IEEE 2010):

- **Real power** P, in watts (W), is the energy actually used: heat, light, motion. Only resistance uses it: P = I² × R.
- **Reactive power** Q, in volt-amperes reactive (var), is energy that flows into inductors and capacitors and back out each cycle: Q = I² × X. It does no work, but it still flows in the wires.
- **Apparent power** S, in volt-amperes (VA), is simply V × I. It is what the wires and transformers must carry.

They form a right triangle: S² = P² + Q².

```mermaid
flowchart TD
  P["Real power P (W)<br/>does work"] --> S["Apparent power S (VA)<br/>S² = P² + Q²<br/>what the wires carry"]
  Q["Reactive power Q (var)<br/>flows back and forth"] --> S
```

**Worked example:** For the motor winding above (2.4 A, R = 30 Ω, X_L = 40 Ω, 120 V): P = 2.4² × 30 = 172.8 W. Q = 2.4² × 40 = 230.4 var. S = 120 × 2.4 = 288 VA. Check: √(172.8² + 230.4²) = 288.

### Power factor

**Power factor** is the share of apparent power that does useful work:

PF = P ÷ S = cos θ

In the example, PF = 172.8 ÷ 288 = 0.6. A pure resistor has PF = 1. A lightly loaded motor may have PF = 0.3–0.5.

Low power factor costs money. For the same real power, a load with PF = 0.6 draws 1 ÷ 0.6 ≈ 1.7 times the current of a load with PF = 1. That extra current heats wires and transformers and uses up their capacity. Utilities often charge large industrial customers extra for low power factor.

### Power factor correction

Inductive loads take reactive power; capacitors supply it. Adding a capacitor in parallel with an inductive load cancels some or all of the reactive power, so the supply carries less current. This is **power factor correction**.

**Worked example:** To cancel the motor's 230.4 var at 120 V, 60 Hz, the capacitor needs X_C = V² ÷ Q = 120² ÷ 230.4 = 62.5 Ω. So C = 1 ÷ (2π × 60 × 62.5) ≈ 42 µF. With it, S falls to 172.8 VA and the supply current falls from 2.4 A to 172.8 ÷ 120 = 1.44 A. The motor gets the same real power. Factories use banks of capacitors for this.

---

## VI. Three-Phase Power and Transformers

### Three-phase power

Large buildings and industry use **three-phase** power: three conductors, each carrying a sine wave 120° out of step with the others. Three-phase delivers power smoothly (the total never drops to zero, as single-phase does twice per cycle), and it makes motors start and run without extra parts. For the same power, it needs less copper than single-phase (Glover et al. 2017).

There are two ways to connect three-phase loads and sources:

- **Wye** (Y or star): each phase connects between a line and a common neutral point. The line-to-line voltage is √3 times the line-to-neutral voltage. Common US systems are 208Y/120 V (120 × √3 ≈ 208) and 480Y/277 V (277 × √3 ≈ 480).
- **Delta** (Δ): each phase connects between two lines, with no neutral. Line voltage and phase voltage are equal.

Total power in a balanced three-phase load is P = √3 × V_line × I_line × PF. **Worked example:** A 480 V three-phase motor draws 20 A at PF 0.85. P = 1.732 × 480 × 20 × 0.85 ≈ 14.1 kW.

### Transformers

A **transformer** is two coils wound on one iron core. AC in the first coil makes a changing magnetic field in the core, which induces a voltage in the second coil. The voltages are in the ratio of the number of turns, the **turns ratio**:

V₂ ÷ V₁ = N₂ ÷ N₁

Power in roughly equals power out (large transformers are over 98% efficient), so when the voltage goes down, the current goes up by the same ratio.

**Worked example:** A pole transformer has 7,200 V on its primary and 240 V on its secondary: a 30:1 turns ratio. If a house draws 100 A at 240 V (24 kVA), the primary carries about 100 ÷ 30 ≈ 3.3 A. Transformers work only with changing current. This is the main reason the grid uses AC.

---

## VII. How We Know

- **Mathematics.** Sine-wave analysis follows from the same laws as DC (Ohm and Kirchhoff) plus the laws of capacitors and inductors. Steinmetz's complex-number method (1893) turned the calculus into algebra.
- **Measurement.** Oscilloscopes show voltage and current waves directly, so the phase shifts in this primer can be seen. Power analyzers measure P, Q and S on real equipment.
- **Standards.** IEEE 1459 defines the power quantities for real, distorted waveforms (IEEE 2010). ANSI C84.1 sets the US service voltage ranges (ANSI 2020).
- **A century of practice.** Every grid, motor and transformer since the 1890s has been designed with these methods.
- **Limits.** The methods assume linear parts and pure sine waves. Electronics such as LED drivers and chargers draw distorted currents (harmonics) that need more advanced analysis.

---

## VIII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "120 V AC means the voltage is 120 V." | 120 V is the RMS value. The peak is about 170 V. |
| "Capacitors and inductors waste power like resistors." | Ideal ones store energy and give it back; they use no real power. |
| "Impedance is just resistance with a new name." | Impedance also has a phase angle, and its reactive part changes with frequency. |
| "Watts = volts × amps in every AC circuit." | V × I gives volt-amperes. Watts = V × I × power factor. |
| "Three-phase 208 V means each phase is 208 V to neutral." | In a 208Y/120 V system each phase is 120 V to neutral; 208 V is between two phases. |
| "A transformer makes power." | It changes the ratio of voltage to current. Power out is slightly less than power in. |

---

## IX. Open Questions

AC circuit theory is settled. The open questions are about new kinds of loads:

- **Harmonics.** Electronic loads draw currents that are not sine waves. How much distortion the grid can take, and how to share the cost of fixing it, is still argued.
- **Inverter-based grids.** As solar, wind and batteries replace spinning generators, grids lose the natural inertia that holds frequency steady. Engineers are still learning how inverters should "form" the grid.
- **AC or DC?** High-voltage DC links and DC microgrids in data centers and buildings are growing. Where DC should replace AC is an open design question.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz electrical-engineering.ac-circuits` to record how you did and schedule reviews.

1. [recall] What is the peak voltage of a 230 V RMS supply?
   <details><summary>Answer</summary>

   230 × √2 ≈ 325 V.
   </details>

2. [apply] What is the reactance of a 1 µF capacitor at 1 kHz?
   <details><summary>Answer</summary>

   X_C = 1 ÷ (2π × 1,000 × 0.000001) ≈ 159 Ω.
   </details>

3. [explain] Why does an inductor's reactance rise with frequency?
   <details><summary>Answer</summary>

   An inductor opposes changes in current. At higher frequency the current changes faster, so the induced opposing voltage is larger.
   </details>

4. [apply] A load has R = 6 Ω and X_L = 8 Ω on 100 V. Find |Z|, the current and the power factor.
   <details><summary>Answer</summary>

   |Z| = √(36 + 64) = 10 Ω. I = 100 ÷ 10 = 10 A. PF = R ÷ |Z| = 0.6.
   </details>

5. [explain] Why do utilities care about a customer's power factor?
   <details><summary>Answer</summary>

   Low power factor means more current for the same real power. The extra current heats and fills the utility's wires and transformers without doing useful work.
   </details>

6. [misconception] "A capacitor bank added to a factory reduces the power its motors use." What is wrong?
   <details><summary>Answer</summary>

   The motors use the same real power. The capacitors supply the reactive power locally, so the supply carries less current.
   </details>

7. [recall] In a 480Y/277 V system, what is the voltage from one phase to neutral, and from phase to phase?
   <details><summary>Answer</summary>

   277 V phase to neutral, 480 V phase to phase (277 × √3).
   </details>

8. [apply] A transformer steps 480 V down to 120 V. If the secondary carries 40 A, about what current flows in the primary?
   <details><summary>Answer</summary>

   The turns ratio is 4:1, so the primary current is about 40 ÷ 4 = 10 A.
   </details>

---

## Key References

- **OpenStax.** *University Physics Volume 2*, chapter 15 (Alternating-Current Circuits). Rice University, 2016. https://openstax.org/books/university-physics-volume-2/pages/15-introduction
- **Hambley, A. R.** *Electrical Engineering: Principles and Applications*, 7th ed., chapter 5. Pearson, 2018.
- **Alexander, C. K., and Sadiku, M. N. O.** *Fundamentals of Electric Circuits*, 7th ed. McGraw-Hill, 2020.
- **Glover, J. D., Overbye, T. J., and Sarma, M. S.** *Power System Analysis and Design*, 6th ed. Cengage, 2017.
- **IEEE.** *IEEE Std 1459-2010: Definitions for the Measurement of Electric Power Quantities Under Sinusoidal, Nonsinusoidal, Balanced, or Unbalanced Conditions.* 2010.
- **ANSI.** *ANSI C84.1-2020: American National Standard for Electric Power Systems and Equipment, Voltage Ratings (60 Hz).* NEMA, 2020.
- **Steinmetz, C. P.** "Complex Quantities and Their Use in Electrical Engineering." *Proceedings of the International Electrical Congress*, Chicago, 1893.

---

## Glossary

| Term | Definition |
|------|------------|
| **Sine wave** | The smooth, repeating wave shape of AC voltage and current. |
| **Amplitude** | The largest value a wave reaches; also called the peak. |
| **Frequency** | Cycles per second, in hertz. |
| **Period** | The time for one cycle: 1 ÷ frequency. |
| **RMS** | The value of an AC wave that heats a resistor like the same DC value. |
| **Phase** | The shift in time between two waves, in degrees. |
| **Capacitive reactance** | A capacitor's opposition to AC: 1 ÷ (2πfC). |
| **Inductor** | A coil that stores energy in a magnetic field and opposes changes in current. |
| **Inductive reactance** | An inductor's opposition to AC: 2πfL. |
| **Phasor** | An arrow (or complex number) for a sine wave's size and phase. |
| **Impedance** | Resistance and reactance combined: Z = R + jX. |
| **Resonance** | The frequency where inductive and capacitive reactance cancel. |
| **Quality factor** | How sharp a resonance is: X_L ÷ R. |
| **Bandwidth** | The range of frequencies a resonant circuit responds to strongly. |
| **Low-pass** | A filter that passes low frequencies and blocks high ones. |
| **Cutoff frequency** | Where a filter's output falls to 70.7% of its input. |
| **Real power** | Power that does work, in watts. |
| **Reactive power** | Power that flows back and forth each cycle, in var. |
| **Apparent power** | Volts times amps, in VA. |
| **Power factor** | Real power ÷ apparent power. |
| **Power factor correction** | Adding capacitors to cancel an inductive load's reactive power. |
| **Three-phase** | Three AC waves, 120° apart, on three conductors. |
| **Wye** | A three-phase connection with a common neutral point. |
| **Delta** | A three-phase connection in a triangle, with no neutral. |
| **Transformer** | Two coils on one core that change AC voltage by the turns ratio. |
