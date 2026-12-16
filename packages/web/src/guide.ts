/**
 * User guide: plain-language pages in docs/guide/, shown in the app under More > Help.
 * Each page lists the app screens it explains (`screens:` in its front matter).
 * `checkGuide` is the rule that keeps the guide current: every screen in the app's router
 * must be explained by a page, and a change to what learners see must touch the guide.
 * Run it with `scripts/check.sh` (CI, deploy.sh and agents all use that script).
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { splitFrontMatter } from "@learning-fleet/doc-check";

export const GUIDE_DIR = "docs/guide";
export const APP_HTML = "packages/web/src/app.html";

export interface GuidePage {
  slug: string;
  title: string;
  /** Short line shown in the Help list. */
  summary: string;
  /** Lower comes first in the Help list. */
  order: number;
  /** App screen ids (the part of the URL hash before "=") that this page explains. */
  screens: string[];
  body: string;
  path: string;
}

export interface GuideProblem {
  file: string;
  message: string;
}

export function loadGuide(root: string): { pages: GuidePage[]; problems: GuideProblem[] } {
  const dir = join(root, GUIDE_DIR);
  const pages: GuidePage[] = [];
  const problems: GuideProblem[] = [];
  if (!existsSync(dir)) return { pages, problems: [{ file: GUIDE_DIR, message: "the guide folder is missing" }] };
  for (const name of readdirSync(dir).filter((f) => f.endsWith(".md") && f !== "README.md").sort()) {
    const path = `${GUIDE_DIR}/${name}`;
    const split = splitFrontMatter(readFileSync(join(dir, name), "utf8"));
    const fm = (split.data ?? {}) as Record<string, unknown>;
    if (split.yamlError) problems.push({ file: path, message: `front matter is not valid YAML: ${split.yamlError}` });
    const title = typeof fm.title === "string" ? fm.title : "";
    const summary = typeof fm.summary === "string" ? fm.summary : "";
    const screens = Array.isArray(fm.screens) ? fm.screens.filter((s): s is string => typeof s === "string") : [];
    if (!title) problems.push({ file: path, message: "front matter needs a title" });
    if (!summary) problems.push({ file: path, message: "front matter needs a summary (one line for the Help list)" });
    if (!Array.isArray(fm.screens)) problems.push({ file: path, message: "front matter needs screens: [...] (use [] for a page with no screen)" });
    pages.push({
      slug: name.replace(/\.md$/, ""),
      title,
      summary,
      order: typeof fm.order === "number" ? fm.order : 100,
      screens,
      body: split.body,
      path,
    });
  }
  pages.sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
  return { pages, problems };
}

/** Screen ids the app's router handles: `name === "x"` and `name.startsWith("x")` in route(). */
export function appScreens(appHtml: string): string[] {
  const start = appHtml.indexOf("async function route()");
  const end = appHtml.indexOf("\n}\n", start);
  const router = start >= 0 ? appHtml.slice(start, end) : "";
  const ids = new Set<string>();
  for (const m of router.matchAll(/name(?: === |\.startsWith\()"([a-z][a-z0-9-]*)"/g)) ids.add(m[1]!);
  return [...ids].sort();
}

/** Files whose change can change what a learner sees or does. */
export function isUserFacing(file: string): boolean {
  return file === APP_HTML || file.startsWith("packages/web/src/public/") || (file.startsWith("packages/cli/src/") && !file.endsWith(".test.ts"));
}

export interface GuideCheck {
  problems: GuideProblem[];
  screens: string[];
  pages: GuidePage[];
}

/**
 * Check the guide.
 * - Every app screen is in some page's `screens`, and every listed screen exists.
 * - Relative links in guide pages point at other guide pages that exist.
 * - If `changed` (files changed against the base branch) is given and includes a user-facing
 *   file, it must also include a file in docs/guide/. `skipChangeRule` turns that rule off
 *   (the `no-guide` PR label, or `--no-guide` locally) for changes learners cannot see.
 */
export function checkGuide(root: string, opts: { changed?: string[]; skipChangeRule?: boolean } = {}): GuideCheck {
  const { pages, problems } = loadGuide(root);
  const screens = appScreens(readFileSync(join(root, APP_HTML), "utf8"));
  const covered = new Map<string, string>();
  for (const p of pages) for (const s of p.screens) covered.set(s, p.path);
  for (const s of screens) {
    if (!covered.has(s)) problems.push({ file: GUIDE_DIR, message: `screen "#${s}" has no guide page. Add "${s}" to the screens of the page that explains it, or write a new page.` });
  }
  for (const [s, file] of covered) {
    if (!screens.includes(s)) problems.push({ file, message: `screens lists "${s}", but the app has no such screen` });
  }
  for (const p of pages) {
    for (const m of p.body.matchAll(/\]\(([^)#:\s]+)(#[^)]*)?\)/g)) {
      const target = resolve(dirname(join(root, p.path)), m[1]!);
      if (dirname(target) !== join(root, GUIDE_DIR) || !target.endsWith(".md")) {
        problems.push({ file: p.path, message: `link to ${m[1]}: link only to other guide pages, because Help cannot open other files` });
      } else if (!existsSync(target)) problems.push({ file: p.path, message: `link to ${m[1]} points at a page that does not exist` });
    }
  }
  if (opts.changed && !opts.skipChangeRule) {
    const facing = opts.changed.filter(isUserFacing);
    const guideTouched = opts.changed.some((f) => f.startsWith(`${GUIDE_DIR}/`));
    if (facing.length && !guideTouched) {
      problems.push({
        file: GUIDE_DIR,
        message:
          `this change edits what learners see (${facing.join(", ")}) but no page in ${GUIDE_DIR}/. ` +
          "Update the page that explains it. If learners cannot see the change, add the PR label no-guide (CI) or run scripts/check.sh --no-guide (local).",
      });
    }
  }
  return { problems, screens, pages };
}

/** Screen id -> guide page slug, for the "How this works" link on each screen. */
export function screenPages(pages: GuidePage[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (const p of pages) for (const s of p.screens) out[s] ??= p.slug;
  return out;
}
