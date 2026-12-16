---
type: concept-primer
title: Communication Systems
status: review
node: electrical-engineering.communication-systems
written: 2026-12-14
reviews:
  - date: 2026-12-14
    by: agent:claude-electrical-factcheck
    scope: facts
    notes: Checked dB/dBm, kTB -174 dBm/Hz, AM/FM channel plans and Carson's rule,
      superhet IFs, PCM 64 kbit/s and T1, QAM bits, BPSK 9.6 dB, Shannon formula
      and example, Hamming 1950, LDPC/turbo dates, OFDM uses, fiber 0.2 dB/km,
      Kao 1966/2009. No errors found.
---

# Communication Systems

A phone call, a Wi-Fi download, an FM song and a GPS fix all do the same job: they move information from one place to another through a medium that adds noise. Communication engineering is the study of how to do that fast, reliably and without wasting power or spectrum. It answers questions such as: how wide a band does a radio station need, how many bits per second can a channel carry, and how can a receiver fix the errors that noise makes?

This primer explains the parts of every communication link, decibels and noise, analog modulation (AM and FM) and the radio receiver, how a voice becomes bits, digital modulation from simple on-off keying to QAM, Shannon's limit on capacity, error-correcting codes, and how many users share one channel. It builds on [Signals and Systems](signals-and-systems.md) (the spectrum, sampling, modulation) and [Fields, Waves and Antennas](electromagnetics.md) (radio waves and link budgets).

Sister primers: [Signals and Systems](signals-and-systems.md), [Fields, Waves and Antennas](electromagnetics.md), [Digital Electronics](digital-electronics.md)

---

## I. The Communication System

### Source, channel and destination

Every communication link has the same five parts:

- The **source** makes the message: a voice, a picture, a file.
- The **transmitter** turns the message into a signal that suits the medium. It may compress the message, add codes against errors, and modulate a carrier.
- The **channel** carries the signal: a copper pair, a coaxial cable, an optical fiber or open space. Every channel weakens the signal, distorts it and adds noise.
- The **receiver** undoes the transmitter's work: it amplifies, filters, demodulates and corrects errors, to make the best guess of the message.
- The destination uses the message.

```mermaid
flowchart TD
  A["Source<br/>(voice, data)"] --> B["Transmitter<br/>code + modulate"]
  B --> C["Channel<br/>(wire, fiber, radio)"]
  N["Noise and<br/>interference"] --> C
  C --> D["Receiver<br/>demodulate + correct"]
  D --> E["Destination"]
```

Claude Shannon drew this model in his 1948 paper "A Mathematical Theory of Communication" (Shannon 1948). Its point is that noise is part of the design from the start: the question is never "how do we avoid noise?" but "how do we get the message through anyway?"

### Decibels and dBm

Signal powers in communication span huge ranges. A cell tower may send 20 W, and a phone may receive a billionth of a billionth of that. Engineers use the **decibel** (dB), a logarithmic ratio:

ratio in dB = 10 × log₁₀(P₂ ÷ P₁)

So a factor of 10 in power is 10 dB, a factor of 2 is about 3 dB, and a factor of 1,000 is 30 dB. Gains and losses in a chain simply add in decibels.

**dBm** is power compared with 1 milliwatt: 0 dBm = 1 mW, 30 dBm = 1 W, and −90 dBm = 10⁻¹² W, one picowatt. A strong Wi-Fi signal near the router is about −30 dBm; a phone can still decode a signal near −100 dBm.

The most important ratio in a receiver is the **signal-to-noise ratio** (SNR): signal power divided by noise power, usually in dB. It decides how well an analog signal sounds and how many bits per second a digital link can carry.

**Worked example.** A received signal is −70 dBm and the noise is −100 dBm. The SNR is −70 − (−100) = 30 dB, a power ratio of 1,000.

### Noise

The electrons in any conductor jiggle with heat, and that motion makes a random voltage called **thermal noise**. Its power is

N = k × T × B

where k is Boltzmann's constant (1.38 × 10⁻²³ J/K), T is the temperature in kelvin and B is the bandwidth in hertz. At room temperature (290 K), this is −174 dBm in each hertz of bandwidth. A 20 MHz Wi-Fi channel therefore has a noise floor of about −174 + 73 = −101 dBm, because 10 × log₁₀(20,000,000) ≈ 73.

Two lessons follow. First, a wider band lets in more noise, so a receiver filters out everything it does not need. Second, every amplifier adds some noise of its own. The **noise figure** of a receiver says how many decibels it adds to the thermal floor. A good first amplifier, close to the antenna, sets the noise figure of the whole receiver.

---

## II. Analog Modulation

### Amplitude modulation

A voice has frequencies of a few hundred to a few thousand hertz. An antenna for such low frequencies would be kilometers long, and every station would overlap. **Modulation** solves both problems: it moves the message up to a high-frequency **carrier**, and each station uses its own carrier frequency (see [Signals and Systems](signals-and-systems.md)).

In **amplitude modulation** (AM), the carrier's amplitude follows the message. The spectrum of an AM signal has the carrier in the middle and two copies of the message, the upper and lower **sidebands**, one on each side. So an AM signal needs a bandwidth of twice the highest message frequency.

**Worked example.** US AM broadcast stations use the band 540 to 1,700 kHz with channels 10 kHz apart, so each station's audio is limited to about 5 kHz (FCC). AM is simple to receive, which is why Reginald Fessenden could broadcast voice and music with it in 1906. But noise and lightning also change a signal's amplitude, so AM sounds noisy.

### Frequency modulation

In **frequency modulation** (FM), the carrier's amplitude stays constant and its frequency moves up and down with the message. The largest shift is the **frequency deviation**. Because the information is in the frequency, not the amplitude, the receiver can clip off amplitude noise. Edwin Armstrong showed in the 1930s that wideband FM gives far clearer sound than AM.

The price is bandwidth. **Carson's rule** estimates it:

B ≈ 2 × (Δf + f_m)

where Δf is the frequency deviation and f_m is the highest message frequency.

**Worked example.** FM broadcast uses a deviation of 75 kHz and audio up to 15 kHz. B ≈ 2 × (75 + 15) = 180 kHz, which fits the 200 kHz channels of the 88 to 108 MHz band (FCC). That is about eighteen times the bandwidth of an AM station: FM trades bandwidth for quality.

### The superheterodyne receiver

A radio must pick one station out of hundreds and amplify it a million times. Building sharp, high-gain filters that can be tuned across a whole band is hard. Armstrong's **superheterodyne** receiver (1918) solves this. A **mixer** multiplies the incoming signal by a local oscillator, which shifts the wanted station to one fixed **intermediate frequency** (IF). Fixed filters and amplifiers at the IF do most of the work.

```mermaid
flowchart TD
  A["Antenna"] --> B["RF amplifier"]
  B --> C["Mixer"]
  L["Local oscillator<br/>(tuning)"] --> C
  C --> D["IF filter and amplifier<br/>(fixed frequency)"]
  D --> E["Demodulator"]
  E --> F["Audio or data"]
```

Tuning changes only the local oscillator. Classic AM radios use an IF of 455 kHz and FM radios 10.7 MHz. Almost every radio, TV and phone receiver today is a superheterodyne or a close variant, often with the IF processing done digitally.

---

## III. Digital Transmission

### From voice to bits

To send a voice digitally, the transmitter samples it, quantizes each sample, and sends the numbers as bits. This is **pulse-code modulation** (PCM), invented by Alec Reeves in 1937.

The telephone network chose 8,000 samples a second, enough for voice up to about 3.4 kHz by the sampling theorem, and 8 bits for each sample. The **bit rate** of one call is 8,000 × 8 = 64,000 bits per second, 64 kbit/s (ITU-T G.711). A US T1 line carries 24 such calls, plus framing bits, at 1.544 Mbit/s.

Digital signals have a great advantage over analog ones: a repeater can decide whether each bit is a 0 or a 1 and send a clean copy, so noise does not build up over long distances (see [Digital Electronics](digital-electronics.md)). Modern systems also compress: a phone codec sends good speech at about 10 kbit/s.

### Digital modulation

Digital modulation sends bits by switching a carrier between a set of states. Each state is a **symbol**, and each symbol carries one or more bits:

| Method | What changes | Bits per symbol | Used in |
|---|---|---|---|
| ASK (on-off keying) | Amplitude | 1 | Remote keys, optical links |
| FSK | Frequency | 1 or more | Early modems, Bluetooth (GFSK) |
| BPSK | **Phase-shift keying**, 2 phases | 1 | GPS, deep-space links |
| QPSK | 4 phases | 2 | Satellite TV, cellular |
| 16-**QAM** | Amplitude and phase, 16 points | 4 | Cellular, cable modems |
| 256-QAM | 256 points | 8 | Wi-Fi, cable modems |
| 1024-QAM | 1,024 points | 10 | Wi-Fi 6 |

QAM (quadrature amplitude modulation) sends two carriers 90° apart, so each symbol is a point on a plane. The plot of the allowed points is the **constellation**. With more points, each symbol carries more bits, but the points sit closer together, so less noise is needed to push the received point into the wrong place. This is why Wi-Fi uses 1024-QAM only near the router, and falls back to QPSK or BPSK far away.

**Worked example.** A link sends 10 million symbols a second. With QPSK it carries 20 Mbit/s; with 256-QAM, 80 Mbit/s in the same bandwidth, but it needs an SNR roughly 20 dB higher.

### Errors, eyes and interference

The measure of a digital link is its **bit error rate** (BER): the fraction of bits received wrongly. It depends on Eb/N0, the energy per bit divided by the noise power per hertz. For BPSK, an Eb/N0 of about 9.6 dB gives a BER of 1 in 100,000 (Proakis and Salehi 2008).

A receiver gets its best guess by passing the signal through a matched filter, shaped like the expected pulse, and sampling at the center of each symbol. Pulses spread out in a real channel, so each symbol leaks into the next. This is **intersymbol interference** (ISI). Engineers check it with an eye diagram: many symbols drawn on top of each other. A wide-open "eye" means clean decisions; a closed eye means errors. Equalizers, filters that undo the channel's distortion, reopen it.

---

## IV. Limits, Codes and Sharing

### Shannon's capacity

In 1948, Shannon proved that every channel has a maximum rate, its **channel capacity**, below which data can be sent with as few errors as you want, and above which it cannot:

C = B × log₂(1 + SNR)

where C is in bits per second, B is the bandwidth in hertz and SNR is a power ratio (not dB).

**Worked example.** A 20 MHz channel with an SNR of 30 dB (1,000): C = 20,000,000 × log₂(1,001) ≈ 20,000,000 × 9.97 ≈ 199 Mbit/s. Doubling the bandwidth doubles the capacity; doubling the signal power adds only about 20 Mbit/s here. Bandwidth is worth more than power when the SNR is already high.

**Shannon**'s theorem says that good codes exist, but not how to build them. Engineers took about 45 years to get close to the limit in practice.

### Error-detecting and error-correcting codes

A code adds **redundancy**: extra bits, computed from the data, that let the receiver check it.

- A **parity** bit makes the number of 1s even. If one bit flips, the count is odd and the receiver knows there is an error, but not where.
- A cyclic redundancy check (CRC) is a stronger check used in Ethernet, Wi-Fi and storage. If it fails, the receiver asks for the data again.
- An **error-correcting code** adds enough redundancy to find and fix errors without asking again. Richard Hamming's 1950 code fixes any single wrong bit in a 7-bit block that holds 4 data bits.

**Worked example.** Data 1011 with even parity becomes 10111 (four 1s). If the receiver gets 10011, the count of 1s is three, so it knows an error happened.

Modern links use much stronger codes. Turbo codes (1993) and low-density parity-check (LDPC) codes, first described by Robert Gallager in 1960, come within a fraction of a decibel of Shannon's limit. LDPC codes protect data in Wi-Fi and 5G, and on hard drives and SSDs.

### Multiplexing

Many users must share each cable, fiber and band. **Multiplexing** is how they share it:

- Frequency-division (FDM): each user gets a different band, as radio stations do.
- Time-division (TDM): users take turns in short time slots, as in a T1 line.
- Code-division (CDMA): all users send at once on the same band, each with its own spreading code, and the receiver picks out one code. 3G phones used it.
- **OFDM** (orthogonal frequency-division multiplexing): one fast data stream is split across hundreds or thousands of narrow subcarriers, each sending slowly. A slow symbol is long, so echoes from buildings cause little intersymbol interference. Wi-Fi, 4G LTE, 5G and digital TV all use OFDM.

### Spectrum, cells and fiber

Radio **spectrum** is a shared, limited resource. In the US, the FCC assigns bands to services and has auctioned licenses for mobile bands since 1994. Some bands, such as 2.4 GHz and 5 GHz, can be used without a license by devices such as Wi-Fi routers.

A **cellular** network reuses the same frequencies many times. It divides an area into cells, each with a low-power base station, and cells far enough apart can use the same channels. Smaller cells mean more reuse and more capacity, which is why cities have so many small cell sites.

Most long-distance traffic, including the links behind every cell tower, travels on optical **fiber**. Light in glass loses only about 0.2 dB per kilometer at a wavelength of 1,550 nm, so signals cross 80 km or more between amplifiers, and one fiber can carry many wavelengths, each at hundreds of gigabits per second. Charles Kao showed in 1966 that pure glass could make this possible, and won the 2009 Nobel Prize in Physics for it.

---

## V. How We Know

- **Mathematics.** Shannon's capacity theorem and the error rates of each modulation are proven results from probability theory. Real modems are measured against them.
- **Measurement.** Spectrum analyzers show the sidebands of AM and the width of FM; bit error rate testers count errors at each SNR, and the results match theory to within a fraction of a decibel.
- **Standards.** ITU-T, IEEE 802.11 and 3GPP specify modulation, coding and timing, and every certified device is tested against them.
- **Regulation.** The FCC publishes band plans and channel rules, such as 10 kHz AM and 200 kHz FM channels.
- **Limits.** Simple models assume white noise and one path. Real channels fade, have echoes and interference, so systems use margins and adapt their modulation as conditions change.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "More transmit power is always the best way to go faster." | Capacity grows only with the log of SNR; more bandwidth raises it in proportion. |
| "Digital signals are not affected by noise." | Noise causes bit errors; codes and margins keep the error rate low. |
| "FM is better than AM in every way." | FM sounds clearer but needs far more bandwidth. |
| "A 5-bar signal means a fast connection." | Speed also depends on noise, interference and how many users share the cell. |
| "Error correction makes errors impossible." | It fixes errors up to a limit; above it, data must be resent or is lost. |
| "Wi-Fi at 2.4 GHz is the same as a microwave oven, so it cooks you." | Wi-Fi sends about 0.1 W spread in all directions; an oven confines about 1,000 W in a metal box. |

---

## VII. Open Questions

- **Beyond 5G.** 6G research looks at bands above 100 GHz, which offer wide bandwidth but travel only short distances and are blocked by walls and even hands.
- **Spectrum sharing.** How to let many services share the same bands safely, for example with radar or satellites, is debated by regulators and engineers.
- **Learned receivers.** Whether machine learning can design modulations and receivers that beat hand-made ones in real channels is an active research area.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz electrical-engineering.communication-systems` to record how you did and schedule reviews.

1. [recall] What are the five parts of Shannon's model of a communication system?
   <details><summary>Answer</summary>

   Source, transmitter, channel (where noise enters), receiver and destination.
   </details>

2. [apply] A signal is −60 dBm and the noise is −95 dBm. What is the SNR in dB?
   <details><summary>Answer</summary>

   −60 − (−95) = 35 dB.
   </details>

3. [apply] Use Carson's rule for an FM signal with 5 kHz deviation and 3 kHz audio.
   <details><summary>Answer</summary>

   B ≈ 2 × (5 + 3) = 16 kHz.
   </details>

4. [explain] Why does a superheterodyne receiver convert every station to one intermediate frequency?
   <details><summary>Answer</summary>

   Sharp, high-gain filters and amplifiers are easier to build at one fixed frequency. Tuning only changes the local oscillator.
   </details>

5. [apply] What is the capacity of a 1 MHz channel with an SNR of 15 (11.8 dB)?
   <details><summary>Answer</summary>

   C = 1,000,000 × log₂(16) = 4 Mbit/s.
   </details>

6. [explain] Why does 1024-QAM need a stronger signal than QPSK?
   <details><summary>Answer</summary>

   Its 1,024 constellation points are packed close together, so less noise moves a received point to the wrong one.
   </details>

7. [explain] Why does OFDM handle echoes well?
   <details><summary>Answer</summary>

   It splits the data across many slow subcarriers, so each symbol is long compared with the echo delay, and intersymbol interference is small.
   </details>

8. [misconception] "Doubling transmit power doubles the data rate." What is wrong?
   <details><summary>Answer</summary>

   Capacity grows with log₂(1 + SNR), so doubling power adds only about one bit per second per hertz at high SNR. Doubling bandwidth comes closer to doubling capacity.
   </details>

---

## Key References

- **Shannon, C. E.** "A Mathematical Theory of Communication." *Bell System Technical Journal*, 27, 379–423 and 623–656, 1948. https://doi.org/10.1002/j.1538-7305.1948.tb01338.x
- **Haykin, S., and Moher, M.** *Introduction to Analog and Digital Communications*, 2nd ed. Wiley, 2007.
- **Lathi, B. P., and Ding, Z.** *Modern Digital and Analog Communication Systems*, 5th ed. Oxford University Press, 2019.
- **Proakis, J. G., and Salehi, M.** *Digital Communications*, 5th ed. McGraw-Hill, 2008.
- **NCEES.** *FE Electrical and Computer Exam Specifications* (Communications). https://ncees.org/exams/fe-exam/
- **FCC.** *47 CFR Part 73: Radio Broadcast Services* (AM and FM channels). Federal Communications Commission. https://www.ecfr.gov/current/title-47/chapter-I/subchapter-C/part-73
- **ITU-T.** *Recommendation G.711: Pulse code modulation (PCM) of voice frequencies.* 1988. https://www.itu.int/rec/T-REC-G.711

---

## Glossary

| Term | Definition |
|------|------------|
| **Transmitter** | The part that codes and modulates a message for the channel. |
| **Channel** | The medium that carries the signal and adds noise. |
| **Receiver** | The part that recovers the best guess of the message. |
| **Decibel** | A logarithmic power ratio: 10 × log₁₀ of the ratio. |
| **dBm** | Power in decibels compared with 1 milliwatt. |
| **Signal-to-noise ratio** | Signal power divided by noise power. |
| **Thermal noise** | Random noise from heat, kTB, −174 dBm per hertz at room temperature. |
| **Noise figure** | How much noise a receiver adds, in dB. |
| **Amplitude modulation** | Varying a carrier's amplitude with the message. |
| **Sidebands** | The copies of the message above and below the carrier. |
| **Frequency modulation** | Varying a carrier's frequency with the message. |
| **Carson's rule** | FM bandwidth ≈ 2 × (deviation + highest message frequency). |
| **Superheterodyne** | A receiver that mixes each station to one intermediate frequency. |
| **Intermediate frequency** | The fixed frequency where a superheterodyne filters and amplifies. |
| **Pulse-code modulation** | Sampling and quantizing a signal to send it as bits. |
| **Symbol** | One state of a digital carrier, carrying one or more bits. |
| **QAM** | Modulation that changes amplitude and phase, so each symbol is a point on a plane. |
| **Constellation** | The set of allowed points of a digital modulation. |
| **Bit error rate** | The fraction of bits received wrongly. |
| **Channel capacity** | The highest error-free bit rate: C = B log₂(1 + SNR). |
| **Error-correcting code** | Redundant bits that let a receiver find and fix errors. |
| **Multiplexing** | Sharing one channel among many signals. |
| **OFDM** | Splitting data over many narrow subcarriers. |
| **Cellular** | A network that reuses frequencies in many small cells. |
| **Fiber** | Glass that carries light signals with very low loss. |
