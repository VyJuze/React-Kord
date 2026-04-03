const KEY_MAP: Record<string, string> = {
  " ": "space",
  arrowup: "up",
  arrowdown: "down",
  arrowleft: "left",
  arrowright: "right",
  escape: "escape",
  esc: "escape",
  enter: "enter",
  return: "enter",
  delete: "delete",
  del: "delete",
  backspace: "backspace",
  tab: "tab",
};

export function normalizeKey(key: string): string {
  const lowered = key.toLowerCase();
  return KEY_MAP[lowered] ?? lowered;
}
