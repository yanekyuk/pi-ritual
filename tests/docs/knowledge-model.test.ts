import { describe, expect, it } from "bun:test";
import { cascadeTargets, tierDirectory, renderDocumentFrontmatter, detectClashes, renderClashReport } from "../../src/docs/knowledge-model";

describe("cascadeTargets", () => {
  it("cascades domain changes to decisions and specs", () => {
    expect(cascadeTargets("domain")).toEqual(["decision", "spec"]);
  });

  it("cascades decision changes to specs only", () => {
    expect(cascadeTargets("decision")).toEqual(["spec"]);
  });

  it("does not cascade spec changes", () => {
    expect(cascadeTargets("spec")).toEqual([]);
  });
});

describe("tierDirectory", () => {
  it("returns correct paths", () => {
    expect(tierDirectory("domain")).toBe("docs/domain");
    expect(tierDirectory("decision")).toBe("docs/decisions");
    expect(tierDirectory("spec")).toBe("docs/specs");
  });
});

describe("renderDocumentFrontmatter", () => {
  it("renders valid yaml frontmatter", () => {
    const yaml = renderDocumentFrontmatter({
      title: "Test Doc",
      type: "spec",
      tags: ["auth", "api"],
      created: "2026-04-13",
      updated: "2026-04-13"
    });

    expect(yaml).toContain('title: "Test Doc"');
    expect(yaml).toContain("type: spec");
    expect(yaml).toContain('tags: ["auth", "api"]');
  });
});

describe("renderClashReport", () => {
  it("reports no clashes when empty", () => {
    expect(renderClashReport([])).toBe("No clashes detected.");
  });

  it("lists clashes when present", () => {
    const report = renderClashReport([{
      type: "alignment-violation",
      tier: "domain",
      document: "Auth Rules",
      description: "Mismatch detected"
    }]);

    expect(report).toContain("Clash Check Warnings");
    expect(report).toContain("alignment-violation");
    expect(report).toContain("Auth Rules");
  });
});
