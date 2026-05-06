import { Anthropic } from "@anthropic-ai/sdk";
import type {
  MessageParam,
  TextBlock,
  ToolResultBlockParam,
} from "@anthropic-ai/sdk/resources";
import { createStore, reconcile } from "solid-js/store";
import {
  createAssistantMessage,
  createToolUseResultBlock,
  createUserMessage,
  isContentArray,
} from "./chat-utils.ts";
import { callTool, getToolSchemas } from "../tools/index.ts";
import { createContext, useContext, type ParentComponent } from "solid-js";

export type ChatContext = {
  history: MessageParam[];
  sendMessage: (msg: MessageParam["content"]) => Promise<void>;
  retryLast: () => Promise<void>;
};

const ChatContext = createContext<ChatContext>({
  history: [],
  sendMessage: async () => {
    throw Error(
      "Trying to call 'sendMessage', but the context isn't initialized!",
    );
  },
  retryLast: async () => {
    throw Error(
      "Trying to call 'retryLast', but the context isn't initialized!",
    );
  },
});

export function useChat() {
  return useContext(ChatContext);
}

export const ChatProvider: ParentComponent = (props) => {
  const [history, setHistory] = createStore<MessageParam[]>([]);
  const client = new Anthropic();

  const addUserMessage = (content: MessageParam["content"]) => {
    setHistory(history.length, createUserMessage(content));
  };

  const addAssistantMessage = (content: MessageParam["content"]) => {
    setHistory(history.length, createAssistantMessage(content));
  };

  const addEmptyAssistantMessage = () => {
    setHistory(history.length, { role: "assistant", content: [] });
  };

  const addStreamingContentBlock = (block: TextBlock) => {
    const prev = history.at(-1);
    if (prev && isContentArray(prev.content)) {
      setHistory(history.length - 1, {
        content: [...prev.content, block],
      });
    }
  };

  const applyContentBlockDelta = (blockIndex: number, chunk: string) => {
    setHistory(
      // TODO: Maybe add somekind of check before calling this in case something goes really belly up?
      history.length - 1,
      "content" as any,
      blockIndex,
      "text",
      (msg: string) => msg + chunk,
    );
  };

  const replaceStreamingMessageWithFinalMessage = (message: MessageParam) => {
    setHistory(
      history.length - 1,
      reconcile(createAssistantMessage(message.content)),
    );
  };

  const retryLast = async () => {
    for (let i = history.length - 1; i >= 0; i--) {
      const msg = history[i];
      if (msg?.role === "user" && typeof msg.content === "string") {
        setHistory(history.slice(0, i));
        sendMessage(msg.content);
      }
    }
  };

  const sendMessage = async (prompt: MessageParam["content"]) => {
    addUserMessage(prompt);
    while (true) {
      const stream = client.messages.stream({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 3000,
        messages: history,
        tools: getToolSchemas(),
      });

      stream.on("streamEvent", (event) => {
        if (event.type === "message_start") {
          addEmptyAssistantMessage();
        } else if (event.type === "content_block_start") {
          if (event.content_block.type === "text") {
            addStreamingContentBlock(event.content_block);
          }
        } else if (event.type === "content_block_delta") {
          if (event.delta.type === "text_delta") {
            applyContentBlockDelta(event.index, event.delta.text);
          }
        }
      });

      const response = await stream.finalMessage();
      replaceStreamingMessageWithFinalMessage(response);

      if (response.stop_reason !== "tool_use") {
        break;
      }

      const toolsCalls = response.content.filter(
        (block) => block.type === "tool_use",
      );

      const resultBlocks: ToolResultBlockParam[] = [];
      for (const tool of toolsCalls) {
        const result = await callTool(tool.name, tool.input);
        resultBlocks.push(createToolUseResultBlock(tool.id, result));
      }

      addUserMessage(resultBlocks);
    }
  };

  return (
    <ChatContext.Provider value={{ history, sendMessage, retryLast }}>
      {props.children}
    </ChatContext.Provider>
  );
};

// export async function streamNormalResponse(
//   state: ChatState,
//   prompt: string,
// ): Promise<void> {
//   state.context.push({ role: "user", content: prompt });
//   await stream(state);
// }
//
// export async function streamCodeSnippet(
//   state: ChatState,
//   prompt: string,
// ): Promise<void> {
//   state.context.push({ role: "user", content: prompt });
//   state.context.push({ role: "assistant", content: "<code>" });
//   await stream(state, {
//     system: `Your task is to help others by quickly generating code.
// Answer all questions with bare code with the code snippets wrapped within a code tag.
// Don't comment the code in any way.
//
// ### Example
// #### Prompt
// How do I print 'Hello world' in a shell?
// #### Response
// <code>
// echo "Hello world"
// </code>`,
//     stopSequences: ["</code>"],
//   });
// }
//
// export async function streamHaiku(
//   state: ChatState,
//   prompt: string,
// ): Promise<void> {
//   state.context.push({ role: "user", content: prompt });
//   await stream(state, {
//     system:
//       "Answer to every questions with a haiku. No titles, just the poem. You can chain up to four haikus to provide a satisfactory answer. Start your answer with a newline to align the haikus properly in the responses",
//   });
// }
