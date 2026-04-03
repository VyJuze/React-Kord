import { useContext, useEffect, useId, useLayoutEffect, useMemo, useRef } from "react";
import { ShortcutContext } from "../context/ShortcutContext";
import type { ShortcutOptions } from "../types";
import { matchesShortcut } from "../lib/matcher";
import { parseShortcut } from "../lib/parser";

export function useShortcut(
  keys: string,
  handler: (event: KeyboardEvent) => void,
  options?: ShortcutOptions,
): void {
  const shortcutId = useId();
  const shortcutContext = useContext(ShortcutContext);
  const combo = useMemo(() => parseShortcut(keys), [keys]);
  const handlerRef = useRef(handler);
  const optionsRef = useRef(options);

  useLayoutEffect(() => {
    handlerRef.current = handler;
  }, [handler]);

  useLayoutEffect(() => {
    optionsRef.current = options;
  }, [options]);

  useEffect(() => {
    const fallbackTarget = typeof window !== "undefined" ? window : null;
    const target = options?.target?.current ?? fallbackTarget;

    if (!target) {
      return;
    }

    const onKeyDown: EventListener = (rawEvent) => {
      if (!(rawEvent instanceof KeyboardEvent)) {
        return;
      }

      const event = rawEvent;
      const currentOptions = optionsRef.current;

      if (currentOptions?.enabled === false) {
        return;
      }

      if (currentOptions?.when?.() === false) {
        return;
      }

      if (!matchesShortcut(event, combo)) {
        return;
      }

      if (currentOptions?.preventDefault !== false) {
        event.preventDefault();
      }

      handlerRef.current(event);
    };

    target.addEventListener("keydown", onKeyDown);

    return () => {
      target.removeEventListener("keydown", onKeyDown);
    };
  }, [combo, options?.target, options?.target?.current]);

  useEffect(() => {
    if (!options?.description || !shortcutContext) {
      return;
    }

    shortcutContext.register(shortcutId, {
      keys,
      description: options.description,
      enabled: options.enabled !== false,
    });

    return () => {
      shortcutContext.unregister(shortcutId);
    };
  }, [keys, options?.description, options?.enabled, shortcutContext, shortcutId]);
}
