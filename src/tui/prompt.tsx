import type { SubmitEvent } from "@opentui/core";
import { useChat } from "../chat/chat-provider";
import { useMode } from "../keymaps";

type PromptProps = {
  width: number;
};
export const Prompt = (props: PromptProps) => {
  let inputRef!: any;
  const { sendMessage } = useChat();
  const mode = useMode();

  const submit = (val: string | SubmitEvent) => {
    if (typeof val !== "string" || !val.trim()) return;

    sendMessage(val);
    inputRef.value = "";
  };

  return (
    <box
      style={{
        height: 3,
        backgroundColor: "#222",
        paddingY: 1,
        paddingX: 3,
      }}
    >
      <text>&gt</text>
      <input
        ref={inputRef}
        placeholder="Da prompt"
        width={props.width}
        onSubmit={submit}
        focused={mode() === "insert"}
        cursorStyle={{
          style: mode() === "insert" ? "line" : "block",
          blinking: false,
        }}
      />
    </box>
  );
};
