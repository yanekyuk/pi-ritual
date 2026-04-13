import type { ExtensionAPI, ExtensionContext } from "@mariozechner/pi-coding-agent";
import { evaluateToolCall, hasFailingTestOutput, isTestCommand } from "../../src/policy/evaluate-tool-call.js";
import { createSessionState, recordTestFailure, recordTestSuccess, toPolicyContext } from "../../src/extension/session-state.js";

export default function (pi: ExtensionAPI) {
  const state = createSessionState();

  pi.on("session_start", async (_event, ctx) => {
    const cwd = ctx.cwd;
    const isWorktree = await checkIsWorktree(cwd);
    const hasHandoff = await checkHasHandoff(cwd);
    
    state.inWorktree = isWorktree;
    state.hasHandoff = hasHandoff;
  });

  pi.on("tool_call", async (event, ctx) => {
    const policyCtx = toPolicyContext(state);
    const decision = evaluateToolCall(
      { toolName: event.toolName, input: event.input },
      policyCtx
    );

    if (decision.level === "hard-block") {
      return { block: true, reason: decision.reason };
    }

    if (decision.level === "confirmable") {
      const ok = await ctx.ui.confirm("pi-ritual policy", decision.reason || "Confirm this action?");
      if (!ok) {
        return { block: true, reason: "User declined confirmation" };
      }
    }

    if (decision.level === "informational") {
      ctx.ui.notify(decision.reason || "Policy note", "warning");
    }
  });

  pi.on("tool_result", async (event) => {
    if (event.toolName === "bash" && event.input.command) {
      const cmd = event.input.command;
      const output = Array.isArray(event.content) 
        ? event.content.map(c => c.type === "text" ? c.text : "").join("")
        : String(event.content);

      if (isTestCommand(cmd)) {
        if (hasFailingTestOutput(output)) {
          recordTestFailure(state, cmd);
        } else {
          recordTestSuccess(state);
        }
      }
    }
  });

  pi.registerCommand("ritual-status", {
    description: "Show pi-ritual session state",
    handler: async (_args, ctx) => {
      ctx.ui.notify(
        `Worktree: ${state.inWorktree}, Failing test: ${state.sawFailingTest}, Handoff: ${state.hasHandoff}`,
        "info"
      );
    },
  });
}

async function checkIsWorktree(cwd: string): Promise<boolean> {
  try {
    const stat = await import("node:fs").then(fs => fs.stat(join(cwd, ".git")));
    return !stat.isDirectory();
  } catch {
    return false;
  }
}

async function checkHasHandoff(cwd: string): Promise<boolean> {
  try {
    await import("node:fs").then(fs => fs.access(join(cwd, ".claude/handoff.md")));
    return true;
  } catch {
    return false;
  }
}

function join(...parts: string[]): string {
  return parts.join("/").replace(/\/+/g, "/");
}
