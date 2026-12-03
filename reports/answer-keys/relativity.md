# Answer-key check: Relativity: Space, Time, and Gravity
Checked: 2026-11-25 by agent:answer-key-checker · File: library/science/relativity.md
Summary: 7 correct as written · 1 fixed · 2 primer edits · 0 prompts changed

Two kind tags were also changed (Q3 apply → explain, Q6 apply → recall). Question ids hash only the prompt text, so learner history is kept. Both "apply" questions restated worked examples from the primer, and placement asks `apply` questions first, so the old tags made placement easier to pass by recall alone. The primer now has no true `apply` (transfer) question; a future revision could add one, e.g. a clock on a satellite at a different altitude, or a muon at a different speed.

## Q1 [recall] What are the two postulates of special relativity?
Verdict: correct
Primer section: I. The Puzzle Einstein Inherited → The two postulates
Sources: https://home.cc.umanitoba.ca/~mcleod/Einstein/eng1905plain.pdf ; https://openstax.org/books/college-physics-2e/pages/28-1-einsteins-postulates
Notes: Both postulates are stated as in Einstein 1905 (principle of relativity for all laws, including electromagnetism; light speed independent of the motion of the source and the same in all inertial frames). The closing sentence about time and distance depending on motion is taught in §I. No change.

## Q2 [explain] Why do so many cosmic-ray muons reach sea level…?
Verdict: correct
Primer section: III. Moving Clocks Run Slow; Moving Rulers Shrink → Muons from the sky
Sources: https://pubs.aip.org/aapt/ajp/article-abstract/31/5/342/1046834/Measurement-of-the-Relativistic-Time-Dilation ; https://goldphysics.unm.edu/phys330/frisch-time-dilation.pdf
Notes: Frisch & Smith (Am. J. Phys. 31, 342, 1963; experiment and film 1962): 563 per hour on Mt Washington (about 1,910 m), 408 per hour at sea level, speeds 0.9950–0.9954 c, measured time-dilation factor 8.8 ± 0.8 ("roughly nine times"). Expected without dilation is 27–31 per hour depending on the height used, so "roughly 30" is fair. Also 2.2 µs × c ≈ 660 m. The muon-frame length-contraction explanation is correct and taught in the same section. No change.

## Q3 [explain] Hafele–Keating: why did eastbound clocks lose time while westbound clocks gained?
Verdict: correct (kind tag changed apply → explain)
Primer section: VIII. Clocks, Light, and GPS → Clocks around the world
Sources: https://www.science.org/doi/10.1126/science.177.4044.168 ; https://hyperphysics.phy-astr.gsu.edu/hbase/Relativ/airtima.html
Notes: Numbers match Science 177, 166–170 (1972): predicted −40 ± 23 / +275 ± 21 ns, observed −59 ± 10 / +273 ± 7 ns. The breakdown (eastward kinematic −184, gravitational +144; westward kinematic +96, gravitational +179) confirms the key's reasoning. Without the gravitational gain, the eastbound loss would exceed the westbound gain, so "both gained from altitude, which is why the westbound gain was larger" is right. The question asks "why" about an experiment the primer works through, so `explain` fits; `apply` did not.

## Q4 [misconception] Does E = mc² mean nuclear reactions destroy matter while chemistry leaves mass unchanged?
Verdict: fixed (wrong)
Primer section: V. E = mc² → What it does and doesn't mean
Sources: https://en.wikipedia.org/wiki/Proton%E2%80%93proton_chain ; https://openstax.org/books/astronomy-2e/pages/16-2-mass-energy-and-the-theory-of-relativity
Notes: The percentages check out: chemistry about 1e-10 (methane + O₂: about 11 MJ/kg ÷ c²), U-235 fission about 200 MeV / 219 GeV ≈ 0.09%, and 4 H → He-4 ≈ 0.71%. Error: the key said "no protons or neutrons are destroyed; they rearrange". That is true for fission, but in the Sun's proton–proton chain two of the four protons turn into neutrons (emitting positrons and neutrinos), so protons do cease to exist. What is conserved is the total count of protons plus neutrons. The key now says "the total number of protons and neutrons is unchanged (in the Sun, some protons turn into neutrons along the way); they end up in a more tightly bound state". The primer body had the same error in two places: the "Nothing is used up" bullet in §V and the E = mc² row of §XI, Common Misconceptions. Both are fixed the same way. The core answer ("No") is unchanged, so a learner's grade is unaffected unless they reproduced the false detail.

## Q5 [explain] How does the equivalence principle imply that lower clocks tick slower?
Verdict: correct
Primer section: VI. The Equivalence Principle → Two predictions from a thought experiment (and VIII → Weighing light in a tower)
Sources: https://phys.libretexts.org/Bookshelves/Relativity/General_Relativity_(Crowell)/01%3A_Geometric_Theory_of_Spacetime/1.06%3A_The_Equivalence_Principle_(Part_2) ; https://en.wikipedia.org/wiki/Pound%E2%80%93Rebka_experiment
Notes: The accelerating-rocket redshift argument is the standard one. Pound–Rebka used a 22.5 m tower at Harvard's Jefferson Laboratory; the fractional shift is gh/c² ≈ 2.5e-15, matching the primer's "a few parts in a thousand trillion". The Pound–Rebka sentence is extra detail beyond what the question asks, but it is accurate and it doesn't penalise a learner who omits it. No change.

## Q6 [recall] GPS: which relativistic effect wins, by how much, and what do engineers do?
Verdict: correct (kind tag changed apply → recall)
Primer section: VIII. Clocks, Light, and GPS → GPS: relativity in your pocket
Sources: https://www.gpsworld.com/inside-the-box-gps-and-relativity/ ; http://cds.cern.ch/record/2902788
Notes: GPS World and the CERN note give −7.2 µs/day (special relativity), +45.7 µs/day (general relativity), net about +38 µs/day. The satellite clocks get a factory frequency offset (10.22999999543 MHz instead of 10.23 MHz, fractional −4.465e-10), so "set to tick slightly slow before launch" is correct. A drift of 38 µs/day is about 8 m of range error per minute, so "exceeds the timing budget within minutes" holds. The question asks for facts the primer tabulates (which effect, how much, what fix), so `recall` fits; it is not a new situation. Residual doubt: one could argue for `explain`. Either way, `apply` was wrong.

## Q7 [misconception] If the Sun were replaced by a same-mass black hole, would Earth be sucked in?
Verdict: correct
Primer section: XI. Common Misconceptions (black-hole row); IX. Black Holes and Gravitational Waves → Black holes
Sources: https://web.archive.org/web/20141029122823/http:/imagine.gsfc.nasa.gov/docs/science/know_l2/black_holes.html ; https://science.nasa.gov/solar-system/10-questions-you-might-have-about-black-holes/
Notes: Outside a spherical mass, the gravitational field depends only on the mass (Birkhoff's theorem), so the orbit is unchanged. The Sun's Schwarzschild radius is 2.95 km, so "about 3 km" is right. No change.

> **Follow-up (2026-11-25):** Q8 below was later replaced with a transfer question, because the set had no true `apply` question. The new prompt is "A twin flies to a star and back at 87% of light speed…". Its answer: about 5 years, since γ ≈ 2 (from the primer's §III table), plus the frame-switching asymmetry (§III and §IV). The default learner had no history on this question. The LIGO content is still taught in §IX.

## Q8 [recall] What did LIGO detect on September 14, 2015, and why did it matter?
Verdict: correct
Primer section: IX. Black Holes and Gravitational Waves → Gravitational waves
Sources: https://www.ligo.caltech.edu/page/press-release-gw150914 ; https://physicsworld.com/a/ligo-detects-first-ever-gravitational-waves-from-two-merging-black-holes/
Notes: GW150914 had component masses 36 and 29 M☉, a final mass of 62 M☉, about 3 M☉ radiated, and a distance of 410 Mpc ≈ 1.3 billion light-years. It was the first direct detection of gravitational waves and the first observed binary black-hole merger. Einstein's prediction was in 1916. No change.
