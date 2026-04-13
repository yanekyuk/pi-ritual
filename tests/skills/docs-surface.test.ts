import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const SKILLS_DIR = join(import.meta.dirname, "../../skills");

describe("docs skill surface", () => {
  it("run-sync-docs gates on autoDocs integration", () => {
    const sync = readFileSync(join(SKILLS_DIR, "run-sync-docs/SKILL.md"), "utf8");
    expect(sync).toContain("integrations.autoDocs");
    expect(sync).toContain("run-clash-check");
  });

  it("run-spec checks upward alignment", () => {
    const spec = readFileSync(join(SKILLS_DIR, "run-spec/SKILL.md"), "utf8");
    expect(spec).toContain("docs/domain/");
    expect(spec).toContain("docs/decisions/");
    expect(spec).toContain("Acceptance Criteria");
  });

  it("run-domain-knowledge cascades to decisions and specs", () => {
    const domain = readFileSync(join(SKILLS_DIR, "run-domain-knowledge/SKILL.md"), "utf8");
    expect(domain).toContain("type: domain");
    expect(domain).toContain("docs/decisions/");
    expect(domain).toContain("docs/specs/");
  });

  it("run-design-decision cascades to specs only", () => {
    const decision = readFileSync(join(SKILLS_DIR, "run-design-decision/SKILL.md"), "utf8");
    expect(decision).toContain("type: decision");
    expect(decision).toContain("docs/specs/");
  });

  it("run-clash-check enforces depth-1 constraint", () => {
    const clash = readFileSync(join(SKILLS_DIR, "run-clash-check/SKILL.md"), "utf8");
    expect(clash).toMatch(/depth-1/i);
    expect(clash).toContain("Contradictions");
    expect(clash).toContain("Overlaps");
  });
});
