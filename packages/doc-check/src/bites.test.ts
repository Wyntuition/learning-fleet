import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { repoRoot } from "@learning-fleet/substrate";
import { biteForTerm, docBites, findBite, glossaryRows, parseCardFile, primerCards } from "./index";

const words = (n: number, w = "word") => Array.from({ length: n }, () => w).join(" ");

function doc(sections: string): string {
  return `---\ntype: concept-primer\ntitle: T\n---\n# T\n\nLead.\n\n${sections}\n## Check Your Understanding\n\n1. [recall] What is an isotope?\n   <details><summary>Answer</summary>\n\n   A form of an element with a different number of neutrons.\n   </details>\n\n## Glossary\n\n| Term | Definition |\n|------|------------|\n| **Isotope** | One of the forms of an element; isotopes differ in neutrons. |\n| **Nowhere** | Not in any bite. |\n`;
}

describe("bites", () => {
  test("section intro and each ### subsection are bites, in order", () => {
    const b = docBites(doc(`## I. Atoms\n\n${words(60)}\n\n### Isotopes\n\n**Isotopes** ${words(60, "neutron")}\n\n### Nucleus\n\n${words(60)}\n\n### Shells\n\n${words(60)}\n`));
    expect(b.map((x) => x.id)).toEqual(["i-atoms/1", "i-atoms/2", "i-atoms/3", "i-atoms/4"]);
    expect(b.map((x) => x.title)).toEqual(["I. Atoms", "Isotopes", "Nucleus", "Shells"]);
    expect(b[1].text.startsWith("### Isotopes")).toBe(true);
  });

  test("a subsection of a few paragraphs stays one bite", () => {
    const paras = Array.from({ length: 4 }, () => words(90)).join("\n\n");
    expect(docBites(doc(`## I. Long\n\n### Big\n\n${paras}\n`))).toHaveLength(1);
  });

  test("a very long subsection splits between paragraphs into parts of at most ~450 words", () => {
    const paras = Array.from({ length: 8 }, () => words(90)).join("\n\n");
    const b = docBites(doc(`## I. Long\n\n### Big\n\n${paras}\n`));
    expect(b.length).toBeGreaterThanOrEqual(2);
    expect(b.length).toBeLessThanOrEqual(3);
    for (const x of b) {
      expect(x.words).toBeGreaterThanOrEqual(200);
      expect(x.words).toBeLessThanOrEqual(450);
    }
    expect(b[0].title).toBe(`Big (1/${b.length})`);
  });

  test("a code block stays whole even when long", () => {
    const code = "```\n" + Array.from({ length: 30 }, () => words(9, "x")).join("\n\n") + "\n```";
    const b = docBites(doc(`## I. Code\n\n${words(50)}\n\n${code}\n`));
    expect(b.filter((x) => x.text.includes("```")).every((x) => (x.text.match(/```/g) ?? []).length === 2)).toBe(true);
  });

  test("a long table splits between rows and keeps its header", () => {
    const rows = Array.from({ length: 24 }, (_, i) => `| row ${i} | ${words(25)} |`).join("\n");
    const b = docBites(doc(`## I. Table\n\n| A | B |\n|---|---|\n${rows}\n`));
    expect(b.length).toBeGreaterThan(1);
    for (const x of b) expect(x.text.startsWith("| A | B |\n|---|---|")).toBe(true);
  });

  test("a short table is one bite", () => {
    const rows = Array.from({ length: 3 }, (_, i) => `| row ${i} | ${words(20)} |`).join("\n");
    const b = docBites(doc(`## I. Table\n\n| A | B |\n|---|---|\n${rows}\n`));
    expect(b).toHaveLength(1);
  });

  test("a tiny bite joins the next one in its section", () => {
    const b = docBites(doc(`## I. Atoms\n\nShort intro.\n\n### Isotopes\n\n${words(80)}\n`));
    expect(b).toHaveLength(1);
    expect(b[0].text).toContain("Short intro.");
    expect(b[0].text).toContain("### Isotopes");
  });

  test("self-check, references and glossary are not bites", () => {
    const b = docBites(doc(`## I. Atoms\n\n${words(60)}\n`));
    expect(b.map((x) => x.section.title)).toEqual(["I. Atoms"]);
  });

  test("findBite by id, ### heading or section title", () => {
    const b = docBites(doc(`## I. Atoms\n\n${words(60)}\n\n### Isotopes\n\n${words(60)}\n`));
    expect(findBite(b, "i-atoms/2")?.id).toBe("i-atoms/2");
    expect(findBite(b, "Isotopes")?.id).toBe("i-atoms/2");
    expect(findBite(b, "I. Atoms")?.id).toBe("i-atoms/1");
    expect(findBite(b, "Nope")).toBeNull();
  });

  test("the chemistry primer gives one bite per subsection: 20-35 bites, none over ~450 words", () => {
    const b = docBites(readFileSync(join(repoRoot(), "library/science/chemistry.md"), "utf8"));
    expect(b.length).toBeGreaterThanOrEqual(20);
    expect(b.length).toBeLessThanOrEqual(35);
    expect(b.every((x) => !/\(\d\/\d\)$/.test(x.title))).toBe(true); // nothing split in two
    expect(Math.max(...b.map((x) => x.words))).toBeLessThanOrEqual(450);
  });
});

describe("cards", () => {
  const text = doc(`## I. Atoms\n\n${words(60)}\n\n### Isotopes\n\n**Isotopes** have the same protons and a different number of neutrons. ${words(50)}\n`);
  const bites = docBites(text);

  test("glossary rows become definition-to-term cards on the bite that bolds the term", () => {
    expect(glossaryRows(text).map((r) => r.term)).toEqual(["Isotope", "Nowhere"]);
    expect(biteForTerm("Isotope", bites)?.id).toBe("i-atoms/2");
    const g = primerCards(text).filter((c) => c.source === "glossary");
    expect(g).toHaveLength(1); // "Nowhere" has no bite
    expect(g[0]).toMatchObject({ id: "g:isotope", bite: "i-atoms/2", back: "Isotope" });
    expect(g[0].front).not.toMatch(/isotope/i);
  });

  test("self-check questions link to the bite that covers them", () => {
    const q = primerCards(text).find((c) => c.source === "check");
    expect(q?.bite).toBe("i-atoms/2");
    expect(q?.front).toBe("What is an isotope?");
  });

  test("authored cards resolve their bite by heading", () => {
    const yaml = "cards:\n  - id: n1\n    bite: Isotopes\n    front: Q?\n    back: A.\n";
    const cards = primerCards(text, yaml);
    expect(cards.find((c) => c.id === "a:n1")).toMatchObject({ bite: "i-atoms/2", source: "authored" });
  });

  test("bad authored cards are reported", () => {
    const yaml = [
      "cards:",
      "  - { id: a, bite: Nowhere, front: Q, back: A }",
      "  - { id: b, bite: Isotopes, front: Q, back: A }",
      "  - { id: b, bite: Isotopes, front: Q, back: A }",
      "  - { id: c, bite: Isotopes, front: '', back: A }",
    ].join("\n");
    const rules = parseCardFile(yaml, bites).findings.map((f) => f.rule);
    expect(rules).toEqual(["cards.bite", "cards.duplicate", "cards.empty"]);
  });
});

test("a lead-in ending with a colon stays with the table it introduces", () => {
  const rows = Array.from({ length: 3 }, (_, i) => `| row ${i} | ${words(20)} |`).join("\n");
  const b = docBites(doc(`## I. Table\n\n${words(150)}\n\n${words(30)} found these:\n\n| A | B |\n|---|---|\n${rows}\n`));
  const withTable = b.find((x) => x.text.includes("| A | B |"))!;
  expect(withTable.text).toContain("found these:");
});
