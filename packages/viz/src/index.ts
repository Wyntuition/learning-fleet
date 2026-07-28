import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { Goal, LearnerState, Node, TopicStatus } from "@learning-fleet/contract";
import { learnerDir, pathForGoal, topicStatus } from "@learning-fleet/learner";
import { loadGoals, loadNodes, repoRoot } from "@learning-fleet/substrate";

const STATUS_COLOR: Record<TopicStatus, string> = {
  unread: "#9ca3af",
  reading: "#2563eb",
  read: "#16a34a",
  practiced: "#15803d",
};

const STATUS_GLYPH: Record<TopicStatus, string> = {
  unread: "○",
  reading: "◐",
  read: "●",
  practiced: "◆",
};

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
): string {
  const goal = goals.find((g) => g.id === state.current_goal_id);
  const path = goal ? pathForGoal(goal, nodes) : [];
  const pathIds = new Set(path.map((n) => n.id));

  const pathBoxes = path
    .map((n, i) => {
      const status = topicStatus(state, n.id);
      const x = 24 + i * 140;
      const fill = STATUS_COLOR[status];
      return `
      <g transform="translate(${x}, 40)">
        <rect width="120" height="64" rx="8" fill="${fill}" opacity="0.9"/>
        <text x="60" y="28" text-anchor="middle" fill="white" font-size="20">${STATUS_GLYPH[status]}</text>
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

  const byTier = [1, 2, 3, 4].map((tier) => {
    const tierNodes = nodes
      .filter((n) => n.tier === tier)
      .sort((a, b) => a.title.localeCompare(b.title));
    const cells = tierNodes
      .map((n) => {
        const status = topicStatus(state, n.id);
        const inPlan = pathIds.has(n.id);
        return `<tr>
          <td>${escapeHtml(n.title)}</td>
          <td><span style="color:${STATUS_COLOR[status]}">${STATUS_GLYPH[status]} ${status}</span></td>
          <td>${inPlan ? "yes" : ""}</td>
        </tr>`;
      })
      .join("\n");
    return `<h3>Tier ${tier}</h3>
      <table>
        <thead><tr><th>Topic</th><th>Status</th><th>In path</th></tr></thead>
        <tbody>${cells}</tbody>
      </table>`;
  }).join("\n");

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
      <span style="color:${STATUS_COLOR.unread}">○ unread</span>
      <span style="color:${STATUS_COLOR.reading}">◐ reading</span>
      <span style="color:${STATUS_COLOR.read}">● read</span>
      <span style="color:${STATUS_COLOR.practiced}">◆ practiced</span>
    </p>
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

  <div class="card">
    <h2>Discipline heatmap — AI engineering</h2>
    ${byTier}
  </div>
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
  writeFileSync(out, renderMapHtml(state, loadNodes(root), loadGoals(root)));
  return out;
}
