import { render } from "@opentui/solid";
import { createCliRenderer } from "@opentui/core";
import { createDefaultOpenTuiKeymap } from "@opentui/keymap/opentui";
import { KeymapProvider } from "@opentui/keymap/solid";
import { App } from "./tui/app";
import { setupKeymap } from "./keymaps";

const renderer = await createCliRenderer();
const keymap = createDefaultOpenTuiKeymap(renderer);
setupKeymap(keymap);

render(
  () => (
    <KeymapProvider keymap={keymap}>
      <App />
    </KeymapProvider>
  ),
  renderer,
);
