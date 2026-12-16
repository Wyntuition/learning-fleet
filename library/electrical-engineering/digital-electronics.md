---
type: concept-primer
title: Digital Electronics
status: review
node: electrical-engineering.digital-electronics
written: 2026-12-14
reviews:
  - date: 2026-12-14
    by: agent:claude-electrical-factcheck
    scope: facts
    notes: Checked TTL levels, Boole 1854, Shannon 1937, Karnaugh 1953, DRAM 64 ms.
      No errors.
---

# Digital Electronics

A digital circuit treats every signal as one of two values, 0 or 1. This sounds like a limit, but it is a strength: a signal that only needs to be "low" or "high" can pass through millions of gates without the small errors of each one adding up. With enough simple gates, you can add numbers, store data, run a traffic light, or build a processor.

This primer explains binary numbers and logic levels, logic gates and Boolean algebra, circuits that combine signals (adders and multiplexers), circuits that remember (flip-flops, registers and counters), state machines, memory chips, and how all of this becomes a processor. It builds on [Diodes and Transistors](semiconductors.md), and the big picture of a computer is in [How Computers Work](../technology/how-computers-work.md).

Sister primers: [Diodes and Transistors](semiconductors.md), [Microcontrollers and Embedded Systems](microcontrollers.md), [How Computers Work](../technology/how-computers-work.md), [Signals and Systems](signals-and-systems.md), [Communication Systems](communication-systems.md)

---

## I. Numbers and Signals

### Binary and hexadecimal

Digital circuits count in **binary**, base 2, because each digit has only two values. Each binary digit is a **bit**. In a binary number, each place is worth twice the one to its right: 1, 2, 4, 8, 16 and so on.

**Worked example.** 1011 in binary = 8 + 0 + 2 + 1 = 11 in decimal. Eight bits (a byte) can hold 2⁸ = 256 values, from 0 to 255.

Long binary numbers are hard to read, so engineers group them in fours and write each group as one **hexadecimal** (base 16) digit, 0 to 9 and then A to F for 10 to 15. So 1011 0110 in binary is B6 in hexadecimal, often written 0xB6, which is 182 in decimal.

### Negative numbers: two's complement

To store negative numbers, almost every computer uses **two's complement**. To make −x, write x in binary, flip every bit, and add 1.

**Worked example.** In 8 bits, 5 is 0000 0101. Flip the bits: 1111 1010. Add 1: 1111 1011. That is −5.

The leftmost bit is 1 for every negative number. The great advantage is that the same adder works for positive and negative numbers: 5 + (−5) = 0000 0101 + 1111 1011 = 1 0000 0000, and the ninth bit falls off, leaving 0. An 8-bit two's complement number holds −128 to +127.

### Logic levels and noise margin

Inside a circuit, 0 and 1 are voltage ranges, not exact voltages. These ranges are the **logic level** rules of each logic family. For classic 5 V TTL logic:

- An output gives a 0 at 0.4 V or less, and a 1 at 2.4 V or more.
- An input reads anything up to 0.8 V as 0, and anything from 2.0 V up as 1.

The gap between what an output promises and what an input needs, 0.4 V here, is the **noise margin**. Noise smaller than that cannot change a bit. And each gate restores a clean output, so noise does not add up from gate to gate. This is why digital signals can be copied, stored and sent without loss, while analog signals pick up a little more noise at each step.

Many chips now run at 3.3 V, 1.8 V or less. Connecting chips with different logic levels may need a level shifter.

---

## II. Logic

### Logic gates and truth tables

A **logic gate** takes one or more input bits and gives an output bit. A **truth table** lists the output for every input combination.

| A | B | NOT A | A AND B | A OR B | A NAND B | A NOR B | A XOR B |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 1 | 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 1 | 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |
| 1 | 1 | 0 | 1 | 1 | 0 | 0 | 0 |

- NOT inverts its input.
- AND gives 1 only if all its inputs are 1; OR gives 1 if any input is 1.
- **NAND** and NOR are AND and OR followed by NOT.
- **XOR** (exclusive OR) gives 1 when its inputs differ. It is the heart of binary addition.

In CMOS, the simplest gates to build are NOT, NAND and NOR. A CMOS inverter is just two transistors; a two-input NAND gate is four (see [Diodes and Transistors](semiconductors.md)).

### Boolean algebra

In 1854, George Boole described logic with algebra. In 1937, Claude Shannon showed in his master's thesis that this **Boolean algebra** could describe and simplify switching circuits. Engineers still use it to make circuits smaller.

In Boolean algebra, AND is written as multiplication (A·B), OR as addition (A + B), and NOT with a bar or a prime (A'). Some rules:

- A + 0 = A, A · 1 = A, A + A' = 1, A · A' = 0.
- **De Morgan** laws: (A · B)' = A' + B', and (A + B)' = A' · B'. In words, a NAND is an OR of the inverted inputs, and a NOR is an AND of the inverted inputs.

**Worked example.** Simplify A·B + A·B'. Factor out A: A·(B + B') = A·1 = A. The circuit needs no gates at all, just a wire from A.

NAND is **universal**: any logic function can be built from NAND gates alone. A NAND with its inputs tied together is a NOT, and a NAND followed by a NOT is an AND. De Morgan's law then gives OR. NOR is universal too.

### Karnaugh maps

Algebra can simplify logic, but it is easy to miss a step. A **Karnaugh map** (K-map), introduced by Maurice Karnaugh in 1953, does the same job by picture. It is a truth table drawn as a grid, arranged so that neighboring cells differ in only one input.

**Worked example.** F is 1 for every input except A = 0, B = 0:

| | B = 0 | B = 1 |
|---|---|---|
| **A = 0** | 0 | 1 |
| **A = 1** | 1 | 1 |

Circle groups of 1s in rectangles of 1, 2, 4 or 8 cells, as large as possible. The bottom row (A = 1) is one group and gives the term A. The right column (B = 1) is another and gives B. So F = A + B, a single OR gate, instead of three AND terms.

Maps for three or four inputs label their rows and columns in the order 00, 01, 11, 10 (a Gray code), so that neighbors still differ in one bit, and the map wraps around at its edges. Beyond about four or five inputs, design software does the minimization instead.

### Combinational circuits

In a **combinational** circuit, the output depends only on the inputs right now. It has no memory.

An **adder** adds binary numbers. The simplest is a half adder, which adds two bits:

```mermaid
flowchart TD
  IN["Inputs A and B"] --> X["XOR gate"]
  IN --> N["AND gate"]
  X --> S["Sum bit"]
  N --> C["Carry bit"]
```

1 + 1 gives sum 0 and carry 1, which is binary 10. A full adder also adds a carry from the place to the right. Chain 32 or 64 full adders and you can add 32-bit or 64-bit numbers.

Two other common building blocks:

- A **multiplexer** (mux) is a data selector: control bits choose which of several inputs reaches the output. A 4-to-1 mux uses 2 control bits.
- A decoder turns a binary number into one active line out of many, for example to select one memory chip out of eight.

---

## III. Memory and Time

### Flip-flops and the clock

A **sequential** circuit has memory: its output depends on its inputs and on what happened before. The basic memory element is built by feeding two gates back into each other, so the pair holds its state. This is a latch.

A **flip-flop** is a latch that changes only at a moment set by a **clock**: a square wave that ticks at a steady rate. The common D flip-flop copies its D input to its Q output at each rising edge of the clock, and holds that value until the next edge, whatever D does in between.

The clock keeps a whole chip in step. At each tick, every flip-flop captures its new value at the same moment. Between ticks, the combinational logic between flip-flops computes the next values. A 3 GHz processor's clock ticks three billion times a second.

### Registers and counters

Flip-flops combine into larger parts:

- A **register** is a row of flip-flops that stores a binary number, such as 8, 32 or 64 bits, all loaded on the same clock edge. Processors keep the numbers they are working on in registers.
- A **counter** is a register that adds 1 at each clock tick. An n-bit counter counts from 0 to 2ⁿ − 1 and then wraps to 0. Counters make timers, divide clock frequencies and step through sequences.
- A **shift register** moves its bits one place at each clock tick. It turns serial data (one bit at a time on one wire) into parallel data (all bits at once), and back. Serial links such as USB use this idea.

### State machines

A **state machine** (finite state machine) is a sequential circuit that moves between a fixed set of states. A register stores the current state; combinational logic decides the next state from the current state and the inputs. Each move from one state to another is a **transition**.

A traffic light is a simple example:

```mermaid
flowchart TD
  G["Green<br/>(timer: 30 s)"] -->|"timer done"| Y["Yellow<br/>(timer: 4 s)"]
  Y -->|"timer done"| R["Red<br/>(timer: 30 s)"]
  R -->|"timer done"| G
```

Add an input, such as a car sensor or a walk button, and the transitions can depend on it: stay green until a car waits on the side street. State machines control vending machines, communication protocols and the control unit of every processor.

### Propagation delay and clock speed

A gate does not switch instantly. The time from an input change to the output change is its **propagation delay**, from picoseconds inside a modern chip to nanoseconds in separate logic chips.

Between two flip-flops, a signal may pass through many gates. The longest such path in the whole circuit is the **critical path**. The clock period must be longer than the critical path's delay (plus the flip-flops' own timing needs), or a flip-flop will capture a value before it is ready. So the critical path sets the highest clock frequency. Designers speed a chip up by shortening its critical path, for example with faster adders or by splitting work into pipeline stages.

---

## IV. Building Computers

### Memory chips

Large memories use special circuits instead of flip-flops:

- **SRAM** (static RAM) stores each bit in a small latch of six transistors. It is fast and needs no refreshing, but takes space, so it is used for processor caches.
- **DRAM** (dynamic RAM) stores each bit as charge on a tiny capacitor, with one transistor to access it. It is dense and cheap, so it is a computer's main memory. The charge leaks away, so every row must be refreshed many times a second, typically within every 64 ms.
- **Flash** memory traps charge in a layer inside a transistor, where it stays for years without power. It stores data in phones, solid-state drives, USB sticks and microcontrollers' program memory. It is written in blocks, and each block can be erased only a limited number of times.

SRAM and DRAM lose their data when the power goes off; flash keeps it.

### From gates to a processor

A processor is built from the same parts, in layers:

```mermaid
flowchart TD
  T["Transistors"] --> G["Logic gates"]
  G --> B["Adders, multiplexers,<br/>flip-flops"]
  B --> U["ALU, registers,<br/>control state machine"]
  U --> P["Processor"]
```

The **ALU** (arithmetic logic unit) is a combinational circuit that adds, subtracts, compares and does logic operations on two numbers; control bits choose the operation through multiplexers. Registers hold the numbers. A control state machine fetches each instruction from memory, decodes it, sets the ALU and multiplexers, and stores the result. Repeat billions of times a second and you have a computer.

Engineers no longer draw these circuits gate by gate. They describe the hardware in a **hardware description language** (HDL) such as Verilog or VHDL, and software turns the description into gates. The design can then be made into a custom chip, or loaded into an **FPGA** (field-programmable gate array): a chip full of small logic blocks and wiring that can be configured, and reconfigured, to become any digital circuit.

---

## V. How We Know

- **Mathematics.** Boolean algebra (Boole 1854) and Shannon's 1937 thesis give the exact rules; every truth table can be checked by testing all input combinations.
- **Simulation and verification.** Chips are simulated in detail before they are made, and formal verification tools prove that parts of a design always behave as specified.
- **Testing.** Every chip is tested with test patterns after it is made; designs include scan chains so testers can reach the flip-flops inside.
- **Standards.** JEDEC standards define memory timing such as refresh, and datasheets define logic levels for each logic family.
- **Limits.** The clean 0 and 1 is a model. At high speed, real signals have rise times, reflections and noise, which signal integrity engineers must manage.

---

## VI. Common Misconceptions

| Misconception | What is true |
|---|---|
| "A 1 is exactly 5 V and a 0 is exactly 0 V." | Each is a voltage range; the gap between ranges gives noise margin. |
| "Negative numbers need a separate sign and subtractor." | Two's complement lets the same adder handle both. |
| "AND, OR and NOT are the simplest gates to build." | In CMOS, NAND and NOR are simpler than AND and OR. |
| "A faster clock always means a faster computer." | The critical path limits the clock, and work per tick matters too. |
| "Flash memory is the same as RAM." | Flash keeps data without power but is slower to write and wears out. |
| "Chips are designed by drawing every gate." | Engineers write HDL and software makes the gates. |

---

## VII. Open Questions

- **The end of faster clocks.** Clock speeds stopped rising around 2005 because of power and heat. Designers now add more cores and special accelerators. How far that can go is open.
- **New memory.** Memories such as MRAM and phase-change memory try to be as fast as DRAM and keep data like flash. Whether they will replace today's memory is uncertain.
- **Hardware for AI.** Special chips for machine learning use many simple units and low-precision numbers. The best design for them is still changing quickly.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz electrical-engineering.digital-electronics` to record how you did and schedule reviews.

1. [apply] Convert binary 1100 1010 to decimal and to hexadecimal.
   <details><summary>Answer</summary>

   128 + 64 + 8 + 2 = 202 decimal; 0xCA.
   </details>

2. [apply] What is −3 in 8-bit two's complement?
   <details><summary>Answer</summary>

   3 = 0000 0011; flip: 1111 1100; add 1: 1111 1101.
   </details>

3. [explain] Why can digital signals pass through many gates without errors building up?
   <details><summary>Answer</summary>

   Each level is a range with a noise margin, and each gate restores a clean output, so small noise does not change a bit or add up.
   </details>

4. [apply] Use De Morgan's law to rewrite (A + B)'.
   <details><summary>Answer</summary>

   A' · B' (NOT A AND NOT B).
   </details>

5. [recall] What does a D flip-flop do?
   <details><summary>Answer</summary>

   At each rising clock edge it copies D to Q, and holds that value until the next edge.
   </details>

6. [apply] What is the largest count of a 10-bit counter?
   <details><summary>Answer</summary>

   2¹⁰ − 1 = 1023.
   </details>

7. [explain] Why does the critical path limit the clock frequency?
   <details><summary>Answer</summary>

   The clock period must be longer than the slowest path's delay, or a flip-flop will capture a value before it has settled.
   </details>

8. [recall] Which memory type is used for caches, which for main memory, and which keeps data without power?
   <details><summary>Answer</summary>

   SRAM for caches, DRAM for main memory, flash keeps data without power.
   </details>

---

## Key References

- **Harris, D. M., and Harris, S. L.** *Digital Design and Computer Architecture*, 2nd ed. Morgan Kaufmann, 2012.
- **Floyd, T. L.** *Digital Fundamentals*, 11th ed. Pearson, 2015.
- **Horowitz, P., and Hill, W.** *The Art of Electronics*, 3rd ed., chapters 10-11. Cambridge University Press, 2015.
- **Shannon, C. E.** "A Symbolic Analysis of Relay and Switching Circuits." *Transactions of the AIEE* 57 (1938): 713-723.
- **Boole, G.** *An Investigation of the Laws of Thought*. 1854. https://www.gutenberg.org/ebooks/15114

---

## Glossary

| Term | Definition |
|------|------------|
| **Binary** | Base-2 numbers, using only 0 and 1. |
| **Hexadecimal** | Base-16 numbers, one digit per four bits. |
| **Two's complement** | The usual way to store negative binary numbers: flip the bits and add 1. |
| **Logic level** | The voltage range that counts as 0 or 1. |
| **Noise margin** | The gap between output and input levels that noise cannot cross. |
| **Truth table** | A table of a circuit's output for every input combination. |
| **NAND** | NOT AND: 0 only when all inputs are 1. |
| **XOR** | Exclusive OR: 1 when the inputs differ. |
| **Boolean algebra** | Algebra of true and false values, used to describe logic circuits. |
| **De Morgan** | The laws (A·B)' = A' + B' and (A + B)' = A'·B'. |
| **Universal** | A gate type that can build any logic function by itself, such as NAND. |
| **Combinational** | A circuit whose output depends only on its current inputs. |
| **Multiplexer** | A circuit that selects one of several inputs. |
| **Flip-flop** | A one-bit memory that changes at a clock edge. |
| **Register** | A row of flip-flops that stores a binary number. |
| **Counter** | A register that adds 1 at each clock tick. |
| **Shift register** | A register that moves its bits one place each tick. |
| **State machine** | A circuit that moves between a fixed set of states. |
| **Propagation delay** | The time a gate takes to respond to an input change. |
| **Critical path** | The slowest path between flip-flops, which limits the clock. |
| **SRAM** | Fast static memory made of latches, used for caches. |
| **DRAM** | Dense dynamic memory made of capacitors that must be refreshed. |
| **ALU** | The arithmetic logic unit of a processor. |
| **Hardware description language** | A language such as Verilog or VHDL for describing circuits. |
| **FPGA** | A chip whose logic can be configured to be any digital circuit. |
