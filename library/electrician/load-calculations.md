---
type: concept-primer
title: Load Calculations
status: review
node: electrician.load-calculations
written: 2026-12-14
reviews:
  - date: 2026-12-14
    by: agent:claude-electrical-factcheck
    scope: facts
    notes: Checked 3 VA per sq ft, 35 percent demand, range Column C, dryer, 75
      percent fixed appliances, optional method 40 percent, EVSE 7200 W, Article
      130 EMS, 310.12 83 percent and all worked math. Fixed NCCER reference to
      Level 3.
  - date: 2026-12-14
    by: agent:claude-electrical-factcheck
    scope: facts
    notes: "Re-check: earlier check missed 2026 NEC changes. Fixed to 2 VA per sq ft
      (120.41; 3 VA only for branch-circuit count, 120.13), optional method
      first 8 kVA (120.82), EVSE at 100 percent nameplate (120.57), recomputed
      all examples and quiz."
---

# Load Calculations

How big should a house's service be: 100 A, 150 A or 200 A? Adding up every appliance's nameplate would give an answer far too large, because a house never runs everything at once. A load calculation uses rules from the code to estimate the realistic largest load, called the demand, and from that the size of the service, the feeders and their conductors. This primer explains why demand factors exist, how loads are added in volt-amperes, the standard method for a dwelling step by step, the simpler optional method, how electric-vehicle chargers and energy management change the answer, and how the result becomes a wire size.

This primer teaches. It does not train or qualify you to do electrical work. It follows the 2026 NEC, which moved load calculations from Article 220 to a new Article 120. Earlier editions use the same methods under Article 220. Always work from the code edition your inspector enforces.

Sister primers: [Wiring a House](residential-wiring.md), [Wires, Cables and Conduit](conductors-and-raceways.md), [Breakers, Fuses, GFCI and AFCI](overcurrent-protection.md), [Commercial and Industrial Wiring](commercial-wiring.md), [Solar, Batteries, EV Chargers and Pools](special-equipment.md)

---

## I. Why Calculate

### Demand, not the sum

A **load calculation** finds the current that a service or feeder must be able to carry. If you added the nameplate of every light, receptacle and appliance in a house, you might get 60 kW or more. But the oven, the dryer, the water heater, the air conditioner and every light are almost never on at the same moment.

The code allows for this with **demand factor** rules: percentages that reduce some loads to what experience shows is realistic (NFPA 70, 2026, Article 120). The result is still conservative. A correctly calculated service rarely runs near its rating, but it never has to carry the full sum either.

### Volt-amperes

Loads are added in **volt-amperes** (VA), voltage times current, rather than watts, because the service and conductors must carry the current whatever the power factor (see [AC Circuits](../electrical-engineering/ac-circuits.md)). For heating loads and most appliances, VA and watts are nearly the same.

The total is turned into amps by dividing by the service voltage. For a 120/240 V single-phase dwelling service:

I = total VA ÷ 240 V

For example, 24,000 VA ÷ 240 V = 100 A.

---

## II. The Standard Method

### Lighting and general receptacles

The standard method starts with three fixed allowances (NFPA 70, 2026, Article 120):

- General lighting and general-use receptacles: **2 VA per square foot** of the dwelling's floor area, measured from the outside dimensions, not counting open porches, garages or unfinished spaces not adaptable for future use. The 2026 NEC lowered this from 3 VA (NEC 120.41). The old 3 VA value is still used, but only to find how many general-purpose branch circuits the house needs (NEC 120.13).
- Each small-appliance circuit (at least two): **1,500 VA**.
- The laundry circuit: 1,500 VA.

Notice that you do not count the general receptacles one by one. The 2 VA per square foot covers them.

### Lighting demand factors

The three allowances above are added, and then reduced by the dwelling lighting demand factors:

- The first 3,000 VA at 100%.
- From 3,001 to 120,000 VA at **35 percent**.
- Above 120,000 VA at 25%.

**Example:** 8,500 VA of lighting and small-appliance load becomes 3,000 + (5,500 × 0.35) = 3,000 + 1,925 = 4,925 VA.

### Appliances

Next come the large appliances:

- **Fixed appliances**: appliances fastened in place, such as a water heater, dishwasher, disposal and built-in microwave, but not the range, dryer, or heating and air conditioning. If there are four or more, they may be counted at 75% of their nameplate total.
- An electric **dryer**: 5,000 W or its nameplate rating, whichever is larger, at 100% for one dryer.
- An electric **range**: a demand table gives reduced values. For one range of 12 kW or less, the demand is 8 kW (Column C of the range demand table).

Motors add 25% of the largest motor's full-load current to the total, because motors draw more when they start. Many simple house calculations include the largest motor (often the air conditioner) this way.

### Heating and cooling

Heating and air conditioning are rarely used at the same time. They are **noncoincident** loads, so the code allows you to count only the larger of the two (NFPA 70, 2026, Article 120). For a house with gas heat and electric air conditioning, the air conditioner is usually the larger electric load. For a house with electric baseboard heat, the heat is usually larger.

### A worked example

A 2,000 square foot house has a 12 kW electric range, a 5 kW dryer, a 4,500 W water heater, a 1,200 W dishwasher, an 800 W disposal, a 1,500 W built-in microwave, gas heat with a 600 VA furnace blower, and a 4,000 VA central air conditioner.

```mermaid
flowchart TD
  A["1. Lighting: 2 VA × 2,000 sq ft<br/>+ 2 small-appliance + laundry<br/>= 8,500 VA"] --> B["2. Lighting demand:<br/>3,000 + 35% of 5,500<br/>= 4,925 VA"]
  B --> C["3. Range 8,000 VA<br/>+ dryer 5,000 VA"]
  C --> D["4. Four fixed appliances:<br/>8,000 × 75% = 6,000 VA"]
  D --> E["5. Larger of heat (600)<br/>or AC (4,000): 4,000 VA"]
  E --> F["6. Total 27,925 VA<br/>÷ 240 V ≈ 116 A"]
```

1. General lighting: 2,000 × 2 = 4,000 VA. Two small-appliance circuits: 3,000 VA. Laundry: 1,500 VA. Total 8,500 VA.
2. Apply demand factors: 3,000 + (5,500 × 0.35) = 4,925 VA.
3. Range: 8,000 VA. Dryer: 5,000 VA.
4. Fixed appliances (water heater, dishwasher, disposal, microwave): 4,500 + 1,200 + 800 + 1,500 = 8,000 VA. Four or more, so 75%: 6,000 VA.
5. Heating (600 VA blower) or cooling (4,000 VA): take the larger, 4,000 VA.
6. Total: 4,925 + 8,000 + 5,000 + 6,000 + 4,000 = 27,925 VA. Current: 27,925 ÷ 240 ≈ 116 A.

The minimum **service size** is the next standard size above 116 A: 125 A. Most electricians would install 150 A or 200 A to leave room for future loads such as an EV charger or a heat pump, but the calculation sets the minimum.

---

## III. The Optional Method

### A simpler calculation for dwellings

For a single dwelling, the code offers an **optional method** that is shorter and often gives a smaller result (NFPA 70, 2026, Article 120):

1. Add the "general loads" at their full value: 2 VA per square foot, 1,500 VA for each small-appliance and laundry circuit, and the nameplate rating of all fixed appliances, the range, the dryer and the water heater.
2. Take the first 8 kVA at 100% and the rest at **40 percent**. (Before 2026 the first 10 kVA was at 100%.)
3. Add heating or air conditioning, using the largest of several choices listed in the code (for central air conditioning, 100% of its rating).

**Worked example:** The same house.

1. General loads: 4,000 + 3,000 + 1,500 + 12,000 (range) + 5,000 (dryer) + 8,000 (fixed appliances) = 33,500 VA.
2. 8,000 + (25,500 × 0.40) = 8,000 + 10,200 = 18,200 VA.
3. Add air conditioning: 18,200 + 4,000 = 22,200 VA.
4. Current: 22,200 ÷ 240 ≈ 93 A. The optional method may be used only for a service of 100 A or more, so the minimum is 100 A.

| Method | Calculated load | Current | Minimum service |
|---|---|---|---|
| Standard | 27,925 VA | 116 A | 125 A |
| Optional | 22,200 VA | 93 A | 100 A |

Both methods are allowed for a single dwelling. The optional method's 40% factor reflects long experience that houses with many electric appliances still use only part of them at once. An inspector may ask which method you used, so show your work.

---

## IV. Modern Loads

### EV chargers, heat pumps and energy management

New loads are changing house calculations:

- An **EV** charger (electric vehicle supply equipment) is counted at 100% of its nameplate rating (NEC 120.57). A 48 A charger at 240 V is 11,520 VA, which can push a 100 A or 150 A service over its limit.
- Heat pumps can replace both a furnace and an air conditioner, often with electric backup heat strips that are a large load.
- An **energy management** system (EMS) can watch the total load and switch off or reduce some loads, such as an EV charger, when the total is high. The 2026 NEC moved these rules into a new Article 130. When an EMS limits a load, the calculation can use the limited value instead of the full nameplate, so an older house may add an EV charger without a service upgrade (NFPA 70, 2026, Article 130).

Utilities and electricians increasingly use a year of metered data instead of a calculation for existing houses: the code allows the maximum demand from 12 months of utility data, under set conditions, as the existing load when adding new loads (NFPA 70, 2026, Article 120).

---

## V. From Load to Wire

### Choosing service conductors

Once the service size is known, the conductors are chosen from their ampacity, with one special allowance for houses. For a 120/240 V dwelling service or main feeder that carries the whole house's load, the conductors may have an ampacity of **83 percent** of the service rating (NEC 310.12). The reason is the same diversity behind demand factors: a house never runs at full service current for long.

**Worked example:** A 200 A dwelling service needs conductors rated at least 200 × 0.83 = 166 A. From the 75 °C column of Table 310.16, 2/0 copper (175 A) or 4/0 aluminum (180 A) is enough. These are the sizes commonly seen on 200 A house services. For a commercial building or a feeder that does not carry the whole house, the 83% rule does not apply.

The neutral can sometimes be smaller than the hots, because 240 V loads such as water heaters use no neutral. The code has a separate method for the neutral load.

---

## VI. How We Know

- **Utility data.** Demand factors come from decades of measured household use. The optional method's 40% factor was set from such data.
- **The code.** Article 120 (Article 220 in earlier editions) and the worked examples in Annex D show each method step by step (NFPA 70, 2026).
- **Field experience.** Few correctly calculated services overload in practice, which supports the methods.
- **Limits.** Demand factors were set before EVs, heat pumps and home batteries were common. Committees keep revising them, and some engineers argue they are too conservative for efficient new houses.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Add up every nameplate to size the service." | Demand factors reduce loads that do not all run at once. |
| "Count every receptacle in the house." | General receptacles are covered by 2 VA per square foot. |
| "Add both the furnace and the air conditioner." | They are noncoincident; count only the larger. |
| "The calculated minimum is the best size." | It is the minimum. Many electricians add room for future loads. |
| "A 200 A service needs 200 A conductors." | For a dwelling service, conductors may be 83% of the rating (166 A). |
| "An EV charger always needs a service upgrade." | An energy management system or real metered data may show there is room. |

---

## VIII. Open Questions

- **Updating demand factors.** The 2026 NEC lowered the lighting load from 3 to 2 VA per square foot, based on a Lawrence Berkeley National Laboratory survey of 896 homes (median about 2.3 W per square foot). Whether the other factors fit homes with EVs, heat pumps and batteries is still debated in each cycle.
- **Load management.** How far energy management systems can safely replace bigger services is new, and inspectors are still learning to review them.
- **Home batteries and solar.** How to count stored energy and on-site generation in a service calculation is still developing.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz electrician.load-calculations` to record how you did and schedule reviews.

1. [explain] Why do load calculations use demand factors instead of adding all nameplates?
   <details><summary>Answer</summary>

   A house never runs all its loads at once. Demand factors reduce some loads to realistic values.
   </details>

2. [apply] A 1,500 square foot house has two small-appliance circuits and a laundry circuit. What is the lighting load after demand factors?
   <details><summary>Answer</summary>

   3,000 + 3,000 + 1,500 = 7,500 VA. Demand: 3,000 + (4,500 × 0.35) = 4,575 VA.
   </details>

3. [recall] How is a single 12 kW range counted in the standard method?
   <details><summary>Answer</summary>

   8 kW (8,000 VA), from Column C of the range demand table.
   </details>

4. [apply] A house has 6,000 VA of electric heat and a 3,500 VA air conditioner. Which do you count?
   <details><summary>Answer</summary>

   Only the larger, 6,000 VA of heat, because they are noncoincident.
   </details>

5. [apply] A calculation gives 34,000 VA at 240 V. What is the minimum service size?
   <details><summary>Answer</summary>

   34,000 ÷ 240 ≈ 142 A, so the next standard size, 150 A.
   </details>

6. [misconception] "A 200 A house service needs conductors rated 200 A." What is wrong?
   <details><summary>Answer</summary>

   For a dwelling service carrying the whole load, conductors may be rated 83% of the service, 166 A (NEC 310.12).
   </details>

7. [explain] How can an energy management system avoid a service upgrade when adding an EV charger?
   <details><summary>Answer</summary>

   It limits the charger (or other loads) when the total is high, so the calculation can use the limited load instead of the full nameplate.
   </details>

---

## Key References

- **NFPA.** *NFPA 70: National Electrical Code*, 2026 edition, Articles 120, 130 and 310, and Annex D. National Fire Protection Association, 2025. https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70
- **Holt, M.** *Understanding the National Electrical Code, Volume 1*, 2026 edition. Mike Holt Enterprises, 2025. https://www.mikeholt.com/
- **NCCER.** *Electrical Level 3 Trainee Guide*, 11th ed., module "Load Calculations – Branch and Feeder Circuits". Pearson, 2023. https://www.nccer.org/craft-catalog/electrical/
- **EC&M.** "Changes to Dwelling Unit Calculations in the 2026 NEC." *EC&M*, 2025. https://www.ecmweb.com/national-electrical-code/article/55371139/changes-to-dwelling-unit-calculations-in-the-2026-nec
- **EC&M.** "Top 25 Changes to the 2026 National Electrical Code." *EC&M*, 2025. https://ecmweb.com/national-electrical-code/article/55330438/top-25-changes-to-the-2026-national-electrical-code
- **Mullin, R. C., and Simmons, P.** *Electrical Wiring Residential*, 21st ed. Cengage, 2024.

---

## Glossary

| Term | Definition |
|------|------------|
| **Load calculation** | A code method to find the current a service or feeder must carry. |
| **Demand factor** | A percentage that reduces a load to its realistic share. |
| **Volt-amperes** | Voltage times current, the unit loads are added in. |
| **2 VA per square foot** | The general lighting and receptacle allowance for dwelling services and feeders (2026 NEC; 3 VA before). |
| **1,500 VA** | The allowance for each small-appliance and laundry circuit. |
| **35 percent** | The demand factor for dwelling lighting load from 3,001 to 120,000 VA. |
| **Fixed appliances** | Appliances fastened in place, at 75% when four or more. |
| **Dryer** | Counted at 5,000 W or its nameplate, whichever is larger. |
| **Range** | Counted from a demand table; 8 kW for one range up to 12 kW. |
| **Noncoincident** | Loads that do not run at the same time, such as heat and air conditioning. |
| **Service size** | The standard ampere rating chosen for a service. |
| **Optional method** | A simpler dwelling method: first 8 kVA at 100%, the rest at 40%. |
| **40 percent** | The optional-method factor for general loads above 8 kVA. |
| **EV** | An electric vehicle charger, counted at 100% of its nameplate rating. |
| **Energy management** | A system that limits loads so the total stays within a set value. |
| **83 percent** | The share of a dwelling service rating that its conductors may have. |
