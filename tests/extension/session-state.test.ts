import { describe, expect, it } from "bun:test";
import { createSessionState, recordTestFailure, recordTestSuccess, recordWorktreeContext, toPolicyContext } from "../../src/extension/session-state";

describe("session-state", () => {
  it("creates initial state with defaults", () => {
    const state = createSessionState();
    expect(state.inWorktree).toBe(false);
    expect(state.sawFailingTest).toBe(false);
    expect(state.hasHandoff).toBe(false);
  });

  it("records failing test observation", () => {
    const state = createSessionState();
    recordTestFailure(state, "bun test");
    expect(state.sawFailingTest).toBe(true);
    expect(state.lastTestCommand).toBe("bun test");
  });

  it("resets failing test on success", () => {
    const state = createSessionState();
    recordTestFailure(state, "bun test");
    recordTestSuccess(state);
    expect(state.sawFailingTest).toBe(false);
  });

  it("records worktree context", () => {
    const state = createSessionState();
    recordWorktreeContext(state, "/project/.worktrees/feat-x", {
      isWorktree: true,
      hasHandoff: true,
      baseBranch: "main"
    });
    expect(state.inWorktree).toBe(true);
    expect(state.hasHandoff).toBe(true);
    expect(state.baseBranch).toBe("main");
  });

  it("converts to policy context", () => {
    const state = createSessionState();
    recordWorktreeContext(state, "/project", {
      isWorktree: true,
      hasHandoff: true,
      baseBranch: "develop"
    });
    recordTestFailure(state, "bun test");

    const policyCtx = toPolicyContext(state);
    expect(policyCtx.inWorktree).toBe(true);
    expect(policyCtx.sawFailingTest).toBe(true);
    expect(policyCtx.hasHandoff).toBe(true);
    expect(policyCtx.baseBranch).toBe("develop");
  });
});
