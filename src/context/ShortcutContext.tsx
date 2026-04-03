import { createContext } from "react";
import type { RegisteredShortcut } from "../types";

export interface ShortcutContextValue {
  register: (id: string, shortcut: RegisteredShortcut) => void;
  unregister: (id: string) => void;
  shortcuts: Map<string, RegisteredShortcut>;
}

export const ShortcutContext = createContext<ShortcutContextValue | null>(null);
