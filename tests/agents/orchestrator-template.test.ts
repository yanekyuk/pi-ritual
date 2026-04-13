import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const TEMPLATES_DIR = join(import.meta.dirname, "../../templates/agents");

describe("orchestrator templates", () => {
  it("feat-orchestrator contains ritual config and subordinate skills", () => {
    const feat = readFileSync(join(TEMPLATES_DIR, "feat-orchestrator.md"), "utf8");
    expect(feat).toContain("ritual-config.json");
    expect(feat).toContain("run-tdd");
    expect(feat).toContain("run-open-pr");
    expect(feat).toContain("Feature Orchestrator");
  });

  it("fix-orchestrator contains investigation and reproduce steps", () => {
    const fix = readFileSync(join(TEMPLATES_DIR, "fix-orchestrator.md"), "utf8");
    expect(fix).toContain("Investigate");
    expect(fix).toContain("TDD reproduce");
    expect(fix).toContain("ritual-config.json");
  });

  it("refactor-orchestrator contains test guard", () => {
    const refactor = readFileSync(join(TEMPLATES_DIR, "refactor-orchestrator.md"), "utf8");
    expect(refactor).toContain("Test guard");
    expect(refactor).toContain("NO new tests");
    expect(refactor).toContain("Incremental refactor");
  });

  it("docs-orchestrator contains clash-check", () => {
    const docs = readFileSync(join(TEMPLATES_DIR, "docs-orchestrator.md"), "utf8");
    expect(docs).toContain("run-clash-check");
    expect(docs).toContain("NO TDD cycle");
  });

  it("all templates have frontmatter with name and description", () => {
    const names = ["feat-orchestrator", "fix-orchestrator", "refactor-orchestrator", "docs-orchestrator"];
    
    for (const name of names) {
      const content = readFileSync(join(TEMPLATES_DIR, `${name}.md`), "utf8");
      expect(content).toMatch(/^---\n/);
      expect(content).toContain("name:");
      expect(content).toContain("description:");
    }
  });
});
