import { describe, expect, test } from "bun:test";
import { parseOutline, topicCoverage } from "./index";

const words = (n: number) => Array.from({ length: n }, () => "word").join(" ");
const primer = (extra = "") =>
  `# T\n\n## I. Atoms\n\nAn atom has a **nucleus** of protons. ${words(50)}\n\n### Isotopes\n\n**Isotopes** differ in neutrons. ${words(50)}\n${extra}\n## Check Your Understanding\n\n1. [recall] What is an isotope?\n   <details><summary>Answer</summary>\n\n   Same protons, different neutrons.\n   </details>\n\n## Glossary\n\n| Term | Definition |\n|---|---|\n| **Isotope** | Same protons, different neutrons. |\n| **Nucleus** | The center. |\n`;

const outline = (ideas: string) => `sources:\n  - title: A syllabus\nideas:\n${ideas}`;

describe("shape", () => {
  test("every bite has a card and every glossary term is in a bite", () => {
    const c = topicCoverage(primer());
    expect(c.bites).toBe(2);
    expect(c.glossary).toMatchObject({ total: 2, inBites: 2 });
    expect(c.shapeOk).toBe(true);
    expect(c.complete).toBe(false); // no outline yet
  });

  test("a bite with no card fails the shape check", () => {
    const c = topicCoverage(primer(`\n### Shells\n\nElectrons sit in shells. ${words(60)}\n`));
    expect(c.bitesWithoutCards.map((b) => b.title)).toEqual(["Shells"]);
    expect(c.shapeOk).toBe(false);
  });
});

describe("outline", () => {
  test("bad outlines are reported", () => {
    const o = parseOutline("ideas:\n  - { id: a, idea: X, terms: [] }\n  - { id: b, idea: Y, terms: [y], level: expert }\n  - { id: c, idea: Z, terms: [z], diagram: doodle }\n");
    expect(o.findings.map((f) => f.rule)).toEqual(["outline.sources", "outline.terms", "outline.level", "outline.diagram"]);
  });

  test("an idea is covered when one bite names all its terms", () => {
    const c = topicCoverage(primer(), {
      outline: outline("  - { id: iso, idea: Isotopes, terms: [isotope, neutron] }\n  - { id: gas, idea: Gas laws, terms: [pressure, volume] }\n"),
    });
    expect(c.outline!.ideas.map((r) => [r.idea.id, r.bite?.title ?? null])).toEqual([["iso", "Isotopes"], ["gas", null]]);
    expect(c.complete).toBe(false);
  });

  test("ideas above the topic's target level are not required", () => {
    const o = outline("  - { id: iso, idea: Isotopes, terms: [isotope] }\n  - { id: cfg, idea: Configurations, terms: [orbital], level: intermediate }\n");
    expect(topicCoverage(primer(), { outline: o, target: "intro" }).complete).toBe(true);
    const deep = topicCoverage(primer(), { outline: o, target: "intermediate" });
    expect(deep.complete).toBe(false);
    expect(deep.outline!.byLevel.intermediate).toEqual({ total: 1, covered: 0 });
  });

  test("an idea that asks for a diagram needs one in its bite; a table counts as a comparison", () => {
    const o = outline("  - { id: iso, idea: Isotopes, terms: [isotope], diagram: structure }\n");
    expect(topicCoverage(primer(), { outline: o }).outline!.ideas[0].diagramMissing).toBe(true);
    const withDiagram = primer().replace("**Isotopes** differ", "```mermaid\ngraph LR; A-->B\n```\n\n**Isotopes** differ");
    expect(topicCoverage(withDiagram, { outline: o }).complete).toBe(true);
    const cmp = outline("  - { id: iso, idea: Isotopes, terms: [isotope], diagram: comparison }\n");
    const withTable = primer().replace("**Isotopes** differ", "| A | B |\n|---|---|\n| 1 | 2 |\n\n**Isotopes** differ");
    expect(topicCoverage(withTable, { outline: cmp }).complete).toBe(true);
  });

  test("terms match word starts, so 'electron' does not match 'neutron'", () => {
    const o = outline("  - { id: e, idea: Electrons, terms: [electron] }\n");
    expect(topicCoverage(primer(), { outline: o }).outline!.ideas[0].bite).toBeNull();
  });
});
