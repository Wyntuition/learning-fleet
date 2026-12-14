---
type: concept-primer
title: Motors and Motor Controls
status: review
node: electrician.motors-and-controls
written: 2026-12-14
reviews:
  - date: 2026-12-14
    by: agent:claude-electrical-factcheck
    scope: facts
    notes: Checked Table 430.250 value, 430.22, Table 430.52 percentages, 430.32, 50
      ft in sight, slip, affinity law math. No errors.
---

# Motors and Motor Controls

Motors use more of the world's electricity than any other kind of load. They turn the fans, pumps, compressors and conveyors in every commercial and industrial building. An electrician who works with motors must do two things: size the circuit that feeds the motor so that it starts and runs without tripping or overheating, and wire the controls that start, stop and protect it.

This primer explains how a three-phase induction motor works, how to read its nameplate, how NEC Article 430 sizes a motor circuit, how starters and ladder diagrams control a motor, and how variable frequency drives change its speed. The physics of motors is in [Motors, Generators and Transformers](../electrical-engineering/electric-machines.md).

This primer teaches. It does not train or qualify you to do electrical work. It follows the 2026 NEC (NFPA 70). Always use the code edition and the local rules where you work, and lock out a motor before you work on it (see [Electrical Safety](electrical-safety.md)).

Sister primers: [Breakers, Fuses, GFCI and AFCI](overcurrent-protection.md), [Commercial and Industrial Wiring](commercial-wiring.md), [Troubleshooting](troubleshooting.md), [AC Circuits](../electrical-engineering/ac-circuits.md), [Motors, Generators and Transformers](../electrical-engineering/electric-machines.md)

---

## I. How Motors Work

### The induction motor

Most motors in buildings and plants are three-phase **induction motors**. They are simple, strong and cheap, and they have no brushes to wear out.

The stator, the fixed outer part, has three sets of windings, one for each phase. Because the three phases peak one after another, the windings make a magnetic field that rotates around the stator. This rotating field induces current in the rotor bars, and that current makes the rotor's own magnetic field, which the rotating field pulls along.

The speed of the rotating field is the **synchronous speed**:

Ns = (120 × f) ÷ P

where f is the frequency in hertz and P is the number of poles. At 60 Hz, a 2-pole motor's field turns at 3600 rpm and a 4-pole motor's at 1800 rpm.

The rotor always turns a little slower than the field. If it turned at the same speed, the field would not cut the rotor bars, and no current would be induced. The difference is called **slip**, usually 2 to 5% at full load. So a 4-pole motor's nameplate says about 1750 rpm, not 1800.

### Reading the nameplate

Every motor has a **nameplate** with the data you need to install it:

- **Horsepower (hp):** the mechanical power at the shaft. 1 hp = 746 W.
- **Voltage:** for example 230/460 V, which means the motor can be connected for either voltage.
- **Full-load amps (FLA):** the current the motor draws at rated load.
- **RPM:** the speed at full load.
- **Service factor:** how much the motor can be overloaded for a time without damage. A service factor of 1.15 means it can carry 115% of its rated load.
- **Code letter:** the starting current, in kVA per horsepower.
- **Insulation class and temperature rise:** how hot the windings may get.

A dual-voltage motor has its leads numbered (T1 to T9 for most), and the nameplate shows how to connect them for each voltage.

### Starting current

When a motor starts, the rotor is not turning, so slip is 100% and the rotor bars carry a large current. This **locked-rotor** current is often 6 to 8 times the full-load current. The **inrush** lasts until the motor reaches speed, usually a few seconds.

This is why the short-circuit protection of a motor circuit is larger than its running current: it must let the starting current pass. Large starting currents also make the voltage dip, so lights may flicker when a big motor starts. A soft starter or a drive (see section IV) ramps the voltage up slowly to limit the starting current.

---

## II. Sizing Motor Circuits

### Article 430 and the table current

The NEC rules for motors are in **Article 430**. Its first rule surprises many people: for most motors, you size the conductors, the short-circuit protection and the disconnect from the **full-load current** in the NEC tables, not from the nameplate (NEC 430.6(A)(1)). The table values for three-phase motors are in Table 430.250.

The tables are used because they are a little conservative, and because a motor may be replaced later with one that has a different nameplate current. The nameplate current is used for one thing: sizing the overload protection, which must match the actual motor.

### Sizing a motor branch circuit

A motor branch circuit has three kinds of protection, and each is sized on its own:

```mermaid
flowchart TD
  A["Find the table full-load current<br/>(Table 430.250)"] --> B["Conductors: 125% of<br/>table current (430.22)"]
  B --> C["Short-circuit protection:<br/>% from Table 430.52"]
  C --> D["Overload: 115% or 125% of<br/>nameplate current (430.32)"]
  D --> E["Disconnect in sight<br/>(430.102)"]
```

**Worked example.** A 10 hp, 460 V three-phase motor, nameplate 13 A, service factor 1.15.

1. Table 430.250 gives a full-load current of 14 A.
2. Conductors: 14 × **125%** = 17.5 A. 14 AWG copper (rated 20 A at 75 °C) can work, but many electricians use 12 AWG.
3. Short-circuit and ground-fault protection, inverse time breaker: 14 × **250%** = 35 A, which is a standard size (Table 430.52). With dual-element fuses: 14 × 175% = 24.5 A, so the next standard size, 25 A.
4. **Overload** protection: service factor 1.15, so 13 × 125% = 16.25 A (430.32(A)(1)).

Notice that the breaker (35 A) is larger than the conductor's rating. This is allowed for motors because the overload relay, not the breaker, protects the conductors and the motor from overload. The breaker only clears short circuits and ground faults (see [Breakers, Fuses, GFCI and AFCI](overcurrent-protection.md)).

If the breaker trips when the motor starts, the code lets you go up to the next standard size, and in some cases higher (430.52(C)(1)).

### Overload protection

An **overload relay** protects the motor from overheating when it carries too much current for too long, for example when a pump is jammed or one phase is lost. It does not trip at the starting current, because starting is short, but it trips if a high current lasts.

The relay is set from the nameplate current (430.32):

- **125%** for motors with a service factor of 1.15 or more, or a marked temperature rise of 40 °C or less.
- **115%** for all other motors.

Most overload relays are thermal (a heater that bends a bimetal strip) or electronic (current sensors). When one trips, it opens a contact in the control circuit, which drops out the starter. Many must be reset by hand, so a worker sees that the motor stopped for a reason.

### The disconnect

Each motor and its controller need a **disconnecting means** that opens all the phase conductors (430.101 to 430.113). It must be **in sight** of the controller, and normally of the motor too (430.102). In sight means visible and not more than 50 ft away.

The reason is safety: a worker at the motor can see that it is open, and lock it out. Where a disconnect in sight of the motor is impractical, the code allows a disconnect that can be locked in the open position instead, in some cases. The disconnect must be rated in horsepower or be a listed breaker, so it can interrupt the locked-rotor current.

---

## III. Controls

### Contactors and starters

A small motor can be switched by a manual switch. Larger motors use a **contactor**: a switch with heavy contacts that is closed by an electromagnet (a coil). A small current in the coil switches a large current in the motor.

A **magnetic starter** is a contactor plus an overload relay. The motor circuit (the power circuit) runs through the main contacts and the overload heaters. A separate control circuit, often 120 V from a small control transformer, runs through the coil, the start and stop buttons and the overload contact.

Separating the two circuits is safer: the push buttons and wiring at the operator station carry only 120 V and a fraction of an ampere, while the motor runs at 480 V and many amperes.

### Ladder diagrams and the start-stop circuit

Control circuits are drawn as a **ladder diagram**: two vertical lines (the rails, L1 and L2) and horizontal rungs between them. Each rung reads from left to right: inputs (switches and contacts) first, then the output (a coil or a light), then the overload contact.

The most common circuit is the **three-wire** start-stop circuit:

```mermaid
flowchart TD
  L1["L1 (control power)"] --> STOP["Stop button<br/>(normally closed)"]
  STOP --> START["Start button<br/>(normally open)"]
  STOP --> SEAL["M seal-in contact<br/>(normally open)"]
  START --> COIL["M coil"]
  SEAL --> COIL
  COIL --> OL["Overload contact<br/>(normally closed)"]
  OL --> L2["L2"]
```

1. Press Start. Current flows through Stop, Start and the coil M. The contactor closes and the motor starts.
2. The contactor also closes a small auxiliary contact, M, wired in parallel with Start. This is the **seal-in** (holding) contact. When you let go of Start, current keeps flowing through M, so the motor keeps running.
3. Press Stop, or let the overload trip. The coil loses power, the contactor opens, and the seal-in contact opens too. The motor stays off until someone presses Start again.

This gives low-voltage protection: after a power failure, the motor does not restart by itself, which protects people who may be near the machine. A two-wire control, such as a thermostat or a float switch, restarts the motor when power returns. It is used where an automatic restart is wanted, such as a sump pump.

### Reversing

To reverse a three-phase motor, swap any two of its three phase conductors. This reverses the direction of the rotating field.

A **reversing** starter has two contactors: one connects L1, L2 and L3 to the motor as they are, and the other swaps L1 and L3. If both closed at the same time, they would short two phases together. So the starter has an **interlock**:

- A mechanical interlock: a lever that stops one contactor closing while the other is closed.
- An electrical interlock: a normally closed contact of each contactor in the coil circuit of the other.

Good practice uses both. Push-button interlocks, where the Forward button also opens the Reverse circuit, are often added.

---

## IV. Drives

### Variable frequency drives

Synchronous speed depends on frequency, so you can change a motor's speed by changing the frequency of its supply. A **variable frequency drive** (VFD) does this: it rectifies the AC supply to DC, then uses fast transistor switches to make a new AC output at any frequency, usually 0 to 60 Hz or more (see [Power Electronics](../electrical-engineering/power-electronics.md)). It also starts the motor softly, with a low current.

Drives save the most energy on fans and pumps, because of the **affinity laws**:

- Flow is proportional to speed.
- Pressure is proportional to speed squared.
- Power is proportional to speed cubed.

So a fan running at 80% speed gives 80% of the air flow but needs only about 0.8³ ≈ 51% of the power. A damper or valve that throttles the flow saves much less.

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
  title "Fan power vs speed"
  x-axis "Speed (%)" [50, 60, 70, 80, 90, 100]
  y-axis "Percent of full" 0 --> 100
  line [50, 60, 70, 80, 90, 100]
  line [12.5, 21.6, 34.3, 51.2, 72.9, 100]
```

The blue line is flow and the red line is power. Drives have their own installation rules. Their fast switching makes harmonics on the supply and voltage spikes on long motor leads, so manufacturers give limits for lead length, and the motor may need inverter-duty insulation. The drive often provides the motor's overload protection, and the conductors are sized from the drive's rated input current (430.122).

---

## V. How We Know

- **The code.** Article 430 sets the sizing rules, and the table currents come from manufacturers' data for typical motors (NFPA 70, 2026).
- **Motor standards.** NEMA MG 1 defines nameplate data, service factors, code letters and design letters for US motors.
- **Physics.** The synchronous speed formula and the affinity laws follow from how a rotating field and a fan or pump work, and they match measurements.
- **Energy studies.** The US Department of Energy has measured large energy savings when drives replace throttling on fans and pumps.
- **Limits.** Real motors vary. The table currents are averages, and a real fan saves less than the cube law predicts when the system has a fixed pressure.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Size motor conductors from the nameplate." | Use the table full-load current for conductors and short-circuit protection; the nameplate is for overloads. |
| "The breaker protects the motor from overload." | The overload relay does; the breaker clears short circuits and ground faults. |
| "A 4-pole motor runs at 1800 rpm." | Its field turns at 1800 rpm; the rotor slips to about 1750 rpm. |
| "To reverse a three-phase motor, swap all three phases." | Swap any two; swapping all three keeps the same direction. |
| "Halving fan speed halves its power." | Power falls with the cube of speed, so half speed needs about one eighth of the power. |
| "A motor that tripped its overload can just be reset." | Find why it tripped first: a jam, a lost phase or a bad bearing. |

---

## VII. Open Questions

- **More efficient motors.** Permanent magnet and synchronous reluctance motors are more efficient than induction motors, but they need drives. How fast they replace induction motors is still open.
- **Drive harmonics.** As drives multiply, how to keep the harmonics they cause from overheating transformers and neutrals is still a design question.
- **Predictive maintenance.** Sensors and software now watch motor vibration and current to predict failures. How well this works for small motors is still being tested.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz electrician.motors-and-controls` to record how you did and schedule reviews.

1. [apply] What is the synchronous speed of a 6-pole motor at 60 Hz?
   <details><summary>Answer</summary>

   120 × 60 ÷ 6 = 1200 rpm. The rotor runs a little slower, about 1160 to 1175 rpm.
   </details>

2. [recall] Which current do you use to size the conductors of a motor circuit, and which to size the overloads?
   <details><summary>Answer</summary>

   The table full-load current (Table 430.250) for conductors and short-circuit protection; the nameplate current for overloads.
   </details>

3. [apply] A motor has a table full-load current of 28 A. What is the least conductor ampacity, and the largest normal inverse time breaker?
   <details><summary>Answer</summary>

   Conductors: 28 × 125% = 35 A. Breaker: 28 × 250% = 70 A.
   </details>

4. [explain] Why can a motor's breaker be larger than its conductors' ampacity?
   <details><summary>Answer</summary>

   The overload relay protects the conductors and motor from overload. The breaker only has to clear short circuits and ground faults, and must let the starting current pass.
   </details>

5. [explain] What does the seal-in contact do in a three-wire start-stop circuit?
   <details><summary>Answer</summary>

   It is in parallel with the Start button and keeps the coil powered after Start is released. When power fails, it opens, so the motor does not restart by itself.
   </details>

6. [recall] How do you reverse a three-phase motor, and why does a reversing starter need an interlock?
   <details><summary>Answer</summary>

   Swap two phases. The interlock stops both contactors from closing at once, which would short two phases.
   </details>

7. [apply] A pump runs at 70% speed on a drive. About what fraction of full power does it need?
   <details><summary>Answer</summary>

   0.7³ ≈ 0.34, about a third of full power.
   </details>

---

## Key References

- **NFPA.** *NFPA 70: National Electrical Code*, 2026 edition, Article 430. National Fire Protection Association, 2025. https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70
- **NEMA.** *MG 1: Motors and Generators*. National Electrical Manufacturers Association. https://www.nema.org/
- **Petruzella, F. D.** *Electric Motors and Control Systems*, 3rd ed. McGraw Hill, 2020.
- **NCCER.** *Electrical Level 3 and Level 4 Trainee Guides*, 11th ed. Pearson, 2023. https://www.nccer.org/craft-catalog/electrical/
- **US Department of Energy.** *Improving Motor and Drive System Performance: A Sourcebook for Industry*. https://www.energy.gov/eere/amo/motor-systems

---

## Glossary

| Term | Definition |
|------|------------|
| **Induction motors** | AC motors whose rotor current is induced by a rotating magnetic field. |
| **Synchronous speed** | The speed of the rotating field: 120 × f ÷ P. |
| **Slip** | How much slower the rotor turns than the field. |
| **Nameplate** | The plate on a motor with its rated data. |
| **Service factor** | How much a motor can be overloaded for a time without damage. |
| **Locked-rotor** | The current a motor draws when it is not turning, at start. |
| **Inrush** | The high current while a motor starts. |
| **Article 430** | The NEC article for motors, motor circuits and controllers. |
| **Full-load current** | The current a motor draws at rated load; the NEC table value is used for sizing. |
| **125%** | The conductor ampacity for a motor, as a percent of table current. |
| **250%** | The largest normal inverse time breaker for a motor, as a percent of table current. |
| **Overload** | Too much current for too long, which overheats a motor. |
| **Overload relay** | The device that opens the control circuit when a motor is overloaded. |
| **115%** | The overload setting for motors without a 1.15 service factor or 40 °C rise. |
| **Disconnecting means** | A switch or breaker that opens all phase conductors to a motor. |
| **In sight** | Visible and not more than 50 ft away. |
| **Contactor** | A switch closed by an electromagnet, for large currents. |
| **Magnetic starter** | A contactor with an overload relay. |
| **Ladder diagram** | A drawing of a control circuit as rungs between two rails. |
| **Three-wire** | Start-stop control with a seal-in contact; it does not restart after a power failure. |
| **Seal-in** | A contact that holds the coil on after the Start button is released. |
| **Reversing** | A starter that runs a motor in either direction by swapping two phases. |
| **Interlock** | A mechanical or electrical block that stops two contactors closing together. |
| **Variable frequency drive** | A device that controls motor speed by changing the supply frequency. |
| **Affinity laws** | Flow, pressure and power of a fan or pump vary with speed, speed squared and speed cubed. |
