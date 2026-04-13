import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const SKILLS_DIR = join(import.meta.dirname, "../../skills");

describe("development skill surface", () => {
  it("run-tdd uses ritual config and conventional workflow", () => {
    const tdd = readFileSync(join(SKILLS_DIR, "run-tdd/SKILL.md"), "utf8");
    expect(tdd).toContain(".pi/ritual-config.json");
    expect(tdd).toContain("failing test");
    expect(tdd).toContain("Conventional Commits");
  });

  it("run-self-review uses ritual config for directives", () => {
    const review = readFileSync(join(SKILLS_DIR, "run-self-review/SKILL.md"), "utf8");
    expect(review).toContain(".pi/ritual-config.json");
    expect(review).toContain("directives.review");
  });

  it("run-arch-check validates architecture rules", () => {
    const arch = readFileSync(join(SKILLS_DIR, "run-arch-check/SKILL.md"), "utf8");
    expect(arch).toContain("architecture.rules");
    expect(arch).toContain("hard gate");
  });

  it("run-open-pr uses ritual config for integrations", () => {
    const pr = readFileSync(join(SKILLS_DIR, "run-open-pr/SKILL.md"), "utf8");
    expect(pr).toContain(".pi/ritual-config.json");
    expect(pr).toContain("githubIssues");
    expect(pr).toContain("gh pr create");
  });

  it("run-finish handles merge and cleanup", () => {
    const finish = readFileSync(join(SKILLS_DIR, "run-finish/SKILL.md"), "utf8");
    expect(finish).toContain("merge");
    expect(finish).toContain("worktree remove");
  });
});
