# Answer-key check: Electromagnetism and Light
Checked: 2026-11-25 by agent:answer-key-checker · File: library/science/electromagnetism-and-light.md
Summary: 6 correct as written · 2 fixed · 3 primer edits · 0 prompts changed

## Q1 [explain] Why can a bird sit on a high-voltage power line without harm?
Verdict: correct
Primer section: II. Fields: Forces at a Distance — "Why electricity is dangerous"
Sources: https://sciencedemonstrations.fas.harvard.edu/presentations/bird-high-voltage-transmission-line · https://engineering.mit.edu/ask-an-engineer/how-do-birds-sit-on-high-voltage-power-lines-without-getting-electrocuted
Notes: Harvard and MIT confirm the bird has no significant potential difference across its body, so almost no current flows; touching a second wire or a grounded path is the danger. "Almost no current" correctly allows for the tiny parallel-path current.

## Q2 [recall] What did Maxwell add, and what did it let him conclude about light?
Verdict: correct
Primer section: V. Maxwell's Synthesis
Sources: https://en.wikisource.org/wiki/A_Dynamical_Theory_of_the_Electromagnetic_Field/Part_VI · https://www.cv.nrao.edu/~demerson/ssetq.pdf
Notes: Confirmed: Maxwell's addition was the changing-electric-field ("displacement current") term. In 1862 and again in 1865 he computed a wave speed of 310,740 km/s from Weber and Kohlrausch's electrical measurements, and compared it with Fizeau's 314,858 km/s and Foucault's 298,000 km/s. "About 300,000 km/s" is fine. Hertz's experiments ran 1886–1888, and 1887 is the conventional date.

## Q3 [apply] Why does the grid carry power at hundreds of thousands of volts, and why does that favor AC?
Verdict: correct
Primer section: IV. Induction: Magnetism Makes Electricity — "Why the grid uses high voltage"
Sources: https://openstax.org/books/college-physics-2e/pages/20-5-alternating-current-versus-direct-current · https://openstax.org/books/university-physics-volume-2/pages/15-6-transformers
Notes: OpenStax confirms the key: P_loss = I²R, P = IV, and transformers need changing current. The answer is restated almost verbatim in the primer, so the question is closer to explain/recall than apply. The prompt is fine, so I left the tag unchanged. Modern HVDC links exist, using power electronics rather than transformers, but the key's "favor AC" is still the correct historical and textbook answer.

## Q4 [misconception] Can Wi-Fi and phone signals damage DNA the way X-rays can?
Verdict: fixed (wrong)
Primer section: VI. The Electromagnetic Spectrum — "Ionizing and non-ionizing"; XI. Common Misconceptions
Sources: https://link.springer.com/chapter/10.1007/978-3-031-18810-7_2 · https://journals.lww.com/jrcr/fulltext/2017/08010/ultraviolet_radiation_induced_carcinogenesis_.2.aspx
Notes: The verdict ("No") was right, but two pieces of reasoning were wrong, and the primer shared both errors.
- **Per wave vs. per photon.** The key and the primer said radio waves carry too little energy "per wave." The relevant quantity is energy per *photon*. Radiation biology texts stress that "it is not the total energy but the energy per photon" that decides whether bonds break. A strong microwave beam carries plenty of total energy, and that is exactly the confusion this misconception exploits.
- **Sunburn UV is not ionizing.** The primer implied the UV that causes sunburn is ionizing. Ionization needs photons above ~10 eV (below ~125 nm). The UV-B in sunlight (~4 eV) is non-ionizing but damages DNA directly by forming pyrimidine dimers.

Changes:
- The key now says each *photon* carries too little energy, "however strong the signal." It also says ultraviolet can break bonds in DNA, while X-rays and gamma rays ionize.
- Section VI now introduces photons and says sunlight's UV falls short of ionizing but still breaks DNA bonds. It also limits "too weak to break bonds" to radio, microwave, and infrared, because visible photons do drive some photochemistry (vision, photosynthesis).
- In Section XI, I changed "energy per wave" to "energy per photon" in the phone/Wi-Fi row.

## Q5 [explain] Why is the daytime sky blue, and why are sunsets red?
Verdict: correct
Primer section: VII. How Light Behaves — "Why the sky is blue and sunsets are red"
Sources: https://hyperphysics.phy-astr.gsu.edu/hbase/atmos/blusky.html · https://weather.metoffice.gov.uk/learn-about/weather/optical-effects/why-is-the-sky-blue
Notes: Rayleigh scattering goes as 1/λ⁴, which is the same as frequency to the fourth power, so the key's "fourth power of frequency" agrees with the primer's wavelength phrasing. The longer path at sunset scatters blue out of the beam. The question doesn't ask about violet, so the key doesn't need it.

## Q6 [apply] A thermal camera sees a person in the dark; why does a stove coil glow red only when very hot?
Verdict: correct
Primer section: VIII. Light and Matter — "Everything glows"
Sources: https://jila.colorado.edu/~ajsh/courses/astr1120_03/text/chapter1/L1S3.html · https://en.wikipedia.org/wiki/Draper_point
Notes: Wien's law gives a peak near 9.3–9.5 µm at 310 K, which is about 10 µm and matches the CU Boulder course text. Solids begin to glow visibly at the Draper point, ~525 °C (798 K), where only the short-wavelength tail reaches far red. That fits "several hundred degrees" and the primer's 600–800 °C dull-red coil. "Emits only infrared until…" is a fair simplification: below that point the visible output is negligible, not zero.

## Q7 [misconception] When you flip a switch, do electrons race from the power station to the bulb?
Verdict: fixed (unsupported by primer)
Primer section: XI. Common Misconceptions
Sources: https://openstax.org/books/university-physics-volume-2/pages/9-2-model-of-conduction-in-metals · https://openstax.org/books/college-physics-2e/pages/20-1-current
Notes: The key is correct. OpenStax computes a drift speed of 0.454 mm/s for 20 A in 12-gauge household wire, and notes the signal moves ~10¹² times faster. But the key's claim that "in AC they mostly jiggle back and forth" was not in the primer. I added that clause to the electrons misconception row in Section XI. I left the key text unchanged.

## Q8 [explain] How do astronomers know what stars billions of light-years away are made of?
Verdict: correct
Primer section: VIII. Light and Matter — "Fingerprints of the elements"
Sources: https://www.aps.org/apsnews/2014/08/discovery-of-helium-1868 · https://periodic-table.rsc.org/element/2/helium
Notes: Confirmed: Janssen and Lockyer saw the unexplained yellow D3 line in 1868. Ramsay, and independently Cleve and Langlet, found helium in cleveite in 1895, 27 years later, so "decades" is right. Residual doubt about the prompt, not the key: individual stars billions of light-years away generally cannot be resolved. At those distances spectra come from the combined light of whole galaxies (or rare lensed stars). The prompt's premise is loose. The answer is the same either way, and changing the prompt would reset learner history, so I left it.
