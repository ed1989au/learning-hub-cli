# Learning Hub CLI

A small Node.js command-line app scaffold for future Learning Hub workflows.

This repository is at the very beginning of development. It currently provides a minimal CLI entrypoint, basic help output, and a project structure that can grow as real commands are added.

## Why this project exists

The goal of this project is to build a lightweight CLI for managing or supporting Learning Hub related tasks from the terminal.

For now, the focus is on setting up a clean foundation before adding features. The project is being built incrementally, with each step kept small and easy to review.

## Current status

Early-stage scaffold.

The CLI can run, but it does not yet perform meaningful Learning Hub operations.

## Current features

- Provides a `learning-hub` CLI entrypoint through `package.json`
- Runs from the local `bin/learning-hub.js` file
- Prints a simple default message
- Supports basic help output with `--help` or `-h`
- Uses a small source layout for future commands, services, utilities, and tests

## Planned roadmap

- Add the first real CLI command
- Define the core Learning Hub workflows this tool should support
- Add command parsing as the interface grows
- Add tests for CLI behavior
- Improve error handling and user-facing output
- Document usage examples as features are added

## Tech stack

- Node.js
- CommonJS modules
- npm package scripts and CLI `bin` mapping

## How to run locally

Run the CLI directly:

```powershell
node bin/learning-hub.js
```

Show help:

```powershell
node bin/learning-hub.js --help
```

Optionally link the package locally:

```powershell
npm link
learning-hub
```

## Project structure

```text
learning-hub-cli/
  bin/
    learning-hub.js
  src/
    cli.js
    commands/
    services/
    utils/
  test/
  package.json
  README.md
```

- `bin/learning-hub.js` is the executable CLI wrapper.
- `src/cli.js` contains the current CLI behavior.
- `src/commands/` is reserved for future command implementations.
- `src/services/` is reserved for reusable application logic.
- `src/utils/` is reserved for small shared helpers.
- `test/` is reserved for automated tests.

## Development approach

This project is being built incrementally with AI-assisted development using Codex. The intent is to keep changes small, inspectable, and aligned with the actual state of the project.
