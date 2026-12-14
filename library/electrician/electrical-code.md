---
type: concept-primer
title: How the Electrical Code Works
status: review
node: electrician.electrical-code
written: 2026-12-13
reviews:
  - date: 2026-12-14
    by: agent:claude-electrical-factcheck
    scope: facts
    notes: Checked every code article, number and date against the 2026 NEC change
      summaries (ECM, EC&M, IEC, UL). Fixed Chapter 5-8 structure.
---

# How the Electrical Code Works

Every wire, box and breaker in a US building is there because a rule says how it must be installed. Most of those rules come from one book: the National Electrical Code, or NEC. It is over 900 pages long, and new electricians often find it hard to read. But it has a clear structure and a consistent language, and once you know them you can find any rule in a few minutes. This primer explains what the code is and is not, how it is written and becomes law, how it is organized, how to read its rules, how to look something up, and how permits and inspections enforce it.

This primer teaches. It does not train or qualify you to do electrical work. It follows the 2026 NEC. Your area may use an earlier edition with local changes, so always check which code applies where you work.

Sister primers: [Electrical Safety](electrical-safety.md), [Tools, Meters and Testing](tools-and-testing.md), [Wires, Cables and Conduit](conductors-and-raceways.md), [Grounding and Bonding](grounding-and-bonding.md), [Becoming an Electrician](becoming-an-electrician.md)

---

## I. What the Code Is

### Purpose: a minimum for safety

The **National Electrical Code** is published by the National Fire Protection Association (NFPA) as standard NFPA 70. It was first published in 1897, after early electric lighting started many fires, and the NFPA has sponsored it since 1911 (NFPA 2025). Its own first article says its purpose is "the practical safeguarding of persons and property from hazards arising from the use of electricity" (NEC 90.1).

The NEC is a **minimum** standard. It says what is needed for safety, not what is convenient, efficient or good for future growth. A design that meets the code may still have too few outlets or no spare room in the panel. The code also says that it is not a design specification and not an instruction manual for untrained persons (NEC 90.1). It assumes that the reader already knows the trade.

### Scope: premises wiring

The NEC covers **premises wiring**: the wiring in and on buildings and other structures, from the point where the utility's service connects. That includes homes, offices, factories, parking lots, signs, swimming pools, electric-vehicle chargers and solar panels on a roof.

It does not cover the utility's own generation, transmission and distribution lines, which follow the **NESC** (National Electrical Safety Code, IEEE C2). It also does not cover ships, aircraft, cars or underground mines (NEC 90.2). The border between the NEC and the utility is usually the service point, where the utility's conductors meet the customer's.

---

## II. How the Code Is Made

### The three-year cycle

The NEC is revised every three years. The 2026 edition followed 2023 and 2020. Anyone can take part:

```mermaid
flowchart TD
  A["Public input:<br/>anyone proposes<br/>a change"] --> B["Code-making panels<br/>meet and vote:<br/>First Draft"]
  B --> C["Public comment<br/>on the draft"]
  C --> D["Panels vote again:<br/>Second Draft"]
  D --> E["NFPA technical<br/>meeting"]
  E --> F["Standards Council<br/>issues the new edition"]
```

The work is done by 18 **code-making panels**, each responsible for some of the articles (Hildreth 2026). Panel members come from many groups: electricians and contractors, inspectors, manufacturers, engineers, utilities, insurers and testing labs. Rules limit how many members can come from one interest group, so that no group controls a panel.

Anyone can send **public input** (a proposed change) with a reason, and later comment on the draft. Between editions, an urgent fix can be issued as a Tentative Interim Amendment (TIA). The NFPA lets anyone read the current code free online, though printed copies are sold.

---

## III. How the Code Becomes Law

### Adoption and amendments

The NFPA is a private organization. Its code is a model: it is not law until a government **adopts** it (Hildreth 2026). In the US, states, counties and cities decide whether and when to adopt each edition. Some adopt it as written. Some adopt it with local **amendment** changes, which have the same legal force as the rest of the code. Some states adopt a statewide code; others leave it to each city or county.

Adoption is slow. As of late 2026, many states had recently adopted the 2023 NEC. Others still used the 2020 edition, a few the 2017 edition, and a small number used rules based on even older editions (Hildreth 2026). So the newest edition is often not the one that applies on your job. Before you start work, find out which edition, and which local amendments, apply in that place.

### The authority having jurisdiction

The **authority having jurisdiction** (AHJ) is the organization or person who enforces the code in a place: usually the local building department or a state electrical inspector. The AHJ approves equipment and installations (NEC 110.2), interprets rules where they are unclear, and can grant special permission in some cases.

In practice, the inspector's reading of a rule is the one that counts on that job. If you disagree, you can ask for the code section they rely on and appeal through the local process. Good electricians build a working relationship with their inspectors and ask before they build something unusual.

---

## IV. How the Code Is Organized

### Chapters

The NEC is divided into an introduction (Article 90), nine chapters and informative annexes. Article 90 explains how the chapters relate (NEC 90.3):

```mermaid
flowchart TD
  G["Chapters 1–4<br/>apply to every installation"] --> S["Chapters 5–8<br/>add to or change<br/>the general rules<br/>for specific cases"]
  S --> T["Chapter 9 tables<br/>and the annexes<br/>support all of them"]
```

| Chapter | Title | Examples |
|---|---|---|
| 1 | General | Definitions (Article 100), general requirements (110), load calculations (120) |
| 2 | Wiring and Protection | Branch circuits, feeders, services, overcurrent protection, grounding |
| 3 | Wiring Methods and Materials | Conductors, cables, conduit, boxes |
| 4 | Equipment for General Use | Wiring devices, lights, appliances, motors, transformers |
| 5 | Specific Occupancies and Locations | Hazardous locations, health care facilities |
| 6 | Specific Equipment | EV chargers, swimming pools, solar PV |
| 7 | Specific Conditions and Systems | Emergency systems, other power sources, limited-energy and communications wiring inside buildings |
| 8 | Communications Systems: Outside and Entering Buildings | Antennas, cable TV and broadband where they enter a building |
| 9 | Tables | Conductor properties, conduit fill |

The key idea: Chapters 1–4 apply to everything. Chapters 5 to 8 cover **special occupancies**, equipment, conditions and systems (called "specific" in the 2026 titles), and they add to or change the general rules for particular cases. So for a swimming pool, you start with the general rules and then apply Article 680, which wins where it differs. Before 2026, Chapter 8 (communications) stood on its own unless it referred back. The 2026 edition moved most communications and other limited-energy rules into Articles 720 to 750 in Chapter 7, and left Chapter 8 with only systems outside and entering buildings. The **chapter** 9 tables give data such as conductor sizes and conduit fill. The informative annexes give examples and extra information, but they are not rules.

### Articles and sections

Each chapter is divided into **articles**, numbered by chapter: Article 210 (Branch Circuits) is in Chapter 2, and Article 680 (Swimming Pools) is in Chapter 6. Large articles are divided into parts (Part I, Part II, …).

Each article is divided into **sections**, written with a period: 210.8 is section 8 of Article 210. Sections are divided further into lettered and numbered lists in parentheses. So 210.8(A) means: Article 210, section 8, list item (A). **Example:** 210.8 covers ground-fault circuit-interrupter (GFCI) protection for people, and 210.8(A) lists the places in dwelling units where receptacles need it, such as bathrooms, kitchens, garages and outdoors.

### Mandatory and permissive language

The code uses exact words, defined in Article 90 (NEC 90.5):

- **Shall** and **shall not** mark a mandatory rule. You must do it, or must not.
- "Shall be permitted" marks a **permissive** rule: you may do this, but you do not have to.
- An **exception** follows a rule and says when that rule does not apply, or applies differently. Always read the exceptions; many answers are in them.
- An **informational note** explains or points to other documents. It is not a rule and cannot be enforced.

**Example:** A rule may say that receptacles *shall* have GFCI protection in a place. An exception after it may say that a receptacle for a particular appliance *shall be permitted* to have none, if certain conditions are met. The informational note may name the UL standard for GFCIs.

### Definitions

Words in the code often have a narrower meaning than in everyday speech. Since the 2023 edition, almost all definitions are in **Article 100** (NFPA 2025). For example, a "dwelling unit" is a home with permanent provisions for living, sleeping, cooking and sanitation. "Accessible (as applied to equipment)" means it can be reached without damaging the building, while "readily accessible" means it can be reached quickly, without a ladder or tools.

The difference can decide an inspection. A panel behind a stack of boxes may be accessible but not readily accessible. When a rule turns on a word, look up its **definition** in Article 100 before you decide.

### Listing and labeling

Most equipment must be **listed**: tested by a Nationally Recognized Testing Laboratory (NRTL), such as UL, CSA or Intertek (ETL), and included on that lab's list of equipment that meets a standard. Listed equipment is **labeled** with the lab's mark. The AHJ usually accepts listed equipment as approved.

The NEC requires listed or labeled equipment to be installed and used according to the instructions in its listing or labeling (NEC 110.3(B)). This makes the manufacturer's instructions part of the code. If the instructions for a light fixture say "use 90 °C supply wire", using 60 °C wire is a code violation, even if no NEC section names that fixture.

---

## V. Using the Code

### Looking up a rule

**Worked example:** A homeowner wants a new receptacle in an unfinished basement. Does it need GFCI protection?

```mermaid
flowchart TD
  A["Name the subject:<br/>receptacle, basement,<br/>dwelling, GFCI"] --> B["Search the index<br/>or table of contents"]
  B --> C["Read the section:<br/>210.8(A)"]
  C --> D["Check definitions<br/>in Article 100"]
  D --> E["Read every exception<br/>and related section"]
  E --> F["Check the local<br/>edition and amendments"]
```

1. Name the subject in the code's own words: a receptacle, in a dwelling unit, needing ground-fault protection.
2. Look in the **index** under "Ground-fault circuit interrupters", or scan the table of contents for Article 210 (Branch Circuits).
3. Read 210.8(A). Basements are on the list of dwelling-unit locations that need GFCI protection for receptacles (NFPA 70, 2026).
4. Check Article 100 if a word in the rule is unclear.
5. Read the exceptions under the item, and any related sections that it points to.
6. Confirm which edition and local amendments your AHJ uses. An older edition may word the list differently.

Answer: yes, the receptacle needs GFCI protection. Practice makes this fast. Many electricians tab their code book by article and highlight rules they use often.

### Permits and inspections

In most places, electrical work needs a **permit** from the AHJ before it starts. The permit lets the AHJ schedule inspections and keep a record. Typical inspections on a new building are:

- **Rough-in**: after boxes, cables and conduit are installed, but before walls and ceilings are closed, so the inspector can see the wiring.
- **Service**: the panel, grounding and service conductors. The utility usually will not connect power until the AHJ releases the service.
- **Final inspection**: after devices, fixtures and covers are installed and the system is working.

If the inspector finds a violation, they write a correction notice, and the work must be fixed and re-inspected. Work done without a permit can cause trouble when the building is sold or insured, and may have to be opened up for inspection. Many places let homeowners pull permits for their own homes; others allow only licensed electricians.

### Editions change

Each edition changes hundreds of rules. The 2026 edition made some large structural changes (EC&M 2025):

- Load calculations moved from Article 220 to a new **Article 120**, in Chapter 1, so they apply to all installations.
- Rules for systems over 1,000 V AC were reorganized into new articles.
- Rules for limited-energy (low-voltage) systems were consolidated.

When you move to a new edition, read a summary of the changes. Section numbers that you know by heart may have moved. Check the edition your AHJ enforces before you quote a number.

### Codes in other countries

The NEC is used in the US and, in adapted form, in some other countries in the Americas. Other places use their own codes:

- Canada uses the **Canadian Electrical Code** (CSA C22.1), revised on its own three-year cycle.
- The United Kingdom uses **BS 7671**, the IET Wiring Regulations.
- Much of the world bases its rules on IEC 60364.

The physics is the same everywhere, but the rules differ: voltages, plug types, how circuits are protected, and what is allowed in bathrooms. An electrician licensed in one country must learn the local code before working in another.

---

## VI. How We Know

- **The code itself.** Article 90 describes the code's purpose, scope and structure (NFPA 70, 2026).
- **The process record.** NFPA publishes every public input, panel statement and vote, so anyone can see why a rule changed.
- **Loss data.** Fire and injury data from the NFPA and the US Consumer Product Safety Commission show which hazards lead to new rules, such as GFCI and AFCI requirements.
- **Adoption records.** Organizations such as IAEI and NEMA track which edition each state uses (Hildreth 2026).
- **Limits.** How an AHJ reads a rule can vary, and local amendments differ. Code books and guides explain the common reading, not every local one.

---

## VII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "The NEC is federal law." | It is a model code. It is law only where a state or local government adopts it. |
| "Everyone uses the newest edition." | Many places use older editions, often with local amendments. |
| "Meeting code means the design is good." | The code is a minimum for safety, not a design guide. |
| "Informational notes are rules." | They explain; they are not enforceable. |
| "If the NEC doesn't mention it, anything goes." | 110.3(B) makes the listing instructions of the equipment enforceable. |
| "Chapter 6 rules are extra rules that only add to Chapter 2." | Chapters 5–8 can also change or override the general rules for their specific cases. |

---

## VIII. Open Questions

- **Cost versus safety.** Each new requirement, such as wider AFCI and GFCI protection, adds cost to housing. How to weigh the cost against the lives and property saved is argued in each cycle.
- **Faster change.** Solar, batteries, EV chargers and energy management systems change faster than a three-year cycle. How the code should keep up is open.
- **The 2029 restructure.** The 2026 edition includes an annex that previews further reorganization planned for 2029 (EC&M 2025). How it will change everyday use is not yet clear.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz electrician.electrical-code` to record how you did and schedule reviews.

1. [recall] What is the stated purpose of the NEC?
   <details><summary>Answer</summary>

   The practical safeguarding of persons and property from hazards arising from the use of electricity.
   </details>

2. [explain] Why might the 2026 NEC not apply to a job in 2027?
   <details><summary>Answer</summary>

   The NEC is law only where adopted. Many states and cities adopt editions years late, sometimes with amendments.
   </details>

3. [apply] What does the reference 680.22(A) mean?
   <details><summary>Answer</summary>

   Article 680 (Chapter 6, swimming pools), section 22, list item (A).
   </details>

4. [recall] What is the difference between "shall" and "shall be permitted"?
   <details><summary>Answer</summary>

   "Shall" is mandatory. "Shall be permitted" allows something but does not require it.
   </details>

5. [explain] A light fixture's instructions require 90 °C wire, but no NEC section names that fixture. Why is 60 °C wire still a violation?
   <details><summary>Answer</summary>

   110.3(B) requires listed equipment to be installed according to its listing instructions, which makes the instructions enforceable.
   </details>

6. [misconception] "Informational notes in the code must be followed." What is wrong?
   <details><summary>Answer</summary>

   Informational notes explain or give references. They are not rules and cannot be enforced.
   </details>

7. [apply] When must a rough-in inspection happen?
   <details><summary>Answer</summary>

   After boxes, cables and conduit are installed, but before walls and ceilings are closed, so the inspector can see the wiring.
   </details>

---

## Key References

- **NFPA.** *NFPA 70: National Electrical Code*, 2026 edition, Article 90 and Chapter 1. National Fire Protection Association, 2025. https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70
- **NCCER.** *Electrical Level 1 Trainee Guide*, 11th ed., module "Introduction to the National Electrical Code". Pearson, 2023. https://www.nccer.org/craft-catalog/electrical/
- **Holt, M.** *Understanding the National Electrical Code, Volume 1*, 2026 edition. Mike Holt Enterprises, 2025. https://www.mikeholt.com/
- **Hildreth, L.** "One Code, Fifty States: How the National Electrical Code Becomes Law." *IAEI Magazine*, 2026. https://iaeimagazine.org/standards/one-code-fifty-states-how-the-national-electrical-code-becomes-law/
- **EC&M.** "Top 25 Changes to the 2026 National Electrical Code." *EC&M*, 2025. https://ecmweb.com/national-electrical-code/article/55330438/top-25-changes-to-the-2026-national-electrical-code
- **IEEE.** *IEEE C2: National Electrical Safety Code*, 2023 edition. IEEE, 2022.
- **CSA Group.** *CSA C22.1: Canadian Electrical Code, Part I*, 2024. https://www.csagroup.org/
- **IET.** *BS 7671: Requirements for Electrical Installations (IET Wiring Regulations)*, 18th ed., amendment 3. IET, 2024.

---

## Glossary

| Term | Definition |
|------|------------|
| **National Electrical Code** | NFPA 70: the US model code for installing electrical systems. |
| **Minimum** | The code sets the least that safety requires, not the best design. |
| **Premises wiring** | Wiring in and on buildings and structures, from the service point. |
| **NESC** | The National Electrical Safety Code, for utility lines and stations. |
| **Code-making panel** | One of 18 committees that write and vote on parts of the NEC. |
| **Public input** | A proposed code change that anyone may submit. |
| **Adopt** | When a government makes a code edition its law. |
| **Amendment** | A local change to the model code, with the force of law. |
| **Authority having jurisdiction** | The office or person who enforces the code in a place. |
| **Chapter** | One of the nine main divisions of the NEC. |
| **Special occupancies** | Chapter 5 places (called "specific occupancies and locations" since 2026), such as hospitals and hazardous locations, with added rules. |
| **Article** | A division of a chapter on one subject, such as Article 210. |
| **Section** | A numbered rule within an article, such as 210.8. |
| **Shall** | The word that marks a mandatory rule. |
| **Permissive** | A rule that allows something without requiring it ("shall be permitted"). |
| **Exception** | Text after a rule that says when it does not apply or applies differently. |
| **Informational note** | Explanation in the code that is not enforceable. |
| **Article 100** | The article that holds the code's definitions. |
| **Listed** | Tested by a recognized lab and included on its list. |
| **Labeled** | Marked with a testing lab's label. |
| **Index** | The alphabetical list at the back of the code for finding rules. |
| **Permit** | Permission from the AHJ to do electrical work, with inspections. |
| **Rough-in** | The inspection of wiring before walls and ceilings are closed. |
| **Final inspection** | The inspection of the finished, working installation. |
| **Canadian Electrical Code** | CSA C22.1, the electrical code used in Canada. |
