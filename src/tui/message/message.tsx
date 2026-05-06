import { For } from "solid-js";
import type { MessageParam, ToolResultBlockParam, ToolUseBlockParam, TextBlockParam } from "@anthropic-ai/sdk/resources";
import { stringContentToBlock } from "./message-utils";
import { TextBlock } from "./text-block";
import { ToolUseBlock } from "./tool-use-block";
import { ToolResultBlock } from "./tool-result-block";

type MessageProps = { message: MessageParam };

export function Message(props: MessageProps) {
  const contentBlocks = () => stringContentToBlock(props.message.content);

  return (
    <box style={{ flexDirection: "column" }}>
      <For each={contentBlocks()}>
        {(block) => {
          switch (block.type) {
            case "text":
              return <TextBlock block={block as TextBlockParam} role={props.message.role} />;
            case "tool_use":
              return <ToolUseBlock block={block as ToolUseBlockParam} role={props.message.role} />;
            case "tool_result":
              return <ToolResultBlock block={block as ToolResultBlockParam} role={props.message.role} />;
            default:
              return null;
          }
        }}
      </For>
    </box>
  );
}
