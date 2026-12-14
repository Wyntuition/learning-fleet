---
type: concept-primer
title: Wires, Cables and Conduit
status: review
node: electrician.conductors-and-raceways
written: 2026-12-14
reviews:
  - date: 2026-12-14
    by: agent:claude-electrical-factcheck
    scope: facts
    notes: Checked Table 310.16 ampacities, adjustment and correction factors, cmil,
      voltage drop, fill and box fill, and conduit bending deducts and
      multipliers. No errors.
---

# Wires, Cables and Conduit

Every circuit needs a path, and in a building that path is a wire inside a cable or a conduit, ending in a box. Choosing that path is one of the most common decisions an electrician makes: which metal, which size, which insulation, which cable or conduit, and how big a box. Each choice has a code rule behind it, and most of the rules exist for one reason: a wire that carries more current than it can handle gets hot, and heat damages insulation and starts fires. This primer explains conductor materials and sizes, insulation and colors, ampacity and how to adjust it, voltage drop, the common cables and raceways, conduit fill, support, and box fill.

This primer teaches. It does not train or qualify you to do electrical work. It follows the 2026 NEC (NFPA 70). Check the edition and local amendments your inspector enforces, and always use the current code tables, not the short versions here.

Sister primers: [How the Electrical Code Works](electrical-code.md), [Electrical Safety](electrical-safety.md), [DC Circuits](../electrical-engineering/dc-circuits.md), [Grounding and Bonding](grounding-and-bonding.md), [Breakers, Fuses, GFCI and AFCI](overcurrent-protection.md), [Load Calculations](load-calculations.md), [Wiring a House](residential-wiring.md), [Commercial and Industrial Wiring](commercial-wiring.md)

---

## I. Conductors

### Copper and aluminum

Most building wire is **copper**. It conducts well, resists corrosion and makes reliable connections. **Aluminum** conducts about 61% as well as copper for the same size, so an aluminum conductor must be about two sizes larger to carry the same current (NFPA 70, 2026, Table 310.16). It is lighter and cheaper, so it is common for large feeders and service conductors.

Aluminum needs care at connections. It expands more with heat, forms a hard oxide layer, and can creep under pressure. In the 1960s and 1970s, small solid aluminum branch-circuit wiring caused many home fires at outlets and switches (CPSC 2011). Today's aluminum building wire uses improved alloys, and it must end only on terminals marked for it (such as AL/CU or CO/ALR), often with an anti-oxidant compound.

Conductors are solid or **stranded**. Solid wire is common in small sizes (14 and 12 AWG) because it is easy to terminate on screws. Stranded wire, made of many thin wires twisted together, is more flexible and is used for larger sizes and for pulling through conduit. The code requires sizes 8 AWG and larger in a raceway to be stranded, with a few exceptions (NEC 310.3).

### Wire sizes

In North America, small wires are sized by **AWG** (American Wire Gauge). The scale runs backwards: a smaller number is a larger wire. 14 AWG is smaller than 12 AWG, which is smaller than 10 AWG. Past 1 AWG, sizes go 1/0, 2/0, 3/0 and 4/0 ("one aught" to "four aught"). Above 4/0, sizes are given in **kcmil**: thousands of circular mils, a measure of area. A circular mil is the area of a circle 0.001 inch across (NEC Chapter 9, Table 8).

| Size | Area (circular mils) | Typical use (copper) |
|---|---|---|
| 14 AWG | 4,110 | 15 A lighting and receptacle circuits |
| 12 AWG | 6,530 | 20 A receptacle circuits, kitchens |
| 10 AWG | 10,380 | 30 A water heaters, dryers |
| 6 AWG | 26,240 | 50–60 A ranges, subpanels |
| 2/0 AWG | 133,100 | Feeders and services of about 150–175 A |
| 250 kcmil | 250,000 | Large feeders and services |

Going down six AWG numbers about quadruples the area: 8 AWG (16,510 circular mils) has about four times the area of 14 AWG (4,110).

### Insulation and temperature ratings

The insulation around a conductor is marked with letters that tell you its material and where it can be used (NEC 310.4). Common types:

- **THHN**: thermoplastic, high heat resistant (90 °C), nylon jacket, for dry locations. Most building wire is dual-marked THHN/THWN-2, which also allows wet locations at 90 °C.
- **XHHW-2**: cross-linked polyethylene, 90 °C wet or dry, often used for aluminum feeders.
- **NM-B**: the plastic-sheathed cable (often called by the brand name Romex) used in houses. Its conductors are rated 90 °C, but the code limits its ampacity to the 60 °C column (NEC 334.80).

The **temperature rating** is the highest temperature the insulation can stand for a long time. A conductor can carry more current at a higher rating, because more heat is allowed. But the whole circuit, including the terminals at each end, must be able to take that heat.

### Conductor colors

The NEC reserves two colors (NEC 200.6, 250.119):

- White or gray marks the **grounded conductor**, usually the neutral. It carries current back to the source and is connected to ground at the service.
- Green, green with a yellow stripe, or bare copper marks the **equipment grounding conductor**. It carries current only during a fault.

Ungrounded ("hot") conductors can be any other color. Black and red are common for 120/240 V; brown, orange and yellow are common for 277/480 V by trade custom. In cable, a white conductor used as a hot (for example in a switch loop) must be re-marked at each end with tape or paint. Never use green or white for a hot conductor in a way the code does not allow, because the next person will trust the color.

---

## II. Ampacity

### Reading the ampacity table

**Ampacity** is the current a conductor can carry continuously without exceeding its temperature rating. The main table for building wire is **Table 310.16**. It lists ampacity by size and material in three columns, for 60 °C, 75 °C and 90 °C insulation, with up to three current-carrying conductors in a raceway or cable and an ambient temperature of 30 °C (86 °F) (NFPA 70, 2026).

| Copper size | 60 °C | 75 °C | 90 °C |
|---|---|---|---|
| 14 AWG | 15 | 20 | 25 |
| 12 AWG | 20 | 25 | 30 |
| 10 AWG | 30 | 35 | 40 |
| 8 AWG | 40 | 50 | 55 |
| 6 AWG | 55 | 65 | 75 |
| 4 AWG | 70 | 85 | 95 |

Values in amperes, from Table 310.16 (2026). Always use the full table in the code.

Small conductors have an extra limit. Whatever the table says, the overcurrent protection for copper may not be more than 15 A for 14 AWG, 20 A for 12 AWG and 30 A for 10 AWG, except for some motor and special circuits (NEC 240.4(D)). This is why a 20 A circuit uses 12 AWG copper.

### Termination limits

A conductor's ampacity is also limited by the temperature rating of the terminals it connects to. Breakers, receptacles and lugs are tested at 60 °C or 75 °C. Unless the equipment is marked otherwise, circuits of 100 A or less (or conductors 14 through 1 AWG) must use the 60 °C column, and circuits over 100 A may use the 75 °C column (NEC 110.14(C)).

**Worked example:** You run 8 AWG THHN copper (90 °C) to a 50 A breaker marked 75 °C. The 90 °C ampacity is 55 A, but the **termination** is rated 75 °C, so the conductor's usable ampacity is the 75 °C value, 50 A. That matches the breaker. If the breaker were marked only 60 °C, the limit would be 40 A, and 8 AWG would be too small for 50 A.

The 90 °C column is still useful: you start from it when you apply adjustment and correction factors, as long as the final result does not exceed the termination limit.

### Adjustment and correction

Table 310.16 assumes no more than three **current-carrying** conductors together and a 30 °C ambient. Real installations often differ, and heat builds up. Two factors reduce the ampacity (NEC 310.15):

- **Adjustment** for bundling: 4–6 current-carrying conductors in one raceway or cable, 80% of the table value; 7–9 conductors, 70%; 10–20 conductors, 50%. Equipment grounding conductors do not count. A neutral that carries only the unbalanced current of other conductors usually does not count either.
- **Correction** for ambient temperature: above 30 °C, multiply by a factor from the code's correction table. For 90 °C insulation at 40 °C ambient, the factor is 0.91. Conduit on a sunny roof can be much hotter than the air.

**Worked example:** Six current-carrying 12 AWG THHN copper conductors share one EMT in a 40 °C space. Start at the 90 °C value, 30 A. Adjust: 30 × 0.80 = 24 A. Correct: 24 × 0.91 ≈ 21.8 A. The 60 °C termination limit is 20 A, and 240.4(D) also limits 12 AWG to 20 A protection. Result: 20 A circuits are fine. With ten conductors, 30 × 0.50 × 0.91 ≈ 13.7 A, and the circuits would need larger wire.

---

## III. Voltage Drop

### Long runs and voltage drop

Every conductor has resistance (see [DC Circuits](../electrical-engineering/dc-circuits.md)), so current through it causes **voltage drop**. On a long run, the voltage at the load can be noticeably low: motors run hot, lights dim, and electronics may misbehave. The NEC does not require a voltage-drop limit for most circuits, but an informational note recommends no more than 3% on a branch circuit and 5% in total for feeder plus branch circuit (NEC 210.19, Informational Note).

For a single-phase circuit, an estimate of voltage drop is:

VD = (2 × K × I × L) ÷ CM

where K is about 12.9 ohm-circular mils per foot for copper (21.2 for aluminum), I is the current in amps, L is the one-way length in feet, and CM is the conductor's area in **circular mils**. The 2 counts both the outgoing and the return conductor (Holt 2026).

**Worked example:** A 120 V circuit feeds a 16 A load 100 ft away.

1. With 12 AWG (6,530 cmil): VD = 2 × 12.9 × 16 × 100 ÷ 6,530 ≈ 6.3 V. That is 6.3 ÷ 120 ≈ 5.3%, well above 3%.
2. With 10 AWG (10,380 cmil): VD ≈ 4.0 V, or 3.3%. Still slightly above.
3. With 8 AWG (16,510 cmil): VD ≈ 2.5 V, or 2.1%. This meets the recommendation.

So a 20 A circuit with a 100 ft run is often wired in 10 or 8 AWG, even though 12 AWG has enough ampacity.

---

## IV. Wiring Methods

### Cables

A cable is two or more insulated conductors in one outer jacket or armor, installed as one unit (NEC Chapter 3):

| Cable | What it is | Typical use |
|---|---|---|
| **NM-B** | Nonmetallic sheathed cable; conductors plus a bare ground in a plastic jacket | Houses and other one- and two-family dwellings, in dry locations, protected from damage |
| **MC cable** | Metal-clad: conductors in an interlocking aluminum or steel armor | Commercial buildings, exposed runs, places where NM is not allowed |
| **UF** | Underground feeder: solid plastic jacket, moisture resistant | Direct burial, wet locations, outdoor runs |
| SE / SER | Service-entrance cable | Service conductors and feeders to ranges and subpanels |

NM-B is cheap and fast to install, but it may not be used in wet locations, where it would be exposed to physical damage, or in many commercial buildings over a certain size or construction type (NEC 334.10, 334.12). MC cable's armor protects the conductors, and some types of armor can serve as the equipment grounding path.

### Raceways

A **raceway** is an enclosed channel that conductors are pulled into, such as conduit. Raceways protect the wires, allow wires to be added or replaced later, and, if metal, can serve as the equipment grounding path. Common types:

- **EMT** (electrical metallic tubing): thin-wall steel tubing joined with set-screw or compression fittings. The most common raceway in commercial buildings.
- Rigid metal conduit (RMC) and intermediate metal conduit (IMC): thick-wall threaded steel, for heavy protection, outdoor and hazardous locations.
- **PVC** conduit: rigid plastic, joined with solvent cement. It does not corrode, so it is common underground and in wet or corrosive places. It is not a grounding path, so a separate grounding conductor must be pulled in it.
- Flexible metal conduit (FMC) and liquidtight flexible conduit (LFMC): short connections to motors and equipment that vibrate or move.

### Conduit fill

Conductors in a raceway must have room to be pulled without damage and to shed heat. NEC Chapter 9, Table 1, limits how much of the raceway's internal area the conductors may fill: 53% for one conductor, 31% for two, and **40 percent** for three or more (NFPA 70, 2026). The code's Annex C has tables that give the maximum number of conductors of each size and type for each raceway.

**Example:** By the Annex C tables, ½-inch EMT holds up to nine 12 AWG THHN conductors (NFPA 70, 2026, Annex C). Nine conductors would also trigger the 70% adjustment factor, so filling a conduit to the limit can force larger wire. Experienced electricians plan **conduit fill** and ampacity together.

Pulling is also limited by bends. Between pull points (boxes or fittings you can pull from), the total of all bends may not exceed 360°, the same as four quarter bends (NEC 358.26 for EMT; similar rules for other raceways).

### Bending conduit

Electricians bend EMT by hand with a bender, so the conduit follows the building. Three basic bends cover most work:

- A **90° stub-up** turns the conduit up a wall. The bender's **take-up** (deduct) is the length it adds in the bend: for a typical ½-inch EMT hand bender, 5 inches. To make a 10-inch stub, mark the conduit 10 − 5 = 5 inches from the end and bend at the mark.
- An **offset** is two equal bends in opposite directions that move the conduit around an obstacle, such as a beam. The distance between the two marks is the offset depth times a multiplier: 2.0 for 30° bends, 1.4 for 45° bends. A 6-inch offset with 30° bends needs marks 12 inches apart.
- A saddle is three or four bends that cross over an obstacle, such as a pipe.

Each offset also shortens the run a little (shrink): about ¼ inch per inch of offset depth for 30° bends. Benders are marked with arrows, stars and degree lines, and exact deducts vary by maker, so check the bender. Larger conduit is bent with mechanical, hydraulic or electric benders.

### Support and protection

Cables and raceways must be **secured** (fastened in place) and **supported** (held up) at set distances, so they do not sag or pull on terminals. Examples (NFPA 70, 2026):

- NM cable: secured within 12 inches of each box and at intervals of no more than 4½ feet (NEC 334.30).
- EMT: secured within 3 feet of each box or fitting and at least every 10 feet (NEC 358.30).

Cables must also be protected from damage. Where a cable runs through a hole in a wood stud, the edge of the hole must be at least 1¼ inches from the face of the stud, or a steel plate must cover it, so drywall screws and nails cannot reach the cable (NEC 300.4(A)). Cables and conduit buried outdoors need a minimum cover depth that depends on the wiring method and location (NEC Table 300.5).

---

## V. Boxes

### Box fill

Every splice, switch and receptacle must be in a box, and the box must be big enough. Too many wires in a small box get crushed, damage insulation and overheat. The code sets a volume allowance for each item in the box, based on the largest conductor (NEC 314.16):

| Conductor size | Volume per conductor |
|---|---|
| 14 AWG | 2.00 cubic inches |
| 12 AWG | 2.25 cubic inches |
| 10 AWG | 2.50 cubic inches |

How to count **box fill**:

1. Each insulated conductor that enters the box and ends or is spliced there counts as one.
2. All equipment grounding conductors together count as one.
3. Each device (switch or receptacle) on a yoke counts as two, based on the largest conductor connected to it.
4. Internal cable clamps, if present, count as one together.

**Worked example:** A box holds one receptacle fed by two 12/2 NM-B cables (each with a black, a white and a bare ground) and has internal clamps.

- Insulated conductors: 4 × 2.25 = 9.00 cubic inches
- Grounds: 1 × 2.25 = 2.25
- Receptacle: 2 × 2.25 = 4.50
- Clamps: 1 × 2.25 = 2.25
- Total: 18.00 **cubic inches**

The box must have at least 18.0 cubic inches of volume. The volume is stamped inside plastic boxes; for standard metal boxes it is in NEC Table 314.16(A). A common 4-inch square box 1½ inches deep has 21.0 cubic inches.

---

## VI. How We Know

- **Heating tests.** Ampacity tables come from calculations and tests of conductor heating, using the method published by Neher and McGrath (1957) and now in the code's Annex B.
- **Fire investigations.** Rules for aluminum terminations, box fill and cable protection followed fire and failure studies, including the US Consumer Product Safety Commission's work on aluminum branch wiring (CPSC 2011).
- **Listing standards.** Wires, cables, conduit and boxes are tested by laboratories such as UL to standards for insulation, strength and heat.
- **The code process.** Each rule has a recorded reason from a code-making panel (NFPA 70, 2026).
- **Limits.** The tables assume typical conditions. Very long runs, very hot spaces or many harmonics from electronic loads need an engineer's calculation.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A bigger AWG number is a bigger wire." | The scale runs backwards: 10 AWG is larger than 12 AWG. |
| "THHN is rated 90 °C, so 12 AWG can go on a 30 A breaker." | 240.4(D) limits 12 AWG copper to 20 A, and terminals usually limit it to the 60 °C or 75 °C column. |
| "If the ampacity is enough, the wire size is right." | Long runs can need larger wire for voltage drop. |
| "Any wire can be a hot if you need one more." | White, gray and green are reserved. A white used as a hot in cable must be re-marked. |
| "You can fill a conduit as long as the wires fit." | Fill is limited to 40% for three or more, and bundling lowers ampacity. |
| "PVC conduit grounds the equipment like EMT does." | PVC is not conductive; a separate grounding conductor is required. |

---

## VIII. Open Questions

- **Aluminum branch circuits.** Newer aluminum alloys and listed connectors are reliable in feeders. Whether they will become accepted again for small branch circuits is debated.
- **Harmonic heating.** Many electronic loads put extra current on neutrals and cause heating that the standard tables do not fully cover.
- **Hotter environments.** Rooftop solar and rising temperatures raise the ambient temperature of many raceways, and correction rules keep changing.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz electrician.conductors-and-raceways` to record how you did and schedule reviews.

1. [recall] What colors are reserved for the grounded conductor and for the equipment grounding conductor?
   <details><summary>Answer</summary>

   White or gray for the grounded conductor. Green, green with yellow stripe, or bare for the equipment grounding conductor.
   </details>

2. [apply] What is the largest breaker allowed on 12 AWG copper for a general-purpose circuit?
   <details><summary>Answer</summary>

   20 A (240.4(D)).
   </details>

3. [apply] 8 AWG THHN copper lands on a breaker marked 60 °C only. What is its usable ampacity?
   <details><summary>Answer</summary>

   40 A, the 60 °C column, because the termination limits it.
   </details>

4. [apply] Nine current-carrying 10 AWG THHN conductors share a conduit at 30 °C. What is each one's adjusted ampacity, starting from the 90 °C column?
   <details><summary>Answer</summary>

   40 A × 0.70 = 28 A (still limited to the termination and 240.4(D) values).
   </details>

5. [explain] Why might a 20 A circuit 150 ft long be wired with 10 AWG instead of 12 AWG?
   <details><summary>Answer</summary>

   To keep voltage drop within about 3%. 12 AWG has enough ampacity but too much resistance over that length.
   </details>

6. [misconception] "PVC conduit is a fine grounding path." What is wrong?
   <details><summary>Answer</summary>

   PVC does not conduct. A separate equipment grounding conductor must be installed.
   </details>

7. [apply] A box has one switch fed by one 14/2 cable and leaving with one 14/2 cable, with no clamps. What volume is needed?
   <details><summary>Answer</summary>

   4 conductors × 2.00 = 8.00; grounds 1 × 2.00 = 2.00; switch 2 × 2.00 = 4.00. Total 14.00 cubic inches.
   </details>

---

## Key References

- **NFPA.** *NFPA 70: National Electrical Code*, 2026 edition. National Fire Protection Association, 2025. https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70
- **NCCER.** *Electrical Level 1 and Level 2 Trainee Guides*, 11th ed. Pearson, 2023. https://www.nccer.org/craft-catalog/electrical/
- **Holt, M.** *Understanding the National Electrical Code, Volume 1*, 2026 edition. Mike Holt Enterprises, 2025. https://www.mikeholt.com/
- **CPSC.** *Repairing Aluminum Wiring.* US Consumer Product Safety Commission, Publication 516, 2011. https://www.cpsc.gov/s3fs-public/516.pdf
- **Neher, J. H., and McGrath, M. H.** "The Calculation of the Temperature Rise and Load Capability of Cable Systems." *AIEE Transactions, Part III*, 76, 1957.
- **UL.** *UL 83: Thermoplastic-Insulated Wires and Cables*, and *UL 719: Nonmetallic-Sheathed Cables.* Underwriters Laboratories, 2023.

---

## Glossary

| Term | Definition |
|------|------------|
| **Copper** | The most common conductor metal: good conductor, reliable connections. |
| **Aluminum** | A lighter, cheaper conductor metal that needs larger sizes and rated terminals. |
| **Stranded** | A conductor made of many thin wires twisted together. |
| **AWG** | American Wire Gauge: a smaller number is a larger wire. |
| **kcmil** | Thousands of circular mils, used for sizes above 4/0. |
| **THHN** | A common 90 °C, nylon-jacketed building wire for dry locations. |
| **Temperature rating** | The highest temperature insulation can stand continuously. |
| **Grounded conductor** | The conductor connected to ground at the service, usually the neutral; white or gray. |
| **Equipment grounding conductor** | The green or bare conductor that carries fault current. |
| **Ampacity** | The current a conductor can carry continuously without overheating. |
| **Table 310.16** | The NEC table of ampacities for building wire. |
| **Termination** | Where a conductor connects to a terminal; its rating can limit ampacity. |
| **Adjustment** | Reducing ampacity when more than three current-carrying conductors are together. |
| **Correction** | Reducing ampacity for ambient temperatures above 30 °C. |
| **Current-carrying** | A conductor that carries load current in normal operation. |
| **Voltage drop** | Voltage lost along a conductor because of its resistance. |
| **Circular mils** | A unit of conductor area used in voltage-drop calculations. |
| **NM-B** | Plastic-sheathed cable used in houses. |
| **MC cable** | Metal-clad cable with interlocking armor. |
| **UF** | Underground feeder cable for direct burial and wet locations. |
| **Raceway** | An enclosed channel, such as conduit, that conductors are pulled into. |
| **EMT** | Thin-wall steel tubing, the most common commercial raceway. |
| **PVC** | Rigid plastic conduit; not a grounding path. |
| **Conduit fill** | The share of a raceway's area taken by conductors. |
| **Box fill** | The volume a box needs for its conductors, devices and grounds. |
