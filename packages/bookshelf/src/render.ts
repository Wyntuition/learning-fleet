import type { Discipline, Goal, LearnerState, Node } from "@learning-fleet/contract";
import { MASTERY_STYLE, masteryView, pathForGoal, topicStatus } from "@learning-fleet/learner";
import { shelves } from "@learning-fleet/substrate";

export function renderBookshelfHtml(
  state: LearnerState,
  nodes: Node[],
  goals: Goal[],
  disciplines: Discipline[],
): string {
  const goal = goals.find((g) => g.id === state.current_goal_id) ?? null;
  const path = goal ? pathForGoal(goal, nodes) : [];
  const pathIds = new Set(path.map((n) => n.id));

  const halls = shelves(nodes, disciplines)
    .map(({ discipline, tiers }) => {
      const rows = tiers
        .filter((t) => t.nodes.length > 0)
        .map(({ tier, label, nodes: shelfNodes }) => {
          const books = shelfNodes
            .map((n) => {
              const s = MASTERY_STYLE[masteryView(state.topics[n.id])];
              const inGoal = pathIds.has(n.id);
              const classes = ["book", inGoal ? "goal-tint" : "", n.primer_path ? "" : "planned"].join(" ");
              return `<button type="button" class="${classes}" data-id="${n.id}" data-path="${n.primer_path ?? ""}"
          style="--spine:${s.color}" title="${escape(n.title)} (${n.primer_path ? escape(s.label) : "planned"})">
          <span class="spine-label">${escape(shortTitle(n.title))}</span>
          ${inGoal ? '<span class="badge">goal</span>' : ""}
        </button>`;
            })
            .join("\n");
          return `<section class="shelf" aria-label="${escape(discipline.title)} tier ${tier}">
      <h2>Tier ${tier} · ${escape(label)}</h2>
      <div class="row">${books}</div>
    </section>`;
        })
        .join("\n");
      return `<h2 class="discipline">${escape(discipline.title)}</h2>\n${rows}`;
    })
    .join("\n");

  const payload = JSON.stringify({
    learnerId: state.id,
    goalId: state.current_goal_id,
    topics: state.topics,
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <title>Bookshelf</title>
  <style>
    :root {
      --bg: #1a1520;
      --wood: #3d2c1e;
      --wood-edge: #2a1d14;
      --paper: #f4efe6;
      --ink: #f8fafc;
      --muted: #c4b5a0;
      --accent: #e8a87c;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      font-family: "Source Serif 4", "Iowan Old Style", Georgia, serif;
      background:
        radial-gradient(ellipse at 20% 0%, #2d2438 0%, transparent 50%),
        linear-gradient(180deg, #1a1520 0%, #121018 100%);
      color: var(--ink);
    }
    header {
      padding: 1.5rem 2rem 0.5rem;
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      align-items: baseline;
      justify-content: space-between;
    }
    h1 { font-size: 1.75rem; font-weight: 600; margin: 0; letter-spacing: -0.02em; }
    .meta { color: var(--muted); font-family: "IBM Plex Sans", system-ui, sans-serif; font-size: 0.9rem; }
    main { padding: 1rem 2rem 3rem; }
    .shelf {
      background: linear-gradient(180deg, var(--wood) 0%, var(--wood-edge) 100%);
      border-radius: 4px;
      padding: 1rem 1rem 1.25rem;
      margin-bottom: 1.25rem;
      box-shadow: inset 0 -8px 0 #1a100c;
    }
    .shelf h2 {
      margin: 0 0 0.75rem;
      font-size: 0.85rem;
      font-family: "IBM Plex Sans", system-ui, sans-serif;
      font-weight: 500;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--muted);
    }
    .row {
      display: flex;
      gap: 0.5rem;
      align-items: flex-end;
      min-height: 140px;
      overflow-x: auto;
      padding-bottom: 0.25rem;
    }
    .book {
      position: relative;
      width: 42px;
      height: 120px;
      border: none;
      cursor: pointer;
      border-radius: 2px 4px 4px 2px;
      background: linear-gradient(90deg, color-mix(in srgb, var(--spine) 70%, #000) 0%, var(--spine) 18%, color-mix(in srgb, var(--spine) 85%, #fff) 100%);
      box-shadow: 2px 2px 0 rgba(0,0,0,0.35);
      color: white;
      padding: 0.5rem 0.2rem;
      transition: transform 0.15s ease, height 0.15s ease;
    }
    .book:hover, .book:focus-visible {
      transform: translateY(-8px);
      height: 128px;
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }
    .book.goal-tint {
      box-shadow: 0 0 0 2px var(--accent), 2px 2px 0 rgba(0,0,0,0.35);
    }
    .book.planned {
      opacity: 0.45;
      background: repeating-linear-gradient(135deg, #57534e 0 6px, #44403c 6px 12px);
    }
    h2.discipline {
      font-size: 1.25rem;
      font-weight: 600;
      margin: 1.5rem 0 0.75rem;
    }
    .spine-label {
      writing-mode: vertical-rl;
      transform: rotate(180deg);
      font-size: 0.7rem;
      font-family: "IBM Plex Sans", system-ui, sans-serif;
      line-height: 1.1;
      max-height: 100%;
      overflow: hidden;
    }
    .badge {
      position: absolute;
      top: 4px;
      right: -2px;
      font-size: 0.55rem;
      background: var(--accent);
      color: #1a1520;
      padding: 1px 3px;
      border-radius: 2px;
      font-family: "IBM Plex Sans", system-ui, sans-serif;
      writing-mode: horizontal-tb;
      transform: none;
    }
    .panel {
      position: fixed;
      right: 1rem;
      bottom: 1rem;
      width: min(360px, calc(100vw - 2rem));
      background: var(--paper);
      color: #1c1917;
      border-radius: 8px;
      padding: 1rem 1.25rem;
      box-shadow: 0 12px 40px rgba(0,0,0,0.4);
      font-family: "IBM Plex Sans", system-ui, sans-serif;
      display: none;
    }
    .panel.open { display: block; }
    .panel h3 { margin: 0 0 0.35rem; font-family: "Source Serif 4", Georgia, serif; }
    .panel p { margin: 0.35rem 0; font-size: 0.9rem; }
    .actions { display: flex; gap: 0.5rem; margin-top: 0.75rem; flex-wrap: wrap; }
    .actions button, .actions a {
      font: inherit;
      font-size: 0.85rem;
      padding: 0.35rem 0.65rem;
      border-radius: 4px;
      border: 1px solid #a8a29e;
      background: white;
      color: #1c1917;
      cursor: pointer;
      text-decoration: none;
    }
    .actions button.primary { background: #1c1917; color: white; border-color: #1c1917; }
    .list-view { margin-top: 2rem; font-family: "IBM Plex Sans", system-ui, sans-serif; }
    .list-view table { width: 100%; border-collapse: collapse; font-size: 0.9rem; }
    .list-view th, .list-view td { text-align: left; padding: 0.4rem; border-bottom: 1px solid #334155; }
  </style>
</head>
<body>
  <header>
    <div>
      <h1>Library bookshelf</h1>
      <p class="meta">Learner ${escape(state.id)} · Goal: ${goal ? escape(goal.title) : "none"} · Click a book to open / mark</p>
    </div>
    <p class="meta">Spine colour = mastery from your last self-check · Accent outline = in current goal path</p>
    <p class="meta">${Object.values(MASTERY_STYLE)
      .map((s) => `<span style="color:${s.color}">${s.glyph} ${escape(s.label)}</span>`)
      .join(" · ")}</p>
  </header>
  <main>
    ${halls}
    <section class="list-view" aria-label="List view">
      <h2>List view</h2>
      <table>
        <thead><tr><th>Topic</th><th>Status</th><th>Mastery</th><th>In goal</th></tr></thead>
        <tbody>
          ${nodes
            .slice()
            .sort((a, b) => a.tier - b.tier || a.title.localeCompare(b.title))
            .map((n) => {
              const st = topicStatus(state, n.id);
              const s = MASTERY_STYLE[masteryView(state.topics[n.id])];
              return `<tr><td>${escape(n.title)}</td><td>${st}</td><td style="color:${s.color}">${s.glyph} ${escape(s.label)}</td><td>${pathIds.has(n.id) ? "yes" : ""}</td></tr>`;
            })
            .join("")}
        </tbody>
      </table>
    </section>
  </main>
  <aside class="panel" id="panel" role="dialog" aria-label="Book details">
    <h3 id="panel-title"></h3>
    <p id="panel-status"></p>
    <p id="panel-path"></p>
    <div class="actions">
      <button type="button" class="primary" data-mark="reading">Mark reading</button>
      <button type="button" data-mark="read">Mark read</button>
      <button type="button" data-mark="practiced">Mark practiced</button>
      <a id="panel-open" href="#" target="_blank" rel="noopener">Open primer path</a>
      <button type="button" id="panel-close">Close</button>
    </div>
  </aside>
  <script type="application/json" id="state">${payload.replace(/</g, "\\u003c")}</script>
  <script>
    const panel = document.getElementById("panel");
    let currentId = null;
    let currentPath = null;
    document.querySelectorAll(".book").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentId = btn.dataset.id;
        currentPath = btn.dataset.path;
        document.getElementById("panel-title").textContent = btn.title;
        document.getElementById("panel-status").textContent = "Selected: " + currentId;
        document.getElementById("panel-path").textContent = currentPath;
        const open = document.getElementById("panel-open");
        open.href = currentPath ? "/primer?path=" + encodeURIComponent(currentPath) : "#";
        open.textContent = currentPath ? "View primer" : "Primer not written yet";
        if (!currentPath) document.getElementById("panel-path").textContent = "Planned topic";
        panel.classList.add("open");
      });
    });
    document.getElementById("panel-close").onclick = () => panel.classList.remove("open");
    document.querySelectorAll("[data-mark]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!currentId) return;
        const status = btn.getAttribute("data-mark");
        const res = await fetch("/api/mark", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ nodeId: currentId, status }),
        });
        if (res.ok) location.reload();
        else alert("Mark failed: " + (await res.text()));
      });
    });
  </script>
</body>
</html>`;
}

function shortTitle(title: string): string {
  return title.length > 28 ? `${title.slice(0, 26)}…` : title;
}

function escape(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
