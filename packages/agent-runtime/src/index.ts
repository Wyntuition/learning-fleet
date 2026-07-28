import { appendFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

export type ToolResult = { ok: true; data: unknown } | { ok: false; error: string };

export type Tool = {
  name: string;
  description: string;
  run: (args: Record<string, unknown>) => Promise<ToolResult>;
};

export type AgentStep =
  | { type: "thought"; text: string }
  | { type: "tool_call"; name: string; args: Record<string, unknown> }
  | { type: "tool_result"; name: string; result: ToolResult }
  | { type: "final"; data: unknown };

export type AgentTraceEvent = {
  ts: string;
  step: AgentStep;
};

/**
 * Thin tool-using agent loop.
 * `decide` chooses the next tool call or a final payload.
 * Used by Research and Maintain — not a multi-agent fleet.
 */
export async function runAgentLoop(opts: {
  tools: Tool[];
  decide: (ctx: {
    history: AgentStep[];
    tools: Tool[];
  }) => Promise<
    | { kind: "tool"; name: string; args: Record<string, unknown> }
    | { kind: "final"; data: unknown }
  >;
  maxSteps?: number;
  tracePath?: string;
}): Promise<{ data: unknown; history: AgentStep[] }> {
  const maxSteps = opts.maxSteps ?? 12;
  const history: AgentStep[] = [];
  const toolMap = new Map(opts.tools.map((t) => [t.name, t]));

  const emit = (step: AgentStep) => {
    history.push(step);
    if (opts.tracePath) {
      mkdirSync(dirname(opts.tracePath), { recursive: true });
      const event: AgentTraceEvent = { ts: new Date().toISOString(), step };
      appendFileSync(opts.tracePath, `${JSON.stringify(event)}\n`);
    }
  };

  for (let i = 0; i < maxSteps; i++) {
    const decision = await opts.decide({ history, tools: opts.tools });
    if (decision.kind === "final") {
      emit({ type: "final", data: decision.data });
      return { data: decision.data, history };
    }
    emit({ type: "tool_call", name: decision.name, args: decision.args });
    const tool = toolMap.get(decision.name);
    if (!tool) {
      const result: ToolResult = { ok: false, error: `Unknown tool: ${decision.name}` };
      emit({ type: "tool_result", name: decision.name, result });
      continue;
    }
    const result = await tool.run(decision.args);
    emit({ type: "tool_result", name: decision.name, result });
  }

  throw new Error(`Agent exceeded maxSteps=${maxSteps}`);
}

export function defaultTracePath(root: string, runId: string): string {
  return join(root, "traces", `${runId}.jsonl`);
}
