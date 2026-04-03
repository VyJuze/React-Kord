import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useShortcut } from "../hooks/useShortcut";
import type { ShortcutOptions } from "../types";

function TestShortcut({
  keys,
  onTrigger,
  options,
}: {
  keys: string;
  onTrigger: (event: KeyboardEvent) => void;
  options?: ShortcutOptions;
}) {
  useShortcut(keys, onTrigger, options);
  return null;
}

describe("useShortcut", () => {
  it("calls handler when shortcut matches", () => {
    const onTrigger = vi.fn();
    render(<TestShortcut keys="ctrl+k" onTrigger={onTrigger} />);

    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    expect(onTrigger).toHaveBeenCalledTimes(1);
  });

  it("does not call handler when enabled is false", () => {
    const onTrigger = vi.fn();
    render(<TestShortcut keys="ctrl+k" onTrigger={onTrigger} options={{ enabled: false }} />);

    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    expect(onTrigger).not.toHaveBeenCalled();
  });

  it("does not call handler when when returns false", () => {
    const onTrigger = vi.fn();
    render(
      <TestShortcut
        keys="ctrl+k"
        onTrigger={onTrigger}
        options={{ when: () => false }}
      />,
    );

    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    expect(onTrigger).not.toHaveBeenCalled();
  });

  it("calls preventDefault by default", () => {
    const onTrigger = vi.fn();
    render(<TestShortcut keys="ctrl+k" onTrigger={onTrigger} />);

    const event = new KeyboardEvent("keydown", { key: "k", ctrlKey: true, cancelable: true });
    const preventDefault = vi.spyOn(event, "preventDefault");
    window.dispatchEvent(event);

    expect(preventDefault).toHaveBeenCalledTimes(1);
  });

  it("does not call preventDefault when preventDefault is false", () => {
    const onTrigger = vi.fn();
    render(
      <TestShortcut
        keys="ctrl+k"
        onTrigger={onTrigger}
        options={{ preventDefault: false }}
      />,
    );

    const event = new KeyboardEvent("keydown", { key: "k", ctrlKey: true, cancelable: true });
    const preventDefault = vi.spyOn(event, "preventDefault");
    window.dispatchEvent(event);

    expect(preventDefault).not.toHaveBeenCalled();
  });

  it("cleans up listener on unmount", () => {
    const onTrigger = vi.fn();
    const { unmount } = render(<TestShortcut keys="ctrl+k" onTrigger={onTrigger} />);

    unmount();
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });

    expect(onTrigger).not.toHaveBeenCalled();
  });

  it("re-registers when keys change", () => {
    const onTrigger = vi.fn();
    const { rerender } = render(<TestShortcut keys="ctrl+k" onTrigger={onTrigger} />);

    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    expect(onTrigger).toHaveBeenCalledTimes(1);

    rerender(<TestShortcut keys="ctrl+j" onTrigger={onTrigger} />);
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    fireEvent.keyDown(window, { key: "j", ctrlKey: true });

    expect(onTrigger).toHaveBeenCalledTimes(2);
  });
});
