---
type: concept-primer
title: Microcontrollers and Embedded Systems
status: review
node: electrical-engineering.microcontrollers
written: 2026-12-14
reviews: []
---

# Microcontrollers and Embedded Systems

Most computers do not look like computers. A washing machine, a thermostat, a car's brakes, a toy and a smoke alarm each have a small computer inside that reads sensors, makes decisions and drives outputs. That computer is a microcontroller, and the device it runs is an embedded system. Billions of them are made every year, and a modern car can have dozens.

This primer explains what is inside a microcontroller, how it reads switches and voltages and drives LEDs and motors, how timers and interrupts let it respond to events on time, how it talks to other chips, how its software is structured and loaded, and how embedded devices save power and stay safe. It builds on [Digital Electronics](digital-electronics.md).

Sister primers: [Digital Electronics](digital-electronics.md), [Diodes and Transistors](semiconductors.md), [Amplifiers and Op-Amps](analog-electronics.md), Control Systems, [Programming Basics](../technology/programming-basics.md)

---

## I. What a Microcontroller Is

### A computer on one chip

A **microcontroller** (MCU) is a complete small computer on one chip: a processor, memory for its program and data, and hardware to connect to the outside world. A laptop's processor needs separate memory chips, storage and many support chips; a microcontroller needs little more than a power supply.

An **embedded system** is a device with a computer inside that does one job, rather than a general-purpose computer that runs any program. Its program is fixed when the device is made (though it may be updated), and it must often respond on time and run for years without a restart.

Microcontrollers are small compared with a laptop processor. A classic 8-bit chip, such as the ATmega328P in the Arduino Uno, runs at 16 MHz with 32 KB of program memory and 2 KB of RAM. A modern 32-bit Arm Cortex-M chip runs at tens to hundreds of megahertz with up to a few megabytes of memory. That is plenty for reading sensors and controlling motors, and such chips can cost less than a dollar.

### What is inside

```mermaid
flowchart TD
  C["Processor core<br/>(runs the program)"] --> B["Internal bus"]
  B --> M["Memory: flash<br/>and RAM"]
  B --> P["Peripherals:<br/>GPIO, ADC, timers,<br/>PWM, serial ports"]
  P --> X["Pins to the<br/>outside world"]
```

- The processor **core** fetches and runs instructions, one or more per clock tick.
- **Flash** memory holds the program, and keeps it when the power is off (see [Digital Electronics](digital-electronics.md)).
- **RAM** holds variables while the program runs.
- Each **peripheral** is a hardware block that does one job without the core: reading pins, converting voltages, counting time, or sending serial data. The program controls each peripheral by writing to its registers, special memory addresses.

The peripherals are what make a microcontroller useful. They do their jobs in hardware, exactly on time, while the core does other work.

---

## II. Inputs and Outputs

### GPIO: switches and LEDs

**GPIO** (general-purpose input/output) pins can each be set by the program to be an input or an output.

- As an output, a pin drives its voltage high (to the supply, such as 3.3 V) or low (0 V). A pin can supply only a small current, often a few milliamps to about 20 mA depending on the chip. That is enough for an LED with a series resistor, but a motor or a relay needs a transistor switch (see [Diodes and Transistors](semiconductors.md)).
- As an input, a pin reads the voltage as 0 or 1.

An input pin that is not connected to anything "floats" and reads random values. A **pull-up** resistor (often 10 kΩ, and often built into the chip) connects it to the supply, so it reads 1 until a switch connects it to ground, which makes it read 0.

A mechanical switch does not close cleanly. Its contacts bounce for a few milliseconds, so the pin reads many quick changes from one press. To **debounce** it, the program can wait until the input has been steady for, say, 10 to 20 ms before it accepts a change, or a small RC filter can smooth the signal.

### The ADC: reading voltages

Sensors often give a voltage, not a 0 or 1. An **ADC** (analog-to-digital converter) measures a voltage and turns it into a number.

The **resolution** is the number of bits in the result. A 12-bit ADC gives numbers from 0 to 4095. With a 3.3 V reference, each step is 3.3 ÷ 4096 ≈ 0.8 mV.

**Worked example.** A 12-bit ADC with a 3.3 V reference reads 2048. The voltage is 2048 × 3.3 ÷ 4096 = 1.65 V. If this comes from the thermistor divider in [Amplifiers and Op-Amps](analog-electronics.md), the temperature is about 25 °C.

The **sampling rate** is how many readings it takes per second. To capture a signal correctly, the rate must be more than twice the highest frequency in the signal, and a filter in front of the ADC should remove anything higher (see Signals and Systems).

### PWM: making an average voltage

Most microcontrollers have no true analog output, but they can fake one. **PWM** (pulse-width modulation) switches a pin on and off very fast, for example 1000 times a second. The fraction of each period that the pin is on is the **duty cycle**.

The average voltage is the duty cycle times the supply. At a 25% duty cycle on 3.3 V, the average is about 0.8 V. An LED driven by PWM looks dimmer, because the eye averages the fast flashes. A motor driven by PWM through a transistor runs slower, because its inertia averages the pulses. PWM is efficient: the transistor is always fully on or fully off, so it wastes little power. Hobby servo motors use PWM too: a pulse of 1 to 2 ms, repeated 50 times a second, sets their angle.

---

## III. Time and Events

### Timers

A **timer** is a counter peripheral that counts clock ticks. A **prescaler** first divides the clock, so the timer counts slower.

**Worked example.** A 16 MHz clock with a prescaler of 64 gives 16,000,000 ÷ 64 = 250,000 ticks per second, so each tick is 4 µs. To get an event every 1 ms, the timer counts to 250 and starts again.

Timers measure how long something takes, such as the width of a pulse from an ultrasonic distance sensor, and make exact intervals: a sample every millisecond, a PWM wave, or a blink every second. Because they count in hardware, their timing stays exact whatever the program is doing.

### Interrupts

A program can check an input again and again in a loop to see if it changed. This is **polling**. It is simple, but it wastes time, and if the program is busy elsewhere it may miss a short event.

An **interrupt** is the alternative. When a hardware event happens, such as a pin change, a timer reaching its count, or a byte arriving on a serial port, the core pauses its main program and runs a short function called an **interrupt service routine** (ISR).

```mermaid
flowchart TD
  M["Main program running"] --> E["Hardware event:<br/>pin change, timer, data"]
  E --> S["Core saves its place"]
  S --> I["Interrupt service routine<br/>runs (keep it short)"]
  I --> R["Core restores its place"]
  R --> M2["Main program continues"]
```

ISRs must be short, because while one runs, other events may wait. A common pattern is for the ISR to do the minimum, such as saving a reading and setting a flag, and for the main program to do the slow work later. Variables shared between an ISR and the main program need care, because the ISR can change them at any moment.

---

## IV. Talking to Other Chips

### UART, I2C and SPI

Sensors, displays, radios and memory chips connect to a microcontroller through serial buses, which send data one bit at a time over a few wires.

| | **UART** | **I2C** | **SPI** |
|---|---|---|---|
| Wires | 2: TX, RX (plus ground) | 2: SDA (data), SCL (clock) | 4: clock, data out, data in, chip select |
| Clock | None; both sides agree on a speed | Shared clock | Shared clock |
| Devices | Two | Many, each with an address | Many, each with its own select wire |
| Typical speed | 9600 to 115,200 bits/s | 100 or 400 kbit/s | Several to tens of Mbit/s |
| Typical uses | GPS modules, debug output | Sensors, small displays | Displays, SD cards, fast ADCs |

A **UART** sends bytes without a clock wire. Both sides must use the same speed (the baud rate), and each byte has start and stop bits. It is the classic link to a computer's serial monitor for debugging.

**I2C** uses only two wires for many devices. Each device has an address, and the microcontroller starts each message with the address of the device it wants. The lines need pull-up resistors.

**SPI** is faster and simpler, but needs more wires. Each device has its own chip select line, which the microcontroller pulls low to talk to it.

---

## V. Software

### Firmware structure

The program in an embedded device is called **firmware**. Small firmware often has one structure: set up the hardware once, then run a **main loop** forever.

1. Setup: configure pins, timers, the ADC and the serial ports.
2. Loop: read inputs, decide, update outputs, and repeat, perhaps thousands of times a second. Interrupts handle the urgent events.

As devices grow, with a radio, a display, sensors and a control loop all needing attention, a single loop becomes hard to manage. An **RTOS** (real-time operating system), such as FreeRTOS or Zephyr, lets the program be split into tasks with priorities. The RTOS switches between them, so a high-priority task, such as a motor controller, always runs on time, while a low-priority one, such as updating a display, waits.

### Writing and loading code

Most firmware is written in C or C++. MicroPython and Rust are also used. The workflow:

- A **compiler** for the target chip turns the source code into machine code for that core.
- A programmer or the chip's USB bootloader writes ("flashes") the code into the chip's flash memory.
- A **debugger** connects through a debug port (such as SWD on Arm chips), so you can pause the program, step line by line and look at variables and registers while the real hardware runs.

Boards such as Arduino and Raspberry Pi Pico make this easy for beginners: a USB cable, a free editor and libraries for common sensors. Professional work uses the same steps with vendor tools.

---

## VI. Reliability

### Sleep modes and batteries

Many embedded devices run on a **battery** for months or years: a wireless sensor, a key fob, a smart meter. They do it by sleeping most of the time.

In a **sleep mode**, the chip turns off its core and most peripherals, and draws only microamps or less. A timer or a pin change wakes it up. It takes a reading, sends it, and goes back to sleep.

**Worked example.** A sensor draws 10 mA for 10 ms once a minute and 5 µA the rest of the time. Its average current is about 10 mA × (0.01 ÷ 60) + 0.005 mA ≈ 0.0017 + 0.005 ≈ 0.0067 mA. A 1000 mAh battery would last about 150,000 hours in theory, many years; in practice, battery self-discharge sets the limit.

### Watchdogs and real-time deadlines

An embedded device often runs with no one watching it. If a bug or electrical noise makes the program hang, nobody will press reset. A **watchdog** timer handles this: the program must reset ("feed") the watchdog regularly, and if it ever fails to, the watchdog resets the whole chip.

Many embedded systems are **real-time**: a correct answer that is late is wrong. An airbag controller must decide within milliseconds; a motor controller must update on every cycle. Real-time design means knowing the worst-case time of each task and interrupt, not just the average. Safety-critical systems, such as those in cars and medical devices, follow standards such as ISO 26262 and IEC 62304 that require this analysis and careful testing.

---

## VII. How We Know

- **Datasheets and reference manuals.** Each chip's behavior, timing and electrical limits are specified and measured by its maker.
- **Testing on hardware.** Engineers check timing with oscilloscopes and logic analyzers, which show the real signals on the pins.
- **Standards.** Bus specifications (such as the NXP I2C specification) and safety standards (ISO 26262, IEC 62304) define correct behavior.
- **Field data.** Failures in deployed devices, such as the Toyota unintended acceleration investigations (2009-2013), led to stricter software practices in safety-critical firmware.
- **Limits.** Real devices face noise, temperature and aging. A design that works on the bench may fail in the field without margin and testing.

---

## VIII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A microcontroller pin can drive a motor directly." | Pins supply only milliamps; a motor needs a transistor driver. |
| "An unconnected input reads 0." | It floats and reads random values; use a pull-up or pull-down. |
| "PWM gives a true analog voltage." | It switches fully on and off; the load averages it. |
| "Polling is as good as interrupts." | Polling wastes time and can miss short events. |
| "Embedded code just needs to be correct, not fast." | In real-time systems, a late answer is a wrong answer. |
| "A device that hangs can always be reset by the user." | Many run unattended, so a watchdog must reset them. |

---

## IX. Open Questions

- **Security.** Billions of connected devices run old firmware that is never updated. How to keep them secure, and who is responsible, is an open problem; new laws in the EU and US are starting to set rules.
- **Machine learning on tiny chips.** "TinyML" runs small neural networks on microcontrollers, for example to recognize a wake word. How far it can go within milliwatts of power is still being explored.
- **Memory-safe languages.** Rust is gaining ground in embedded work to prevent memory bugs that C allows. How fast the industry will move is uncertain.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz electrical-engineering.microcontrollers` to record how you did and schedule reviews.

1. [recall] What is the difference between a microcontroller and a laptop's processor?
   <details><summary>Answer</summary>

   A microcontroller has its processor, flash, RAM and peripherals on one chip; a laptop processor needs separate memory, storage and support chips.
   </details>

2. [explain] Why does an input pin connected to a switch need a pull-up resistor?
   <details><summary>Answer</summary>

   Without it, the pin floats and reads random values when the switch is open. The pull-up holds it at 1 until the switch pulls it to 0.
   </details>

3. [apply] A 10-bit ADC with a 5 V reference reads 512. What is the voltage?
   <details><summary>Answer</summary>

   512 × 5 ÷ 1024 = 2.5 V.
   </details>

4. [apply] What is the average voltage of a 3.3 V PWM signal at 60% duty cycle?
   <details><summary>Answer</summary>

   0.6 × 3.3 ≈ 2.0 V.
   </details>

5. [apply] A 48 MHz clock has a prescaler of 48. How many timer ticks make 1 ms?
   <details><summary>Answer</summary>

   48 MHz ÷ 48 = 1 MHz, so 1 tick is 1 µs and 1 ms is 1000 ticks.
   </details>

6. [explain] Why should an interrupt service routine be short?
   <details><summary>Answer</summary>

   While it runs, the main program and often other interrupts must wait, so a long ISR can make the device miss events or deadlines.
   </details>

7. [recall] Which serial bus uses two wires and addresses for many devices?
   <details><summary>Answer</summary>

   I2C.
   </details>

8. [explain] What does a watchdog timer do?
   <details><summary>Answer</summary>

   If the program stops feeding it, because it hung, the watchdog resets the chip.
   </details>

---

## Key References

- **White, E.** *Making Embedded Systems*, 2nd ed. O'Reilly, 2024.
- **Valvano, J. W.** *Embedded Systems: Introduction to ARM Cortex-M Microcontrollers*, 5th ed. 2014.
- **Horowitz, P., and Hill, W.** *The Art of Electronics*, 3rd ed., chapter 15. Cambridge University Press, 2015.
- **NXP Semiconductors.** *UM10204: I2C-bus Specification and User Manual*. https://www.nxp.com/docs/en/user-guide/UM10204.pdf
- **Microchip Technology.** *ATmega328P Datasheet*. https://www.microchip.com/en-us/product/atmega328p

---

## Glossary

| Term | Definition |
|------|------------|
| **Microcontroller** | A small computer on one chip, with processor, memory and peripherals. |
| **Embedded system** | A device with a computer inside that does one job. |
| **Core** | The processor part of a microcontroller. |
| **Flash** | Memory that holds the program and keeps it without power. |
| **RAM** | Memory for variables, lost at power-off. |
| **Peripheral** | A hardware block on the chip that does one job, such as an ADC or timer. |
| **GPIO** | General-purpose input/output pins. |
| **Pull-up** | A resistor that holds an input at 1 until it is pulled to 0. |
| **Debounce** | Ignoring the quick changes from a switch's bouncing contacts. |
| **ADC** | Analog-to-digital converter: turns a voltage into a number. |
| **Resolution** | The number of bits in an ADC result. |
| **Sampling rate** | How many readings an ADC takes per second. |
| **PWM** | Pulse-width modulation: fast switching that gives an average voltage. |
| **Duty cycle** | The fraction of each PWM period that the output is on. |
| **Timer** | A counter peripheral that counts clock ticks. |
| **Prescaler** | A divider that slows a timer's clock. |
| **Polling** | Checking an input again and again in a loop. |
| **Interrupt** | A hardware signal that pauses the program to handle an event. |
| **Interrupt service routine** | The short function that runs when an interrupt happens. |
| **UART** | A two-wire serial link without a clock. |
| **I2C** | A two-wire serial bus with addressed devices. |
| **SPI** | A fast serial bus with a clock and a select line per device. |
| **Firmware** | The program in an embedded device. |
| **Main loop** | The endless loop that runs a simple firmware. |
| **RTOS** | A real-time operating system that runs tasks by priority. |
| **Compiler** | A program that turns source code into machine code. |
| **Debugger** | A tool to pause, step and inspect a program on real hardware. |
| **Battery** | The power source of many embedded devices. |
| **Sleep mode** | A low-power state where most of the chip is off. |
| **Watchdog** | A timer that resets the chip if the program stops feeding it. |
| **Real-time** | A system where answers must come by a deadline. |
