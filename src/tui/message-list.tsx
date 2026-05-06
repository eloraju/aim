import { For, type Component } from "solid-js";
import { Message } from "./message/message";
import { useChat } from "../chat/chat-provider";

export const MessageList: Component = () => {
  const { history } = useChat();
  return (
    <scrollbox
      stickyScroll
      stickyStart="bottom"
      style={{ flexGrow: 1 }}
      contentOptions={{ backgroundColor: "#111", paddingY: 1, paddingX: 3 }}
    >
      <For each={history}>
        {(msg) => (
          <box style={{ flexDirection: "column", marginBottom: 1 }}>
            <Message message={msg} />
          </box>
        )}
      </For>
    </scrollbox>
  );
};
