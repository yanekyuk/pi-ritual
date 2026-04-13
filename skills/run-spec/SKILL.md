---
name: run-spec
description: "Create or update feature/fix specifications"
model: sonnet
effort: medium
user-invocable: false
allowed-tools: Read, Write, Edit, Bash, Grep, Glob
---

# Spec

You are creating or updating a specification.

## Prerequisites

Read `.pi/ritual-config.json` for `directives.documentation`.

## Upward alignment check

Before writing, verify alignment with:
- `docs/domain/` — must not contradict
- `docs/decisions/` — must follow patterns

If conflicts found, pause for resolution.

## Document format

```yaml
---
title: "<feature name>"
type: spec
tags: [<relevant>]
created: <YYYY-MM-DD>
updated: <YYYY-MM-DD>
---

## Behavior
<What it does>

## Constraints
<Rules from domain knowledge>

## Acceptance Criteria
<Testable conditions>
```

## Location

Save to `docs/specs/<kebab-name>.md`.

## Cascade

Specs are leaf-level — no downstream cascade needed.
