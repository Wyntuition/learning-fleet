#!/usr/bin/env bun
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { splitFrontMatter } from "@learning-fleet/doc-check";
import {
  loadOrCreateState,
  markTopic,
  saveState,
} from "@learning-fleet/learner";
import { loadDisciplines, loadGoals, loadNodes, repoRoot } from "@learning-fleet/substrate";
import { writeMap } from "@learning-fleet/viz";
import type { TopicStatus } from "@learning-fleet/contract";
import { renderBookshelfHtml } from "./render";

const LEARNER = process.env.LEARNER_ID ?? "default";
const PORT = Number(process.env.BOOKSHELF_PORT ?? 8787);

const server = Bun.serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);
    const root = repoRoot();

    if (url.pathname === "/" || url.pathname === "/bookshelf") {
      const state = loadOrCreateState(LEARNER, root);
      const html = renderBookshelfHtml(state, loadNodes(root), loadGoals(root), loadDisciplines(root));
      return new Response(html, {
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }

    if (url.pathname === "/api/mark" && req.method === "POST") {
      const body = (await req.json()) as { nodeId?: string; status?: TopicStatus };
      if (!body.nodeId || !body.status) {
        return new Response("nodeId and status required", { status: 400 });
      }
      let state = loadOrCreateState(LEARNER, root);
      state = markTopic(state, body.nodeId, body.status, loadNodes(root));
      saveState(state, root);
      writeMap(state, root);
      return Response.json({ ok: true });
    }

    if (url.pathname === "/primer") {
      const path = url.searchParams.get("path");
      if (!path || path.includes("..")) {
        return new Response("bad path", { status: 400 });
      }
      const abs = join(root, path);
      if (!existsSync(abs)) return new Response("not found", { status: 404 });
      const md = splitFrontMatter(readFileSync(abs, "utf8")).body;
      const html = `<!DOCTYPE html><html><head><meta charset="utf-8"/><title>${path}</title>
        <style>body{max-width:44rem;margin:2rem auto;font-family:Georgia,serif;line-height:1.5;padding:0 1rem;white-space:pre-wrap}</style>
        </head><body>${md
          .replaceAll("&", "&amp;")
          .replaceAll("<", "&lt;")
          .replaceAll(">", "&gt;")}</body></html>`;
      return new Response(html, {
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }

    return new Response("Not found", { status: 404 });
  },
});

console.log(`Bookshelf at http://localhost:${server.port}/`);
console.log(`Learner: ${LEARNER}`);
