import { useContext, useMemo } from "react";
import type { RegisteredShortcut } from "../types";
import { ShortcutContext } from "../context/ShortcutContext";

export function useShortcutMap(): RegisteredShortcut[] {
  const context = useContext(ShortcutContext);

  return useMemo(() => {
    if (!context) {
      return [];
    }

    return Array.from(context.shortcuts.values());
  }, [context]);
}
