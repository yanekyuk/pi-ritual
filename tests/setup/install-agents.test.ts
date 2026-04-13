import { describe, expect, it } from "bun:test";
import { mkdtempSync, readFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { installAgents } from "../../src/setup/install-agents";

describe("installAgents", () => {
  it("creates .pi/agents/ directory", async () => {
    const root = mkdtempSync(join(tmpdir(), "ritual-agents-"));
    await installAgents(root);

    expect(existsSync(join(root, ".pi/agents"))).toBe(true);
  });

  it("installs all four orchestrator agents", async () => {
    const root = mkdtempSync(join(tmpdir(), "ritual-agents-"));
    await installAgents(root);

    expect(existsSync(join(root, ".pi/agents/feat-orchestrator.md"))).toBe(true);
    expect(existsSync(join(root, ".pi/agents/fix-orchestrator.md"))).toBe(true);
    expect(existsSync(join(root, ".pi/agents/refactor-orchestrator.md"))).toBe(true);
    expect(existsSync(join(root, ".pi/agents/docs-orchestrator.md"))).toBe(true);
  });

  it("feat-orchestrator contains expected content", async () => {
    const root = mkdtempSync(join(tmpdir(), "ritual-agents-"));
    await installAgents(root);

    const content = readFileSync(join(root, ".pi/agents/feat-orchestrator.md"), "utf8");
    expect(content).toContain("Feature Orchestrator");
    expect(content).toContain("ritual-config.json");
  });

  it("returns list of installed files", async () => {
    const root = mkdtempSync(join(tmpdir(), "ritual-agents-"));
    const installed = await installAgents(root);

    expect(installed).toHaveLength(4);
    expect(installed.some(p => p.includes("feat-orchestrator.md"))).toBe(true);
    expect(installed.some(p => p.includes("fix-orchestrator.md"))).toBe(true);
  });
});
