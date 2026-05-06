import { For, type Component } from "solid-js";
import { useBindings } from "@opentui/keymap/solid";
import { Message } from "./message/message";
import { useChat } from "../chat/chat-provider";

export const MessageList: Component = () => {
  let scrollRef!: any;
  const { history } = useChat();

  useBindings(() => ({
    commands: [
      { name: "cursor.move.down", run() { scrollRef?.scrollBy(1) } },
      { name: "cursor.move.up",   run() { scrollRef?.scrollBy(-1) } },
    ],
  }));

  return (
    <scrollbox
      ref={scrollRef}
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
