export type PolicyLevel = "allow" | "hard-block" | "confirmable" | "informational";

export interface PolicyDecision {
  level: PolicyLevel;
  reason?: string;
}

export interface PolicyContext {
  inWorktree: boolean;
  sawFailingTest: boolean;
  hasHandoff: boolean;
  baseBranch?: string;
}

export interface ToolCallInfo {
  toolName: string;
  input: Record<string, any>;
}
