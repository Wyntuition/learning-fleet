---
type: concept-primer
title: Signals and Systems
status: review
node: electrical-engineering.signals-and-systems
written: 2026-12-14
reviews:
  - date: 2026-12-14
    by: agent:claude-electrical-factcheck
    scope: facts
    notes: Checked convolution, Fourier 1807, FFT 1965, Nyquist and Shannon,
      aliasing and SNR math. No errors.
---

# Signals and Systems

A voice on a phone call, a heartbeat on a monitor, a radio broadcast and the vibration of a bridge are all signals: quantities that change over time and carry information. Anything that changes a signal, such as an amplifier, a filter, a room's echo or a car's suspension, is a system. Signals and systems is the mathematics that engineers use to describe both, and it is the shared language of audio, communications, control, imaging and much of machine learning.

Its central idea is that a signal can be seen in two ways: as a function of time, or as a sum of sine waves of different frequencies. Many problems that are hard in one view are easy in the other. This primer explains linear time-invariant systems, convolution, the Fourier series and transform, frequency response, the Laplace and z-transforms, sampling and aliasing, quantization, digital filters and modulation. It builds on [AC Circuits](ac-circuits.md). Some ideas use calculus, but each is explained in words first.

Sister primers: [AC Circuits](ac-circuits.md), [Control Systems](control-systems.md), [Amplifiers and Op-Amps](analog-electronics.md), [Microcontrollers and Embedded Systems](microcontrollers.md), [Fields, Waves and Antennas](electromagnetics.md), [Digital Electronics](digital-electronics.md), [Communication Systems](communication-systems.md)

---

## I. Signals and Systems

### Signals

A **signal** is a quantity that varies, usually with time, and carries information. A **continuous-time** signal has a value at every instant, such as the voltage from a microphone, written x(t). A **discrete-time** signal has values only at separate instants, such as a microphone's voltage measured 48,000 times a second, written x[n], where n counts the samples.

Real-world signals are continuous. Computers handle discrete-time signals, stored as numbers. Converting between the two is the job of sampling (section III).

Some signals are basic building blocks:

- A sine wave, A sin(2πft + φ), with amplitude A, frequency f and phase φ.
- A step, which is 0 before a moment and 1 after it, like switching something on.
- An impulse, a very short, very tall pulse with an area of 1, like a hammer tap. In discrete time it is simply a single sample of 1 among zeros.

### Linear time-invariant systems

A system takes an input signal and gives an output signal. Two properties make a system easy to analyze:

- **Linear:** the response to a sum of inputs is the sum of the responses to each one, and doubling the input doubles the output. This is the principle of **superposition**.
- **Time-invariant:** the system behaves the same today as tomorrow. Delay the input, and the output is delayed by the same amount, with no other change.

```mermaid
flowchart TD
  X["Input x(t)<br/>= a·x₁ + b·x₂"] --> S["LTI system<br/>(described by h(t))"]
  S --> Y["Output y(t)<br/>= a·y₁ + b·y₂"]
```

A system with both properties is an LTI system. Circuits of resistors, capacitors, inductors and op-amps in their normal range are LTI, and so are many mechanical and acoustic systems, at least for small signals. Real systems are only approximately LTI: an amplifier that clips is not linear, and a battery that ages is not time-invariant. But the LTI model is so powerful that engineers use it wherever it is close enough.

### Impulse response and convolution

Tap an LTI system with an impulse, and record its output. This output is its **impulse response**, h(t). Clap your hands in a cathedral and the long echo you hear is the cathedral's impulse response.

The impulse response tells you everything about an LTI system. Any input can be seen as a row of many tiny impulses of different heights. By linearity and time-invariance, the output is the sum of many copies of h(t), each shifted to the time of its impulse and scaled by its height. This sum is called **convolution**, written y = x * h.

**Worked example.** A discrete system's impulse response is h = [0.5, 0.5]: it averages each sample with the one before. Input x = [2, 4, 6]. The output is [1, 3, 5, 3]: the first output is 0.5 × 2, the next 0.5 × 4 + 0.5 × 2, and so on. The output is a smoothed copy of the input, with a tail.

Audio software uses convolution to make a dry recording sound as if it were played in a real hall, using the hall's measured impulse response.

---

## II. Frequency

### Fourier series

In 1807, Joseph Fourier claimed that any periodic signal, even one with sharp corners, can be built by adding sine waves. This is the **Fourier series**. The lowest sine wave, at the signal's repetition rate, is the **fundamental**. The others are at whole-number multiples of it and are called **harmonics**.

A square wave, for example, is the sum of its fundamental and its odd harmonics, with amplitudes falling as 1/n:

square wave = (4/π) × [sin(ωt) + (1/3)sin(3ωt) + (1/5)sin(5ωt) + (1/7)sin(7ωt) + ...]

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
  title "Square wave spectrum"
  x-axis "Harmonic number" ["1", "2", "3", "4", "5", "6", "7", "8", "9"]
  y-axis "Relative amplitude" 0 --> 1
  bar [1, 0, 0.333, 0, 0.2, 0, 0.143, 0, 0.111]
```

Each bar is the amplitude of one sine wave in the square wave, relative to the fundamental. The even harmonics are zero. The sharper a signal's edges, the more strong high harmonics it has. This is why fast digital edges cause radio interference, and why a note on a violin sounds different from the same note on a flute: they have the same fundamental but different harmonics.

### The Fourier transform and the FFT

A signal that does not repeat, such as a spoken word, can still be built from sine waves, but it needs a continuous range of frequencies, not just harmonics. The **Fourier transform** turns a signal of time, x(t), into a function of frequency, X(f), that says how much of each frequency the signal contains. The plot of its size against frequency is the signal's **spectrum**. The inverse transform turns it back. No information is lost; the two are different views of the same signal.

Computers use the discrete Fourier transform on sampled signals. Done directly, it takes about N² operations for N samples. The **FFT** (fast Fourier transform), published by James Cooley and John Tukey in 1965, takes about N log₂ N. For N = 1024, that is about 10,000 operations instead of about 1,000,000, a hundred times faster. The FFT made digital spectrum analysis practical, and it runs today in every phone, Wi-Fi radio and audio app.

### Frequency response and transfer function

Here is why the frequency view matters. Put a sine wave into an LTI system, and the output is a sine wave of the same frequency. Only its amplitude and phase change. So an LTI system can be described by how much it scales and shifts each frequency. This is its **frequency response**, H(f).

Then convolution in time becomes simple multiplication in frequency:

Y(f) = H(f) × X(f)

To find the output, multiply the input's spectrum by the frequency response. A low-pass filter has a frequency response near 1 at low frequencies and near 0 at high ones (see [AC Circuits](ac-circuits.md) and [Amplifiers and Op-Amps](analog-electronics.md)). The frequency response is the Fourier transform of the impulse response. The more general **transfer function**, H(s), is the Laplace transform of the impulse response.

### Laplace and z-transforms

The Fourier transform describes steady sine waves. To study systems that start, stop, grow or decay, engineers use the **Laplace transform**, which uses a complex frequency s = σ + jω. The σ part allows for growth and decay. It turns the differential equations of circuits and machines into algebra.

A transfer function is often a ratio of two polynomials in s. The values of s that make the denominator zero are the system's **poles**; those that make the top zero are its zeros. The poles decide how the system behaves on its own:

- Poles in the left half of the complex plane (negative σ) give responses that die away: the system is stable.
- Poles in the right half give responses that grow without limit: the system is unstable.
- Poles off the real axis give oscillations.

The **z-transform** does the same job for discrete-time systems, and there the stable poles are inside a circle of radius 1. These tools are the basis of [Control Systems](control-systems.md).

---

## III. Sampling

### The sampling theorem and aliasing

To process a real signal on a computer, you sample it: measure it at regular intervals, at a sampling rate f_s. The **sampling theorem**, from Harry Nyquist (1928) and Claude Shannon (1949), says that a signal can be rebuilt exactly from its samples if it contains no frequencies at or above half the sampling rate. Half the sampling rate is called the **Nyquist** frequency.

```mermaid
flowchart TD
  A["Analog signal"] --> F["Anti-aliasing filter:<br/>remove frequencies<br/>above f_s ÷ 2"]
  F --> S["Sample at f_s"]
  S --> Q["Quantize to numbers<br/>(ADC)"]
  Q --> D["Digital processing"]
  D --> R["DAC and smoothing<br/>filter rebuild the signal"]
```

If the signal has frequencies above the Nyquist frequency, they do not just disappear. They fold back and appear as false lower frequencies. This is **aliasing**, and once it happens it cannot be undone.

**Worked example.** CD audio samples at 44.1 kHz, so its Nyquist frequency is 22.05 kHz, just above the 20 kHz limit of human hearing. If a 30 kHz tone reached the sampler, it would appear at 44.1 − 30 = 14.1 kHz, an audible false tone. An analog low-pass filter before the converter removes such tones.

Aliasing is also why wagon wheels in films can seem to turn backwards: the camera samples the wheel's motion at 24 frames a second, too slowly for the spokes.

### Quantization

An ADC also rounds each sample to one of a fixed set of levels. This is **quantization**. A 16-bit converter has 65,536 levels. The rounding error acts like a small added noise.

For a full-scale sine wave, the best possible **signal-to-noise ratio** of an N-bit converter is about 6.02 × N + 1.76 dB. So each extra bit adds about 6 dB. A 16-bit CD has a theoretical signal-to-noise ratio of about 98 dB; a 24-bit studio converter could reach about 146 dB, though in practice the analog circuits around it limit it to less.

---

## IV. Digital Processing

### Digital filters

Once a signal is a list of numbers, a processor can filter it with arithmetic:

- An **FIR** (finite impulse response) filter computes each output as a weighted sum of recent inputs. The simplest is a **moving average**: y[n] = (x[n] + x[n−1] + x[n−2] + x[n−3]) ÷ 4, which smooths a noisy sensor reading. FIR filters are always stable and can have an exact linear phase, so they do not distort the shape of a pulse.
- An **IIR** (infinite impulse response) filter also feeds back earlier outputs, for example y[n] = 0.9 y[n−1] + 0.1 x[n]. Feedback lets it make a sharp filter with very few operations, but it can become unstable if designed badly, and it shifts different frequencies by different delays.

Digital filters can be changed in software, do not drift with temperature, and can do things that are hard in analog circuits. They run in hearing aids, phone calls, music apps and the sensor code of [Microcontrollers and Embedded Systems](microcontrollers.md).

### Modulation

A voice signal covers frequencies up to a few kilohertz. If every radio station broadcast those frequencies directly, they would all interfere, and antennas for such low frequencies would be kilometers long. **Modulation** solves this by using the signal to vary a high-frequency sine wave, the **carrier**.

- In AM (amplitude modulation), the signal changes the carrier's amplitude.
- In FM (frequency modulation), the signal changes the carrier's frequency.
- Digital radio, Wi-Fi and cell phones change the carrier's amplitude and phase in steps to send bits, often over many carriers at once (OFDM).

In the frequency view, modulation shifts the signal's spectrum up to sit around the carrier frequency. Each station uses a different carrier and a limited **bandwidth**, so many signals share the spectrum. A receiver selects one with a band-pass filter and shifts it back down. Sharing a channel by giving each signal its own carrier frequency is frequency-division multiplexing. Giving each signal its own short time slots in turn is time-division multiplexing, used by digital telephone and cell networks. The antennas that send and receive these signals are explained in [Fields, Waves and Antennas](electromagnetics.md).

---

## V. How We Know

- **Mathematics.** Fourier analysis, convolution and the sampling theorem are proven theorems, with exact conditions. The proofs tell engineers when the tools apply and when they do not.
- **Measurement.** Spectrum analyzers and oscilloscopes with FFTs show the predicted spectra of real signals, and filters measured in the lab match their computed frequency response.
- **History.** Nyquist (1928) and Shannon (1949) worked out sampling at Bell Labs for telephone systems. Cooley and Tukey's FFT (1965) is one of the most used algorithms in history.
- **Practice.** Every digital audio, image and radio system depends on these ideas and works as predicted.
- **Limits.** Real systems are only nearly linear and time-invariant, real filters cannot cut off perfectly, and real signals are not perfectly band-limited, so engineers leave margins.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Sampling at twice the highest frequency is always enough." | The signal must have nothing at or above half the sampling rate, and real filters need a margin. |
| "Frequencies above the Nyquist frequency are simply lost." | They alias to false lower frequencies unless filtered out before sampling. |
| "The Fourier transform loses the timing of a signal." | The full transform keeps all information; you can transform back exactly. |
| "Higher sampling rates always sound better." | Above the Nyquist rate for hearing, extra rate adds no audible information. |
| "Every system is linear if signals are small enough." | Many are nearly linear for small signals, but not all; some are never linear. |
| "Digital filters are always stable." | FIR filters are; IIR filters can be unstable if their poles are outside the unit circle. |

---

## VII. Open Questions

- **Compressed sensing.** Some signals that are sparse in some domain can be recovered from far fewer samples than the sampling theorem suggests. How widely this applies in practice, such as faster MRI scans, is still being explored.
- **Learning versus design.** Neural networks now replace hand-designed filters in some audio and radio tasks. When learned systems beat classical signal processing, and how to trust them, is an open question.
- **Graph signals.** Researchers are extending Fourier ideas to signals on networks, such as sensor grids and social graphs, where there is no simple notion of frequency.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz electrical-engineering.signals-and-systems` to record how you did and schedule reviews.

1. [recall] What two properties make a system LTI?
   <details><summary>Answer</summary>

   Linearity (superposition and scaling) and time-invariance (a delayed input gives an equally delayed output).
   </details>

2. [apply] An LTI system has impulse response h = [1, 1]. What is its output for x = [1, 2, 3]?
   <details><summary>Answer</summary>

   [1, 3, 5, 3].
   </details>

3. [recall] Which harmonics does a square wave contain?
   <details><summary>Answer</summary>

   Only the odd harmonics (1, 3, 5, 7, ...), with amplitudes falling as 1/n.
   </details>

4. [explain] Why is filtering easier in the frequency domain?
   <details><summary>Answer</summary>

   Convolution in time becomes multiplication in frequency: the output spectrum is the input spectrum times the frequency response.
   </details>

5. [explain] What do the poles of a transfer function tell you?
   <details><summary>Answer</summary>

   How the system behaves on its own: left-half-plane poles decay (stable), right-half-plane poles grow (unstable), and complex poles oscillate.
   </details>

6. [apply] A signal is sampled at 10 kHz. A 7 kHz tone is not filtered out. At what frequency does it appear?
   <details><summary>Answer</summary>

   10 − 7 = 3 kHz.
   </details>

7. [apply] What is the theoretical best signal-to-noise ratio of a 12-bit ADC?
   <details><summary>Answer</summary>

   6.02 × 12 + 1.76 ≈ 74 dB.
   </details>

8. [explain] Why can an IIR filter become unstable when an FIR filter cannot?
   <details><summary>Answer</summary>

   An IIR filter feeds back its outputs, so a bad design can make responses grow; an FIR filter uses only inputs, so its response always ends.
   </details>

---

## Key References

- **Oppenheim, A. V., and Willsky, A. S., with Nawab, S. H.** *Signals and Systems*, 2nd ed. Prentice Hall, 1997.
- **Lathi, B. P., and Green, R. A.** *Linear Systems and Signals*, 3rd ed. Oxford University Press, 2018.
- **Smith, S. W.** *The Scientist and Engineer's Guide to Digital Signal Processing*. California Technical Publishing, 1997. https://www.dspguide.com/
- **Shannon, C. E.** "Communication in the Presence of Noise." *Proceedings of the IRE* 37 (1949): 10-21.
- **Cooley, J. W., and Tukey, J. W.** "An Algorithm for the Machine Calculation of Complex Fourier Series." *Mathematics of Computation* 19 (1965): 297-301.

---

## Glossary

| Term | Definition |
|------|------------|
| **Continuous-time** | A signal with a value at every instant. |
| **Discrete-time** | A signal with values only at separate instants (samples). |
| **Linear** | A system where responses add and scale with inputs. |
| **Time-invariant** | A system that behaves the same at all times. |
| **Impulse response** | A system's output for a short impulse input, which fully describes an LTI system. |
| **Convolution** | Summing shifted, scaled copies of the impulse response to find the output. |
| **Fourier series** | A periodic signal written as a sum of harmonically related sine waves. |
| **Harmonics** | Frequencies at whole-number multiples of the fundamental. |
| **Fourier transform** | A conversion of a signal from time to frequency. |
| **Spectrum** | How much of each frequency a signal contains. |
| **FFT** | The fast Fourier transform, an efficient algorithm for the discrete Fourier transform. |
| **Frequency response** | How a system scales and shifts each frequency. |
| **Transfer function** | The Laplace transform of a system's impulse response, H(s). |
| **Laplace transform** | A transform with complex frequency s that handles growth, decay and transients. |
| **Poles** | Values of s where a transfer function becomes infinite; they set the natural behavior. |
| **Z-transform** | The discrete-time counterpart of the Laplace transform. |
| **Sampling theorem** | A band-limited signal can be rebuilt from samples taken at more than twice its highest frequency. |
| **Nyquist** | The Nyquist frequency, half the sampling rate. |
| **Aliasing** | High frequencies appearing as false low frequencies after sampling. |
| **Quantization** | Rounding each sample to one of a fixed set of levels. |
| **Signal-to-noise ratio** | The ratio of signal power to noise power, in dB. |
| **FIR** | A finite impulse response filter, using only recent inputs. |
| **IIR** | An infinite impulse response filter, which also feeds back outputs. |
| **Modulation** | Varying a carrier wave with a signal. |
| **Bandwidth** | The range of frequencies a signal occupies. |
