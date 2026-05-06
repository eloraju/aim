import type Anthropic from "@anthropic-ai/sdk";

export type ToolResult<R> =
  | {
      error: false;
      content: R;
    }
  | { error: true; content: string };

export function defineTool<P, R>(tool: Tool<P, R>): Tool<P, R> {
  return tool;
}

export type Tool<P = Record<string, unknown>, R = unknown> = {
  name: string;
  function: (params: P) => ToolResult<R>;
  schema: Anthropic.Tool;
};
