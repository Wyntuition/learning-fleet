# Answer-key check: Thermodynamics and Entropy
Checked: 2026-11-25 by agent:answer-key-checker · File: library/science/thermodynamics-and-entropy.md
Summary: 5 correct as written · 3 fixed · 3 primer edits · 0 prompts changed

## Q1 [explain] Why can no heat engine turn all of the heat it takes in into work?
Verdict: fixed (wrong)
Primer section: VI. The Second Law and Heat Engines — "Carnot's question" and "The Carnot limit"
Sources: https://www.mdpi.com/1099-4300/27/5/502 · https://pmc.ncbi.nlm.nih.gov/articles/PMC7516509/
Notes: The physics and numbers are correct: 1 − 298/838 = 0.644, so about 64%, and real coal plants run at roughly a third to two-fifths. But the key attributed the formula 1 − T_cold / T_hot to Carnot ("Carnot showed … : 1 − T_cold / T_hot"). Carnot (1824) showed only that the limit depends on the two temperatures. He worked with caloric and had no absolute temperature scale. The explicit formula came from Thomson in 1851 and Clausius in the 1850s.
- The key now says the formula is the modern form worked out by Thomson and Clausius.
- I added one sentence to "The Carnot limit" in the primer saying the same.

## Q2 [recall] What does S = k log W say, and who first wrote it in that form?
Verdict: fixed (wrong)
Primer section: VIII. What Entropy Really Is — "Boltzmann: entropy as counting"
Sources: https://www.nobelprize.org/prizes/physics/1918/planck/lecture/ · https://en.wikipedia.org/wiki/Boltzmann_constant
Notes: "Planck wrote it in this form in 1900–1901" is correct, and so is the tombstone in Vienna. But the key and the primer both said Planck "named the constant k after Boltzmann." Planck's own 1920 Nobel lecture says the opposite: "This constant is often referred to as Boltzmann's constant, although, to my knowledge, Boltzmann himself never introduced it." His 1943 history says the same. Planck introduced k; the name came from general usage.
- The key now says Planck introduced k, "which later came to be named after Boltzmann."
- The primer now says Boltzmann never wrote the equation this way or introduced k, and that the name stuck anyway, as Planck noted in 1920.

## Q3 [apply] A heat pump gives 4 kWh of heat per 1 kWh of electricity. Where does the extra energy come from, and why does it drop on cold days?
Verdict: correct
Primer section: VII. Refrigerators and Heat Pumps — "Heat pumps"
Sources: https://restservice.epri.com/publicdownload/000000000001020130/0/Product · https://natural-resources.canada.ca/energy-efficiency/energy-star/heating-cooling-heat-pump
Notes: EPRI reports COP 3–4 as common at the 47 °F rating point and confirms the Carnot ceiling T_H/(T_H − T_C) falls as the gap widens. NRCan gives COP 2.0–5.4 at 8 °C, falling to 1.1–3.7 at −8 °C. The primer's own ideal limit checks out: 308/35 ≈ 8.8. The key's energy accounting (3 kWh from outside) is right. Real units also lose COP to defrost cycles; that's beyond what the question asks.

## Q4 [misconception] Evolution is impossible because the second law says everything must become more disordered?
Verdict: correct
Primer section: X. Free Energy: Why Life, Weather, and Stars Need a Flow — "Earth's entropy budget"
Sources: https://www.mso.anu.edu.au/~charley/papers/LineweaverEgan2008v2.pdf · https://preposterousuniverse.com/blog/2009/05/07/evolution-and-the-second-law/
Notes: Lineweaver and Egan (2008) give an entropy ratio of T_Sun/T_Earth = 5760/255 ≈ 20, and about 20 emitted infrared photons per absorbed solar photon, since photon entropy scales with photon number. "Exporting far more entropy than it receives" matches their "twenty times." Schrödinger's *What Is Life?* (1944) is correctly cited and is taught in the same section.

## Q5 [explain] Why does perfume spread but never gather back into the bottle, though the laws work both ways?
Verdict: correct
Primer section: VIII. What Entropy Really Is — "Why entropy almost always increases"; IX. The Arrow of Time — "Loschmidt's objection and the low-entropy past"
Sources: https://galileo.phys.virginia.edu/classes/152.mf1i.spring02/MolecularEntropy.htm · http://www.scholarpedia.org/article/Time%27s_arrow_and_Boltzmann%27s_entropy
Notes: (1/2)^100 ≈ 7.9 × 10⁻³¹, about 1 in 1.3 × 10³⁰; the UVA course page gives "1 in 10³⁰" for 100 molecules. Attributing the one-way trend to a low-entropy starting state, rather than to the laws, is Boltzmann's standard reply as presented in the primer and in Lebowitz/Scholarpedia.

## Q6 [apply] Someone props the fridge door open to cool the kitchen. What happens?
Verdict: correct
Primer section: VII. Refrigerators and Heat Pumps; XIII. Common Misconceptions
Sources: https://www.physics.usyd.edu.au/super/physics_tut/activities/Thermal_Physics/Bar_Fridge.pdf · https://physics.stackexchange.com/questions/461096/can-we-cool-a-room-by-opening-the-door-of-a-refrigerator
Notes: Q_hot = Q_cold + W, and both heat exchangers sit inside the room, so the kitchen warms. The Sydney handout notes it may be briefly cooler right in front of the door, which doesn't contradict the key. The scenario is spelled out nearly verbatim in Section VII and the misconceptions table, so the question tests recall more than application. I left the tag unchanged because the prompt is fine.

## Q7 [misconception] A metal railing feels colder than a wooden bench at 20 °C. Is the metal colder?
Verdict: fixed (wrong)
Primer section: XIII. Common Misconceptions; II. How Heat Moves
Sources: https://www.exploratorium.edu/snacks/cold-metal · https://www.aps.org/learning-resources/getting-warmer-colder
Notes: The verdict and the conduction explanation were correct. The final sentence, "Your sense of touch responds to the rate of heat flow, not to the object's temperature," misstates the mechanism. Thermoreceptors respond to skin temperature: the Exploratorium says your skin cools and its temperature-sensitive nerves report "cold." Contact-temperature analyses confirm skin drops to ~21 °C against steel but stays ~30 °C against wood. Fast heat flow is the *cause* of the larger skin cooling, not the thing sensed. The primer also never taught the sensing point.
- The key now says your skin senses its own temperature, which drops further when heat is drawn away faster, so touch is not a reliable thermometer.
- I added "so your skin cools more. Touch senses your skin's temperature, not the object's" to the metal-vs-wood row in Section XIII.

Residual: the strictly correct material property is thermal effusivity (√(kρc)), not conductivity alone. Conductivity dominates for metal vs. wood, so I left that out at this level.

## Q8 [explain] Why does boiling a pot dry take so long compared with bringing it to a boil, and why are steam burns severe?
Verdict: correct
Primer section: IV. Phase Changes and Latent Heat
Sources: https://openstax.org/books/physics/pages/11-3-phase-change-and-latent-heat · https://www.tec-science.com/thermodynamics/heat/why-steam-burns-are-more-dangerous-than-water-burns/
Notes: OpenStax gives L_v = 2256 kJ/kg and L_f = 334 kJ/kg. 2,260/420 ≈ 5.4, so "more than five times" is correct; from tap temperature (~20 °C) the ratio is ~6.7, which only strengthens the point. Joseph Black named latent heat, as taught in Section IV. Condensation releasing latent heat on skin is the standard steam-burn explanation.
