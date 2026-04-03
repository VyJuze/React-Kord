import { describe, expect, it } from "vitest";
import { matchesShortcut } from "../lib/matcher";
import { parseShortcut } from "../lib/parser";

describe("matchesShortcut", () => {
  it("returns true on exact match", () => {
    const combo = parseShortcut("ctrl+k");
    const event = new KeyboardEvent("keydown", { key: "k", ctrlKey: true });
    expect(matchesShortcut(event, combo)).toBe(true);
  });

  it("returns false if modifier differs", () => {
    const combo = parseShortcut("ctrl+k");
    const event = new KeyboardEvent("keydown", { key: "k", ctrlKey: false });
    expect(matchesShortcut(event, combo)).toBe(false);
  });

  it("returns false if key differs", () => {
    const combo = parseShortcut("ctrl+k");
    const event = new KeyboardEvent("keydown", { key: "j", ctrlKey: true });
    expect(matchesShortcut(event, combo)).toBe(false);
  });

  it("returns false for standalone modifier keys", () => {
    const combo = parseShortcut("ctrl+k");
    const event = new KeyboardEvent("keydown", { key: "Control", ctrlKey: true });
    expect(matchesShortcut(event, combo)).toBe(false);
  });

  it("handles normalized keys", () => {
    const spaceCombo = parseShortcut("space");
    const arrowCombo = parseShortcut("up");

    const spaceEvent = new KeyboardEvent("keydown", { key: " " });
    const arrowEvent = new KeyboardEvent("keydown", { key: "ArrowUp" });

    expect(matchesShortcut(spaceEvent, spaceCombo)).toBe(true);
    expect(matchesShortcut(arrowEvent, arrowCombo)).toBe(true);
  });
});
