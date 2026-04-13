---
name: run-start
description: "Begin orchestrated work — validates worktree context, reads handoff, dispatches appropriate orchestrator agent"
model: sonnet
effort: low
user-invocable: true
allowed-tools: Read, Bash, Agent
---

# Start

You are starting the orchestrated workflow.

## Step 1: Validate worktree context

Confirm you are in a worktree:

```bash
test -f .git && echo "MAIN REPO — wrong context" || echo "WORKTREE — correct"
```

If in main repo: "This skill must run from a worktree session."

## Step 2: Check for handoff

```bash
test -f .claude/handoff.md && echo "HANDOFF FOUND" || echo "HANDOFF MISSING"
```

If missing: "No handoff artifact found. Run `/run-triage` from the main repo first."

## Step 3: Read handoff

Read `.claude/handoff.md` and extract:
- `type` (feat/fix/refactor/docs)
- `branch`
- `base-branch`
- `trigger`
- `scope`

## Step 4: Load ritual config

Read `.pi/ritual-config.json` from the project root (parent directory).

## Step 5: Dispatch orchestrator

Based on `type`, dispatch the matching orchestrator agent from `.pi/agents/`:

- `feat` → `feat-orchestrator`
- `fix` → `fix-orchestrator`
- `refactor` → `refactor-orchestrator`
- `docs` → `docs-orchestrator`

Use the Agent tool with the orchestrator's markdown file as context.

The orchestrator will take over and run the full pipeline autonomously.
