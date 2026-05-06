import type {
  ContentBlock,
  ContentBlockParam,
  Message,
  MessageParam,
  TextBlockParam,
  ToolResultBlockParam,
} from "@anthropic-ai/sdk/resources";
import type { ToolResult } from "../tools/types";

export function stringToTextBlock(content: string): TextBlockParam {
  return { text: content, type: "text" };
}

export function createUserMessage(
  content: MessageParam["content"],
): MessageParam {
  if (typeof content === "string")
    return {
      role: "user",
      content: [stringToTextBlock(content)],
    };

  return { role: "user", content };
}

export function createAssistantMessage(
  content: MessageParam["content"],
): MessageParam {
  if (typeof content === "string")
    return {
      role: "user",
      content: [stringToTextBlock(content)],
    };
  return { role: "assistant", content };
}

export function createToolUseResultBlock(
  toolId: string,
  result: ToolResult<unknown>,
): ToolResultBlockParam {
  return {
    type: "tool_result",
    tool_use_id: toolId,
    content: result.content as ToolResultBlockParam["content"],
    is_error: result.error,
  };
}

export function isContentArray(
  content: MessageParam["content"],
): content is ContentBlockParam[] {
  return typeof content !== "string";
}
