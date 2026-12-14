---
type: concept-primer
title: Solar, Batteries, EV Chargers and Pools
status: review
node: electrician.special-equipment
written: 2026-12-14
reviews:
  - date: 2026-12-14
    by: agent:claude-electrical-factcheck
    scope: facts
    notes: Checked 2026 NEC 690.7 600 V, 690.8 156 percent, 690.12 30 V/80 V in 30
      s, 705.12 120 percent rule math, 706/702 (2026), 625.40-625.43 and 625.54
      incl. 2026 disconnect rule, 680.13/680.22/680.26, NFPA 855 residential
      limits. No errors found.
---

# Solar, Batteries, EV Chargers and Pools

More and more homes have equipment that a house of 1990 did not: solar panels on the roof, a battery in the garage, a standby generator, a charger for an electric car, and a pool or hot tub in the yard. Each brings its own hazards. Solar panels make power whenever light falls on them, and cannot simply be switched off. A battery or generator can send power back into utility lines that workers think are dead. An EV charger is a large load that runs for hours. And a pool puts wet people next to electrical equipment.

The NEC covers these in Chapter 6, "Specific Equipment": Article 690 for solar photovoltaic (PV) systems, 705 for connecting power sources to the grid, 706 for energy storage, 702 for optional standby systems, 625 for EV charging and 680 for pools and spas. This primer explains how each system works, the main rules, and the reasons behind them. Licensing exams give these articles their own section.

This primer teaches. It does not train or qualify you to do electrical work. It follows the 2026 NEC (NFPA 70). Always use the code edition and the local rules where you work; utilities and fire departments often add their own rules for solar and batteries.

Sister primers: [Wiring a House](residential-wiring.md), [Load Calculations](load-calculations.md), [Grounding and Bonding](grounding-and-bonding.md), [Breakers, Fuses, GFCI and AFCI](overcurrent-protection.md), [Power Electronics](../electrical-engineering/power-electronics.md)

---

## I. Solar PV

### How a PV system is built

A solar cell turns light into a small DC voltage, about half a volt (see [Diodes and Transistors](../electrical-engineering/semiconductors.md)). A **module** (a solar panel) connects 60 to 144 cells in series and parallel to give a useful voltage, often 35 to 50 V. Modules are wired in series into a **string**, so their voltages add.

An **inverter** turns the DC into 60 Hz AC that matches the grid (see [Power Electronics](../electrical-engineering/power-electronics.md)). Homes use two common designs:

- A string inverter: one inverter, often near the panel, fed by one or more strings at a few hundred volts DC.
- Microinverters: a small inverter under each module, so only AC runs across the roof.

```mermaid
flowchart TD
  A["PV modules<br/>in a string (DC)"] --> B["Rapid shutdown<br/>devices"]
  B --> C["Inverter<br/>DC to AC"]
  C --> D["AC disconnect"]
  D --> E["Panelboard or<br/>supply-side tap"]
  E --> F["Utility meter<br/>and grid"]
```

The system is connected to the panel through a breaker or to the service conductors, and the utility's meter then measures power in both directions.

### Sizing PV circuits

A PV module is a current source: in full sun it can never give more than its **short-circuit current** (Isc), which is printed on its label. But sunlight can be stronger than the test value, for example when light reflects off clouds. So the NEC sizes PV circuits in two steps (NEC 690.8):

1. Maximum circuit current = Isc × 125%, for extra-bright sun.
2. The conductor and its fuse must carry 125% of that, because the current is continuous.

Together, 1.25 × 1.25 = 1.56. **Worked example.** A string of modules with Isc = 10 A needs conductors and overcurrent protection rated for at least 10 × 1.56 = 15.6 A, before any temperature or conduit-fill corrections. The 2026 NEC also lets a licensed engineer calculate these values for a system of any size.

Voltage depends on temperature the other way: a cell's **open-circuit voltage** (Voc) rises as it gets colder. The highest voltage comes on the coldest sunny morning. So the string voltage is calculated from the record low temperature at the site, and it must stay below the inverter's limit and the code's limit. In one- and two-family dwellings, PV DC circuits may be up to 600 V (NEC 690.7).

### Rapid shutdown

When a house burns, firefighters cut the utility power. But PV modules keep making voltage in daylight, and a string can hold hundreds of volts DC on the roof and in the walls. Since the 2014 NEC, roof-mounted PV must have **rapid shutdown** (NEC 690.12). One switch, near the service, starts it:

- Outside the **array boundary** (1 ft from the array), conductors must fall to 30 V or less within 30 seconds.
- Inside the array boundary, the voltage must fall to 80 V or less within 30 seconds, or the array must use another listed method of protection.

Module-level electronics, such as microinverters or optimizers under each module, are the usual way to meet this. Signs at the service and the switch tell firefighters that the building has PV and where the switch is.

### Connecting to the grid

A PV inverter feeds power into the panel's busbar from a backfed breaker, while the utility also feeds it through the main breaker. The bus could then carry more than its rating. The **120 percent rule** limits this (NEC 705.12): when the PV breaker is at the opposite end of the busbar from the main, 125% of the inverter's output current plus the main breaker's rating may be at most 120% of the busbar's rating.

**Worked example.** A panel with a 200 A busbar and a 200 A main: 120% × 200 = 240 A, so 40 A is left for PV. 40 ÷ 1.25 = 32 A, so an inverter with an output current of up to 32 A (about 7.7 kW at 240 V) may connect through a 40 A breaker. For a larger system, the installer can reduce the main breaker, use a power control system, or connect on the supply side of the main, between the meter and the main breaker, with limits on conductor length.

Every grid-tied inverter must have **anti-islanding**: it must stop sending power within seconds when the grid goes down, so it cannot energize utility lines that workers think are dead. Inverters are listed to UL 1741 and follow IEEE 1547 for this and for how they support the grid. The utility must also approve the connection before the system is turned on.

---

## II. Batteries and Backup Power

### Battery energy storage

A home **energy storage system** (ESS) is a battery with its own inverter or charger, controls and protection, often 10 to 15 kWh. It can store midday solar for the evening, or power chosen circuits when the grid fails. Article 706 covers its wiring, disconnects and labels.

Lithium-ion batteries can overheat and burn if they are damaged or faulty, and such fires are hard to put out. So:

- A residential ESS must be listed to **UL 9540**, which tests the whole system, including its battery, inverter and controls.
- Fire codes (NFPA 855 and the International Residential Code) limit size and location: units of up to 20 kWh each, a total of up to 80 kWh in a garage or on an outside wall, and none in sleeping rooms or habitable spaces. Units are spaced apart and protected from vehicle impact.

In the 2026 NEC, an ESS that serves as backup power is treated under Article 702 (optional standby systems) for how much load it must carry.

### Standby generators and transfer switches

A standby generator, permanent or portable, can run a house during an outage (NEC 702, optional standby systems). The danger is **backfeed**: if a generator is connected to house wiring that is still connected to the utility, its power flows out through the service and up the utility transformer, where it can become thousands of volts on lines that line workers think are dead.

So the code requires transfer equipment that makes it impossible to connect both sources at once (NEC 702.5):

```mermaid
flowchart TD
  A["Utility power fails"] --> B["Transfer switch<br/>opens utility side"]
  B --> C["Only then can it<br/>close generator side"]
  C --> D["House runs on<br/>generator"]
  D --> E["Utility returns:<br/>generator side opens first"]
  E --> F["Utility side closes;<br/>generator cools down and stops"]
```

- A **transfer switch** has two sets of contacts linked so that only one can be closed. An automatic transfer switch starts the generator and transfers within seconds.
- An **interlock** kit is a listed sliding plate on the panel that lets the generator breaker turn on only when the main breaker is off.
- A "suicide cord", a cord with plugs on both ends that backfeeds a receptacle, is illegal and deadly: its exposed pins are live, and it backfeeds the grid.

Portable generators also kill through carbon monoxide. They must run outdoors, far from windows and doors.

---

## III. EV Chargers

### Charging levels

The charger inside an electric car turns AC into DC for its battery. The wall unit is not really a charger but **EVSE** (electric vehicle supply equipment): a smart switch that checks the connection and the ground before it turns on power.

| Type | Supply | Typical power | Range added per hour |
|---|---|---|---|
| Level 1 | 120 V receptacle, 12 to 16 A | About 1.4 to 1.9 kW | About 3 to 5 miles |
| **Level 2** | 208 or 240 V, up to 80 A | Usually 7 to 11.5 kW | About 20 to 40 miles |
| **DC fast charging** | Three-phase, with the charger in the station | 50 to 350 kW or more | Hundreds of miles |

US cars use the SAE J1772 connector for Level 1 and 2, the CCS connector for DC fast charging, and, more and more, the SAE J3400 connector based on Tesla's design, which does both.

### Wiring an EV charger

An EV can charge for hours at full current, so EVSE is a **continuous load**: the branch circuit's conductors and breaker must be rated at least 125% of the EVSE's current (NEC 625.41 and 625.42). Each EVSE needs its own individual branch circuit (NEC 625.40).

**Worked example.** A 48 A EVSE needs a circuit of at least 48 × 1.25 = 60 A: a 60 A breaker and conductors rated at least 60 A, such as 6 AWG copper THHN in conduit (65 A in the 75 °C column of Table 310.16). It adds 48 × 240 = 11,520 VA to the load calculation (see [Load Calculations](load-calculations.md)), which may be too much for a 100 A or 150 A service.

Other rules:

- In the 2026 NEC, all EVSE needs a disconnecting means. A cord-and-plug unit up to 60 A and 150 V to ground can use its plug as the disconnect (NEC 625.43).
- Receptacles for EV charging need GFCI protection for people (NEC 625.54).
- A **power control system** can share one circuit or service among chargers or other loads, and keep the total below a set limit. The 2026 NEC lets the load calculation use the limited value (NEC Article 130 and 625.42). This often avoids a service upgrade.

---

## IV. Pools and Spas

### Why pools are dangerous

Wet skin has a much lower resistance than dry skin, and a body in water is surrounded by a conductor. A current far too small to trip a breaker can paralyze a swimmer's muscles. In fresh water, near docks and boats with faulty wiring, this causes **electric shock drowning**: the swimmer cannot move and drowns, often with no marks (ESFI). Pools carry the same risk if a pump, light or nearby wiring has a fault.

So Article 680 has some of the strictest rules in the code. Their aim is that no part of a pool area can be at a different voltage from any other part a swimmer might touch.

### Equipotential bonding

The key rule is **equipotential bonding** (NEC 680.26). An 8 AWG solid copper conductor, or the steel reinforcing in the pool shell and deck, ties together:

- the pool shell's steel, and metal ladders, handrails and diving board stands;
- the **perimeter surface**: the deck for 3 ft out from the inside walls of the pool;
- the pump motor, metal light housings, and metal parts within 5 ft of the pool;
- the pool water itself, through a bonded metal part with at least 9 square inches in contact with the water.

Bonding is not grounding. The bonding grid does not need to connect to a ground rod. Its job is to hold everything at the same voltage, so even if a stray voltage appears, no current flows through a swimmer, because there is no difference to drive it (see [Grounding and Bonding](grounding-and-bonding.md)).

### GFCI, receptacles and hot tubs

**GFCI** protection is required for pool pump motors, for underwater lights over the low-voltage limit, and for receptacles near pools (NEC 680.21, 680.22, 680.23):

- Receptacles must be at least 6 ft from the inside wall of the pool, and those within 20 ft need GFCI protection.
- A dwelling with a permanent pool needs at least one 15 or 20 A, 125 V receptacle between 6 ft and 20 ft from the pool.
- Overhead power lines must stay well above and away from the pool, so a pole or rescue hook cannot reach them.

A **hot tub** or spa has the same bonding and GFCI rules. It needs a maintenance disconnect within sight of the tub and at least 5 ft from its inside wall, so a person in the water cannot reach it, but a person servicing the tub can (NEC 680.13). Many hot tubs come with a GFCI built into the disconnect.

**Worked example.** An inspector finds a receptacle 4 ft from a pool, on a GFCI circuit. It fails: GFCI does not make it acceptable, because receptacles must be at least 6 ft from the inside wall.

---

## V. How We Know

- **Fire and injury data.** Rapid shutdown and battery limits came from fire service tests and incident reports; pool rules from shock and drowning investigations. ESFI and the US Consumer Product Safety Commission publish such cases.
- **Product testing.** UL 1741 (inverters), UL 9540 and UL 9540A (energy storage and its fire behavior) and UL 2594 (EVSE) test equipment before it is sold.
- **The code process.** Each rule in Articles 625, 680, 690, 702, 705 and 706 was changed through public input, with a recorded reason (NFPA 70, 2026).
- **Utility experience.** Line workers' injuries from backfeed, and grid studies of inverters, shaped transfer-switch and anti-islanding rules.
- **Limits.** These systems change fast. Each code edition brings major changes to Articles 625, 690, 705 and 706, and local rules often add more.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Turn off the main breaker and the solar panels are dead." | Modules make voltage whenever light falls on them; rapid shutdown only lowers it. |
| "Solar panels keep the house running in a blackout." | A grid-tied inverter must stop when the grid fails, unless the system has a battery and a way to isolate the house. |
| "A dryer-style cord to a receptacle is a fine generator hookup." | It can backfeed and kill line workers. Use a transfer switch or listed interlock. |
| "An EV charger is just another 240 V appliance." | It is a continuous load: 125% sizing, its own circuit and a large share of the service. |
| "Pool bonding connects the pool to earth." | It ties everything to the same voltage; it does not need a ground rod. |
| "GFCI is enough, so receptacle distance does not matter." | Receptacles must still be at least 6 ft from a pool. |

---

## VII. Open Questions

- **Battery fire safety.** How best to locate, space and protect home batteries, and how firefighters should handle lithium-ion fires, is still being studied and changed in each code cycle.
- **Grid-forming homes.** As more homes have solar, batteries and bidirectional EV charging, how utilities and the code should manage many small sources is unsettled.
- **Vehicle-to-home.** Using an EV's battery to power a house during an outage is new, and the rules for safe interconnection are still developing.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz electrician.special-equipment` to record how you did and schedule reviews.

1. [apply] A PV string has Isc = 12 A. What current must its conductors and fuse be rated for, before other corrections?
   <details><summary>Answer</summary>

   12 × 1.25 × 1.25 = 18.75 A.
   </details>

2. [explain] Why is PV string voltage calculated at the coldest expected temperature?
   <details><summary>Answer</summary>

   Open-circuit voltage rises as cells get colder, so the highest voltage comes on the coldest sunny morning.
   </details>

3. [recall] What does rapid shutdown require outside the array boundary?
   <details><summary>Answer</summary>

   Conductors must fall to 30 V or less within 30 seconds.
   </details>

4. [apply] A panel has a 225 A busbar and a 200 A main. Under the 120 percent rule, what is the largest PV breaker at the opposite end?
   <details><summary>Answer</summary>

   1.2 × 225 = 270 A; 270 − 200 = 70 A.
   </details>

5. [explain] Why must a generator connect through a transfer switch or interlock?
   <details><summary>Answer</summary>

   Otherwise it can backfeed the utility through the service transformer and energize lines that workers think are dead.
   </details>

6. [apply] What breaker does a 40 A EVSE need?
   <details><summary>Answer</summary>

   40 × 1.25 = 50 A.
   </details>

7. [explain] How does equipotential bonding protect swimmers?
   <details><summary>Answer</summary>

   It ties all metal, the deck and the water to the same voltage, so no voltage difference exists to push current through a body.
   </details>

8. [misconception] "A receptacle 4 ft from a pool is fine if it has GFCI." What is wrong?
   <details><summary>Answer</summary>

   Receptacles must be at least 6 ft from the inside wall of the pool, GFCI or not.
   </details>

---

## Key References

- **NFPA.** *NFPA 70: National Electrical Code*, 2026 edition, Articles 625, 680, 690, 702, 705 and 706. National Fire Protection Association, 2025. https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70
- **Holt, M.** *Understanding the National Electrical Code, Volume 2*, 2026 edition. Mike Holt Enterprises, 2025. https://www.mikeholt.com/
- **EC&M.** "Top 25 Changes to the 2026 National Electrical Code." *EC&M*, 2025. https://ecmweb.com/national-electrical-code/article/55330438/top-25-changes-to-the-2026-national-electrical-code
- **ECM.** "Beyond the General Requirements: Changes in Chapters 5–8." *Electrical Contractor*, 2025. https://www.ecmag.com/magazine/articles/article-detail/beyond-the-general-requirements--changes-in-chapters-5-8
- **NFPA.** *NFPA 855: Standard for the Installation of Stationary Energy Storage Systems*. National Fire Protection Association. https://www.nfpa.org/codes-and-standards/nfpa-855-standard-development/855
- **ESFI.** *Electric Shock Drowning.* Electrical Safety Foundation. https://www.esfi.org/
- **NABCEP.** *PV Installation Professional certification.* North American Board of Certified Energy Practitioners. https://www.nabcep.org/

---

## Glossary

| Term | Definition |
|------|------------|
| **Module** | A solar panel: many PV cells connected in one frame. |
| **String** | PV modules wired in series so their voltages add. |
| **Inverter** | A device that turns DC from PV or batteries into grid AC. |
| **Short-circuit current** | Isc, the most current a PV module gives in standard sun. |
| **Open-circuit voltage** | Voc, a module's voltage with no load; it rises in the cold. |
| **Rapid shutdown** | A system that lowers rooftop PV voltages within 30 seconds for firefighters. |
| **Array boundary** | The area within 1 ft of a PV array, used by the rapid shutdown rule. |
| **120 percent rule** | The limit on main plus PV breakers feeding a busbar. |
| **Anti-islanding** | An inverter's duty to stop when the grid fails. |
| **Energy storage system** | A home battery with its inverter, controls and protection. |
| **UL 9540** | The safety standard for complete energy storage systems. |
| **Backfeed** | Power flowing from a home source back into utility lines. |
| **Transfer switch** | A switch that connects a load to one source or the other, never both. |
| **Interlock** | A listed plate that lets the generator breaker close only when the main is off. |
| **EVSE** | Electric vehicle supply equipment: the wall unit or cord that supplies a car. |
| **Level 2** | EV charging at 208 or 240 V, usually 7 to 11.5 kW. |
| **DC fast charging** | Charging from a station that supplies DC straight to the battery. |
| **Continuous load** | A load at full current for 3 hours or more, sized at 125%. |
| **Power control system** | A system that limits total current so loads can share a circuit or service. |
| **Electric shock drowning** | Drowning caused by current in the water that paralyzes a swimmer. |
| **Equipotential bonding** | Tying all metal, the deck and the water together at one voltage. |
| **Perimeter surface** | The deck within 3 ft of a pool's inside walls, which must be bonded. |
| **GFCI** | A device that trips at about 5 mA of current leaking to ground. |
| **Hot tub** | A spa; it needs bonding, GFCI and a disconnect at least 5 ft away. |
