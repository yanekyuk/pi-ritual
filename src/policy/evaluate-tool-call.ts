import type { PolicyDecision, PolicyContext, ToolCallInfo } from "./policy-types.js";

const SENSITIVE_PATTERNS = [
  /\.env/,
  /\.pem$/,
  /\.key$/,
  /credentials/,
  /secret/i,
  /token/i,
  /password/i,
];

const CONVENTIONAL_COMMIT_REGEX = /^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\(.+\))?: .+/;

export function evaluateToolCall(
  toolCall: ToolCallInfo,
  context: PolicyContext
): PolicyDecision {
  const { toolName, input } = toolCall;

  if (toolName === "bash") {
    return evaluateBashCommand(input.command || "", context);
  }

  if (toolName === "edit" || toolName === "write") {
    return evaluateFileMutation(input.path || "", context);
  }

  return { level: "allow" };
}

function evaluateBashCommand(command: string, context: PolicyContext): PolicyDecision {
  // Hard-block: sensitive file staging
  if (command.includes("git add")) {
    for (const pattern of SENSITIVE_PATTERNS) {
      if (pattern.test(command)) {
        return {
          level: "hard-block",
          reason: `Sensitive files cannot be staged: ${command}`
        };
      }
    }
  }

  // Hard-block: worktree boundary violation
  if (context.inWorktree && (command.includes("cd ..") || command.includes("cd ~"))) {
    return {
      level: "hard-block",
      reason: "Worktree boundary violation: cannot navigate outside worktree"
    };
  }

  // Informational: unconventional commit message
  if (command.includes("git commit") && command.includes("-m")) {
    const messageMatch = command.match(/-m\s+["']?([^"']+)["']?/);
    if (messageMatch) {
      const message = messageMatch[1];
      if (!CONVENTIONAL_COMMIT_REGEX.test(message)) {
        return {
          level: "informational",
          reason: `Non-conventional commit message: "${message}". Consider using format: type(scope): description`
        };
      }
    }
  }

  return { level: "allow" };
}

function evaluateFileMutation(path: string, context: PolicyContext): PolicyDecision {
  // Confirmable: implementation edits without failing test
  if (!context.sawFailingTest && !isTestFile(path)) {
    return {
      level: "confirmable",
      reason: "No failing test observed before implementation edit. Continue anyway?"
    };
  }

  return { level: "allow" };
}

function isTestFile(path: string): boolean {
  const testPatterns = [
    /\.(test|spec)\.(ts|js|tsx|jsx)$/,
    /__(tests|mocks)__/,
    /test[\-/]/i,
  ];

  return testPatterns.some(pattern => pattern.test(path));
}

export function isTestCommand(command: string): boolean {
  return /\b(test|spec)\b/.test(command) && !command.includes("git commit");
}

export function hasFailingTestOutput(output: string): boolean {
  const failurePatterns = [
    /\d+ fail/i,
    /FAIL\s+/,
    /error.*test/i,
    /assertion.*failed/i,
    /expected.*but got/i,
  ];

  return failurePatterns.some(pattern => pattern.test(output));
}
