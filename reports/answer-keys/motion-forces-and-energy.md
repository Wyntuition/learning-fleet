# Answer-key check: Motion, Forces, and Energy
Checked: 2026-11-25 by agent:answer-key-checker · File: library/science/motion-forces-and-energy.md
Summary: 7 correct as written · 1 fixed · 0 primer edits · 0 prompts changed

## Q1 [misconception] A pushed box stops when you stop pushing. Why doesn't that show motion needs a constant force?
Verdict: fixed (wrong)
Primer section: II. Newton's Three Laws — "The first law is the hard one"
Sources: https://www.jpl.nasa.gov/news/voyager-1-fires-up-thrusters-after-37-years/ · https://skyandtelescope.org/astronomy-news/voyager-1-fires-dormant-thrusters-in-deep-space/
Notes: The physics is correct: friction is the net force that stops the box, and the first law says no force is needed to keep moving. But the key said "Voyager 1 has coasted since 1977 with its engines off." That is false. Voyager 1 fired its trajectory-correction thrusters through its Jupiter and Saturn encounters, last on 8 November 1980, and it has used small attitude-control thrusters ever since. The key now uses the primer's own wording: "Voyager 1, launched in 1977, is still coasting out of the solar system with its engines off." That sentence is accurate in the sense that it has had no propulsive course changes since 1980. Residual nuance: "coasting" means unpowered. The Sun's gravity still slows Voyager slightly, so it is not strictly force-free. That doesn't undermine the point about friction.

## Q2 [explain] Hammer and feather land together on the Moon but not on Earth. Why?
Verdict: correct
Primer section: I. Describing Motion — "Falling"
Sources: https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo_15_feather_drop.html · https://science.nasa.gov/resource/the-apollo-15-hammer-feather-drop/
Notes: Confirmed: David Scott, Apollo 15, final EVA on 2 August 1971, used a 1.32 kg aluminum geological hammer and a falcon feather, and both struck the surface together. "Air resistance slows the feather far more than the hammer relative to its weight" is the correct framing: drag relative to weight, not mass alone.

## Q3 [apply] Braking from 100 km/h vs 50 km/h with the same braking force: how much longer is the distance?
Verdict: correct
Primer section: VI. Energy — "Kinetic energy grows with the square of speed"
Sources: https://javalab.org/en/kinetic_energy_and_stopping_distance_en/ · https://physicswithkate.com/stopping-distance
Notes: F·d = ½mv², so at constant force d ∝ v². Doubling speed means four times the braking distance. The key correctly limits itself to braking distance; thinking distance, which grows linearly, isn't asked about. "Four times longer" means four times as long, as the primer's own wording makes clear.

## Q4 [explain] Gravity at the ISS is ~90% of ground level. Why do astronauts float?
Verdict: correct
Primer section: IV. Gravity — "Orbits are falling"
Sources: https://ntrs.nasa.gov/api/citations/20130011559/downloads/20130011559.pdf · https://www.nasa.gov/centers-and-facilities/glenn/what-is-microgravity/
Notes: NASA gives about 90% (8.8 m/s²) at 400 km. Another NASA page gives 88.8% at ~250 miles, and my own calculation gives 88.5%, so "about 90%" is right. Free fall together with the station is the correct explanation.

## Q5 [misconception] Horse pulls cart, cart pulls back equally. Why does anything move?
Verdict: correct
Primer section: II. Newton's Three Laws — "Action and reaction act on different things"
Sources: https://dsimanek.vialattea.net/physics/HorseCart.htm · https://sites.ualberta.ca/~mdemonti/cours/phys124/Newton3Paradox.pdf
Notes: Standard resolution: third-law pairs act on different bodies, and you analyze each body's own forces. The ground's forward push on the hooves is what drives the system. The primer's walking example teaches the ground-push idea directly.

## Q6 [apply] An airbag doesn't change your momentum loss. How does it reduce injury?
Verdict: correct
Primer section: V. Momentum
Sources: https://openstax.org/books/physics/pages/8-1-linear-momentum-force-and-impulse · https://www.physicsclassroom.com/tutorial/momentum-collisions-and-explosions/impulse-momentum-change/real-world-applications
Notes: OpenStax: same Δp over a longer Δt gives a smaller average force. Correct and complete for the impulse principle. Two residual points, neither changed:
- The primer states this exact fact in V ("Crumple zones and airbags don't change the momentum change you undergo; they stretch it over a longer time"), so the question is closer to recall than apply. Changing the tag would change the prompt, and the prompt itself is fine.
- Airbags also spread the force over a larger body area, which neither the primer nor the key mentions. A learner who adds this should not be marked down. The question's own framing (momentum) points to the time answer.

## Q7 [recall] What does Noether's theorem connect, and which conserved quantity goes with which symmetry?
Verdict: correct
Primer section: VII. Why Conservation Laws Exist: Symmetry
Sources: https://mathworld.wolfram.com/NoethersSymmetryTheorem.html · https://www-users.cse.umn.edu/~olver/t_/noetherpub.pdf
Notes: Confirmed: Noether's "Invariante Variationsprobleme" (1918) pairs time translation with energy, space translation with momentum, and rotation with angular momentum. Strictly, the theorem applies to continuous symmetries of the action, i.e. Lagrangian systems. "Every continuous symmetry of nature" is the standard popular statement and matches the primer.

## Q8 [explain] Newton's laws are deterministic. Why no three-week weather forecast, when climate projections are meaningful?
Verdict: correct
Primer section: IX. Where Newton Breaks Down — "Chaos: deterministic but unpredictable"
Sources: https://adapt.psu.edu/ZHANG/papers/Zhangetal2019JAS.pdf · https://www.ecmwf.int/en/learning/training/introduction-chaos-predictability-and-ensemble-forecasts
Notes: ECMWF says detailed prediction is limited to "about a week or so." Zhang et al. (2019) put practical predictability at ~9–10 days and an intrinsic limit of ~2 weeks even with near-perfect models. So "a week to ten days" is right, and three weeks is beyond even the intrinsic limit. "Even with perfect physics" is supported by the intrinsic-limit result. Climate as a long-term average problem is the standard distinction.
