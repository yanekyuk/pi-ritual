---
name: run-arch-check
description: "Validate architecture rules against diff — hard gate before PR"
model: sonnet
effort: medium
user-invocable: false
allowed-tools: Read, Bash, Grep, Glob
---

# Arch Check

You are validating that changes follow the project's architecture rules.

## Prerequisites

Read `.pi/ritual-config.json`:
- `architecture.rules` — list of rules to enforce

If no rules configured, this step passes automatically.

## Step 1: Get the diff

```bash
BASE=$(git symbolic-ref refs/remotes/origin/HEAD 2>/dev/null | sed 's@^refs/remotes/origin/@@' || echo "main")
git diff $BASE...HEAD --name-only
```

## Step 2: Check each rule

For each rule in `architecture.rules`, verify the diff does not violate it.

Common rule types:
- **Import restrictions** — grep for forbidden imports
- **Layer boundaries** — check file paths match layer rules
- **Naming conventions** — verify file/function names

## Step 3: Report

If no violations: "Arch check passed."

If violations found:
- List each with file and rule violated
- Attempt to fix (max 3 iterations)
- Re-run check after fixes

Exhausted → proceed to draft PR with `[WIP]` and violation report in PR body
