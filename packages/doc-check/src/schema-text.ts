import { DOC_TYPE_SPECS, DocTypeSchema, type DocType } from "@learning-fleet/contract";

const FRONT_MATTER_FIELDS = `Front matter (YAML between --- lines, all doc types):
  type                     ${DocTypeSchema.options.join(" | ")}
  title                    must match the H1
  status                   draft | review | stable | deprecated
                           stable requires no errors and an in-date fact check
  node                     substrate node id this doc serves (primers, labs)
  written                  YYYY-MM-DD
  review_interval_months   optional override of the type default; null = permanent
  decision_status          decisions only: proposed | accepted | superseded | rejected
  reviews                  appended by \`learn verify\`:
                           - { date: YYYY-MM-DD, by: <name>, scope: facts | sources | full, notes? }`;

export function describeSchema(type?: DocType): string {
  if (!type) {
    const types = Object.values(DOC_TYPE_SPECS)
        .map((s) => `  ${s.type.padEnd(15)} ${s.description}`)
      .join("\n");
    return `${FRONT_MATTER_FIELDS}\n\nDoc types:\n${types}\n\nRun \`learn schema <type>\` for structure rules.`;
  }
  const s = DOC_TYPE_SPECS[type];
  const out: string[] = [`${s.type}: ${s.description}`, ""];
  out.push(`Title:             ${s.h1.label}`);
  if (s.lines) out.push(`Length:            ${s.lines[0]}-${s.lines[1]} lines (warn)`);
  out.push(
    `Fact-check valid:  ${s.reviewIntervalMonths === null ? "permanent" : `${s.reviewIntervalMonths} months`}`,
  );
  out.push("", "Required sections (## H2):");
  for (const r of s.sections) out.push(`  [${r.severity}] ${r.label}`);
  if (s.exercises) out.push(`  [error] ≥${s.exercises.min} "## Exercise N" sections, each with a code block (warn)`);
  out.push("", "Other rules:");
  if (s.romanSections) out.push("  [warn]  Body sections numbered ## I., ## II., … in order");
  if (s.sisterLinks) out.push('  [warn]  "Sister primers: [..](..md)" line before the first section; sisters link back');
  if (s.references) {
    out.push(`  [warn]  ≥${s.references.minEntries} Key References entries (list items or table rows), each with a year or URL`);
    if (s.references.recent) {
      out.push(
        `  [warn]  ≥${Math.round(s.references.recent.share * 100)}% of dated references within ${s.references.recent.months} months of the last fact check`,
      );
    }
  }
  if (s.glossary) out.push(`  [warn]  Glossary with ${s.glossary.min}-${s.glossary.max} terms (table rows or **term** bullets)`);
  if (s.selfCheck) {
    const sc = s.selfCheck;
    out.push(
      `  ${sc.severity === "error" ? "[error]" : "[warn] "} "## Check Your Understanding" with ${sc.min}-${sc.max} questions (unnumbered, before Key References)`,
      "  [error] Every question has a hidden answer; [warn] each has a [kind] tag, ≥" +
        `${sc.minKinds} kinds overall`,
      "          kinds: recall (state it), explain (why/how), apply (new situation), misconception (spot the error)",
      "          format:",
      "            1. [explain] Why does …?",
      "               <details><summary>Answer</summary>",
      "",
      "               Because …",
      "               </details>",
    );
  }
  if (s.primerBacklink) out.push("  [warn]  Links back to its primer (../<primer>.md)");
  out.push(
    "  [error] Exactly one H1; no TODO/TBD/FIXME; no empty sections; relative links resolve",
    '  [warn]  No unattributed claims ("studies show", "recent research suggests")',
    "  [warn]  Never fact-checked, or fact check older than the valid window (error if stable)",
    "  [error] stable needs a facts/full review by a person, not only `agent:<name>` reviewers",
  );
  return out.join("\n");
}
