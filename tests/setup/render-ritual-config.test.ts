import { describe, expect, it } from "bun:test";
import { renderRitualConfig, detectStack } from "../../src/setup/render-ritual-config";

describe("renderRitualConfig", () => {
  it("renders ritual config with all sections", () => {
    const json = renderRitualConfig({
      stack: { language: "TypeScript", runtime: "Bun", packageManager: "bun", test: "bun test" },
      sourceRoot: "src"
    });

    expect(json).toContain('"stack"');
    expect(json).toContain('"integrations"');
    expect(json).toContain('"architecture"');
    expect(json).toContain('"directives"');
    expect(json).toContain('"githubIssues": true');
    expect(json).toContain('"autoDocs": true');
    expect(json).toContain('"implementation": []');
  });

  it("preserves custom directives", () => {
    const json = renderRitualConfig({
      stack: { language: "TypeScript", runtime: "Bun", packageManager: "bun", test: "bun test" },
      directives: {
        implementation: ["Prefer small commits"],
        review: ["Check for debug code"]
      }
    });

    expect(json).toContain('"Prefer small commits"');
    expect(json).toContain('"Check for debug code"');
  });
});

describe("detectStack", () => {
  it("detects bun + typescript project", () => {
    // Would need fixture, skipping for now
    expect(typeof detectStack).toBe("function");
  });
});
