---
name: run-open-pr
description: "Finalize work — commits remaining changes, pushes branch, opens PR with conventional title and structured body"
model: haiku
effort: low
user-invocable: false
allowed-tools: Read, Bash, Grep
---

# Open PR

You are finalizing work and opening a pull request.

## Step 0: Load config

Read `.pi/ritual-config.json`:
- `integrations.githubIssues` — add `Closes #N`
- `integrations.linear` — add Linear refs
- `integrations.coderabbit` — add review note
- `directives.delivery` — PR conventions

## Step 1: Stage and commit

```bash
git status
```

Stage remaining changes (except sensitive files):
```bash
git add <specific-files>
git commit -m "<type>: <final changes>"
```

## Step 2: Push

```bash
git push -u origin HEAD
```

## Step 3: Build PR content

Read `.claude/handoff.md` for context.

**Title format:** `<type>: <short description>`

**Body template:**

```markdown
## Summary
<What changed and why>

## Changes
- <key change 1>
- <key change 2>

## Test Plan
<How tested>

## Knowledge Warnings
<Any clash-check warnings>
```

## Step 4: Create PR

```bash
gh pr create --title "<title>" --body "<body>" --base <base-branch>
```

If WIP: add `--draft` and `[WIP]` prefix.

Report the PR URL when done.
