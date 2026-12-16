---
type: concept-primer
title: Electrical Safety
status: review
node: electrician.electrical-safety
written: 2026-12-13
reviews:
  - date: 2026-12-14
    by: agent:claude-electrical-factcheck
    scope: facts
    notes: Checked ESFI death and injury counts, OSHA shock table, NFPA 70E 2024
      boundaries, PPE categories, glove classes, OSHA 1910.333 and 1926 fall,
      ladder and trench rules. No errors.
---

# Electrical Safety

Electricity cannot be seen, heard or smelled until something goes wrong. It kills about 150 workers a year in the United States, and many more are burned or injured (ESFI 2026). Most of those injuries follow the same few patterns, and most could have been prevented with the same few habits. This primer explains how electricity hurts people, the rules that electricians work under, the steps to make equipment safe before you touch it, the protective equipment you wear when you cannot, and the devices built into every building to protect the people who live there. It is the first topic on the electrician shelf because every other topic depends on it.

This primer teaches. It does not train or qualify you to work on electrical equipment. Examples follow US rules (OSHA, NFPA 70E and the National Electrical Code). Other countries have their own rules, and the physics is the same everywhere.

Sister primers: [DC Circuits](../electrical-engineering/dc-circuits.md), [How Electricity Reaches You](../technology/how-electricity-reaches-you.md), [AC Circuits](../electrical-engineering/ac-circuits.md), [Tools, Meters and Testing](tools-and-testing.md), [How the Electrical Code Works](electrical-code.md), [Wires, Cables and Conduit](conductors-and-raceways.md), [Grounding and Bonding](grounding-and-bonding.md), [Breakers, Fuses, GFCI and AFCI](overcurrent-protection.md), [Becoming an Electrician](becoming-an-electrician.md), [Troubleshooting](troubleshooting.md)

---

## I. How Electricity Hurts People

### Shock: current through the body

An electric **shock** happens when current passes through the body. It is the current, not the voltage alone, that does the harm. Voltage matters because it drives the current. The effects depend on how much current flows, how long it flows, and which path it takes. A path from one hand to the other, or from a hand to the feet, crosses the chest and the heart.

| Current (60 Hz AC, about 1 second) | Typical effect |
|---|---|
| 1 mA | Just felt as a tingle |
| 5 mA | Slight shock; not painful, but startling |
| 6–30 mA | Painful. Muscles clamp; in this **let-go** range many people cannot release the wire |
| 50–150 mA | Extreme pain, muscles lock, breathing can stop. Death is possible |
| 1,000–4,300 mA | The heart goes into **fibrillation** and stops pumping. Death is likely |
| 10,000 mA and more | Cardiac arrest and severe burns. Death is probable |

Source: OSHA 3075 (2002), based on the experiments of Charles Dalziel. The values are approximate and vary from person to person.

The let-go range is why shock is so dangerous. The current makes the muscles of the hand contract, and the muscles that close the hand are stronger than the ones that open it. A person who grabs a live wire may be unable to let go, so the current keeps flowing. Fibrillation is a fast, chaotic quivering of the heart that pumps no blood. It does not stop by itself.

### Body resistance and voltage

How much current flows depends on the resistance of the body and the contact, by Ohm's law (I = V ÷ R). Most of the **body resistance** is in the skin. Dry, thick skin may have about 100,000 Ω. Wet or broken skin may have only about 1,000 Ω, and the inside of the body has only a few hundred ohms (OSHA 3075).

**Worked example:** A person touches a 120 V conductor with dry hands. I = 120 ÷ 100,000 = 1.2 mA. They feel a tingle. The same person, with wet hands and standing on a wet floor, has a resistance of about 1,000 Ω. I = 120 ÷ 1,000 = 120 mA. That is in the range where breathing can stop and the heart can fibrillate.

This is why water and electricity are such a dangerous mix, and why outlets near sinks, outdoors and in bathrooms need extra protection. It is also why "only 120 volts" is never a safe phrase.

### Arc flash and arc blast

An **arc flash** happens when current jumps through the air between conductors, or from a conductor to ground. A dropped tool, a loose part or dust can start it. The arc turns metal into vapor and can reach temperatures of about 35,000 °F (19,000 °C), several times hotter than the surface of the sun (NIOSH 2009). The heat and light can cause severe burns and blindness several feet away, in a fraction of a second.

An **arc blast** follows. The vaporized copper expands to many thousands of times its solid volume. This makes a pressure wave that can throw a worker across a room, rupture eardrums and fire molten metal and parts of the equipment like shrapnel. Arc flash is a danger even when nobody touches a live part, so it has its own boundary and its own protective clothing (see below).

### Burns and falls

Many electrical injuries are not from the shock itself. A shock or an arc can cause deep **burn** injuries where current enters and leaves the body, and along its path inside, even when the skin looks only slightly damaged. Clothing can catch fire from an arc.

A shock also makes people jerk. A worker on a ladder or a roof who gets even a small shock can **fall**, and the fall can be what kills. Shocks below the let-go range are still dangerous for this reason. Report every shock, even a small one, because it means something is wrong with the equipment or the method.

---

## II. The Numbers

### Who gets hurt

From 2011 to 2024, 2,070 US workers died from contact with electricity. About 44% of them (907) worked in **construction**, the industry with the most electrical deaths (ESFI 2026, from US Bureau of Labor Statistics data). There were also 5,180 non-fatal electrical injuries that caused days away from work in 2023 and 2024 combined.

Many of the dead were not electricians. Workers in other trades, such as roofers, painters, laborers and tree trimmers, are often killed by overhead power lines or by wiring they did not know was live (NIOSH 2009). Electricians face more arc flash and more work near live parts. The same few causes come up again and again: contact with overhead lines, work on equipment that was thought to be off, and missing or wrong protective equipment.

---

## III. Rules and Standards

### OSHA and NFPA 70E

In the US, three documents work together:

- **OSHA**, the Occupational Safety and Health Administration, writes federal rules that are law. Its electrical rules for workplaces are in 29 CFR 1910 Subpart S, and its rule for locking out energy is 29 CFR 1910.147 (OSHA 2024).
- **NFPA 70E**, the Standard for Electrical Safety in the Workplace, is written by the National Fire Protection Association. It tells employers and workers *how* to meet OSHA's rules: risk assessment, boundaries, safe work methods and protective equipment. It is updated every three years; the current edition is 2024 (NFPA 2024).
- The **National Electrical Code** (NFPA 70) covers how electrical systems are *installed*, not how people work on them. It has its own primer.

### Qualified persons

OSHA and NFPA 70E allow only a **qualified person** to work on or near exposed live parts. A qualified person has the skills and knowledge to recognize the hazards of that particular equipment and has been trained to avoid them (NFPA 2024). The definition is per task: an electrician qualified for a house panel may not be qualified for medium-voltage switchgear.

An unqualified person, such as a painter or an apprentice on the first day, must stay outside the limited approach boundary unless a qualified person escorts them. Apprentices work under supervision for this reason.

### Approach boundaries

NFPA 70E draws imaginary lines around exposed live parts. The closer you go, the more training and protection you need (NFPA 2024).

| Boundary | What it means | 50–150 V class (such as 120 V) | 151–750 V class (such as 240 V, 208 V, 480 V) |
|---|---|---|---|
| **Limited approach boundary** | Unqualified people must stay out unless escorted | 3 ft 6 in from a fixed part (10 ft from a movable conductor) | 3 ft 6 in from a fixed part (10 ft from a movable conductor) |
| **Restricted approach boundary** | Only qualified persons with shock protection may cross it | Avoid contact | 1 ft 0 in |
| **Arc flash boundary** | Inside it, an arc can cause a second-degree burn (1.2 cal/cm²) | Set by the arc flash risk assessment | Set by the arc flash risk assessment |

Source: NFPA 70E (2024), table 130.4(E)(a), for AC systems. The class uses the system's phase-to-phase voltage, so a 120/240 V home service is in the 151–750 V class.

The arc flash boundary is different for every piece of equipment, because it depends on how much fault current the system can deliver and how fast the protection clears it. It is often larger than the shock boundaries.

### Risk assessment and the hierarchy of controls

Before any electrical work, NFPA 70E asks for a **risk assessment**: What are the hazards? How likely is an injury? How bad could it be? Then you choose controls in order, from the most effective to the least, using the **hierarchy of controls** (NFPA 2024; NIOSH).

```mermaid
flowchart TD
  E["1. Elimination<br/>Turn it off: make an electrically safe work condition"] --> S["2. Substitution<br/>Use a lower voltage or a safer process"]
  S --> G["3. Engineering controls<br/>Remote racking, barriers, faster protection"]
  G --> A["4. Awareness<br/>Signs, labels, barricades"]
  A --> AD["5. Administrative controls<br/>Procedures, permits, training"]
  AD --> P["6. PPE<br/>Gloves, arc-rated clothing, face shield:<br/>the last line of defense"]
```

The order matters. Protective equipment only reduces an injury after something has already gone wrong. Turning the power off removes the hazard.

---

## IV. Working De-energized

### The electrically safe work condition

The default rule is: turn it off. An **electrically safe work condition** means that equipment is disconnected from every source, locked out, tested and shown to have no voltage, and grounded where needed (NFPA 2024). **Energized work** (work on or near live parts) is allowed only when turning the power off would create a greater hazard, such as shutting down life-support equipment, or when the task cannot be done with the power off, such as some testing and troubleshooting. Even then, a written energized work permit is usually required (OSHA 1910.333; NFPA 2024).

```mermaid
flowchart TD
  A["1. Find every source<br/>(drawings, labels)"] --> B["2. Stop the load,<br/>open the disconnect"]
  B --> C["3. Look: are the<br/>switch blades open?"]
  C --> D["4. Release<br/>stored energy"]
  D --> E["5. Lock and tag<br/>each source"]
  E --> F["6. Test every conductor:<br/>live-dead-live"]
  F --> G["7. Ground if induced<br/>or stored voltage can return"]
```

Until step 6 shows no voltage, treat the equipment as live and wear the protection you would wear for live work.

### Lockout/tagout

**Lockout** means putting a lock on the disconnect or breaker so that it cannot be switched on. **Tagout** means hanging a tag on it that says who locked it and why. OSHA's rule (29 CFR 1910.147) requires an energy control program with written procedures and training.

The key rule is one person, one lock, one key. Each worker puts their own lock on each energy source, keeps the only key, and removes only their own lock when their work is finished. A group lockout box lets many workers lock one machine. Never trust someone else's lock, a label on a panel, or a switch in the "off" position. Panel labels are often wrong, and circuits are sometimes fed from more than one place.

### Live-dead-live testing

The rule is **test before touch**. Use a voltage tester that is rated for the voltage and the location. The **live-dead-live** method checks the tester itself:

1. **Live:** test the tester on a known live source and see that it shows voltage.
2. **Dead:** test the equipment, phase to phase and each phase to ground, and see that it shows no voltage.
3. **Live:** test the tester again on the known live source.

**Why step 3?** A tester can fail during the test: a broken lead, a blown fuse, a flat battery. If you skip step 3, a broken tester looks the same as a dead circuit. Non-contact "voltage pens" are useful for a quick check, but they can miss voltage and are not enough to prove a circuit is dead.

### Stored energy and backfeed

A circuit can be dangerous after it is switched off. Large capacitors, such as those in motor drives and power supplies, can hold a lethal charge for minutes. Springs in some breakers store mechanical energy. These must be released or blocked as **stored energy** before work (OSHA 1910.147).

**Backfeed** is power that comes from the "wrong" direction. A portable generator plugged into a house outlet, a solar inverter that fails, or a second feed to a panel can make conductors live even when the main breaker is off. Backfeed from home generators has killed utility line workers. This is why generators must connect through a transfer switch and why you test every conductor, not only the one you expect to be live.

---

## V. Protective Equipment

### Insulating gloves and tools

**Rubber insulating gloves** protect against shock. They come in a **voltage class** set by ASTM D120: Class 00 for up to 500 V AC and Class 0 for up to 1,000 V AC, with higher classes for higher voltages (ASTM 2022). Leather protector gloves go over them to stop cuts and punctures.

Before each use, inspect the gloves and do an air test: trap air inside and roll the cuff to look for holes. Rubber gloves must also be tested in a lab at regular intervals (every six months once they are in use) (OSHA 1910.137). Insulated hand tools, rated to 1,000 V, add another layer. A cracked handle or a home-made tape repair removes that protection.

### Arc-rated clothing and PPE categories

Ordinary cotton and polyester can catch fire or melt onto the skin in an arc flash. **Arc-rated** clothing resists this. Its arc rating, in calories per square centimeter (cal/cm²), is the heat energy it can block before the wearer is likely to get a second-degree burn.

When the incident energy has not been calculated, NFPA 70E tables assign a **PPE category** for common tasks. Each category sets a minimum arc rating (NFPA 2024):

| PPE category | Minimum arc rating | Typical clothing |
|---|---|---|
| 1 | 4 cal/cm² | Arc-rated shirt and trousers, face shield, safety glasses, hearing protection |
| 2 | 8 cal/cm² | As 1, with an arc-rated balaclava or a flash suit hood |
| 3 | 25 cal/cm² | Arc-rated flash suit system, arc-rated gloves |
| 4 | 40 cal/cm² | Heavier flash suit system, arc-rated gloves |

Many companies instead have an engineer calculate the incident energy at each panel. The result goes on a label on the equipment, which shows the arc flash boundary and the PPE needed.

### Meter ratings

A meter is also protective equipment. A voltage spike on a power system can make a cheap meter's inside flash over and explode in your hand. Meters are given a **CAT rating** (measurement category) under IEC 61010 (IEC 2010):

- CAT II: plug-in loads and outlets.
- CAT III: panels, feeders and fixed equipment in a building.
- CAT IV: the origin of the supply: the service entrance, utility meter and outdoor lines.

Use a meter rated for the highest category and voltage where you will use it, for example CAT III 600 V or CAT IV 600 V for a building's panels. Check the test leads for damage, and keep the probe guards on.

---

## VI. Protection Built Into the System

### Ground-fault protection (GFCI)

A **GFCI** (ground-fault circuit interrupter) compares the current that goes out on the hot conductor with the current that comes back on the neutral. If more than about 5 mA is missing, it must be leaking somewhere, possibly through a person. The GFCI then opens the circuit in a fraction of a second, fast enough to prevent most deaths from shock (UL 943).

The National Electrical Code requires GFCI protection in places where people and water meet: bathrooms, kitchens, garages, outdoors, basements and near sinks, and the list has grown in each edition. Outside North America, the same device is called an RCD (residual-current device). Press the test button monthly.

### Overcurrent protection and grounding

Fuses and circuit breakers provide **overcurrent** protection. They open the circuit when the current is too high for the wire, from an overload or a short circuit. They protect the wiring and the building from overheating and fire. A 20 A breaker does not trip at 0.1 A, so a breaker alone does not protect a person from shock.

**Equipment grounding** connects the metal frames and boxes of equipment back to the source through a low-resistance path. If a hot wire touches a metal case, a large fault current flows through the grounding path, and the breaker trips at once. Without that path, the case would stay live and wait for a person to touch it. The [Grounding and Bonding](grounding-and-bonding.md) primer explains it in detail.

### Arc-fault protection (AFCI)

An **AFCI** (arc-fault circuit interrupter) watches the shape of the current for the signs of arcing: a damaged cord, a nail through a cable, or a loose connection that sparks. These arcs may not draw enough current to trip an ordinary breaker, but they can start a fire. The NEC requires AFCI protection for most branch circuits in homes (NFPA 70, 2026). AFCIs mainly prevent fires; GFCIs mainly prevent shock. Many breakers now combine both.

---

## VII. Everyday Practice

### Habits on the job

Most safety comes from habits that you repeat every day:

- **Overhead lines.** Look up before you raise a ladder, a pole or a boom. OSHA requires at least 10 ft of clearance from overhead lines up to 50 kV, and more for higher voltages (OSHA 1910.333). Treat every overhead line as live.
- **Ladder** choice. Use fiberglass or wood ladders, never aluminum, near electrical work.
- **Cords and tools.** Inspect extension cords and tools before use. Do not use a cord with a cut jacket or a missing ground pin. Use GFCI protection for tools on construction sites.
- **One hand.** When you must work near live parts, keep one hand away from the equipment, so that current is less likely to cross your chest.
- **No jewelry.** Rings, watches and chains are good conductors and can weld to a live part.
- **Clean and dry.** Keep the work area dry, and keep the space in front of panels clear.

### Other job-site hazards

Electricians on construction sites face the same hazards as other trades. OSHA's construction rules (29 CFR 1926) cover them:

- **Falls.** Falls are the leading cause of death in US construction (OSHA). On most construction work, a worker at 6 ft or more above a lower level must be protected by guardrails, safety nets or a personal fall arrest system (29 CFR 1926.501).
- **Ladders.** A portable ladder used to reach an upper level must extend at least 3 ft above the landing (29 CFR 1926.1053). Face the ladder and keep three points of contact.
- **Trenches.** A trench 5 ft deep or more needs a protective system, such as shoring, sloping or a trench box, unless it is in stable rock (29 CFR 1926.652). Call 811 before digging, so buried utilities are marked.
- **Confined spaces.** Vaults, manholes and tanks can lack oxygen or hold toxic gas. Entering a permit-required confined space needs testing, a permit and an attendant (29 CFR 1926 Subpart AA).

Falls, struck-by accidents, electrocutions and caught-in or caught-between accidents are OSHA's "Focus Four" construction hazards. Many employers require the OSHA 10-hour or 30-hour construction safety course, which covers them.

### Helping a shock victim

If someone is being shocked, do not touch them. You may become part of the circuit. Respond in this order (NIOSH 2009):

```mermaid
flowchart TD
  A["Do not touch<br/>the person"] --> B["Cut the power:<br/>breaker, switch or plug"]
  B --> C["If you cannot:<br/>push them free with dry<br/>wood or plastic"]
  C --> D["Call emergency<br/>services"]
  D --> E["Not breathing?<br/>Start CPR and<br/>use an AED"]
```

**CPR** (cardiopulmonary resuscitation) keeps blood moving to the brain. An **AED** (automated external defibrillator) can shock a fibrillating heart back into a normal rhythm, and it tells you what to do step by step. Every person who has had a serious shock should see a doctor, even if they feel fine. Internal burns and heart rhythm problems can appear hours later.

---

## VIII. How We Know

- **Experiments on people and animals.** Charles Dalziel's experiments in the 1940s–1960s measured perception and let-go currents in volunteers and fibrillation thresholds in animals. Safety standards for shock still use his data, with wide safety margins (OSHA 3075).
- **Injury statistics.** The US Bureau of Labor Statistics counts every workplace death, and the Electrical Safety Foundation (ESFI) analyses the electrical ones each year (ESFI 2026).
- **Investigations.** NIOSH's Fatality Assessment and Control Evaluation (FACE) program studies individual deaths and publishes what went wrong (NIOSH 2009).
- **Arc flash testing.** Engineers measure incident energy with sensors in front of real arcs. IEEE 1584 turns these tests into the calculation used on equipment labels (IEEE 2018).
- **Limits.** The current thresholds are averages from small groups of people. Women, children and people with heart conditions may be harmed at lower currents.

---

## IX. Common Misconceptions

| Misconception | What is true |
|---|---|
| "It's only 120 volts, so it can't kill." | With wet skin, 120 V can drive more than 100 mA through the body, which can stop the heart. |
| "The breaker will protect me from a shock." | Breakers protect wiring. They trip at many amps, far above a lethal current. GFCIs protect people. |
| "The switch is off, so the circuit is dead." | Labels are wrong, circuits have more than one feed, and backfeed happens. Test before touch. |
| "If I don't touch anything, I can't get hurt." | An arc flash can burn you several feet away without any contact. |
| "Rubber-soled shoes make me safe." | Shoes are not rated insulation; wet or worn soles conduct, and current can take a hand-to-hand path. |
| "Someone was shocked but is fine now, so no doctor is needed." | Internal burns and heart rhythm problems can appear hours later. |

---

## X. Open Questions

- **Better arc flash prediction.** Incident energy calculations still disagree with tests for some equipment, and the IEEE 1584 model keeps changing.
- **Human thresholds.** The shock thresholds come from old experiments on small groups. How much they vary across the population is not well known.
- **New sources of danger.** Battery storage, solar arrays and electric-vehicle chargers add DC hazards and stored energy that many workers are not yet trained for.
- **Why rules are skipped.** Many deaths happen when known rules are not followed. How to make safe habits stick, under time pressure, is still studied.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz electrician.electrical-safety` to record how you did and schedule reviews.

1. [recall] What does the harm in an electric shock, and what three things decide how bad it is?
   <details><summary>Answer</summary>

   Current through the body. How much current flows, how long it flows, and the path it takes (across the chest is the worst).
   </details>

2. [apply] A worker with wet hands (about 1,000 Ω) touches a 120 V conductor and a grounded pipe. About how much current flows, and what can it do?
   <details><summary>Answer</summary>

   120 ÷ 1,000 = 120 mA. That is in the 50–150 mA range: muscles lock, breathing can stop, and death is possible.
   </details>

3. [explain] Why do you test the tester again after you find no voltage?
   <details><summary>Answer</summary>

   The tester could have failed during the test. Only a second check on a known live source proves that "no voltage" really means the circuit is dead.
   </details>

4. [explain] Why does the hierarchy of controls put PPE last?
   <details><summary>Answer</summary>

   PPE only reduces an injury after something goes wrong. Removing the hazard, by turning the power off, prevents the injury.
   </details>

5. [misconception] "The circuit has a breaker, so it is safe to touch a live wire." What is wrong?
   <details><summary>Answer</summary>

   A breaker trips at many amps to protect the wire. A few tens of milliamps can kill. A GFCI, which trips at about 5 mA, protects people.
   </details>

6. [recall] What is the rule of lockout/tagout?
   <details><summary>Answer</summary>

   One person, one lock, one key: each worker locks each energy source with their own lock and removes only their own lock.
   </details>

7. [explain] How can a conductor be live after the main breaker is off?
   <details><summary>Answer</summary>

   Through backfeed from a generator, a solar inverter or a second feed, or from stored energy in capacitors.
   </details>

8. [apply] You find someone holding a live cord and unable to let go. What do you do first?
   <details><summary>Answer</summary>

   Do not touch them. Cut the power at the breaker, switch or plug. If you cannot, push them free with dry wood or plastic. Then call for help and start CPR and use an AED if they are not breathing.
   </details>

---

## Key References

- **NFPA.** *NFPA 70E: Standard for Electrical Safety in the Workplace*, 2024 edition. National Fire Protection Association, 2023. https://www.nfpa.org/codes-and-standards/nfpa-70e-standard-development/70e
- **NFPA.** *NFPA 70: National Electrical Code*, 2026 edition. National Fire Protection Association, 2025. https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70
- **OSHA.** *Electrical standards*, 29 CFR 1910 Subpart S (1910.331–1910.335), 1910.137 and 1910.147. Accessed 2024. https://www.osha.gov/electrical/standards
- **OSHA.** *Controlling Electrical Hazards.* OSHA 3075, 2002. https://www.osha.gov/sites/default/files/publications/osha3075.pdf
- **NIOSH.** *Electrical Safety: Safety and Health for Electrical Trades, Student Manual.* DHHS (NIOSH) Publication No. 2009-113, 2009. https://www.cdc.gov/niosh/docs/2009-113/default.html
- **ESFI.** *Workplace Electrical Fatalities: 2011–2024.* Electrical Safety Foundation, 2026. https://www.esfi.org/workplace-safety/workplace-injury-fatality-statistics/
- **ASTM.** *ASTM D120: Standard Specification for Rubber Insulating Gloves.* ASTM International, 2022.
- **IEC.** *IEC 61010-1: Safety requirements for electrical equipment for measurement, control, and laboratory use.* 3rd ed., 2010.
- **IEEE.** *IEEE 1584: Guide for Performing Arc-Flash Hazard Calculations.* 2018.
- **UL.** *UL 943: Ground-Fault Circuit-Interrupters*, 5th ed. Underwriters Laboratories, 2016.

---

## Glossary

| Term | Definition |
|------|------------|
| **Shock** | Harm from current passing through the body. |
| **Let-go** | The current above which a person cannot release a gripped conductor. |
| **Fibrillation** | A chaotic quivering of the heart that pumps no blood. |
| **Body resistance** | The resistance of the body, mostly in the skin; low when wet. |
| **Arc flash** | Intense heat and light from current jumping through air. |
| **Arc blast** | The pressure wave and flying metal that follow an arc flash. |
| **OSHA** | The US federal agency whose workplace safety rules are law. |
| **NFPA 70E** | The standard that says how to work safely on or near electrical equipment. |
| **Qualified person** | Someone trained to recognize and avoid the hazards of specific equipment. |
| **Limited approach boundary** | The line around live parts that unqualified people must not cross alone. |
| **Restricted approach boundary** | The closer line that only qualified people with shock protection may cross. |
| **Arc flash boundary** | The distance at which an arc could cause a second-degree burn. |
| **Risk assessment** | Finding the hazards of a task, how likely and how severe an injury could be. |
| **Hierarchy of controls** | Controls in order of effect: elimination first, PPE last. |
| **Electrically safe work condition** | Disconnected, locked out, tested dead and grounded if needed. |
| **Energized work** | Work on or near live parts, allowed only when justified. |
| **Lockout** | A personal lock on an energy source so that it cannot be turned on. |
| **Live-dead-live** | Testing the tester before and after testing the circuit. |
| **Backfeed** | Power that reaches a circuit from an unexpected direction. |
| **Rubber insulating gloves** | Gloves rated by voltage class that protect against shock. |
| **Arc-rated** | Clothing tested to block a stated arc heat energy, in cal/cm². |
| **CAT rating** | A meter's measurement category: where it can be used safely. |
| **GFCI** | A device that cuts power when about 5 mA leaks to ground. |
| **AFCI** | A device that cuts power when it detects arcing that could start a fire. |
| **Equipment grounding** | A low-resistance path from metal parts back to the source so faults trip the breaker. |
