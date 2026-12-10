import { describe, it, expect } from "vitest";
import { formatRuntime } from "./formatRuntime";

describe("formatRuntime", () => {
  it("shows hours and minutes", () => {
    expect(formatRuntime(139)).toBe("2h 19m");
  });

  it("shows only minutes when it is less than an hour", () => {
    expect(formatRuntime(45)).toBe("45m");
  });

  it("shows only hours when there are no extra minutes", () => {
    expect(formatRuntime(120)).toBe("2h");
  });

  it("returns null when the length is 0", () => {
    expect(formatRuntime(0)).toBeNull();
  });

  it("returns null when the length is missing", () => {
    expect(formatRuntime(null)).toBeNull();
  });
});
