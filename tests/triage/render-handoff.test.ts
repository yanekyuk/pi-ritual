import { describe, expect, it } from "bun:test";
import { renderHandoff, generateBranchName } from "../../src/triage/render-handoff";

describe("renderHandoff", () => {
  it("includes base branch and scope sections", () => {
    const text = renderHandoff({
      trigger: "Add policy engine",
      type: "feat",
      branch: "feat/policy-engine",
      baseBranch: "main",
      created: "2026-04-13",
      relatedFiles: ["src/policy/evaluate-tool-call.ts"],
      relevantDocs: ["docs/specs/work-lifecycle.md"],
      relatedIssues: [],
      scope: "Build the mixed enforcement policy engine"
    });

    expect(text).toContain("base-branch: main");
    expect(text).toContain("## Scope");
    expect(text).toContain("type: feat");
  });

  it("includes linear issue when provided", () => {
    const text = renderHandoff({
      trigger: "Fix auth bug",
      type: "fix",
      branch: "fix/auth-bug",
      baseBranch: "main",
      created: "2026-04-13",
      relatedFiles: [],
      relevantDocs: [],
      relatedIssues: [],
      scope: "Fix session handling",
      linearIssue: "ENG-123"
    });

    expect(text).toContain("linear-issue: ENG-123");
  });

  it("shows placeholder when no files discovered", () => {
    const text = renderHandoff({
      trigger: "Test",
      type: "feat",
      branch: "feat/test",
      baseBranch: "main",
      created: "2026-04-13",
      relatedFiles: [],
      relevantDocs: [],
      relatedIssues: [],
      scope: "Test scope"
    });

    expect(text).toContain("None discovered yet.");
  });
});

describe("generateBranchName", () => {
  it("generates kebab-case branch name", () => {
    const name = generateBranchName("feat", "Add new policy engine");
    expect(name).toBe("feat/add-new-policy-engine");
  });

  it("limits to 4 words", () => {
    const name = generateBranchName("fix", "This is a very long description");
    expect(name).toBe("fix/this-is-a-very");
  });

  it("removes special characters", () => {
    const name = generateBranchName("refactor", "Update auth (JWT) handling!");
    expect(name).toBe("refactor/update-auth-jwt-handling");
  });
});
