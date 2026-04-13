import { describe, expect, it } from "bun:test";

describe("extension smoke", () => {
  it("policy types are importable", async () => {
    const { evaluateToolCall } = await import("../../src/policy/evaluate-tool-call");
    expect(typeof evaluateToolCall).toBe("function");
  });

  it("session state helpers are importable", async () => {
    const { createSessionState } = await import("../../src/extension/session-state");
    expect(typeof createSessionState).toBe("function");
  });
});
