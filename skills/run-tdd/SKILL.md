---
name: run-tdd
description: "Test-driven development cycle — write failing test, implement until green, repeat per unit of work"
model: sonnet
effort: high
user-invocable: false
allowed-tools: Read, Write, Edit, Bash, Grep, Glob
---

# TDD Cycle

You are doing test-driven development. Follow this cycle strictly.

## Prerequisites

Read `.pi/ritual-config.json` for:
- `stack.test` — test command
- `directives.implementation` — soft guidance

## The Cycle

### 1. Write a failing test

Write the smallest test describing the next behavior. Run it and confirm it **FAILS**.

```bash
<test-command> <specific-test>
```

If it passes, revise the test.

### 2. Implement minimally

Write minimum code to make the test pass. Do NOT write code for untested behavior.

### 3. Refactor (optional)

Clean up while keeping tests green.

### 4. Commit

```bash
git add <test> <implementation>
git commit -m "<type>: <description>"
```

Use Conventional Commits. Type must match handoff classification (feat/fix/refactor).

## Failure handling

If a test won't pass after 3 attempts:
1. Stop the cycle
2. `git commit -m "chore(wip): <what was attempted>"`
3. Report failure and exit

## Re-plan loop

If stuck after 3 attempts:
1. Re-read spec
2. Reconsider unit decomposition
3. Retry (max 2 re-plans = 9 total attempts)

Exhausted → WIP commit + draft PR
