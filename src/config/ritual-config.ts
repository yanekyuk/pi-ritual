export interface RitualStack {
  language: string;
  runtime: string;
  packageManager: string;
  test: string;
  lint?: string;
  format?: string;
  typecheck?: string;
}

export interface RitualIntegrations {
  githubIssues: boolean;
  coderabbit: boolean;
  linear: boolean;
  context7: boolean;
  autoDocs: boolean;
}

export interface RitualArchitecture {
  rules: string[];
}

export interface RitualDirectives {
  implementation: string[];
  review: string[];
  documentation: string[];
  delivery: string[];
  triage: string[];
}

export interface RitualConfig {
  stack: RitualStack;
  sourceRoot: string;
  integrations: RitualIntegrations;
  architecture: RitualArchitecture;
  versioning: string[];
  directives: RitualDirectives;
}

export function parseRitualConfig(raw: any): RitualConfig {
  const integrations: RitualIntegrations = {
    githubIssues: true,
    coderabbit: false,
    linear: false,
    context7: false,
    autoDocs: true,
    ...(raw.integrations ?? {}),
  };

  return {
    stack: raw.stack,
    sourceRoot: raw.sourceRoot ?? "src",
    integrations,
    architecture: { rules: raw.architecture?.rules ?? [] },
    versioning: raw.versioning ?? [],
    directives: {
      implementation: raw.directives?.implementation ?? [],
      review: raw.directives?.review ?? [],
      documentation: raw.directives?.documentation ?? [],
      delivery: raw.directives?.delivery ?? [],
      triage: raw.directives?.triage ?? [],
    },
  };
}
