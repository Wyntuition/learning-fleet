---
type: concept-primer
title: How Machines Work
status: review
node: technology.how-machines-work
written: 2026-12-13
reviews:
  - date: 2026-12-14
    by: agent:fact-checker
    scope: facts
    notes: "Fact check of the body, quiz answers, references and cards. Checked:
      Lever, gear, hydraulic and Carnot arithmetic, 8 quiz answers, cards. 0
      fixed, 2 left for a person; see reports/fact-check/how-machines-work.md."
---

# How Machines Work

A machine is any device that helps us do work: a bottle opener, a bicycle, a crane, a car engine, a washing machine. All of them follow the same few rules. They cannot create energy; they move it and change its form. They can make a force bigger, but only by moving it a longer distance. And they always lose some energy as heat. Once you understand these rules and a handful of basic parts, such as levers, gears, pistons and motors, most machines become understandable. This primer explains forces and energy in machines, the simple machines, engines and motors, and how machines control themselves.

Sister primers: [Motion, Forces, and Energy](../science/motion-forces-and-energy.md), [How Electricity Reaches You](how-electricity-reaches-you.md), [Thermodynamics and Entropy](../science/thermodynamics-and-entropy.md), [Control Systems](../electrical-engineering/control-systems.md)

---

## I. Forces and Energy

### Work and energy

In physics, **work** is done when a force moves something: work equals force times the distance moved in the direction of the force. Lifting a 10 kg bag 1 metre takes about 100 joules of work. Holding it still, however tiring, does no work in this sense.

**Energy** is the ability to do work, and it is conserved: it cannot be created or destroyed, only changed from one form to another. This is the first rule of every machine. A car engine turns the chemical energy in fuel into motion and heat. A wind turbine turns the motion of air into electricity. No machine gives out more energy than it takes in. Many inventors have claimed perpetual motion machines that run forever with no input; none has ever worked, because they would break this law.

### Power

**Power** is how fast work is done: power equals work divided by time, measured in watts. Lifting the bag in one second takes 100 watts; lifting it in ten seconds takes 10 watts. The total work is the same.

A fit cyclist can produce about 100–200 watts for an hour, and a top racing cyclist about 400. A small car engine produces about 75,000 watts (75 kW, or about 100 horsepower). The unit "horsepower" comes from James Watt, who compared his steam engines with the work of horses, which they replaced. Much of the history of technology is the story of machines providing far more power than human or animal muscles could.

### Friction

**Friction** is the force that resists sliding between surfaces. It turns useful energy into heat: rub your hands together and they get warm. In machines, friction wastes energy and wears parts down. Engineers fight it with smooth surfaces, lubricants such as oil, and bearings, in which balls or rollers let parts roll instead of slide.

But friction is also essential. Without it, tyres could not grip the road, brakes could not stop a car, and you could not walk. Brakes work by deliberately creating friction: they turn the car's kinetic energy into heat in the brake discs. Machines need friction in some places and as little as possible in others.

### Efficiency

**Efficiency** is the share of the energy put into a machine that comes out as useful work. The rest is lost, usually as heat from friction, air resistance or hot exhaust. No real machine is 100% efficient.

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#2563eb"
---
xychart-beta
  title "Typical efficiency (% of input energy turned to useful output)"
  x-axis ["Electric motor", "Large transformer", "Bicycle chain", "Gas power plant", "Petrol car (to wheels)", "Early steam engine"]
  y-axis "Percent" 0 --> 100
  bar [90, 99, 95, 60, 20, 1]
```

Efficiencies vary hugely. A good electric motor turns about 90% of its electrical energy into motion, and a well-oiled bicycle chain about 95%. A petrol car turns only about 16–25% of its fuel's energy into motion of the car; most is lost as heat (US DOE 2024). Newcomen's steam engine of 1712 managed about 1%.

---

## II. Simple Machines

### The six simple machines

Since ancient times, engineers have described six basic devices from which more complex machines are built.

| Simple machine | How it works | Examples |
|---|---|---|
| **Lever** | A bar turning on a fixed point (fulcrum) | Crowbar, see-saw, scissors, bottle opener |
| Wheel and axle | A large wheel fixed to a small axle | Doorknob, steering wheel, screwdriver |
| **Pulley** | A wheel with a rope; several pulleys share the load | Crane, flagpole, window blind |
| **Inclined plane** | A slope; lifting by moving along it | Ramp, road up a mountain |
| **Wedge** | Two slopes back to back; turns a push into a sideways split | Axe, knife, doorstop |
| **Screw** | An inclined plane wrapped around a rod | Screw, bolt, jar lid, car jack |

The Greek mathematician Archimedes worked out the law of the lever in the third century BCE. He is said to have claimed: "Give me a place to stand, and I will move the Earth."

### Trading force for distance

Simple machines do not give you free energy. They let you trade force for distance. The **mechanical advantage** of a machine is how many times it multiplies your force.

Worked example: you use a 2-metre crowbar to lift a 100 kg rock, with the fulcrum 0.2 m from the rock. Your end is 1.8 m from the fulcrum, nine times farther than the rock's end. So you need only about one ninth of the force, about 11 kg worth. But you must push your end nine times farther than the rock rises. A ramp works the same way: pushing a heavy trolley up a long, gentle ramp takes less force than lifting it straight up, but you push it farther. The work done is the same, apart from friction.

### Gears and torque

**Torque** is turning force: how hard a force twists something around an axis. It depends on the force and on how far from the axis it acts, which is why a long spanner loosens a tight nut more easily than a short one.

A **gear** is a toothed wheel. When two gears mesh, they trade speed for torque. If a small gear with 10 teeth drives a large gear with 40 teeth, the large gear turns four times more slowly but with four times the torque. A bicycle uses this: in a low gear, you pedal fast and the wheel turns slowly with high torque, for climbing hills; in a high gear, the wheel turns fast for speed on the flat. Car gearboxes do the same, letting the engine run at its best speed while the car goes slow or fast.

### Hydraulics

**Hydraulic** machines use liquid under **pressure** to multiply force. Blaise Pascal found that pressure applied to a liquid in a closed container spreads equally throughout it. Pressure is force divided by area.

So if you push a small piston with an area of 1 cm², and the liquid pushes on a large piston of 100 cm², the large piston pushes with 100 times the force, though it moves only one hundredth as far. This is how a car jack lifts a car with a small handle, how a car's brakes press the pads with great force from a light push on the pedal, and how diggers and cranes lift heavy loads.

---

## III. Engines and Motors

### Heat engines

A **heat engine** turns heat into motion. It works because heat flows from hot to cold, and some of that flow can be made to push a piston or spin a turbine. All heat engines need a hot source and a cold sink, and all must release some waste heat to the cold side.

The **steam engine** started the industrial age. Thomas Newcomen built the first practical one in 1712 to pump water from mines. James Watt greatly improved it from 1769, mainly by adding a separate condenser so the cylinder did not have to be cooled and reheated each stroke. Steam engines powered factories, ships and railways, and steam turbines still generate most of the world's electricity.

### The four-stroke engine

Most car, motorbike and lawnmower engines are **internal combustion** engines: fuel burns inside the cylinder itself. Most use the **four-stroke** cycle, patented by Nikolaus Otto in 1876.

```mermaid
flowchart LR
  I["1. Intake:<br/>piston moves down,<br/>draws in air and fuel"] --> C["2. Compression:<br/>piston moves up,<br/>squeezes the mixture"]
  C --> P["3. Power:<br/>spark ignites it;<br/>hot gas drives piston down"]
  P --> E["4. Exhaust:<br/>piston moves up,<br/>pushes out burnt gas"]
  E --> I
```

The pistons are connected to a crankshaft, which turns their up-and-down motion into rotation, just as a cyclist's legs turn pedals. Diesel engines work the same way but compress the air so strongly that it gets hot enough to ignite the fuel without a spark, which makes them more efficient.

### Electric motors

An **electric motor** uses magnetism to turn electricity into motion. A current flowing through a coil of wire in a magnetic field feels a force, which makes the coil turn. Motors are generators run in reverse; indeed many machines can work as either.

Electric motors are simple, quiet, powerful and very efficient: large ones turn over 90% of their electrical energy into motion. They are everywhere, from phone vibrators and fans to washing machines, lifts, trains and electric cars. Electric motors use about 45% of all the world's electricity (IEA 2011). An electric car turns roughly 80–90% of the energy from its battery into motion of the car, compared with 16–25% for a petrol car (US DOE 2024).

### Regenerative braking

Normal brakes turn a vehicle's kinetic energy into heat, which is wasted. **Regenerative braking**, used in electric and hybrid cars and many trains, runs the motor as a generator when slowing down. The wheels turn the motor, which makes electricity and charges the battery, and the resistance slows the vehicle.

This recovers a good share of the energy that would otherwise be lost, especially in stop-start city driving. It is one reason electric cars are so much more efficient than petrol cars in towns.

### Moving heat: refrigerators and heat pumps

A **refrigerator** is a heat engine run backwards. Instead of using heat flow to make motion, it uses work to push heat from a cold place to a warmer one. A fluid called a refrigerant is pumped around a loop. It evaporates inside the fridge, absorbing heat, and is then compressed, which heats it, so that it gives off heat through coils at the back.

A **heat pump** does the same for a building: in winter it moves heat from the outside air or ground into the house. Because it moves heat instead of making it, it can deliver three or more units of heat for each unit of electricity it uses. Air conditioners are heat pumps that move heat out of a building.

### The limit on heat engines

How efficient can a heat engine be? In 1824, the French engineer Sadi **Carnot** showed that there is a strict limit, set only by the temperatures of the hot source and cold sink. The maximum efficiency is 1 minus the cold temperature divided by the hot temperature, with both in kelvin.

Worked example: a power plant's steam is at 800 K (527 °C), and it releases heat to a river at 300 K (27 °C). The Carnot limit is 1 − 300/800 = 62.5%. Real plants reach less because of friction and other losses. This is why engineers push for hotter steam and why some waste heat is unavoidable. The sister primer on thermodynamics explains the physics behind this.

---

## IV. Control

### Feedback

Many machines control themselves using **feedback**: they measure what they are doing and adjust. A home thermostat is a simple example. A **sensor** measures the room temperature. A controller compares it with the setting. If the room is too cold, it switches on the heating, through an **actuator**, a part that makes something happen, such as a valve or switch. When the room is warm enough, it switches the heating off.

One of the first feedback devices in industry was James Watt's centrifugal governor (1788). Two spinning balls swung outward as the engine sped up, which partly closed the steam valve and slowed it down. Today, cars, aircraft, factories and phones contain thousands of sensors and computer controllers. Cruise control, anti-lock brakes and autopilots all use feedback.

---

## V. How We Know

- **Physics.** The laws of motion and energy, tested for centuries, predict how machines behave (OpenStax 2022).
- **Measurement.** Engineers test machines on dynamometers and test rigs to measure power, torque and efficiency.
- **Engineering practice.** Generations of design, failure and improvement, from Watt to modern car makers, have refined machines.
- **Standards.** Official test cycles measure vehicle fuel use and emissions, though real-world results often differ.
- **Limits.** Laboratory efficiency figures are often higher than real-world use, where loads, temperatures and maintenance vary.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A lever or pulley gives you extra energy." | It trades force for distance; the work is the same or more. |
| "A perpetual motion machine is just a matter of clever design." | It would break the law of conservation of energy. |
| "Friction is always bad." | Brakes, tyres and walking depend on friction. |
| "Most of a car's fuel energy moves the car." | Only about 16–25% does; most becomes heat. |
| "A heat pump makes heat from electricity like a heater." | It moves heat from outside, giving several units of heat per unit of electricity. |
| "Better engineering could make heat engines 100% efficient." | The Carnot limit means some heat must always be lost. |

---

## VII. Open Questions

- **Electrification.** How fast can transport, heating and industry move from engines to electric motors?
- **Materials.** Can new materials make lighter, stronger and more efficient machines?
- **Robotics.** How soon will robots match human dexterity in everyday tasks?
- **Heavy transport.** What will power ships, aircraft and heavy trucks without fossil fuels?

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz technology.how-machines-work` to record how you did and schedule reviews.

1. [recall] What is work in the physics sense?
   <details><summary>Answer</summary>

   Force times the distance moved in the direction of the force.
   </details>

2. [explain] Why can't a machine give out more energy than it takes in?
   <details><summary>Answer</summary>

   Energy is conserved: it cannot be created, only changed in form. Some is always lost as heat.
   </details>

3. [apply] A crowbar's effort arm is nine times longer than its load arm. What is the trade-off?
   <details><summary>Answer</summary>

   You need about one ninth of the force, but must move your end nine times farther than the load rises.
   </details>

4. [explain] Why does a bicycle's low gear help on hills?
   <details><summary>Answer</summary>

   The gears trade speed for torque: you pedal faster while the wheel turns more slowly with more turning force.
   </details>

5. [recall] What are the four strokes of an internal combustion engine?
   <details><summary>Answer</summary>

   Intake, compression, power and exhaust.
   </details>

6. [explain] Why is an electric car more efficient than a petrol car?
   <details><summary>Answer</summary>

   Electric motors turn about 90% of their energy into motion, and regenerative braking recovers energy. Petrol engines lose most of their fuel energy as heat.
   </details>

7. [apply] A heat engine runs between 600 K and 300 K. What is its maximum efficiency?
   <details><summary>Answer</summary>

   1 − 300/600 = 50% (the Carnot limit).
   </details>

8. [explain] How does a thermostat use feedback?
   <details><summary>Answer</summary>

   A sensor measures temperature, a controller compares it with the setting, and an actuator switches heating on or off to correct the difference.
   </details>

---

## Key References

- **OpenStax.** *College Physics 2e.* Rice University, 2022. https://openstax.org/books/college-physics-2e/pages/1-introduction-to-science-and-the-realm-of-physics-physical-quantities-and-units
- **NGSS Lead States.** *Next Generation Science Standards: HS-PS3 Energy.* 2013. https://www.nextgenscience.org/topic-arrangement/hsenergy
- **Macaulay, D.** *The Way Things Work Now.* Houghton Mifflin Harcourt, 2016.
- **US Department of Energy.** "Where the Energy Goes: Gasoline Vehicles" and "All-Electric Vehicles." fueleconomy.gov, 2024. https://www.fueleconomy.gov/feg/atv.shtml
- **Waide, P., & Brunner, C. U.** *Energy-Efficiency Policy Opportunities for Electric Motor-Driven Systems.* International Energy Agency, 2011. https://www.iea.org/reports/energy-efficiency-policy-opportunities-for-electric-motor-driven-systems
- **Carnot, S.** *Reflections on the Motive Power of Fire.* 1824.
- **Rosen, W.** *The Most Powerful Idea in the World: A Story of Steam, Industry, and Invention.* Random House, 2010.

---

## Glossary

| Term | Definition |
|------|------------|
| **Work** | Force times the distance moved in the direction of the force. |
| **Energy** | The ability to do work; it is conserved. |
| **Power** | The rate of doing work, in watts. |
| **Friction** | The force that resists sliding between surfaces. |
| **Efficiency** | The share of input energy turned into useful output. |
| **Lever** | A bar that turns on a fixed point. |
| **Pulley** | A wheel with a rope used to lift loads. |
| **Inclined plane** | A slope used to raise loads with less force. |
| **Wedge** | Two slopes back to back that split or hold things. |
| **Screw** | An inclined plane wrapped around a rod. |
| **Mechanical advantage** | How many times a machine multiplies the input force. |
| **Torque** | Turning force about an axis. |
| **Gear** | A toothed wheel that transfers rotation and trades speed for torque. |
| **Hydraulic** | Using liquid under pressure to transmit and multiply force. |
| **Heat engine** | A machine that turns heat flow into motion. |
| **Internal combustion** | Burning fuel inside the engine's cylinders. |
| **Four-stroke cycle** | Intake, compression, power and exhaust. |
| **Electric motor** | A machine that turns electricity into motion using magnetism. |
| **Regenerative braking** | Using the motor as a generator to recover energy when slowing. |
| **Heat pump** | A machine that moves heat from a cold place to a warmer one. |
| **Feedback** | Measuring output and adjusting to reach a target. |
| **Sensor** | A device that measures something, such as temperature. |
| **Actuator** | A part that makes something happen, such as a valve or motor. |
