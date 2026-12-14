---
type: concept-primer
title: How Science Works
status: review
node: science.how-science-works
written: 2026-11-25
reviews:
  - date: 2026-12-14
    by: agent:fact-checker
    scope: facts
    notes: "Fact check of the body, quiz answers, references and cards. Checked:
      Dates, names, numbers, base-rate arithmetic, 8 quiz answers, references. 1
      fixed, 0 left for a person; see reports/fact-check/how-science-works.md."
---
# How Science Works

Science is not a body of facts. It is a method for being less wrong about the natural world: state an idea precisely enough that reality could contradict it, check it against careful observation, and let other people try to break your result. Everything else in this library — atoms, cells, climate, the cosmos — is the output of that method. Understanding how it works is what lets you tell a well-established finding from a headline, and a real scientific disagreement from a manufactured one.

Sister primers: [Motion, Forces, and Energy](motion-forces-and-energy.md), [Electromagnetism and Light](electromagnetism-and-light.md), [Atoms, Bonds, and Reactions](chemistry.md), [The Brain and Mind](brain-and-mind.md)

---

## I. What Science Is (and Isn't)

Science is a set of practices for building **testable explanations** of how nature behaves. Three features separate it from other ways of knowing:

- **Empirical** — claims are judged by observation and measurement, not by authority, tradition, or how appealing they sound.
- **Testable** — a scientific claim forbids some possible observations. If no conceivable result could count against it, it isn't doing scientific work.
- **Provisional and self-correcting** — conclusions are held with confidence proportional to the evidence, and revised when better evidence arrives.

Science does not answer every kind of question. "Is this vaccine effective?" is scientific. "Should vaccination be mandatory?" mixes scientific facts with values about liberty and risk, which science can inform but not settle.

### The vocabulary of confidence

Everyday English blurs words that science keeps distinct:

| Term | Meaning in science | Example |
|------|--------------------|---------|
| **Observation** | Something measured or seen, ideally repeatably | Objects dropped together land together |
| **Hypothesis** | A proposed, testable explanation for a specific phenomenon | "Stomach ulcers are caused by a bacterium" |
| **Law** | A concise description of a regularity, often mathematical — *what* happens | Newton's law of gravitation |
| **Theory** | A well-tested explanatory framework that unifies many observations and laws — *why* it happens | Evolution by natural selection; plate tectonics |
| **Model** | A simplified representation used to reason and predict | A climate model; a ball-and-stick molecule |

A theory is not a promoted guess. It sits at the *top* of the confidence ladder: germ theory, atomic theory, and the theory of evolution are among the best-supported ideas humans have. Laws do not "graduate" into theories either; they answer a different question.

---

## II. Models: Useful Simplifications

Every scientific description is a model — it keeps what matters for a purpose and leaves out the rest. The statistician George Box put it bluntly: all models are wrong, but some are useful. (He wrote "all models are wrong" in 1976 and added "but some are useful" in 1979.)

- A map of the subway leaves out the real geography, and is better for riding the subway because of it.
- Newtonian mechanics ignores relativity and quantum effects, and is accurate enough to land probes on comets.
- An ideal gas ignores the size of molecules and the forces between them, and still predicts tire pressure well.

The key idea is the **domain of validity**: the range of conditions over which a model's predictions hold to useful accuracy. When a newer theory replaces an older one, the old one usually survives as a special case. Einstein did not make Newton useless; he showed where Newton stops working (very high speeds, very strong gravity, very high precision).

### Thinking in scales

Much of science is knowing which effects matter at which scale. A rough ladder:

| Scale | Size | What dominates |
|-------|------|----------------|
| Atomic nucleus | ~10⁻¹⁵ m | Strong nuclear force, quantum mechanics |
| Atom | ~10⁻¹⁰ m | Electromagnetism, quantum mechanics |
| Cell | ~10⁻⁵ m | Chemistry, diffusion, molecular machines |
| Human | ~1 m | Classical mechanics, biology |
| Planet | ~10⁷ m | Gravity, geology, fluid dynamics |
| Galaxy | ~10²¹ m | Gravity, dark matter |
| Observable universe | ~10²⁷ m | Cosmic expansion, general relativity |

Being able to estimate — "is this effect a thousand times too small to matter?" — is a core scientific skill, and needs no more than powers of ten.

---

## III. Measurement, Units, and Uncertainty

Science runs on measurement, and every measurement has **uncertainty**. A result reported as 9.81 ± 0.02 m/s² is a claim about a range, not a single number. Results without an uncertainty are not wrong, but they are incomplete.

### Two kinds of error

| Type | What it is | How to reduce it | Example |
|------|-----------|------------------|---------|
| **Random error** | Scatter that varies unpredictably between measurements | Repeat and average | Reaction time when hand-timing a fall |
| **Systematic error** | A consistent bias in one direction | Better design, calibration, independent methods | A scale that reads 1 kg heavy |

Averaging more data shrinks random error but does nothing to systematic error. This is why independent confirmation with *different* methods carries so much weight.

A clean example: in 2011 the OPERA experiment reported neutrinos apparently travelling faster than light. The team published the result while explicitly asking others to find the mistake. In 2012 the anomaly was traced to equipment problems, including a loose fiber-optic connection in the timing system. The process worked as designed — an extraordinary result was scrutinized and a systematic error found.

### Precision is not accuracy

- **Precision**: how closely repeated measurements agree with each other.
- **Accuracy**: how close they are to the true value.

A miscalibrated instrument can be very precise and still wrong.

### Units as shared agreements

The International System of Units (SI) gives everyone the same rulers. Since 2019, all seven SI base units are defined by fixed values of fundamental constants — the kilogram, for example, is defined through the Planck constant rather than a metal cylinder in a vault near Paris. Measurement standards are now, in principle, reproducible in any well-equipped lab.

---

## IV. Testing Ideas: Prediction and Experiment

### Falsifiability

The philosopher Karl Popper argued that what makes a claim scientific is that it could be shown false. "All swans are white" can be refuted by one black swan; "invisible undetectable swans exist" cannot be refuted by anything. Working scientists use a looser version of this: good theories make **risky predictions** — specific, surprising claims that would embarrass the theory if they failed.

The 1919 solar eclipse expeditions led by Arthur Eddington are the classic case. General relativity predicted that starlight passing the Sun would bend by about 1.75 arcseconds, roughly twice the value from a Newtonian calculation. The measurements favored Einstein. The theory had stuck its neck out and survived.

### Controlled experiments

Where you can intervene, the strongest design is a **controlled experiment**: change one thing, hold others fixed, compare against a control. Medicine adds three refinements:

- **Randomization** — assign participants to groups by chance, so hidden differences between people even out.
- **Placebo control** — give the comparison group an inert treatment, because expecting to get better changes how people feel and report.
- **Blinding** — keep participants (single-blind) and also researchers (double-blind) unaware of who got what, so expectations cannot bias results or measurements.

### Science without experiments

Much of science cannot run experiments on its subject: you cannot rerun the history of life or create a second Earth. These **historical and observational sciences** still test ideas by predicting what *will be found*. Paleontologists reasoned that if fish evolved into land animals around 375 million years ago, transitional fossils should be in rocks of that age that formed in shallow streams. Searching such rocks on Ellesmere Island in the Canadian Arctic, they found *Tiktaalik* in 2004 — a fish with a neck, sturdy fins with wrist-like bones, and lungs as well as gills.

Astronomy, geology, epidemiology, and climate science work the same way: observe carefully, predict what new observations should show, and look.

---

## V. Correlation, Causation, and Confounding

Two things that rise and fall together are **correlated**. That does not mean one causes the other. Three common traps:

- **Confounding** — a third factor drives both. Ice cream sales and drowning deaths both rise in summer; heat causes both.
- **Reverse causation** — the arrow points the other way. People who are already ill may stop drinking alcohol, making non-drinkers look less healthy.
- **Chance** — with enough variables, some will correlate by coincidence.

### Getting from correlation to cause

Sometimes randomized experiments are impossible or unethical, yet we still reach firm causal conclusions. Smoking and lung cancer is the landmark case: Richard Doll and Austin Bradford Hill's 1950 study, followed by many others, built a case no single study could make alone. In 1965 Bradford Hill listed nine considerations that make a causal reading more convincing. Six of the most used are:

| Consideration | Question it asks |
|---------------|------------------|
| Strength | Is the association large? |
| Consistency | Do different studies, places, and methods agree? |
| Temporality | Does the cause come before the effect? |
| Dose-response | Does more exposure mean more effect? |
| Plausibility | Is there a believable mechanism? |
| Experiment | Does removing the exposure reduce the effect? |

None is decisive alone; together they turn correlation into a strong causal case. Smoking met nearly all of them. Heavy smokers had many times the lung cancer rate of non-smokers, and the risk climbed with the number of cigarettes smoked a day. Studies in Britain, the United States, and elsewhere agreed. Tar from tobacco smoke caused tumors in laboratory animals. And among British doctors followed from 1951, those who had quit died of lung cancer less often than those who kept smoking, and less often the longer they had stopped.

### A rough hierarchy of evidence (for health claims)

| Stronger | Systematic reviews and meta-analyses of randomized trials |
|----------|-------------------------------------------------------------|
| ↑ | Individual randomized controlled trials |
| ↑ | Cohort studies (follow groups over time) |
| ↑ | Case-control studies (compare people with and without an outcome) |
| ↑ | Case reports and anecdotes |
| Weaker | Expert opinion without data; mechanism in a dish or a mouse |

The hierarchy is a heuristic, not a law: a large, well-run cohort study can beat a tiny, sloppy trial.

---

## VI. Statistics Without the Math

### Samples and variation

Scientists usually measure a **sample** to learn about a **population**. Samples vary by chance, and small samples vary a lot. A coin flipped ten times landing heads seven times is unremarkable; seven thousand heads in ten thousand flips is not. The **law of large numbers** says averages settle down as samples grow.

### Regression to the mean

Extreme measurements tend to be followed by less extreme ones, simply because extremes are partly luck. Francis Galton noticed it in the 1880s with the heights of parents and children. It fools us constantly: a treatment given when symptoms are at their worst will look effective even if it does nothing, because people tend to improve from their worst days anyway. Control groups protect against this.

### Base rates

How common something is matters as much as how good the test is. Suppose a disease affects 1% of people, and a test catches 90% of real cases but also flags 9% of healthy people:

| Out of 1,000 people | Test positive | Test negative |
|---------------------|---------------|---------------|
| 10 with the disease | 9 | 1 |
| 990 without | 89 | 901 |

Of the 98 positive results, only 9 are real — about 9%. A "90% accurate" test can still be wrong most of the time it says yes, when the condition is rare.

### p-values and significance

A **p-value** answers a narrow question: *if there were no real effect, how often would data at least this extreme turn up by chance?* A small p-value (conventionally below 0.05) suggests the data would be surprising under "no effect." It does **not** tell you:

- the probability that the hypothesis is true,
- how large or important the effect is,
- whether the study was designed well.

In 2016 the American Statistical Association issued an unusual public statement warning against treating p < 0.05 as a bright line between true and false. Two habits help: look at the **effect size** (how big is the difference?) and the **confidence interval** (what range of effect sizes is consistent with the data?).

### Thinking like a Bayesian

A useful mental habit: your confidence after seeing evidence should depend both on the evidence and on how plausible the claim was beforehand. A study claiming a new drug lowers blood pressure needs ordinary evidence. A study claiming water remembers substances diluted out of existence needs far more, because it contradicts a vast body of established chemistry. Carl Sagan popularized the phrase: extraordinary claims require extraordinary evidence.

---

## VII. The Social Machinery: Peer Review, Replication, Consensus

Science is a collective activity. Individuals are biased, careless, and sometimes dishonest; the system is designed to catch what individuals miss.

### Peer review

Before publication, journal editors send papers to other experts who look for flaws in methods and reasoning. Peer review is a **filter, not a guarantee**: reviewers rarely redo experiments or see raw data, and flawed papers get through. "Peer-reviewed" means "passed a first check," not "true."

### Replication

The deeper test is whether other teams, with their own methods, get the same result. In 2015 the Open Science Collaboration tried to replicate 100 published psychology studies: about 97% of the originals reported significant results, but only about 36% of the replications did. Similar problems have surfaced in parts of biomedicine and economics. John Ioannidis's 2005 essay "Why Most Published Research Findings Are False" laid out why: small studies, small effects, flexible analyses, and pressure to publish positive results all inflate false findings.

The response has been to strengthen the machinery:

- **Preregistration** — publicly record the hypothesis and analysis plan before collecting data.
- **Registered reports** — journals accept papers based on the question and method, before results are known.
- **Open data and code** — let others check the analysis.
- **Systematic reviews and meta-analyses** — combine all studies on a question, not just the striking ones. Groups like Cochrane, founded in 1993, do this for medicine.

### Consensus

When thousands of independent researchers, using different methods and competing for credit, converge on the same conclusion, that convergence is itself evidence. Scientific consensus is not a vote or a popularity contest; it is what remains after sustained attempts to knock an idea down have failed.

Consensus can and does change — but in response to evidence. Alfred Wegener proposed continental drift in 1912 and was largely dismissed, partly because he had no workable mechanism: the forces he proposed were far too weak to push continents through the solid ocean floor. In the 1950s and 1960s, maps of the seafloor revealed mid-ocean ridges and symmetric stripes of magnetized rock on either side, recording reversals of Earth's magnetic field as new crust formed. Within about a decade, plate tectonics became the foundation of geology.

---

## VIII. How We Know Science Works

The strongest argument for the method is its track record of **successful novel predictions** — things nobody had seen until a theory said where to look:

| Prediction | Predicted | Confirmed |
|------------|-----------|-----------|
| An unseen planet perturbing Uranus's orbit | Urbain Le Verrier and John Couch Adams, 1845–46 | Neptune found within about a degree of Le Verrier's position, 1846 |
| Return of a comet | Edmond Halley, 1705 | Halley's Comet returned in 1758–59 |
| Bending of starlight by the Sun | Einstein, 1915 | Eclipse expeditions, 1919 |
| A particle giving mass to others | Higgs and others, 1964 | CERN's Large Hadron Collider, 2012 |
| Ripples in spacetime | Einstein, 1916 | LIGO detection of merging black holes, 2015 (announced 2016) |

Science also earns trust through technologies that only work if the underlying theory is right. GPS satellites carry atomic clocks that, uncorrected, would drift by about 38 microseconds per day relative to the ground because of relativity — enough to accumulate kilometers of position error in a day. The corrections are built in, and your phone's location works.

And the method catches its own mistakes. N-rays, "discovered" in 1903, were exposed in 1904 when physicist Robert Wood secretly removed a key prism and the observer kept seeing them. Cold fusion, announced in 1989, failed to replicate. The faster-than-light neutrinos of 2011 were traced to faulty equipment. Each episode shows error entering science and being driven back out.

---

## IX. Common Misconceptions

| Misconception | Reality |
|---------------|---------|
| "It's just a theory." | In science, a theory is a well-tested explanatory framework — the highest level of confidence, not a hunch. |
| "Science proves things." | Science accumulates evidence until doubt becomes unreasonable. Proof belongs to mathematics; science is always open to revision in principle. |
| "Scientists keep changing their minds, so nothing is reliable." | Revision at the frontier is normal. Core findings (atoms, germs, evolution, a round Earth orbiting the Sun) have been stable for generations and keep getting stronger. |
| "A new study overturns everything." | Single studies rarely overturn well-established results. Weight goes to the whole body of evidence. |
| "There is one Scientific Method with five fixed steps." | Real practice is messier and varies by field — observation, modeling, experiment, and argument loop back on each other. The common thread is testing against evidence and exposing work to criticism. |
| "Uncertainty means we don't know anything." | Uncertainty is quantified knowledge. "Between 1.5 and 4.5" is information, not ignorance. |
| "Peer-reviewed means correct." | Peer review is a first filter. Replication and the wider body of evidence matter more. |
| "If it's natural it's safe / if it's chemical it's dangerous." | Everything is chemicals; the dose and the substance matter, not the origin. Some of the most toxic substances known are natural. |
| "Consensus is just groupthink." | Scientists gain reputations by overturning ideas. Consensus that survives that incentive reflects the weight of evidence. |

---

## X. Reading Science in the Wild

A practical checklist for news stories, social posts, and product claims:

1. **What kind of study?** A trial, an observational study, a lab experiment, a model, or an opinion?
2. **In whom?** Cells in a dish and mice are starting points, not conclusions about people.
3. **How big?** Tiny samples produce flukes. Look for hundreds or thousands, not dozens.
4. **How large is the effect?** "Doubles your risk" may mean going from 1 in 10,000 to 2 in 10,000. Ask for **absolute** risk, not just relative risk.
5. **Compared to what?** No control group, no conclusion.
6. **Has it been replicated?** One surprising result is a reason to watch, not to act.
7. **Does it fit what else we know?** Claims that overturn physics or chemistry need overwhelming evidence.
8. **Who's saying it, and who paid?** Conflicts of interest do not prove a result wrong, but they raise the bar.
9. **Peer-reviewed paper or preprint?** Preprints are early and unchecked; useful, but provisional.

---

## XI. Open Questions

Science about science is itself an active field:

- **How reliable is each field?** Replication rates differ widely between disciplines and are still being measured.
- **Fixing incentives.** Careers reward novel, positive, published results. How to reward careful replication and null results is unsettled.
- **The demarcation problem.** Philosophers still debate whether a clean line separates science from non-science; falsifiability alone does not do it.
- **What probability means.** Frequentist and Bayesian statistics interpret probability differently, and the debate shapes how evidence is weighed.
- **Machines in the loop.** Automated labs and machine-learning models now propose hypotheses and analyze data at scales no human checks directly. How to keep such results transparent and reproducible is an open problem.

---

## Check Your Understanding

Answer each question before opening its answer. Run `bun run learn -- quiz science.how-science-works` to record how you did and schedule reviews.

1. [recall] What separates a hypothesis, a law, and a theory?
   <details><summary>Answer</summary>

   A hypothesis is a proposed, testable explanation for a specific phenomenon. A law is a concise description of a regularity, often mathematical: *what* happens. A theory is a well-tested framework that explains *why*, unifying many observations and laws. A theory is not a promoted guess, and laws do not graduate into theories; they answer different questions.
   </details>

2. [explain] A kitchen scale reads 1 kg heavy. Why does averaging a hundred weighings not fix it, and what does?
   <details><summary>Answer</summary>

   That is systematic error: a consistent bias in one direction. Averaging only shrinks random scatter, so a hundred readings give a very precise wrong answer. Calibration, a better design, or checking with an independent method fixes it. This is why confirmation by *different* methods carries so much weight.
   </details>

3. [apply] A disease affects 1 in 1,000 people. A test catches every real case but also flags 5% of healthy people. You test positive. Roughly how likely is it that you have the disease?
   <details><summary>Answer</summary>

   About 2%. Out of 1,000 people, 1 has the disease and tests positive; about 50 of the 999 healthy people also test positive. So only 1 of roughly 51 positives is real. When a condition is rare, the base rate dominates, and even a sensitive test is wrong most of the times it says yes.
   </details>

4. [misconception] A friend says a study with p = 0.03 shows there is a 97% chance the supplement works. What is wrong with that?
   <details><summary>Answer</summary>

   A p-value is the probability of data at least this extreme *if there were no real effect*. It is not the probability that the hypothesis is true, and it says nothing about how big the effect is or whether the study was well designed. How plausible the claim was beforehand also matters. Ask for the effect size, the confidence interval, and whether it has been replicated.
   </details>

5. [explain] How can sciences that cannot experiment on their subject, such as paleontology, still test their ideas?
   <details><summary>Answer</summary>

   They predict what new observations *will find*. If fish evolved into land animals around 375 million years ago, transitional fossils should appear in rocks of that age that formed in shallow streams. Searching such rocks on Ellesmere Island turned up *Tiktaalik* in 2004. A prediction that could have failed, and didn't, is a real test.
   </details>

6. [apply] People who start a new remedy on the worst day of their back pain usually feel better within a week. Why is that weak evidence for the remedy, and what study would settle it?
   <details><summary>Answer</summary>

   Regression to the mean: people tend to improve from their worst days anyway, and expecting to improve changes how people feel (placebo). A randomized, placebo-controlled, double-blind trial would settle it, because the control group shows how much people improve without the remedy.
   </details>

7. [explain] Smoking was accepted as a cause of lung cancer without a randomized trial. What made the causal case convincing?
   <details><summary>Answer</summary>

   Many studies, including Doll and Hill's in 1950, together met Bradford Hill's considerations. The association was strong and consistent across studies and countries. Smoking came before the cancer, and heavier smokers had more of it (dose-response). There was a plausible mechanism, and risk fell after people quit. No single study could do it; the convergence did.
   </details>

8. [misconception] "Geologists rejected continental drift and then accepted it, so consensus is meaningless." What does the plate tectonics story actually show?
   <details><summary>Answer</summary>

   That consensus moves with evidence. Wegener proposed drift in 1912 without a workable mechanism; the forces he suggested were far too weak to move continents. In the 1950s and 1960s, seafloor maps revealed mid-ocean ridges and symmetric magnetic stripes recording new crust forming, and the field changed its view within about a decade. That is self-correction working, not fashion.
   </details>

9. [apply] A news story says, "People who drink a glass of red wine each day live longer." Name a possible confounder, and say what kind of study would test the claim better.
   <details><summary>Answer</summary>

   Possible confounders include income and general diet, because people who drink wine moderately are often richer and eat better. Another is the "sick quitter" problem: some people who do not drink stopped because they were already ill, which makes non-drinkers look less healthy. A randomized controlled trial would test the claim better, because random assignment balances these factors. When a trial is not possible, studies must measure and adjust for confounders, and compare like with like.
   </details>

10. [apply] Two labs measure the same quantity. Lab A gets 9.81 ± 0.01. Lab B gets 9.70 ± 0.20. Do their results disagree?
    <details><summary>Answer</summary>

    Not clearly. Lab B's range (9.50 to 9.90) includes Lab A's value, so the results agree within their uncertainties. Lab A's result is more precise, but that does not make Lab B wrong. Two results really disagree only when the difference between them is large compared with their combined uncertainty.
    </details>

---

## Key References

- **Popper, K.** *The Logic of Scientific Discovery.* 1959 (German original 1934). Falsifiability as the mark of science.
- **Kuhn, T.** *The Structure of Scientific Revolutions.* University of Chicago Press, 1962. How scientific frameworks change.
- **Box, G. E. P.** "Science and Statistics." *Journal of the American Statistical Association* 71, 1976. https://doi.org/10.1080/01621459.1976.10480949. Origin of "all models are wrong"; the full aphorism appears in Box, "Robustness in the Strategy of Scientific Model Building," 1979.
- **Hill, A. B.** "The Environment and Disease: Association or Causation?" *Proceedings of the Royal Society of Medicine* 58, 1965. The causal considerations.
- **Doll, R. & Hill, A. B.** "Smoking and Carcinoma of the Lung." *British Medical Journal*, 1950.
- **Ioannidis, J. P. A.** "Why Most Published Research Findings Are False." *PLoS Medicine*, 2005. https://doi.org/10.1371/journal.pmed.0020124
- **Open Science Collaboration.** "Estimating the Reproducibility of Psychological Science." *Science* 349, 2015. https://doi.org/10.1126/science.aac4716
- **Wasserstein, R. & Lazar, N.** "The ASA Statement on p-Values: Context, Process, and Purpose." *The American Statistician*, 2016. https://doi.org/10.1080/00031305.2016.1154108
- **Feynman, R.** "Cargo Cult Science." Caltech commencement address, 1974. On the integrity required not to fool yourself.
- **Spiegelhalter, D.** *The Art of Statistics: Learning from Data.* Pelican, 2019. Accessible statistics for non-specialists.
- **BIPM.** *The International System of Units (SI Brochure),* 9th edition, 2019. https://www.bipm.org/en/publications/si-brochure
- **University of California Museum of Paleontology.** *Understanding Science.* https://undsci.berkeley.edu/ — free introduction to how science really works.

---

## Glossary

| Term | Definition |
|------|------------|
| **Hypothesis** | A proposed, testable explanation for a specific observation. |
| **Theory** | A well-substantiated framework that explains a broad range of observations and has survived repeated testing. |
| **Law** | A concise statement, often mathematical, of a regularity in nature. Describes what happens rather than why. |
| **Model** | A simplified representation of a system, used to reason and make predictions within a domain of validity. |
| **Domain of validity** | The range of conditions over which a model gives useful predictions. |
| **Falsifiability** | The property of a claim that some possible observation could show it to be false. |
| **Control group** | The comparison group in an experiment that does not receive the intervention. |
| **Randomization** | Assigning subjects to groups by chance so unknown differences are spread evenly. |
| **Blinding** | Keeping participants and/or researchers unaware of group assignment to prevent biased results. |
| **Placebo** | An inert treatment used to separate real effects from the effect of expecting improvement. |
| **Confounder** | A third factor that influences both the supposed cause and the effect, creating a misleading correlation. |
| **Random error** | Unpredictable scatter in measurements; reduced by repetition and averaging. |
| **Systematic error** | A consistent bias in measurements; not reduced by repetition. |
| **Uncertainty** | The quantified range within which the true value is believed to lie. |
| **p-value** | The probability of data at least as extreme as observed, assuming no real effect exists. |
| **Effect size** | How large a difference or relationship is, independent of whether it is statistically significant. |
| **Base rate** | How common something is in the population before any test or evidence is considered. |
| **Regression to the mean** | The tendency of extreme measurements to be followed by more typical ones. |
| **Replication** | Repeating a study, ideally by independent researchers, to see if the result holds. |
| **Meta-analysis** | A statistical combination of results from many studies on the same question. |
| **Preregistration** | Publicly recording a study's hypothesis and analysis plan before collecting data. |
| **Peer review** | Evaluation of a paper by independent experts before publication. |
