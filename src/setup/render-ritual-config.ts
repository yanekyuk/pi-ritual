import type { RitualConfig } from "../config/ritual-config.js";

export interface StackDetection {
  language: string;
  runtime: string;
  packageManager: string;
  test: string;
  lint?: string;
  format?: string;
  typecheck?: string;
}

export function detectStack(projectRoot: string): StackDetection {
  const fs = require("node:fs");
  const path = require("node:path");
  
  const packageJsonPath = path.join(projectRoot, "package.json");
  const hasPackageJson = fs.existsSync(packageJsonPath);
  
  if (hasPackageJson) {
    const pkg = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
    
    const hasTypeScript = fs.existsSync(path.join(projectRoot, "tsconfig.json"));
    const hasBun = fs.existsSync(path.join(projectRoot, "bun.lockb"));
    
    if (hasBun) {
      return {
        language: hasTypeScript ? "TypeScript" : "JavaScript",
        runtime: "Bun",
        packageManager: "bun",
        test: pkg.scripts?.test || "bun test",
        lint: pkg.scripts?.lint,
        format: pkg.scripts?.format,
        typecheck: hasTypeScript ? "tsc --noEmit" : undefined,
      };
    }
    
    return {
      language: hasTypeScript ? "TypeScript" : "JavaScript",
      runtime: "Node",
      packageManager: "npm",
      test: pkg.scripts?.test || "npm test",
      lint: pkg.scripts?.lint,
      format: pkg.scripts?.format,
      typecheck: hasTypeScript ? "tsc --noEmit" : undefined,
    };
  }
  
  return {
    language: "Unknown",
    runtime: "Unknown",
    packageManager: "unknown",
    test: "echo 'No test command detected'",
  };
}

export function renderRitualConfig(partial: {
  stack: StackDetection;
  sourceRoot?: string;
  integrations?: Partial<RitualConfig["integrations"]>;
  directives?: Partial<RitualConfig["directives"]>;
}): string {
  const config: RitualConfig = {
    stack: partial.stack,
    sourceRoot: partial.sourceRoot || "src",
    integrations: {
      githubIssues: partial.integrations?.githubIssues ?? true,
      coderabbit: partial.integrations?.coderabbit ?? false,
      linear: partial.integrations?.linear ?? false,
      context7: partial.integrations?.context7 ?? false,
      autoDocs: partial.integrations?.autoDocs ?? true,
    },
    architecture: { rules: [] },
    versioning: [],
    directives: {
      implementation: partial.directives?.implementation || [],
      review: partial.directives?.review || [],
      documentation: partial.directives?.documentation || [],
      delivery: partial.directives?.delivery || [],
      triage: partial.directives?.triage || [],
    },
  };

  return JSON.stringify(config, null, 2);
}
