import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { Discipline, Goal, LearnerState, Node } from "@learning-fleet/contract";
import { learnerDir, MASTERY_STYLE, masteryView, pathForGoal } from "@learning-fleet/learner";
import { loadDisciplines, loadGoals, loadNodes, repoRoot, shelves } from "@learning-fleet/substrate";

const styleOf = (state: LearnerState, id: string) => MASTERY_STYLE[masteryView(state.topics[id])];

function escapeHtml(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function renderMapHtml(
  state: LearnerState,
  nodes: Node[] = loadNodes(),
  goals: Goal[] = loadGoals(),
  disciplines: Discipline[] = loadDisciplines(),
): string {
  const goal = goals.find((g) => g.id === state.current_goal_id);
  const path = goal ? pathForGoal(goal, nodes) : [];
  const pathIds = new Set(path.map((n) => n.id));

  const pathBoxes = path
    .map((n, i) => {
      const s = styleOf(state, n.id);
      const x = 24 + i * 140;
      return `
      <g transform="translate(${x}, 40)">
        <title>${escapeHtml(n.title)}: ${escapeHtml(s.label)}</title>
        <rect width="120" height="64" rx="8" fill="${s.color}" opacity="${n.primer_path ? 0.9 : 0.35}"${n.primer_path ? "" : ' stroke="#64748b" stroke-dasharray="4 3"'}/>
        <text x="60" y="28" text-anchor="middle" fill="white" font-size="20">${s.glyph}</text>
        <text x="60" y="50" text-anchor="middle" fill="white" font-size="10">${escapeHtml(n.title.slice(0, 18))}</text>
      </g>`;
    })
    .join("\n");

  const arrows = path
    .slice(0, -1)
    .map((_, i) => {
      const x1 = 24 + i * 140 + 120;
      const x2 = 24 + (i + 1) * 140;
      return `<line x1="${x1}" y1="72" x2="${x2}" y2="72" stroke="#64748b" stroke-width="2" marker-end="url(#arrow)"/>`;
    })
    .join("\n");

  const heatmaps = shelves(nodes, disciplines)
    .map(({ discipline, tiers }) => {
      const tables = tiers
        .filter((t) => t.nodes.length > 0)
        .map(({ tier, label, nodes: tierNodes }) => {
          const cells = tierNodes
            .map((n) => {
              const s = styleOf(state, n.id);
              const inPlan = pathIds.has(n.id);
              return `<tr>
          <td>${escapeHtml(n.title)}${n.primer_path ? "" : ' <em style="color:#94a3b8">(planned)</em>'}</td>
          <td><span style="color:${s.color}">${s.glyph} ${escapeHtml(s.label)}</span></td>
          <td>${inPlan ? "yes" : ""}</td>
        </tr>`;
            })
            .join("\n");
          return `<h3>Tier ${tier} · ${escapeHtml(label)}</h3>
      <table>
        <thead><tr><th>Topic</th><th>Mastery</th><th>In path</th></tr></thead>
        <tbody>${cells}</tbody>
      </table>`;
        })
        .join("\n");
      return `<div class="card">
    <h2>Discipline heatmap — ${escapeHtml(discipline.title)}</h2>
    ${tables}
  </div>`;
    })
    .join("\n");

  const svgWidth = Math.max(400, 24 + path.length * 140);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <title>Learn Path — ${escapeHtml(state.id)}</title>
  <style>
    :root { color-scheme: light; }
    body { font-family: "IBM Plex Sans", "Segoe UI", sans-serif; margin: 2rem; background: #f8fafc; color: #0f172a; }
    h1 { font-size: 1.5rem; margin-bottom: 0.25rem; }
    .meta { color: #64748b; margin-bottom: 1.5rem; }
    .card { background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1rem; margin-bottom: 1.5rem; overflow-x: auto; }
    table { border-collapse: collapse; width: 100%; font-size: 0.9rem; }
    th, td { text-align: left; padding: 0.4rem 0.6rem; border-bottom: 1px solid #e2e8f0; }
    th { color: #64748b; font-weight: 600; }
    .legend span { margin-right: 1rem; }
  </style>
</head>
<body>
  <h1>Learn Path map</h1>
  <p class="meta">Learner <strong>${escapeHtml(state.id)}</strong>
    · Goal: <strong>${goal ? escapeHtml(goal.title) : "(none — run: learn goal set …)"}</strong>
    · Updated ${escapeHtml(state.updated_at)}</p>

  <div class="card">
    <h2>Path</h2>
    <p class="legend">
      ${Object.values(MASTERY_STYLE)
        .map((s) => `<span style="color:${s.color}">${s.glyph} ${escapeHtml(s.label)}</span>`)
        .join("\n      ")}
    </p>
    <p class="meta">Colour is what your last self-check showed, not just whether you read it.</p>
    ${
      path.length === 0
        ? "<p>No goal selected.</p>"
        : `<svg width="${svgWidth}" height="140" role="img" aria-label="Learning path">
      <defs>
        <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#64748b"/>
        </marker>
      </defs>
      ${arrows}
      ${pathBoxes}
    </svg>`
    }
  </div>

  ${heatmaps}
</body>
</html>`;
}

export function writeMap(
  state: LearnerState,
  root = repoRoot(),
): string {
  const dir = learnerDir(state.id, root);
  mkdirSync(dir, { recursive: true });
  const out = join(dir, "map.html");
  writeFileSync(out, renderMapHtml(state, loadNodes(root), loadGoals(root), loadDisciplines(root)));
  return out;
}
