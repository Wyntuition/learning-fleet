# Answer-key check: How Science Works
Checked: 2026-11-25 by agent:answer-key-checker · File: library/science/how-science-works.md
Summary: 6 correct as written · 2 fixed · 2 primer edits · 0 prompts changed

## Q1 [recall] What separates a hypothesis, a law, and a theory?
Verdict: correct
Primer section: I. What Science Is (and Isn't) — "The vocabulary of confidence"
Sources: https://undsci.berkeley.edu/understanding-science-101/how-science-works/science-at-multiple-levels/ · https://undsci.berkeley.edu/for-educators/prepare-and-plan/correcting-misconceptions/
Notes: Berkeley's Understanding Science confirms hypotheses are narrow explanations, theories are broad well-supported explanations that integrate hypotheses and laws, laws are compact generalizations of what happens, and none "graduates" into another. The key matches the primer's table and paragraph exactly. Berkeley adds that hypotheses, theories, and laws differ in breadth rather than level of support; the primer's "confidence ladder" framing is a slight simplification, but it doesn't make the key wrong.

## Q2 [explain] A kitchen scale reads 1 kg heavy. Why does averaging not fix it, and what does?
Verdict: correct
Primer section: III. Measurement, Units, and Uncertainty — "Two kinds of error"
Sources: https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc52.htm · https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-5-combined-standard-uncertainty
Notes: NIST confirms that repetition reduces random error but not bias, and that biases are removed by correction or calibration. The key's "checking with an independent method fixes it" is slightly loose: an independent method *reveals* the bias, and calibration removes it. It matches the primer's table ("Better design, calibration, independent methods"), so I left it unchanged.

## Q3 [apply] Disease in 1 in 1,000; test catches every case, 5% false positives. Chance you have it?
Verdict: correct
Primer section: VI. Statistics Without the Math — "Base rates"
Sources: https://pmc.ncbi.nlm.nih.gov/articles/PMC3153801/ · https://pmc.ncbi.nlm.nih.gov/articles/PMC4955674/
Notes: Arithmetic: 1 true positive plus 0.05 × 999 ≈ 50 false positives gives 1/51 ≈ 1.96%, about 2%. This is the classic Casscells (1978) question; published answer 2% (Manrai et al. 2014 compute 1.96%). It is a genuinely new case relative to the primer's 1%/90%/9% table, so the apply tag fits.

## Q4 [misconception] p = 0.03 means a 97% chance the supplement works?
Verdict: correct
Primer section: VI. Statistics Without the Math — "p-values and significance" and "Thinking like a Bayesian"
Sources: https://www.tandfonline.com/doi/full/10.1080/00031305.2016.1154108
Notes: ASA Principle 2: p-values do not measure the probability that the hypothesis is true; Principle 5: they do not measure effect size. The key's definition matches the primer and the ASA's informal definition. Prior plausibility, effect size, CI, and replication are all taught in the primer.

## Q5 [explain] How can sciences that cannot experiment, such as paleontology, test ideas?
Verdict: correct
Primer section: IV. Testing Ideas: Prediction and Experiment — "Science without experiments"
Sources: https://www.eurekalert.org/news-releases/711931 · https://ucmp.berkeley.edu/about/ucmpnews/09_05/tiktaalik09_05.php
Notes: Confirmed: the team targeted ~375-million-year-old Late Devonian rocks of the right type (Fram Formation, meandering-stream deposits) on Ellesmere Island, and found *Tiktaalik* in 2004 (published 2006). The team's target window was more like 385–365 million years ago, so "around 375 million years ago" is the midpoint; fine for this level.

## Q6 [apply] Remedy started on the worst day of back pain; why weak evidence, and what study settles it?
Verdict: correct
Primer section: VI. Statistics Without the Math — "Regression to the mean"; IV. Testing Ideas — "Controlled experiments"
Sources: https://doi.org/10.1093/ije/dyh299 · https://doi.org/10.3389/fpsyg.2014.01574
Notes: Barnett et al. (2005) confirm RTM and recommend a randomized control group, because both arms regress equally. Placebo and blinding are both taught in IV. The key is complete; a learner who also mentions the natural course of back pain is consistent with the key's "improve anyway."

## Q7 [explain] Smoking was accepted as a cause of lung cancer without a randomized trial. What made the case convincing?
Verdict: fixed (wrong)
Primer section: V. Correlation, Causation, and Confounding — "Getting from correlation to cause"
Sources: https://pmc.ncbi.nlm.nih.gov/articles/PMC2589239/ · https://doi.org/10.1136/bmj.2.5001.1071
Notes: The key said the studies started "with Doll and Hill in 1950." That is wrong: at least seven smaller studies came earlier, the first being Müller (1939), and Wynder and Graham published a large US study in the same year. The key now says "including Doll and Hill's in 1950." The key also stated specific facts the primer never taught: that the association was strong, that there was a dose-response gradient, a mechanism, and a fall in risk after quitting. The primer listed Hill's considerations but never applied them to smoking. I added a short passage to Section V that applies them, based on these sources:
- Doll and Hill 1950 showed relative risk rising steeply with cigarettes per day.
- The British Doctors study (from 1951) found continuing smokers had about three times the lung-cancer death rate of men who had quit for 10+ years, with a progressive fall as time since quitting grew.
- Studies in other countries agreed.
- Tar from tobacco smoke caused tumors in animals.

The tar point is from standard history (Wynder, Graham & Croninger 1953). I didn't open a separate source for it.

## Q8 [misconception] "Geologists rejected continental drift and then accepted it, so consensus is meaningless."
Verdict: fixed (wrong)
Primer section: VII. The Social Machinery: Peer Review, Replication, Consensus — "Consensus"
Sources: https://pubs.usgs.gov/gip/dynamic/historical.html · https://igppweb.ucsd.edu/~fialko/tectonics/lecture1-historical.pdf
Notes: Both the key ("Wegener had no mechanism") and the primer ("he had no mechanism") were inaccurate. Wegener did propose forces: a pole-fleeing force from Earth's rotation, and tidal drag. Harold Jeffreys showed these were far too weak, and critics argued continents could not plow through the ocean floor. Both now say he lacked a *workable* mechanism, because the forces he proposed were far too weak. The rest of the key checks out against USGS:
- Hess's seafloor spreading came in 1960–62.
- Vine–Matthews and Morley explained the symmetric magnetic stripes in 1963.
- The theory was broadly accepted by the late 1960s.
