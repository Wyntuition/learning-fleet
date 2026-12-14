import { describe, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { repoRoot } from "@learning-fleet/substrate";
import { appScreens, checkGuide, isUserFacing, screenPages } from "./guide";

const APP = `<script>
async function route() {
  if (name === "today") x();
  else if (name.startsWith("library")) y();
  else if (name === "quiz") z();
}
</script>`;

function fixture(pages: Record<string, string>): string {
  const root = mkdtempSync(join(tmpdir(), "guide-"));
  mkdirSync(join(root, "docs/guide"), { recursive: true });
  mkdirSync(join(root, "packages/web/src"), { recursive: true });
  writeFileSync(join(root, "packages/web/src/app.html"), APP);
  for (const [name, text] of Object.entries(pages)) writeFileSync(join(root, "docs/guide", name), text);
  return root;
}
const page = (screens: string, body = "Text.") => `---\ntitle: T\nsummary: S\nscreens: ${screens}\n---\n\n${body}\n`;

describe("user guide check", () => {
  test("the real guide explains every screen of the app", () => {
    const r = checkGuide(repoRoot());
    expect(r.problems).toEqual([]);
    expect(r.screens).toContain("today");
  });

  test("finds router screens", () => {
    expect(appScreens(APP)).toEqual(["library", "quiz", "today"]);
  });

  test("a screen with no page fails, and so does a page for a screen that does not exist", () => {
    const root = fixture({ "a.md": page("[today, library, gone]") });
    const msgs = checkGuide(root).problems.map((p) => p.message).join("\n");
    expect(msgs).toContain('screen "#quiz" has no guide page');
    expect(msgs).toContain('"gone", but the app has no such screen');
  });

  test("links may point only at guide pages that exist", () => {
    const root = fixture({ "a.md": page("[today, library, quiz]", "[b](b.md) [x](missing.md) [dev](../learner/x.md) [web](https://example.com)"), "b.md": page("[]") });
    const msgs = checkGuide(root).problems.map((p) => p.message);
    expect(msgs).toHaveLength(2);
    expect(msgs.join("\n")).toContain("missing.md points at a page that does not exist");
    expect(msgs.join("\n")).toContain("../learner/x.md: link only to other guide pages");
  });

  test("a UI change without a guide change fails unless skipped", () => {
    const root = fixture({ "a.md": page("[today, library, quiz]") });
    const ui = ["packages/web/src/app.html", "packages/learner/src/plan.ts"];
    expect(checkGuide(root, { changed: ui }).problems[0]?.message).toContain("edits what learners see");
    expect(checkGuide(root, { changed: [...ui, "docs/guide/a.md"] }).problems).toEqual([]);
    expect(checkGuide(root, { changed: ui, skipChangeRule: true }).problems).toEqual([]);
    expect(checkGuide(root, { changed: ["packages/learner/src/plan.ts", "library/x.md"] }).problems).toEqual([]);
  });

  test("user-facing files", () => {
    expect(isUserFacing("packages/cli/src/index.ts")).toBe(true);
    expect(isUserFacing("packages/cli/src/map-page.test.ts")).toBe(false);
    expect(isUserFacing("packages/web/src/public/sw.js")).toBe(true);
    expect(isUserFacing("packages/web/src/server.ts")).toBe(false);
  });

  test("maps each screen to its page", () => {
    const root = fixture({ "a.md": page("[today, quiz]"), "b.md": page("[library]") });
    expect(screenPages(checkGuide(root).pages)).toEqual({ today: "a", quiz: "a", library: "b" });
  });
});
