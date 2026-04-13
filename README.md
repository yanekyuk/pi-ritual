# pi-ritual

Pi-native port of the Arcana SWE workflow.

## Installation

```bash
pi install /path/to/pi-ritual
```

Or add to your project's `.pi/settings.json`:

```json
{
  "packages": ["/path/to/pi-ritual"]
}
```

## Usage

After installation, use the workflow commands:

- `/run-setup` — Configure project for ritual workflow
- `/run-triage` — Classify and prepare new work
- `/run-start` — Begin orchestrated development
- `/run-tdd` — Test-driven development cycle
- `/run-self-review` — Review changes
- `/run-arch-check` — Validate architecture rules
- `/run-sync-docs` — Sync documentation
- `/run-open-pr` — Open pull request
- `/run-finish` — Complete and merge

## Configuration

Projects using pi-ritual store configuration in `.pi/ritual-config.json`.

Run `/run-setup` to generate this file interactively.

## Package Structure

- `extensions/pi-ritual/` — Runtime enforcement extension
- `skills/` — Workflow skills (auto-discovered by pi)
- `templates/agents/` — Orchestrator agent templates (installed to `.pi/agents/`)
- `src/` — Shared TypeScript helpers

## Development

```bash
bun install
bun test
```
