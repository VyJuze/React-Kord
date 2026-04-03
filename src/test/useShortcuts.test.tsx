import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useShortcuts } from "../hooks/useShortcuts";
import type { ShortcutEntry } from "../types";

function TestShortcuts({ entries }: { entries: ShortcutEntry[] }) {
  useShortcuts(entries);
  return null;
}

describe("useShortcuts", () => {
  it("registers multiple shortcuts", () => {
    const onCtrlK = vi.fn();
    const onCtrlJ = vi.fn();

    render(
      <TestShortcuts
        entries={[
          { keys: "ctrl+k", handler: onCtrlK },
          { keys: "ctrl+j", handler: onCtrlJ },
        ]}
      />,
    );

    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    expect(onCtrlK).toHaveBeenCalledTimes(1);
    expect(onCtrlJ).toHaveBeenCalledTimes(0);
  });

  it("each shortcut fires independently", () => {
    const onCtrlK = vi.fn();
    const onCtrlJ = vi.fn();

    render(
      <TestShortcuts
        entries={[
          { keys: "ctrl+k", handler: onCtrlK },
          { keys: "ctrl+j", handler: onCtrlJ },
        ]}
      />,
    );

    fireEvent.keyDown(window, { key: "j", ctrlKey: true });
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });

    expect(onCtrlJ).toHaveBeenCalledTimes(1);
    expect(onCtrlK).toHaveBeenCalledTimes(1);
  });
});
