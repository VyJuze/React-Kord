import { useCallback, useMemo, useState } from "react";
import type { ReactElement, ReactNode } from "react";
import { ShortcutContext } from "./ShortcutContext";
import type { RegisteredShortcut } from "../types";

export function ShortcutProvider({ children }: { children: ReactNode }): ReactElement {
  const [shortcuts, setShortcuts] = useState<Map<string, RegisteredShortcut>>(new Map());

  const register = useCallback((id: string, shortcut: RegisteredShortcut) => {
    setShortcuts((previous) => {
      const next = new Map(previous);
      next.set(id, shortcut);
      return next;
    });
  }, []);

  const unregister = useCallback((id: string) => {
    setShortcuts((previous) => {
      if (!previous.has(id)) {
        return previous;
      }

      const next = new Map(previous);
      next.delete(id);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      register,
      unregister,
      shortcuts,
    }),
    [register, shortcuts, unregister],
  );

  return <ShortcutContext.Provider value={value}>{children}</ShortcutContext.Provider>;
}
