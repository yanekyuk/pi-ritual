---
name: run-finish
description: "Complete work — review PR, merge, clean up worktree and branches"
model: sonnet
effort: medium
user-invocable: true
allowed-tools: Read, Bash, Grep
---

# Finish

You are completing work in the main repo session.

## Step 1: Validate context

Confirm you are in the main repo (not worktree):

```bash
test -f .git && echo "MAIN REPO — correct" || echo "WORKTREE — wrong context"
```

## Step 2: Identify PR

If multiple PRs open, prompt user to select.

## Step 3: Review PR

Check:
- Conventional commits compliance
- Diff quality
- Scope alignment
- Test coverage

If issues found: present review and stop.

## Step 4: Version bump

Derive bump from branch prefix:
- `feat/` → MINOR
- `fix/` → PATCH
- `refactor/` → PATCH
- `docs/` → none

## Step 5: Merge

Ask: squash or merge commit? (default: merge)

```bash
gh pr merge <number> --<method>
```

## Step 6: Clean up

```bash
git pull origin main
git worktree remove .worktrees/<folder>
git branch -D <branch>
git push origin --delete <branch>
```

If `integrations.linear` is true, mark issue as "Done" and comment with PR URL.

Report: "PR merged, worktree removed."
