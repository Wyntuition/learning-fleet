---
type: concept-primer
title: Troubleshooting
status: review
node: electrician.troubleshooting
written: 2026-12-14
reviews:
  - date: 2026-12-14
    by: agent:claude-electrical-factcheck
    scope: facts
    notes: Checked open-neutral reasoning, megohmmeter voltages, NEMA 1 percent
      unbalance derating. No errors.
---

# Troubleshooting

A good troubleshooter does not guess. When a circuit stops working, a breaker keeps tripping or a motor will not start, there are hundreds of places the fault could be. A method turns that search into a short list of tests, each of which cuts down the places the fault can hide. Electricians who troubleshoot well save hours, replace fewer good parts, and stay safe while they work near live conductors.

This primer gives you a method, the main kinds of faults and how each one shows up, tests that find them, how to read a tripped breaker, common motor faults, and how maintenance stops faults before they start. It uses the meters from [Tools and Testing](tools-and-testing.md) and the circuits from [Wiring a House](residential-wiring.md) and [Motors and Motor Controls](motors-and-controls.md).

This primer teaches. It does not train or qualify you to do electrical work. Testing live circuits is dangerous and is regulated by OSHA and NFPA 70E (2024). Only qualified people may do it.

Sister primers: [Tools and Testing](tools-and-testing.md), [Electrical Safety](electrical-safety.md), [Motors and Motor Controls](motors-and-controls.md), [Breakers, Fuses, GFCI and AFCI](overcurrent-protection.md), [Wiring a House](residential-wiring.md)

---

## I. The Method

### Five steps

Most trade schools teach a version of the same method. It is the scientific method applied to a circuit.

```mermaid
flowchart TD
  A["1. Gather symptoms:<br/>ask, look, listen, smell"] --> B["2. Form a hypothesis:<br/>what could cause this?"]
  B --> C["3. Test the hypothesis<br/>with a meter"]
  C -->|"Not confirmed"| B
  C -->|"Confirmed"| D["4. Fix the cause,<br/>not only the symptom"]
  D --> E["5. Verify: test the<br/>whole system again"]
```

1. **Gather the symptoms.** Ask the person who reported it: What stopped working? When? Did anything change, such as new equipment, a storm or work by someone else? Then look, listen and smell: scorch marks, a hum, the smell of hot insulation. Each **symptom** is a clue.
2. **Form a hypothesis.** From the symptoms and the wiring diagram, list the possible causes, most likely and easiest to check first. A **hypothesis** is a cause you can test.
3. **Test it.** Use a meter to confirm or rule out each cause. If the test rules it out, go back to step 2.
4. **Fix the cause.** A blown fuse is a symptom. Replacing it without finding the short that blew it only blows another fuse.
5. **Verify.** After the repair, test the whole system, not just the part you fixed. Then write down what you found and did.

### Safety while troubleshooting

Troubleshooting often means measuring voltage on live circuits. NFPA 70E treats this as energized work: only a **qualified** person may do it, with the right personal protective equipment for the shock and arc-flash hazards, and a meter rated for the location (CAT III or CAT IV in panels). See [Electrical Safety](electrical-safety.md).

Two rules keep the risk low:

- Measure live only to find the fault. Then **de-energize**, lock out and test before touch to make the repair.
- Use resistance and continuity tests on de-energized circuits wherever you can. An ohmmeter connected to a live circuit can be damaged or give a false reading.

### Half-splitting

When a fault is somewhere along a long chain, such as a string of receptacles, a run of lights or the contacts in a control circuit, test in the middle first. If the middle is good, the fault is in the second half; if it is bad, it is in the first half. Then test the middle of the half that is left.

This is **half-splitting**. Each test removes half of the places the fault can be. In a chain of 16 points, testing one by one can take 16 tests; half-splitting takes at most 4. Where some parts are much more likely to fail, such as a connection that has burned before, test them first.

---

## II. Kinds of Faults

### Opens, shorts and ground faults

Almost every fault is one of three kinds, or a weak version of one.

| Fault | What happens | What you see | How to find it |
|---|---|---|---|
| **Open circuit** | A break in the path, such as a loose wire, a broken conductor or a failed switch | The load does not work; no current; the breaker does not trip | Voltage is present up to the break and missing after it |
| **Short circuit** | A hot touches a neutral or another hot, with almost no resistance | Very high current; the breaker trips at once; maybe a flash or burn mark | Resistance between conductors is near 0 Ω with the circuit off and loads removed |
| **Ground fault** | A hot touches a grounded part, such as a box, a conduit or a motor frame | The breaker or GFCI trips; metal may be live if grounding is bad | Low resistance from hot to ground; insulation test fails |

In an open circuit, the full voltage appears across the break. If a lamp does not work and you measure 120 V across an open switch, the switch is the open. If you measure 0 V across the lamp socket and 120 V from hot to ground but 0 V from hot to neutral, the neutral is open somewhere.

### High-resistance connections

A loose or corroded connection is a partial open. It still carries current, but its resistance is higher than it should be. By Ohm's law, power lost in it is P = I² × R, so it gets hot under load. Over months it oxidizes further, gets hotter and can start a fire. Many electrical fires start at a **high-resistance connection** at a receptacle, a breaker or a lug.

A resistance test with the circuit off may miss it, because the ohmmeter's tiny current shows a few tenths of an ohm as "good". The better test is a **voltage drop test** under load: with the load running, measure the voltage across the connection itself. A good connection drops almost nothing, a few millivolts. A bad one drops a volt or more. Measuring from the source to the load and comparing it with the voltage at the source shows how much the whole path loses.

A thermal (infrared) camera finds the same fault from a distance: a bad connection under load is hotter than its neighbors.

### The open neutral

An **open neutral** is one of the most confusing faults, and one of the most damaging. It happens when the shared neutral of a 120/240 V service or a multiwire branch circuit breaks or comes loose.

```mermaid
flowchart TD
  A["Shared neutral opens"] --> B["120 V loads on the two legs<br/>are now in series across 240 V"]
  B --> C["Voltage divides by<br/>each side's resistance"]
  C --> D["Lightly loaded side gets more<br/>than 120 V: lights get bright"]
  D --> E["At the same time, the heavily<br/>loaded side gets less than<br/>120 V: lights get dim"]
  E --> F["Electronics on the high<br/>side can be damaged"]
```

With the neutral gone, the loads on leg A and the loads on leg B are connected **in series** across 240 V. The voltage divides by their resistance: the side with fewer loads has higher resistance and gets more of the 240 V. So lights on one side get bright while lights on the other get dim, and the brightness changes when something on the other side turns on.

If customers report lights that dim and brighten when a large appliance starts, suspect an open or loose neutral, often at the service or the meter base. Measure hot to neutral on both legs under load: an open neutral shows two voltages that add to 240 V but are not equal. The utility must fix a neutral fault on its side of the meter.

---

## III. Testing

### Ghost voltage and reading meters

A dead conductor that runs beside live ones can pick up a **ghost voltage** by capacitive coupling. A high-impedance digital multimeter can read it as tens of volts. It cannot drive a load, but it can make an open circuit look live.

A meter's **low-impedance** (LoZ) mode puts a small load on the circuit, which drains a ghost voltage to near zero while a real source holds its voltage. When a reading does not make sense, check it in LoZ mode, or with a solenoid tester that draws current. See [Tools and Testing](tools-and-testing.md).

Always ask what a reading means. A voltage reading tells you two points have a difference in potential. A reading of 0 V can mean "no voltage" or "both points are at the same voltage", such as across a closed switch.

### Reading a tripped breaker

When a breaker trips, how fast it trips is a clue (see [Breakers, Fuses, GFCI and AFCI](overcurrent-protection.md)):

- **Trips at once** when you reset it, with nothing turned on: a short circuit or ground fault in the wiring. Do not keep resetting it. Turn it off, disconnect the loads and test the wiring with an ohmmeter or insulation tester.
- **Trips after** minutes or hours: an overload. Too many loads are on the circuit, or one load draws more current than it should. Measure the current with a clamp meter.
- **Trips when one appliance starts:** a short or ground fault in that appliance, or a large starting current.
- **A GFCI trips:** current is leaking to ground, often from water in an outdoor box or a failing appliance.
- **An AFCI trips:** it sensed arcing, such as a damaged cord, a loose connection or a nail through a cable. Some AFCIs show a code that tells which kind of fault they saw.

### Insulation resistance testing

Shorts and ground faults often start slowly, as insulation weakens with heat, moisture and age. An ordinary ohmmeter at a few volts shows the insulation as perfect. A **megohmmeter** applies a high DC voltage, such as 500 V or 1000 V, and measures **insulation resistance** in megohms.

The circuit must be de-energized and locked out, and electronics such as drives, dimmers and surge devices must be disconnected, because the test voltage can damage them. Compare readings with the manufacturer's values and with earlier tests. A reading that falls each time it is taken shows insulation that is heading for failure, even if it still passes.

---

## IV. Motors and Maintenance

### Common motor faults

When a motor will not run, first find out whether the problem is in the motor, the power to it, or its controls. A motor that hums but does not turn has power; a motor that is silent may have none, or its starter may not be closing.

- **Control faults:** a starter that does not pull in may have a failed coil, a tripped overload, an open stop button or a lost control fuse. Check the control circuit rung by rung with a voltmeter, using half-splitting.
- **Single phasing:** if one phase of a three-phase supply is lost, from a blown fuse or a burned contact, a running motor keeps turning but draws much more current in the other two phases and overheats. A stopped motor will hum and not start. Its overload relay should trip. Check all three phase voltages and currents.
- **Bearings:** noise, vibration and heat at the shaft ends. Bearings are the most common mechanical failure in motors.
- **Windings:** a shorted or grounded winding trips the breaker. Test with a megohmmeter from each winding to the frame, and measure the resistance of each winding: the three should be almost equal.
- **Unbalanced voltage:** a small voltage unbalance between phases causes a much larger current unbalance, which overheats the motor. NEMA recommends derating motors when voltage unbalance is over 1%.

### Preventive maintenance

The best fault is the one that never happens. **Preventive maintenance** finds weak parts before they fail: tightening connections to their torque values, cleaning dust from equipment, thermal surveys of panels under load, insulation tests of motors and cables, and exercising breakers.

NFPA 70B became a standard in its 2023 edition, so facilities that adopt it must have a written electrical maintenance program, not just recommendations. Good **records** are part of it. A list of past readings lets you see a trend, and a log of past faults tells the next troubleshooter where to look first.

---

## V. How We Know

- **Physics.** Ohm's law and the series circuit rule explain every test above: why voltage appears across an open, why a loose connection heats, and why an open neutral divides 240 V.
- **Safety standards.** NFPA 70E (2024) and OSHA 1910 Subpart S set the rules for testing live circuits, based on decades of injury data.
- **Maintenance standards.** NFPA 70B (2023) and ANSI/NETA standards give test methods and the values that equipment should meet.
- **Field experience.** Trade training (NCCER) and meter makers such as Fluke teach methods refined by many years of practice.
- **Limits.** Real faults can be intermittent, show only under load or in heat, or have more than one cause. The method still works, but some faults take patience.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "If a breaker trips, put in a bigger breaker." | Find the cause. A bigger breaker can let the wire overheat. |
| "0 V means no voltage is there." | It can mean two points are at the same voltage, such as across a closed switch. |
| "A connection that reads 0.2 Ω is fine." | Test it under load. A voltage drop of a volt or more shows a bad connection. |
| "Lights that go bright and dim mean a bad bulb." | Many lights doing it, on different circuits, points to an open neutral. |
| "Replacing the blown fuse fixes the problem." | The fuse is the symptom; find what blew it. |
| "A motor that runs is getting all three phases." | A running motor can keep turning on two phases while it overheats. |

---

## VII. Open Questions

- **Smart devices.** Smart breakers and panels can log events and report faults. How much they will change troubleshooting in houses is still unclear.
- **Predictive tools.** Online monitoring and software that predicts failures are growing in plants. How well they work for small facilities, and whether they are worth the cost, is still being studied.
- **Intermittent faults.** Faults that come and go remain hard to find. Data loggers help, but there is no complete method for them.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz electrician.troubleshooting` to record how you did and schedule reviews.

1. [recall] What are the five steps of the troubleshooting method?
   <details><summary>Answer</summary>

   Gather symptoms, form a hypothesis, test it, fix the cause, and verify the whole system.
   </details>

2. [apply] A control circuit has 12 contacts in series and one is open. With half-splitting, how many tests do you need at most?
   <details><summary>Answer</summary>

   Four (12 → 6 → 3 → 2 → 1, rounding up).
   </details>

3. [explain] A lamp does not light. You measure 120 V across its open switch. What does that tell you?
   <details><summary>Answer</summary>

   The full voltage appears across an open, so the switch is the open (the rest of the path is good).
   </details>

4. [explain] Why is a voltage drop test under load better than a resistance test for finding a bad connection?
   <details><summary>Answer</summary>

   An ohmmeter's tiny current shows a few tenths of an ohm as good. Under load, a bad connection drops a volt or more and heats up.
   </details>

5. [apply] In a house, lights on one leg get brighter when the dryer runs and lights on the other get dim. What is the likely fault?
   <details><summary>Answer</summary>

   An open or loose neutral, often at the service or meter base. The 120 V loads are in series across 240 V.
   </details>

6. [recall] What does it mean when a breaker trips at once on reset, and when it trips after an hour?
   <details><summary>Answer</summary>

   At once: a short circuit or ground fault. After an hour: an overload.
   </details>

7. [explain] What happens when a running three-phase motor loses one phase?
   <details><summary>Answer</summary>

   It keeps turning but draws more current in the other two phases and overheats; the overload relay should trip. A stopped motor will hum and not start.
   </details>

8. [misconception] "A breaker that trips often should be replaced with a larger one." What is wrong?
   <details><summary>Answer</summary>

   The breaker protects the wire. A larger breaker lets the wire overheat; find and fix the cause of the trips.
   </details>

---

## Key References

- **NFPA.** *NFPA 70E: Standard for Electrical Safety in the Workplace*, 2024 edition. National Fire Protection Association, 2023. https://www.nfpa.org/codes-and-standards/nfpa-70e-standard-development/70e
- **NFPA.** *NFPA 70B: Standard for Electrical Equipment Maintenance*, 2023 edition. National Fire Protection Association, 2022. https://www.nfpa.org/codes-and-standards/nfpa-70b-standard-development/70b
- **NCCER.** *Electrical Level 2 to Level 4 Trainee Guides*, 11th ed. Pearson, 2023. https://www.nccer.org/craft-catalog/electrical/
- **NEMA.** *MG 1: Motors and Generators* (voltage unbalance and derating). National Electrical Manufacturers Association. https://www.nema.org/
- **Fluke.** Application notes on electrical troubleshooting and testing. https://www.fluke.com/en-us/learn

---

## Glossary

| Term | Definition |
|------|------------|
| **Symptom** | What you can observe about a fault, such as a dead light or a hum. |
| **Hypothesis** | A possible cause of a fault that you can test. |
| **Verify** | Test the whole system after a repair. |
| **Qualified** | Trained and able to recognize and avoid the hazards of the work. |
| **De-energize** | Turn off, lock out and test a circuit before you work on it. |
| **Half-splitting** | Testing in the middle of a chain to rule out half of it each time. |
| **Open circuit** | A break in the current path. |
| **Short circuit** | A near-zero-resistance contact between conductors. |
| **Ground fault** | Contact between a hot conductor and a grounded part. |
| **High-resistance connection** | A loose or corroded connection that heats under load. |
| **Voltage drop test** | Measuring the voltage across a connection while the load runs. |
| **Open neutral** | A break in a shared neutral that puts 120 V loads in series across 240 V. |
| **In series** | Connected one after another, so the same current flows and the voltage divides. |
| **Ghost voltage** | Induced voltage on a dead conductor that a high-impedance meter can read. |
| **Low-impedance** | A meter mode that loads the circuit to drain ghost voltage. |
| **Trips at once** | A breaker that trips as soon as it is reset, a sign of a short or ground fault. |
| **Trips after** | A breaker that trips after a while, a sign of an overload. |
| **Megohmmeter** | An insulation tester that applies a high DC voltage. |
| **Insulation resistance** | The resistance of insulation, measured in megohms. |
| **Single phasing** | Loss of one phase to a three-phase motor. |
| **Windings** | The coils of wire in a motor. |
| **Preventive maintenance** | Planned work that finds and fixes weak parts before they fail. |
| **Records** | Written logs of readings, faults and repairs. |
