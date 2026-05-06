import type { MessageParam, ToolResultBlockParam } from "@anthropic-ai/sdk/resources";

type ToolResultBlockProps = {
  block: ToolResultBlockParam;
  role: MessageParam["role"];
};

export const ToolResultBlock = (props: ToolResultBlockProps) => {
  const content = () =>
    typeof props.block.content === "string"
      ? props.block.content
      : JSON.stringify(props.block.content);

  return (
    <box style={{ flexDirection: "row" }}>
      <text fg="#666">{"← "}</text>
      <text fg={props.block.is_error ? "#e06c75" : "#98c379"}>{content()}</text>
    </box>
  );
};
