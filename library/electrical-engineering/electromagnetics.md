---
type: concept-primer
title: Fields, Waves and Antennas
status: review
node: electrical-engineering.electromagnetics
written: 2026-12-14
reviews:
  - date: 2026-12-14
    by: agent:claude-electrical-factcheck
    scope: facts
    notes: Checked wavelengths, bands, skin depths, dipole 73 ohm and 2.15 dBi,
      reflection math, Hertz 1887, c defined 1983. No errors.
  - date: 2026-12-15
    by: agent:claude-electrical-factcheck
    scope: facts
    notes: Checked added Smith chart (Smith 1939) and VNA/S-parameter sentence.
---

# Fields, Waves and Antennas

Circuit theory treats a wire as a perfect path and a voltage as the same everywhere along it. That works well at low frequencies, but it hides what is really going on. Charges and currents fill the space around them with electric and magnetic fields, and those fields carry the energy. At high frequencies, or over long distances, the fields matter directly: wires become transmission lines that can reflect signals, and fields break free from their sources and travel through space as radio waves, light and X-rays.

This primer explains electric and magnetic fields, Maxwell's equations in words, how electromagnetic waves form and travel, the spectrum, transmission lines and reflections, the skin effect, how antennas work, how far a radio signal can reach, and how engineers keep devices from interfering with each other. It builds on [AC Circuits](ac-circuits.md) and [Electromagnetism and Light](../science/electromagnetism-and-light.md). It describes the equations in words; the full versions use vector calculus.

Sister primers: [Electromagnetism and Light](../science/electromagnetism-and-light.md), [AC Circuits](ac-circuits.md), [Signals and Systems](signals-and-systems.md), [Motors, Generators and Transformers](electric-machines.md), [Communication Systems](communication-systems.md), [Designing Electronic Products](product-design.md)

---

## I. Fields

### Electric and magnetic fields

Two charges push or pull on each other even with nothing between them. Physicists describe this with a field. A charge fills the space around it with an **electric field**, E, measured in volts per meter. Another charge placed in that field feels a force: F = qE.

A moving charge, or a current, also makes a **magnetic field**, B, measured in teslas. A charge moving through a magnetic field feels a force at right angles to its motion. This is the force that turns motors (see [Motors, Generators and Transformers](electric-machines.md)).

**Field lines** show a field's direction and strength. Electric field lines start on positive charges and end on negative ones. Magnetic field lines form closed loops, around a wire or out of a magnet's north pole and back into its south pole. Where lines crowd together, the field is strong.

The field is not just a bookkeeping trick. It stores energy and carries it. The power that reaches a lamp from a battery flows mostly through the space around the wires, guided by them, not inside the metal.

### Maxwell's equations

In the 1860s, James Clerk Maxwell combined everything known about electricity and magnetism into a set of equations. Today they are written as four, known as **Maxwell's equations**. In words:

1. **Gauss's law:** electric field lines start and end on charges. The total field coming out of a closed surface is set by the charge inside.
2. **Gauss's law for magnetism:** magnetic field lines have no start or end. There are no single magnetic poles.
3. **Faraday's law:** a changing magnetic field makes a circulating electric field. This is how generators and transformers work.
4. **The Ampère-Maxwell law:** a current makes a circulating magnetic field, and so does a changing electric field.

The last part of law 4 was Maxwell's own addition. He realized that a changing electric field must act like a current, which he called the **displacement current**, or the laws would contradict themselves. For example, current flows into a capacitor while charging, but no charge crosses the gap. The changing electric field in the gap does the job of a current. This small addition had a huge consequence.

---

## II. Waves

### How an electromagnetic wave forms

Laws 3 and 4 together say that a changing magnetic field makes an electric field, and a changing electric field makes a magnetic field. So once a disturbance starts, each field can keep regenerating the other, and the pair moves away from its source:

```mermaid
flowchart TD
  A["Oscillating current<br/>in an antenna"] --> E["Changing electric field"]
  E -->|"Ampère-Maxwell law"| B["Changing magnetic field"]
  B -->|"Faraday's law"| E2["Changing electric field,<br/>a little farther out"]
  E2 -->|"and so on"| B
```

This is an **electromagnetic wave**. Its electric and magnetic fields are at right angles to each other and to the direction of travel. Maxwell calculated its speed from two measured electrical constants and found about 3 × 10⁸ m/s, the measured **speed of light**. He concluded that light is an electromagnetic wave. In 1887, Heinrich Hertz made and detected radio waves in his laboratory and showed that they reflect, refract and travel at the same speed, confirming Maxwell.

### Wavelength and frequency

A wave's **frequency** f is how many cycles pass per second; its **wavelength** λ (lambda) is the distance between peaks. They are linked by the speed of light, c:

c = f × λ

**Worked example.** Wi-Fi at 2.4 GHz has a wavelength of 3 × 10⁸ ÷ 2.4 × 10⁹ = 0.125 m, 12.5 cm. FM radio at 100 MHz has a wavelength of 3 m. Mains power at 60 Hz has a wavelength of 5000 km.

The wavelength sets the scale of everything in radio engineering. Antennas are sized as fractions of a wavelength, and a wire behaves like a simple circuit only when it is much shorter than a wavelength.

### The electromagnetic spectrum

Radio waves, light and X-rays are all electromagnetic waves. They differ only in frequency, and so in wavelength and in the energy of each photon. Together they form the **electromagnetic spectrum**.

| Band | Frequency | Wavelength | Uses |
|---|---|---|---|
| **Radio** | Below about 300 MHz | Above about 1 m | AM and FM radio, TV, two-way radio |
| **Microwave** | About 300 MHz to 300 GHz | 1 m to 1 mm | Cell phones, Wi-Fi, GPS, radar, ovens |
| Infrared | 300 GHz to 400 THz | 1 mm to 750 nm | Remote controls, heat cameras, fiber optics |
| Visible light | 400 to 750 THz | 750 to 400 nm | Seeing, lighting |
| Ultraviolet | 750 THz to 30 PHz | 400 to 10 nm | Sterilizing, black lights |
| X-rays and gamma rays | Above about 30 PHz | Below 10 nm | Medical imaging, radiotherapy |

Radio and microwave frequencies are a shared, limited resource. In the US, the FCC assigns bands to services, and some bands, such as 2.4 GHz and 5 GHz for Wi-Fi, can be used without a license.

Only waves with high enough photon energy, from ultraviolet up, can break chemical bonds and ionize atoms. Radio waves and microwaves are non-ionizing: their main effect on the body at high power is heating, and exposure limits are set to keep that heating small.

---

## III. Transmission Lines

### When wires become transmission lines

At low frequencies, a signal reaches the end of a wire almost instantly compared with its period. At high frequencies, or with fast digital edges, the signal takes a noticeable part of a cycle to travel. Then a pair of wires must be treated as a **transmission line**: a structure that guides a wave. A common rule of thumb is that this matters when the line is longer than about a tenth of a wavelength.

A transmission line has a **characteristic impedance**, Z₀, set by its shape and insulation, not its length. It is the ratio of voltage to current in a wave traveling along it. Common values:

- **Coaxial** cable, a center conductor inside a tube-shaped shield: 50 Ω for radio and test equipment, 75 Ω for TV and video.
- Twisted pair, as in Ethernet cable: about 100 Ω.
- Traces on a circuit board: often designed for 50 Ω or a matching value.

Signals in cable travel slower than in free space, often at about two thirds of the speed of light in coax with solid plastic insulation.

### Reflections and matching

When a wave on a line reaches a load whose impedance equals Z₀, all its power goes into the load. When the load is different, part of the wave bounces back. The **reflection** coefficient is:

Γ = (Z_L − Z₀) ÷ (Z_L + Z₀)

**Worked example.** A 50 Ω line feeds a 75 Ω antenna. Γ = (75 − 50) ÷ (75 + 50) = 0.2. The reflected power is Γ² = 4% of the incident power, which is acceptable. An open end (Z_L infinite) gives Γ = 1, and a short gives Γ = −1: everything bounces back.

The forward and reflected waves add to form a **standing wave** on the line, with fixed peaks and dips. Radio engineers measure the standing wave ratio (SWR) to check a match. **Matching** networks of inductors and capacitors transform a load's impedance to Z₀. In fast digital circuits, mismatched lines cause reflections that ring on signal edges, so long traces are terminated with resistors equal to Z₀. Engineers plot impedances and design matches on a Smith chart, introduced by Phillip Smith in 1939, and measure real parts with a vector network analyzer, which reports their reflection and transmission as S-parameters.

### The skin effect

At DC, current spreads evenly through a wire. At AC, the current's own changing magnetic field pushes it toward the surface. This is the **skin effect**. The **skin depth** is the depth at which the current density falls to about 37% of its value at the surface.

In copper, the skin depth is about 8.5 mm at 60 Hz, about 0.066 mm at 1 MHz and about 2 µm at 1 GHz. So at high frequencies, only a thin outer layer of a conductor carries current, and its effective resistance rises. This is why radio conductors are often silver-plated, why high-current busbars are flat, and why some high-frequency wire is made of many thin insulated strands (litz wire).

---

## IV. Antennas

### How antennas work

An **antenna** turns a guided wave on a transmission line into a wave in free space, and back. Any accelerating charge radiates. An antenna is shaped so that the current along it radiates strongly and efficiently at the wanted frequency.

The basic antenna is the half-wave **dipole**: two straight conductors, each a quarter wavelength long, fed in the middle. Its length is about half a wavelength (in practice about 5% shorter). At its resonant frequency, its input impedance is about 73 Ω, close to that of common coax. A quarter-wave monopole over a ground plane, like a car's whip antenna, works the same way using its "mirror image" in the ground.

An antenna does not radiate equally in all directions. Its **radiation pattern** shows the strength in each direction. A vertical dipole radiates most strongly sideways, all around its axis, like a doughnut, and not at all along its ends. By reciprocity, an antenna receives best from the same directions in which it transmits best.

### Gain and directivity

An antenna cannot create power, but it can focus it. **Directivity** is how much more strongly an antenna radiates in its best direction than an imaginary isotropic antenna that radiates equally in all directions. **Gain** is directivity reduced by the antenna's own losses.

Gain is given in **dBi**, decibels relative to isotropic. A half-wave dipole has a gain of about 2.15 dBi. A Yagi TV antenna may have 10 to 15 dBi, and a satellite dish 30 to 50 dBi, with a beam only a degree or two wide. Higher gain always means a narrower beam: the power that goes to the main direction is taken from others.

### How far a signal reaches

In free space, a transmitter's power spreads over a growing sphere. The area of the sphere grows with the square of the distance, so the power per square meter falls as 1/r². This is the **inverse square** law. Double the distance and the received power falls to a quarter, which is 6 dB less.

Engineers express this as the free-space **path loss** between two isotropic antennas:

FSPL (dB) = 20 log₁₀(d in km) + 20 log₁₀(f in MHz) + 32.44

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
  title "Free-space loss at 2.4 GHz"
  x-axis "Distance (m)" ["1", "10", "100", "1000"]
  y-axis "Path loss (dB)" 0 --> 120
  line [40, 60, 80, 100]
```

Each tenfold increase in distance adds 20 dB of loss. A link budget adds up the transmitter power, the antenna gains, the path loss and other losses, and checks that the received power is above what the receiver needs. Real links lose more than free space because of walls, trees, rain and reflections, which engineers add as margins.

---

## V. Practice

### Shielding and interference

Every circuit with changing currents radiates a little, and every wire can act as a receiving antenna. **Electromagnetic compatibility** (EMC) is the discipline of making devices that neither cause nor suffer harmful interference. In the US, the FCC limits how much unintended radio energy electronic products may emit (47 CFR Part 15), and in Europe, products must meet EMC rules to carry the CE mark.

Engineers use several tools:

- **Shielding**: a conductive enclosure around a circuit. A closed metal box, or a mesh whose holes are much smaller than the wavelength, blocks fields from passing. This is a **Faraday cage**. A microwave oven's door mesh keeps its 12 cm waves inside, while letting visible light, with far shorter waves, through.
- Short current loops on circuit boards, so circuits make and pick up less magnetic field.
- Filters and ferrite beads on cables, which block high-frequency currents.
- Slower edges on digital signals, which reduce high harmonics (see [Signals and Systems](signals-and-systems.md)).

---

## VI. How We Know

- **Experiment.** Hertz's 1887 experiments confirmed electromagnetic waves. Measurements of the speed of light match Maxwell's prediction to high precision, and since 1983 the speed of light has been a defined constant.
- **Engineering use.** Radio, radar, GPS and fiber optics are designed from Maxwell's equations and work as predicted.
- **Computation.** Field-solver software computes the fields of antennas and circuit boards from Maxwell's equations; engineers compare the results with measurements in test chambers.
- **Measurement tools.** Network analyzers measure impedance and reflections, and spectrum analyzers measure emissions.
- **Limits.** Maxwell's equations are classical. At the scale of single photons, quantum electrodynamics is needed, though for nearly all engineering the classical theory is exact enough.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Electrical energy flows inside the wires." | It flows mainly through the fields around the wires, which the wires guide. |
| "A wire is just a wire at any frequency." | At high frequency it is a transmission line with impedance, delay and reflections. |
| "A high-gain antenna amplifies the signal." | It focuses power into a narrow beam; it adds no power. |
| "Radio waves and X-rays are different things." | Both are electromagnetic waves; they differ only in frequency. |
| "All radiation is dangerous like X-rays." | Radio waves are non-ionizing; at high power their main effect is heating. |
| "Signals travel through cables at the speed of light." | In cable they travel slower, often about two thirds as fast. |

---

## VIII. Open Questions

- **Crowded spectrum.** Demand for wireless data keeps growing. Sharing spectrum dynamically, and using higher millimeter-wave and terahertz bands, are active research and policy areas.
- **Metamaterials.** Engineered structures can bend and focus waves in unusual ways, for flat lenses and steerable antennas. Which designs become practical products is still open.
- **Health research.** Major health agencies find no confirmed health effects from radio exposure below current limits, but studies of long-term, low-level exposure continue.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz electrical-engineering.electromagnetics` to record how you did and schedule reviews.

1. [recall] State Faraday's law and the Ampère-Maxwell law in words.
   <details><summary>Answer</summary>

   Faraday: a changing magnetic field makes a circulating electric field. Ampère-Maxwell: a current or a changing electric field makes a circulating magnetic field.
   </details>

2. [explain] Why did Maxwell's displacement current predict electromagnetic waves?
   <details><summary>Answer</summary>

   It means a changing electric field makes a magnetic field. With Faraday's law, each changing field makes the other, so the pair can travel through empty space.
   </details>

3. [apply] What is the wavelength of a 900 MHz signal?
   <details><summary>Answer</summary>

   3 × 10⁸ ÷ 9 × 10⁸ ≈ 0.33 m.
   </details>

4. [apply] A 50 Ω line feeds a 100 Ω load. What is the reflection coefficient, and what fraction of power reflects?
   <details><summary>Answer</summary>

   Γ = (100 − 50) ÷ (100 + 50) = 1/3; reflected power is (1/3)² ≈ 11%.
   </details>

5. [explain] Why are radio-frequency conductors often silver-plated?
   <details><summary>Answer</summary>

   Because of the skin effect, high-frequency current flows only in a thin surface layer, so a highly conductive surface lowers the loss.
   </details>

6. [apply] About how long is a half-wave dipole for 100 MHz?
   <details><summary>Answer</summary>

   Half of 3 m is 1.5 m, and in practice about 5% shorter, about 1.42 m.
   </details>

7. [apply] A receiver moves from 200 m to 800 m from a transmitter in free space. How much does the signal drop?
   <details><summary>Answer</summary>

   Distance ×4, so power ÷16: 12 dB.
   </details>

8. [explain] Why does a microwave oven's door mesh block microwaves but let you see in?
   <details><summary>Answer</summary>

   Its holes are much smaller than the 12 cm microwave wavelength, so it acts as a Faraday cage for them, but much larger than the wavelength of light.
   </details>

---

## Key References

- **Ulaby, F. T., and Ravaioli, U.** *Fundamentals of Applied Electromagnetics*, 7th ed. Pearson, 2015.
- **Griffiths, D. J.** *Introduction to Electrodynamics*, 4th ed. Cambridge University Press, 2017.
- **OpenStax.** *University Physics Volume 2*, chapter 16, Electromagnetic Waves. Rice University, 2016. https://openstax.org/books/university-physics-volume-2/pages/16-introduction
- **Maxwell, J. C.** "A Dynamical Theory of the Electromagnetic Field." *Philosophical Transactions of the Royal Society of London* 155 (1865): 459-512.
- **Federal Communications Commission.** 47 CFR Part 15, Radio Frequency Devices. https://www.ecfr.gov/current/title-47/chapter-I/subchapter-A/part-15

---

## Glossary

| Term | Definition |
|------|------------|
| **Electric field** | The field around charges that pushes on other charges, in volts per meter. |
| **Magnetic field** | The field around currents and magnets that pushes on moving charges, in teslas. |
| **Maxwell's equations** | The four laws of electricity and magnetism. |
| **Displacement current** | A changing electric field that acts like a current in making a magnetic field. |
| **Electromagnetic wave** | Linked electric and magnetic fields that travel through space. |
| **Speed of light** | About 3 × 10⁸ m/s in vacuum, the speed of all electromagnetic waves. |
| **Electromagnetic spectrum** | The full range of electromagnetic waves, from radio to gamma rays. |
| **Transmission line** | A pair of conductors that guides a wave, with a set impedance. |
| **Characteristic impedance** | The voltage-to-current ratio of a wave on a line. |
| **Reflection** | Part of a wave bouncing back from a mismatched load. |
| **Standing wave** | The fixed pattern from forward and reflected waves on a line. |
| **Matching** | Making a load's impedance equal to the line's. |
| **Skin effect** | High-frequency current crowding to a conductor's surface. |
| **Skin depth** | The depth at which current density falls to about 37% of the surface value. |
| **Antenna** | A structure that turns guided waves into radiated waves and back. |
| **Dipole** | A half-wave antenna of two quarter-wave conductors fed in the middle. |
| **Radiation pattern** | A plot of an antenna's strength in each direction. |
| **Directivity** | How much an antenna concentrates power in its best direction. |
| **Gain** | Directivity reduced by an antenna's losses. |
| **dBi** | Decibels relative to an isotropic antenna. |
| **Inverse square** | Power per area falls with the square of distance. |
| **Path loss** | The loss of signal power over distance. |
| **Electromagnetic compatibility** | Making devices that neither cause nor suffer interference. |
| **Shielding** | A conductive enclosure that blocks fields. |
| **Faraday cage** | A conductive enclosure or fine mesh that blocks fields from passing. |
