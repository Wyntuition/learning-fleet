---
type: concept-primer
title: How Electricity Reaches You
status: review
node: technology.how-electricity-reaches-you
written: 2026-12-13
reviews:
  - date: 2026-12-14
    by: agent:fact-checker
    scope: facts
    notes: "Fact check of the body, quiz answers, references and cards. Checked: kWh
      and kettle arithmetic, numbers, 8 quiz answers, cards. 2 fixed, 0 left for
      a person; see reports/fact-check/how-electricity-reaches-you.md."
---

# How Electricity Reaches You

Flip a switch and a light comes on, instantly. Behind that simple act is one of the largest machines ever built: a grid of power stations, wind farms, solar panels, high-voltage lines, substations and wires that must match supply and demand every second of every day. Electricity powers homes, hospitals, factories and the internet, and its share of total energy use is growing as cars and heating switch to electric. This primer explains what electricity is, how it is made, how the grid carries it to you, how it is used safely at home, and how to read your bill.

Sister primers: [Electromagnetism and Light](../science/electromagnetism-and-light.md), [How Machines Work](how-machines-work.md), [Climate Science](../science/climate.md), [How Computers and the Internet Work](how-computers-work.md), [DC Circuits](../electrical-engineering/dc-circuits.md), [Electrical Safety](../electrician/electrical-safety.md), [AC Circuits](../electrical-engineering/ac-circuits.md), [Power Systems and Grids](../electrical-engineering/power-systems.md)

---

## I. What Electricity Is

### Current, voltage and resistance

Electricity is the flow of electric charge, usually carried by electrons moving through a metal wire. Three quantities describe it. **Current** is the rate at which charge flows, measured in amperes (amps). **Voltage** is the "push" that drives the current, measured in volts. **Resistance** is how much a material opposes the flow, measured in ohms.

A useful picture is water in a pipe. Voltage is like water pressure, current is like the flow rate, and resistance is like a narrow section of pipe. They are linked by Ohm's law: current equals voltage divided by resistance. Metals such as copper have low resistance and make good wires; rubber and plastic have very high resistance and are used as insulation. Household voltage is about 230 V in Europe and most of the world, and about 120 V in North America.

### Power and energy

**Power** is the rate at which energy is used, measured in watts (W). A **watt** is one joule per second. Electrical power equals voltage times current: a kettle drawing 13 amps at 230 volts uses about 3,000 watts, or 3 kilowatts (kW). An LED light bulb uses about 10 watts.

Energy is power multiplied by time. Electricity companies measure it in a **kilowatt-hour** (kWh): the energy used by a 1 kW device running for one hour. The 3 kW kettle uses 1 kWh in 20 minutes; the 10 W LED bulb takes 100 hours to use the same amount. This difference, between power (how fast) and energy (how much in total), is the key to understanding what you pay for.

---

## II. Making Electricity

### Generators

Almost all electricity is made by a **generator**. In 1831, Michael Faraday discovered that moving a magnet near a coil of wire, or a coil near a magnet, makes a current flow in the wire. This is electromagnetic **induction**. A generator uses it on a large scale: a spinning shaft turns magnets inside coils of copper wire, and electricity flows out.

The question for any power station is what spins the shaft. A bicycle dynamo uses your legs. A power station uses steam, falling water or wind. The only common exception is solar panels, which make electricity directly from light, with no moving parts.

### Turbines and waste heat

A **turbine** is a wheel with blades that a moving fluid pushes around. In thermal power stations, fuel heats water into high-pressure steam that spins a steam turbine connected to a generator. The heat can come from burning coal, gas, oil or biomass, or from nuclear fission. Hydroelectric plants use falling water, and wind turbines use the wind directly.

Thermal power stations waste much of their fuel's energy as heat. A typical coal plant turns only about 33–40% of the fuel's energy into electricity; the rest leaves through cooling towers and chimneys. Modern combined-cycle gas plants, which use the hot exhaust from a gas turbine to make steam for a second turbine, reach about 60% **efficiency** (US EIA 2024). This is a law of physics, not poor engineering: turning heat into work always wastes some heat.

### Solar power

**Solar** photovoltaic (PV) panels are made of thin layers of silicon. When light strikes them, it knocks electrons free and creates a voltage, so current flows. Panels produce direct current, which an inverter converts to the alternating current used on the grid.

Solar has become cheap very fast. The cost of electricity from large solar farms fell by about 90% between 2010 and 2023 (IRENA 2024). Solar now provides the cheapest new electricity in many places. Its main limit is that it produces nothing at night and less in winter and cloudy weather.

### The world's electricity mix

The **electricity mix** is the share of electricity from each source. It differs greatly between countries: Norway gets almost all its electricity from hydro, France mostly from nuclear, and Poland and India mostly from coal.

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#2563eb"
---
xychart-beta
  title "World electricity by source, 2023 (% of total)"
  x-axis ["Coal", "Gas", "Hydro", "Nuclear", "Wind", "Solar", "Other"]
  y-axis "Percent" 0 --> 40
  bar [35.5, 22.5, 14.3, 9.1, 7.8, 5.5, 5.3]
```

Worldwide in 2023, fossil fuels still made about 61% of electricity, and coal was the largest single source. But wind and solar are growing fast, and together with hydro and other renewables they made about 30% (Ember 2024). Because electricity from fossil fuels is a major source of carbon dioxide, how the mix changes is central to climate policy.

### Capacity factor

A power station's capacity is the most power it can produce. But no plant produces its maximum all the time. The **capacity factor** is the energy a plant actually produces in a year, divided by what it would produce running at full power all year.

In the US in 2023, nuclear plants had a capacity factor of about 93%, because they run almost constantly. Wind farms had about 34% and solar farms about 23%, because the wind and sun vary (US EIA 2024). So 1 gigawatt of solar capacity produces much less energy in a year than 1 gigawatt of nuclear. Comparing sources by capacity alone is misleading.

---

## III. The Grid

### From power station to plug

The **grid** is the network that carries electricity from where it is made to where it is used.

```mermaid
flowchart LR
  G["Power station<br/>(about 10–25 kV)"] --> SU["Step-up transformer<br/>(to 100–765 kV)"]
  SU --> T["Transmission lines:<br/>high voltage,<br/>long distance"]
  T --> SS["Substation:<br/>step-down transformer"]
  SS --> D["Distribution lines<br/>(about 10–35 kV)"]
  D --> LT["Local transformer<br/>(to 230 V or 120 V)"]
  LT --> H["Your home"]
```

**Transmission** lines carry power over long distances at very high voltages. Why so high? The energy lost as heat in a wire depends on the square of the current. For the same power, raising the voltage lowers the current, which cuts losses sharply. A **transformer** changes the voltage: step-up transformers raise it at the power station, and step-down transformers lower it in stages. The final, low-voltage part of the network is called **distribution**. Even so, about 5% of electricity is lost between power station and customer in the US (US EIA 2024).

### Alternating current

The grid uses **alternating current** (AC): the current reverses direction many times a second, 50 times in Europe and most of the world and 60 times in North America and some other countries. Batteries and solar panels produce direct current (DC), which flows one way.

In the 1880s, Thomas Edison promoted DC and George Westinghouse, using Nikola Tesla's inventions, promoted AC. AC won mainly because transformers work only with AC, which made it easy to step voltages up for transmission and down for homes. Today, modern electronics make high-voltage DC practical too, and it is used for some very long lines and undersea cables. Your phone charger converts AC from the wall back into DC.

### Balancing supply and demand

Electricity is hard to store in large amounts, so the grid must produce exactly as much as people use, every second. When you switch on a kettle, a power station somewhere must produce slightly more.

Grid operators watch the grid's **frequency** to see the **balance**. If demand rises above supply, generators slow down slightly and the frequency drops below 50 (or 60) hertz. If supply exceeds demand, it rises. Operators respond in seconds by changing output at flexible plants, such as gas turbines, hydro and batteries, and they forecast demand hours and days ahead: higher on cold evenings, lower at night.

### Storage

Wind and solar vary with the weather and time of day, so grids with a lot of them need flexibility. **Storage** helps by saving electricity when there is plenty and releasing it when it is needed.

The oldest large-scale method is pumped hydro: water is pumped uphill to a reservoir when power is cheap and released through turbines when it is needed. It still provides most of the world's stored energy capacity. Lithium-ion **batteries**, the same technology as in phones and electric cars, have become much cheaper and are now being installed on grids very quickly. Most batteries store energy for a few hours, which helps shift solar power into the evening. Storing energy for weeks or seasons remains difficult and expensive.

### Blackouts

A **blackout** is a loss of power over a wide area. Small faults, such as a tree falling on a line, are common and are usually isolated by protective switches. Large blackouts happen when a fault spreads: one line trips, its load shifts to others, they overload and trip too, and generators disconnect to protect themselves.

In 2003, a blackout spread across the north-eastern US and Ontario and cut power to about 50 million people, starting with overloaded lines touching trees in Ohio. In April 2025, a blackout cut power to almost all of Spain and Portugal for many hours. Restarting a grid after a total blackout is slow, because power stations need power to start, and the grid must be rebuilt piece by piece.

---

## IV. Electricity at Home

### Circuits, fuses and breakers

Inside a home, electricity flows from the meter to a consumer unit (fuse box or breaker panel), and from there through several circuits to sockets and lights. Each circuit has a protective device. A **fuse** contains a thin wire that melts if too much current flows. A **circuit breaker** is a switch that trips automatically on overload and can be reset.

These devices protect the wiring, not mainly people: too much current overheats wires and can start fires. Plugging many high-power devices, such as heaters and kettles, into one socket through extension leads is a common cause of overheating. Sockets, switches and wiring should be installed and repaired by qualified electricians.

### Shock and earthing

Your body conducts electricity. An electric **shock** happens when current passes through it. A current of about 10 milliamps (thousandths of an amp) through the hand can make muscles grip so you cannot let go; about 100 milliamps through the chest can stop the heart's normal rhythm (OpenStax 2022). Water lowers the skin's resistance, which is why electricity and wet hands, baths and outdoor sockets are dangerous.

Several safety systems protect people. **Earth** (ground) wires connect metal cases of appliances to the ground, so a fault sends current safely away and trips the breaker. Residual current devices (RCDs, also called GFCIs) compare the current going out and coming back; if they differ by a few milliamps, some current is leaking, possibly through a person, and the device cuts the power in a fraction of a second.

### Reading your bill

Your electricity **bill** charges mainly for energy in kilowatt-hours, often plus a fixed daily charge. To estimate what a device costs to run, multiply its power in kilowatts by hours of use, then by the price per kWh.

| Device | Typical power | Typical use | Energy |
|---|---|---|---|
| LED bulb | 10 W | 5 hours a day | 0.05 kWh a day |
| Phone charging | 10 W | 2 hours a day | 0.02 kWh a day |
| Fridge-freezer | about 40 W average | always on | about 1 kWh a day |
| Kettle | 3,000 W | 10 minutes a day | 0.5 kWh a day |
| Electric oven | 2,000–3,000 W | 1 hour | 2–3 kWh |
| Electric heater | 2,000 W | 5 hours a day | 10 kWh a day |
| Electric car | 7,000 W home charger | 30 km of driving | about 5 kWh |

Heating, hot water, cooking and cars use the most. Lights and phones use little. Devices that make heat directly use a lot of power. Heat pumps, which move heat instead of making it, can provide three or more units of heat for each unit of electricity they use.

---

## V. How We Know

- **Physics.** The laws of electricity and magnetism, from Ohm, Faraday and Maxwell, have been tested for nearly two centuries and underpin every part of the grid.
- **Metering.** Every power station and customer meter records energy, so national statistics on generation and use are detailed (US EIA; Ember 2024).
- **Grid monitoring.** Operators measure frequency, voltage and flows across the network in real time.
- **Incident reports.** Investigations after major blackouts, such as the 2003 North American blackout, explain how failures spread.
- **Limits.** Future costs and the best mix of sources depend on technology and policy choices that are still uncertain.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Electricity flows from the power station to my home like water in a pipe, using up electrons." | Electrons mostly jiggle back and forth (in AC); energy is carried by the electromagnetic field, and charge is not used up. |
| "High voltage alone is what kills." | Current through the body does the harm; voltage matters because it drives current. |
| "Power and energy are the same thing." | Power (watts) is a rate; energy (kWh) is power times time. Bills charge for energy. |
| "Fuses and breakers protect people from shock." | They mainly protect wiring from fire; RCDs protect people. |
| "A 1 GW solar farm produces as much as a 1 GW nuclear plant." | Capacity factors differ: the solar farm produces about a quarter as much energy. |
| "Power stations turn all their fuel into electricity." | Thermal plants waste 40–67% as heat. |

---

## VII. Open Questions

- **Clean grids.** What mix of wind, solar, storage, nuclear and other sources can supply reliable, affordable, low-carbon electricity?
- **Long-term storage.** How can energy be stored cheaply for days or seasons?
- **Grid expansion.** How fast can new transmission lines be built, given planning and local opposition?
- **Demand.** How much will electric cars, heat pumps and data centres raise electricity demand?

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz technology.how-electricity-reaches-you` to record how you did and schedule reviews.

1. [recall] What are current, voltage and resistance?
   <details><summary>Answer</summary>

   Current is the flow of charge (amps), voltage is the push that drives it (volts), and resistance opposes it (ohms).
   </details>

2. [apply] A 2 kW heater runs for 3 hours. How much energy does it use?
   <details><summary>Answer</summary>

   6 kWh (2 kW × 3 hours).
   </details>

3. [explain] How does a generator make electricity?
   <details><summary>Answer</summary>

   A spinning shaft moves magnets past coils of wire (or coils past magnets), which induces a current by electromagnetic induction.
   </details>

4. [explain] Why is electricity transmitted at very high voltage?
   <details><summary>Answer</summary>

   For the same power, higher voltage means lower current, and heat losses depend on the square of the current, so losses fall sharply.
   </details>

5. [explain] Why did AC win over DC for the grid?
   <details><summary>Answer</summary>

   Transformers work only with AC, so it was easy to raise voltage for transmission and lower it for homes.
   </details>

6. [explain] What does a fall in grid frequency tell operators?
   <details><summary>Answer</summary>

   Demand is greater than supply, so they must raise output quickly.
   </details>

7. [misconception] "A 1 GW solar farm produces as much energy as a 1 GW nuclear plant." What is wrong?
   <details><summary>Answer</summary>

   Capacity factors differ: solar about 23%, nuclear about 93%, so the solar farm produces about a quarter as much energy.
   </details>

8. [recall] What does an RCD do?
   <details><summary>Answer</summary>

   It compares current going out and coming back, and cuts power in a fraction of a second if some is leaking, possibly through a person.
   </details>

---

## Key References

- **OpenStax.** *College Physics 2e*, chapters 20–23. Rice University, 2022. https://openstax.org/books/college-physics-2e/pages/20-introduction-to-electric-current-resistance-and-ohms-law
- **US Energy Information Administration.** *Electricity Explained.* 2024. https://www.eia.gov/energyexplained/electricity/
- **US Energy Information Administration.** *Electric Power Annual 2023.* 2024. https://www.eia.gov/electricity/annual/
- **Ember.** *Global Electricity Review 2024.* 2024. https://ember-energy.org/latest-insights/global-electricity-review-2024/
- **IRENA.** *Renewable Power Generation Costs in 2023.* International Renewable Energy Agency, 2024. https://www.irena.org/Publications/2024/Sep/Renewable-Power-Generation-Costs-in-2023
- **US-Canada Power System Outage Task Force.** *Final Report on the August 14, 2003 Blackout in the United States and Canada.* 2004. https://www.energy.gov/oe/articles/blackout-2003-final-report-august-14-2003-blackout-united-states-and-canada-causes-and
- **International Energy Agency.** *Electricity 2024: Analysis and Forecast to 2026.* IEA, 2024. https://www.iea.org/reports/electricity-2024
- **MacKay, D. J. C.** *Sustainable Energy — Without the Hot Air.* UIT Cambridge, 2009. https://www.withouthotair.com/

---

## Glossary

| Term | Definition |
|------|------------|
| **Current** | The rate of flow of electric charge, in amps. |
| **Voltage** | The push that drives current, in volts. |
| **Resistance** | Opposition to current, in ohms. |
| **Watt** | A unit of power: one joule per second. |
| **Kilowatt-hour** | The energy used by a 1 kW device in one hour. |
| **Generator** | A machine that turns motion into electricity. |
| **Induction** | Making a current by moving a magnet and a coil relative to each other. |
| **Turbine** | A bladed wheel turned by a moving fluid such as steam, water or wind. |
| **Efficiency** | The share of input energy turned into useful output. |
| **Solar panel** | A device that turns light directly into electricity. |
| **Electricity mix** | The share of electricity from each source. |
| **Capacity factor** | Actual yearly output divided by output at full power all year. |
| **Transmission** | Carrying electricity long distances at high voltage. |
| **Transformer** | A device that raises or lowers AC voltage. |
| **Distribution** | The local, lower-voltage part of the grid. |
| **Alternating current** | Current that reverses direction many times a second. |
| **Frequency** | How many times a second AC reverses; shows the grid's balance. |
| **Storage** | Saving electricity for later, as in pumped hydro or batteries. |
| **Blackout** | A loss of power over a wide area. |
| **Fuse** | A thin wire that melts to cut off too much current. |
| **Circuit breaker** | A switch that trips automatically on overload. |
| **Earth** | A wire that safely carries fault current to the ground. |
| **Shock** | Harm caused by current passing through the body. |
