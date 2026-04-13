import { describe, expect, it } from "bun:test";
import { evaluateToolCall } from "../../src/policy/evaluate-tool-call";
import type { PolicyContext, ToolCallInfo } from "../../src/policy/policy-types";

describe("evaluateToolCall", () => {
  const baseContext: PolicyContext = {
    inWorktree: true,
    sawFailingTest: true,
    hasHandoff: true,
    baseBranch: "main"
  };

  describe("hard-block rules", () => {
    it("blocks staging sensitive files (.env)", () => {
      const decision = evaluateToolCall({
        toolName: "bash",
        input: { command: "git add .env" }
      }, baseContext);

      expect(decision.level).toBe("hard-block");
      expect(decision.reason).toMatch(/sensitive/i);
    });

    it("blocks staging .env files anywhere in path", () => {
      const decision = evaluateToolCall({
        toolName: "bash",
        input: { command: "git add config/.env.local" }
      }, baseContext);

      expect(decision.level).toBe("hard-block");
    });

    it("blocks staging .pem files", () => {
      const decision = evaluateToolCall({
        toolName: "bash",
        input: { command: "git add key.pem" }
      }, baseContext);

      expect(decision.level).toBe("hard-block");
    });

    it("blocks staging .key files", () => {
      const decision = evaluateToolCall({
        toolName: "bash",
        input: { command: "git add private.key" }
      }, baseContext);

      expect(decision.level).toBe("hard-block");
    });

    it("blocks credentials files", () => {
      const decision = evaluateToolCall({
        toolName: "bash",
        input: { command: "git add credentials.json" }
      }, baseContext);

      expect(decision.level).toBe("hard-block");
    });

    it("allows staging non-sensitive files", () => {
      const decision = evaluateToolCall({
        toolName: "bash",
        input: { command: "git add src/app.ts" }
      }, baseContext);

      expect(decision.level).toBe("allow");
    });

    it("blocks worktree boundary violation (cd to main from worktree)", () => {
      const decision = evaluateToolCall({
        toolName: "bash",
        input: { command: "cd .." }
      }, { ...baseContext, inWorktree: true });

      expect(decision.level).toBe("hard-block");
      expect(decision.reason).toContain("worktree");
    });

    it("allows cd when not in worktree", () => {
      const decision = evaluateToolCall({
        toolName: "bash",
        input: { command: "cd .." }
      }, { ...baseContext, inWorktree: false });

      expect(decision.level).toBe("allow");
    });
  });

  describe("confirmable rules", () => {
    it("flags implementation edit without failing test", () => {
      const decision = evaluateToolCall({
        toolName: "edit",
        input: { path: "src/app.ts" }
      }, { ...baseContext, sawFailingTest: false });

      expect(decision.level).toBe("confirmable");
      expect(decision.reason).toContain("test");
    });

    it("allows edit after failing test observed", () => {
      const decision = evaluateToolCall({
        toolName: "edit",
        input: { path: "src/app.ts" }
      }, { ...baseContext, sawFailingTest: true });

      expect(decision.level).toBe("allow");
    });

    it("flags write to implementation file without failing test", () => {
      const decision = evaluateToolCall({
        toolName: "write",
        input: { path: "src/new.ts" }
      }, { ...baseContext, sawFailingTest: false });

      expect(decision.level).toBe("confirmable");
    });

    it("allows write to test files without prior failing test", () => {
      const decision = evaluateToolCall({
        toolName: "write",
        input: { path: "tests/app.test.ts" }
      }, { ...baseContext, sawFailingTest: false });

      expect(decision.level).toBe("allow");
    });
  });

  describe("test detection", () => {
    it("detects failing test output in bash result", () => {
      const decision = evaluateToolCall({
        toolName: "bash",
        input: { command: "bun test" }
      }, baseContext);

      expect(decision.level).toBe("allow");
    });
  });

  describe("informational rules", () => {
    it("flags unconventional commit message", () => {
      const decision = evaluateToolCall({
        toolName: "bash",
        input: { command: "git commit -m 'wip'" }
      }, baseContext);

      expect(decision.level).toBe("informational");
    });

    it("allows conventional commit", () => {
      const decision = evaluateToolCall({
        toolName: "bash",
        input: { command: "git commit -m 'feat: add auth'" }
      }, baseContext);

      expect(decision.level).toBe("allow");
    });
  });
});
