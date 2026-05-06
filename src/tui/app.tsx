import { useTerminalDimensions } from "@opentui/solid";
import { Divider } from "./divider";
import { MessageList } from "./message-list";
import { Prompt } from "./prompt";
import { ChatProvider } from "../chat/chat-provider";
import { useKeymaps } from "../keymaps";

export const App = () => {
  const dimensions = useTerminalDimensions();
  useKeymaps();
  return (
    <ChatProvider>
      <box
        style={{
          flexDirection: "column",
          width: "100%",
          height: "100%",
        }}
      >
        <MessageList />
        <Divider width={dimensions().width} />
        <Prompt width={dimensions().width - 6} />
      </box>
    </ChatProvider>
  );
};
