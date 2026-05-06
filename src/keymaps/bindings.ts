import type { Binding } from "@opentui/keymap";

const modeSwitches: Binding[] = [
  { key: "i",      cmd: "mode.insert", mode: "normal" },
  { key: "escape", cmd: "mode.normal", mode: "insert" },
];

export const bindings: Binding[] = [...modeSwitches];
