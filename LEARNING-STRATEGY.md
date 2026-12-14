# Learning Strategy: Engineering Primer Libraries

This document captures the methodology used to produce the AI Engineering primer library in `agent-systems/`. It is designed to be handed to an AI agent (or a human) to reproduce, extend, or create a new primer library for any discipline.

Reference library index: [AI Engineering Primer Library](agent-systems/README.md)

Hands-on supplement: [Learning Strategy Lab](learning-strategy-lab.md)

---

## I. The Goal

Build a self-contained library of primers that takes a team from "I've heard of this" to "I can make informed engineering decisions about this" in one reading session per topic. Not academic surveys. Not tutorials. Decision-making references for practitioners.

The library should be:
- **Complete** — covers every major topic in the discipline with no critical gaps
- **Consistent** — every primer follows the same structure, voice, and depth
- **Current** — references reflect the state of the art, not yesterday's consensus
- **Cross-referenced** — primers link to each other where concepts overlap
- **Actionable** — readers leave knowing what to build, not just what exists

---

## II. The Process

### Step 1: Identify the Discipline Boundary

Define the discipline as a single sentence. Everything inside the boundary gets a primer. Everything outside is either a different discipline or too narrow for primer-level treatment.

**Example:** "AI engineering is the discipline of building, deploying, and operating production systems that use large language models as core components."

### Step 2: Enumerate Topics via Research

Start with 2-3 seed primers on the topics you know best. Then systematically identify the remaining topics by:

1. **Literature scan** — search for "complete curriculum", "body of knowledge", "skills taxonomy" for the discipline. Look for university courses, certification programs, and industry reports.
2. **Dependency analysis** — for each existing primer, ask "what concepts does this assume the reader already understands?" Those assumptions are candidate topics.
3. **Gap analysis** — for each existing primer, ask "what would a reader need to learn next to act on this?" Those next steps are candidate topics.
4. **Practitioner survey** — ask experienced engineers: "what do you wish you'd understood earlier?"

### Step 3: Organize into Tiers

Group topics into 3-5 tiers that represent layers of the stack or phases of maturity. The tiers provide reading order guidance and show how topics relate.

**Example tiers from the AI engineering library:**
- **Runtime** — the agent harness, context engineering, model selection
- **Knowledge & Retrieval** — memory, embeddings, RAG
- **Quality & Safety** — evals, guardrails, observability
- **Scaling & Specialization** — multi-agent, fine-tuning, computer use

### Step 4: Write Each Primer

For each topic, follow this production process:

#### 4a. Deep Research (30-60 min per topic)
- Search for the most recent sources (within the last 6 months)
- Prioritize: primary research papers, official documentation, practitioner blog posts from recognized experts, industry reports
- Collect: frameworks, comparison tables, benchmark data, tool landscapes, anti-patterns
- Discard: marketing content, outdated tutorials, content that parrots other sources without adding insight

#### 4b. Outline (10 min)
- 10-12 Roman numeral sections covering the full scope
- Each section should answer one question a practitioner would ask
- End with Key References and Glossary

#### 4c. Draft (60-90 min)
- Follow the style guide exactly (see §III)
- Write opinionated guidance, not balanced surveys — "use X" not "X and Y are both options"
- Include comparison tables for any landscape with 3+ options
- Add code/config examples where they clarify a concept
- Cross-reference sister primers by relative link

#### 4d. Review (15 min)
- Does every section answer a concrete question?
- Are references dated and specific (not "recent research shows...")?
- Is the voice consistent with other primers in the library?
- Are anti-patterns included (what NOT to do)?
- Is there a clear "what to do first" for teams starting from zero?

### Step 5: Create the Top-Level Index

After all primers are written:
1. Write a `README.md` with a table of contents organized by tier
2. Add a dependency map showing how primers connect
3. Add a "Quick Reference" table mapping goals to reading paths

### Step 6: Maintain

Primers decay. The field moves. Schedule a review cadence:
- **Quarterly** — scan each primer for outdated tool versions, dead links, and superseded practices
- **On trigger** — when a major model release, framework launch, or regulatory change affects a primer's core advice, update immediately
- **Annually** — reassess the topic list. Are there new topics that deserve their own primer? Have any topics merged or become irrelevant?

---

## III. The Style Guide

Every primer in a library must follow the same template to maintain consistency. The machine-checkable form of these rules (plus labs and decision records) is the [knowledge doc schema](docs/substrate/doc-schema.md); run `bun run learn -- check` to validate.

### Structure

```
# Title

[1-3 sentence intro: why this topic matters NOW. Punchy, opinionated, no throat-clearing.]

Sister primers: [links to 2-4 most related primers]

---

## I. [First Major Topic]
## II. [Second Major Topic]
...
## X. Anti-Patterns
## XI. [Practical Starting Point]

---

## Key References

## Glossary
```

### Voice Rules

- **Direct and confident.** "Use X" not "one might consider X." State opinions, then back them with evidence.
- **Practitioner, not professor.** Write for someone building a system, not writing a paper.
- **No throat-clearing.** No "in today's rapidly evolving landscape..." openings. State the problem, state the answer.
- **Specific over general.** Name tools, cite papers with dates, give numbers. "Cohere embed-v4 (March 2026)" not "modern embedding models."
- **Anti-patterns are mandatory.** Every primer must include a section on what NOT to do. Practitioners learn as much from mistakes as from best practices.

### Formatting Rules

- H1 for title only
- `## I.`, `## II.`, etc. for major sections (Roman numerals)
- `### Subsection` within sections
- `---` horizontal rules between major sections
- Tables for any comparison of 3+ items
- Bullet lists for properties, characteristics, design principles
- Code/config blocks where they clarify (but this is not a tutorial — code is illustrative, not copy-paste)
- Target 400-600 lines per primer

### Reference Rules

- Cite specific papers, tools, and frameworks with dates
- Prefer sources from the last 12 months
- Include the original source, not a summary blog post about the source
- Key References section at the end, organized by subtopic if >8 references
- Glossary section with 15-25 terms defined in 1-2 sentences each

---

## IV. Learning Artifact Types

A primer library is the anchor artifact, but it should not be the only thing the fleet produces. A strong learning system mixes durable deep references with shorter, faster, more situational artifacts.

### Engineering Primer Libraries

This document is primarily about **engineering primer libraries**: a structured set of long-form references that covers a discipline end-to-end.

The primer library is the backbone because it gives you:
- **Coverage** — the whole field, not isolated facts
- **Consistency** — one voice, one structure, one reading path
- **Durability** — primers stay useful longer than briefs and news summaries
- **Decision support** — enough depth to choose architectures, tools, and tradeoffs

Use a primer library when the goal is:
- to learn a whole discipline
- to onboard a team into a new technical area
- to build a durable internal reference set
- to create the base layer that other artifacts can point into

Within that library, the **primer** is the canonical document type:

| Type | Length | Depth | Shelf Life | Purpose |
|------|--------|-------|------------|---------|
| **Primer** | 400-600 lines | Comprehensive | 6-12 months | Understand a whole topic area, make engineering decisions |

### Other Artifact Types the Fleet Should Consider

Once the primer library exists, the fleet should also generate the surrounding artifacts that make learning faster, fresher, and more operational.

| Type | Length | Depth | Shelf Life | Purpose |
|------|--------|-------|------------|---------|
| **Paper Summary** | 50-100 lines | Narrow | 1-2 years | Distill one research paper or industry report into actionable insights |
| **Cutting-Edge Brief** | 20-50 lines | Narrow | 1-3 months | Capture a breaking development before it is primer-worthy |
| **Decision Record** | 30-60 lines | Narrow | Permanent | Document a specific technical choice, options considered, and rationale |
| **Playbook** | 50-150 lines | Procedural | 6-12 months | Step-by-step instructions for a recurring task |
| **Runbook** | 30-100 lines | Procedural | 6-12 months | Handle a failure, incident, or maintenance workflow under pressure |
| **Lab / Hands-On Supplement** | 150-450 lines | Applied | 6-12 months | Walk through trying a concept locally so the reader can build intuition |
| **Reading Path** | 20-60 lines | Curated | 3-6 months | Give a tailored order for learning a topic based on goals or experience |
| **Comparison Matrix** | 30-80 lines | Analytical | 3-6 months | Compare tools, models, frameworks, or architectures side by side |
| **Annotated Bibliography** | 30-100 lines | Curated | 3-6 months | Collect the best sources on a topic with brief notes on why each matters |
| **Case Study** | 50-150 lines | Applied | 6-12 months | Show how a real system, failure, migration, or design decision played out |
| **Glossary / Concept Sheet** | 20-80 lines | Foundational | 6-12 months | Define terms quickly for onboarding and just-in-time lookup |
| **FAQ / Misconceptions Sheet** | 20-80 lines | Clarifying | 3-6 months | Answer recurring questions and correct common misunderstandings |

### When to Use Which

- **Primer** when you need durable understanding of a topic area
- **Paper Summary** when one source is important enough to preserve but too narrow for a primer
- **Cutting-Edge Brief** when the field moved this week and you need a fast capture now
- **Decision Record** when learning is attached to a real engineering choice
- **Playbook / Runbook** when knowledge needs to become repeatable action
- **Lab** when the team needs to feel the system locally, not just read about it
- **Reading Path** when the same library must serve beginners and advanced readers
- **Comparison Matrix** when the bottleneck is choosing among options
- **Annotated Bibliography** when you want to preserve the best external sources without rewriting them all immediately
- **Case Study** when an example will teach faster than a taxonomy
- **Glossary / FAQ** when onboarding friction comes from language, not architecture

### How These Relate

```
Cutting-Edge Brief  ──accumulate──►  Primer  ──inform──►  Decision Record
       │                                │                        │
       ├──── summarize ◄── Paper Summary│                        ├──► Playbook
       │                                │                        └──► Runbook
       ├──────────────────────────────►  Comparison Matrix
       ├──────────────────────────────►  Annotated Bibliography
       └──────────────────────────────►  FAQ / Glossary / Reading Path

Primer  ──reinforce──►  Lab
Case Study ──contextualize──► Primer
```

The rule of thumb:
- **Primers** are the durable backbone
- **Briefs and summaries** keep the backbone current
- **Decision records, playbooks, and runbooks** connect learning to real work
- **Labs and case studies** turn abstract understanding into intuition
- **Reading paths, glossaries, FAQs, and comparison matrices** reduce friction for the next learner

---

## V. Reproducing This Library for Another Discipline

In this repo, the exact files, commands and final checklist are in [docs/add-content.md](docs/add-content.md).

To generate a primer library for a new discipline (e.g., platform engineering, data engineering, security engineering):

1. **Define the boundary** (§II Step 1)
2. **Seed with 2-3 topics** you know well — write those primers first to establish the voice and depth
3. **Research the full topic set** (§II Step 2) — aim for 8-15 primers. Fewer means topics are too broad. More means topics are too narrow.
4. **Organize into tiers** (§II Step 3)
5. **Write in parallel batches of 3** — this is the natural unit for quality control. After each batch, review for consistency before starting the next.
6. **Create the index** (§II Step 5)
7. **Store as markdown files** in a single directory with a README.md. Markdown is the right starting format: version-controlled, human-readable, agent-readable, and trivially convertible to other formats later.

### Automation Opportunity

The research → outline → draft → review loop is highly automatable with an agent fleet. See the companion PRD: [Learning Agent Fleet](prd-learning-agent-fleet.md).

If you want to try the process end-to-end on a local machine, use the [Learning Strategy Lab](learning-strategy-lab.md). It walks through building a small two-topic library from scratch using markdown files and repeatable prompts.

---

## VI. Quality Checklist

Before considering a primer library complete, verify:

- [ ] Every major topic in the discipline has a primer
- [ ] No two primers cover the same ground (dedup)
- [ ] Every primer follows the style guide (structure, voice, formatting, references)
- [ ] Every primer has a Glossary and Key References section
- [ ] Cross-references between primers use relative links and are bidirectional
- [ ] The README has a TOC, dependency map, and quick reference table
- [ ] At least 60% of references are from the last 12 months
- [ ] Every primer includes an Anti-Patterns section
- [ ] Every primer includes practical starting guidance ("what to do first")
- [ ] A non-expert reader can follow the suggested reading order and build understanding incrementally
