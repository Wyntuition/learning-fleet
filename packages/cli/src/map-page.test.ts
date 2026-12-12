import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { loadMap, loadNodes, loadProfiles, repoRoot } from "@learning-fleet/substrate";
import { MAP_PAGE, renderMapPage } from "./map-page";

describe("knowledge map page", () => {
  const root = repoRoot();
  const html = renderMapPage(loadMap(root), loadProfiles(root), loadNodes(root));

  test("fills every placeholder", () => {
    expect(html).not.toContain("{{");
    expect(html).not.toContain("/*DATA*/");
  });

  test("committed page is up to date (run: bun run learn map --html)", () => {
    expect(readFileSync(join(root, MAP_PAGE), "utf8")).toBe(html);
  });
});
