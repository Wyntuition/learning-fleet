---
type: concept-primer
title: Wiring a House
status: review
node: electrician.residential-wiring
written: 2026-12-14
reviews:
  - date: 2026-12-14
    by: agent:claude-electrical-factcheck
    scope: facts
    notes: Checked 230.79(C), 230.85, 230.67, 210.11(C), 210.52, 406.12, 404.2(C),
      250.140 and 300.14. No errors.
  - date: 2026-12-14
    by: agent:claude-electrical-factcheck
    scope: facts
    notes: "Re-check: 2026 NEC moves the dwelling emergency disconnect into 230.70
      (service disconnect outdoors, marked EMERGENCY DISCONNECT). Updated."
---

# Wiring a House

Wiring a house brings together everything on this shelf: safety, tools, the code, wires and boxes, grounding, and protection. A house has a single service, one main panel and a few dozen branch circuits, and most of its rules are about putting enough outlets in the right places, protected the right way. This primer walks through a typical US house: the service and panel, the branch circuits the code requires, where receptacles and lights must go, how switches are wired, the circuits for large appliances, and the stages of a job from permit to final inspection.

This primer teaches. It does not train or qualify you to do electrical work. It follows the 2026 NEC (NFPA 70). Many places allow only licensed electricians to wire houses; check the rules and the code edition where you are.

Sister primers: [Load Calculations](load-calculations.md), [Breakers, Fuses, GFCI and AFCI](overcurrent-protection.md), [Wires, Cables and Conduit](conductors-and-raceways.md), [Grounding and Bonding](grounding-and-bonding.md), [Commercial and Industrial Wiring](commercial-wiring.md), [Troubleshooting](troubleshooting.md), [Solar, Batteries, EV Chargers and Pools](special-equipment.md)

---

## I. The Service

### From the street to the panel

Most US houses get a **120/240** V single-phase service: two hot conductors with 240 V between them, and a neutral in the middle, so each hot is 120 V to neutral. The utility's transformer feeds the house through overhead conductors (a service drop) or buried ones (a service lateral).

```mermaid
flowchart TD
  T["Utility transformer<br/>120/240 V"] --> D["Service drop (overhead)<br/>or lateral (underground)"]
  D --> M["Meter<br/>(utility owns it)"]
  M --> MB["Main breaker:<br/>service disconnect"]
  MB --> P["Panel bus bars"]
  P --> B["Branch-circuit breakers"]
  B --> L["Outlets, lights<br/>and appliances"]
```

The **meter** measures energy in kilowatt-hours. Next is the service disconnect, usually a **main breaker** at the top of the panel, which can turn off the whole house. A one-family house needs a service of at least 100 A (NEC 230.79(C)); 200 A is common in new homes, especially with electric heating or an EV charger. The size comes from a [load calculation](load-calculations.md).

### Newer service rules

Two recent rules change the service of a new house:

- Since the 2020 edition, one- and two-family dwellings need an outdoor **emergency disconnect** that firefighters can reach to cut power without entering the house (NEC 230.85 in 2020 and 2023). The 2026 edition goes further: the service disconnect itself must be outdoors, on the house or within sight of it, and marked "EMERGENCY DISCONNECT" (NEC 230.70). Often the main breaker is in a meter-main outside the house.
- Since the 2020 edition, dwelling services also need **surge** protection: a surge protective device (SPD) at or near the service equipment, to limit spikes from lightning and switching (NEC 230.67).

Many places adopt editions late, so an older house or a place on an older code may have neither.

---

## II. The Panel

### Inside the panel

A panel (loadcenter) has two hot **bus** bars running down the middle, a neutral bar and a grounding bar. Breakers snap onto the bus bars, which alternate between the two hot legs as you go down the panel.

- A single-pole breaker connects to one hot leg and feeds a 120 V circuit (hot and neutral).
- A **double-pole** breaker connects to both legs and feeds a 240 V circuit, for a range, a dryer or a water heater. Its two handles are tied, so both hots open together.

In the main panel, neutrals and grounds connect at the service (see [Grounding and Bonding](grounding-and-bonding.md)). Each neutral must have its own terminal, and the panel's directory must say what each circuit feeds (NEC 408.4). Only breakers listed for that panel may be used in it.

---

## III. Branch Circuits

### Circuits the code requires

The NEC requires some branch circuits in every dwelling (NEC 210.11(C)):

- At least two 20 A **small-appliance** circuits for the receptacles in the kitchen, pantry and dining room. Countertop receptacles must be on at least two of them, so a kettle and a toaster can run at the same time.
- At least one 20 A **laundry** circuit for the laundry receptacles.
- At least one 20 A **bathroom** circuit for the bathroom receptacles. One circuit can serve the receptacles of several bathrooms, or all the outlets of one bathroom.
- At least one 20 A circuit for the garage receptacles.

Most other receptacles and lights go on general-purpose 15 A or 20 A circuits. Each of these circuits also needs the GFCI and AFCI protection described in [Breakers, Fuses, GFCI and AFCI](overcurrent-protection.md).

### Where receptacles go

The code sets the minimum number of receptacles so that people do not run extension cords across rooms (NEC 210.52):

- **Walls**: in living rooms, bedrooms and similar rooms, no point along the floor line of a wall may be more than **6 ft** from a receptacle. In practice, receptacles are no more than 12 ft apart, and any wall 2 ft or wider needs one.
- **Countertop**: in kitchens, no point along the wall line of a counter 12 in or wider may be more than 24 in from a receptacle, so countertop receptacles are no more than 4 ft apart.
- Bathrooms: at least one receptacle within 3 ft of each basin.
- Outdoors: at least one at the front and one at the back of a house, reachable from grade.
- Hallways 10 ft or longer: at least one.

**Worked example:** A bedroom wall is 15 ft long with a door at one end. Start 6 ft or less from the door, then no more than 12 ft to the next receptacle. One receptacle 6 ft from the door covers up to 12 ft along the wall; a second near the far corner covers the rest.

All 15 A and 20 A, 125 V and 250 V receptacles in dwellings must be **tamper-resistant** (NEC 406.12): shutters inside block a child from pushing a key or hairpin into one slot.

### Lighting and switches

The code requires a switched lighting outlet in each habitable room, bathroom, hallway, stairway, garage and at outdoor entrances (NEC 210.70). A stairway with six or more risers needs a switch at each floor level.

Switches control the hot conductor, never the neutral. Common types:

- A single-pole switch controls a light from one place.
- Two **three-way** switches control a light from two places, such as the top and bottom of a stair. They are connected by two "travelers".
- A **four-way** switch added between two three-way switches gives a third control point; more four-ways give more.

```mermaid
flowchart TD
  P["Hot from panel"] --> S1["Three-way switch 1<br/>(common terminal)"]
  S1 -->|"traveler A"| S2["Three-way switch 2"]
  S1 -->|"traveler B"| S2
  S2 -->|"switched hot<br/>(common terminal)"| L["Light"]
  L --> N["Neutral back to panel"]
```

A **switch loop** is a cable that runs from a light down to a switch, where power reaches the light first. Since the 2011 edition, the code requires a neutral at most switch locations (NEC 404.2(C)), because modern smart switches, timers and occupancy sensors need one to power their electronics.

### Appliance circuits

Large appliances get an **individual branch circuit**, which feeds only that one appliance. Typical circuits (sized from the appliance's nameplate and the maker's instructions):

| Appliance | Typical circuit |
|---|---|
| Electric range | 240 V, 40–50 A |
| Electric dryer | 240 V, 30 A, four-wire |
| Electric water heater | 240 V, 30 A |
| Dishwasher, disposal | 120 V, 15–20 A each (or one shared circuit if allowed) |
| Refrigerator, microwave | Often 120 V, 20 A individual circuits |
| EV charger (Level 2) | 240 V, 40–60 A, sized at 125% of continuous load |

New dryer and range circuits need four wires: two hots, a neutral and a separate grounding conductor. Older three-wire circuits that used the neutral as ground are allowed to stay only as existing installations (NEC 250.140).

---

## IV. The Job

### Stages of a job

A house is wired in stages, each with an inspection:

```mermaid
flowchart TD
  A["Plan: circuits,<br/>outlets, load calc"] --> B["Permit from the AHJ"]
  B --> C["Rough-in: boxes,<br/>cables, panel"]
  C --> D["Rough-in inspection<br/>(walls still open)"]
  D --> E["Insulation and drywall<br/>(by other trades)"]
  E --> F["Trim-out: devices,<br/>fixtures, breakers"]
  F --> G["Final inspection<br/>and power on"]
```

At **rough-in**, the electrician mounts boxes at the right heights, drills studs and joists, pulls cables, staples them within 12 in of each box, makes up grounds and leaves enough conductor in each box (at least 6 in free, with 3 in outside the box, NEC 300.14). At **trim-out**, after the drywall, the electrician installs receptacles, switches, fixtures and breakers, labels the panel and tests each circuit. A careful electrician tests GFCI and AFCI devices and checks polarity at every receptacle before calling for the final inspection.

### Other codes that matter

Some rules that electricians follow come from the **building code**, not the NEC. In most of the US, the house itself follows the International Residential Code (IRC). For example, the IRC requires a **smoke alarm** in each bedroom, outside each sleeping area and on each floor, interconnected so that when one sounds, all sound, and hard-wired with battery backup in new houses (ICC 2024, section R314). Carbon monoxide alarms are required where there is fuel-burning equipment or an attached garage. Energy codes may also require high-efficiency lighting and lighting controls.

---

## V. How We Know

- **The code.** The receptacle, circuit and service rules are in the NEC, and each was added with a recorded reason (NFPA 70, 2026).
- **Fire and injury data.** Rules such as tamper-resistant receptacles and AFCIs followed data on child injuries and home fires from the NFPA and the US Consumer Product Safety Commission.
- **Firefighter input.** The outdoor emergency disconnect rule came from fire services that needed a safe way to cut power.
- **Trade practice.** Textbooks such as *Electrical Wiring Residential* describe the practical layout that meets the code (Mullin and Simmons 2024).
- **Limits.** Local amendments and older editions change many of these details. Always check the local rules.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A switch can break the neutral instead of the hot." | Switches must open the hot; a switched neutral leaves the fixture live. |
| "Any receptacle spacing is fine if there are enough outlets." | The 6 ft wall rule and 24 in countertop rule set where they go. |
| "One kitchen circuit is enough for the counters." | At least two 20 A small-appliance circuits must serve the countertop. |
| "Smoke alarms are an NEC rule." | They come from the building code (IRC), though the electrician often wires them. |
| "Three-wire dryer circuits are fine for a new house." | New dryer and range circuits need four wires with a separate ground. |
| "Bigger service means a safer house." | Size comes from the load calculation; protection comes from correct circuits and devices. |

---

## VII. Open Questions

- **Electrification.** Heat pumps, induction ranges and EV chargers push many homes toward 200 A or larger services. Load management may let smaller services work.
- **Smart panels.** Panels that monitor and switch circuits by software are new. How the code should treat them is still developing.
- **Kitchen islands.** The 2023 edition changed the rules for receptacles on islands. How to balance convenience, cords across walkways and cost is still debated.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz electrician.residential-wiring` to record how you did and schedule reviews.

1. [recall] What voltages does a 120/240 V single-phase service provide?
   <details><summary>Answer</summary>

   120 V from each hot to neutral, and 240 V between the two hots.
   </details>

2. [recall] What 20 A circuits must every dwelling have?
   <details><summary>Answer</summary>

   At least two small-appliance circuits (kitchen and dining), one laundry circuit, one bathroom circuit and one garage circuit.
   </details>

3. [apply] A living room wall is 26 ft long with no doors. What is the fewest receptacles that meets the 6 ft rule?
   <details><summary>Answer</summary>

   Three: for example at 6 ft, 18 ft and near 26 ft (no point more than 6 ft from a receptacle).
   </details>

4. [explain] Why does the code now require a neutral at most switch boxes?
   <details><summary>Answer</summary>

   Smart switches, timers and sensors need a neutral to power their electronics.
   </details>

5. [apply] How do you control a stair light from three places?
   <details><summary>Answer</summary>

   Two three-way switches at the ends and one four-way switch between them.
   </details>

6. [misconception] "A new electric dryer can use a three-wire circuit with the neutral as ground." What is wrong?
   <details><summary>Answer</summary>

   New dryer circuits need four wires: two hots, a neutral and a separate grounding conductor.
   </details>

7. [recall] What is done at rough-in, and what at trim-out?
   <details><summary>Answer</summary>

   Rough-in: boxes, cables and panel, before walls are closed. Trim-out: devices, fixtures and breakers after drywall, then testing.
   </details>

---

## Key References

- **NFPA.** *NFPA 70: National Electrical Code*, 2026 edition, Articles 210, 230, 250, 300, 404, 406 and 408. National Fire Protection Association, 2025. https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70
- **Mullin, R. C., and Simmons, P.** *Electrical Wiring Residential*, 21st ed. Cengage, 2024.
- **NCCER.** *Electrical Level 1 and Level 2 Trainee Guides*, 11th ed. Pearson, 2023. https://www.nccer.org/craft-catalog/electrical/
- **ICC.** *International Residential Code*, 2024 edition, section R314 (Smoke Alarms). International Code Council, 2024. https://codes.iccsafe.org/
- **Holt, M.** *Understanding the National Electrical Code, Volume 1*, 2026 edition. Mike Holt Enterprises, 2025. https://www.mikeholt.com/

---

## Glossary

| Term | Definition |
|------|------------|
| **120/240** | A single-phase service with 120 V hot to neutral and 240 V hot to hot. |
| **Meter** | The utility's device that measures energy used. |
| **Main breaker** | The service disconnect that turns off the whole house. |
| **Emergency disconnect** | An outdoor disconnect that lets firefighters cut power. |
| **Surge** | A short voltage spike; dwelling services need surge protection. |
| **Bus** | The metal bars in a panel that breakers connect to. |
| **Double-pole** | A breaker on both hot legs, for 240 V circuits. |
| **Small-appliance** | The 20 A kitchen and dining receptacle circuits. |
| **Laundry** | The required 20 A circuit for laundry receptacles. |
| **Bathroom** | The required 20 A circuit for bathroom receptacles. |
| **6 ft** | The wall rule: no point more than 6 ft from a receptacle. |
| **Countertop** | Kitchen counters, where receptacles must be within 24 in of any point. |
| **Tamper-resistant** | A receptacle with shutters that block objects pushed into one slot. |
| **Three-way** | A switch used in pairs to control a light from two places. |
| **Four-way** | A switch between two three-ways that adds another control point. |
| **Switch loop** | A cable from a light down to its switch. |
| **Individual branch circuit** | A circuit that feeds only one appliance. |
| **Rough-in** | Installing boxes and cables before walls are closed. |
| **Trim-out** | Installing devices and fixtures after drywall. |
| **Building code** | The code for the building itself, such as the IRC. |
| **Smoke alarm** | A required alarm in and near bedrooms, interconnected. |
