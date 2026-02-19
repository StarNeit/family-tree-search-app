import { describe, it, expect } from "vitest";
import { formatDate } from "./formatDate";

describe("formatDate", () => {
  it("returns em dash when given null", () => {
    expect(formatDate(null)).toBe("—");
  });

  it("returns em dash when given empty string", () => {
    expect(formatDate("")).toBe("—");
  });

  it("formats valid ISO date string", () => {
    const result = formatDate("2024-01-15");
    expect(result).toMatch(/\d/);
    expect(result).not.toBe("—");
  });

  it("returns original string when date is invalid", () => {
    expect(formatDate("not-a-date")).toBe("not-a-date");
  });
});
