import type { ShortcutCombo } from "../types";
import { normalizeKey } from "./normalizer";

const STANDALONE_MODIFIERS = new Set(["control", "shift", "alt", "meta"]);

export function matchesShortcut(event: KeyboardEvent, combo: ShortcutCombo): boolean {
  const key = normalizeKey(event.key.toLowerCase());

  if (STANDALONE_MODIFIERS.has(key)) {
    return false;
  }

  return (
    event.ctrlKey === combo.ctrl &&
    event.shiftKey === combo.shift &&
    event.altKey === combo.alt &&
    event.metaKey === combo.meta &&
    key === combo.key
  );
}
