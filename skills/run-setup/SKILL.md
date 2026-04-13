---
name: run-setup
description: "Configure a project for pi-ritual workflow — detects tech stack, sets architecture rules, discovers versioning manifests, integration toggles, and custom directives"
model: haiku
effort: low
user-invocable: true
allowed-tools: Read, Write, Edit, Bash, Grep, Glob
---

# Project Setup

You are configuring a project for the pi-ritual workflow. This is an interactive wizard.

## Step 1: Check for existing config

```bash
test -f .pi/ritual-config.json && echo "CONFIG EXISTS" || echo "NO CONFIG"
```

If config exists, read it and ask: "Existing config found. Reconfigure from scratch or edit?"

## Step 2: Auto-detect tech stack

Scan project files:

- `package.json` exists → TypeScript/JavaScript (check for `typescript` in devDependencies)
- `bun.lockb` exists → Bun runtime
- `tsconfig.json` exists → TypeScript

Present detected values and ask for confirmation or overrides.

## Step 3: Architecture presets

Present options:

1. Layered — Classic layered architecture
2. Hexagonal — Ports and adapters
3. Vertical Slices — Feature-based modules
4. Custom — Define your own rules
5. None — Skip architecture rules

Expand preset into flat rules and show for confirmation.

## Step 4: Integration toggles

Ask y/n for each:

- CodeRabbit PR reviews
- Linear issue tracking
- GitHub Issues
- Auto-docs
- Context7 library docs

## Step 5: Custom directives

Collect directives by group:
- Implementation (for run-tdd)
- Review (for run-self-review)
- Documentation (for run-sync-docs, run-spec)
- Delivery (for run-open-pr, run-finish)
- Triage (for run-triage)

## Step 6: Install agents

Call the agent installer to copy orchestrator templates to `.pi/agents/`:

```typescript
import { installAgents } from "../src/setup/install-agents";
await installAgents(process.cwd());
```

## Step 7: Write config

Write `.pi/ritual-config.json`:

```json
{
  "stack": {
    "language": "TypeScript",
    "runtime": "Bun",
    "packageManager": "bun",
    "test": "bun test"
  },
  "sourceRoot": "src",
  "integrations": {
    "githubIssues": true,
    "coderabbit": false,
    "linear": false,
    "context7": false,
    "autoDocs": true
  },
  "architecture": {
    "rules": ["No cross-feature imports"]
  },
  "versioning": [],
  "directives": {
    "implementation": [],
    "review": [],
    "documentation": [],
    "delivery": [],
    "triage": []
  }
}
```

Confirm: "Config written to `.pi/ritual-config.json`. Agents installed to `.pi/agents/`."
