import { describe, expect, it } from "bun:test";
import { parseRitualConfig } from "../../src/config/ritual-config";

describe("parseRitualConfig", () => {
  it("fills integration defaults and preserves configured directives", () => {
    const config = parseRitualConfig({
      stack: { language: "ts", runtime: "node", packageManager: "bun", test: "bun test" },
      sourceRoot: "src"
    });

    expect(config.integrations.githubIssues).toBe(true);
    expect(config.integrations.autoDocs).toBe(true);
    expect(config.integrations.context7).toBe(false);
    expect(config.directives.implementation).toEqual([]);
    expect(config.directives.review).toEqual([]);
  });

  it("preserves user-provided integration overrides", () => {
    const config = parseRitualConfig({
      stack: { language: "ts", runtime: "node", packageManager: "bun", test: "bun test" },
      integrations: { context7: true, githubIssues: false }
    });

    expect(config.integrations.context7).toBe(true);
    expect(config.integrations.githubIssues).toBe(false);
    expect(config.integrations.autoDocs).toBe(true);
  });

  it("provides default empty arrays for all directive groups", () => {
    const config = parseRitualConfig({
      stack: { language: "ts", runtime: "node", packageManager: "bun", test: "bun test" }
    });

    expect(config.directives.implementation).toEqual([]);
    expect(config.directives.review).toEqual([]);
    expect(config.directives.documentation).toEqual([]);
    expect(config.directives.delivery).toEqual([]);
    expect(config.directives.triage).toEqual([]);
  });

  it("preserves user-provided directive strings", () => {
    const config = parseRitualConfig({
      stack: { language: "ts", runtime: "node", packageManager: "bun", test: "bun test" },
      directives: {
        implementation: ["Prefer small commits"],
        review: ["Check for debug code"]
      }
    });

    expect(config.directives.implementation).toEqual(["Prefer small commits"]);
    expect(config.directives.review).toEqual(["Check for debug code"]);
    expect(config.directives.documentation).toEqual([]);
  });

  it("provides default empty architecture rules", () => {
    const config = parseRitualConfig({
      stack: { language: "ts", runtime: "node", packageManager: "bun", test: "bun test" }
    });

    expect(config.architecture.rules).toEqual([]);
  });

  it("preserves user-provided architecture rules", () => {
    const config = parseRitualConfig({
      stack: { language: "ts", runtime: "node", packageManager: "bun", test: "bun test" },
      architecture: { rules: ["No cross-feature imports", "Domain layer must not import infrastructure"] }
    });

    expect(config.architecture.rules).toEqual(["No cross-feature imports", "Domain layer must not import infrastructure"]);
  });

  it("provides default empty versioning array", () => {
    const config = parseRitualConfig({
      stack: { language: "ts", runtime: "node", packageManager: "bun", test: "bun test" }
    });

    expect(config.versioning).toEqual([]);
  });

  it("defaults sourceRoot to 'src'", () => {
    const config = parseRitualConfig({
      stack: { language: "ts", runtime: "node", packageManager: "bun", test: "bun test" }
    });

    expect(config.sourceRoot).toBe("src");
  });

  it("preserves user-provided sourceRoot", () => {
    const config = parseRitualConfig({
      stack: { language: "ts", runtime: "node", packageManager: "bun", test: "bun test" },
      sourceRoot: "lib"
    });

    expect(config.sourceRoot).toBe("lib");
  });
});
