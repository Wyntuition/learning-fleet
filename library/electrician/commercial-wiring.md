---
type: concept-primer
title: Commercial and Industrial Wiring
status: review
node: electrician.commercial-wiring
written: 2026-12-14
reviews:
  - date: 2026-12-14
    by: agent:claude-electrical-factcheck
    scope: facts
    notes: Checked 110.26 working space, GFPE 1200 A and 1 s, transformer currents,
      700.12 10 s, 517.13, NFPA 101 1.5 h, 210.4. No errors.
---

# Commercial and Industrial Wiring

Commercial and industrial buildings, such as offices, stores, schools, hospitals and plants, use more power than houses, and they use it in a different way. They get three-phase power at higher voltages, they split it through a tree of switchboards, feeders and panelboards, and they add transformers inside the building. Their wiring is mostly in metal conduit and cable tray, and some spaces have special rules: rooms with flammable gas, systems that must keep the lights on in a fire, and hospital rooms where a patient is connected to equipment.

This primer gives you the big picture of that work: the common systems, how power is distributed, transformers, wiring methods, multiwire circuits, the space you must keep in front of equipment, and the special locations. It builds on [Wiring a House](residential-wiring.md) and [AC Circuits](../electrical-engineering/ac-circuits.md).

This primer teaches. It does not train or qualify you to do electrical work. It follows the 2026 NEC (NFPA 70). Commercial and industrial work is done by licensed electricians under permits; check the rules and the code edition where you are.

Sister primers: [Wiring a House](residential-wiring.md), [Load Calculations](load-calculations.md), [Grounding and Bonding](grounding-and-bonding.md), [Wires, Cables and Conduit](conductors-and-raceways.md), [Breakers, Fuses, GFCI and AFCI](overcurrent-protection.md), [Motors and Motor Controls](motors-and-controls.md)

---

## I. Three-Phase Systems

### The two common systems

Most US commercial buildings get one of two three-phase, four-wire wye systems. Each has three phase conductors (A, B and C) and a neutral connected to the center of the wye.

| | **208Y/120** | **480Y/277** |
|---|---|---|
| Phase to neutral | 120 V | 277 V |
| Phase to phase | 208 V | 480 V |
| Typical buildings | Small offices, stores, apartments, schools | Large offices, hospitals, plants, big stores |
| Lighting | 120 V | 277 V |
| Receptacles | 120 V, straight from the panel | 120 V, through a step-down transformer |
| Motors | 208 V three-phase | 460 V three-phase |
| Common color code | Black, red, blue; white neutral | Brown, orange, yellow; gray neutral |

In both, the phase-to-phase voltage is √3 (about 1.732) times the phase-to-neutral voltage: 120 × 1.732 ≈ 208, and 277 × 1.732 ≈ 480. The color codes in the table are common practice. The NEC requires white or gray for the neutral and green for grounding, and asks that the phase colors used in a building be posted (NEC 210.5(C)), but it does not choose the phase colors.

Some older buildings have a 240/120 V "high-leg" delta. One phase (the high leg, marked orange, NEC 110.15) is about 208 V to ground, so you must never connect a 120 V load to it.

### Why big buildings use 480 V

Power in a three-phase circuit is P = √3 × V × I × power factor. For the same power, a higher voltage means less current. A 480 V system carries less than half the current of a 208 V system for the same load, so its conductors are smaller, its voltage drop is lower and its equipment is cheaper per kilowatt.

Big buildings use this in two ways. Fluorescent and LED lighting runs at **277 V**, phase to neutral, so large areas of lighting need fewer circuits. Motors for fans, pumps and chillers run at 460 V. The 120 V receptacles still need power, so the building puts a **step-down** transformer (480 V to 208Y/120 V) near each area of receptacles.

A higher voltage also has costs. An arc flash at 480 V can keep burning where one at 208 V often goes out, so the hazards and the personal protective equipment rules are greater (see [Electrical Safety](electrical-safety.md)).

---

## II. Distribution

### From the service to the branch circuit

Power in a commercial building flows down a tree. Each level splits the power into smaller parts and protects each part with its own breaker or fuse.

```mermaid
flowchart TD
  U["Utility transformer"] --> S["Service entrance"]
  S --> SB["Main switchboard<br/>480Y/277 V"]
  SB --> F["Feeders to motor control<br/>centers, 277 V lighting<br/>panelboards and transformers"]
  F --> T["Step-down transformer<br/>480 to 208Y/120 V"]
  T --> RP["120 V receptacle<br/>panelboard"]
  RP --> BC["Branch circuits"]
```

- A **switchboard** is a large free-standing assembly of switches and breakers, often where the service enters (NEC Article 408). It may hold the service disconnect and the metering.
- A **feeder** is a set of conductors between the service equipment and the final branch-circuit overcurrent device, such as the cable from the switchboard to a panel (NEC Article 215).
- A **panelboard** is a cabinet of breakers that feeds branch circuits, like a house panel but often three-phase (Article 408).
- A motor control center (MCC) is a lineup of motor starters fed by a feeder (see [Motors and Motor Controls](motors-and-controls.md)).

Each feeder is sized from a [load calculation](load-calculations.md), and each level must be coordinated so that a fault opens only the nearest device.

### Ground-fault protection of equipment

At high current, a ground fault can arc for a long time without tripping a standard breaker: the arc has enough resistance to limit the current to less than the breaker's trip setting, but it can still burn down a switchboard. The NEC requires **ground-fault protection of equipment** (GFPE) on each service disconnect rated 1000 A or more on a solidly grounded wye system of more than 150 V to ground and not more than 1000 V phase to phase (NEC 230.95). In practice, that means large 480Y/277 V services. A 208Y/120 V service is 120 V to ground, so this rule does not apply to it.

GFPE senses current that returns through ground instead of through the circuit conductors, and opens the disconnect. Its setting may be at most 1200 A, and for a ground fault of 3000 A or more it must open within 1 second. The system must be performance tested when it is installed (230.95(C)).

GFPE is not a GFCI. A GFCI trips at about 5 mA to protect people. GFPE trips at hundreds of amperes to protect equipment.

---

## III. Transformers

### Sizing a transformer

A transformer inside a building is usually a **dry-type** unit: air-cooled, without oil, so it can sit in an electrical room or above a ceiling (NEC Article 450). Its size is in **kVA** (kilovolt-amperes), the voltage times the current it can supply.

For a three-phase transformer, the full-load current on each side is:

I = (kVA × 1000) ÷ (V × 1.732)

**Worked example.** A 75 kVA transformer steps 480 V down to 208Y/120 V.

- Primary current: 75,000 ÷ (480 × 1.732) ≈ 90 A.
- Secondary current: 75,000 ÷ (208 × 1.732) ≈ 208 A.

The secondary carries more current because its voltage is lower. The power in and out is almost the same. The primary and secondary conductors and their protection are sized from these currents using NEC 450.3(B) and 240.21(C).

```mermaid
flowchart TD
  P["Primary: 480 V, 3 wires<br/>about 90 A"] --> X["75 kVA dry-type<br/>transformer"]
  X --> S["Secondary: 208Y/120 V, 4 wires<br/>about 208 A"]
```

### The separately derived system

The secondary of a typical step-down transformer is a **separately derived system**: a new power source with no direct connection between its conductors and the supply's conductors (NEC 250.30). It needs its own neutral-to-ground bond, just like a service.

- A **system bonding jumper** connects the secondary neutral point (X0) to the equipment grounding system, at the transformer or at the first disconnect, but at only one point.
- A grounding electrode conductor connects that point to a grounding electrode, such as building steel or a water pipe.
- A supply-side bonding jumper connects the transformer case to the secondary grounding system.

If you leave out the system bonding jumper, a ground fault on the secondary has no low-impedance path back to its source. The breaker will not trip, and metal parts can stay at a dangerous voltage. See [Grounding and Bonding](grounding-and-bonding.md).

---

## IV. Wiring Methods

### Conduit, cable tray and busway

Commercial wiring is mostly in metal. Nonmetallic sheathed cable (NM) is limited by the type of building construction (NEC 334.10), so most commercial jobs use other methods:

- **EMT** (electrical metallic tubing) is the most common raceway in commercial buildings. It is thin-walled steel, bent with a hand bender, and joined with set-screw or compression fittings.
- **MC** (metal-clad) cable is common for drops from the ceiling to lights and receptacles, because it is fast to install.
- Rigid metal conduit is used where conduit can be damaged, and outdoors.
- A **cable tray** is an open metal ladder or trough that supports many cables over long runs (NEC Article 392). It is a support system, not a raceway, and only cables listed for tray may go in it.
- A **busway** is a set of bus bars in a metal enclosure (NEC Article 368). Plug-in busways let you add a disconnect anywhere along their length, which suits factories where machines move.

The methods and their rules are in [Wires, Cables and Conduit](conductors-and-raceways.md).

### Multiwire branch circuits

A **multiwire branch circuit** (MWBC) has two or three phase conductors that share one neutral. On a 208Y/120 V system, three circuits on phases A, B and C can share one neutral.

When the loads on the three phases are equal, they **balance**: their currents are 120° apart and add to zero in the neutral. When they are unequal, the neutral carries only the difference. This saves wire, but it adds two rules:

- The breakers must open all the phase conductors at the same time, with a multipole breaker or handle ties (NEC 210.4(B)). Otherwise, someone could turn off one circuit, work on the shared neutral, and be shocked by current from the circuit that is still on.
- The conductors of each MWBC must be grouped, for example with cable ties, where they enter the panel (210.4(D)).

Electronic loads, such as computers and LED drivers, draw current in pulses. These harmonic currents do not cancel in the neutral; some of them add. In buildings with many electronic loads, a shared neutral can carry more current than any phase. Many designers give each circuit its own neutral in such buildings.

### Lighting systems

Lighting is a large part of commercial electrical work, and nearly all new lighting is LED. Each LED fixture (luminaire, NEC Article 410) has a **driver**, a small power supply that turns 120 V or 277 V AC into the DC current the LEDs need.

- **Dimming.** Many commercial fixtures dim by a separate low-voltage signal, most often **0-10 V**: two small control wires (usually purple and gray) that run from the dimmer to each driver. They are Class 1 or Class 2 control circuits, and the code limits how they may share raceways and boxes with power wiring.
- **Controls.** Energy codes, such as ASHRAE 90.1 and the IECC, require automatic lighting controls in most commercial spaces: occupancy or vacancy sensors, time switches, and daylight sensors that dim fixtures near windows.
- **Egress lighting.** Exit signs and egress lights must stay on when the power fails. They are fed from the emergency system (section VI) or have their own batteries, and the life safety code (NFPA 101) requires them to last at least 1½ hours.

---

## V. Working Space

### The space in front of equipment

You must have room to work safely on equipment that can be serviced while live, such as panels, switchboards and motor control centers. The NEC sets a clear **working space** in front of it (NEC 110.26).

| Voltage to ground | Condition 1 | Condition 2 | Condition 3 |
|---|---|---|---|
| 0 to 150 V | 3 ft | 3 ft | 3 ft |
| 151 to 1000 V | 3 ft | 3½ ft | 4 ft |

- **Condition 1:** live parts on one side, and no live or grounded parts on the other side.
- **Condition 2:** live parts on one side and grounded parts, such as a concrete or brick wall, on the other.
- **Condition 3:** live parts on both sides.

So a 208Y/120 V panel always needs at least **3 ft** of depth, and a 480Y/277 V panel facing a concrete wall needs 3½ ft. The space must also be at least 30 in wide (or the width of the equipment, if wider) and 6½ ft high. You must be able to open the equipment's doors at least 90°.

For large equipment, rated 1200 A or more and over 6 ft wide, the space needs an entrance at each end (110.26(C)(2)), so a worker can get away from an arc flash. The working space is not storage: boxes and carts in front of a panel are a code violation and a hazard.

---

## VI. Special Locations

### Hazardous (classified) locations

Some areas have flammable gas, vapor, dust or fibers in the air. A spark from a switch or a hot surface could cause an explosion. The NEC calls these hazardous (**classified**) locations and gives them special rules (Articles 500 to 506).

- **Class I** locations have flammable gases or vapors, such as refineries, paint booths and fuel dispensers.
- Class II locations have combustible dust, such as grain elevators and flour mills.
- Class III locations have ignitable fibers, such as textile mills and sawmills.

Each class is in Division 1, where the hazard is present in normal operation, or Division 2, where it is present only if something goes wrong, such as a leak. Article 505 also offers a zone system (Zones 0, 1 and 2) for gases, which is common outside the US.

In Class I, Division 1, equipment must usually be **explosionproof**: its enclosure is strong enough to contain an explosion inside it, and its joints are machined so the escaping hot gas cools before it reaches the outside air. Conduit **seals** filled with compound stop gas from moving through the conduit and stop an explosion from traveling from one enclosure to another (NEC 501.15). Other protection methods include purged and pressurized enclosures and intrinsically safe circuits, which cannot release enough energy to ignite the gas.

### Emergency systems

Building and fire codes require some buildings, such as hospitals, theaters and high-rises, to keep egress lighting, exit signs and fire alarms working when the utility fails. The NEC covers the wiring of an **emergency system** in Article 700.

```mermaid
flowchart TD
  N["Normal power<br/>(utility)"] --> ATS["Automatic<br/>transfer switch"]
  G["Generator<br/>(starts on loss of power)"] --> ATS
  ATS --> E["Emergency loads:<br/>egress lighting, exit signs"]
```

When normal power fails, a generator starts and an automatic **transfer switch** connects the emergency loads to it. Emergency power must be available within 10 seconds (NEC 700.12). Emergency wiring must be kept separate from other wiring (700.10(B)), so a fault in normal wiring cannot take out the emergency circuits. Legally required standby systems (Article 701), such as smoke control, have 60 seconds. Optional standby systems (Article 702) protect property and business, and have no time limit.

### Health care facilities

**Health care** facilities have their own rules in NEC Article 517, which works with NFPA 99, the Health Care Facilities Code.

- A hospital has an **essential electrical system** fed by a generator. It has three branches: the life safety branch (egress lighting, alarms), the critical branch (patient care areas and equipment) and the equipment branch (for example, medical air, vacuum and heating).
- In patient care spaces, branch circuits need two equipment grounding paths: an insulated copper equipment grounding conductor and a metal raceway or cable armor that also qualifies as a ground path (517.13). A patient connected to equipment can be harmed by small currents, so a second ground path gives extra protection.
- Receptacles in many patient care areas must be hospital grade, and the critical branch receptacles are marked or colored so staff can find them.

---

## VII. How We Know

- **The code.** The NEC (NFPA 70, 2026) states each rule above, and each was added after public comment with a recorded reason.
- **Loss data.** The GFPE rule followed fires in large switchboards from low-level arcing ground faults in the 1960s and 1970s. Working-space and arc-flash rules follow data on worker injuries, collected by the NFPA and OSHA.
- **Testing laboratories.** Explosionproof equipment and seals are tested and listed by labs such as UL to standards for each gas group.
- **Health care research.** NFPA 99 sets the risk categories for patient spaces, and Article 517 follows them.
- **Limits.** Many places adopt the NEC late or amend it. Engineers' drawings and the local inspector set the details of each job.

---

## VIII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "480 V is just stronger 120 V." | It is three-phase power at a higher voltage, with 277 V lighting and transformers for 120 V loads. |
| "GFPE protects people like a GFCI." | GFPE trips at hundreds of amperes to protect equipment; a GFCI trips at about 5 mA to protect people. |
| "A transformer secondary is grounded through the primary." | A separately derived system needs its own system bonding jumper and grounding electrode conductor. |
| "A shared neutral never carries more than one phase's current." | Harmonic currents from electronic loads can make the neutral carry more than any phase. |
| "The space in front of a panel can hold storage if you can move it." | The working space must be kept clear at all times. |
| "Explosionproof means the box stops gas from getting in." | It lets gas in, but contains an explosion inside and cools the escaping gas. |

---

## IX. Open Questions

- **Direct current in buildings.** Solar panels, batteries, LED lighting and electronics all use DC. Some designers propose DC distribution inside buildings, and the code rules for it are still developing.
- **Arc-flash reduction.** New rules and devices, such as energy-reducing maintenance switches, try to lower the energy of an arc flash. Which methods work best in practice is still studied.
- **Harmonics.** As more loads become electronic, how to size neutrals and transformers for harmonic currents is still debated.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz electrician.commercial-wiring` to record how you did and schedule reviews.

1. [recall] What are the phase-to-neutral and phase-to-phase voltages of a 480Y/277 V system?
   <details><summary>Answer</summary>

   277 V phase to neutral and 480 V phase to phase.
   </details>

2. [explain] Why do large buildings use 480 V distribution?
   <details><summary>Answer</summary>

   For the same power, 480 V needs less current, so conductors are smaller and voltage drop is lower. Lighting can run at 277 V, and step-down transformers supply 120 V loads.
   </details>

3. [apply] What is the full-load secondary current of a 45 kVA, 480 to 208Y/120 V transformer?
   <details><summary>Answer</summary>

   45,000 ÷ (208 × 1.732) ≈ 125 A.
   </details>

4. [recall] When does the NEC require ground-fault protection of equipment on a service?
   <details><summary>Answer</summary>

   On each service disconnect rated 1000 A or more on a solidly grounded wye system of more than 150 V to ground and not more than 1000 V phase to phase, such as a 480Y/277 V service.
   </details>

5. [explain] Why must the breakers of a multiwire branch circuit open together?
   <details><summary>Answer</summary>

   The circuits share a neutral. If only one opened, the neutral could still carry current from the other circuits and shock someone who works on it.
   </details>

6. [apply] A 480Y/277 V panel faces a concrete wall. How deep must the working space be?
   <details><summary>Answer</summary>

   3½ ft (Condition 2, 151 to 1000 V to ground).
   </details>

7. [misconception] "Explosionproof equipment keeps gas out." What is wrong?
   <details><summary>Answer</summary>

   Gas can get in. The enclosure contains an explosion inside it and cools the gas that escapes, so the outside atmosphere does not ignite.
   </details>

8. [recall] How quickly must an emergency system supply power after normal power fails?
   <details><summary>Answer</summary>

   Within 10 seconds (NEC 700.12).
   </details>

---

## Key References

- **NFPA.** *NFPA 70: National Electrical Code*, 2026 edition, Articles 110, 210, 215, 230, 250, 368, 392, 408, 450, 500 to 506, 517 and 700 to 702. National Fire Protection Association, 2025. https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70
- **NFPA.** *NFPA 99: Health Care Facilities Code*. National Fire Protection Association. https://www.nfpa.org/codes-and-standards/nfpa-99-standard-development/99
- **Mullin, R. C., and Simmons, P.** *Electrical Wiring Commercial*, 18th ed. Cengage, 2023.
- **NCCER.** *Electrical Level 3 and Level 4 Trainee Guides*, 11th ed. Pearson, 2023. https://www.nccer.org/craft-catalog/electrical/
- **Holt, M.** *Understanding the National Electrical Code, Volume 2*, 2026 edition. Mike Holt Enterprises, 2025. https://www.mikeholt.com/

---

## Glossary

| Term | Definition |
|------|------------|
| **208Y/120** | A three-phase wye system with 120 V phase to neutral and 208 V phase to phase. |
| **480Y/277** | A three-phase wye system with 277 V phase to neutral and 480 V phase to phase. |
| **Step-down** | A transformer that lowers voltage, such as 480 V to 208Y/120 V. |
| **Switchboard** | A large free-standing assembly of disconnects and breakers. |
| **Feeder** | Conductors between the service equipment and a branch-circuit panel. |
| **Panelboard** | A cabinet of breakers that feeds branch circuits. |
| **Ground-fault protection of equipment** | A device that opens a large service when current returns through ground. |
| **Dry-type** | An air-cooled transformer without oil, for use inside buildings. |
| **kVA** | Kilovolt-amperes, the size rating of a transformer. |
| **Separately derived system** | A power source, such as a transformer secondary, with no direct connection to the supply conductors. |
| **System bonding jumper** | The neutral-to-ground bond of a separately derived system. |
| **EMT** | Electrical metallic tubing, thin-walled steel conduit. |
| **MC** | Metal-clad cable. |
| **Cable tray** | An open metal support system for cables. |
| **Busway** | Bus bars in a metal enclosure, often with plug-in disconnects. |
| **Multiwire branch circuit** | Two or three phase conductors that share one neutral. |
| **Working space** | The clear space required in front of electrical equipment. |
| **Classified** | A hazardous location with flammable gas, dust or fibers. |
| **Class I** | A location with flammable gases or vapors. |
| **Explosionproof** | An enclosure that contains an internal explosion and cools escaping gas. |
| **Seals** | Compound-filled fittings that stop gas and flame from moving through conduit. |
| **Emergency system** | Legally required power for egress lighting and similar loads. |
| **Transfer switch** | A switch that moves loads from normal power to a generator. |
| **Health care** | Facilities such as hospitals, with rules in NEC Article 517. |
| **Essential electrical system** | A hospital's generator-backed system with life safety, critical and equipment branches. |
