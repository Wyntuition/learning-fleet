# Curriculum cross-check and fact check: Electrical shelves

Primers: all 24 in `library/electrician/` (12) and `library/electrical-engineering/` (12), with their card files.
Checked: 2026-12-14, by agent:claude-electrical-factcheck, scope facts. Recorded with `learn verify` on each primer.
Status stays `review` until wyn signs off.

## 1. Curriculum cross-check

Curricula used:

- **Engineering:** NCEES FE Electrical and Computer exam specification (17 knowledge areas); ABET Electrical Engineering program criteria.
- **Electrician:** NCCER Electrical 11th edition, Levels 1 to 4 (module lists from Pearson); PSI journeyman exam outline (General 13%, Wiring and Protection 25%, Wiring Methods 19%, Equipment for General Use 19%, Special Occupancies 13%, Special Equipment 6%, Special Conditions 6%); OSHA 10/30 construction.

| Curriculum area | Where it is covered | Result |
|---|---|---|
| FE: circuit analysis (KCL, KVL, Thevenin, Norton, nodal, mesh, RC, RL) | DC Circuits, AC Circuits | Norton, nodal and mesh, and RL time constant **added** |
| FE: linear systems, signal processing (Fourier, sampling, filters) | Signals and Systems | Covered |
| FE: electronics (diodes, BJT, MOSFET, op-amps) | Diodes and Transistors, Amplifiers and Op-Amps | Covered |
| FE: digital systems (logic minimization) | Digital Electronics | Karnaugh map bite **added** |
| FE: computer systems, software | Microcontrollers; Technology shelf | Covered |
| FE: power (machines, three-phase, power systems) | Motors, Generators and Transformers; Power Systems; Power Electronics | Covered |
| FE: electromagnetics | Fields, Waves and Antennas | Covered |
| FE: control systems (Bode, root locus) | Control Systems | Bode plot and root locus **added** |
| FE: communications (modulation, multiplexing, digital comms) | Signals and Systems (modulation) | FDM and TDM **added**; a full Communication Systems topic is **missing** (see section 3) |
| FE: math, probability, ethics, economics, materials | Mathematics and Thinking shelves | Outside these shelves |
| NCCER L1: safety, hand and power tools, construction drawings | Electrical Safety; Tools and Testing; Becoming an Electrician | Job-site hazards (falls, ladders, trenches, Focus Four) and Reading plans **added** |
| NCCER L1–2: conduit bending | Wires, Cables and Conduit | Bending conduit bite **added** |
| NCCER L2: electric lighting | Commercial and Industrial Wiring | Lighting systems bite **added** |
| NCCER L2–3: grounding, overcurrent, load calculations, conductor selection | Grounding; Breakers and Fuses; Load Calculations; Wires and Conduit | Covered |
| NCCER L3: motors, motor controls, transformers, hazardous locations, distribution, commercial services | Motors and Controls; Commercial and Industrial Wiring | Covered |
| NCCER L3–4: voice/data/video, fire alarm, HVAC controls, heat tracing, MV terminations | Not covered | Specialist modules; left out on purpose |
| NCCER L4 and exam "Special Equipment/Conditions": standby and emergency, health care | Commercial and Industrial Wiring | Covered (overview) |
| Exam "Special Equipment": solar PV, storage, EV chargers, pools | Only short mentions | **Missing** as a topic (see section 3) |

## 2. Fact check

Every number, code section, date and name in sections I to VIII, the Check Your Understanding answers, the cards and the references was checked. Worked examples were recomputed.

Sources: NFPA 70 (2026) change summaries (ECM, EC&M, IEC, IAEI, UL Code Authority); OSHA 29 CFR 1910 and 1926; NFPA 70E (2024); ESFI; BLS Occupational Outlook Handbook (May 2025 data, read 2026-12-14); Texas TDLR; 29 CFR 29.5; NCCER/Pearson module lists; NEMA MG 1; IEEE 1459, IEEE 1547, UL 1741; ERCOT and NERC event reports. Engineering formulas, constants and history dates were checked against standard textbook values from the checker's own knowledge, not page by page in each book.

### Fixes made

| # | Primer | Was | Now | Why |
|---|---|---|---|---|
| 1 | How the Electrical Code Works (text, diagram, table, misconception, glossary, card) | Chapters 5–7 "special" occupancies, equipment and conditions; Chapter 8 stands alone | 2026 titles: Specific Occupancies and Locations, Specific Equipment, Specific Conditions and Systems; Chapter 8 now only for communications outside and entering buildings, and Chapters 5–8 all modify Chapters 1–4 | The 2026 NEC renamed these chapters, moved limited-energy and in-building communications rules to Articles 720–750 and ended Chapter 8's independence (90.3). |
| 2 | Load Calculations (reference) | NCCER Level 2, load calculations | NCCER Level 3, module "Load Calculations – Branch and Feeder Circuits" | Pearson's 11th edition module list puts it in Level 3. |
| 3 | Diodes and Transistors | "The first transistors, from 1947, were bipolar"; Bardeen, Brattain and Shockley made it | The 1947 transistor was a point-contact device; Shockley's junction (bipolar) transistor followed (invented 1948, made 1951); Bardeen and Brattain made the first one in Shockley's group | Historical accuracy. |

Also changed in this pass: US spelling throughout (these are US shelves), and the curriculum gap bites in section 1, each with cards.

### Confirmed correct (sample)

ESFI 2,070 deaths (2011–2024); 70E boundaries and PPE categories; OSHA 1910.333 10 ft; Table 310.16 values; 83% dwelling rule (310.12); range Column C 8 kW; optional method 40%; EVSE 7,200 W; Article 130 energy management (new in 2026); 110.26 working space; GFPE 1,200 A and 1 s; emergency power within 10 s; Table 430.250 (10 hp, 460 V: 14 A) and Table 430.52 percentages; BLS $63,190 median, 821,000 jobs, 9% growth 2025–2035, 72,700 openings a year; Texas 8,000 and 12,000 hours; Ohm 1827, Kirchhoff 1845, Thévenin 1883, Steinmetz 1893, Black 1927, Nyquist 1928/1932, Shannon 1937/1949, Ziegler-Nichols 1942, Karnaugh 1953, Cooley-Tukey 1965, 741 op-amp 1968; ERCOT 59.3 Hz and 20 GW shed in 2021; copper skin depths; dipole 73 Ω and 2.15 dBi.

## 3. Check by hand

- **Two topics the curricula cover that the shelves lack:** Communication Systems (engineering) and Solar, Batteries, EV Chargers and Pools (electrician). Decision card asked wyn whether to add them.
- **NEC article numbers.** The 2026 NEC renumbered many articles. The primers cite the 2026 numbers where the change summaries confirm them, and section numbers that did not move.
- **Pay and job data** change each year (BLS updates around September).
- **Citations not machine-checked.** `learn check --citations` cannot run from cloud sessions (Crossref is blocked).

## 4. Second pass (2026-12-14, later): topics 25 and 26, and fixes the first pass missed

wyn chose "Add both". New primers, fact-checked and recorded: **Communication Systems** (engineering, tier 3) and **Solar, Batteries, EV Chargers and Pools** (electrician, tier 3). Each shelf now has 13 topics.

While researching the 2026 NEC for the new electrician topic, two errors were found in primers that the first pass had marked correct:

| # | Primer | Was | Now | Why |
|---|---|---|---|---|
| 4 | Load Calculations (text, diagram, table, quiz, cards, glossary, outline) | 3 VA per sq ft; optional method first 10 kVA at 100%; EVSE at nameplate or 7,200 W, whichever is larger; 12 months of data plus 25% | 2 VA per sq ft for services and feeders (120.41; 3 VA only to count branch circuits, 120.13); first 8 kVA (120.82); EVSE at 100% of nameplate (120.57); 12 months of data "under set conditions". Standard example now 27,925 VA, 116 A, 125 A service; optional 22,200 VA, 93 A, 100 A minimum | 2026 NEC changes (EC&M "Top 25 Changes" and "Changes to Dwelling Unit Calculations in the 2026 NEC"). The first pass checked these values against the 2023 edition. |
| 5 | Wiring a House | Outdoor emergency disconnect under 230.85 | Adds that in 2026 the service disconnect itself must be outdoors and marked "EMERGENCY DISCONNECT" (230.70) | 2026 NEC change (ECM, "Break the connection"). |

Lesson: for code numbers, check each value against a 2026 change summary, not only against what the code said before.

## 5. Cross-check against university EE programs and industry documents (2026-12-15)

**University programs.** Compared with the required EE core at MIT (6-5: Computation Structures, Electrical Circuits, Dynamical Systems and Control, plus EE tracks) and Georgia Tech (BSEE: Digital Design, Circuit Analysis, Signal Processing, Electromagnetics, Microelectronic Circuits, labs).

| University core course | Primer(s) | Result |
|---|---|---|
| Circuit analysis | DC Circuits, AC Circuits | Covered |
| Digital design and computation structures | Digital Electronics, Microcontrollers | Covered |
| Signals and signal processing | Signals and Systems | Covered |
| Electromagnetics | Fields, Waves and Antennas | Smith chart and network analyzer **added** |
| Microelectronic circuits and devices | Diodes and Transistors, Amplifiers and Op-Amps | Covered |
| Control | Control Systems | Covered |
| Power systems elective | Power Systems and Grids | Per-unit system, fault estimate and symmetrical components **added** |
| Communications elective | Communication Systems | Covered (topic 25) |
| Math, probability, programming | Thinking and Technology shelves | Outside these shelves |

**Industry documents.** Compared with what companies produce and use: TI and Analog Devices application notes and design guides, schematic and PCB design-review checklists, EMC and product-safety compliance (FCC Part 15, UL/IEC 62368-1), utility and plant engineering studies (IEEE 3000 series, IEEE 1584), and construction documents (submittals, O&M manuals, NETA testing).

| Industry practice | Result |
|---|---|
| Engineering studies (load flow, short circuit, coordination, arc flash) | **Added** to Power Systems and Grids |
| Submittals, manufacturer instructions (NEC 110.3(B)), O&M manuals | **Added** to Becoming an Electrician |
| Torque specs, NETA acceptance testing, panel schedules, one-lines, RFIs | Already covered |
| Datasheets, decoupling, ground planes | Already covered (Diodes and Transistors, Amplifiers) |
| PCB design, design reviews, EMC and safety compliance, product testing, manufacturing | **Missing**. A 14th engineering topic was proposed to wyn. |

**Topic 14 added (2026-12-15).** wyn said "add that". New primer **Designing Electronic Products** (`electrical-engineering.product-design`, tier 2): development stages (EVT, DVT, PVT), datasheets, schematics, BOM and design reviews, PCB layers and IPC-2221 trace width, layout (ground planes, return paths, decoupling), EMC (FCC Part 15, SDoC, CE), safety (UL 62368-1), reliability (derating, bathtub curve, MTBF), and production test (ICT, functional test, IPC-A-610, change control). It was fact-checked and recorded. Electrical Engineering now has 14 topics.
