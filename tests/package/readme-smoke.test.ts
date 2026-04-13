import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const README_PATH = join(import.meta.dirname, "../../README.md");

describe("README", () => {
  const readme = readFileSync(README_PATH, "utf8");

  it("mentions pi-ritual", () => {
    expect(readme).toContain("pi-ritual");
  });

  it("describes command surface", () => {
    expect(readme).toContain("/run-setup");
    expect(readme).toContain("/run-triage");
    expect(readme).toContain("/run-start");
  });

  it("mentions ritual config", () => {
    expect(readme).toContain(".pi/ritual-config.json");
  });

  it("describes package structure", () => {
    expect(readme).toContain("extensions/");
    expect(readme).toContain("skills/");
  });

  it("mentions bun", () => {
    expect(readme).toMatch(/bun/i);
  });
});
