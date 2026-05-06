import type { Keymap } from "@opentui/keymap";
import type { KeyEvent, Renderable } from "@opentui/core";
import {
  useKeymap,
  useKeymapSelector,
  useBindings,
} from "@opentui/keymap/solid";
import { bindings } from "./bindings";

export type Mode = "insert" | "normal";

type JeevesKeyMap = Keymap<Renderable, KeyEvent>;

export const setupKeymap = (keymap: JeevesKeyMap) => {
  keymap.setData("mode", "insert");
  keymap.registerBindingFields({
    mode(value, ctx) {
      const modes = Array.isArray(value)
        ? (value as string[])
        : [value as string];
      ctx.activeWhen(() => {
        const current =
          (keymap.getData("mode") as string | undefined) ?? "insert";
        return modes.includes(current);
      });
      ctx.attr("mode", value);
    },
  });
};

export const useMode = () =>
  useKeymapSelector((km) => (km.getData("mode") as Mode) ?? "insert");

export const useKeymaps = () => {
  const keymap = useKeymap();
  useBindings(() => ({
    commands: [
      {
        name: "mode.insert",
        run() {
          keymap.setData("mode", "insert");
        },
      },
      {
        name: "mode.normal",
        run() {
          keymap.setData("mode", "normal");
        },
      },
    ],
    bindings,
  }));
};
