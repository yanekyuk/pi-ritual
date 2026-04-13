---
name: run-sync-docs
description: "Detect implicit knowledge in diffs, update docs, run clash-check"
model: sonnet
effort: medium
user-invocable: false
allowed-tools: Read, Write, Edit, Bash, Grep, Glob, Agent
---

# Sync Docs

You are syncing documentation after changes.

## Prerequisites

Read `.pi/ritual-config.json`:
- `integrations.autoDocs` — gate this step
- `directives.documentation` — guidance

If `autoDocs` is false, skip with: "Skipping sync-docs — autoDocs disabled."

## Step 1: Review diff

```bash
git diff main...HEAD
```

## Step 2: Detect implicit knowledge

Look for:
- New domain rules not in `docs/domain/`
- New patterns not in `docs/decisions/`
- Spec gaps

## Step 3: Create or update docs

Update files as needed:
- `docs/domain/<rule>.md` — new invariants
- `docs/decisions/<choice>.md` — new patterns
- `docs/specs/<feature>.md` — spec updates

## Step 4: Run clash-check

Dispatch `/run-clash-check` on modified tiers.

## Step 5: Report

List created/updated docs and any clash warnings.

## Step 6: Commit

```bash
git add <doc-files>
git commit -m "docs: sync knowledge docs"
```
