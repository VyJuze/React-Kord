import type { RefObject } from "react";

export interface ShortcutCombo {
  ctrl: boolean;
  shift: boolean;
  alt: boolean;
  meta: boolean;
  key: string;
}

export interface ShortcutOptions {
  enabled?: boolean;
  preventDefault?: boolean;
  target?: RefObject<HTMLElement | null>;
  description?: string;
  when?: () => boolean;
}

export interface ShortcutEntry {
  keys: string;
  handler: (event: KeyboardEvent) => void;
  options?: ShortcutOptions;
}

export interface RegisteredShortcut {
  keys: string;
  description: string;
  enabled: boolean;
}
