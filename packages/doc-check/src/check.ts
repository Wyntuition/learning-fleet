import {
  DOC_TYPE_SPECS,
  DocFrontMatterSchema,
  type DocFrontMatter,
  type DocType,
  type DocTypeSpec,
  type Severity,
} from "@learning-fleet/contract";
import {
  parseMarkdown,
  sectionRange,
  splitFrontMatter,
  type Heading,
  type ParsedMarkdown,
} from "./parse";
import { findSelfCheck } from "./self-check";

/** Reviewers named `agent:<name>` are automated; `stable` needs a human fact check. */
export const AGENT_REVIEWER = /^agent:/i;

export interface Finding {
  rule: string;
  severity: Severity;
  message: string;
  line?: number;
}

export type ReviewStateKind = "verified" | "overdue" | "unverified";

export interface ReviewState {
  state: ReviewStateKind;
  lastVerified: string | null;
  /** Date the current fact check expires; null when never verified or permanent. */
  dueOn: string | null;
}

export interface DocCheck {
  frontMatter: DocFrontMatter | null;
  md: ParsedMarkdown;
  findings: Finding[];
  review: ReviewState | null;
}

export function todayIso(d = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function addMonths(iso: string, months: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1 + months, d));
  return date.toISOString().slice(0, 10);
}

export function reviewState(fm: DocFrontMatter, today: string): ReviewState {
  const spec = DOC_TYPE_SPECS[fm.type];
  const interval =
    fm.review_interval_months === undefined ? spec.reviewIntervalMonths : fm.review_interval_months;
  const factChecks = fm.reviews
    .filter((r) => r.scope === "facts" || r.scope === "full")
    .map((r) => r.date)
    .sort();
  const lastVerified = factChecks.at(-1) ?? null;
  if (!lastVerified) return { state: "unverified", lastVerified: null, dueOn: null };
  if (interval === null) return { state: "verified", lastVerified, dueOn: null };
  const dueOn = addMonths(lastVerified, interval);
  return { state: dueOn < today ? "overdue" : "verified", lastVerified, dueOn };
}

const PLACEHOLDER = /\b(TODO|TBD|FIXME)\b/;
const VAGUE_CITATION =
  /\b(recent (research|studies|work) (shows?|suggests?|found)|studies (show|suggest)|research shows|experts (say|agree)|it is (widely|generally) (known|believed|accepted))\b/i;
const YEAR = /\b(1[5-9]\d{2}|20\d{2})\b/g;
const LIST_ITEM = /^\s*([-*+]|\d+\.)\s+\S/;

function find(md: ParsedMarkdown, level: number, pattern: RegExp): Heading | undefined {
  return md.headings.find((h) => h.level === level && pattern.test(h.bare));
}

function sectionLines(md: ParsedMarkdown, h: Heading): Line[] {
  const [start, end] = sectionRange(md, h);
  const out = [];
  for (let i = start; i < end; i++) {
    out.push({ text: md.lines[i], line: md.bodyLine + i, fenced: md.inFence[i] });
  }
  return out;
}

type Line = { text: string; line: number; fenced: boolean };

const TABLE_ROW = /^\s*\|/;
const TABLE_SEPARATOR = /^\s*\|?[\s:|-]*-[\s:|-]*\|?\s*$/;

/** Table body rows (header and separator rows excluded). */
function tableDataRows(lines: Line[]): Line[] {
  return lines.filter((l, i) => {
    if (!TABLE_ROW.test(l.text) || TABLE_SEPARATOR.test(l.text)) return false;
    const next = lines[i + 1];
    return !(next && TABLE_SEPARATOR.test(next.text) && TABLE_ROW.test(next.text));
  });
}

function capped(findings: Finding[], rule: string, severity: Severity, hits: Array<{ line: number; text: string }>, label: string, cap = 5) {
  for (const hit of hits.slice(0, cap)) {
    findings.push({ rule, severity, message: `${label}: ${hit.text.trim().slice(0, 100)}`, line: hit.line });
  }
  if (hits.length > cap) {
    findings.push({ rule, severity, message: `…and ${hits.length - cap} more`, line: hits[cap].line });
  }
}

export interface CheckDocOptions {
  today?: string;
  /** Used when the doc has no front matter (e.g. Writer drafts before stamping). */
  typeHint?: DocType;
}

export function checkDoc(text: string, opts: CheckDocOptions = {}): DocCheck {
  const today = opts.today ?? todayIso();
  const findings: Finding[] = [];
  const split = splitFrontMatter(text);
  const md = parseMarkdown(split.body, split.bodyLine);

  let fm: DocFrontMatter | null = null;
  if (split.data === undefined) {
    findings.push({
      rule: "frontmatter.missing",
      severity: "error",
      message: "No YAML front matter. Run `learn schema` for the required fields.",
      line: 1,
    });
  } else if (split.yamlError) {
    findings.push({ rule: "frontmatter.yaml", severity: "error", message: split.yamlError, line: 1 });
  } else {
    const parsed = DocFrontMatterSchema.safeParse(split.data);
    if (parsed.success) {
      fm = parsed.data;
    } else {
      for (const issue of parsed.error.issues) {
        findings.push({
          rule: "frontmatter.invalid",
          severity: "error",
          message: `${issue.path.join(".") || "(root)"}: ${issue.message}`,
          line: 1,
        });
      }
    }
  }

  const type = fm?.type ?? opts.typeHint;
  if (!type) return { frontMatter: fm, md, findings, review: null };
  const spec = DOC_TYPE_SPECS[type];

  checkCommon(md, spec, fm, findings);
  checkSections(md, spec, findings);
  if (spec.romanSections) checkRomanSections(md, spec, findings);
  if (spec.sisterLinks) checkSisterLinks(md, findings);
  if (spec.references) checkReferences(md, spec, fm, today, findings);
  if (spec.glossary) checkGlossary(md, spec, findings);
  if (spec.exercises) checkExercises(md, spec, findings);
  if (spec.selfCheck) checkSelfCheck(md, spec, findings);
  if (spec.primerBacklink && !md.links.some((l) => /^\.\.\/[^/]+\.md(#.*)?$/.test(l.target))) {
    findings.push({ rule: "lab.primer-link", severity: "warn", message: "No link back to the primer this lab supplements (../<primer>.md)." });
  }

  let review: ReviewState | null = null;
  if (fm) {
    review = reviewState(fm, today);
    const stable = fm.status === "stable";
    if (review.state === "unverified") {
      findings.push({
        rule: stable ? "review.stable-unverified" : "review.unverified",
        severity: stable ? "error" : "warn",
        message: stable
          ? "Marked stable but has no fact-check review recorded."
          : `Never fact-checked (written ${fm.written}). Record one with \`learn verify\`.`,
      });
    } else if (review.state === "overdue") {
      findings.push({
        rule: "review.overdue",
        severity: stable ? "error" : "warn",
        message: `Last fact-checked ${review.lastVerified}; re-verification was due ${review.dueOn}.`,
      });
    }
    const humanCheck = fm.reviews.some(
      (r) => (r.scope === "facts" || r.scope === "full") && !AGENT_REVIEWER.test(r.by),
    );
    if (stable && review.state !== "unverified" && !humanCheck) {
      findings.push({
        rule: "review.stable-agent-only",
        severity: "error",
        message: "Marked stable on agent reviews alone; a person must record a facts or full review.",
      });
    }
  }

  return { frontMatter: fm, md, findings, review };
}

function checkCommon(md: ParsedMarkdown, spec: DocTypeSpec, fm: DocFrontMatter | null, findings: Finding[]) {
  const h1s = md.headings.filter((h) => h.level === 1);
  if (h1s.length === 0) {
    findings.push({ rule: "h1.missing", severity: "error", message: `Missing title heading (${spec.h1.label}).`, line: md.bodyLine });
  } else {
    if (h1s.length > 1) {
      for (const h of h1s.slice(1)) {
        findings.push({ rule: "h1.multiple", severity: "error", message: `Extra H1 "${h.text}"; H1 is for the title only.`, line: h.line });
      }
    }
    if (md.headings[0] !== h1s[0]) {
      findings.push({ rule: "h1.position", severity: "warn", message: "Title H1 should be the first heading.", line: h1s[0].line });
    }
    if (spec.h1.pattern && !spec.h1.pattern.test(h1s[0].text)) {
      findings.push({ rule: "h1.format", severity: "warn", message: `Title should look like "${spec.h1.label}".`, line: h1s[0].line });
    }
    if (fm && fm.title !== h1s[0].text) {
      findings.push({ rule: "frontmatter.title", severity: "warn", message: `front matter title "${fm.title}" differs from H1 "${h1s[0].text}".`, line: 1 });
    }
  }

  const placeholders: Array<{ line: number; text: string }> = [];
  const vague: Array<{ line: number; text: string }> = [];
  md.lines.forEach((text, i) => {
    if (md.inFence[i]) return;
    if (PLACEHOLDER.test(text)) placeholders.push({ line: md.bodyLine + i, text });
    if (VAGUE_CITATION.test(text)) vague.push({ line: md.bodyLine + i, text });
  });
  capped(findings, "content.placeholder", "error", placeholders, "Placeholder (TODO/TBD/FIXME) left in");
  capped(findings, "content.vague-citation", "warn", vague, "Unattributed claim; cite the specific source and date");

  for (const h of md.headings.filter((x) => x.level === 2)) {
    const content = sectionLines(md, h).filter((l) => l.text.trim() !== "" && l.text.trim() !== "---");
    if (content.length === 0) {
      findings.push({ rule: "section.empty", severity: "error", message: `Section "${h.text}" has no content.`, line: h.line });
    }
  }

  if (spec.lines) {
    const n = md.lines.length;
    const [min, max] = spec.lines;
    if (n < min || n > max) {
      findings.push({ rule: "length", severity: "warn", message: `${n} lines; ${spec.type} target is ${min}-${max}.` });
    }
  }
}

function checkSections(md: ParsedMarkdown, spec: DocTypeSpec, findings: Finding[]) {
  for (const rule of spec.sections) {
    const h = find(md, 2, rule.heading);
    if (!h) {
      findings.push({ rule: `section.${rule.id}`, severity: rule.severity, message: `Missing section "${rule.label}".` });
      continue;
    }
    if (rule.minSubsections) {
      const [start, end] = sectionRange(md, h);
      const subs = md.headings.filter(
        (x) => x.level === 3 && x.line >= md.bodyLine + start && x.line < md.bodyLine + end,
      );
      if (subs.length < rule.minSubsections) {
        findings.push({
          rule: `section.${rule.id}`,
          severity: rule.severity,
          message: `"${h.text}" has ${subs.length} ### subsection(s); expected at least ${rule.minSubsections}.`,
          line: h.line,
        });
      }
    }
  }
}

function checkRomanSections(md: ParsedMarkdown, spec: DocTypeSpec, findings: Finding[]) {
  const exempt = [spec.references?.heading, spec.glossary?.heading, spec.selfCheck?.heading].filter(
    Boolean,
  ) as RegExp[];
  const body = md.headings.filter((h) => h.level === 2 && !exempt.some((re) => re.test(h.bare)));
  const unnumbered = body.filter((h) => h.roman === null);
  if (unnumbered.length > 0) {
    const examples = unnumbered.slice(0, 3).map((h) => `"${h.text}"`).join(", ");
    findings.push({
      rule: "sections.numbering",
      severity: "warn",
      message: `${unnumbered.length} section(s) not numbered "## <Roman>. …", e.g. ${examples}.`,
      line: unnumbered[0].line,
    });
  }
  let expected = 1;
  for (const h of body.filter((x) => x.roman !== null)) {
    if (h.roman !== expected) {
      findings.push({ rule: "sections.sequence", severity: "warn", message: `Section numbered ${h.roman}, expected ${expected}.`, line: h.line });
      break;
    }
    expected++;
  }
}

/** Relative `.md` targets on the "Sister primers:" line. */
export function sisterTargets(md: ParsedMarkdown): string[] {
  const firstH2 = md.headings.find((h) => h.level === 2)?.line ?? Infinity;
  const lines = md.lines
    .map((text, i) => ({ text, line: md.bodyLine + i }))
    .filter((l) => l.line < firstH2 && /^\s*Sister primers?\b/i.test(l.text))
    .map((l) => l.line);
  return md.links.filter((l) => lines.includes(l.line) && /\.md(#.*)?$/.test(l.target)).map((l) => l.target);
}

function checkSisterLinks(md: ParsedMarkdown, findings: Finding[]) {
  if (sisterTargets(md).length === 0) {
    findings.push({
      rule: "primer.sister-links",
      severity: "warn",
      message: 'No "Sister primers: [..](..md)" line before the first section.',
    });
  }
}

function checkReferences(md: ParsedMarkdown, spec: DocTypeSpec, fm: DocFrontMatter | null, today: string, findings: Finding[]) {
  const rules = spec.references!;
  const h = find(md, 2, rules.heading);
  if (!h) return;
  const lines = sectionLines(md, h).filter((l) => !l.fenced);
  const entries = [...lines.filter((l) => LIST_ITEM.test(l.text)), ...tableDataRows(lines)];
  if (entries.length < rules.minEntries) {
    findings.push({ rule: "references.count", severity: "warn", message: `${entries.length} reference(s); expected at least ${rules.minEntries}.`, line: h.line });
  }
  const undated = entries.filter((e) => !e.text.match(YEAR) && !/https?:\/\//.test(e.text));
  capped(findings, "references.undated", "warn", undated, "Reference has no year or URL");

  if (!rules.recent) return;
  const baseline = (fm ? reviewState(fm, today).lastVerified : null) ?? fm?.written ?? today;
  const cutoff = addMonths(baseline, -rules.recent.months).slice(0, 4);
  const years = entries
    .map((e) => (e.text.match(YEAR) ?? []).map(Number))
    .filter((ys) => ys.length > 0)
    .map((ys) => Math.max(...ys));
  if (years.length > 0) {
    const recent = years.filter((y) => y >= Number(cutoff)).length / years.length;
    if (recent < rules.recent.share) {
      findings.push({
        rule: "references.recent",
        severity: "warn",
        message: `${Math.round(recent * 100)}% of dated references are from ${cutoff} or later; target ≥${Math.round(rules.recent.share * 100)}%.`,
        line: h.line,
      });
    }
  }
}

function checkGlossary(md: ParsedMarkdown, spec: DocTypeSpec, findings: Finding[]) {
  const rules = spec.glossary!;
  const h = find(md, 2, rules.heading);
  if (!h) return;
  const lines = sectionLines(md, h).filter((l) => !l.fenced);
  const tableTerms = tableDataRows(lines).length;
  const listTerms = lines.filter((l) => /^\s*([-*]\s+)?\*\*[^*]+\*\*/.test(l.text)).length;
  const count = tableTerms + listTerms;
  if (count === 0) {
    findings.push({ rule: "glossary.size", severity: "error", message: "Glossary defines no terms.", line: h.line });
  } else if (count < rules.min || count > rules.max) {
    findings.push({ rule: "glossary.size", severity: "warn", message: `Glossary has ${count} terms; target ${rules.min}-${rules.max}.`, line: h.line });
  }
}

function checkSelfCheck(md: ParsedMarkdown, spec: DocTypeSpec, findings: Finding[]) {
  const rules = spec.selfCheck!;
  const sc = findSelfCheck(md);
  if (!sc) {
    findings.push({
      rule: "selfcheck.missing",
      severity: rules.severity,
      message: `Missing "## Check Your Understanding" (${rules.min}-${rules.max} questions with hidden answers). Run \`learn schema\` for the format.`,
    });
    return;
  }
  const qs = sc.questions;
  if (qs.length < rules.min || qs.length > rules.max) {
    findings.push({
      rule: "selfcheck.count",
      severity: qs.length === 0 ? rules.severity : "warn",
      message: `${qs.length} numbered question(s); target ${rules.min}-${rules.max}.`,
      line: sc.heading.line,
    });
  }
  for (const q of qs.filter((x) => x.answer === null)) {
    findings.push({
      rule: "selfcheck.answer",
      severity: "error",
      message: `Question ${q.n} has no <details> answer; \`learn quiz\` cannot grade it.`,
      line: q.line,
    });
  }
  for (const q of qs.filter((x) => x.kind === null)) {
    findings.push({
      rule: "selfcheck.kind",
      severity: "warn",
      message: q.unknownKind
        ? `Question ${q.n} has unknown kind [${q.unknownKind}]; use recall, explain, apply or misconception.`
        : `Question ${q.n} has no [kind] tag (recall, explain, apply, misconception).`,
      line: q.line,
    });
  }
  const kinds = new Set(qs.map((q) => q.kind).filter(Boolean));
  if (qs.length > 0 && kinds.size < rules.minKinds) {
    findings.push({
      rule: "selfcheck.kinds",
      severity: "warn",
      message: `Questions use ${kinds.size} kind(s); mix at least ${rules.minKinds} so the check tests understanding, not just recall.`,
      line: sc.heading.line,
    });
  }
  const seen = new Set<string>();
  for (const q of qs) {
    if (seen.has(q.id)) {
      findings.push({ rule: "selfcheck.duplicate", severity: "warn", message: `Question ${q.n} duplicates an earlier one.`, line: q.line });
    }
    seen.add(q.id);
  }
}

function checkExercises(md: ParsedMarkdown, spec: DocTypeSpec, findings: Finding[]) {
  const rules = spec.exercises!;
  const exercises = md.headings.filter((h) => h.level === 2 && rules.heading.test(h.text));
  if (exercises.length < rules.min) {
    findings.push({ rule: "lab.exercises", severity: "error", message: `${exercises.length} "## Exercise N" section(s); expected at least ${rules.min}.` });
  }
  exercises.forEach((h, i) => {
    const n = Number(h.text.match(rules.heading)?.[1]);
    if (n !== i + 1) {
      findings.push({ rule: "lab.exercise-sequence", severity: "warn", message: `Exercise numbered ${n}, expected ${i + 1}.`, line: h.line });
    }
    if (!sectionLines(md, h).some((l) => l.fenced)) {
      findings.push({ rule: "lab.exercise-code", severity: "warn", message: `"${h.text}" has no runnable code block.`, line: h.line });
    }
  });
}
