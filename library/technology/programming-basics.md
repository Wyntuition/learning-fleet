---
type: concept-primer
title: Programming Basics
status: review
node: technology.programming-basics
written: 2026-12-13
reviews:
  - date: 2026-12-14
    by: agent:fact-checker
    scope: facts
    notes: "Fact check of the body, quiz answers, references and cards. Checked:
      Binary search and loop arithmetic, 8 quiz answers, cards. No errors found.
      0 fixed, 0 left for a person; see
      reports/fact-check/programming-basics.md."
---

# Programming Basics

Programming is telling a computer exactly what to do. Every app, website, game, and AI system is built from programs, and the same few building blocks appear in almost all of them: values stored in variables, decisions, repetition, named functions, and collections of data. Learning these basics helps you understand how software works and why it fails, even if you never write code for a living. It also trains a useful way of thinking: breaking problems into small, precise steps. This primer explains what programs are, the main building blocks with short examples in Python, how programmers think about problems, how they find and prevent errors, and how software is built in teams.

Sister primers: [How Computers and the Internet Work](how-computers-work.md), [Numbers and Algebra](../thinking/numbers-and-algebra.md), [What AI Is and Is Not](what-ai-is.md), [Microcontrollers and Embedded Systems](../electrical-engineering/microcontrollers.md)

---

## I. What Programming Is

### Programs and algorithms

A **program** is a set of instructions that a computer follows. An **algorithm** is a step-by-step method for solving a problem, which a program can carry out. A recipe is an everyday algorithm: precise steps, in order, with decisions ("if the sauce is too thick, add water") and repetition ("stir until smooth").

Computers are fast but completely literal. They do exactly what the instructions say, not what you meant. A person told "buy a loaf of bread, and if they have eggs, get a dozen" knows what you want; a literal machine might come home with twelve loaves. Much of programming is learning to say exactly what you mean. In 1843, Ada Lovelace wrote what is often called the first published computer program: an algorithm for Charles Babbage's planned Analytical Engine to calculate a series of numbers.

### Languages, compilers and interpreters

Processors understand only very simple machine instructions, written as binary. People write programs in a **programming language**, such as Python, JavaScript, Java or C, which is easier to read and write. Popular languages each suit different jobs: JavaScript runs in web browsers, Python is widely used for data and AI, and C is used where speed and control of hardware matter.

The program must then be translated. A **compiler** translates the whole program into machine instructions before it runs, as with C. An **interpreter** reads the program and carries it out step by step as it runs, as with Python. Here is a complete Python program:

```python
name = input("What is your name? ")
print("Hello, " + name + "!")
```

It asks for your name, stores what you type, and prints a greeting.

---

## II. Building Blocks

### Variables and data types

A **variable** is a name for a stored value. You can read it, and you can change it.

```python
price = 4.50
quantity = 3
total = price * quantity     # total is now 13.5
quantity = quantity + 1      # quantity is now 4
```

Every value has a **data type** that says what kind of thing it is and what you can do with it. Common types are integers (whole numbers such as 3), floating-point numbers (such as 4.5), strings (text, such as "hello"), and booleans (True or False). Mixing types carelessly causes errors: in many languages, "3" + 4 is either an error or the text "34", not the number 7. Note that = in programming means "store this value", not "is equal to" as in maths.

### Conditionals

A **conditional** lets a program choose between paths. It tests a condition that is either true or false, a **boolean** value, and runs different code depending on the answer.

```python
temperature = 31
if temperature > 30:
    print("Hot: drink water.")
elif temperature < 5:
    print("Cold: wear a coat.")
else:
    print("Mild.")
```

```mermaid
flowchart TD
  S["Start: read temperature"] --> A{"Is it above 30?"}
  A -- "yes" --> H["Print: Hot"]
  A -- "no" --> B{"Is it below 5?"}
  B -- "yes" --> C["Print: Cold"]
  B -- "no" --> M["Print: Mild"]
```

Conditions can be combined with "and", "or" and "not". Most programs are full of conditionals: is the password correct, is the basket empty, has the player lost all their lives?

### Loops

A **loop** repeats steps, so that you do not have to write them out many times. Each pass through a loop is called an **iteration**.

```python
total = 0
for price in [2.50, 4.00, 1.25]:
    total = total + price
print(total)                 # prints 7.75

count = 10
while count > 0:
    print(count)
    count = count - 1
print("Lift off!")
```

A "for" loop repeats once for each item in a collection. A "while" loop repeats as long as a condition is true. A common mistake is a loop whose condition never becomes false, so it runs forever: for example, forgetting the line that reduces the count. Loops are what let computers do the same simple step millions of times without tiring.

### Functions

A **function** is a named block of steps that you can use again and again. It can take inputs, called **parameters**, and **return** a result.

```python
def area_of_rectangle(width, height):
    return width * height

print(area_of_rectangle(3, 4))    # 12
print(area_of_rectangle(10, 2))   # 20
```

Functions make programs shorter, clearer and easier to fix. If you find a mistake in how an area is calculated, you fix it once, inside the function, and every use is fixed. Good function names describe what they do, so the code reads almost like a description of the solution.

### Lists and dictionaries

Programs usually work with many values at once. A **list** holds items in order, and each item has a position, usually counted from 0. A **dictionary** (also called a map) stores pairs: each key leads to a value, like a word and its definition.

```python
scores = [72, 88, 95]
print(scores[0])             # 72: the first item
scores.append(60)            # add to the end

ages = {"Ana": 34, "Ben": 29}
print(ages["Ana"])           # 34
ages["Cy"] = 41              # add a new pair
```

Choosing how to organise data is one of the most important decisions in programming. A contact list, a shopping basket and a game board each suit a different structure.

---

## III. Thinking Like a Programmer

### Decomposition

Big problems are solved by breaking them into smaller ones that are easy to solve and test separately. This is **decomposition**. To build a quiz app, you might split it into: load the questions; show one question; check the answer; keep score; show the result. Each part becomes a function, and each can be tested on its own.

Decomposition is useful beyond programming: planning an event, writing a report or fixing a car all go better when broken into clear steps. The habit of asking "what are the parts, and what does each need as input and give as output?" is one of the most valuable things programming teaches.

### Not all algorithms are equal

There are often many algorithms for the same problem, and they can differ enormously in speed. Consider finding a name in a list of one million names.

| | **Linear search** | **Binary search** |
|---|---|---|
| Method | Check each name in turn from the start | Look at the middle; discard the half that cannot contain it; repeat |
| Needs | Any list | A sorted list |
| Steps for 1,000 names (worst case) | 1,000 | 10 |
| Steps for 1,000,000 names (worst case) | 1,000,000 | 20 |

Binary search is how you find a word in a paper dictionary: open near the middle, decide which half, and repeat. Because it halves the remaining list each time, doubling the list adds only one more step. Choosing a good algorithm often matters more than having a faster computer.

### Describing growth

Programmers describe how an algorithm's work grows with the size of its input using **Big O** notation. Linear search is O(n): the work grows in proportion to the number of items, n. Binary search is O(log n): the work grows with the number of times n can be halved. Some algorithms are O(n²): doubling the input quadruples the work, as when every item is compared with every other.

For small inputs, these differences hardly matter. For millions of items, an O(n²) algorithm can take days where an O(n log n) one takes seconds. This is why sorting algorithms and search engines are designed so carefully.

---

## IV. When Things Go Wrong

### Bugs and debugging

A **bug** is a mistake in a program that makes it behave wrongly. The word was used by engineers in the 1800s; a famous 1947 log entry by Grace Hopper's team records an actual moth stuck in a relay of the Harvard Mark II computer. To **debug** is to find and fix bugs.

Some bugs stop a program at once, with an **error message** that names the problem and the line where it happened, such as "NameError: name 'totl' is not defined", which points to a typing mistake. Read error messages carefully: they are clues, not insults. Harder bugs produce wrong answers silently. Good debugging habits include printing values to see what the program is really doing, testing small pieces, and changing one thing at a time. Real bugs can be costly: in 1999, NASA lost the Mars Climate Orbiter because one team's software used imperial units and another's used metric (NASA 1999).

### Testing

A **test** is a small program that checks that other code does what it should. For example:

```python
def test_area():
    assert area_of_rectangle(3, 4) == 12
    assert area_of_rectangle(0, 5) == 0
```

Good tests include an **edge case**: an unusual input at the limits, such as zero, an empty list, a negative number or a very large value. Many bugs hide there. Programmers run tests every time they change the code, so that a change that breaks something is caught at once, not by users. Testing cannot prove a program has no bugs, but it catches many of them early, when they are cheapest to fix.

---

## V. How Software Is Built

### Libraries and APIs

Programmers rarely build everything from scratch. A **library** is a collection of ready-made code for common jobs, such as working with dates, drawing charts or sending email. Millions of open-source libraries are free to use.

An **API** (application programming interface) is the set of functions and rules that one piece of software offers to others. A weather app gets forecasts by calling a weather service's API; a payment page calls a bank's API. APIs let programs work together without knowing each other's insides, another example of abstraction. The cost of relying on others' code is that their bugs and security holes can become yours.

### Working in teams

Most real software is built by teams, sometimes thousands of people working on the same code. **Version control** systems, such as Git, record every change, who made it and why, and let people work on separate copies and then merge their changes. If a change causes a problem, it can be undone.

Before changes are merged, other programmers often read them in a **code review**, checking for bugs, unclear code and security problems. Automated tests run on every proposed change. These practices sound slow, but they let large teams change complex software safely many times a day.

### AI coding assistants

AI coding **assistants**, built on large language models, can now suggest code, explain errors and write whole functions from a description in plain language. In a controlled experiment, programmers using one such assistant finished a set task about 55% faster than those without it (Peng et al. 2023).

But the code they produce can contain subtle bugs and security holes, and they can confidently invent functions that do not exist. Programmers still need to understand the code, test it and review it. Knowing the basics in this primer is what lets you judge whether AI-written code is right.

---

## VI. How We Know

- **Mathematics.** Computer science proves facts about algorithms, such as how many steps binary search needs at most.
- **Measurement.** Programmers time programs and count operations to compare algorithms in practice.
- **Experience of failure.** Investigations of software failures, such as the Mars Climate Orbiter (NASA 1999), show how bugs arise and how to prevent them.
- **Studies of programmers.** Experiments and surveys measure how practices such as code review and AI assistants affect speed and quality (Peng et al. 2023).
- **Limits.** Software is so varied that results from one kind of project may not carry over to another.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Programming is mostly maths." | It is mostly careful, precise problem-solving; some areas need much maths, many need little. |
| "Good programmers write code without bugs." | Everyone writes bugs; good programmers find them quickly with tests and reviews. |
| "= means equals." | In most languages it means "store this value"; equality is usually written ==. |
| "A faster computer fixes a slow program." | A better algorithm often helps far more. |
| "AI will make learning to program pointless." | You still need to understand code to judge and fix what AI writes. |
| "Error messages mean you failed." | They are clues that point to the problem. |

---

## VIII. Open Questions

- **AI and programming.** How will AI assistants change what programmers do, and what skills will matter most?
- **Reliable software.** Can methods that mathematically prove programs correct become practical for everyday software?
- **Teaching.** What is the best way to teach programming to beginners, and at what age?
- **Security.** How can the long chains of libraries that modern software depends on be kept safe?

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz technology.programming-basics` to record how you did and schedule reviews.

1. [recall] What is the difference between a program and an algorithm?
   <details><summary>Answer</summary>

   An algorithm is a step-by-step method for solving a problem; a program is instructions a computer follows, which can carry out an algorithm.
   </details>

2. [explain] How does a compiler differ from an interpreter?
   <details><summary>Answer</summary>

   A compiler translates the whole program into machine instructions before running; an interpreter carries out the program step by step as it runs.
   </details>

3. [apply] After `x = 5` and then `x = x + 2`, what is x?
   <details><summary>Answer</summary>

   7. The second line takes the stored 5, adds 2, and stores the result back in x.
   </details>

4. [explain] Why are functions useful?
   <details><summary>Answer</summary>

   They name and reuse steps, make code shorter and clearer, and let you fix a mistake in one place.
   </details>

5. [apply] At most how many steps does binary search need to find an item among 1,000,000 sorted items?
   <details><summary>Answer</summary>

   About 20, because each step halves the list.
   </details>

6. [explain] What is an edge case, and why test it?
   <details><summary>Answer</summary>

   An unusual input at the limits, such as zero or an empty list. Many bugs hide there.
   </details>

7. [misconception] "Good programmers don't write bugs." What is true?
   <details><summary>Answer</summary>

   Everyone writes bugs. Good programmers catch them early with tests, reviews and careful debugging.
   </details>

8. [explain] Why do teams use version control?
   <details><summary>Answer</summary>

   It records every change and who made it, lets people work separately and merge, and lets bad changes be undone.
   </details>

---

## Key References

- **College Board.** *AP Computer Science Principles Course and Exam Description.* 2020. https://apcentral.collegeboard.org/courses/ap-computer-science-principles/course
- **OpenStax.** *Introduction to Python Programming.* Rice University, 2024. https://openstax.org/books/introduction-python-programming/pages/1-introduction
- **Lovelace, A. A.** "Notes by the Translator" on L. F. Menabrea, "Sketch of the Analytical Engine Invented by Charles Babbage." *Scientific Memoirs* 3, 1843.
- **NASA.** *Mars Climate Orbiter Mishap Investigation Board Phase I Report.* 1999. https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf
- **Peng, S., Kalliamvakou, E., Cihon, P., & Demirer, M.** "The Impact of AI on Developer Productivity: Evidence from GitHub Copilot." arXiv:2302.06590, 2023. https://arxiv.org/abs/2302.06590
- **Knuth, D. E.** *The Art of Computer Programming*, vol. 3: *Sorting and Searching*, 2nd ed. Addison-Wesley, 1998.
- **Sweigart, A.** *Automate the Boring Stuff with Python*, 2nd ed. No Starch Press, 2019. https://automatetheboringstuff.com/

---

## Glossary

| Term | Definition |
|------|------------|
| **Program** | A set of instructions that a computer follows. |
| **Algorithm** | A step-by-step method for solving a problem. |
| **Programming language** | A language for writing programs that people can read. |
| **Compiler** | Software that translates a whole program into machine instructions before it runs. |
| **Interpreter** | Software that carries out a program step by step as it runs. |
| **Variable** | A name for a stored value. |
| **Data type** | The kind of value, such as integer, string or boolean. |
| **Conditional** | Code that runs only if a condition is true. |
| **Boolean** | A value that is either True or False. |
| **Loop** | Code that repeats. |
| **Function** | A named, reusable block of steps. |
| **Parameter** | An input to a function. |
| **List** | An ordered collection of items. |
| **Dictionary** | A collection of key-value pairs. |
| **Decomposition** | Breaking a problem into smaller parts. |
| **Binary search** | Finding an item in a sorted list by repeatedly halving it. |
| **Big O** | Notation for how an algorithm's work grows with input size. |
| **Bug** | A mistake in a program. |
| **Debug** | To find and fix bugs. |
| **Test** | Code that checks other code works as intended. |
| **Edge case** | An unusual input at the limits of what a program handles. |
| **Library** | A collection of ready-made code to reuse. |
| **API** | The functions and rules one program offers to others. |
| **Version control** | A system that records and manages changes to code. |
