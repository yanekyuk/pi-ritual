import { describe, expect, it } from "bun:test";
import pkg from "../../package.json";

describe("package shape", () => {
  it("has correct name", () => {
    expect(pkg.name).toBe("pi-ritual");
  });

  it("exports pi package resources", () => {
    expect(pkg.pi.extensions).toEqual(["./extensions"]);
    expect(pkg.pi.skills).toEqual(["./skills"]);
  });

  it("has correct keywords", () => {
    expect(pkg.keywords).toContain("pi-package");
  });

  it("uses bun for testing", () => {
    expect(pkg.scripts.test).toBe("bun test");
  });

  it("declares peer dependencies for pi", () => {
    expect(pkg.peerDependencies).toHaveProperty("@mariozechner/pi-coding-agent");
    expect(pkg.peerDependencies).toHaveProperty("@mariozechner/pi-ai");
    expect(pkg.peerDependencies).toHaveProperty("@mariozechner/pi-tui");
  });
});
