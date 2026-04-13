import type { PolicyContext } from "../policy/policy-types.js";

export interface SessionState {
  inWorktree: boolean;
  sawFailingTest: boolean;
  hasHandoff: boolean;
  baseBranch?: string;
  lastTestCommand?: string;
}

export function createSessionState(): SessionState {
  return {
    inWorktree: false,
    sawFailingTest: false,
    hasHandoff: false,
  };
}

export function recordTestFailure(state: SessionState, command: string): void {
  state.sawFailingTest = true;
  state.lastTestCommand = command;
}

export function recordTestSuccess(state: SessionState): void {
  state.sawFailingTest = false;
}

export function recordWorktreeContext(
  state: SessionState,
  cwd: string,
  gitConfig: { isWorktree: boolean; hasHandoff: boolean; baseBranch?: string }
): void {
  state.inWorktree = gitConfig.isWorktree;
  state.hasHandoff = gitConfig.hasHandoff;
  state.baseBranch = gitConfig.baseBranch;
}

export function toPolicyContext(state: SessionState): PolicyContext {
  return {
    inWorktree: state.inWorktree,
    sawFailingTest: state.sawFailingTest,
    hasHandoff: state.hasHandoff,
    baseBranch: state.baseBranch,
  };
}
