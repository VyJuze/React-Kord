import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { matchesShortcut } from "../lib/matcher";
import { parseShortcut } from "../lib/parser";
import type { ShortcutEntry } from "../types";

interface CompiledEntry {
  combo: ReturnType<typeof parseShortcut>;
  handler: (event: KeyboardEvent) => void;
  options: ShortcutEntry["options"];
}

export function useShortcuts(entries: ShortcutEntry[]): void {
  const compiledEntries = useMemo<CompiledEntry[]>(
    () =>
      entries.map((entry) => ({
        combo: parseShortcut(entry.keys),
        handler: entry.handler,
        options: entry.options,
      })),
    [entries],
  );

  const entriesRef = useRef(compiledEntries);

  useLayoutEffect(() => {
    entriesRef.current = compiledEntries;
  }, [compiledEntries]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const onKeyDown: EventListener = (rawEvent) => {
      if (!(rawEvent instanceof KeyboardEvent)) {
        return;
      }

      const event = rawEvent;

      for (const entry of entriesRef.current) {
        if (entry.options?.enabled === false) {
          continue;
        }

        if (entry.options?.when?.() === false) {
          continue;
        }

        if (!matchesShortcut(event, entry.combo)) {
          continue;
        }

        if (entry.options?.preventDefault !== false) {
          event.preventDefault();
        }

        entry.handler(event);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);
}
