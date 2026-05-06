import type { MessageParam } from "@anthropic-ai/sdk/resources";
import type { ChatContext } from "../../chat/chat-provider";
import { isContentArray } from "../../chat/chat-utils";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyBlock = { type: string } & Record<string, any>;

export function printHistory(state: ChatContext): void {
  console.log(`${C.yellow}========== History ==========${C.reset}`);
  for (const msg of state.history) {
    if (msg.role === "user") {
      if (typeof msg.content === "string") {
        console.log(`${C.blue}you: ${msg.content.trim()}${C.reset}`);
      } else if (Array.isArray(msg.content)) {
        for (const block of msg.content as AnyBlock[]) {
          if (block.type === "tool_result") {
            const content =
              typeof block["content"] === "string"
                ? block["content"]
                : JSON.stringify(block["content"]);
            console.log(
              `${C.cyan}  <- ${block["tool_use_id"]}: ${content}${C.reset}`,
            );
          }
        }
      }
    } else {
      const content = msg.content;
      if (Array.isArray(content)) {
        for (const block of content as AnyBlock[]) {
          if (block.type === "text") {
            console.log(
              `${C.green}claude: ${String(block["text"]).trim()}${C.reset}`,
            );
          } else if (block.type === "tool_use") {
            console.log(
              `${C.magenta}  -> ${block["name"]}(${JSON.stringify(block["input"])})${C.reset}`,
            );
          }
        }
      }
    }
  }
  console.log(`${C.yellow}========== History end =======${C.reset}\n`);
}

export function printContext(state: ChatContext): void {
  console.log("Current context:\n");
  for (const msg of state.history) {
    const color = msg.role === "user" ? C.blue : C.green;
    console.log(`${color}${C.bold}${msg.role}${C.reset}`);

    const content = msg.content;
    if (typeof content === "string") {
      console.log(`${color}  ${content.trim()}${C.reset}`);
    } else if (Array.isArray(content)) {
      for (const block of content as AnyBlock[]) {
        if (block.type === "text") {
          console.log(`${color}  ${String(block["text"]).trim()}${C.reset}`);
        } else if (block.type === "tool_use") {
          console.log(
            `${C.magenta}${C.bold}  tool_call: ${block["name"]}${C.reset}`,
          );
          console.log(`${C.magenta}    id:    ${block["id"]}${C.reset}`);
          console.log(
            `${C.magenta}    input: ${JSON.stringify(block["input"])}${C.reset}`,
          );
        } else if (block.type === "thinking") {
          console.log(`${C.dim}  thinking: ${block["thinking"]}${C.reset}`);
        } else if (block.type === "tool_result") {
          const isError = block["is_error"] ? " [ERROR]" : "";
          const blockContent =
            typeof block["content"] === "string"
              ? block["content"]
              : JSON.stringify(block["content"]);
          console.log(
            `${C.cyan}${C.bold}  tool_result${isError} (${block["tool_use_id"]}):${C.reset}`,
          );
          console.log(`${C.cyan}    ${blockContent}${C.reset}`);
        }
      }
    }
    console.log();
  }
} // ANSI color helpers

export const C = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  green: "\x1b[32m",
  cyan: "\x1b[36m",
  magenta: "\x1b[35m",
  gray: "\x1b[90m",
} as const;

export function stringContentToBlock(content: MessageParam["content"]) {
  if (isContentArray(content)) {
    return content;
  }
  return [{ type: "text" as const, text: content }];
}
