import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import type { LearnerState, Node } from "@learning-fleet/contract";
import { docSections, fingerprint, parseSelfCheck, type DocSection, type SelfCheckQuestion } from "@learning-fleet/doc-check";
import { repoRoot } from "@learning-fleet/substrate";
import type { TopicDocInfo } from "./plan";
import { changedSections } from "./retention";

export interface PrimerInfo extends TopicDocInfo {
  path: string;
  /** Body sections only (no self-check, references or glossary). */
  bodySections: DocSection[];
  selfCheck: SelfCheckQuestion[];
  fingerprint: Record<string, string>;
}

const cache = new Map<string, { mtime: number; info: PrimerInfo }>();

/** Parsed sections and self-check questions for a node's primer; cached by mtime. */
export function primerInfo(node: Node, root = repoRoot()): PrimerInfo | null {
  if (!node.primer_path) return null;
  const abs = join(root, node.primer_path);
  let mtime: number;
  try {
    mtime = statSync(abs).mtimeMs;
  } catch {
    return null;
  }
  const hit = cache.get(abs);
  if (hit && hit.mtime === mtime) return hit.info;
  const text = readFileSync(abs, "utf8");
  const all = docSections(text);
  const body = all.filter((s) => s.body);
  const selfCheck = parseSelfCheck(text).filter((q) => q.answer !== null);
  const info: PrimerInfo = {
    path: node.primer_path,
    bodySections: body,
    sections: body.map((s) => ({ slug: s.slug, title: s.title, minutes: s.minutes })),
    questions: selfCheck.length,
    selfCheck,
    fingerprint: fingerprint(all),
  };
  cache.set(abs, { mtime, info });
  return info;
}

export const docInfo = (node: Node): TopicDocInfo => primerInfo(node) ?? { sections: [], questions: 0 };

export interface ChangedTopic {
  node: Node;
  sections: Array<{ slug: string; title: string }>;
}

/** Topics you recalled well whose primer has since been edited. */
export function changedTopics(state: LearnerState, nodes: Node[]): ChangedTopic[] {
  const out: ChangedTopic[] = [];
  for (const node of nodes) {
    const ts = state.topics[node.id];
    const info = ts?.fingerprint ? primerInfo(node) : null;
    if (!info) continue;
    const slugs = changedSections(ts, info.fingerprint);
    if (slugs.length === 0) continue;
    out.push({
      node,
      sections: slugs.map((slug) => ({ slug, title: info.bodySections.find((s) => s.slug === slug)?.title ?? slug })),
    });
  }
  return out;
}

/** Prompt text of a self-check question, for findings and result screens. */
export function questionPrompt(nodes: Node[], nodeId: string, qid: string): string | undefined {
  const node = nodes.find((n) => n.id === nodeId);
  return node ? primerInfo(node)?.selfCheck.find((q) => q.id === qid)?.prompt : undefined;
}
