import type { MessageParam, ToolUseBlockParam } from "@anthropic-ai/sdk/resources";

type ToolUseBlockProps = {
  block: ToolUseBlockParam;
  role: MessageParam["role"];
};

export const ToolUseBlock = (props: ToolUseBlockProps) => (
  <box style={{ flexDirection: "row" }}>
    <text fg="#666">{"→ "}</text>
    <text fg="#e8bf6a">{props.block.name}</text>
    <text fg="#555">{"("}{JSON.stringify(props.block.input)}{")"}</text>
  </box>
);
