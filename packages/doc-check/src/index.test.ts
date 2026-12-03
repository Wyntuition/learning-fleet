import { describe, expect, test } from "bun:test";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  bestSection,
  parseAgentReport,
  signoffChecks,
  signoffFlags,
  signoffNotes,
  signoffProblem,
  checkDoc,
  checkLibrary,
  docSections,
  parseSelfCheck,
  questionId,
  recordReview,
  referenceEntries,
  reviewState,
  slugify,
  titleSimilarity,
} from "./index";
import { repoRoot } from "@learning-fleet/substrate";

const TODAY = "2026-11-25";

function primer(opts: { fm?: string; skip?: string[] } = {}): string {
  const glossary = Array.from({ length: 16 }, (_, i) => `| **Term ${i}** | Definition ${i}. |`).join("\n");
  const refs = Array.from({ length: 6 }, (_, i) => `- Author ${i}, "Paper ${i}," NeurIPS 2026.`).join("\n");
  const sections: Record<string, string> = {
    core: "## I. Core Ideas\n\nUse X.\n",
    anti: "## II. Anti-Patterns\n\n- Don't do Y.\n",
    start: "## III. Where to Start\n\n1. Build Z.\n",
    refs: `## Key References\n\n${refs}\n`,
    glossary: `## Glossary\n\n| Term | Definition |\n|------|------------|\n${glossary}\n`,
  };
  const body = Object.entries(sections)
    .filter(([k]) => !opts.skip?.includes(k))
    .map(([, v]) => v)
    .join("\n---\n\n");
  return `---
type: primer
title: Test Primer
status: review
written: 2026-10-01
${opts.fm ?? "reviews: []"}
---
# Test Primer

Why this matters now.

Sister primers: [Other](other.md)

---

${body}`;
}

const rules = (text: string) => checkDoc(text, { today: TODAY }).findings.map((f) => `${f.severity}:${f.rule}`);

describe("checkDoc", () => {
  test("complete primer has no errors", () => {
    const found = rules(primer());
    expect(found.filter((r) => r.startsWith("error"))).toEqual([]);
    expect(found).toContain("warn:review.unverified");
  });

  test("missing front matter is an error", () => {
    expect(rules("# Title\n\nBody\n")).toEqual(["error:frontmatter.missing"]);
  });

  test("missing anti-patterns and glossary are errors", () => {
    const found = rules(primer({ skip: ["anti", "glossary"] }));
    expect(found).toContain("error:section.anti-patterns");
    expect(found).toContain("error:section.glossary");
  });

  test("headings inside code fences are ignored", () => {
    const text = primer().replace("Use X.", "Use X.\n\n```bash\n# not a heading\n```");
    expect(rules(text)).not.toContain("error:h1.multiple");
  });

  test("placeholders are errors", () => {
    expect(rules(primer().replace("Use X.", "TODO: write this"))).toContain("error:content.placeholder");
  });

  test("stable without a fact check is an error", () => {
    expect(rules(primer().replace("status: review", "status: stable"))).toContain("error:review.stable-unverified");
  });

  test("fact checks expire after the type interval", () => {
    const fm = { type: "primer", title: "t", status: "review", written: "2025-01-01", reviews: [{ date: "2025-06-01", by: "wyn", scope: "facts" }] } as const;
    expect(reviewState({ ...fm, reviews: [...fm.reviews] }, TODAY)).toEqual({
      state: "overdue",
      lastVerified: "2025-06-01",
      dueOn: "2026-06-01",
    });
  });

  test("decision requires decision_status", () => {
    const text = "---\ntype: decision\ntitle: \"Decision Record: X\"\nstatus: review\nwritten: 2026-01-01\n---\n# Decision Record: X\n";
    expect(rules(text)).toContain("error:frontmatter.invalid");
  });
});

const SELF_CHECK = `## Check Your Understanding

1. [recall] What is X?
   <details><summary>Answer</summary>

   X is the core idea.
   </details>

2. [explain] Why does X beat Y?
   <details><summary>Answer</summary>Because Y fails under load.</details>

3. [apply] You see Z. What do you do?
   <details><summary>Answer</summary>

   Use X, then
   measure.
   </details>

4. [misconception] "Y is always fine." What's wrong?
   <details><summary>Answer</summary>Y breaks at scale.</details>

5. [explain] How does X relate to W?
   <details><summary>Answer</summary>W feeds X.</details>
`;

const withSelfCheck = (sc = SELF_CHECK) => primer().replace("## Key References", `${sc}\n---\n\n## Key References`);

describe("self-check questions", () => {
  test("parses questions, kinds, and hidden answers", () => {
    const qs = parseSelfCheck(withSelfCheck());
    expect(qs.map((q) => q.kind)).toEqual(["recall", "explain", "apply", "misconception", "explain"]);
    expect(qs[0].answer).toBe("X is the core idea.");
    expect(qs[1].answer).toBe("Because Y fails under load.");
    expect(qs[2].answer).toBe("Use X, then\nmeasure.");
    expect(qs[0].id).toBe(questionId("What is X?"));
  });

  test("well-formed section passes and is exempt from Roman numbering", () => {
    const found = rules(withSelfCheck());
    expect(found.filter((r) => r.includes("selfcheck") || r.includes("sections."))).toEqual([]);
  });

  test("missing section is a warning for primers and an error for concept primers", () => {
    expect(rules(primer())).toContain("warn:selfcheck.missing");
    expect(rules(primer().replace("type: primer", "type: concept-primer"))).toContain("error:selfcheck.missing");
  });

  test("questions without answers are errors; untagged or recall-only sets warn", () => {
    const sc = "## Check Your Understanding\n\n" + Array.from({ length: 5 }, (_, i) => `${i + 1}. Question ${i}?\n`).join("\n");
    const found = rules(withSelfCheck(sc));
    expect(found.filter((r) => r === "error:selfcheck.answer")).toHaveLength(5);
    expect(found).toContain("warn:selfcheck.kind");
    expect(found).toContain("warn:selfcheck.kinds");
  });

  test("stable on agent reviews alone is an error", () => {
    const fm = 'reviews:\n  - { date: 2026-11-01, by: "agent:claim-checker", scope: facts }';
    const text = primer({ fm }).replace("status: review", "status: stable");
    expect(rules(text)).toContain("error:review.stable-agent-only");
    const human = primer({ fm: `${fm}\n  - { date: 2026-11-02, by: wyn, scope: facts }` }).replace("status: review", "status: stable");
    expect(rules(human)).not.toContain("error:review.stable-agent-only");
  });
});

describe("recordReview", () => {
  test("appends review and refuses stable when errors remain", () => {
    const dir = mkdtempSync(join(tmpdir(), "doc-check-"));
    const good = join(dir, "good.md");
    writeFileSync(good, primer());
    recordReview(good, { date: TODAY, by: "wyn", scope: "full" }, { status: "stable", today: TODAY });
    const after = checkDoc(readFileSync(good, "utf8"), { today: TODAY });
    expect(after.frontMatter?.status).toBe("stable");
    expect(after.review?.state).toBe("verified");

    const bad = join(dir, "bad.md");
    writeFileSync(bad, primer({ skip: ["anti"] }));
    expect(() => recordReview(bad, { date: TODAY, by: "wyn", scope: "full" }, { status: "stable", today: TODAY })).toThrow(
      /Refusing to mark stable/,
    );
  });
});

describe("checkLibrary", () => {
  test("every library doc has valid front matter and nodes point at real docs", async () => {
    const report = await checkLibrary(repoRoot(), { today: TODAY });
    const structural = report.files.flatMap((f) =>
      f.findings
        .filter((x) => x.severity === "error" && /^(frontmatter|node)\./.test(x.rule))
        .map((x) => `${f.path}: ${x.message}`),
    );
    expect(structural).toEqual([]);
    expect(report.files.filter((f) => f.path.endsWith(".md")).every((f) => f.type !== null)).toBe(true);
  });
});

describe("citations (offline parts)", () => {
  test("reference entries pick out DOIs, arXiv ids, titles and years", () => {
    const md = primer().replace(
      /## Key References\n\n[\s\S]*?\n\n---/,
      `## Key References\n\n- **Roediger & Karpicke.** "Test-Enhanced Learning." *Psychological Science*, 2006. doi:10.1111/j.1467-9280.2006.01693.x\n- Vaswani et al., *Attention Is All You Need*, 2017. arXiv:1706.03762\n\n---`,
    );
    const refs = referenceEntries(checkDoc(md));
    expect(refs.map((r) => [r.doi, r.arxiv, r.title, r.years])).toEqual([
      ["10.1111/j.1467-9280.2006.01693.x", null, "Test-Enhanced Learning", [2006]],
      [null, "1706.03762", "Attention Is All You Need", [2017]],
    ]);
  });

  test("title similarity tolerates subtitles but not different papers", () => {
    expect(titleSimilarity("Test-Enhanced Learning", "Test-enhanced learning: taking memory tests improves long-term retention")).toBe(1);
    expect(titleSimilarity("Attention Is All You Need", "Deep Residual Learning for Image Recognition")).toBeLessThan(0.3);
  });
});

describe("sections", () => {
  test("slugs match GitHub anchors and the best section answers the question", () => {
    expect(slugify("II. Models: Useful & *Simple* Things")).toBe("ii-models-useful--simple-things");
    const sections = docSections("# T\n\n## I. Gravity\n\nMass bends spacetime; orbits are free fall.\n\n## II. Light\n\nPhotons carry momentum.\n");
    expect(bestSection("Why are orbits a kind of free fall? Because mass bends spacetime", sections)?.slug).toBe("i-gravity");
  });
});

describe("human sign-off", () => {
  const report = [
    "# Answer-key check: Relativity",
    "Checked: 2026-11-25 by agent:answer-key-checker · File: library/science/relativity.md",
    "Summary: 7 correct as written · 1 fixed",
    "",
    "## Q1 [recall] State the two postulates.",
    "Verdict: correct",
    "Primer section: I. The Puzzle",
    "Sources: https://example.org/a ; https://example.org/b",
    "Notes: Fine.",
    "",
    "## Q2 [explain] Why do muons reach the ground?",
    "Verdict: fixed (incomplete)",
    "Primer section: III. Moving Clocks",
    "Notes: Added the lifetime figure.",
    "",
    "## Residual doubts (not key-relevant, unverified)",
    "- The 1919 plate figures.",
    "- GPS drift per day.",
    "",
    "## Follow-up fixes outside the answer keys (2026-11-25)",
    "- Corrected the Box quote date.",
  ].join("\n");

  test("parseAgentReport splits verdicts, open flags, and edits", () => {
    const r = parseAgentReport(report, "reports/answer-keys/relativity.md");
    expect(r.title).toBe("Relativity");
    expect(r.summary).toBe("7 correct as written · 1 fixed");
    expect(r.questions.map((q) => [q.n, q.kind, q.fixed])).toEqual([[1, "recall", false], [2, "explain", true]]);
    expect(r.questions[0].sources).toEqual(["https://example.org/a", "https://example.org/b"]);
    expect(r.flags).toEqual(["The 1919 plate figures.", "GPS drift per day."]);
    expect(r.changes).toEqual(["Corrected the Box quote date."]);
    const flags = signoffFlags([r]);
    expect(flags.map((f) => f.kind)).toEqual(["flag", "flag", "fix"]);
    expect(flags[2].section).toBe("III. Moving Clocks");
  });

  test("signoffChecks only asks for what the doc has", () => {
    expect(signoffChecks({ flags: false, questions: false, references: true }).map((c) => c.id)).toEqual(["read", "refs", "dated"]);
    expect(signoffChecks({ flags: true, questions: true, references: true })).toHaveLength(5);
  });

  test("signoffProblem requires a person, a check, and a complete review for stable", () => {
    const base = { by: "Wyn", checks: ["read"], applicable: ["read", "refs"], references: [], flagsChecked: 0, flagsTotal: 2 };
    expect(signoffProblem(base)).toBeNull();
    expect(signoffProblem({ ...base, by: " " })).toContain("name");
    expect(signoffProblem({ ...base, by: "agent:bot" })).toContain("people");
    expect(signoffProblem({ ...base, checks: [] })).toContain("checklist");
    expect(signoffProblem({ ...base, status: "stable" })).toContain("refs");
    expect(signoffProblem({ ...base, checks: ["read", "refs"], status: "stable" })).toContain("flagged");
    expect(signoffProblem({ ...base, checks: ["read", "refs"], flagsChecked: 2, status: "stable" })).toBeNull();
  });

  test("signoffNotes records what was checked", () => {
    const notes = signoffNotes({ by: "Wyn", checks: ["read", "refs"], applicable: [], references: ["**Einstein, A.** 1905."], flagsChecked: 1, flagsTotal: 2, notes: "GPS figure ok" });
    expect(notes).toBe("Sign-off checklist: read, refs. flagged items checked: 1/2. references opened (1): Einstein, A. 1905. Notes: GPS figure ok");
  });
});
