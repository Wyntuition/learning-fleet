# Visualization: Bookshelf Specification

The bookshelf is the primary human-facing surface of the system. It renders the substrate as a **library you can walk down**, with the learner overlay coloring books by what's been read, retained, in plan, or required for a goal.

This document specifies what gets rendered and how. Tech choices are deferred (see [§ Tech Choice](#tech-choice)).

---

## Visual Metaphor

A library hall:

- **Floor-to-ceiling shelves** lining a long wall
- **Sections** separated by labeled discipline signs ("Computer Science", "Music Theory", "Philosophy")
- **Left → right** traversal moves from beginner / foundational to advanced / specialized
- **Up → down** within a section is fine to use for sub-grouping (e.g., shelves by tier or sub-field)
- The user **scrolls horizontally** ("walks down the hall") through the disciplines they have activated

This metaphor is intentional. People know how to read a library. The bookshelf renders the substrate as something physically intuitive instead of a graph viz that requires explanation.

---

## What Goes On A Shelf

A shelf renders the substrate's `canonical_refs` filtered by `weight`:

| Weight | Visual representation | Notes |
|---|---|---|
| `shelf` | **Hardcover book**, full size | The "core textbook" set. ~5–15 per discipline. |
| `foundational` (book) | Hardcover book, full size | Treated as shelf-tier for rendering. |
| `foundational` (paper) | **Bound journal volume** | Stacked vertically, labeled "Foundational Papers — RAG" |
| `significant` (paper) | Bound journal volume, smaller | Same shelf as foundational papers, lower weight |
| `primer` | **House-bound notebook** | Visually distinguishable from external books; binding shows internal authorship |
| `practice` (lab) | **Reading-table object** | Lab manual on a table next to the shelf, not on it |
| `optional` | Not rendered by default; toggle to show | Avoid clutter |

The render is opinionated. The substrate may have 50 references on a node; the bookshelf shows only the curated set.

---

## What Goes In A Section

A **section** is a discipline (depth-1 node, e.g., "Software and Applications Development").

Within a section, sub-shelves correspond to **fields** (depth-2 nodes, e.g., "AI Engineering", "Web Development", "Operating Systems"):

```
┌───────────────────────────────────────────────────────────┐
│ SOFTWARE AND APPLICATIONS DEVELOPMENT                     │
├───────────────────────────────────────────────────────────┤
│  AI Engineering                                           │
│  ┌──┐┌──┐┌──┐┌──┐┌──┐  ┌──┐┌──┐┌──┐┌──┐┌──┐              │
│  │  ││  ││  ││  ││  │  │  ││  ││  ││  ││  │              │
│  └──┘└──┘└──┘└──┘└──┘  └──┘└──┘└──┘└──┘└──┘              │
│  ◀── beginner / foundations            advanced ──▶       │
├───────────────────────────────────────────────────────────┤
│  Web Development                                          │
│  ┌──┐┌──┐┌──┐┌──┐                                        │
│  │  ││  ││  ││  │   (depth-2 field with fewer refs)      │
│  └──┘└──┘└──┘└──┘                                        │
└───────────────────────────────────────────────────────────┘
```

Drilling into a field shows depth-3 sub-shelves (one per topic, e.g., "RAG", "Embeddings", "Evaluation"). Drilling further into a topic shows depth-4 sub-shelves where they exist.

---

## Left-to-Right Ordering

The left-to-right ordering within a section is **not free** — the DAG doesn't naturally provide it. We compute it:

1. **Primary sort: `tier`** (1 = foundational, 4 = advanced) on the parent node
2. **Secondary sort: topological order on `prerequisites`** within tier (a node comes after its prereqs)
3. **Tiebreaker: alphabetical** (stable, predictable)

Where the prereq DAG has independent branches, those become parallel sub-shelves rather than forced into a single line.

Tier assignments live on the substrate node (`tier: 2`). The render computes the order at build time from the substrate.

---

## The Learner Overlay (Heatmap)

The bookshelf is the substrate. The **overlay** is the learner. Books on the shelf get a visual treatment based on `learner-state`:

| Learner state | Visual treatment |
|---|---|
| `read` + `retained` (recent) | Full color, normal binding, slight glow on the spine |
| `read` + stale (last_read > expected_decay_months) | Faded/desaturated spine; "dust on the cover" |
| `reading` (in progress) | Bookmark sticking out; slightly pulled forward |
| `in_plan` (current learning plan) | Highlighted; glowing spine in the plan's accent color |
| `skipped` intentionally | Upside-down book; grayed out |
| `unread` | Grayscale; "still in shrinkwrap" treatment |
| `aware_only` (read summary, not source) | Half-color (gradient: spine title visible, body desaturated) |

Hovering on a book shows a card: title, author, why_canonical, your read history, the substrate node it belongs to.

---

## Goal Tinting (Color-Coded Minimums)

The user can overlay one or more **goals**. Each goal gets a color. Books required to achieve the goal get tinted:

| Goal example | Color | What it tints |
|---|---|---|
| "Ship a production AI agent" | Red | All `weight: shelf` and `weight: foundational` refs in the union of nodes in the goal's plan |
| "Liberal arts foundation" | Blue | One `weight: shelf` book per depth-1 discipline in arts/humanities/sciences |
| "ML research foundation" | Green | The `weight: foundational` set across statistics, ML, deep learning |
| "Pass the bar exam" | Purple | The exam's required substrate nodes' shelf books |

Books required by **multiple goals** get **striped spines** (red+blue stripe, etc.). Books required by **none** get no goal tint (their state still shows via the heatmap).

The user toggles goals on/off. The bookshelf is the same; the tinting changes.

---

## Team / Group Bookshelf

For team profiles, the heatmap aggregates:

| Aggregate state | Visual treatment |
|---|---|
| Read by ≥N team members (configurable) | Solid spine, full color |
| Read by exactly one team member | Thin colored band on the spine in that member's color (bus-factor signal) |
| Read by some, stale across the team | Aged/dusty treatment with team count in corner |
| Unread by team | Grayscale |

Hovering shows the per-member breakdown.

---

## Navigation and Discovery

Beyond walking the hall:

- **Search bar**: full-text over node titles, ref titles, contributor names; jumps you to that section
- **Goal selector**: top-of-screen toggle for goal tints
- **Time slider**: "show me the bookshelf as of [year]" — replays the substrate's growth over its history
- **Random walk**: "take me to a random discipline I haven't visited" (for serendipity)
- **Reading-list panel**: ephemeral list of books I've pulled off the shelf to read next, drag-and-drop ordering

---

## Thin viz (Learn Path v1)

Before the interactive hall, ship orientation with contract-backed thin viz:

1. **Path map** — ordered nodes for the current goal, left → right, with learner-state glyphs
2. **Topic heatmap** — one discipline’s topics × status (unread / reading / read / practiced)
3. **Static SVG shelf** (optional) — shelf-weight refs for the seed discipline as a metaphor proof

Generated as a single HTML file from substrate + learner state (`bun run learn -- viz`). No second data model.

## Tech Choice

| Option | Pros | Cons |
|---|---|---|
| **2D web (React + Konva or PixiJS, or plain Canvas/DOM)** | Mature, performant, easy to ship; works in any browser | Less "physical" feeling; harder to suggest depth/3D |
| **3D web (Three.js / React-Three-Fiber)** | True hall metaphor; immersive | More compute, more dev time, accessibility harder |
| **Native (Tauri/Electron + 2D)** | Better performance, file-system access for personal use | Distribution overhead; reduces public-good potential |

**v1:** thin HTML/SVG map (above). **v1.3:** interactive 2D bookshelf for one seed discipline with heatmap + goal tint. Full multi-discipline hall later.

When building interactive, **2D web** is the starting point — fastest to ship, broadest reach, easiest to make accessible.

---

## Accessibility Considerations (Non-Negotiable)

The bookshelf metaphor is visual. The system must work for non-visual consumers too:

- All bookshelf data is queryable via the substrate API
- Screen-reader-friendly DOM/ARIA structure: shelf → section → field → book
- Keyboard navigation: arrow keys move along the shelf; tab cycles through interactive elements
- Color overlays have non-color signals too (icons, patterns)
- "List view" toggle that abandons the metaphor for pure tabular browsing

---

## Open Questions

- Should non-book references (papers, primers, labs) appear on the shelf or in a separate "reading table" zone next to it?
- Is the time slider valuable or distracting?
- Do team bookshelves need per-member toggle filters?
- Should the bookshelf show *aspirational* books (pinned future reading) differently from random unread books?

These will be revisited when we begin the bookshelf build (post-pilot).
