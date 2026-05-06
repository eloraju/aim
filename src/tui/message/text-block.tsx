import type { MessageParam, TextBlockParam } from "@anthropic-ai/sdk/resources";

type TextBlockProps = {
  block: TextBlockParam;
  role: MessageParam["role"];
};

export const TextBlock = (props: TextBlockProps) => {
  const fg = () => props.role === "user" ? "#58a6ff" : "#e6edf3";
  return <text fg={fg()}>{props.block.text}</text>;
};
