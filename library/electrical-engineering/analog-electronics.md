---
type: concept-primer
title: Amplifiers and Op-Amps
status: review
node: electrical-engineering.analog-electronics
written: 2026-12-14
reviews: []
---

# Amplifiers and Op-Amps

The real world is analog. A microphone gives a voltage that rises and falls with sound, a thermometer's sensor changes its resistance with heat, and a strain gauge on a bridge changes by a few millivolts under load. Before a computer can use these signals, they must be made larger, cleaned of noise and shifted into the range that an analog-to-digital converter (ADC) can read. That is the job of analog electronics.

The workhorse is the operational amplifier, or op-amp: a chip with very high gain that, with two or three resistors around it, becomes an amplifier with an exact gain, a filter, an adder or a comparator. This primer explains gain and feedback, the ideal op-amp and its basic circuits, active filters, the limits of real op-amps, and how to connect a sensor to the rest of a system. It builds on [Diodes and Transistors](semiconductors.md) and [AC Circuits](ac-circuits.md).

Sister primers: [Diodes and Transistors](semiconductors.md), [AC Circuits](ac-circuits.md), Signals and Systems, [Microcontrollers and Embedded Systems](microcontrollers.md), Control Systems

---

## I. Amplifiers

### Gain and decibels

An amplifier makes a signal larger. Its **gain** is the ratio of output to input. A voltage gain of 100 means a 10 mV input gives a 1 V output.

Gains cover a huge range, so engineers often give them in **decibel** units (dB), a logarithmic scale:

Gain (dB) = 20 × log₁₀(V_out ÷ V_in)

So a voltage gain of 10 is 20 dB, 100 is 40 dB, and 1000 is 60 dB. A gain of 0.707 is −3 dB, the point used to define a filter's cutoff. Decibels have a useful property: when you connect stages one after another, their gains in dB add. A 20 dB stage followed by a 40 dB stage gives 60 dB, a voltage gain of 1000.

### Negative feedback

In 1927, Harold Black, an engineer at Bell Labs, found a way to make amplifiers accurate. Telephone lines needed many amplifiers in a row, and each one's gain drifted with temperature and age, and added **distortion**: the output was not an exact, larger copy of the input.

Black's idea was **negative feedback**. Start with an amplifier with very high gain. Feed a fixed fraction of the output back and subtract it from the input. If the output gets too large, the fed-back signal grows and reduces it; if it gets too small, the opposite happens. The overall gain then depends almost only on the fraction fed back, which is set by stable resistors, not on the amplifier's own drifting gain.

The cost is gain: you give up most of the amplifier's raw gain. In return you get a gain that is exact and stable, much lower distortion, and a wider frequency range. Negative feedback is also the central idea of Control Systems.

---

## II. Op-Amps

### The ideal op-amp

An **op-amp** has two inputs, inverting (−) and non-inverting (+), and one output. It amplifies the difference between its inputs:

V_out = A × (V₊ − V₋)

Its **open-loop gain** A is huge, often 100,000 or more. On its own, this is useless: a difference of a few microvolts drives the output to its supply limit. But with negative feedback, an op-amp becomes a precise building block.

For an ideal op-amp with negative feedback, two **golden rules** let you analyze almost any circuit (Horowitz and Hill 2015):

1. The output does whatever it must to make the voltage difference between the inputs zero.
2. The inputs draw no current.

Real op-amps come close: the inputs draw nanoamps or less, and the difference between the inputs is microvolts.

### The inverting amplifier

The **inverting amplifier** uses two resistors. The input signal goes through R_in to the − input, R_f connects the output back to the − input, and the + input is connected to ground.

```mermaid
flowchart TD
  V["Input V_in"] --> RIN["R_in"]
  RIN --> M["Op-amp − input<br/>(virtual ground, 0 V)"]
  G["+ input to ground"] --> OA["Op-amp"]
  M --> OA
  OA --> OUT["Output V_out"]
  OUT --> RF["R_f (feedback)"]
  RF --> M
```

By rule 1, the − input is held at the same voltage as the + input, 0 V. It is called a **virtual ground**: it is not connected to ground, but the feedback keeps it at 0 V. By rule 2, all the current through R_in must continue through R_f. So:

V_in ÷ R_in = −V_out ÷ R_f, which gives gain = V_out ÷ V_in = −R_f ÷ R_in

**Worked example.** R_in = 10 kΩ and R_f = 100 kΩ give a gain of −10. A 0.2 V input gives −2 V out. The minus sign means the output is inverted: it goes down when the input goes up.

### The non-inverting amplifier and the buffer

In the **non-inverting** amplifier, the signal goes to the + input. A divider of R_f (from the output to the − input) and R_g (from the − input to ground) feeds back part of the output. The gain is:

Gain = 1 + R_f ÷ R_g

With R_f = 90 kΩ and R_g = 10 kΩ, the gain is 10, and the output is not inverted. The input draws almost no current, so this circuit does not load the source.

Connect the output straight to the − input (R_f = 0, no R_g) and the gain is exactly 1. This is a **voltage follower**, or **buffer**. It does not make the signal larger, but it can drive a heavy load from a weak source, such as a high-resistance sensor, without pulling its voltage down.

### Summing and difference amplifiers

Add more input resistors to the − input of an inverting amplifier, and the currents add at the virtual ground. This is a **summing amplifier**:

V_out = −R_f × (V₁ ÷ R₁ + V₂ ÷ R₂ + ...)

With equal resistors, it adds the inputs (and inverts the sum). Audio mixers work this way.

A **difference amplifier** uses four resistors to subtract one input from the other. With matched resistors in the ratio R₂ ÷ R₁, V_out = (R₂ ÷ R₁) × (V₂ − V₁). It amplifies the difference and rejects any voltage the two inputs have in common, such as noise picked up equally by both wires.

### Comparators and the Schmitt trigger

Without feedback, an op-amp's output jumps to its high limit when V₊ > V₋ and to its low limit when V₊ < V₋. Used this way, it is a **comparator**: it answers "is this voltage above that one?" with a digital high or low. Dedicated comparator chips are faster for this job.

A noisy input near the threshold makes a plain comparator chatter, switching back and forth many times. The fix is positive feedback: a resistor from the output to the + input moves the threshold a little after each switch. The output switches high at one threshold and low only at a lower one. This gap is **hysteresis**, and the circuit is a **Schmitt trigger**. A thermostat works the same way, turning heat on at 19 °C and off at 21 °C, so it does not cycle every second.

---

## III. Filters

### Active filters

A filter passes some frequencies and blocks others. An RC filter is passive (see [AC Circuits](ac-circuits.md)). An **active filter** adds an op-amp, which can give gain, buffer the output so the load does not change the filter, and allow sharper filters without inductors.

The **order** of a filter sets how fast it cuts off above its cutoff frequency. A first-order filter (one RC) falls by 20 dB per decade: ten times the frequency, one tenth the output. A second-order filter, such as the common Sallen-Key circuit (one op-amp, two resistors and two capacitors), falls by 40 dB per decade. This rate is called the **roll-off**.

```mermaid
---
config:
  xyChart:
    width: 340
    height: 300
  themeVariables:
    xyChart:
      plotColorPalette: "#2563eb, #dc2626"
---
xychart-beta
  title "Low-pass, cutoff 1 kHz"
  x-axis "Frequency (Hz)" ["100", "500", "1k", "2k", "10k"]
  y-axis "Gain" 0 --> 1
  line [0.995, 0.894, 0.707, 0.447, 0.0995]
  line [1.0, 0.970, 0.707, 0.243, 0.01]
```

The blue line is a first-order filter and the red line is a second-order (Butterworth) filter. Both pass 70.7% at the cutoff, but the second-order filter passes more below the cutoff and much less above it. Stack more stages for steeper filters.

---

## IV. Real Op-Amps

### Limits of real op-amps

The ideal rules break down in four common ways:

- **Gain-bandwidth product.** An op-amp's open-loop gain falls as frequency rises. For most op-amps, gain × bandwidth is a constant, the gain-bandwidth product (GBW). An op-amp with a GBW of 1 MHz set for a gain of 100 has a bandwidth of only about 10 kHz.
- **Slew rate.** The output can change only so fast, for example 0.5 V/µs for the classic 741. A 10 V peak sine wave needs a slew rate of 2π × f × 10 V, so at 0.5 V/µs the output distorts above about 8 kHz.
- **Output swing.** The output cannot reach the supply voltages. Older op-amps stop a volt or two short. **Rail-to-rail** op-amps get within millivolts, which matters with a single 3.3 V or 5 V supply.
- **Offset.** Small mismatches inside make the output act as if the inputs differed by a small **offset** voltage, from microvolts to a few millivolts. In a high-gain circuit, the offset is amplified too.

Datasheets list all of these. Choosing an op-amp means matching these limits to the job: a precision op-amp for a sensor, a fast one for video, a low-power one for a battery device.

---

## V. Sensors and Noise

### Connecting a sensor

A **sensor** turns a physical quantity into an electrical one: a thermistor's resistance changes with temperature, a photodiode makes current from light, and a strain gauge's resistance changes slightly when it is stretched. Most sensors need **signal conditioning** before an ADC can read them.

```mermaid
flowchart TD
  S["Sensor<br/>(resistance, current or mV)"] --> C["Convert to voltage<br/>(divider, bridge or<br/>transimpedance amp)"]
  C --> A["Amplify and offset<br/>to the ADC range"]
  A --> F["Anti-aliasing<br/>low-pass filter"]
  F --> ADC["ADC in a<br/>microcontroller"]
```

**Worked example.** A 10 kΩ thermistor is in a voltage divider with a 10 kΩ resistor across 3.3 V. At 25 °C, when the thermistor is 10 kΩ, the output is 3.3 × 10 ÷ (10 + 10) = 1.65 V, in the middle of a 0 to 3.3 V ADC range. As the temperature changes, the voltage moves, and the program converts it back to a temperature with a table or formula.

A strain gauge changes far less, so it goes in a Wheatstone bridge of four resistors, whose output is a few millivolts. An **instrumentation amplifier**, a precise difference amplifier built from three op-amps, amplifies that tiny difference by 100 or 1000 while rejecting noise common to both wires. Before the ADC, a low-pass filter removes frequencies above half the sampling rate, so they do not appear as false signals (see Signals and Systems).

### Noise and how to keep it out

**Noise** is any unwanted signal added to the one you want. Some is built in: every resistor makes thermal noise, and every transistor adds a little. Most practical trouble comes from outside: 60 Hz hum from mains wiring, switching spikes from digital circuits and motors, and radio interference.

Good practice keeps it out:

- Put a **bypass capacitor** (often 0.1 µF) from each chip's supply pin to ground, close to the pin. It supplies the chip's quick current spikes, so they do not travel along the supply lines.
- Use a solid ground plane on the circuit board, and keep high-current and digital return paths away from sensitive analog ones.
- Use shielded or twisted-pair cable for small signals, and a difference or instrumentation amplifier so noise picked up equally on both wires cancels.
- Filter: limit the bandwidth to what the signal needs, because noise grows with bandwidth.

---

## VI. How We Know

- **Circuit theory.** The op-amp formulas follow from Ohm's and Kirchhoff's laws plus the golden rules, and they match measurements to within the tolerance of the resistors.
- **History.** Black's negative feedback amplifier (1927) and Nyquist's 1932 stability criterion were tested in the Bell System's long-distance network. The 741 op-amp (Fairchild, 1968) made the op-amp a cheap standard part.
- **Datasheets.** Manufacturers measure gain-bandwidth, slew rate, offset and noise for every op-amp, and publish typical and worst-case values.
- **Limits.** The golden rules hold only with negative feedback and within the op-amp's limits. A circuit can also oscillate if its feedback has too much delay, which the simple rules do not show.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "An op-amp's gain is its open-loop gain." | With feedback, the resistors set the gain; the huge open-loop gain makes it exact. |
| "A virtual ground is connected to ground." | It is held at 0 V by feedback, not by a wire. |
| "A voltage follower is useless because its gain is 1." | It buffers a weak source so it can drive a heavy load. |
| "An op-amp's output can reach its supply voltage." | Only rail-to-rail types get close; others stop a volt or two short. |
| "Any op-amp works at any frequency." | The gain-bandwidth product and slew rate limit its speed. |
| "Noise comes mainly from the parts." | Most practical noise comes from outside: hum, switching and poor grounding. |

---

## VIII. Open Questions

- **Analog in a digital world.** More processing moves into software after the ADC. How much analog front end future systems need, and how much can be done digitally, is debated.
- **Lower voltages.** Chips now run at 1 V or less, which leaves little room for signal swing. Designing precise analog circuits at these voltages is an active research area.
- **Analog computing.** Some researchers are building analog circuits for machine learning, which could use far less energy than digital chips. Whether they can be accurate enough is still open.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz electrical-engineering.analog-electronics` to record how you did and schedule reviews.

1. [apply] What is a voltage gain of 1000 in decibels?
   <details><summary>Answer</summary>

   20 × log₁₀(1000) = 60 dB.
   </details>

2. [recall] What are the two golden rules of an ideal op-amp with negative feedback?
   <details><summary>Answer</summary>

   The output makes the voltage difference between the inputs zero, and the inputs draw no current.
   </details>

3. [apply] An inverting amplifier has R_in = 4.7 kΩ and R_f = 47 kΩ. What is the output for a 0.3 V input?
   <details><summary>Answer</summary>

   Gain = −47 ÷ 4.7 = −10, so the output is −3 V.
   </details>

4. [apply] What resistors give a non-inverting gain of 11?
   <details><summary>Answer</summary>

   Any with R_f ÷ R_g = 10, for example R_f = 100 kΩ and R_g = 10 kΩ.
   </details>

5. [explain] Why does a Schmitt trigger use hysteresis?
   <details><summary>Answer</summary>

   With two thresholds, noise on a slow input near the threshold cannot make the output chatter back and forth.
   </details>

6. [apply] An op-amp has a gain-bandwidth product of 3 MHz. What bandwidth does it have at a gain of 30?
   <details><summary>Answer</summary>

   3 MHz ÷ 30 = 100 kHz.
   </details>

7. [explain] Why is a strain gauge connected through a bridge and an instrumentation amplifier?
   <details><summary>Answer</summary>

   Its change is tiny, so the bridge gives a small difference voltage, and the instrumentation amplifier amplifies that difference while rejecting noise common to both wires.
   </details>

8. [misconception] "A voltage follower does nothing because its gain is 1." What is wrong?
   <details><summary>Answer</summary>

   It draws almost no current from the source and can drive a heavy load, so it isolates a weak source from its load.
   </details>

---

## Key References

- **Horowitz, P., and Hill, W.** *The Art of Electronics*, 3rd ed. Cambridge University Press, 2015.
- **Sedra, A. S., and Smith, K. C.** *Microelectronic Circuits*, 8th ed., chapter 2. Oxford University Press, 2020.
- **Carter, B., and Mancini, R.** *Op Amps for Everyone*, 5th ed. Newnes, 2017.
- **Black, H. S.** "Stabilized Feedback Amplifiers." *Bell System Technical Journal* 13 (1934): 1-18.
- **Texas Instruments.** Analog engineer's guides and op-amp application notes. https://www.ti.com/

---

## Glossary

| Term | Definition |
|------|------------|
| **Gain** | The ratio of an amplifier's output to its input. |
| **Decibel** | A log unit for gain: 20 × log₁₀ of the voltage ratio. |
| **Distortion** | When the output is not an exact, larger copy of the input. |
| **Negative feedback** | Feeding part of the output back to subtract from the input. |
| **Op-amp** | An operational amplifier: a high-gain amplifier of the difference between two inputs. |
| **Open-loop gain** | An op-amp's gain with no feedback, often 100,000 or more. |
| **Golden rules** | With feedback, the inputs are at equal voltage and draw no current. |
| **Inverting amplifier** | An op-amp circuit with gain −R_f ÷ R_in. |
| **Virtual ground** | An input held at 0 V by feedback, not by a wire. |
| **Non-inverting** | An op-amp circuit with gain 1 + R_f ÷ R_g. |
| **Voltage follower** | A non-inverting amplifier with gain 1. |
| **Buffer** | A circuit that lets a weak source drive a heavy load. |
| **Summing amplifier** | An op-amp circuit that adds its inputs. |
| **Difference amplifier** | An op-amp circuit that amplifies the difference between two inputs. |
| **Comparator** | A circuit whose output shows which input is higher. |
| **Hysteresis** | Two switching thresholds, so noise does not cause chatter. |
| **Schmitt trigger** | A comparator with hysteresis. |
| **Active filter** | A filter with an op-amp and RC parts. |
| **Order** | The number of reactive stages, which sets how steep a filter is. |
| **Roll-off** | How fast a filter's output falls past its cutoff, in dB per decade. |
| **Gain-bandwidth product** | Gain times bandwidth, about constant for an op-amp. |
| **Slew rate** | The fastest rate the output can change, in V/µs. |
| **Rail-to-rail** | An op-amp whose output swings close to its supply voltages. |
| **Offset** | A small built-in input voltage error. |
| **Sensor** | A device that turns a physical quantity into an electrical signal. |
| **Signal conditioning** | Converting, amplifying and filtering a sensor signal for an ADC. |
| **Instrumentation amplifier** | A precise difference amplifier for small sensor signals. |
| **Noise** | Any unwanted signal added to the wanted one. |
| **Bypass capacitor** | A capacitor from a chip's supply pin to ground that absorbs current spikes. |
