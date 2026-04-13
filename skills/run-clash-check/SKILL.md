---
name: run-clash-check
description: "Detect contradictions across the knowledge hierarchy"
model: sonnet
effort: medium
user-invocable: false
allowed-tools: Read, Bash, Grep, Glob
---

# Clash Check

You are checking for contradictions in the knowledge hierarchy.

## Scope

Check tiers (one or more):
- `docs/domain/`
- `docs/decisions/`
- `docs/specs/`

## What to detect

- **Contradictions** — rules, decisions, or specs that directly conflict
- **Overlaps** — same topic with divergent details
- **Ambiguity** — vague language open to conflicting interpretations
- **Alignment violations** — lower-tier docs violating higher-tier rules

## Depth-1 constraint

Clash-check runs at cascade depth 1. Do NOT trigger further cascades or dispatch additional skills/agents.

## Output

Report:
```
## Clash Check Warnings

- **contradiction** in decisions "API Pattern": conflicts with domain rule "Auth Requirements"
- **overlap** in specs "User Auth" and "Login Flow": divergent timeout handling
```

Or: "No clashes detected."

Warnings are surfaced in PR descriptions for human review. They do not block the pipeline.
