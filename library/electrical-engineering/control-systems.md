---
type: concept-primer
title: Control Systems
status: review
node: electrical-engineering.control-systems
written: 2026-12-14
reviews:
  - date: 2026-12-14
    by: agent:claude-electrical-factcheck
    scope: facts
    notes: Checked Watt 1788, Maxwell 1868, Ziegler-Nichols 1942 rules, margins,
      first-order math. No errors.
---

# Control Systems

A thermostat holds a room at 21 °C. Cruise control holds a car at 100 km/h up and down hills. A drone hovers still in the wind, and a hard drive's head follows a track narrower than a bacterium. All of these use the same idea: measure what is happening, compare it with what you want, and act on the difference. That idea is feedback, and control engineering is the study of how to use it well.

Feedback is powerful, but it can go wrong. Too little and the system is slow and inaccurate; too much and it overshoots, oscillates or even becomes unstable. This primer explains feedback loops, simple models of the systems being controlled, the step response, the PID controller that runs most of the world's control loops, how to tune it, why feedback can become unstable, and what lies beyond PID. It builds on [Signals and Systems](signals-and-systems.md), but the main ideas need only algebra.

Sister primers: [Signals and Systems](signals-and-systems.md), [Amplifiers and Op-Amps](analog-electronics.md), [Microcontrollers and Embedded Systems](microcontrollers.md), [Power Systems and Grids](power-systems.md), [How Machines Work](../technology/how-machines-work.md)

---

## I. Feedback

### Open loop and closed loop

There are two ways to control something.

In **open-loop** control, the controller acts without checking the result. A toaster runs for a set time; a washing machine's timer moves from step to step. Open loop is simple and cheap, but it cannot correct for surprises: thicker bread, a colder kitchen.

In **closed-loop** control, the controller measures the result and corrects it. This is **feedback**:

```mermaid
flowchart TD
  R["Setpoint<br/>(what you want)"] --> E["Compare: error =<br/>setpoint − measured"]
  E --> C["Controller"]
  C --> A["Actuator<br/>(heater, motor, valve)"]
  A --> P["Plant (room, car, drone)<br/>pushed by disturbances"]
  P --> S["Sensor"]
  S -->|"measured value"| E
```

Feedback has three big benefits: it corrects for disturbances, it makes the system less sensitive to changes in the plant (a heavier car, an older heater), and it can make a slow or even unstable system fast and stable. Its costs are that it needs a sensor, it can add sensor noise, and badly designed it can cause oscillation.

### The parts of a loop

Every feedback loop has the same parts:

- The **setpoint** (or reference) is the value you want: 21 °C, 100 km/h.
- The **sensor** measures the actual output: a thermometer, a speed sensor.
- The **error** is the setpoint minus the measured value.
- The controller decides what to do from the error.
- The **actuator** carries out the action: a heater, a throttle, a motor.
- The **plant** is the thing being controlled: the room, the car, the drone.

James Watt's centrifugal governor (1788) was an early example: spinning weights rose as a steam engine sped up and closed its steam valve. In 1868, James Clerk Maxwell's paper "On Governors" explained mathematically why some governors oscillated, starting control theory.

### On-off control

The simplest controller turns the actuator fully on or fully off. A home thermostat does this: heat on when the room is cold, off when it is warm.

If it switched exactly at 21 °C, it would turn on and off every few seconds. So it has **hysteresis**: on below 20.5 °C, off above 21.5 °C, for example. The temperature then swings slowly between the two. **On-off** control is cheap and good enough for heating, refrigerators and water tanks, but it always oscillates around the setpoint, and it cannot hold a car's speed or a drone's position smoothly.

---

## II. Models

### Models and the time constant

To design a controller, engineers need a **model** of the plant: how its output responds to its input. Many plants are close to **first-order**: when you change the input, the output moves toward a new value quickly at first, then more and more slowly. A room heating up, a capacitor charging and a car accelerating against drag all behave this way.

A first-order system is described by its gain and its **time constant**, τ (tau). After one time constant, the output has covered 63% of the way to its final value; after five, more than 99%.

**Worked example.** A room's temperature responds to its heater with a time constant of 20 minutes. Turn the heater up so the room will settle 5 °C warmer. After 20 minutes it is about 3.2 °C warmer (63%); after 100 minutes it is almost all the way there.

Other plants are second-order, like a mass on a spring, and can oscillate on their own. Models come from physics, or from experiments: give the plant a step input and record the response.

### The step response

Engineers judge a control loop by its **step response**: how the output follows a sudden change in setpoint.

```mermaid
---
config:
  xyChart:
    width: 340
    height: 300
  themeVariables:
    xyChart:
      plotColorPalette: "#2563eb, #9ca3af"
---
xychart-beta
  title "Step response, 25% overshoot"
  x-axis "Time" ["0", "1", "2", "3", "3.4", "4", "5", "6", "8", "10"]
  y-axis "Output" 0 --> 1.4
  line [0, 0.36, 0.93, 1.23, 1.25, 1.22, 1.08, 0.96, 0.96, 1.02]
  line [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
```

The blue line is the output, and the gray line is the setpoint. Four numbers describe it:

- **Rise time:** how fast the output first gets near the setpoint (often from 10% to 90%).
- **Overshoot:** how far it goes past the setpoint, as a percentage. Here it is about 25%.
- **Settling time:** how long until it stays within a small band, often 2%, of the setpoint.
- Steady-state error: the gap that remains after it settles.

These trade against each other. A faster rise usually means more overshoot. A good design meets the needs of the job: an elevator should not overshoot a floor, while a little overshoot is fine for a room's temperature.

---

## III. PID Control

### Proportional control

A **proportional** controller acts in proportion to the error:

output = K_p × error

A larger error gives a stronger action. Turning the gain K_p up makes the response faster, but too high a gain causes overshoot and oscillation.

Proportional control alone usually leaves a **steady-state error**. Think of cruise control on a level road. To hold 100 km/h against drag, the engine needs some throttle. A proportional controller gives throttle only when there is an error, so the car settles at a speed a little below 100 km/h, where the small error gives just enough throttle. A higher gain makes the gap smaller, but never zero.

### Integral action

The **integral** term adds up the error over time:

output = K_p × error + K_i × (sum of error over time)

As long as any error remains, the sum keeps growing and pushes the actuator harder. The output only stops changing when the error is zero. So integral action removes the steady-state error: the cruise control settles at exactly 100 km/h.

Integral action has a well-known problem. If the actuator is at its limit, such as full throttle up a steep hill, the error persists and the integral keeps growing, far beyond what is useful. When the hill ends, the huge stored integral keeps the throttle open and the car overshoots badly. This is integrator **windup**. Real controllers stop the integral from growing while the actuator is at its limit (anti-windup).

### Derivative action

The **derivative** term acts on how fast the error is changing:

output = ... + K_d × (rate of change of error)

If the output is rushing toward the setpoint, the error is falling fast, and the derivative term eases off before it arrives. It works like a shock absorber, adding **damping**, and it reduces overshoot.

The derivative term amplifies noise, because noise changes quickly. Most practical controllers filter the derivative, and many use little or none of it. Temperature and flow loops are often PI controllers; motion control often uses full PID.

### PID and tuning

Put the three terms together and you have a **PID** controller (proportional-integral-derivative). Surveys find that the large majority of industrial control loops are PID, most of them PI (Åström and Murray 2021). PID runs in factory process controllers, drones, motor drives, ovens and car engines.

**Tuning** means choosing K_p, K_i and K_d. Common methods:

- **By hand.** Start with only P, raise it until the response is fast with some overshoot, then add I to remove the steady-state error, then a little D to reduce overshoot.
- **Ziegler-Nichols.** In 1942, John Ziegler and Nathaniel Nichols published rules. Turn off I and D, raise K_p until the loop oscillates steadily. Call that gain K_u and the period T_u. Then set K_p = 0.6 K_u, the integral time to T_u ÷ 2 and the derivative time to T_u ÷ 8. These settings are aggressive and usually need softening, but they give a quick starting point.
- **From a model.** Fit a model from a step test, then compute the gains, or let the controller's auto-tune feature do this.

In a microcontroller, PID runs as code at a fixed sample time, for example every millisecond: read the sensor, compute the error, update the sum and the difference, write the output (see [Microcontrollers and Embedded Systems](microcontrollers.md)).

---

## IV. Stability

### When feedback goes wrong

A loop is stable if, after a disturbance, it settles back. It is unstable if its oscillations grow until something limits them. The squeal of a microphone held near its speaker is an unstable loop.

**Stability** is lost when the correction arrives at the wrong time. Every loop has some **delay**: the time for heat to spread through a room, for a sensor to respond, or for a digital controller to compute. If the correction is delayed by half a cycle of some oscillation, it pushes the wrong way and feeds the oscillation instead of damping it. With enough gain at that frequency, the oscillation grows.

In the language of [Signals and Systems](signals-and-systems.md), the closed-loop system is stable if all its poles are in the left half of the complex plane. Engineers also use two safety margins, measured from the loop's frequency response:

- **Gain margin:** how much the loop gain could rise, at the frequency where the loop's phase shift reaches 180°, before the loop becomes unstable. A common target is at least 6 dB (a factor of 2).
- **Phase margin:** how much extra delay, as phase, the loop could take at the frequency where its gain is 1. A common target is 45° to 60°.

Margins protect against model errors. A loop designed with no margin may be stable on paper and unstable in the real world, where the plant differs a little from the model. This is why Harry Nyquist's 1932 stability criterion and Hendrik Bode's frequency methods, both from Bell Labs work on feedback amplifiers, are still taught today.

Engineers read these margins from a **Bode plot**: two graphs of the loop's frequency response against frequency on a log scale, one of gain in decibels and one of phase in degrees. The phase margin is read where the gain curve crosses 0 dB, and the gain margin where the phase curve crosses −180°. Another classic tool, the root locus, plots how the closed-loop poles move as the gain is raised, which shows the gain at which the loop becomes unstable.

---

## V. Beyond PID

### Disturbances, feedforward and modern control

A **disturbance** is anything outside the controller's command that pushes the output away: wind on a drone, a hill for a car, a door opened in a cold store. Feedback corrects disturbances, but only after they have caused an error.

If a disturbance can be measured, **feedforward** acts on it before it causes an error. A cruise control that reads the road's slope from a map can open the throttle as the hill begins. Feedforward from the setpoint helps too: a robot arm controller can compute the torque a planned motion needs and add it, leaving feedback to correct only the small errors. Good designs combine feedforward for speed with feedback for accuracy.

Many systems need more than one PID loop:

- **Cascade control** puts one loop inside another: an outer position loop sets the speed setpoint for an inner speed loop, which sets the current for an innermost current loop. Motor drives work this way.
- **State-space** methods describe a system by all its internal variables at once, and design controllers for systems with many inputs and outputs, such as aircraft. They guided the Apollo spacecraft.
- **Model predictive control** (MPC) uses a model to predict the future over a short horizon, picks the best sequence of actions within the limits of the actuators, applies the first action, and repeats. It began in oil refineries and chemical plants and now also controls cars, buildings and power converters.

---

## VI. How We Know

- **Mathematics.** Stability criteria (Maxwell 1868, Routh, Hurwitz, Nyquist 1932) are proven results. They say exactly when a linear model is stable.
- **Experiment.** Step tests and frequency response measurements on real plants check models and controllers before they are used.
- **Simulation.** Engineers simulate the plant and controller, including limits and noise, before trying them on expensive or dangerous equipment.
- **Field experience.** Decades of industrial use show which designs work. Surveys find that many real loops are badly tuned, which shows the gap between theory and practice.
- **Limits.** Real plants are nonlinear, change over time and have limits. Linear theory with margins works well, but some systems need nonlinear or adaptive methods.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "More gain always gives better control." | Too much gain causes overshoot, oscillation and instability. |
| "A proportional controller reaches the setpoint exactly." | It usually leaves a steady-state error; integral action removes it. |
| "Derivative action makes any loop better." | It amplifies noise; many loops use little or none. |
| "Feedback can fix any problem." | It acts only after an error appears, and delay limits how fast it can be. |
| "A stable model means a stable real system." | Without margins, small model errors can make the real loop unstable. |
| "Control is only for engineers' machines." | Feedback also runs the body (temperature, blood sugar), ecosystems and economies. |

---

## VIII. Open Questions

- **Learning control.** Reinforcement learning can teach robots to walk and fly, but it is hard to prove such controllers are safe. Combining learning with guarantees is an active research area.
- **Large networks.** Controlling power grids, traffic and supply chains with millions of interacting parts is far harder than controlling one machine.
- **Human-machine control.** As cars and aircraft automate, how to share control safely between people and automation is still debated.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz electrical-engineering.control-systems` to record how you did and schedule reviews.

1. [recall] What is the difference between open-loop and closed-loop control?
   <details><summary>Answer</summary>

   Open loop acts without measuring the result; closed loop measures the output and corrects using the error.
   </details>

2. [explain] Why does a thermostat use hysteresis?
   <details><summary>Answer</summary>

   Without it, the heater would switch on and off every few seconds near the setpoint. Two thresholds make it switch less often.
   </details>

3. [apply] A first-order system has a time constant of 4 s. How long until it is more than 99% of the way to its new value?
   <details><summary>Answer</summary>

   About five time constants, 20 s.
   </details>

4. [explain] Why does a proportional-only cruise control settle below the setpoint?
   <details><summary>Answer</summary>

   The engine needs throttle to hold speed against drag, and a P controller gives throttle only when there is an error, so some error remains.
   </details>

5. [explain] What is integrator windup, and when does it happen?
   <details><summary>Answer</summary>

   When the actuator is at its limit, the error persists and the integral grows far too large, causing a big overshoot when the limit ends.
   </details>

6. [apply] In a Ziegler-Nichols test, the loop oscillates steadily at K_u = 5 with a period of 2 s. What K_p and integral time do the rules give?
   <details><summary>Answer</summary>

   K_p = 0.6 × 5 = 3; integral time = 2 ÷ 2 = 1 s (derivative time 2 ÷ 8 = 0.25 s).
   </details>

7. [explain] How can delay make a feedback loop unstable?
   <details><summary>Answer</summary>

   A delayed correction can arrive half a cycle late and push in the same direction as the oscillation, so with enough gain it grows.
   </details>

8. [explain] What does feedforward add to feedback?
   <details><summary>Answer</summary>

   It acts on a measured disturbance or a planned setpoint change before an error appears, so the loop responds faster.
   </details>

---

## Key References

- **Åström, K. J., and Murray, R. M.** *Feedback Systems: An Introduction for Scientists and Engineers*, 2nd ed. Princeton University Press, 2021. https://fbswiki.org/
- **Franklin, G. F., Powell, J. D., and Emami-Naeini, A.** *Feedback Control of Dynamic Systems*, 8th ed. Pearson, 2019.
- **Ogata, K.** *Modern Control Engineering*, 5th ed. Pearson, 2010.
- **Ziegler, J. G., and Nichols, N. B.** "Optimum Settings for Automatic Controllers." *Transactions of the ASME* 64 (1942): 759-768.
- **Maxwell, J. C.** "On Governors." *Proceedings of the Royal Society of London* 16 (1868): 270-283.

---

## Glossary

| Term | Definition |
|------|------------|
| **Open-loop** | Control that acts without measuring the result. |
| **Closed-loop** | Control that measures the output and corrects it. |
| **Feedback** | Using the measured output to adjust the input. |
| **Setpoint** | The value the controller tries to hold. |
| **Error** | Setpoint minus measured value. |
| **Hysteresis** | Separate on and off thresholds that prevent rapid switching. |
| **Model** | A description of how a plant's output responds to its input. |
| **First-order** | A system that moves toward a new value with one time constant. |
| **Time constant** | The time to reach 63% of a first-order system's change. |
| **Step response** | How the output follows a sudden change in setpoint. |
| **Overshoot** | How far the output passes the setpoint, as a percentage. |
| **Proportional** | Control action proportional to the error. |
| **Steady-state error** | The error that remains after the response settles. |
| **Integral** | Control action from the accumulated error over time. |
| **Windup** | Excess integral build-up while the actuator is at its limit. |
| **Derivative** | Control action from the rate of change of the error. |
| **PID** | A controller with proportional, integral and derivative terms. |
| **Tuning** | Choosing a controller's gains. |
| **Ziegler-Nichols** | A 1942 tuning method based on the gain and period of a steady oscillation. |
| **Stability** | Settling back after a disturbance instead of oscillating more and more. |
| **Gain margin** | How much loop gain could rise before instability. |
| **Phase margin** | How much extra phase lag the loop could take before instability. |
| **Disturbance** | An outside influence that pushes the output away from the setpoint. |
| **Feedforward** | Acting on a measured disturbance or planned change before an error appears. |
| **Model predictive control** | Control that uses a model to plan the best actions over a short future horizon. |
