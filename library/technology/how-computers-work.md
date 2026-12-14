---
type: concept-primer
title: How Computers and the Internet Work
status: review
node: technology.how-computers-work
written: 2026-12-13
reviews:
  - date: 2026-12-14
    by: agent:fact-checker
    scope: facts
    notes: "Fact check of the body, quiz answers, references and cards. Checked:
      Binary arithmetic, dates, numbers, 8 quiz answers, cards. 2 fixed, 1 left
      for a person; see reports/fact-check/how-computers-work.md."
---

# How Computers and the Internet Work

A phone in your pocket can do billions of calculations each second, store thousands of photos, and reach almost any other computer on Earth in a fraction of a second. All of this rests on a few simple ideas: represent everything as ones and zeros, build switches that combine them, stack layers of software on top, and connect machines with shared rules for sending messages. This primer explains how computers store data, how their hardware works, what software does, how the internet and the web carry information, and how to stay secure.

Sister primers: [Programming Basics](programming-basics.md), [What AI Is and Is Not](what-ai-is.md), [How Electricity Reaches You](how-electricity-reaches-you.md), [Digital Electronics](../electrical-engineering/digital-electronics.md), [Diodes and Transistors](../electrical-engineering/semiconductors.md)

---

## I. Data

### Bits and binary

A computer stores and processes everything as **bits**. A bit is the smallest unit of information: it has one of two values, written 0 and 1. Physically, a bit might be a high or low voltage in a circuit, a tiny charge stored or not, or a magnetic spot pointing one way or the other. Two states are used because they are easy to tell apart reliably, even with electrical noise.

Bits are combined to represent numbers in **binary**, the base-2 system. In everyday decimal, each place is worth ten times the one to its right (1, 10, 100). In binary, each place is worth twice as much (1, 2, 4, 8, 16…). So the binary number 1011 means 8 + 0 + 2 + 1 = 11. With 8 bits you can count from 0 to 255; with 32 bits, to over 4 billion. Every number, word, picture and song in a computer is, in the end, a long pattern of bits.

### Bytes and encodings

Bits are grouped into **bytes** of 8 bits. Sizes are counted in kilobytes (about a thousand bytes), megabytes (a million), gigabytes (a billion) and terabytes (a trillion). A page of plain text is a few kilobytes; a phone photo a few megabytes; an hour of HD video a few gigabytes.

An **encoding** is an agreed rule for representing something as bits. For text, the ASCII code of 1963 gave each English letter, digit and symbol a number: "A" is 65. Today, Unicode covers about 160,000 characters from almost every writing system, plus emoji. An image is a grid of **pixels**, each stored as numbers for its red, green and blue brightness. Sound is stored as thousands of measurements of air pressure each second. The same bits mean different things depending on the encoding used to read them.

### Compression

Data can often be made smaller by **compression**. **Lossless** compression finds patterns and stores them more briefly, so the original can be rebuilt exactly. ZIP files and PNG images use it. For example, "AAAAAAAAAA" can be stored as "10×A".

**Lossy** compression throws away details people are unlikely to notice. JPEG photos, MP3 music and streaming video use it, often shrinking files ten times or more. The cost is that the lost detail cannot be recovered, and too much compression causes visible blocks or blurred sound. Without compression, streaming video over the internet would be impractical.

---

## II. Hardware

### Transistors and logic gates

The basic building block of a computer is the **transistor**: a tiny electronic switch, controlled by electricity, with no moving parts. A small voltage on one terminal turns it on or off, letting current flow or not. The first computers used vacuum tubes or relays; transistors, invented at Bell Labs in 1947, were smaller, faster and more reliable.

Transistors are combined into a **logic gate**: a circuit that takes bits in and gives a bit out according to a simple rule. An AND gate outputs 1 only if both inputs are 1. An OR gate outputs 1 if either is 1. A NOT gate flips its input. Remarkably, combinations of these simple gates can add numbers, compare them, and store them. Everything a computer does is built from billions of such gates switching billions of times a second.

### The processor

The **processor** (central processing unit, or CPU) is the part that carries out instructions. A program is a list of very simple instructions stored in memory, such as "load this number", "add these two numbers", "store the result there", or "if this is zero, jump to that instruction".

```mermaid
flowchart LR
  F["Fetch:<br/>read the next<br/>instruction from memory"] --> D["Decode:<br/>work out what<br/>it means"]
  D --> E["Execute:<br/>do it (add, compare,<br/>move data, jump)"]
  E --> S["Store the result;<br/>move to the<br/>next instruction"]
  S --> F
```

The processor repeats this **fetch**, **decode**, **execute** cycle billions of times a second, timed by a clock. A 3 gigahertz processor has a clock ticking 3 billion times a second. Modern processors have several cores, each running its own cycle, and many tricks, such as working on several instructions at once, to go faster. Graphics processors (GPUs) have thousands of small cores that do many simple calculations in parallel, which also suits AI.

### Memory and storage

Computers keep data in several kinds of memory, trading speed against size and cost.

| Kind | Typical size (laptop) | Time to reach data | Kept when power is off? |
|---|---|---|---|
| Registers and **cache** (inside the processor) | Kilobytes to megabytes | About a nanosecond | No |
| **RAM** (main memory) | 8–64 gigabytes | About 100 nanoseconds | No |
| Solid-state **storage** (SSD) | 256 GB–4 TB | About 100 microseconds (1,000 times slower than RAM) | Yes |
| Hard disk | 1–20 TB | About 10 milliseconds (100,000 times slower than RAM) | Yes |

Programs and data are loaded from storage into RAM to be used, and the processor keeps the most-used data in its cache. When a computer slows down because RAM is full, it starts moving data to storage, which is far slower. This is why more RAM can make a computer feel much faster.

### Moore's law

In 1965, Gordon **Moore**, who later co-founded Intel, observed that the number of transistors on a chip was doubling regularly. In 1975 he predicted a doubling about every two years. This prediction, called Moore's law, held for about five decades.

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#2563eb"
---
xychart-beta
  title "Transistors on a leading chip (log10 of count)"
  x-axis ["1971", "1980", "1990", "2000", "2010", "2023"]
  y-axis "log10(transistors)" 3 --> 11
  line [3.4, 4.5, 6.0, 7.6, 9.3, 11.0]
```

The Intel 4004 of 1971 had about 2,300 transistors. Leading chips in 2023 had over 100 billion (Roser et al. 2023). The chart uses a logarithmic scale: each step of 1 means ten times more. This exponential growth made computers vastly cheaper and more powerful. Shrinking transistors further is now harder and slower, because they are only tens of atoms wide.

---

## III. Software

### The operating system

The **operating system** (OS), such as Windows, macOS, Linux, Android or iOS, is the software that manages the computer's hardware and lets other programs run. It decides which program uses the processor at each moment, switching between them so fast that they seem to run at once. It gives each program its own memory and stops programs from interfering with each other.

The OS also manages files on storage, talks to devices such as keyboards, screens and network cards through small programs called drivers, and controls who may access what. Applications ask the OS to do these things, so app makers do not need to know the details of each piece of hardware.

### Layers of abstraction

Computers are possible only because of **abstraction**: hiding the details of one layer so that the next layer can be built on top. A web developer writes code without thinking about transistors. The chip designer builds gates without thinking about websites.

A rough stack, from bottom to top: physics of transistors; logic gates; processor and memory circuits; machine instructions; the operating system; programming languages; applications; and finally the user interface you touch. Each layer offers simple tools to the layer above and hides its own complexity. This is why one person can build a useful app in a weekend, standing on the work of millions.

---

## IV. Networks and the Internet

### Packets and routers

The internet is a network of networks: billions of devices connected through homes, companies, mobile networks and undersea cables. Data does not travel as one continuous stream. It is broken into small chunks called **packets**, each with the address of its destination.

Each packet travels separately through a chain of **routers**, computers that read the destination and forward the packet one step closer. Packets from the same message may take different routes and arrive out of order; the receiving computer puts them back together and asks for any that went missing. This design, called packet switching, means the network has no single central point and can route around damage. Undersea fibre-optic cables carry about 99% of data between continents.

### Addresses and protocols

Every device on the internet has an **IP address**, a number that identifies it, such as 142.250.180.14 (older IPv4) or a longer IPv6 address. A **protocol** is an agreed set of rules for communicating. The internet's core protocols, TCP/IP, were adopted in 1983. IP handles addressing and routing packets; TCP makes sure all packets arrive and are put in order.

Because any network that follows these protocols can join, the internet grew from a US research network called ARPANET, started in 1969, to about 5.5 billion users, about two thirds of humanity, by 2024 (ITU 2024). Speed is limited by physics too: light in fibre travels about 200,000 km per second, so a signal from London to New York and back takes at least about 55 milliseconds.

### Names and DNS

People remember names, not numbers. The **DNS** (Domain Name System) turns a **domain name**, such as wikipedia.org, into an IP address. When you type a web address, your device asks a DNS server for the number, and then connects to it.

DNS is like the internet's phone book, spread across many servers around the world in a hierarchy: servers for top-level domains such as .org and .uk point to servers for each domain. When DNS fails or is attacked, websites can become unreachable even though the servers themselves are fine.

### The web

The internet and the web are not the same. The internet is the network. The **World Wide Web** is one service that runs on it, alongside others such as email, video calls and online games. Tim Berners-Lee invented the web at CERN in 1989–91.

The web has three main parts: pages written in HTML, which describe text, images and links; addresses (URLs) for each page; and **HTTP**, the protocol a **browser** uses to request pages from a server. When you open a page, your browser sends an HTTP request, the server sends back HTML and other files, and the browser draws the page. Modern pages also run programs in the browser, written in JavaScript, which make them interactive.

### Servers and the cloud

A **server** is a computer that provides a service to other computers, called clients, such as web pages, email or files. Large services run on thousands of servers housed in a **data centre**: a building full of racks of computers with powerful cooling and backup power.

"The **cloud**" means using such servers over the internet, instead of your own computer. When you store photos online, stream films or use web email, your data lives in someone's data centre. Cloud computing lets companies rent computing power instead of buying it. Data centres use a growing share of electricity, about 1–1.5% of the world's in 2022, and AI is raising that share (IEA 2024).

---

## V. Security

### Encryption

**Encryption** scrambles data with a key so that only someone with the right key can read it. When a web address starts with "https" and shows a padlock, the connection between your browser and the site is encrypted, so others on the network cannot read or change it.

A key idea is **public-key** cryptography, published in the 1970s. Each party has two keys: a public key that anyone can use to encrypt a message, and a private key, kept secret, that alone can decrypt it. This solves a problem that puzzled people for centuries: how two strangers can communicate securely without first meeting to share a secret key. It underpins online banking, shopping and messaging.

### Staying safe

Most attacks on ordinary people target human behaviour, not code. In the breaches studied for a 2024 report, a human element, such as error, stolen passwords or being tricked, was involved in about 68% (Verizon 2024). **Phishing** is the most common trick: messages that pretend to come from a bank, delivery firm or colleague, asking you to click a link, enter a **password** or pay money.

Three habits give most of the protection. Use a different, long password for every important account, stored in a password manager. Turn on **two-factor** authentication, which asks for a second proof, such as a code from an app, so a stolen password is not enough. Google found that even an SMS code blocked all automated bot attacks and 96% of bulk phishing attacks in its study (Google 2019). And keep software updated, because updates fix known security holes.

---

## VI. How We Know

- **Engineering and mathematics.** Computers are designed from logic and physics; their behaviour can be specified and tested precisely.
- **Measurement.** Benchmarks measure speed, memory and network performance; internet statistics come from bodies such as the ITU (ITU 2024).
- **Open standards.** Internet protocols are published openly as standards (RFCs), so anyone can read exactly how they work.
- **Security research.** Breach reports and studies of attacks, such as the Verizon report, show how systems are actually attacked (Verizon 2024).
- **Limits.** Technology changes fast; numbers such as chip sizes and user counts quickly date.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "The internet and the web are the same thing." | The web is one service that runs on the internet, alongside email, calls and more. |
| "Deleted files are gone at once." | Often only the reference is removed; the data stays until overwritten. |
| "More storage makes a computer faster." | RAM, processor and SSD speed matter more for speed than storage size. |
| "The cloud is somewhere abstract." | It is physical data centres full of servers, using real electricity. |
| "HTTPS means a site is trustworthy." | It means the connection is encrypted; a scam site can also use HTTPS. |
| "Hackers mainly break in with clever code." | Most breaches involve people: stolen passwords, phishing and errors. |

---

## VIII. Open Questions

- **After Moore's law.** How will computers keep getting faster as transistors approach atomic limits: new materials, 3D chips, specialised processors?
- **Quantum computing.** Which problems will quantum computers solve better than ordinary ones, and when?
- **Energy.** How much electricity will data centres and AI use?
- **Security.** Can software be made reliably secure, and how will AI change attacks and defences?

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz technology.how-computers-work` to record how you did and schedule reviews.

1. [apply] What decimal number is binary 1101?
   <details><summary>Answer</summary>

   8 + 4 + 0 + 1 = 13.
   </details>

2. [explain] Why can the same bits mean different things?
   <details><summary>Answer</summary>

   Meaning depends on the encoding used to read them: the same bits could be a number, a letter, or part of an image.
   </details>

3. [recall] What cycle does a processor repeat?
   <details><summary>Answer</summary>

   Fetch an instruction, decode it, execute it, and move to the next.
   </details>

4. [explain] Why does more RAM often make a computer feel faster?
   <details><summary>Answer</summary>

   When RAM is full, data is moved to storage, which is about 1,000 or more times slower. More RAM avoids this.
   </details>

5. [explain] How does a message travel across the internet?
   <details><summary>Answer</summary>

   It is split into packets, each addressed to the destination; routers forward them step by step, possibly by different routes, and the receiver reassembles them.
   </details>

6. [recall] What does DNS do?
   <details><summary>Answer</summary>

   It turns domain names such as wikipedia.org into IP addresses.
   </details>

7. [misconception] "The padlock means the website is safe." What does it really mean?
   <details><summary>Answer</summary>

   The connection is encrypted with HTTPS. It says nothing about whether the site itself is honest.
   </details>

8. [apply] Name three habits that protect you from most account attacks.
   <details><summary>Answer</summary>

   Unique long passwords in a password manager, two-factor authentication, and keeping software updated.
   </details>

---

## Key References

- **College Board.** *AP Computer Science Principles Course and Exam Description.* 2020. https://apcentral.collegeboard.org/courses/ap-computer-science-principles/course
- **OpenStax.** *Introduction to Computer Science.* Rice University, 2024. https://openstax.org/books/introduction-computer-science/pages/1-introduction
- **Petzold, C.** *Code: The Hidden Language of Computer Hardware and Software*, 2nd ed. Microsoft Press, 2022.
- **Moore, G. E.** "Cramming More Components onto Integrated Circuits." *Electronics* 38, 1965.
- **Roser, M., Ritchie, H., & Mathieu, E.** "What Is Moore's Law?" Our World in Data, 2023. https://ourworldindata.org/moores-law
- **International Telecommunication Union.** *Facts and Figures 2024.* ITU, 2024. https://www.itu.int/itu-d/reports/statistics/facts-figures-2024/
- **Berners-Lee, T.** *Weaving the Web.* Harper, 1999.
- **International Energy Agency.** *Electricity 2024.* IEA, 2024. https://www.iea.org/reports/electricity-2024
- **Verizon.** *2024 Data Breach Investigations Report.* 2024. https://www.verizon.com/business/resources/reports/dbir/
- **Google Security Blog.** "New Research: How Effective Is Basic Account Hygiene at Preventing Hijacking." 2019. https://security.googleblog.com/2019/05/new-research-how-effective-is-basic.html
- **Diffie, W., & Hellman, M.** "New Directions in Cryptography." *IEEE Transactions on Information Theory* 22, 1976. https://doi.org/10.1109/TIT.1976.1055638

---

## Glossary

| Term | Definition |
|------|------------|
| **Bit** | The smallest unit of information: 0 or 1. |
| **Binary** | The base-2 number system, using only 0 and 1. |
| **Byte** | A group of 8 bits. |
| **Encoding** | An agreed rule for representing something as bits. |
| **Pixel** | One dot in a digital image. |
| **Compression** | Making data smaller, with or without losing detail. |
| **Transistor** | A tiny electronic switch controlled by electricity. |
| **Logic gate** | A circuit that outputs a bit according to a simple rule. |
| **Processor** | The part of a computer that carries out instructions. |
| **Cache** | Small, very fast memory inside the processor. |
| **RAM** | Main working memory; fast but lost when power is off. |
| **Storage** | Long-term memory, such as an SSD, kept when power is off. |
| **Operating system** | Software that manages hardware and runs programs. |
| **Abstraction** | Hiding the details of one layer so others can build on it. |
| **Packet** | A small chunk of data sent across a network. |
| **Router** | A device that forwards packets toward their destination. |
| **IP address** | A number that identifies a device on the internet. |
| **Protocol** | An agreed set of rules for communication. |
| **DNS** | The system that turns domain names into IP addresses. |
| **World Wide Web** | Linked pages and services accessed with browsers over the internet. |
| **Server** | A computer that provides a service to others. |
| **Encryption** | Scrambling data so only holders of the key can read it. |
| **Phishing** | Fake messages that trick people into giving passwords or money. |
| **Two-factor authentication** | Requiring a second proof besides a password. |
