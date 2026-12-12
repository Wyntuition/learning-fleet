# Design: check that topics are complete

## Decisions

### Two checks, kept apart

The **shape** check is mechanical and needs no setup. The **outline** check needs a judgment (what a complete topic contains), so that judgment is written down once per topic in a file the owner reviews, and the check itself stays mechanical. Alternative: ask an LLM "is this complete?" on each run. Rejected: not repeatable, and the answer cannot be reviewed or versioned.

### Matching ideas to bites by terms

An idea is covered when one bite names all its terms, matched at word starts and ignoring case and Markdown marks ("electron" matches "electrons", not "neutron"). Simple, explainable, and wrong only in ways a reader can see in the report. The outline author must choose terms a real treatment cannot avoid. An optional `bite:` hint is tried first.

### Levels instead of core/extra

Each idea has `level` (intro, intermediate, advanced). A topic's node has `level` (default intro). Required ideas = at or below the topic level. This one field answers both "is it complete?" and "how far does it go?". `tier` stays as it is and is documented as the subject area.

### Diagrams

Kinds: process, cycle, hierarchy, timeline, comparison, cause-effect, concept-map, structure, graph (from common graphic-organizer types). A bite satisfies a diagram need with a Mermaid block or an image; a table satisfies `comparison`. The app draws Mermaid in the browser. `mermaid` is a dependency of the web package and is served at `/vendor/mermaid.min.js` (signed-in users only, like every page), loaded only on pages that have a diagram. No CDN, so no new outside service. On phones, a wide diagram keeps at least 70% of its natural size and scrolls sideways in its own box; the page itself never scrolls sideways.

### Where data is stored

Outlines (`library/**/*.outline.yaml`) and node levels are in git and reset to `main` on deploy. Nothing new on the `learners/` volume.

## Risks / Trade-offs

- **Term matching can give a false "covered"** when the words appear without the idea being taught. Mitigation: the report names the bite for each idea, so a reviewer can spot it; choose specific terms.
- **Outlines encode one view of a subject.** Mitigation: every outline must list its sources.
- **Mermaid is large (~3 MB).** Loaded only when a page has a diagram, then cached for a week.
