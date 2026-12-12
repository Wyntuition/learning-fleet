# diagrams Specification

## Purpose

Draw Mermaid diagrams in the reader, bite reader and sign-off views, and fit wide diagrams on a phone screen, so primers can teach with pictures as well as words.

## Requirements

### Requirement: Draw Mermaid diagrams
The full reader, the bite reader and the sign-off view SHALL draw ` ```mermaid ` code blocks as diagrams, using a copy of Mermaid served by the app itself. When the diagram library cannot load, the block SHALL stay readable as text.

#### Scenario: Primer with a diagram
- **WHEN** a learner opens a doc that has a Mermaid flowchart
- **THEN** the flowchart is drawn as a diagram, not shown as code

### Requirement: Diagrams on phones
On a screen 640px wide or less, a diagram wider than the screen SHALL keep at least 70% of its natural size and scroll sideways inside its own box, without sideways scrolling of the page.

#### Scenario: Wide flowchart at 390px
- **WHEN** a learner opens a six-box left-to-right flowchart at 390px
- **THEN** the box labels are readable and the diagram scrolls sideways; the page width stays 390px
