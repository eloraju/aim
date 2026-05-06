import type { Binding } from "@opentui/keymap";

const modeSwitches: Binding[] = [
  { key: "i",      cmd: "mode.insert",        mode: "normal" },
  { key: "escape", cmd: "mode.normal",        mode: "insert" },
];

const motions: Binding[] = [
  { key: "j", cmd: "cursor.move.down", mode: "normal" },
  { key: "k", cmd: "cursor.move.up",   mode: "normal" },
];

export const bindings: Binding[] = [...modeSwitches, ...motions];
