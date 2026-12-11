import { describe, expect, it } from "vitest";
import { formatCurrency } from "./dashboard.js";

describe("formatCurrency", () => {
  it("formats fictional USD values with two decimal places", () => {
    expect(formatCurrency(1234.5)).toBe("$1,234.50");
  });

  it("supports a configured currency code", () => {
    expect(formatCurrency(10, "EUR")).toContain("10.00");
  });
});
