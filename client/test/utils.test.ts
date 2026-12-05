import { describe, it, expect } from "vitest";
import { cn } from "../lib/utils";

// This test suite verifies the functionality of the frontend utility function `cn`, which merges class names, handles conditional and falsy values, resolves conflicting Tailwind utility classes, and supports arrays and object notation for class names.
describe("Frontend Utils - cn (Classnames Merger)", () => {
  it("should merge simple class strings", () => {
    expect(cn("px-2", "py-1")).toBe("px-2 py-1");
  });

  it("should handle conditional and falsy values correctly", () => {
    expect(cn("base-class", false && "hidden", null, undefined, true && "active")).toBe(
      "base-class active"
    );
  });

  it("should resolve conflicting Tailwind utility classes in favor of later ones", () => {
    expect(cn("px-2", "px-4")).toBe("px-4");
    expect(cn("text-red-500", "text-blue-500")).toBe("text-blue-500");
  });

  it("should handle arrays and object notation", () => {
    expect(cn(["btn", "btn-primary"], { "is-active": true, "is-disabled": false })).toBe(
      "btn btn-primary is-active"
    );
  });
});
