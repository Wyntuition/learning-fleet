---
type: concept-primer
title: Atoms, Bonds, and Reactions
status: review
node: science.chemistry
written: 2026-11-25
reviews:
  - date: 2026-12-14
    by: agent:fact-checker
    scope: facts
    notes: "Fact check of the body, quiz answers, references and cards. Checked:
      Dates, names, numbers, Mendeleev predictions, gas-law figures, 8 quiz
      answers, cards. 4 fixed, 0 left for a person; see
      reports/fact-check/chemistry.md."
---
# Atoms, Bonds, and Reactions

Everything you can touch — your hands, the air, a loaf of bread, a smartphone — is built from fewer than a hundred kinds of atoms, combined and recombined. Chemistry is the science of how that works: why sodium, a metal that reacts violently with water, and chlorine, a poisonous gas, join to make table salt; why ice floats; why iron rusts and wood burns, but neither happens all at once. The rules turn out to be few. Atoms are held together by electric attraction, their electrons arrange themselves in shells, and reactions go where energy and entropy allow, at a speed set by the barriers in the way. This primer covers how chemists worked that out, and how far those few ideas reach.

Sister primers: [Electromagnetism and Light](electromagnetism-and-light.md), [How Science Works](how-science-works.md), [Cells and the Molecules of Life](cells-and-molecules.md), [Stars, Galaxies, and the Universe](cosmology.md), [Earth Systems: Rock, Water, and Air](earth-systems.md)

---

## I. Atoms

An **atom** is the smallest piece of an element that still behaves chemically like that element. Every atom has a tiny, dense **nucleus** of positively charged **protons** and uncharged **neutrons**, surrounded by much lighter, negatively charged **electrons**. The pieces were found one at a time: J. J. Thomson identified the electron in 1897, Ernest Rutherford inferred the nucleus in 1911 from Hans Geiger and Ernest Marsden's experiments firing alpha particles at gold foil, and James Chadwick found the neutron in 1932.

- The nucleus is roughly 100,000 times smaller across than the atom, yet holds more than 99.9% of its mass. An atom is mostly empty space, made to feel solid by its electrons.
- The number of protons, the **atomic number**, defines the element. Six protons is always carbon; eight is always oxygen.
- A neutral atom has as many electrons as protons. Chemistry is almost entirely about what those electrons do.

```mermaid
flowchart TD
  A["Atom"] --> N["Nucleus: tiny, more than 99.9% of the mass"]
  A --> E["Electrons: negative charge, around the nucleus"]
  N --> P["Protons: positive charge; their number is the atomic number"]
  N --> Ne["Neutrons: no charge; their number sets the isotope"]
```

### Isotopes

Atoms of the same element can carry different numbers of neutrons. These variants are **isotopes**, a name Frederick Soddy introduced in 1913 (from the Greek for "same place," because they share a box in the periodic table). Carbon-12, carbon-13, and carbon-14 all have six protons and behave almost identically in reactions, because the electrons are the same. They differ in mass, and carbon-14 is radioactive, which is what makes radiocarbon dating possible. Changing the nucleus itself — turning one element into another — is nuclear physics, not chemistry. That is why the alchemists could never make gold: no chemical reaction touches the nucleus.

### Were atoms real?

The idea of atoms is ancient, but the chemical version starts with John Dalton. In his notebooks of 1803, and in *A New System of Chemical Philosophy* (1808), Dalton proposed that each element is made of identical atoms with a characteristic weight, and that compounds form when atoms combine in small whole-number ratios. It explained why elements always combine in fixed proportions by weight.

For a century, though, many scientists treated atoms as a useful bookkeeping device rather than real objects. The chemist Wilhelm Ostwald was a prominent doubter. The decisive evidence came from a jiggle:

- In 1827 the botanist Robert Brown watched tiny particles from pollen grains dance restlessly in water under his microscope. Particles of ground glass and mineral dust did it too, so it was not life.
- In 1905 Albert Einstein showed that if water is made of molecules in constant thermal motion, their random kicks should make suspended particles wander by a predictable amount, depending on how many molecules there are in a given quantity of water.
- From 1908 Jean Perrin measured that wandering, and the way suspended particles settle, in painstaking experiments. His values for the number of molecules agreed with estimates from completely different phenomena.

Ostwald conceded in 1908 that the particulate nature of matter had been experimentally proved. Perrin received the 1926 Nobel Prize in Physics. Today scanning tunneling microscopes, invented in the early 1980s, image individual atoms on surfaces. In 1989 Donald Eigler and Erhard Schweizer at IBM used one to drag 35 xenon atoms into place, spelling out the company's name.

---

## II. The Periodic Table

By the 1860s chemists knew about sixty elements and had increasingly reliable atomic weights, helped by the 1860 Karlsruhe Congress, where Stanislao Cannizzaro showed how to derive consistent weights from Amedeo Avogadro's 1811 hypothesis. Several chemists noticed that properties repeat as you list elements by weight; some, including Lothar Meyer in 1864, even left gaps for missing elements, and Meyer later reached a table much like Mendeleev's independently. Dmitri Mendeleev's 1869 table stood out because he trusted the pattern over the data. He grouped elements by chemical behavior, swapped a few out of weight order (tellurium before iodine) when their chemistry demanded it, and left gaps for elements nobody had found.

In 1871 he went further than anyone before him and predicted detailed properties for three missing elements. They were found within fifteen years:

| Mendeleev's name | Found as | Discovered | How close? |
|------------------|----------|------------|------------|
| Eka-aluminium | Gallium | 1875, Paul-Émile Lecoq de Boisbaudran | Predicted density 5.9; first measurement was 4.7, but purified metal gave 5.935 |
| Eka-boron | Scandium | 1879, Lars Fredrik Nilson | Predicted atomic weight 44; measured about 45 |
| Eka-silicon | Germanium | 1886, Clemens Winkler | Predicted atomic weight 72 and density 5.5; measured 72.3 and 5.47 |

These were risky predictions in the full sense described in [How Science Works](how-science-works.md): specific numbers that could have failed.

### Reading the table

- **Rows (periods)** run left to right as atomic number rises. Metals sit on the left and in the middle; nonmetals on the upper right.
- **Columns (groups)** collect elements with similar chemistry. The alkali metals (lithium, sodium, potassium) all react vigorously with water. The halogens (fluorine, chlorine, bromine, iodine) all grab electrons aggressively. The noble gases (helium, neon, argon) barely react at all.
- In 1913 Henry Moseley used X-rays to show that the true ordering principle is atomic number — the charge on the nucleus — not weight. That explained Mendeleev's swaps.

```mermaid
flowchart LR
  T["Elements"] --> Me["Metals: left and middle"]
  T --> Ml["Metalloids: along the staircase line"]
  T --> Nm["Nonmetals: upper right"]
  Me --> AM["Alkali metals, group 1: Li, Na, K"]
  Me --> AE["Alkaline earth metals, group 2: Mg, Ca"]
  Me --> TM["Transition metals, middle block: Fe, Cu, Au"]
  Nm --> HA["Halogens, group 17: F, Cl, Br, I"]
  Nm --> NG["Noble gases, group 18: He, Ne, Ar"]
```

Today 118 elements are known. Element 118, oganesson, was named in 2016. Everything beyond uranium, and a few lighter ones, occurs naturally only in traces or not at all, and is made in reactors and accelerators.

---

## III. Why the Table Has Its Shape

Mendeleev did not know *why* properties repeat. The answer came from quantum physics in the 1910s and 1920s, the subject of the quantum primer in this library.

Electrons in an atom cannot have just any energy. They occupy **shells** at increasing distances from the nucleus, and each shell is divided into **subshells** that hold a fixed number of electrons: 2, 6, 10, or 14. A rule of quantum mechanics, the Pauli exclusion principle (1925), forbids two electrons from sharing the same state, so electrons cannot all pile into the lowest level. Each new element adds one electron to the next open slot.

```mermaid
flowchart LR
  s1["1s: 2"] --> s2["2s: 2"] --> p2["2p: 6"] --> s3["3s: 2"] --> p3["3p: 6"] --> s4["4s: 2"] --> d3["3d: 10"] --> p4["4p: 6"]
```

The order in which electrons fill subshells. Each box gives a subshell and how many electrons it holds; s, p, d and f subshells hold 2, 6, 10 and 14.

That sequence builds the table's shape directly. The blocks of the table are 2, 6, 10, and 14 columns wide, and the row lengths are 2, 8, 8, 18, 18, 32, and 32.

What matters for chemistry is the outermost layer, the **valence electrons**. Elements in the same column have the same arrangement of outer electrons, so they behave alike:

| Group | Outer electrons | Typical behavior |
|-------|-----------------|------------------|
| Alkali metals (sodium, potassium) | One, loosely held | Give it away easily; very reactive metals |
| Halogens (chlorine, fluorine) | One short of a full set | Grab an electron; very reactive nonmetals |
| Noble gases (neon, argon) | Full set | Little tendency to gain, lose, or share |

Two trends follow. Across a row, the nuclear charge grows while electrons fill the same shell, so atoms get smaller and hold their electrons more tightly. Down a column, each new shell sits farther out, so atoms get larger and outer electrons are easier to remove. This is why the most reactive metals are at the bottom left and the hungriest nonmetals at the top right.

---

## IV. Chemical Bonds

A **chemical bond** is a lasting attraction that holds atoms together. Every bond is electromagnetic: positively charged nuclei attracted to negatively charged electrons (see [Electromagnetism and Light](electromagnetism-and-light.md)). Bonding is what lowers the energy of a group of atoms compared with keeping them apart. There are three main styles.

| Bond | What happens to electrons | Typical between | Resulting material | Example |
|------|---------------------------|-----------------|--------------------|---------|
| **Ionic** | Transferred from one atom to another; the charged ions attract | A metal and a nonmetal | Hard, brittle crystals with high melting points; conduct when melted or dissolved | Table salt (sodium chloride) |
| **Covalent** | Shared in pairs between two atoms | Nonmetals | Discrete molecules (water, sugar) or giant networks (diamond) | Water, methane, DNA |
| **Metallic** | Outer electrons shared across the whole solid | Metals | Shiny, conductive, bendable | Copper wire, aluminum foil |

Sodium chloride is the classic ionic case. Sodium gives up its single outer electron and becomes Na⁺; chlorine takes it and becomes Cl⁻. The ions stack into a lattice in which each ion is surrounded by six of the opposite charge. Salt melts at about 801 °C because pulling that lattice apart means fighting electric attraction in every direction. There is no "molecule" of salt, only the lattice.

```mermaid
flowchart LR
  Na["Na atom: 1 outer electron"] -- "gives 1 electron" --> Cl["Cl atom: 7 outer electrons"]
  Na --> NaI["Na⁺ ion"]
  Cl --> ClI["Cl⁻ ion"]
  NaI --> L["Lattice: each ion surrounded by 6 of the opposite charge"]
  ClI --> L
```

The covalent bond was explained by Gilbert N. Lewis in 1916: two atoms can share a pair of electrons, each counting the pair toward its own outer shell. Atoms can share one, two, or three pairs (single, double, and triple bonds). In 1927 Walter Heitler and Fritz London used quantum mechanics to calculate why sharing lowers the energy of two hydrogen atoms, and Linus Pauling built that into a general theory of the chemical bond in the 1930s.

### Electronegativity and polarity

Ionic and covalent are two ends of a spectrum, not separate boxes. What decides where a bond falls is **electronegativity**: how strongly an atom pulls on shared electrons. Pauling put it on a numerical scale in 1932. Fluorine is the most electronegative element (3.98 on the modern scale), oxygen is high (3.44), hydrogen is middling (2.20), and cesium is the lowest (0.79).

- Equal pull (two identical atoms, as in O₂) gives a perfectly shared, **nonpolar** bond.
- Unequal pull gives a **polar covalent** bond: the electrons spend more time near the greedier atom, which becomes slightly negative while its partner becomes slightly positive. The O–H bonds in water are strongly polar.
- A very large difference, as between sodium and chlorine, means the electron is effectively handed over: an ionic bond.

---

## V. Molecular Shape and the Forces Between Molecules

### Shape

Electron pairs around an atom repel each other and spread as far apart as possible. That simple idea predicts the shapes of most small molecules:

- **Carbon dioxide** (O=C=O) is straight. Its two polar bonds point in opposite directions and cancel, so the molecule as a whole is nonpolar.
- **Methane** (CH₄) is a tetrahedron, with bond angles of about 109.5°.
- **Water** (H₂O) has two bonds and two unshared electron pairs on the oxygen. The result is a bent molecule, with an angle of about 104.5°. Because it is bent, the polar bonds do not cancel: water has a negative end (the oxygen) and a positive end (the hydrogens).

```mermaid
flowchart LR
  A["2 bonds, 0 lone pairs"] --> A2["Linear, 180°: CO₂"]
  B["4 bonds, 0 lone pairs"] --> B2["Tetrahedral, 109.5°: CH₄"]
  C["2 bonds, 2 lone pairs"] --> C2["Bent, 104.5°: H₂O"]
```

Electron pairs around the central atom, and the shape they produce.

Shape matters as much as composition. Your sense of smell, the action of drugs, and the work of enzymes all depend on molecules fitting together like keys and locks.

### Intermolecular forces

Bonds hold atoms together *within* a molecule. Much weaker attractions act *between* molecules, and they decide whether a substance is a gas, liquid, or solid at room temperature, and what dissolves in what.

| Force | Origin | Example |
|-------|--------|---------|
| **Dispersion (London) forces** | Momentary, shifting imbalances in any molecule's electron cloud induce matching imbalances in neighbors | Why large nonpolar molecules like wax are solid; how geckos cling to walls |
| **Dipole–dipole** | Permanently polar molecules line up positive end to negative end | Contributes to the attraction between polar molecules such as acetone |
| **Hydrogen bonds** | A hydrogen attached to oxygen, nitrogen, or fluorine is attracted to a lone pair on a neighboring molecule | Water's high boiling point; holding the two strands of DNA together |
| **Ion–dipole** | Ions attract the oppositely charged ends of polar molecules | Salt dissolving in water |

Geckos are a vivid case. In 2002 Kellar Autumn and colleagues showed that gecko toes stick equally well to water-repelling and water-attracting surfaces. That ruled out a water-film mechanism and pointed to dispersion forces acting through millions of microscopic hairs.

### Solids, liquids, and gases

Whether a substance is a solid, a liquid, or a gas depends on a contest between the attractions among its particles and the energy of their motion. Temperature is a measure of that motion.

| State | How the particles behave | Shape and volume |
|-------|--------------------------|------------------|
| **Solid** | Held in fixed positions; they only vibrate | Keeps its own shape and volume |
| **Liquid** | Close together but able to slide past each other | Takes the shape of its container; keeps its volume |
| **Gas** | Far apart, moving fast and freely; nitrogen molecules in room air average about 500 meters per second | Fills any container |

A **phase change** happens when the motion wins against the attractions, or loses to them. Melting and boiling take in heat; freezing and condensing give it out. While ice melts or water boils, the temperature stays steady, because the added heat goes into pulling particles apart rather than speeding them up. Some solids skip the liquid state: dry ice, solid carbon dioxide, turns straight into gas (sublimes) at −78.5 °C at normal pressure.

The boiling point depends on the pressure above the liquid. At the top of Mount Everest, where the air pressure is about a third of that at sea level, water boils at about 70 °C, too cool to cook food well. A pressure cooker does the reverse: it raises the pressure, so water boils at about 120 °C. Boiling also changes volume enormously. A gram of liquid water takes up about one milliliter; as steam at 100 °C it fills about 1.7 liters.

### Gases: pressure, volume, and temperature

Gases follow simple laws, because their molecules are so far apart that the attractions between them hardly matter. **Pressure** is the push of countless molecules hitting the walls of their container.

- **Boyle's law (1662).** At constant temperature, squeeze a gas into half the volume and its pressure doubles. Pressure times volume stays the same.
- **Charles's law (1787, published by Joseph Louis Gay-Lussac in 1802).** At constant pressure, a gas expands in proportion to its absolute temperature. That is why a balloon shrinks in a freezer and car tire pressure rises on a hot day.
- **Absolute zero.** Extend Charles's law downward and the volume would reach zero at −273.15 °C. The kelvin scale starts there, so 0 K is absolute zero and 0 °C is 273.15 K.
- **Avogadro's hypothesis (1811).** Equal volumes of gases at the same temperature and pressure hold equal numbers of molecules. A mole of any gas at 0 °C and normal pressure takes up about 22.4 liters.

```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2563eb, #dc2626"}}}}%%
xychart-beta
  title "Boyle's law: pressure against volume, temperature fixed"
  x-axis "Volume (liters)" [1, 2, 3, 4, 5, 6]
  y-axis "Pressure (atmospheres)" 0 --> 7
  line [6, 3, 2, 1.5, 1.2, 1]
```

The laws combine into the **ideal gas law**, written PV = nRT: pressure times volume equals the amount of gas (in moles) times a constant times the absolute temperature. The **kinetic molecular theory**, developed by James Clerk Maxwell and Ludwig Boltzmann from the 1860s, explains it: gas molecules are tiny, move in straight lines between collisions, and their average energy of motion is proportional to the absolute temperature. Heat a gas and its molecules move faster, hit the walls harder and more often, and the pressure rises.

Real gases depart from the ideal law when they are squeezed hard or cooled until the molecules' own size and their attractions start to matter. Johannes Diderik van der Waals added both corrections in 1873; cool a gas below its critical temperature and squeeze it, and it condenses into a liquid.

### Why water is weird

Each water molecule can form hydrogen bonds with up to four neighbors, and that one fact produces a string of anomalies:

- **High boiling point.** Hydrogen sulfide (H₂S), a heavier molecule with a similar shape, boils at about −60 °C. Water, held together by hydrogen bonds, boils at 100 °C. Without them, Earth would have little liquid water.
- **Ice floats.** When water freezes, hydrogen bonds lock molecules into an open hexagonal lattice that is about 9% less dense than the liquid. Lakes freeze from the top down, and the ice insulates the water below, so fish survive winter. Liquid water is densest at about 4 °C.
- **Large heat capacity.** Warming water means disrupting hydrogen bonds, so it absorbs a lot of heat for a small temperature rise. Oceans moderate climate; sweat cools you.
- **A powerful solvent.** Its polar ends surround and separate ions and other polar molecules. That is why so much of the chemistry of life happens in water.

### Like dissolves like, and soap

Polar substances mix with polar ones; nonpolar with nonpolar. Oil and water separate because water molecules attract each other far more than they attract oil. **Soap** bridges the gap. A soap molecule has a charged head that is attracted to water and a long hydrocarbon tail that mixes with grease. In water, soap molecules gather around oily dirt with their tails inward and heads outward, forming tiny spheres called **micelles** that rinse away.

```mermaid
flowchart LR
  S["Soap molecule"] --> H["Charged head: attracted to water"]
  S --> Tl["Hydrocarbon tail: mixes with grease"]
  H --> Mi["Micelle: heads face the water outside"]
  Tl --> Mi2["Tails point in and hold the grease in the middle"]
  Mi --> R["Water carries the micelle away"]
  Mi2 --> R
```

Soap is made by heating fats with a strong base (lye), a reaction known since antiquity.

---

## VI. Reactions: Rearranging Atoms

In a **chemical reaction**, bonds break and new bonds form. Atoms are rearranged into new substances, but no atom is created, destroyed, or turned into another element.

Antoine Lavoisier made this the foundation of chemistry by weighing everything, including the gases that earlier chemists had let escape. He showed that burning, and the slow conversion of heated metals into powdery "calxes," are combination with oxygen, which overturned the older theory that burning released a substance called "phlogiston." In his *Traité élémentaire de chimie* (1789) he stated the principle outright: in every operation there is an equal quantity of matter before and after. This is the **conservation of mass**. When a log burns, the ash weighs less than the log because most of the mass leaves as carbon dioxide and water vapor. Those gases also contain the oxygen taken from the air, so the ash and gases together weigh as much as the log plus that oxygen. When iron rusts, it gets heavier, because it gains oxygen (and water) from the air.

A **chemical equation** is an atom count. Burning natural gas:

> CH₄ + 2 O₂ → CO₂ + 2 H₂O

In words: one methane molecule and two oxygen molecules become one carbon dioxide and two water molecules. Count both sides and you find one carbon, four hydrogens, and four oxygens.

```mermaid
flowchart LR
  R["CH₄ + 2 O₂<br/>1 C · 4 H · 4 O"] -- "bonds break and re-form" --> P["CO₂ + 2 H₂O<br/>1 C · 4 H · 4 O"]
```

Balancing an equation is just making the atoms add up, which is Lavoisier's principle in shorthand.

### The mole: counting by weighing

Atoms are far too small to count one by one, so chemists count them in batches, the way a bank counts coins by weighing a bag. The batch is the **mole**, and since 2019 it has been defined as exactly 6.02214076 × 10²³ particles, the **Avogadro number**. The number is chosen so that a mole of a substance weighs, in grams, about what one of its molecules weighs in atomic mass units. A mole of carbon-12 is 12 grams. A mole of water is about 18 grams, a little more than a tablespoon. So the equation above also reads: 16 grams of methane react with 64 grams of oxygen. That is how a recipe written in molecules becomes a recipe you can weigh.

---

## VII. Why Reactions Happen: Energy and Entropy

Some reactions run on their own once started: wood burns, iron rusts, baking soda fizzes in vinegar. Others never go without a push: water does not spontaneously split into hydrogen and oxygen. What decides the direction?

### Bond energy

Breaking a bond always *costs* energy; forming one always *releases* it. A reaction gives off heat (**exothermic**) when the bonds formed are, overall, stronger than the bonds broken. It absorbs heat (**endothermic**) when the reverse is true. Burning methane releases energy not because breaking methane's bonds frees energy, but because the bonds in carbon dioxide and water are more stable than those in methane and oxygen.

```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2563eb, #dc2626"}}}}%%
xychart-beta
  title "Energy during a reaction"
  x-axis ["Reactants", "Bonds breaking", "Top of barrier", "Bonds forming", "Products"]
  y-axis "Energy" 0 --> 120
  line [60, 85, 100, 55, 20]
  line [20, 70, 100, 80, 60]
```

The blue line ends lower, so it is exothermic: the products hold less energy than the reactants, and the difference comes out as heat. The red line ends higher, so it is endothermic: it takes in heat.

### Entropy and free energy

Energy is only half the story. The thermodynamics primer in this library introduces **entropy**, a measure of how many ways energy and matter can be arranged; the second law says the total always tends to increase. Chemical reactions answer to both factors. In the 1870s Josiah Willard Gibbs combined them into a single quantity now called **Gibbs free energy**. At constant temperature and pressure, a reaction can proceed on its own only if it lowers the free energy. Schematically:

> change in free energy = change in heat content − (temperature × change in entropy)

In words: a reaction is favored if it releases heat, if it increases entropy, or both — and the higher the temperature, the more entropy counts.

- Most burning releases a great deal of heat, so it is strongly favored.
- An instant cold pack absorbs heat as ammonium nitrate dissolves. It runs anyway because dissolving greatly increases entropy.
- Ice melting absorbs heat, and the entropy gain wins only above 0 °C. Below that, the heat released by freezing wins. Temperature tips the balance.

Living things constantly build complex, low-entropy molecules. They do it by coupling each unfavorable step to a strongly favorable one, ultimately powered by sunlight or food. Life does not break the second law; it pays for its order.

### Equilibrium

Many reactions run both ways at once. They settle at **equilibrium**, a state where forward and reverse reactions proceed at equal rates and the amounts stop changing, though molecules keep reacting. Free energy determines where that balance lies. Adding more of a reactant, removing a product, or changing temperature or pressure shifts it.

```mermaid
flowchart LR
  A["Add a reactant"] --> F["Shifts toward products"]
  B["Remove a product"] --> F
  C["Raise the temperature"] --> H["Shifts toward the side that absorbs heat"]
  D["Raise the pressure of a gas mixture"] --> G["Shifts toward the side with fewer gas molecules"]
```

This rule of thumb is named after Henry Le Chatelier, who stated it in 1884: an equilibrium shifts to partly undo a change. Industrial chemists exploit this constantly.

---

## VIII. How Fast: Rates, Activation Energy, and Catalysts

Free energy tells you whether a reaction *can* go. It says nothing about how fast. Diamond is less stable than graphite at Earth's surface, yet diamonds do not crumble into pencil lead in any span of time that matters to people. Paper is thermodynamically eager to burn in air, yet a book on a shelf does not burst into flames.

The reason is the **activation energy**: to react, molecules must collide hard enough, and in the right orientation, to distort and break existing bonds before new ones can form. Svante Arrhenius described this energy barrier in 1889. A lit match supplies enough heat to get some molecules over the barrier; the heat released then keeps the fire going.

```mermaid
%%{init: {"themeVariables": {"xyChart": {"plotColorPalette": "#2563eb, #dc2626"}}}}%%
xychart-beta
  title "Activation energy, with and without a catalyst"
  x-axis ["Reactants", "Climbing", "Transition state", "Falling", "Products"]
  y-axis "Energy" 0 --> 120
  line [50, 85, 110, 60, 20]
  line [50, 62, 75, 45, 20]
```

The hump is the activation energy. The lower, red line is the same reaction with a catalyst: the start and end are unchanged, only the barrier is lower.

Reactions go faster with:

| Factor | Why | Everyday example |
|--------|-----|------------------|
| **Higher temperature** | More molecules have enough energy to clear the barrier | Refrigerators slow spoilage; a common rule of thumb is that many reactions near room temperature roughly double in rate for each 10 °C rise |
| **Higher concentration** | More frequent collisions | Fire burns fiercely in pure oxygen |
| **More surface area** | More molecules exposed | Flour dust can explode, though a bag of flour only smolders |
| **A catalyst** | Provides an alternative pathway with a lower barrier | Catalytic converters; enzymes |

### Catalysts

A **catalyst** speeds a reaction without being used up. It does not change which way the reaction is favored or where equilibrium lies; it just helps both directions get there faster. Car catalytic converters use platinum-group metals to turn carbon monoxide and unburned fuel into carbon dioxide and water. The Haber–Bosch process, which makes ammonia from nitrogen in the air using an iron-based catalyst at high temperature and pressure, was demonstrated by Fritz Haber in 1909 and industrialized by Carl Bosch's team at BASF by 1913. The environmental scientist Vaclav Smil estimated in 2001 that fertilizer from this process is what keeps roughly 40% of humanity fed.

**Enzymes** are life's catalysts, mostly proteins folded so that their active site cradles the reacting molecules in just the right position. Their speed-ups can be staggering. In 1995 Anna Radzicka and Richard Wolfenden studied a step in making the building blocks of DNA and RNA; in plain water at room temperature, a reaction of this kind takes about 78 million years to half-complete. The enzyme that catalyzes it does the job in about 18 milliseconds, a factor of about 10¹⁷. Enzymes depend on their shape, which is why high fever, strong acid, or cooking can destroy their function. A boiled egg turns solid because heat unfolds its proteins, which then tangle together.

---

## IX. Acids, Bases, and pH

Acids taste sour and dissolve some metals; bases taste bitter and feel slippery. In the 1880s Arrhenius explained acids as substances that release hydrogen ions (H⁺) in water, and bases as substances that release hydroxide ions (OH⁻). In 1923 Johannes Brønsted and Thomas Lowry independently generalized this: an **acid** donates a proton (a hydrogen ion) and a **base** accepts one. When they meet they **neutralize** each other, often making water and a salt. An antacid neutralizes excess stomach acid; baking soda (a base) reacting with vinegar or buttermilk (acids) releases the carbon dioxide that makes batter rise.

### The pH scale

In 1909 Søren Sørensen, working at the Carlsberg Laboratory in Copenhagen, introduced **pH** to express hydrogen ion concentration compactly. pH 7 is neutral (pure water at 25 °C); lower is acidic, higher is basic. The scale is logarithmic: each step of one unit is a **tenfold** change in hydrogen ion concentration, so pH 3 has a hundred times the hydrogen ion concentration of pH 5.

| Substance | Approximate pH |
|-----------|----------------|
| Stomach acid | 1.5–3.5 |
| Lemon juice | About 2 |
| Black coffee | About 5 |
| Pure water | 7 |
| Human blood | 7.35–7.45 |
| Seawater | About 8.1 |
| Household ammonia | About 11–12 |
| Drain cleaner (lye) | 13–14 |

Your body holds blood pH in that narrow range using **buffers**, mixtures of weak acids and bases that soak up added acid or base. The oceans have absorbed much of the carbon dioxide from fossil fuels; dissolved CO₂ forms carbonic acid, and surface seawater has become measurably more acidic since the industrial revolution, which makes it harder for corals and shellfish to build their skeletons and shells.

**Strength is not concentration.** A *strong* acid, like hydrochloric acid, gives up essentially all its protons in water; a *weak* acid, like the acetic acid in vinegar, gives up only a small fraction. A dilute strong acid can be milder than a concentrated weak one.

---

## X. Oxidation and Reduction

The word **oxidation** began as "combining with oxygen." Chemists later realized that what matters is the movement of electrons. Oxidation is *losing* electrons; **reduction** is *gaining* them. One cannot happen without the other: whatever is oxidized hands its electrons to something that is reduced. These **redox** reactions are everywhere.

- **Rust.** Iron gives up electrons to oxygen, with water's help, forming hydrated iron oxide. Salt speeds rusting because salty water conducts electric charge better. Aluminum and stainless steel resist corrosion because a thin, tight oxide layer forms on their surface and seals out further attack.
- **Combustion.** Fuels such as wood, gas, and wax are oxidized rapidly by oxygen, releasing heat and light.
- **Respiration.** Your cells oxidize glucose to carbon dioxide and water — the same overall reaction as burning sugar. Instead of releasing the energy as a flame, enzymes break it into many small steps and capture much of it in a molecule called ATP. Lavoisier and Pierre-Simon Laplace showed in the early 1780s that the heat an animal gives off matches a slow combustion. **Photosynthesis** runs the reverse, using sunlight to reduce carbon dioxide into sugar.
- **Batteries.** A battery separates the two halves of a redox reaction and forces the electrons to travel from one to the other through an external wire, where they do work. Alessandro Volta built the first battery in 1800 from stacked discs of two metals separated by brine-soaked cloth. The lithium-ion battery in your phone grew out of work by M. Stanley Whittingham in the 1970s, John Goodenough's roughly four-volt cobalt oxide electrode in 1980, and Akira Yoshino's safer carbon-based design in 1985. The three shared the 2019 Nobel Prize in Chemistry.

```mermaid
flowchart LR
  An["Anode: oxidized, loses electrons"] -- "electrons flow through the wire" --> Ld["Device: the electrons do work"]
  Ld --> Ca["Cathode: reduced, gains electrons"]
  Ca -. "ions move through the electrolyte" .- An
```

---

## XI. Carbon and the Chemistry of Life

Of all the elements, carbon is the great builder. It forms four bonds, and it bonds strongly to itself, so carbon atoms can link into chains, branches, and rings of almost any size, decorated with hydrogen, oxygen, nitrogen, and a few others. In 1857–1858 August Kekulé proposed that carbon is four-bonding and that carbon atoms link into chains, an idea Archibald Scott Couper reached independently in 1858. This explained the bewildering variety of carbon compounds. **Organic chemistry**, the chemistry of carbon compounds, is the largest branch of chemistry.

The name is historical. In 1828 Friedrich Wöhler made urea, a substance known from urine, out of inorganic starting materials. Textbooks often say this single experiment killed "vitalism," the idea that living things' chemicals require a special life force. Historians find the story was slower: vitalism faded over decades as more such syntheses accumulated, and Wöhler himself was no crusader against it.

### Small differences, big consequences

- **Functional groups.** Small clusters of atoms give molecules their character. An –OH group makes an alcohol; a –COOH group makes an acid, like the acetic acid in vinegar.
- **Shape.** Starch and cellulose are both long chains of glucose. They differ only in the geometry of the links. You can digest starch (bread, potatoes) but not cellulose (wood, cotton), because your enzymes fit one linkage and not the other.
- **Handedness.** Some molecules come in mirror-image forms, like left and right hands. The two forms of carvone smell different: one like spearmint, the other like caraway.
- **Polymers.** Long repeating chains make plastics, proteins, DNA, and rubber.

About 96% of the mass of your body is just four elements — oxygen, carbon, hydrogen, and nitrogen — mostly arranged as water, proteins, fats, carbohydrates, and nucleic acids. Cooking is applied organic chemistry. The browning of toast, roasted coffee, and seared steak comes from reactions between sugars and amino acids, first described by Louis-Camille Maillard in 1912.

---

## XII. How We Know

- **Lavoisier's balance (1770s–1789).** Careful weighing, including gases, showed mass is conserved in reactions and that burning is combination with oxygen.
- **Definite and multiple proportions (Joseph Proust in the 1790s; Dalton, 1803–1808).** A compound always contains its elements in the same proportions by weight, and when two elements form several compounds, those proportions stand in small whole-number ratios — exactly what discrete atoms would produce.
- **Mendeleev's predictions (1871).** Gallium (1875), scandium (1879), and germanium (1886) turned up with the properties his table demanded.
- **Brownian motion (Einstein 1905, Perrin from 1908).** Measurements of jiggling particles gave values for the number of molecules that matched estimates from more than a dozen independent phenomena. Holdouts, Ostwald among them, accepted atoms.
- **Moseley's X-rays (1913).** The X-ray frequencies of elements stepped up by regular increments, revealing atomic number as nuclear charge and the true ordering of the table.
- **X-ray crystallography (1913).** William Lawrence Bragg's analysis of rock salt showed no sodium chloride molecules, only an alternating lattice of ions. Some chemists resisted for years; in 1927 the chemist Henry Armstrong called the idea "repugnant to common sense."
- **Quantum chemistry (1916–1930s).** Lewis's shared electron pair, the Heitler–London calculation for hydrogen (1927), and Pauling's work explained bonding from first principles.
- **Breaking the "inert" rule (1962).** Neil Bartlett mixed xenon with platinum hexafluoride and made the first noble gas compound, showing that full outer shells make atoms reluctant, not incapable.
- **Seeing atoms (1980s onward).** Scanning tunneling microscopes, invented by Gerd Binnig and Heinrich Rohrer, image individual atoms on surfaces and can move them one by one.

---

## XIII. Common Misconceptions

| Misconception | Reality |
|---------------|---------|
| "Chemicals are bad; natural is safe." | Everything is made of chemicals, including water, air, and you. Toxicity depends on the substance and the dose, not whether it came from a plant or a factory. |
| "Breaking bonds releases energy." | Breaking a bond always costs energy. Reactions like burning release energy because the new bonds formed are stronger than the old bonds broken. |
| "Atoms *want* a full outer shell, and noble gases can't react." | Atoms don't want anything; arrangements with lower energy are more likely. Full shells make atoms much less reactive, not completely inert — xenon compounds have been made since 1962. |
| "Salt is made of NaCl molecules." | Ionic compounds are lattices of alternating ions with no individual molecules, as X-ray crystallography showed in 1913. |
| "When wood burns, matter is destroyed." | Mass is conserved. Most of the wood's mass leaves as invisible carbon dioxide and water vapor; collect them and the totals balance. |
| "The bubbles in boiling water are air, or hydrogen and oxygen." | They are water vapor. Boiling is a physical change; no water molecules are broken apart. |
| "A catalyst is used up, or makes impossible reactions happen." | A catalyst is regenerated and only speeds up reactions that are already favorable. It lowers the barrier without changing where the reaction ends up. |
| "If a reaction is favorable, it happens quickly." | Thermodynamics sets the direction, not the speed. Diamond is less stable than graphite, and paper is primed to burn, yet both last for ages without a push over the activation barrier. |
| "Strong acid means concentrated acid." | Strength is how completely an acid gives up its protons; concentration is how much is dissolved. A dilute strong acid can be milder than a concentrated weak one. |
| "Electrons orbit the nucleus like planets." | Electrons occupy orbitals — regions where they are likely to be found — described by quantum mechanics, not tidy circular paths. |

---

## XIV. Open Questions

- **Predicting chemistry from scratch.** The underlying equations have been known since the 1920s, but solving them exactly for anything beyond small molecules is impossibly expensive. Approximate computer methods and, increasingly, machine learning fill the gap; the 2024 Nobel Prize in Chemistry recognized computational protein design and AI-based protein structure prediction. How far such tools can go in discovering new materials and drugs is open.
- **The end of the periodic table.** How heavy can an element be? The heaviest known elements decay within seconds or less, and in very heavy atoms the inner electrons move so fast that relativity distorts their behavior. The same effects help explain why gold is yellow and mercury is liquid. Whether the familiar periodic patterns hold for the heaviest elements is still being tested, a few atoms at a time.
- **Gentler catalysts.** Haber–Bosch needs high temperature and pressure and consumes large amounts of energy, mostly from natural gas. Soil bacteria fix nitrogen at room temperature with the enzyme nitrogenase, and exactly how it does so is not fully understood.
- **The origin of life.** Which chemical pathways turned simple molecules on the early Earth into self-copying systems remains one of science's great unsolved problems.
- **Water itself.** Some of water's anomalies, especially in supercooled water below its freezing point, are still debated, including whether liquid water can exist in two distinct forms.

---

## Check Your Understanding

Answer each question before opening its answer. Run `bun run learn -- quiz science.chemistry` to record how you did and schedule reviews.

1. [recall] What did Mendeleev do that earlier element tables did not, and how was it confirmed?
   <details><summary>Answer</summary>

   He trusted the pattern of chemical behavior over the data far enough to turn its gaps into detailed, testable predictions. Earlier tables, such as Lothar Meyer's of 1864, had already shown the repeating pattern and even left a few gaps, but in 1871 Mendeleev predicted the properties of three missing elements in detail. Gallium (1875), scandium (1879), and germanium (1886) were found with properties very close to his predictions, such as germanium's atomic weight of about 72 and density of about 5.5.
   </details>

2. [explain] Why do elements in the same column of the periodic table behave alike?
   <details><summary>Answer</summary>

   Chemistry is governed by the outermost (valence) electrons. Because electrons fill shells and subshells in a fixed order, elements in the same column end up with the same arrangement of outer electrons. Sodium and potassium both have one loosely held outer electron, so both give it away readily and react vigorously with water.
   </details>

3. [explain] Why is water polar while carbon dioxide is not, even though both have polar bonds?
   <details><summary>Answer</summary>

   Shape. Carbon dioxide is straight, so its two polar bonds point in opposite directions and cancel. Water is bent, at about 104.5°, because of the two unshared electron pairs on the oxygen, so its polar O–H bonds do not cancel. Water ends up with a slightly negative oxygen end and a slightly positive hydrogen end.
   </details>

4. [apply] Grease on a pan won't rinse off with water, but it comes off with dish soap. What is the soap doing?
   <details><summary>Answer</summary>

   Grease is nonpolar and water is polar, and like dissolves like, so they don't mix. A soap molecule has a charged head attracted to water and a long hydrocarbon tail that mixes with grease. Soap molecules surround the grease, tails inward and heads outward, forming micelles that the water carries away.
   </details>

5. [misconception] "Food gives us energy because breaking the chemical bonds in sugar releases energy." What is wrong with this?
   <details><summary>Answer</summary>

   Breaking a bond always costs energy. Respiration releases energy because the bonds formed in the products, carbon dioxide and water, are more stable overall than the bonds broken in glucose and oxygen. The energy comes from the net exchange, not from the breaking.
   </details>

6. [explain] Burning paper strongly releases energy, so why doesn't a book on a shelf catch fire on its own, and what does a match change?
   <details><summary>Answer</summary>

   Favorable is not the same as fast. To react, molecules must first clear an activation energy barrier, and at room temperature almost none have enough energy to do so. A match heats some of the paper enough to get molecules over the barrier, and the heat released by burning then keeps pushing more over, so the fire sustains itself.
   </details>

7. [misconception] A log weighs far more than the ash left after it burns. Does that mean burning destroys matter?
   <details><summary>Answer</summary>

   No. Mass is conserved in chemical reactions, as Lavoisier showed by weighing everything, including the gases. Most of the log's atoms combine with oxygen and leave as carbon dioxide and water vapor. Capture those gases and the ash plus gases weigh exactly as much as the log plus the oxygen it consumed.
   </details>

8. [explain] What do rusting, a burning candle, a working battery, and your own cells' use of food have in common?
   <details><summary>Answer</summary>

   All are oxidation–reduction reactions, in which electrons move from one substance to another. Iron, wax, and glucose are oxidized (lose electrons) while something else, usually oxygen, is reduced (gains them). A battery separates the two halves so the electrons must flow through an external circuit; your cells break the process into small enzyme-controlled steps and capture the energy as ATP.
   </details>

9. [apply] A sealed bag of chips puffs up when you drive up a mountain. Why?
   <details><summary>Answer</summary>

   Air pressure outside the bag becomes lower as you go higher. The gas inside the bag stays the same in amount and in temperature, so it expands until its pressure equals the pressure outside. At a constant temperature, the pressure of a gas multiplied by its volume stays the same (Boyle's law), so lower pressure gives a larger volume.
   </details>

10. [apply] Lemon juice has a pH of about 2. Black coffee has a pH of about 5. How many times more hydrogen ions does lemon juice have than coffee?
    <details><summary>Answer</summary>

    About 1,000 times more. The pH scale is logarithmic: each step of 1 pH unit is a factor of 10 in the concentration of hydrogen ions. The difference here is 3 units, so the factor is 10 × 10 × 10 = 1,000.
    </details>

---

## Key References

- **Lavoisier, A.** *Traité élémentaire de chimie.* Paris, 1789. English translation by Robert Kerr, *Elements of Chemistry*, Edinburgh, 1790 (Dover reprint, 1965). Conservation of mass and the new chemistry of oxygen.
- **Dalton, J.** *A New System of Chemical Philosophy,* Part I. London, 1808. https://doi.org/10.5479/sil.324338.39088000885681 — the chemical atomic theory.
- **Mendeleev, D.** "Die periodische Gesetzmässigkeit der chemischen Elemente." *Annalen der Chemie und Pharmacie,* Supplementband 8, 133–229, 1871 (German translation of his 1871 Russian paper). The periodic law and the predicted elements.
- **Einstein, A.** "Über die von der molekularkinetischen Theorie der Wärme geforderte Bewegung von in ruhenden Flüssigkeiten suspendierten Teilchen." *Annalen der Physik* 17, 549–560, 1905. https://doi.org/10.1002/andp.19053220806 — the theory of Brownian motion.
- **Perrin, J.** *Les Atomes.* Paris: Félix Alcan, 1913. English translation by D. Ll. Hammick, *Atoms*, Constable, 1916. The experimental case for molecules.
- **Lewis, G. N.** "The Atom and the Molecule." *Journal of the American Chemical Society* 38, 762–785, 1916. https://doi.org/10.1021/ja02261a002 — the shared electron pair bond.
- **Pauling, L.** *The Nature of the Chemical Bond.* Cornell University Press, 1939. Electronegativity and the quantum theory of bonding.
- **Scerri, E.** *The Periodic Table: Its Story and Its Significance,* 2nd edition. Oxford University Press, 2019. https://doi.org/10.1093/oso/9780190914363.001.0001 — history and meaning of the table.
- **Atkins, P.** *Chemistry: A Very Short Introduction.* Oxford University Press, 2015. A compact conceptual tour of the subject.
- **Flowers, P., Theopold, K., Langley, R. & Robinson, W. R.** *Chemistry 2e.* OpenStax, 2019. Free textbook: https://openstax.org/details/books/chemistry-2e

---

## Glossary

| Term | Definition |
|------|------------|
| **Atom** | The smallest unit of an element that keeps its chemical identity: a nucleus of protons and neutrons surrounded by electrons. |
| **Element** | A substance made of atoms that all have the same number of protons. |
| **Atomic number** | The number of protons in an atom's nucleus; it defines the element and its place in the periodic table. |
| **Isotope** | One of the forms of an element whose atoms have different numbers of neutrons. |
| **Molecule** | A group of atoms held together by covalent bonds that acts as a single unit. |
| **Ion** | An atom or group of atoms that has gained or lost electrons and so carries a net charge. |
| **Valence electrons** | The outermost electrons of an atom, which take part in bonding. |
| **Ionic bond** | Attraction between oppositely charged ions formed when electrons are transferred. |
| **Covalent bond** | A bond in which two atoms share one or more pairs of electrons. |
| **Metallic bond** | Bonding in which outer electrons are shared across a whole metal, holding positive ions together. |
| **Electronegativity** | How strongly an atom attracts shared electrons in a bond. |
| **Polar molecule** | A molecule with an uneven distribution of charge, giving it slightly positive and negative ends. |
| **Hydrogen bond** | A strong attraction between a hydrogen atom bonded to oxygen, nitrogen, or fluorine and a lone electron pair on a neighboring molecule. |
| **Intermolecular forces** | Attractions between molecules, much weaker than bonds within them, that set boiling points and solubility. |
| **Conservation of mass** | The principle that the total mass of substances is unchanged by a chemical reaction. |
| **Mole** | The chemist's counting unit: exactly 6.02214076 × 10²³ particles. |
| **Exothermic / endothermic** | Releasing heat to the surroundings / absorbing heat from them. |
| **Gibbs free energy** | A quantity combining heat content and entropy; at constant temperature and pressure, reactions proceed on their own only if it decreases. |
| **Equilibrium** | The state in which forward and reverse reactions proceed at equal rates, so amounts no longer change. |
| **Activation energy** | The energy barrier that colliding molecules must overcome for a reaction to occur. |
| **Catalyst** | A substance that speeds up a reaction by providing a lower-barrier pathway, without being consumed. |
| **Enzyme** | A biological catalyst, usually a protein. |
| **Acid / base** | A proton donor / a proton acceptor. |
| **pH** | A logarithmic scale of hydrogen ion concentration; each unit is a tenfold change, and 7 is neutral. |
| **Oxidation / reduction** | Loss of electrons / gain of electrons; the two always occur together in redox reactions. |
