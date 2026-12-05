import { describe, it, expect } from "vitest";
import { displayFileTree } from "../src/config/agent.config.ts";

describe("Agent Config - displayFileTree", () => {
  it("should format single-level files correctly", () => {
    const files = [
      { path: "index.js", content: "console.log('hi');" },
      { path: "README.md", content: "# Title" },
    ];

    const tree = displayFileTree("my-app", files);

    expect(tree).toContain("my-app/");
    expect(tree).toContain("index.js");
    expect(tree).toContain("README.md");
  });

  it("should format nested folder structures correctly", () => {
    const files = [
      { path: "src/index.ts", content: "export {}" },
      { path: "src/utils/math.ts", content: "export const add = () => {}" },
      { path: "package.json", content: "{}" },
    ];

    const tree = displayFileTree("nested-project", files);

    expect(tree).toContain("nested-project/");
    expect(tree).toContain("src");
    expect(tree).toContain("utils");
    expect(tree).toContain("math.ts");
    expect(tree).toContain("package.json");
  });

  it("should handle empty file lists gracefully", () => {
    const tree = displayFileTree("empty-app", []);
    expect(tree).toBe("empty-app/\n");
  });
});
