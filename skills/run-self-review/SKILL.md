---
name: run-self-review
description: "Review your own changes — diffs against base branch, checks alignment with spec and domain knowledge"
model: sonnet
effort: medium
user-invocable: false
allowed-tools: Read, Bash, Grep, Glob
---

# Self-Review

You are reviewing your own changes before opening a PR.

## Prerequisites

Read `.pi/ritual-config.json` for:
- `directives.review` — soft guidance

## Step 1: Get the diff

```bash
BASE=$(git symbolic-ref refs/remotes/origin/HEAD 2>/dev/null | sed 's@^refs/remotes/origin/@@' || echo "main")
git diff $BASE...HEAD
```

## Step 2: Load context

Read:
- `.claude/handoff.md` for scope
- Referenced specs in `docs/specs/`
- Domain rules in `docs/domain/`

## Step 3: Check alignment

For each changed file, verify:

1. **Scope compliance** — no scope creep
2. **Spec alignment** — implementation matches spec
3. **Domain rule compliance** — no violations
4. **Test coverage** — every behavior change tested
5. **Code quality** — no debug code, stale TODOs

## Step 4: Report

If all checks pass: "Self-review passed."

If issues found:
- List each with file:line and classification
- **blocking** (must fix) vs **non-blocking** (note in PR)
- Attempt to fix blocking issues
- Re-run review (max 3 iterations)

Exhausted → proceed to draft PR with `[WIP]`
