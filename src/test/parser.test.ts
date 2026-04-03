import { describe, expect, it } from "vitest";
import { parseShortcut } from "../lib/parser";

describe("parseShortcut", () => {
  it("parses basic combos", () => {
    expect(parseShortcut("ctrl+k")).toEqual({
      ctrl: true,
      shift: false,
      alt: false,
      meta: false,
      key: "k",
    });

    expect(parseShortcut("ctrl+shift+z")).toEqual({
      ctrl: true,
      shift: true,
      alt: false,
      meta: false,
      key: "z",
    });
  });

  it("handles aliases", () => {
    expect(parseShortcut("cmd+k")).toEqual({
      ctrl: false,
      shift: false,
      alt: false,
      meta: true,
      key: "k",
    });

    expect(parseShortcut("command+k")).toEqual({
      ctrl: false,
      shift: false,
      alt: false,
      meta: true,
      key: "k",
    });
  });

  it("is case-insensitive", () => {
    expect(parseShortcut("Ctrl+K")).toEqual({
      ctrl: true,
      shift: false,
      alt: false,
      meta: false,
      key: "k",
    });
  });

  it("throws on empty input", () => {
    expect(() => parseShortcut(" ")).toThrowError("Shortcut string cannot be empty");
  });

  it("throws on modifier-only string", () => {
    expect(() => parseShortcut("ctrl+shift")).toThrowError(
      "No key specified in shortcut: ctrl+shift",
    );
  });

  it("supports single key", () => {
    expect(parseShortcut("escape")).toEqual({
      ctrl: false,
      shift: false,
      alt: false,
      meta: false,
      key: "escape",
    });
  });
});
