import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import type { DocReview, DocStatus, DocType } from "@learning-fleet/contract";
import { AGENT_REVIEWER, checkDoc, type ReviewState } from "./check";
import { referenceEntries } from "./citations";
import type { LibraryReport } from "./library";
import { splitFrontMatter } from "./parse";
import { parseSelfCheck } from "./self-check";

/**
 * Human sign-off: what agents already checked, what they flagged for a person,
 * and the checklist a reviewer works through before recording a fact check.
 */

export interface AgentQuestionCheck {
  n: number;
  kind: string;
  prompt: string;
  verdict: string;
  fixed: boolean;
  section: string | null;
  sources: string[];
  notes: string;
}

export interface AgentReport {
  path: string;
  title: string;
  checked: string | null;
  summary: string | null;
  questions: AgentQuestionCheck[];
  /** Items an agent could not settle and left for a person. */
  flags: string[];
  /** Edits an agent made outside the answer keys. */
  changes: string[];
}

const FLAG_HEADING = /residual|not verified|couldn'?t verify|unverified|check by hand|least sure|doubt|noticed but not fixed/i;
const URL = /https?:\/\/[^\s;·)<>]+/g;
const ITEM = /^\s*(?:[-*+]|\d+\.)\s+(.*)$/;

export function parseAgentReport(text: string, path: string): AgentReport {
  const report: AgentReport = { path, title: "", checked: null, summary: null, questions: [], flags: [], changes: [] };
  let q: AgentQuestionCheck | null = null;
  let bucket: string[] | null = null;
  let loose: string[] = [];
  const flushLoose = () => {
    if (bucket && loose.length) bucket.push(loose.join(" "));
    loose = [];
  };
  for (const raw of text.split("\n")) {
    const line = raw.trimEnd();
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      flushLoose();
      q = null;
      bucket = null;
      const qm = h[2].match(/^Q(\d+)\s+\[(\w+)\]\s+(.*)$/);
      if (h[1] === "#") report.title = h[2].replace(/^Answer-key check:\s*/i, "");
      else if (qm) {
        q = { n: Number(qm[1]), kind: qm[2], prompt: qm[3], verdict: "", fixed: false, section: null, sources: [], notes: "" };
        report.questions.push(q);
      } else bucket = FLAG_HEADING.test(h[2]) ? report.flags : report.changes;
      continue;
    }
    if (!q && !bucket) {
      const m = line.match(/^(Checked|Summary):\s*(.*)$/);
      if (m) report[m[1] === "Checked" ? "checked" : "summary"] = m[2];
      continue;
    }
    if (q) {
      const m = line.match(/^(Verdict|Primer section|Sources|Notes):\s*(.*)$/);
      if (!m) {
        if (line.trim() && q.notes) q.notes += " " + line.trim();
        continue;
      }
      if (m[1] === "Verdict") {
        q.verdict = m[2];
        q.fixed = /^fixed/i.test(m[2]);
      } else if (m[1] === "Primer section") q.section = m[2] || null;
      else if (m[1] === "Sources") q.sources = m[2].match(URL) ?? [];
      else q.notes = m[2];
      continue;
    }
    const item = line.match(ITEM);
    if (item) {
      flushLoose();
      bucket!.push(item[1].trim());
    } else if (line.trim() && !line.startsWith(">") && !line.startsWith("|")) loose.push(line.trim());
    else flushLoose();
  }
  flushLoose();
  return report;
}

/** Agent reports about one doc: any `reports/<kind>/<stem>.md` whose `File:` line (if present) names it. */
export function agentReports(root: string, docRel: string): AgentReport[] {
  const stem = basename(docRel, ".md");
  if (stem === "README") return [];
  const dir = join(root, "reports");
  if (!existsSync(dir)) return [];
  const out: AgentReport[] = [];
  for (const kind of readdirSync(dir, { withFileTypes: true })) {
    if (!kind.isDirectory()) continue;
    const file = join(dir, kind.name, `${stem}.md`);
    if (!existsSync(file)) continue;
    const text = readFileSync(file, "utf8");
    const named = text.match(/File:\s*(\S+\.md)/)?.[1];
    if (named && named !== docRel) continue;
    out.push(parseAgentReport(text, `reports/${kind.name}/${stem}.md`));
  }
  return out;
}

/** Everything a reviewer should look at by hand: open flags, then agent fixes to confirm. */
export function signoffFlags(reports: AgentReport[]): { text: string; kind: "flag" | "fix"; section: string | null; sources: string[] }[] {
  const out: { text: string; kind: "flag" | "fix"; section: string | null; sources: string[] }[] = [];
  for (const r of reports) {
    for (const f of r.flags) out.push({ text: f, kind: "flag", section: null, sources: f.match(URL) ?? [] });
    for (const q of r.questions.filter((x) => x.fixed)) {
      out.push({ text: `Q${q.n} [${q.kind}] ${q.prompt}: ${q.verdict}. ${q.notes}`.trim(), kind: "fix", section: q.section, sources: q.sources });
    }
  }
  return out;
}

export interface ReferenceLink {
  text: string;
  line: number;
  url: string | null;
}

export function referenceLinks(text: string): ReferenceLink[] {
  return referenceEntries(checkDoc(text)).map((r) => ({
    text: r.text.replace(/^\s*(?:[-*+]|\d+\.)\s+/, "").replace(/^\|\s*|\s*\|$/g, ""),
    line: r.line,
    url: r.doi ? `https://doi.org/${r.doi}` : r.arxiv ? `https://arxiv.org/abs/${r.arxiv}` : (r.text.match(URL)?.[0] ?? null),
  }));
}

export interface SignoffCheck {
  id: string;
  label: string;
}

const CHECKS: (SignoffCheck & { when?: "flags" | "questions" | "references" })[] = [
  { id: "read", label: "Read the whole doc, not just the flagged parts" },
  { id: "flags", label: "Checked every item below that agents left for a person", when: "flags" },
  { id: "refs", label: "Opened at least 3 Key References: each exists and says what the doc claims", when: "references" },
  { id: "keys", label: "Check Your Understanding answers match what the body teaches", when: "questions" },
  { id: "dated", label: "Numbers marked \"as of\" are still current, or clearly dated" },
];

export function signoffChecks(has: { flags: boolean; questions: boolean; references: boolean }): SignoffCheck[] {
  return CHECKS.filter((c) => !c.when || has[c.when]).map(({ id, label }) => ({ id, label }));
}

export interface SignoffInput {
  by: string;
  checks: string[];
  applicable: string[];
  references: string[];
  flagsChecked: number;
  flagsTotal: number;
  notes?: string;
  status?: DocStatus;
}

/** Why this sign-off can't be recorded as given, or null if it can. */
export function signoffProblem(input: SignoffInput): string | null {
  const by = input.by.trim();
  if (!by) return "Enter your name: a sign-off records who checked the doc.";
  if (AGENT_REVIEWER.test(by)) return "Sign-off is for people; agent reviews are recorded with the CLI.";
  if (input.checks.length === 0) return "Tick at least one checklist item to say what you checked.";
  if (input.status === "stable") {
    const missing = input.applicable.filter((id) => !input.checks.includes(id));
    if (missing.length) return `Marking stable needs every checklist item; missing: ${missing.join(", ")}.`;
    if (input.flagsChecked < input.flagsTotal) return `Marking stable needs all ${input.flagsTotal} flagged items checked (${input.flagsChecked} done).`;
  }
  return null;
}

export function signoffNotes(input: SignoffInput): string {
  const parts = [`Sign-off checklist: ${input.checks.join(", ")}`];
  if (input.flagsTotal) parts.push(`flagged items checked: ${input.flagsChecked}/${input.flagsTotal}`);
  if (input.references.length) {
    const short = input.references.map((r) => r.replace(/[*_`]/g, "").slice(0, 60).replace(/[\s.,;]+$/, ""));
    parts.push(`references opened (${short.length}): ${short.join("; ")}`);
  }
  const notes = input.notes?.trim();
  return parts.join(". ") + "." + (notes ? ` Notes: ${notes}` : "");
}

export type SignoffNeed = "unverified" | "agent-only" | "overdue" | "signed-off";

export interface SignoffItem {
  path: string;
  group: string;
  title: string;
  type: DocType | null;
  status: DocStatus | null;
  review: ReviewState | null;
  need: SignoffNeed;
  lastHuman: { date: string; by: string; scope: string } | null;
  errors: number;
  warnings: number;
  questions: number;
  agent: { summary: string | null; fixes: number; flags: number } | null;
}

const NEED_ORDER: SignoffNeed[] = ["unverified", "agent-only", "overdue", "signed-off"];

export function isHumanFactCheck(r: DocReview): boolean {
  return (r.scope === "facts" || r.scope === "full") && !AGENT_REVIEWER.test(r.by);
}

export function signoffQueue(root: string, report: LibraryReport): SignoffItem[] {
  const items: SignoffItem[] = [];
  for (const f of report.files) {
    if (!f.path.endsWith(".md") || !f.review) continue;
    const text = readFileSync(join(root, f.path), "utf8");
    const fm = splitFrontMatter(text).data as { title?: string; reviews?: DocReview[] } | undefined;
    const human = (fm?.reviews ?? []).filter(isHumanFactCheck).sort((a, b) => a.date.localeCompare(b.date)).at(-1) ?? null;
    const need: SignoffNeed =
      f.review.state === "unverified" ? "unverified" : !human ? "agent-only" : f.review.state === "overdue" ? "overdue" : "signed-off";
    const reports = agentReports(root, f.path);
    const flags = signoffFlags(reports);
    items.push({
      path: f.path,
      group: f.path.replace(/^library\//, "").split("/").slice(0, -1).join("/") || "library",
      title: fm?.title ?? f.path,
      type: f.type,
      status: f.status,
      review: f.review,
      need,
      lastHuman: human && { date: human.date, by: human.by, scope: human.scope },
      errors: f.findings.filter((x) => x.severity === "error").length,
      warnings: f.findings.filter((x) => x.severity === "warn" && !x.rule.startsWith("review.")).length,
      questions: parseSelfCheck(text).length,
      agent: reports.length
        ? { summary: reports.map((r) => r.summary).filter(Boolean).join(" · ") || null, fixes: flags.filter((x) => x.kind === "fix").length, flags: flags.filter((x) => x.kind === "flag").length }
        : null,
    });
  }
  return items.sort((a, b) => NEED_ORDER.indexOf(a.need) - NEED_ORDER.indexOf(b.need) || a.path.localeCompare(b.path));
}
