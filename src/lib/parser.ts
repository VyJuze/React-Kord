import type { ShortcutCombo } from "../types";

const META_ALIASES = new Set(["meta", "cmd", "command", "win"]);

export function parseShortcut(input: string): ShortcutCombo {
  const trimmed = input.trim();

  if (trimmed.length === 0) {
    throw new Error("Shortcut string cannot be empty");
  }

  const combo: ShortcutCombo = {
    ctrl: false,
    shift: false,
    alt: false,
    meta: false,
    key: "",
  };

  for (const rawPart of trimmed.split("+")) {
    const part = rawPart.trim().toLowerCase();

    if (part.length === 0) {
      continue;
    }

    if (part === "ctrl") {
      combo.ctrl = true;
      continue;
    }

    if (part === "shift") {
      combo.shift = true;
      continue;
    }

    if (part === "alt") {
      combo.alt = true;
      continue;
    }

    if (META_ALIASES.has(part)) {
      combo.meta = true;
      continue;
    }

    if (combo.key.length > 0) {
      throw new Error(`Multiple keys specified in shortcut: ${trimmed}`);
    }

    combo.key = part;
  }

  if (combo.key.length === 0) {
    throw new Error(`No key specified in shortcut: ${trimmed}`);
  }

  return combo;
}
