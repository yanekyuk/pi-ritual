---
name: run-domain-knowledge
description: "Create or update domain rules, cascade to decisions and specs"
model: sonnet
effort: medium
user-invocable: false
allowed-tools: Read, Write, Edit, Bash, Grep, Glob, Agent
---

# Domain Knowledge

You are documenting a domain rule or invariant.

## Prerequisites

Read `.pi/ritual-config.json` for `directives.documentation`.

## Document format

```yaml
---
title: "<rule name>"
type: domain
tags: [<domain-concept>]
created: <YYYY-MM-DD>
updated: <YYYY-MM-DD>
---

## Rule
<The invariant>

## Rationale
<Why this rule exists>

## Violations
<What constitutes a violation>
```

## Location

Save to `docs/domain/<kebab-name>.md`.

## Cascade

Domain changes cascade to:
- `docs/decisions/` — may need updates
- `docs/specs/` — may need updates

Dispatch `/run-clash-check` on both tiers after changes.
