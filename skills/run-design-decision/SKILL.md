---
name: run-design-decision
description: "Create or update architecture decisions, cascade to specs"
model: sonnet
effort: medium
user-invocable: false
allowed-tools: Read, Write, Edit, Bash, Grep, Glob, Agent
---

# Design Decision

You are documenting an architecture decision.

## Prerequisites

Read `.pi/ritual-config.json` for `directives.documentation`.

## Upward alignment check

Verify the decision aligns with `docs/domain/` before writing.

If conflicts found, pause for resolution.

## Document format

```yaml
---
title: "<decision name>"
type: decision
tags: [<pattern-area>]
created: <YYYY-MM-DD>
updated: <YYYY-MM-DD>
---

## Decision
<What was decided>

## Context
<The situation requiring a decision>

## Rationale
<Why this choice was made>

## Consequences
<What this enables/constrains>
```

## Location

Save to `docs/decisions/<kebab-name>.md`.

## Cascade

Decision changes cascade to:
- `docs/specs/` — may need alignment

Dispatch `/run-clash-check` on specs tier after changes.
