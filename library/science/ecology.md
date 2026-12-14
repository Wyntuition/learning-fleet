---
type: concept-primer
title: Ecology and Ecosystems
status: review
node: science.ecology
written: 2026-12-12
reviews:
  - date: 2026-12-14
    by: agent:fact-checker
    scope: facts
    notes: "Fact check of the body, quiz answers, references and cards. Checked:
      Dates, names, numbers, 10% rule arithmetic, 8 quiz answers, cards. 1
      fixed, 0 left for a person; see reports/fact-check/ecology.md."
---
# Ecology and Ecosystems

No living thing lives alone. A rabbit eats grass, a fox eats the rabbit, and fungi break down the fox when it dies and return its nutrients to the soil, where the grass can use them again. Ecology is the study of how living things interact with each other and with their surroundings. It explains why some places are full of life and others are bare, why numbers of animals rise and fall, and what happens when people change a habitat. This primer covers how energy flows and matter cycles, how populations grow, how species depend on each other, and why biodiversity matters.

Sister primers: [Genetics and Evolution](genetics-and-evolution.md), [Climate Science](climate.md), [Earth Systems: Rock, Water, and Air](earth-systems.md), [How Food Is Grown](../technology/how-food-is-grown.md)

---

## I. Levels of Life

### From one animal to the biosphere

**Ecology** studies life at several levels.

```mermaid
flowchart TD
  B["Biosphere<br/>all life on Earth"] --> E["Ecosystem<br/>a community plus its non-living<br/>surroundings (a lake, with its water,<br/>light and mud)"]
  E --> C["Community<br/>all the populations in one place<br/>(fish, plants, insects in the lake)"]
  C --> P["Population<br/>all the members of one species<br/>in one place (the trout in the lake)"]
  P --> O["Organism<br/>one living thing (one trout)"]
```

- A **population** is all the members of one species in one area.
- A **community** is all the populations of different species in one area.
- An **ecosystem** is a community together with its non-living surroundings: water, soil, air, light and temperature.

Each level has its own questions. For a population: how fast does it grow? For a community: who eats whom? For an ecosystem: where does the energy go?

### Biomes

A **biome** is a large region with a typical climate and a typical kind of plant life. Biomes are set mostly by two things: temperature and **rainfall**.

| Biome | Climate | Plant life | Example |
|---|---|---|---|
| Tropical rainforest | Hot, wet all year | Tall, dense trees; most species of any biome | Amazon |
| Savanna | Hot; long dry season | Grass with scattered trees | Serengeti |
| Desert | Very dry | Sparse plants that store water | Sahara |
| Temperate forest | Mild; four seasons | Trees that drop leaves in autumn | Eastern United States |
| Grassland | Cold winters; dry summers | Grasses; few trees | Steppes of Central Asia |
| Boreal forest (taiga) | Long, cold winters | Conifers such as spruce and pine | Siberia, Canada |
| Tundra | Very cold; short summer | Mosses, lichens, low shrubs; frozen ground | Northern Alaska |

Similar climates produce similar-looking plants, even on different continents, because natural selection solves the same problems in similar ways.

---

## II. Energy Flows Through

### Who eats whom

Every ecosystem runs on energy, and nearly all of it starts as sunlight.

- **Producers** (plants, algae and some bacteria) capture light energy by photosynthesis and store it in sugar.
- **Consumers** eat other living things. Herbivores eat plants. Carnivores eat animals. Omnivores eat both.
- **Decomposers** (bacteria and fungi) break down dead matter and waste. They release nutrients back to the soil and water.

A food chain shows one line of feeding: grass → rabbit → fox. Real ecosystems have many linked chains, called a **food web**.

```mermaid
flowchart LR
  SUN["Sunlight"] --> G["Grass"]
  SUN --> T["Trees"]
  G --> R["Rabbits"]
  G --> GR["Grasshoppers"]
  T --> D["Deer"]
  GR --> BI["Birds"]
  R --> F["Foxes"]
  BI --> F
  D --> W["Wolves"]
  R --> W
  F --> DE["Decomposers:<br/>fungi, bacteria"]
  W --> DE
  G --> DE
  DE -->|"nutrients"| G
```

A food web is sturdier than a single chain. If one prey species becomes rare, a predator can switch to another.

### The 10% rule

Each step in a food chain is a **trophic level**: producers are the first, herbivores the second, carnivores that eat herbivores the third, and so on. When one level eats the next, most of the energy is lost. Animals use it to move, keep warm and stay alive, and give it off as heat. Only about **10%** passes on to the next level (Lindeman 1942). The exact share varies from about 5% to 20%.

```mermaid
flowchart TD
  T4["Top carnivores: 10 units"] --- T3["Carnivores: 100 units"]
  T3 --- T2["Herbivores: 1,000 units"]
  T2 --- T1["Producers (plants): 10,000 units"]
```

This rule explains several facts. Food chains rarely have more than four or five levels, because there is too little energy left at the top. Top predators such as tigers and sharks are always rare. And a field of crops can feed many more people directly than it can if the crops are first fed to animals.

---

## III. Matter Cycles Round

### Nutrient cycles

Energy flows through an ecosystem and is lost as heat. Matter does not leave: the same atoms are used again and again. Carbon, nitrogen, phosphorus and water all move in cycles between living things, the soil, the water and the air. The carbon cycle is covered in [Climate Science](climate.md).

The **nitrogen cycle** shows how much life depends on microbes. Nitrogen is needed to make proteins and DNA. The air is 78% nitrogen, but almost no living thing can use nitrogen gas directly. The two nitrogen atoms are held by a very strong triple bond.

```mermaid
flowchart LR
  AIR["Nitrogen gas in the air (N₂)"] -->|"nitrogen-fixing bacteria;<br/>lightning; factories"| SOIL["Ammonium and nitrate<br/>in the soil"]
  SOIL -->|"taken up by roots"| PL["Plants"]
  PL -->|"eaten"| AN["Animals"]
  PL -->|"death, waste"| DEC["Decomposers"]
  AN -->|"death, waste"| DEC
  DEC -->|"release ammonium"| SOIL
  SOIL -->|"denitrifying bacteria"| AIR
```

**Nitrogen-fixing** bacteria, many of which live in lumps on the roots of beans and peas, turn nitrogen gas into forms that plants can use. Other bacteria return nitrogen to the air. Since about 1910, the Haber-Bosch process has made nitrogen fertiliser in factories. It now fixes about as much nitrogen as all natural processes on land, and it helps feed about half of the world's people (Erisman et al. 2008). Extra fertiliser that washes into rivers and seas feeds algae blooms that use up oxygen and kill fish.

---

## IV. Populations

### Growth and its limits

With plenty of food and space, a population shows **exponential** growth: it doubles again and again in a fixed time. Bacteria can double every 20 minutes. Even elephants breed fast enough to explode: Darwin calculated in the *Origin* that one pair could have about 19 million descendants after 750 years, if nothing stopped them.

Something always stops them. As a population grows, food runs short, disease spreads, and predators gather. Growth slows and levels off near the **carrying capacity**: the largest population the environment can support for a long time. This S-shaped pattern is called logistic growth.

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#15803d"
---
xychart-beta
  title "Logistic growth: a population levels off at carrying capacity"
  x-axis "Time (generations)" ["0", "2", "4", "6", "8", "10", "12", "14"]
  y-axis "Population size" 0 --> 1100
  line [20, 60, 170, 400, 700, 900, 980, 1000]
```

In the picture, the carrying capacity is about 1,000. Growth is fastest in the middle, when the population is about half of it. Many fisheries try to keep fish numbers near that point for the largest steady catch.

### Predators and prey

Predator and prey numbers often rise and fall together, with a lag. When prey are many, predators thrive and multiply. More predators eat more prey, so the prey decline. Then the predators go hungry and decline, and the prey recover.

The classic example comes from fur records of the Hudson's Bay Company in Canada, which span about 90 years. Numbers of snowshoe hares and of the lynx that hunt them both rose and fell in cycles of about 10 years. Later studies showed that the hares' food supply also drives the cycle, not only the lynx (Krebs et al. 2001). Real ecosystems are rarely as simple as one **predator** and one **prey**.

---

## V. How Species Live Together

### Kinds of interaction

Species affect each other in several ways.

| Interaction | Effect on species A | Effect on species B | Example |
|---|---|---|---|
| **Competition** | Harmed | Harmed | Lions and hyenas competing for the same prey |
| Predation | Gains (predator) | Harmed (prey) | Owl and mouse |
| **Mutualism** | Gains | Gains | Bees and flowers; fungi on plant roots |
| **Parasitism** | Gains (parasite) | Harmed (host) | Tapeworm in a dog; mistletoe on a tree |
| Commensalism | Gains | No effect | Barnacles on a whale |

Mutualism is everywhere. About 90% of land plants form partnerships with fungi on their roots: the fungi bring water and minerals, and the plants give sugar. Cows depend on gut microbes to digest grass. Corals depend on algae inside their cells.

### Niches

A species' **niche** is its role in the ecosystem: what it eats, where it lives, when it is active, and how it affects others. Two species that need exactly the same resources cannot live together for long. One will outcompete the other. This is the competitive exclusion principle (Gause 1934).

So species that live together usually divide resources. Robert MacArthur studied five kinds of warbler that all fed in the same spruce trees in New England (MacArthur 1958). Each kind fed mostly in a different part of the tree: some at the top, some on the outer twigs, some near the trunk. Their niches were close, but not the same.

### Keystone species

Some species have far larger effects than their numbers suggest. They are **keystone** species, named after the top stone of an arch that holds the others in place.

In the 1960s, Robert Paine removed starfish from a stretch of rocky shore in Washington State. Mussels, which starfish eat, took over, and the number of species on the shore fell from 15 to 8 (Paine 1966). Sea otters in the North Pacific are another example. They eat sea urchins. Where otters were hunted out, urchins multiplied and ate the kelp forests, which are home to many fish. When wolves returned to Yellowstone in 1995, they changed where elk fed, and some streamside plants recovered. How large that last effect was is still debated.

### Succession

After a fire, a flood or a new lava flow, life comes back in a fairly regular order. This is ecological **succession**.

```mermaid
flowchart LR
  B["Bare ground<br/>(lava, after glacier)"] --> P["Pioneers:<br/>lichens, mosses;<br/>first thin soil"]
  P --> G["Grasses and<br/>small plants"]
  G --> S["Shrubs and<br/>fast-growing trees"]
  S --> F["Mature forest<br/>(slow-growing trees)"]
```

Early species change the place in ways that let later species in. Lichens break rock and build the first soil. Grasses add more soil. Shrubs shade out the grasses, and trees shade out the shrubs. After the 1980 eruption of Mount St Helens in Washington, ecologists watched plants and animals return to the blast zone year by year. When soil is already present, as after a fire, recovery is much faster.

---

## VI. Biodiversity

### What it is and how much there is

**Biodiversity** is the variety of life. It has three levels: the variety of genes within a species, the variety of species, and the variety of ecosystems. About 2 million species have been named. Estimates of the total range widely; one well-known estimate is about 8.7 million species of plants and animals and other eukaryotes (Mora et al. 2011), and the number of bacteria is far larger and very uncertain. Most species are insects, and most live in the tropics.

### Why it matters to people

Ecosystems give people benefits called **ecosystem services**:

- **Pollination:** about three quarters of the leading food crops depend at least in part on animal **pollinators**, mostly insects (Klein et al. 2007).
- **Clean water:** forests and wetlands filter water. New York City protects forests in the Catskill Mountains instead of building a large filtration plant.
- **Soil:** worms, fungi and microbes make and renew soil.
- **Climate:** forests, soils and oceans store carbon.
- **Medicine:** many drugs came from living things, such as aspirin from willow bark and penicillin from a mould.

A diverse ecosystem is often more stable. When one species declines, others can take over its role.

---

## VII. Threats and Responses

### What threatens life

The IPBES Global Assessment (2019) ranked the direct drivers of biodiversity loss. The top five are:

1. **Habitat loss** and change of land use, mostly to farming. This is the largest.
2. Direct use: overfishing, hunting and logging.
3. Climate change.
4. Pollution, including fertiliser run-off and plastics.
5. **Invasive** species: species that people move to a new place, where they spread and harm local species. Brown tree snakes, brought to Guam by accident after the Second World War, wiped out most of the island's native forest birds.

### Extinction

**Extinction** is the death of the last member of a species. It is a normal part of evolution: over 99% of all species that ever lived are extinct. Scientists estimate a "background rate" of extinction from the fossil record. The **background rate** is roughly 0.1 to 1 extinction per million species per year. Current extinction rates are estimated to be tens to hundreds of times higher (IPBES 2019; Ceballos et al. 2015). About one million species are at risk of extinction, many within decades, according to IPBES.

Earth has had five mass extinctions, when most species died out in a short time. The last one, 66 million years ago, ended the large dinosaurs. Some scientists warn that a sixth is under way. Others argue that the losses so far, though serious, are not yet at that scale.

### Conservation

**Conservation** aims to protect species and ecosystems. The main tools are:

- **Protected areas:** national parks and marine reserves. In 2022, about 190 countries agreed to protect 30% of land and sea by 2030 (the "30 by 30" target, Kunming-Montreal Global Biodiversity Framework).
- **Restoration:** replanting forests, restoring wetlands, and bringing back lost species. Wolves in Yellowstone and beavers in parts of Europe are examples.
- **Sustainable use:** fishing and logging at rates the population can replace, near its fastest growth.
- **Laws and trade rules:** bans on hunting and trade in threatened species.

Some recoveries show that these tools work. Humpback whales, hunted to near extinction, have recovered in many oceans since commercial whaling was banned in 1986. The bald eagle recovered in the United States after the pesticide DDT was banned in 1972.

---

## VIII. How We Know

- **Field experiments.** Paine's starfish removal (1966) and similar studies test what one species does by removing it.
- **Long-term records.** The Hudson's Bay fur records, bird counts and fisheries data show how populations change over decades.
- **Energy budgets.** Lindeman (1942) measured energy flow through a lake and found large losses at each level.
- **Island studies.** MacArthur and Wilson's theory of island biogeography (1967) was tested by removing all insects from small mangrove islands and watching them return (Simberloff & Wilson 1969).
- **Satellites and DNA.** Satellite images track forest loss. DNA from water samples now reveals which species live in a lake or river.

---

## IX. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Nature is in a balance that stays the same if left alone." | Ecosystems change all the time: populations cycle, fires and storms reset succession, and species come and go. |
| "Predators keep prey numbers low by killing the weak." | Predators are one control among many. Food supply, disease and weather often matter as much. |
| "Energy is recycled in an ecosystem." | Matter is recycled. Energy flows through and is lost as heat. Ecosystems need a steady input of sunlight. |
| "Extinction is only a problem for big, famous animals." | Most species at risk are insects, plants and fungi. They often do more of the work of ecosystems. |
| "Food chains are the full picture." | Real ecosystems are food webs, with many links and many interactions besides eating. |
| "Bringing in a new species to control a pest is always safe." | Many introductions, such as cane toads in Australia, became pests themselves. |

---

## X. Open Questions

- **How many species are there?** Estimates of the total vary by millions, and microbes are hardly counted.
- **How fast is biodiversity being lost?** Good data exist for birds and mammals, but not for most insects, fungi and microbes.
- **Insect decline.** Some studies report large falls in insect numbers; how widespread and how large is debated.
- **Tipping points in ecosystems.** When does a coral reef or a rainforest switch to a new, poorer state that is hard to reverse?
- **Restoration.** How well can damaged ecosystems be rebuilt, and how long does it take?

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz science.ecology` to record how you did and schedule reviews.

1. [recall] What is the difference between a population, a community and an ecosystem?
   <details><summary>Answer</summary>

   A population is one species in one area. A community is all the species in one area. An ecosystem is the community together with its non-living surroundings.
   </details>

2. [apply] Plants in a field capture 10,000 units of energy. About how much reaches a hawk that eats snakes that eat mice that eat the plants?
   <details><summary>Answer</summary>

   About 10 units. Each step passes on about 10%: 10,000 → 1,000 (mice) → 100 (snakes) → 10 (hawk).
   </details>

3. [explain] Why are top predators such as tigers always rare?
   <details><summary>Answer</summary>

   Only about 10% of energy passes from each trophic level to the next. By the top of a food chain, little energy is left, so only a few large predators can be supported.
   </details>

4. [explain] Why do farmers grow beans or peas to improve the soil?
   <details><summary>Answer</summary>

   Nitrogen-fixing bacteria live on their roots and turn nitrogen gas from the air into forms plants can use. This adds nitrogen to the soil.
   </details>

5. [apply] A population of fish grows fast at first, then slows and levels off. What is it approaching, and why does growth slow?
   <details><summary>Answer</summary>

   Its carrying capacity. As numbers rise, food runs short, competition increases, and disease and predators have more effect, so births fall and deaths rise.
   </details>

6. [explain] What did Paine's starfish experiment show?
   <details><summary>Answer</summary>

   Starfish are a keystone species. When they were removed, mussels took over the shore and the number of species fell from 15 to 8. One species can hold a whole community together.
   </details>

7. [misconception] "Energy and matter are both recycled in an ecosystem." What is wrong?
   <details><summary>Answer</summary>

   Matter is recycled: decomposers return atoms to the soil and air. Energy is not. It flows through and is lost as heat at each step, so ecosystems need a constant input of sunlight.
   </details>

8. [apply] A new snake is brought to an island by accident and many native birds disappear. What kind of threat is this, and why is it so harmful on islands?
   <details><summary>Answer</summary>

   An invasive species. Island species often evolved without such predators, so they have no defences, and they have nowhere to escape to.
   </details>

9. [apply] Wolves were brought back to Yellowstone National Park in 1995. Elk numbers fell, and willow trees along the rivers grew again. What idea does this show?
   <details><summary>Answer</summary>

   It shows a trophic cascade. A top predator changes the level below it (fewer elk, and elk that move more and stay less in one place), and that change affects the plants two levels down (less browsing on young willows). Wolves act as a keystone species. Scientists still discuss how large the wolves' effect was compared with other causes, such as drought and hunting by people.
   </details>

10. [apply] Bare rock left behind by a melting glacier is first covered by lichens and mosses. Centuries later, a forest grows there. What is this process called, and why do the small plants come first?
    <details><summary>Answer</summary>

    It is primary succession. At first there is no soil, so only tough pioneer species such as lichens and mosses can live there. They break down the rock and add dead material, and this slowly makes soil. The soil lets grasses and shrubs grow, and later trees, which shade out many of the first species.
    </details>

---

## Key References

- **Clark, M. A., Douglas, M., & Choi, J.** *Biology 2e.* OpenStax, Rice University, 2018. https://openstax.org/books/biology-2e/pages/preface. Chapters 44–47.
- **Lindeman, R. L.** "The Trophic-Dynamic Aspect of Ecology." *Ecology* 23, 1942. https://doi.org/10.2307/1930126
- **Paine, R. T.** "Food Web Complexity and Species Diversity." *The American Naturalist* 100, 1966. https://doi.org/10.1086/282400
- **Gause, G. F.** *The Struggle for Existence.* Williams & Wilkins, Baltimore, 1934.
- **MacArthur, R. H.** "Population Ecology of Some Warblers of Northeastern Coniferous Forests." *Ecology* 39, 1958. https://doi.org/10.2307/1931600
- **MacArthur, R. H., & Wilson, E. O.** *The Theory of Island Biogeography.* Princeton University Press, 1967.
- **Simberloff, D. S., & Wilson, E. O.** "Experimental Zoogeography of Islands: The Colonization of Empty Islands." *Ecology* 50, 1969. https://doi.org/10.2307/1934843
- **Krebs, C. J., Boonstra, R., Boutin, S., & Sinclair, A. R. E.** "What Drives the 10-Year Cycle of Snowshoe Hares?" *BioScience* 51, 2001. https://doi.org/10.1641/0006-3568(2001)051[0025:WDTYCO]2.0.CO;2
- **Mora, C., et al.** "How Many Species Are There on Earth and in the Ocean?" *PLOS Biology* 9, 2011. https://doi.org/10.1371/journal.pbio.1001127
- **Klein, A.-M., et al.** "Importance of Pollinators in Changing Landscapes for World Crops." *Proceedings of the Royal Society B* 274, 2007. https://doi.org/10.1098/rspb.2006.3721
- **Erisman, J. W., et al.** "How a Century of Ammonia Synthesis Changed the World." *Nature Geoscience* 1, 2008. https://doi.org/10.1038/ngeo325
- **Ceballos, G., et al.** "Accelerated Modern Human–Induced Species Losses: Entering the Sixth Mass Extinction." *Science Advances* 1, 2015. https://doi.org/10.1126/sciadv.1400253
- **IPBES.** *Global Assessment Report on Biodiversity and Ecosystem Services: Summary for Policymakers.* IPBES, Bonn, 2019. https://doi.org/10.5281/zenodo.3553579
- **Convention on Biological Diversity.** *Kunming-Montreal Global Biodiversity Framework.* 2022. https://www.cbd.int/gbf

---

## Glossary

| Term | Definition |
|------|------------|
| **Ecology** | The study of how living things interact with each other and their surroundings. |
| **Population** | All the members of one species in one area. |
| **Community** | All the populations of different species in one area. |
| **Ecosystem** | A community plus its non-living surroundings. |
| **Biome** | A large region with a typical climate and plant life. |
| **Producer** | A living thing that makes its own food, usually by photosynthesis. |
| **Consumer** | A living thing that eats other living things. |
| **Decomposer** | A living thing, such as a fungus, that breaks down dead matter. |
| **Food web** | The network of linked food chains in an ecosystem. |
| **Trophic level** | A step in a food chain, such as producer or herbivore. |
| **Nitrogen cycle** | The movement of nitrogen between air, soil, living things and water. |
| **Nitrogen-fixing** | Describes bacteria that turn nitrogen gas into forms plants can use. |
| **Exponential** | Describes growth that doubles in a fixed time again and again. |
| **Carrying capacity** | The largest population an environment can support for a long time. |
| **Predator** | An animal that hunts and eats other animals. |
| **Competition** | An interaction in which species harm each other by using the same resources. |
| **Mutualism** | An interaction in which both species gain. |
| **Parasitism** | An interaction in which one species gains and its host is harmed. |
| **Niche** | A species' role and way of life in an ecosystem. |
| **Keystone** | Describes a species with a large effect on its community compared with its numbers. |
| **Succession** | The regular change in a community after a disturbance. |
| **Biodiversity** | The variety of life: genes, species and ecosystems. |
| **Ecosystem services** | Benefits that people get from ecosystems, such as pollination and clean water. |
| **Invasive** | Describes a species brought to a new place where it spreads and causes harm. |
| **Extinction** | The death of the last member of a species. |
