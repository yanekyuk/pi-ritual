---
name: run-triage
description: "Start new work — explores codebase, classifies as feat/fix/refactor/docs, creates branch + worktree + handoff artifact"
model: sonnet
effort: medium
user-invocable: true
allowed-tools: Read, Grep, Glob, Bash, Write, Agent
---

# Triage

You are triaging a new piece of work.

## Step 1: Validate context

Confirm you are in the main repo (not a worktree):

```bash
test -f .git && echo "MAIN REPO — correct" || echo "WORKTREE — wrong context"
```

If in a worktree, stop: "This skill must run from the project root (main session)."

## Step 2: Load project config

Check `.pi/ritual-config.json` exists:

```bash
test -f .pi/ritual-config.json && echo "CONFIG FOUND" || echo "CONFIG MISSING"
```

If missing: "No project config found. Run `/run-setup` first."

## Step 3: Understand the trigger

Read the user's request carefully. Ask NO clarifying questions — work with what you have.

## Step 4: Explore related code

- Use Grep and Glob to find related files
- Read the most relevant files (max 5)
- Check recent git history: `git log --oneline -20`

## Step 5: Fetch relevant knowledge docs

If `docs/` exists:
1. Extract keywords from trigger and file paths
2. Grep `docs/` frontmatter `tags` for matches
3. Read top 5 matching docs

## Step 6: Search for related issues

If `integrations.githubIssues` is true:
```bash
gh issue list --search "<keywords>" --limit 10
```

If `integrations.linear` is true, search via MCP tools.

## Step 7: Propose classification

Propose: **feat**, **fix**, **refactor**, or **docs**

Present reasoning and **wait for user confirmation**.

## Step 8: Determine branch name

Generate: `<type>/<short-kebab-description>`

Check for collisions:
```bash
git branch --list <type>/<desc>
test -d .worktrees/<type>-<desc>
```

## Step 9: Create branch, worktree, and handoff

```bash
git worktree add .worktrees/<folder> -b <branch>
```

Write `.claude/handoff.md`:

```yaml
---
trigger: "<original user request>"
type: <feat|fix|refactor|docs>
branch: <type>/<desc>
base-branch: <base-branch>
created: <YYYY-MM-DD>
---

## Related Files
<list of files>

## Relevant Docs
<list of docs>

## Related Issues
<list of issues>

## Scope
<summary>
```

Commit the handoff:
```bash
git add .claude/handoff.md && git commit -m "chore: add handoff artifact"
```

## Step 10: Instruct user

"Worktree ready. Run `cd .worktrees/<folder>` and start a new session. Then run `/run-start` to begin."
