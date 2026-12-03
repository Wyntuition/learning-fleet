# Answer-key check: The Quantum World
Checked: 2026-11-25 by agent:answer-key-checker · File: library/science/quantum-physics.md
Summary: 6 correct as written · 2 fixed · 2 primer edits · 0 prompts changed

One kind tag was also changed (Q6 apply → explain). Question ids hash only the prompt text, so learner history is kept.

## Q1 [explain] Why can dim ultraviolet light knock electrons out of a metal when very bright red light cannot?
Verdict: fixed (wrong)
Primer section: II. Light Comes in Particles: The Photoelectric Effect
Sources: https://www.hpsst.com/uploads/6/2/9/3/62931075/kragh__1992__sense_of_history.pdf ; https://doi.org/10.2307/27757381
Notes: The physics in the key is correct. Red photons (≤1.9 eV) are below the work function of essentially all metals, cesium (2.1 eV) included. Error: the key said "This frequency threshold is what Lenard observed in 1902." Lenard's 1902 result was that the maximum electron energy does not depend on light intensity, while the photocurrent does. Historians (Wheaton; Kragh 1992) note that he did not establish the frequency dependence or a threshold. The energy-versus-frequency law, threshold included, was settled only by Millikan in 1916. The key now ends: "Einstein proposed this explanation in 1905, and Millikan's measurements confirmed it in 1916." The primer body had the same misattribution: its §II table credited all three observations to Lenard. The intro sentence now credits Lenard with the brightness result only, and the table column is renamed "What experiments found", with later measurements ending in Millikan's filling in the rest.

## Q2 [recall] What did Davisson and Germer observe in 1927, and what idea did it confirm?
Verdict: correct
Primer section: IV. Matter Waves
Sources: https://www.nobelprize.org/uploads/2018/06/davisson-lecture.pdf ; https://virgilio.mib.infn.it/~collini/serway_cap5.pdf
Notes: Electrons scattered from a nickel crystal (Bell Labs) gave diffraction maxima at angles matching λ = h/p, as proposed in de Broglie's 1924 thesis. No change.

## Q3 [apply] Why does a baseball never diffract through a doorway, while an electron diffracts through a crystal?
Verdict: correct
Primer section: IV. Matter Waves
Sources: https://qm.qft.org/experiments/davisson-germer-experiment/ ; https://virgilio.mib.infn.it/~collini/serway_cap5.pdf
Notes: Arithmetic check: a 0.145 kg ball at 40 m/s has λ = 6.6e-34 / 5.8 ≈ 1.1e-34 m. A 54 eV electron (Davisson–Germer) has λ ≈ 0.167 nm, comparable to nickel's atomic spacing. "Slow electron" means a few tens of eV, as in the primer. The doorway is a new situation, so `apply` fits. No change.

## Q4 [misconception] The uncertainty principle exists only because measuring disturbs the electron?
Verdict: correct
Primer section: VII. The Uncertainty Principle → What it really says
Sources: https://plato.stanford.edu/entries/qt-uncertainty/ ; https://arxiv.org/pdf/quant-ph/9803046
Notes: Kennard's 1927 inequality Δx·Δp ≥ ħ/2 is a property of the state, coming from the Fourier trade-off between wave extent and wavelength spread. It is not a statement about measurement disturbance. The key matches the primer's wave argument. No change.

## Q5 [explain] Why doesn't the electron in a hydrogen atom spiral into the nucleus?
Verdict: correct
Primer section: VII. The Uncertainty Principle → Why atoms don't collapse (and III. Bohr's Atom)
Sources: https://web.mit.edu/6.055/old/S2009/notes/hydrogen.pdf ; http://kirkmcd.princeton.edu/examples/orbitdecay.pdf
Notes: The confinement-energy versus Coulomb balance gives a size of about the Bohr radius (0.053 nm), so a diameter of about 0.1 nm, matching "a tenth of a nanometer across". The classical collapse time of about 1.6e-11 s matches the primer's 10⁻¹¹ s. The closing sentence about discrete energies is taught in §III and §VI. No change.

## Q6 [explain] Na/K react violently, Ne/Ar barely react: explain using Pauli exclusion.
Verdict: fixed (wrong) (kind tag changed apply → explain)
Primer section: IX. Spin, Exclusion, and the Architecture of Matter → Shells and the periodic table
Sources: https://chemistry.stackexchange.com/questions/14925/what-is-meant-by-complete-outer-shell-why-do-the-noble-gases-have-zero-valency ; https://inklearning.co.uk/chemistry/atomic-structure/electron-configuration/
Notes: Error: the key said "Neon and argon end with complete outer shells" and "Sodium and potassium each have one electron outside a full shell". The same primer section says the third shell holds 18 electrons. Argon has only 8 there (3s² 3p⁶, 3d empty), and potassium's outer electron sits in 4s with the third shell still unfilled. The key therefore contradicted its own primer, and the chemistry primer's subshell account (row lengths 2, 8, 8, 18). The key now says "a full outer set of electrons (eight)" and "one electron outside such a full arrangement", and adds that Pauli is why electrons can't all crowd into the lowest level. Primer §IX now adds one sentence: shells split into subshells that don't fill strictly shell by shell (argon has 8 in its third shell; potassium and calcium start the fourth shell first). The noble-gas and alkali-metal bullets are reworded the same way, consistent with chemistry.md §III ("Full set"). Kind: the primer's own bullets use exactly these elements, so this is `explain`, not a new situation.

## Q7 [misconception] Could entangled particles send an instant message from Earth to Mars?
Verdict: correct
Primer section: X. Entanglement and Bell's Theorem → What entanglement does not do
Sources: https://en.wikipedia.org/wiki/No-communication_theorem ; https://everettyou.github.io/teaching/PHYS130B/notes/ch6_quantum-foundations/6-2-3-bell-inequality.html
Notes: This is the no-communication theorem: local marginal statistics are independent of the distant setting. The key's account is correct and matches the primer. No change.

## Q8 [explain] How does a scanning tunneling microscope map individual atoms?
Verdict: correct
Primer section: VIII. Quantum Tunneling (table, STM row)
Sources: https://www.nobelprize.org/prizes/physics/1986/press-release/ ; https://journals.aps.org/rmp/pdf/10.1103/RevModPhys.59.615
Notes: The Nobel press release gives a gap of about 1 nm, "about two atom diameters". Binnig & Rohrer report the current falls about a factor of 10 per ångström. First vacuum tunneling was observed on 16 March 1981 at IBM Zurich. Residual nuance, deliberately not changed: real STMs usually run in constant-current mode and record the tip's height, rather than recording current changes directly. The key's "recording those changes" covers both modes at this level.
