---
type: concept-primer
title: Disease, Infection, and Immunity
status: review
node: science.disease-and-immunity
written: 2026-12-12
reviews:
  - date: 2026-12-14
    by: agent:fact-checker
    scope: facts
    notes: "Fact check of the body, quiz answers, references and cards. Checked:
      Dates, names, numbers, R0 arithmetic, 8 quiz answers, cards. 1 fixed, 0
      left for a person; see reports/fact-check/disease-and-immunity.md."
---
# Disease, Infection, and Immunity

For most of human history, infections killed more people than anything else. Around 1800, about four in ten children died before the age of five, mostly from infections (Roser 2019). Today in most countries it is fewer than one in twenty. That change came from a few ideas: that germs cause disease, that clean water and soap stop them, that the immune system can be trained, and that some drugs kill germs and not us. This primer explains those ideas, how infections spread, and how your body fights back.

Sister primers: [The Human Body and Health](human-body.md), [Cells and the Molecules of Life](cells-and-molecules.md), [Genetics and Evolution](genetics-and-evolution.md)

---

## I. Germs Cause Disease

### Germ theory

Before about 1870, most doctors thought that diseases such as cholera came from "miasma", bad air from rotting matter. **Germ theory** replaced this idea. It says that many diseases are caused by tiny living things that enter the body and multiply.

Louis Pasteur showed in the 1860s that microbes cause food to rot and wine to sour, and that they come from other microbes, not from the air itself. Robert **Koch** then linked particular germs to particular diseases: anthrax in 1876, tuberculosis in 1882 and cholera in 1884. His rules for proof, now called Koch's postulates, say: find the germ in every case of the disease; grow it pure; give it to a healthy animal and get the same disease; and find the same germ again.

### Kinds of germ

A germ that causes disease is a **pathogen**. There are five main kinds.

| Kind | What it is | Size | Examples |
|---|---|---|---|
| **Bacteria** | Single cells with no nucleus | About 1–5 micrometres | Tuberculosis, cholera, strep throat |
| **Viruses** | Genes in a protein coat; copy only inside cells | About 0.02–0.3 micrometres | Flu, measles, HIV, COVID-19 |
| **Fungi** | Yeasts and moulds | Cells or threads | Thrush, athlete's foot |
| **Parasites** | Single-cell protozoa and worms | From cells to metres long | Malaria, tapeworm |
| **Prions** | Misfolded proteins that make other proteins misfold | Single molecules | Mad cow disease (BSE); variant CJD in people |

Most microbes are not pathogens. Your gut holds trillions of bacteria that help you digest food, and many bacteria in soil and water are essential to life on Earth.

---

## II. How Infections Spread

### Routes of transmission

The path a germ takes from one host to the next is its route of **transmission**. The main routes are:

- **Air:** droplets and small particles from coughs, sneezes and breath (flu, measles, tuberculosis, COVID-19).
- **Touch:** direct contact, or hands that touch a surface and then the face (colds, many gut infections).
- **Water and food:** germs from faeces get into drinking water or food (cholera, typhoid, norovirus).
- **Blood and body fluids:** sex, shared needles, or birth (HIV, hepatitis B).
- **Vectors:** an animal, usually an insect, carries the germ from host to host. Mosquitoes carry malaria and dengue; ticks carry Lyme disease.

Knowing the route tells you how to stop the spread: masks and air flow for air, handwashing for touch, clean water for water, condoms and clean needles for blood, and bed nets for mosquitoes.

### How fast it spreads: R0

The **basic reproduction number**, R0 ("R-nought"), is the average number of people that one infected person infects in a population where nobody is immune. If R0 is above 1, cases grow. If it is below 1, the outbreak dies out. Measles has an R0 of about 12–18; seasonal flu about 1.3–2 (Guerra et al. 2017).

R0 also tells you how many people need to be immune to stop spread. If a fraction of people are immune, each case infects fewer others. When enough are immune, the number falls below 1. This is **herd immunity**. The threshold is roughly 1 − 1/R0.

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#3b6fd8"
---
xychart-beta
  title "Share of people who must be immune to stop spread"
  x-axis "R0 (people infected by one case)" ["1.5", "2", "3", "5", "10", "15"]
  y-axis "Immune needed (%)" 0 --> 100
  bar [33, 50, 67, 80, 90, 93]
```

So a disease like measles needs over 90% of people immune, which is why measles comes back fast when vaccination rates slip.

### Endemic, epidemic, pandemic

Three words describe how much disease there is:

- **Endemic:** always present in a region at a fairly steady level, such as malaria in parts of Africa.
- **Epidemic:** a sudden rise well above the usual level in one region, such as the West African Ebola epidemic of 2014–2016.
- **Pandemic:** an epidemic that spreads across many countries and continents, such as the 1918 flu and COVID-19.

The 1918 flu pandemic killed perhaps 50 million people, more than the First World War (Johnson & Mueller 2002).

---

## III. The Body's Defences

### The first barrier

Most germs never get in. The **skin** is a tough, dry barrier, and its surface is slightly acidic. **Mucus** in the nose and airways traps particles, and tiny hairs sweep it up to be swallowed. Tears and saliva contain enzymes that break bacterial walls. Stomach acid kills most germs in food. Friendly bacteria on the skin and in the gut also crowd out harmful ones.

A cut, a burn or a tube into the body breaks this barrier. This is why wounds and hospital patients are at high risk of infection.

### Innate immunity: the fast response

If a germ gets past the barriers, the **innate** immune system responds within minutes to hours. It responds in the same way to many germs, and it does not need to have met them before.

Damaged cells release alarm signals. Blood vessels nearby widen and leak, which brings fluid and white cells to the site. This is **inflammation**, and it causes the redness, heat, swelling and pain around a cut. White cells called **phagocytes** ("eating cells") swallow and digest bacteria and debris. Élie Metchnikoff discovered them in 1882 when he pushed a thorn into a starfish larva and saw cells gather round it. A fever also starts here: signals from the immune system reset the brain's thermostat higher.

### Adaptive immunity: the targeted response

If the innate response does not clear the infection, the **adaptive** immune system takes over. It takes several days to start, but it targets one germ with great precision.

```mermaid
flowchart LR
  G["Germ enters"] --> P["Phagocytes show pieces<br/>of the germ (antigens)"]
  P --> T["Helper T cells that fit<br/>the antigen are activated"]
  T --> B["B cells that fit make<br/>antibodies"]
  T --> K["Killer T cells destroy<br/>infected cells"]
  B --> C["Germs cleared"]
  K --> C
  C --> M["Memory B and T cells stay"]
```

There are two main kinds of white cell here:

- **B cells** make **antibodies**: Y-shaped proteins that stick to one germ. Antibodies block germs from entering cells and mark them for destruction.
- **T cells** come in two main kinds. Helper T cells coordinate the response. Killer T cells find body cells that are infected with a virus and destroy them, with the virus inside.

Your body has millions of different B and T cells, each made at random to fit a different shape. When a germ arrives, the few cells that happen to fit it multiply into a large army. This is called clonal selection (Burnet 1957).

### Antigens: what the immune system sees

An **antigen** is any molecule that the adaptive immune system can recognise. Usually it is a piece of a protein or sugar on the surface of a germ. Each antibody fits one antigen, like a key fits a lock.

The immune system must also leave your own body alone. While B and T cells are made, those that react strongly to your own molecules are mostly removed. The result is a system that recognises "not self" and ignores "self". When that sorting fails, autoimmune disease can follow (see section VI).

### Immune memory

After an infection is cleared, most of the army of B and T cells dies. But some stay as **memory cells**. If the same germ comes back, memory cells recognise it at once. The **second** response is faster and much stronger, and it often clears the germ before you feel ill.

```mermaid
---
config:
  themeVariables:
    xyChart:
      plotColorPalette: "#c2410c"
---
xychart-beta
  title "Antibody level after a first and a second exposure"
  x-axis "Days" ["0", "7", "14", "21", "28", "35", "42", "49"]
  y-axis "Antibody level (relative)" 0 --> 100
  line [0, 4, 18, 10, 6, 70, 100, 85]
```

In this picture, the first exposure is on day 0 and the second is on day 28. The first response is slow and small. The second is fast and large. This is why most people get measles or chickenpox only once.

---

## IV. Preventing Disease

### Clean water and clean hands

The biggest drop in deaths from infection came before vaccines and antibiotics. It came from clean water and sewers.

In 1854, cholera killed hundreds of people in Soho, London. John **Snow** mapped the deaths and found that they clustered around one water pump on Broad Street. Households that got water from other sources were mostly spared. The pump handle was removed, and Snow's work helped convince cities to build sewers and filter drinking water.

A few years earlier, in 1847, Ignaz **Semmelweis** saw that women who gave birth in a Vienna ward run by doctors died of fever far more often than those in a ward run by midwives. The doctors came straight from autopsies. When he made them wash their hands in chlorinated lime, deaths fell sharply. Handwashing is still one of the cheapest ways to prevent infection.

### Vaccines

A **vaccine** trains the immune system with a harmless form of a germ's antigen. The body makes memory cells without getting the disease. If the real germ arrives later, the fast second response stops it.

Edward **Jenner** tested the idea in 1796. Milkmaids who had caught cowpox, a mild disease, seemed not to catch smallpox. Jenner put material from a cowpox sore into a boy, James Phipps, and later exposed him to smallpox. The boy did not fall ill. The word vaccine comes from *vacca*, Latin for cow.

Vaccines come in several kinds: weakened live germs (measles), killed or **inactivated** germs (polio injections), single proteins from the germ (hepatitis B), and **mRNA** vaccines that tell your own cells to make one germ protein for a short time (most COVID-19 vaccines). All of them work by giving the immune system an antigen to learn.

### Smallpox: a disease removed

**Smallpox** killed an estimated 300 million people in the 20th century alone. It spread only between people, and a vaccine protected against it. So the World Health Organization led a campaign to find every case, and vaccinate everyone around it. The last natural case was in Somalia in 1977, and in 1980 the WHO declared smallpox **eradicated**. It is the only human disease that has been removed from the world so far. Polio may be next: wild polio now survives in only two countries.

---

## V. Treating Infection

### Antibiotics

An **antibiotic** is a drug that kills bacteria or stops them from growing. It works because bacteria have parts that human cells lack, such as a cell wall, or ribosomes of a different shape. So the drug can hit the bacteria and leave our cells alone.

Alexander Fleming noticed in 1928 that a mould, *Penicillium*, killed the bacteria on a dish nearby. Howard Florey and Ernst Chain turned **penicillin** into a drug around 1940, and it was made in large amounts by 1944. Infections from a cut, childbirth or pneumonia, which once killed many healthy people, became treatable.

Antibiotics do nothing against viruses. Viruses have no cell wall and no ribosomes of their own.

### Resistance

When an antibiotic kills most bacteria in a patient, any bacteria with a mutation that lets them survive are left to multiply. So the bacteria evolve **resistance** (see [Genetics and Evolution](genetics-and-evolution.md)). Resistance genes can also pass between bacteria.

Fleming warned of this in his Nobel lecture in 1945. Today, bacteria resistant to common antibiotics were directly responsible for about 1.27 million deaths in 2019 (Murray et al. 2022). Using antibiotics only when needed, finishing the course as the doctor says, and not using them in farm animals to make them grow faster all slow the spread of resistance.

### Antivirals

Viruses are harder to treat because they live inside our own cells. An **antiviral** drug blocks one step in the virus's life cycle: entering the cell, copying its genes, or leaving. HIV was a death sentence in the 1980s. Since 1996, combinations of three antiviral drugs keep the virus under control, and a person with HIV who takes treatment now has a near-normal life span. Some antivirals, such as the drugs for hepatitis C since 2014, cure the infection in most people.

---

## VI. When Immunity Goes Wrong

### Allergies and autoimmune disease

Sometimes the immune system attacks the wrong target.

- An **allergy** is a strong immune response to something harmless, such as pollen, peanuts or cat dander. In the worst cases, a whole-body reaction (anaphylaxis) can close the airway and drop blood pressure. It is treated with an injection of adrenaline.
- An **autoimmune** disease is an immune attack on the body's own tissues. In type 1 diabetes it attacks the cells that make insulin. In rheumatoid arthritis it attacks the joints. In multiple sclerosis it attacks the coating of nerves.

Why these diseases have become more common in rich countries is not fully known. One idea is that less exposure to microbes in early childhood leaves the immune system poorly trained.

### Not all disease is infection

Many diseases are **non-infectious**: you cannot catch them from another person. They include genetic diseases (cystic fibrosis), chronic diseases (most heart disease and cancers, type 2 diabetes), deficiency diseases (scurvy from too little vitamin C), and injuries. Some cancers do have an infectious cause: the HPV virus causes most cervical cancer, and an HPV vaccine now prevents it (Lei et al. 2020).

---

## VII. How We Know

- **Germs cause disease.** Pasteur's experiments (1860s) and Koch's postulates (1876–1884) linked specific germs to specific diseases.
- **Spread by water.** Snow's map of the Broad Street cholera outbreak (1854), and his comparison of households served by two water companies.
- **Immune cells.** Metchnikoff's phagocytes (1882); Emil von Behring and Shibasaburo Kitasato's antibodies against diphtheria and tetanus (1890).
- **Clonal selection.** Burnet's theory (1957) predicted that each B cell makes one antibody. Experiments in the 1960s and 1970s confirmed it.
- **Vaccines work.** Large randomized trials. The 1954 Salk polio vaccine trial included about 1.8 million children. The COVID-19 mRNA vaccine trials in 2020 enrolled tens of thousands of adults and found about 95% protection against illness in the first months (Polack et al. 2020).
- **Eradication.** The WHO's global surveillance found no smallpox after 1977.

---

## VIII. Common Misconceptions

| Misconception | What is true |
|---|---|
| "Antibiotics cure colds and flu." | Colds and flu are viruses. Antibiotics act only on bacteria. |
| "Vaccines cause autism." | Large studies of millions of children find no link. The 1998 paper that claimed one was retracted for fraud (Taylor, Swerdfeger & Eslick 2014). |
| "Natural immunity is always better than vaccine immunity." | Natural immunity means getting the disease and its risks: measles can kill or damage the brain. Vaccines give memory without the disease. |
| "You catch a cold from being cold." | Colds are caused by viruses. They are more common in winter partly because people gather indoors. |
| "Fever is always harmful and should be lowered." | Fever is part of the defence. Very high fevers need care, but a moderate fever often helps. |
| "All bacteria are bad." | Most bacteria are harmless or helpful, including the trillions in your gut. |

---

## IX. Open Questions

- **The next pandemic.** Which germ, from where, and when? Most new human diseases come from animals. How to watch for them is an active field.
- **New antibiotics.** Few new classes of antibiotic have been found since the 1980s. How to find and pay for new ones is unsolved.
- **Long COVID.** Why some people have symptoms for months after an infection is not yet understood.
- **Vaccines for hard targets.** HIV, malaria and tuberculosis have been hard to vaccinate against. Malaria vaccines were first approved in 2021 and 2023; they give partial protection.
- **Why autoimmune disease is rising.** The "hygiene" idea is one part of the answer, but the full picture is not clear.

---

## Check Your Understanding

Answer each question before you open its answer. Run `bun run learn -- quiz science.disease-and-immunity` to record how you did and schedule reviews.

1. [recall] What are the five main kinds of pathogen?
   <details><summary>Answer</summary>

   Bacteria, viruses, fungi, parasites (protozoa and worms) and prions.
   </details>

2. [apply] A disease has an R0 of 4. About what share of people must be immune to stop it spreading?
   <details><summary>Answer</summary>

   About 1 − 1/4 = 75%. When three in four people are immune, each case infects on average fewer than one other person.
   </details>

3. [explain] Why is the second response to the same germ faster and stronger than the first?
   <details><summary>Answer</summary>

   After the first infection, memory B and T cells that fit the germ stay in the body. They recognise the germ at once and multiply fast, so there is no need to wait for the few matching cells to be found and multiplied.
   </details>

4. [explain] How does a vaccine protect you without making you ill?
   <details><summary>Answer</summary>

   It gives the immune system a harmless form of a germ's antigen (a weakened or killed germ, a protein, or mRNA for a protein). The body makes memory cells. When the real germ comes, the fast second response stops it.
   </details>

5. [misconception] "I'll take my leftover antibiotics for this flu." What is wrong with this plan?
   <details><summary>Answer</summary>

   Flu is a virus, and antibiotics act only on bacteria. Taking them does not help and adds to antibiotic resistance.
   </details>

6. [apply] A town has a cholera outbreak. What would you look for first, based on John Snow's work?
   <details><summary>Answer</summary>

   The water supply. Map the cases and look for a shared source of water. Cholera spreads by water contaminated with faeces.
   </details>

7. [explain] Why could smallpox be eradicated when flu cannot?
   <details><summary>Answer</summary>

   Smallpox lived only in humans, caused clear symptoms, and one vaccine gave lasting protection. So finding cases and vaccinating around them broke every chain. Flu lives in birds and pigs as well as people, and it changes every year.
   </details>

8. [misconception] "Getting measles is better than the vaccine, because natural immunity is stronger." What is wrong?
   <details><summary>Answer</summary>

   To get natural immunity, you must get the disease and take its risks, which include pneumonia, brain swelling and death. The vaccine gives strong, lasting memory without those risks.
   </details>

9. [apply] Penicillin works by stopping bacteria from building their cell walls. Why does it not harm human cells, and why does it do nothing against a virus?
   <details><summary>Answer</summary>

   Human cells have no cell wall, so the target of the drug is not in our cells. A virus also has no cell wall, and it does not build anything by itself: it uses the machinery of the cells it infects. So penicillin has nothing to attack in a virus. This is why antibiotics treat bacterial infections only, and why some antiviral drugs attack steps that only the virus uses.
   </details>

10. [apply] A new illness spreads on a cruise ship. Most of the sick people ate at one buffet, but many of the people who share their cabins stay well. What route of spread does this suggest, and what should the crew do first?
    <details><summary>Answer</summary>

    It suggests spread through food (or water), not through the air or close contact. If the illness spread through the air, people who share a cabin with a sick person would also become ill. The crew should close and inspect the buffet, test the food and the people who handled it, and make sure everyone washes their hands well. This is the same logic John Snow used with the water pump.
    </details>

---

## Key References

- **Parker, N., et al.** *Microbiology.* OpenStax, Rice University, 2016. https://openstax.org/books/microbiology/pages/preface
- **Murphy, K., & Weaver, C.** *Janeway's Immunobiology,* 9th edition. Garland Science, 2016.
- **Koch, R.** "Die Ätiologie der Tuberkulose." *Berliner Klinische Wochenschrift* 19, 1882.
- **Snow, J.** *On the Mode of Communication of Cholera,* 2nd edition. John Churchill, London, 1855.
- **Jenner, E.** *An Inquiry into the Causes and Effects of the Variolae Vaccinae.* London, 1798.
- **Burnet, F. M.** "A Modification of Jerne's Theory of Antibody Production Using the Concept of Clonal Selection." *Australian Journal of Science* 20, 1957.
- **Fleming, A.** "On the Antibacterial Action of Cultures of a Penicillium." *British Journal of Experimental Pathology* 10, 1929.
- **Fenner, F., et al.** *Smallpox and Its Eradication.* World Health Organization, Geneva, 1988. https://apps.who.int/iris/handle/10665/39485
- **Guerra, F. M., et al.** "The Basic Reproduction Number (R0) of Measles: A Systematic Review." *The Lancet Infectious Diseases* 17, 2017. https://doi.org/10.1016/S1473-3099(17)30307-9
- **Johnson, N. P. A. S., & Mueller, J.** "Updating the Accounts: Global Mortality of the 1918–1920 'Spanish' Influenza Pandemic." *Bulletin of the History of Medicine* 76, 2002. https://doi.org/10.1353/bhm.2002.0022
- **Murray, C. J. L., et al. (Antimicrobial Resistance Collaborators).** "Global Burden of Bacterial Antimicrobial Resistance in 2019." *The Lancet* 399, 2022. https://doi.org/10.1016/S0140-6736(21)02724-0
- **Polack, F. P., et al.** "Safety and Efficacy of the BNT162b2 mRNA Covid-19 Vaccine." *New England Journal of Medicine* 383, 2020. https://doi.org/10.1056/NEJMoa2034577
- **Taylor, L. E., Swerdfeger, A. L., & Eslick, G. D.** "Vaccines Are Not Associated with Autism: An Evidence-Based Meta-Analysis." *Vaccine* 32, 2014. https://doi.org/10.1016/j.vaccine.2014.04.085
- **Lei, J., et al.** "HPV Vaccination and the Risk of Invasive Cervical Cancer." *New England Journal of Medicine* 383, 2020. https://doi.org/10.1056/NEJMoa1917338
- **Roser, M.** "Mortality in the Past: Every Second Child Died." Our World in Data, 2019. https://ourworldindata.org/child-mortality-in-the-past

---

## Glossary

| Term | Definition |
|------|------------|
| **Germ theory** | The idea that many diseases are caused by microbes that enter the body and multiply. |
| **Pathogen** | A germ that causes disease. |
| **Transmission** | The passing of a germ from one host to another. |
| **Vector** | An animal, often an insect, that carries a germ between hosts. |
| **Basic reproduction number** | R0: the average number of people one case infects when nobody is immune. |
| **Herd immunity** | Protection of a population when enough people are immune that spread stops. |
| **Endemic** | Always present in a region at a fairly steady level. |
| **Epidemic** | A sudden rise in cases well above the usual level in one region. |
| **Pandemic** | An epidemic that spreads across many countries and continents. |
| **Innate** | Describes the fast, general immune response that does not need earlier exposure. |
| **Inflammation** | Redness, heat, swelling and pain as blood and white cells come to a site of damage. |
| **Phagocyte** | A white cell that swallows and digests germs and debris. |
| **Adaptive** | Describes the slower immune response that targets one germ and remembers it. |
| **Antibody** | A Y-shaped protein made by B cells that sticks to one antigen. |
| **B cell** | A white cell that makes antibodies. |
| **T cell** | A white cell that coordinates the response (helper) or kills infected cells (killer). |
| **Antigen** | A molecule that the adaptive immune system recognises. |
| **Memory cell** | A B or T cell that stays after an infection and responds fast to the same germ. |
| **Vaccine** | A harmless form of an antigen that trains the immune system. |
| **Antibiotic** | A drug that kills bacteria or stops their growth. |
| **Resistance** | The ability of a germ to survive a drug that once killed it. |
| **Antiviral** | A drug that blocks a step in a virus's life cycle. |
| **Allergy** | A strong immune response to something harmless. |
| **Autoimmune** | Describes an immune attack on the body's own tissues. |
