---
type: concept-primer
title: Climate Science
status: review
node: science.climate
written: 2026-12-12
reviews:
  - date: 2026-12-14
    by: agent:fact-checker
    scope: facts
    notes: "Fact check of the body, quiz answers, references and cards. Checked:
      Dates, names, numbers, CO2 and warming figures, 8 quiz answers, cards. 3
      fixed, 0 left for a person; see reports/fact-check/climate.md."
---
# Climate Science

Earth's temperature depends on a simple balance: energy comes in from the Sun, and energy goes back out to space as heat. Change either side and the temperature changes. Since about 1850, people have added carbon dioxide and other gases that slow the heat going out. The planet has warmed, and it will keep warming until those emissions stop. This primer shows the physics, the evidence, what happens next, and what is still uncertain.

Sister primers: [Earth Systems: Rock, Water, and Air](earth-systems.md), [Ecology and Ecosystems](ecology.md), [Electromagnetism and Light](electromagnetism-and-light.md), [World Geography](../society/world-geography.md)

---

## I. Weather and Climate

### Not the same thing

**Weather** is the state of the air at one place and time: a cold morning, a storm, a hot week. **Climate** is the pattern of weather over a long time, usually an average over 30 years. Weather changes from hour to hour. Climate changes over **decades** and longer.

So a single cold winter does not disprove a warming climate, and a single heatwave does not prove it. Climate scientists look at long-term trends over the whole planet. An analogy: you cannot tell if a person's diet is healthy from one meal, but you can from a year of meals.

---

## II. Why Earth Has the Temperature It Has

### The energy balance

Earth takes in energy as sunlight. About 30% is reflected straight back to space by clouds, ice and bright surfaces. The rest warms the land, the oceans and the air. A warm Earth gives off energy as **infrared** light, which we feel as heat. When the energy going out equals the energy coming in, the temperature stays steady. This is Earth's **energy balance**.

```mermaid
flowchart LR
  S["Sunlight in<br/>(visible light)"] --> R["About 30% reflected<br/>by clouds, ice, bright land"]
  S --> A["About 70% absorbed:<br/>warms land, ocean, air"]
  A --> IR["Earth gives off infrared<br/>(heat)"]
  IR --> G["Greenhouse gases absorb<br/>some infrared and send part<br/>back down"]
  IR --> OUT["The rest escapes to space"]
  G --> A
```

If Earth had no atmosphere, simple physics says its average surface temperature would be about −18 °C. The real average is about +15 °C. The difference, about 33 °C, comes from the greenhouse effect.

### The greenhouse effect

Most of the air is nitrogen and oxygen, and they let infrared pass. But a few gases absorb infrared: **water vapour**, **carbon dioxide** (CO₂), methane and nitrous oxide. They take in the heat that rises from the surface and give it off again in all directions, some of it back down. So the surface stays warmer than it would without them. This is the **greenhouse effect**.

The name is not quite right, because a real greenhouse stays warm mostly by stopping warm air from blowing away. A better picture is a blanket. A blanket does not make heat, but it slows how fast your body loses heat, so you stay warmer. Adding CO₂ makes the blanket thicker.

The greenhouse effect is natural and necessary. Without it, Earth would be frozen. The problem is that people are making it stronger.

### Known since the 1800s

This physics is old. In 1856, Eunice Foote filled glass jars with different gases, put them in sunlight, and found that the jar with CO₂ got hottest. In 1859, John **Tyndall** measured how strongly CO₂ and water vapour absorb infrared, in a lab. In 1896, Svante **Arrhenius** calculated that doubling the CO₂ in the air would warm the Earth by several degrees. He thought it would take thousands of years of coal burning. It is happening in about two centuries.

---

## III. Carbon: Where It Goes

### The carbon cycle

Carbon moves between the air, living things, the **ocean** and rock. This is the **carbon cycle**.

```mermaid
flowchart LR
  AIR["Air (CO₂)"] -->|"photosynthesis"| P["Plants and soil"]
  P -->|"respiration, decay, fire"| AIR
  AIR -->|"dissolves"| O["Ocean"]
  O -->|"released"| AIR
  O -->|"shells and sediments<br/>(very slow)"| R["Rock: limestone,<br/>coal, oil, gas"]
  R -->|"volcanoes (slow);<br/>burning fossil fuels (fast)"| AIR
```

Before people started burning coal, the flows in and out of the air were nearly balanced. Plants took in about as much CO₂ in spring and summer as decay released in autumn and winter. The ocean took in about as much as it gave off. Carbon locked in rock came back to the air only slowly, through volcanoes.

Fossil fuels are carbon that plants and plankton took from the air over hundreds of millions of years, buried in rock. Burning them returns that carbon to the air in a few centuries.

### The rise in CO₂

Before about 1750, the air held about **280** parts per million (**ppm**) of CO₂. Air bubbles trapped in Antarctic ice show this. By 2024 the level was over 420 ppm, a rise of about 50% (NOAA 2025). The main cause is burning **fossil fuels**: coal, oil and gas. Cutting down forests adds more.

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#c2410c"
---
xychart-beta
  title "CO₂ in the air (parts per million)"
  x-axis "Year" ["1750", "1850", "1900", "1950", "1970", "1990", "2010", "2024"]
  y-axis "CO₂ (ppm)" 250 --> 450
  line [278, 285, 296, 311, 325, 354, 389, 424]
```

How do we know the extra CO₂ comes from fossil fuels and not from volcanoes or the ocean? Three checks. First, the amount of fossil fuel burned is known from sales records, and it is more than enough. Second, carbon from fossil fuels has no carbon-14, because it is so old, and the share of carbon-14 in the air has dropped. Third, oxygen in the air is falling at the rate burning would cause. Volcanoes emit less than 1% as much CO₂ as people do (Gerlach 2011).

### The Keeling curve

In 1958, Charles David **Keeling** began to measure CO₂ on Mauna Loa, a mountain in Hawaii far from cities. His record has continued almost without a break. It shows a steady rise, and a yearly wave: CO₂ falls each northern summer as plants grow, and rises each winter as they decay. The Keeling curve is the most direct evidence that CO₂ is rising.

### Other warming gases

**Methane** is the second most important gas made by people. Molecule for molecule it traps far more heat than CO₂, but it breaks down in about 12 years. It comes from cattle, rice fields, landfills, and leaks from oil and gas systems. Its level in the air has more than doubled since before 1750. Nitrous oxide, mainly from fertilisers, and some industrial gases also add to warming.

---

## IV. The Evidence That Earth Is Warming

### Measured warming

Thermometer records go back to about 1850 on land and at sea. Several independent groups, in the United States, the United Kingdom, Japan and Europe, combine these records with careful corrections. They all find the same result: Earth has **warmed** by about 1.1 °C from the late 1800s to 2011–2020 (IPCC 2021). Warming has continued since then, and 2024 was the first calendar year more than 1.5 °C above the pre-industrial level (WMO 2025).

Many other records agree with the **thermometer** readings:

- Satellites measure warming of the lower atmosphere.
- The oceans have taken up about 90% of the extra heat, and they are warming down to great depths.
- Glaciers are shrinking on every continent. Arctic sea ice in late summer covers far less area than in the 1980s.
- Spring comes earlier: plants flower sooner and birds migrate earlier.

### Why we know people did it

Could the Sun or a natural cycle explain the warming? Scientists test each cause by its **fingerprint**: the pattern of change that each cause would leave.

- If the Sun were brighter, the whole atmosphere would warm. Instead, the lower atmosphere is warming while the upper **stratosphere** is cooling. That is what more greenhouse gases predict: they trap heat low down.
- The Sun's output has been measured by satellites since 1978. It has not risen.
- Nights are warming faster than days, and winters faster than summers. This also fits a thicker blanket, not a brighter Sun.

The IPCC concluded in 2021: "It is unequivocal that human influence has warmed the atmosphere, ocean and land." Its best estimate is that people caused all of the warming since about 1850.

### Climates of the past

Earth's climate has changed before, and those changes help us understand the present. An **ice core** is a long tube of ice drilled from Antarctica or Greenland. Each layer holds snow from one year, with tiny bubbles of old air. The cores show 800,000 years of temperature and CO₂. Over that time, Earth went through about eight **ice ages**, each lasting tens of thousands of years, triggered by small, regular changes in Earth's orbit. CO₂ rose and fell with the temperature, and amplified the changes.

In all that time, CO₂ never rose above about 300 ppm. Today it is over 420 ppm.

---

## V. Feedbacks and How Much Warming

### Feedbacks

CO₂ alone, doubled, would warm Earth by about 1.2 °C. But the first warming starts other changes, called **feedbacks**, that make it bigger or smaller.

```mermaid
flowchart LR
  W["Warming from CO₂"] --> WV["Warmer air holds<br/>more water vapour"]
  WV -->|"more greenhouse gas"| W2["More warming"]
  W --> I["Ice and snow melt"]
  I -->|"darker surface absorbs<br/>more sunlight"| W2
  W --> E["Warmer surface gives<br/>off more infrared"]
  E -->|"cools: the main<br/>damping feedback"| D["Less warming"]
  W --> C["Clouds change"]
  C -->|"uncertain: probably<br/>adds a little"| W2
```

- **Water vapour:** warmer air holds about 7% more water vapour per degree. Water vapour is a greenhouse gas, so this roughly doubles the warming.
- **Ice and albedo:** **albedo** means how much light a surface reflects. Ice reflects most sunlight. When ice melts, darker ocean or land absorbs more sunlight, and warms more.
- **Clouds:** low clouds cool, and high clouds warm. How they will change is the biggest source of uncertainty, but the evidence suggests a small extra warming.

### Climate sensitivity

**Climate sensitivity** is how much Earth would warm, in the long run, after a **doubling** of CO₂. This is the key number in climate science. Arrhenius estimated it in 1896. The 1979 Charney report gave 1.5–4.5 °C. In 2021, the IPCC narrowed the likely range to 2.5–4 °C, with a best estimate of 3 °C. Three independent lines of evidence point there: the physics of feedbacks, the warming measured since 1850, and the climates of the past (Sherwood et al. 2020).

### Climate models

A **climate model** is a computer program that divides the air and ocean into a 3-D grid and calculates how energy, air and water move, using the laws of physics. Models are not simply fitted to the warming record: they start from physics. They can be tested on the past. A study of 17 models published between 1970 and 2007 found that most predicted later warming well, once differences in actual emissions were allowed for (Hausfather et al. 2020). Models are less certain about local rainfall and about clouds.

---

## VI. What Warming Does

### Effects we can see

Warming is not only about temperature.

- **Heat:** hot extremes are more frequent and more intense. Some recent **heatwaves** would have been almost impossible without human-caused warming.
- **Rain and drought:** warmer air holds more water, so heavy rain gets heavier. Some regions get drier.
- **Sea level:** the sea has risen by about 20 cm since 1901 (IPCC 2021), as water warms and expands and as glaciers and ice sheets melt. The rate is speeding up. Higher seas make storm floods worse.
- **Ocean acidification:** about a quarter of the CO₂ from people dissolves in the ocean. It makes the water more acidic, which harms corals and shellfish. This is called ocean **acidification**.
- **Life:** many plants and animals are moving toward the poles or uphill. Coral reefs bleach and die in marine heatwaves.

### Tipping points

Some parts of the climate system could change suddenly and be hard to reverse once a threshold is passed. Examples are the loss of the Greenland and West Antarctic ice sheets, the die-back of the Amazon rainforest, and a slowing of the Atlantic ocean currents. Each **tipping point** has a wide uncertainty. Some may be near 1.5–2 °C of warming (Armstrong McKay et al. 2022). Ice sheets would take centuries to melt, but a commitment to that loss could be made much sooner.

---

## VII. What Comes Next

### Futures depend on choices

How much more Earth warms depends mainly on how much more CO₂ people emit. Scientists use **scenarios**: stories of future emissions, from very low to very high. In the IPCC's very low scenario, warming stays near 1.5 °C. In its very high scenario, it reaches about 3.3–5.7 °C by 2100.

Because CO₂ stays in the air for centuries, warming depends on the total amount emitted over time. To stop warming, the world must reach **net zero** CO₂: any CO₂ still emitted must be balanced by CO₂ removed. When net zero is reached, warming is expected to stop within a few decades, but not to reverse on its own.

### Mitigation and adaptation

There are two kinds of response.

| | **Mitigation** | **Adaptation** |
|---|---|---|
| Aim | Reduce the cause: cut emissions | Live with the change that comes |
| Examples | Solar and wind power, electric cars, efficient buildings, less deforestation, cutting methane leaks | Sea walls, crops that resist drought, early warnings for heat, better water storage |
| Who benefits | Everyone, over decades | Mostly the people who do it, soon |

Both are needed. Some warming is now unavoidable, so adaptation is necessary. But adaptation alone becomes harder and more costly the more warming there is. The cost of electricity from large solar farms fell by about 85% between 2010 and 2020 (IRENA 2021), which makes mitigation much cheaper than it once was.

---

## VIII. How We Know

- **Lab physics.** Foote (1856) and Tyndall (1859) showed CO₂ absorbs heat. Satellites now measure the infrared escaping to space, and see less escaping at CO₂'s wavelengths.
- **Direct CO₂ records.** Keeling's Mauna Loa record since 1958, and ice-core bubbles for the past 800,000 years.
- **Temperature records.** Independent analyses of thermometer data from land and sea, confirmed by satellites, ocean floats, ice loss and earlier springs.
- **Fingerprints.** Stratospheric cooling, more warming at night, and the carbon-14 signature of fossil fuels in the air.
- **Models tested on the past.** Models from the 1970s onward predicted the warming that followed.

---

## IX. Common Misconceptions

| Misconception | What is true |
|---|---|
| "It was cold this week, so global warming is not real." | Weather is not climate. The long-term global trend is what counts. |
| "The climate has always changed, so this is natural." | Past changes had causes, such as orbital cycles. Today's cause is CO₂ from people, and the fingerprints show it. |
| "The warming is caused by the Sun." | Satellite measurements show no rise in the Sun's output since 1978, and the stratosphere is cooling. |
| "CO₂ is too small a share of the air to matter." | Tiny amounts can have big effects. CO₂ absorbs infrared strongly, and the physics has been measured since 1859. |
| "Volcanoes emit more CO₂ than people." | People emit roughly 100 times more CO₂ than all volcanoes. |
| "The ozone hole causes global warming." | They are separate problems. The ozone hole lets in ultraviolet light; global warming comes from greenhouse gases. |

---

## X. Open Questions

- **Clouds.** How clouds will change is the largest uncertainty in climate sensitivity.
- **Tipping points.** Where exactly they lie, and how fast they could act.
- **Regional change.** Which places will get wetter or drier, and how storms will change.
- **Ice sheets.** How fast the Antarctic ice sheet could lose ice, and so how high seas will rise by 2100 and after.
- **Carbon sinks.** Will forests and oceans keep taking up a share of our CO₂ as Earth warms?

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz science.climate` to record how you did and schedule reviews.

1. [recall] Without the greenhouse effect, about what would Earth's average temperature be, and what is it now?
   <details><summary>Answer</summary>

   About −18 °C without it. The real average is about +15 °C.
   </details>

2. [explain] How do greenhouse gases warm the surface without making any heat?
   <details><summary>Answer</summary>

   They absorb infrared heat rising from the surface and give it off in all directions, some back down. This slows the loss of heat to space, like a blanket, so the surface stays warmer.
   </details>

3. [explain] How do we know the extra CO₂ comes from fossil fuels?
   <details><summary>Answer</summary>

   The amount of fossil fuel burned is enough to explain it. Fossil carbon has no carbon-14, and the share of carbon-14 in the air has fallen. Oxygen is falling at the rate burning would cause. Volcanoes emit less than 1% as much CO₂ as people.
   </details>

4. [apply] Satellites show the lower atmosphere warming and the stratosphere cooling. What does this tell you about the cause?
   <details><summary>Answer</summary>

   It points to greenhouse gases, which trap heat low down. A brighter Sun would warm all layers, including the stratosphere.
   </details>

5. [explain] Why does melting sea ice cause more warming?
   <details><summary>Answer</summary>

   Ice reflects most sunlight (high albedo). When it melts, the darker ocean absorbs more sunlight and warms more. This is a feedback that amplifies the first warming.
   </details>

6. [misconception] "This winter was very cold here, so the planet isn't warming." What is wrong?
   <details><summary>Answer</summary>

   One season in one place is weather. Climate is a long-term average, and the warming is measured as a global trend over decades.
   </details>

7. [apply] If the world reaches net zero CO₂ in 2050, what happens to global temperature after that?
   <details><summary>Answer</summary>

   Warming is expected to stop within a few decades, at about the level reached then. It will not reverse on its own, because the CO₂ already added stays in the air for centuries.
   </details>

8. [recall] What is climate sensitivity, and what is the IPCC's best estimate?
   <details><summary>Answer</summary>

   The long-run warming after a doubling of CO₂. The best estimate is 3 °C, with a likely range of 2.5–4 °C (IPCC 2021).
   </details>

9. [apply] All the floating sea ice in the Arctic melts. Does that raise sea level much? What if the same mass of ice melts from the Greenland ice sheet?
   <details><summary>Answer</summary>

   Floating ice already pushes aside its own weight of water, so when it melts, sea level changes almost not at all. Greenland's ice sits on land. When it melts or slides into the sea, it adds new water to the ocean and sea level rises. Greenland holds enough ice to raise global sea level by about 7 meters. Melting sea ice still matters, but for a different reason: dark open water absorbs more sunlight than white ice, which causes more warming.
   </details>

10. [apply] A city has a heat wave that is hotter than any in its records. Someone says, "It's just weather." How can scientists tell if climate change made it more likely?
    <details><summary>Answer</summary>

    One event is weather, but scientists can compare how often such an event happens in today's climate with how often it would happen in a climate without human warming. They use long records and climate models for this (attribution studies). If the heat wave is, for example, ten times more likely now, warming made a large contribution. A small rise in average temperature causes a much larger rise in the number of extreme hot days.
    </details>

---

## Key References

- **IPCC.** *Climate Change 2021: The Physical Science Basis. Summary for Policymakers.* Working Group I, Sixth Assessment Report. Cambridge University Press, 2021. https://www.ipcc.ch/report/ar6/wg1/
- **Foote, E.** "Circumstances Affecting the Heat of the Sun's Rays." *American Journal of Science and Arts* 22, 1856.
- **Tyndall, J.** "On the Absorption and Radiation of Heat by Gases and Vapours." *Philosophical Magazine* 22, 1861. https://doi.org/10.1080/14786446108643138
- **Arrhenius, S.** "On the Influence of Carbonic Acid in the Air upon the Temperature of the Ground." *Philosophical Magazine* 41, 1896. https://doi.org/10.1080/14786449608620846
- **Keeling, C. D.** "The Concentration and Isotopic Abundances of Carbon Dioxide in the Atmosphere." *Tellus* 12, 1960. https://doi.org/10.3402/tellusa.v12i2.9366
- **NOAA Global Monitoring Laboratory.** "Trends in Atmospheric Carbon Dioxide." https://gml.noaa.gov/ccgg/trends/
- **World Meteorological Organization.** *State of the Global Climate 2024.* WMO, 2025. https://wmo.int/publication-series/state-of-global-climate-2024
- **Sherwood, S. C., et al.** "An Assessment of Earth's Climate Sensitivity Using Multiple Lines of Evidence." *Reviews of Geophysics* 58, 2020. https://doi.org/10.1029/2019RG000678
- **Hausfather, Z., Drake, H. F., Abbott, T., & Schmidt, G. A.** "Evaluating the Performance of Past Climate Model Projections." *Geophysical Research Letters* 47, 2020. https://doi.org/10.1029/2019GL085378
- **Armstrong McKay, D. I., et al.** "Exceeding 1.5 °C Global Warming Could Trigger Multiple Climate Tipping Points." *Science* 377, 2022. https://doi.org/10.1126/science.abn7950
- **Gerlach, T.** "Volcanic versus Anthropogenic Carbon Dioxide." *Eos* 92, 2011. https://doi.org/10.1029/2011EO240001
- **IRENA.** *Renewable Power Generation Costs in 2020.* International Renewable Energy Agency, 2021.
- **National Research Council (Charney, J. G., et al.).** *Carbon Dioxide and Climate: A Scientific Assessment.* National Academies Press, 1979. https://doi.org/10.17226/12181

---

## Glossary

| Term | Definition |
|------|------------|
| **Weather** | The state of the air at one place and time. |
| **Climate** | The long-run pattern of weather, usually over 30 years. |
| **Energy balance** | The balance between sunlight absorbed and heat given off to space. |
| **Infrared** | Light of longer wavelength than red, given off by warm objects as heat. |
| **Greenhouse effect** | Warming of the surface because gases in the air absorb outgoing infrared and send part back down. |
| **Carbon dioxide** | CO₂, the main greenhouse gas added by people, mostly from burning fossil fuels. |
| **Water vapour** | Water in gas form; a greenhouse gas that increases as air warms. |
| **Methane** | A strong, shorter-lived greenhouse gas from cattle, rice, landfills and gas leaks. |
| **Carbon cycle** | The movement of carbon between air, living things, oceans and rock. |
| **Fossil fuel** | Coal, oil or gas: ancient carbon from living things, buried in rock. |
| **ppm** | Parts per million: the number of molecules of a gas in each million molecules of air. |
| **Keeling curve** | The record of CO₂ measured at Mauna Loa since 1958. |
| **Fingerprint** | The pattern of change that a particular cause leaves, used to test causes. |
| **Ice core** | A tube of ice drilled from an ice sheet, with layers and air bubbles from the past. |
| **Ice age** | A long cold period when ice sheets grow over large areas. |
| **Feedback** | A change caused by warming that makes warming larger or smaller. |
| **Albedo** | The share of sunlight a surface reflects. |
| **Climate sensitivity** | The long-run warming after a doubling of CO₂. |
| **Climate model** | A computer program that uses physics to simulate the climate. |
| **Sea level** | The average height of the sea surface. |
| **Acidification** | The fall in ocean pH as the ocean absorbs CO₂. |
| **Tipping point** | A threshold beyond which a change becomes self-sustaining and hard to reverse. |
| **Net zero** | A state where CO₂ emitted is balanced by CO₂ removed. |
| **Mitigation** | Action to reduce the causes of climate change. |
| **Adaptation** | Action to cope with the effects of climate change. |
