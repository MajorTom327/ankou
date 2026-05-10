# Ankou

Ankou is a small tool for managing Codex and Claude-style skills.

The name comes from Breton mythology: the Ankou is a figure that gathers and carries what must be kept. This project follows that idea for development tools. It collects skills, stores them in a registry, keeps track of their versions, and makes them easy to reinstall into a repository.

The immediate goal is simple: make skills reproducible. If a repository depends on a set of skills, Ankou records those dependencies in `ankou.json5` and can restore them into `.claude/skills` later. Over time, Ankou is intended to grow into a more general repository configuration manager for skills, agents, and other repeatable project setup.

## What Ankou Does

- Stores skills as versioned archives in an S3-compatible registry.
- Installs skills into `.claude/skills/<skill-name>`.
- Records skill dependencies in `ankou.json5`.
- Reinstalls all recorded skills for a repository.
- Publishes local skills with a `skill.toml` package definition.

## Project Status

Ankou is early and intentionally small. The current package manager works around skills and an S3-compatible store. The broader direction is to support repeatable repository setup, including agents and other configuration that should travel with a project.

## Installation

This repository uses Bun.

```sh
bun install
```

Build the CLI:

```sh
cd app
bun run build
```

The compiled binary is written to:

```sh
app/dist/ankou
```

During development, you can run the CLI directly with Bun:

```sh
cd app
bun run start -- pm install
```

## Quick Start

Initialize Ankou in a repository:

```sh
ankou pm init
```

This creates an `ankou.json5` file:

```json5
{
  skills: {},
}
```

Add and install a skill from the registry:

```sh
ankou pm add form
```

Ankou downloads the latest matching version, extracts it into `.claude/skills/form`, and records the dependency:

```json5
{
  skills: {
    form: "^1.0.0",
  },
}
```

Reinstall all skills recorded in `ankou.json5`:

```sh
ankou pm install
```

This is the main reproducibility workflow: clone a repository, run Ankou, and get the expected skills back in place.

## Commands

### `ankou pm init`

Creates `ankou.json5` in the current working directory.

```sh
ankou pm init
```

### `ankou pm add <skill>`

Installs a skill from the registry and records it in `ankou.json5`.

```sh
ankou pm add form
```

Installed skills are extracted to:

```txt
.claude/skills/<skill>
```

### `ankou pm install`

Installs every skill listed in `ankou.json5`.

```sh
ankou pm install
```

This is useful after cloning a repository, switching machines, or rebuilding a local agent environment.

### `ankou pm publish <skill>`

Publishes a local skill to the registry.

```sh
ankou pm publish form
```

The CLI currently looks for the skill in:

```txt
.claude/skills/<skill>
```

The published archive is stored under:

```txt
skills/<skill-name>/<version>.zip
```

## Skill Format

A skill directory must contain:

```txt
SKILL.md
skill.toml
```

Example `skill.toml`:

```toml
[package]
name = "form"
version = "1.0.0"
```

`SKILL.md` contains the actual skill instructions. `skill.toml` gives Ankou the package name and version used when publishing.

## Configuration

Ankou reads project configuration from `ankou.json5`.

```json5
{
  skills: {
    form: "^1.0.0",
    "ui-review": "^2.1.0",
  },
}
```

Skill versions use semver ranges. During install, Ankou lists available versions in the registry and picks the highest version that satisfies the configured range.

## Registry Configuration

Ankou uses an S3-compatible registry. Registry values can be provided through environment variables:

```sh
S3_ACCESS_KEY_ID=...
S3_SECRET_ACCESS_KEY=...
S3_BUCKET=...
S3_REGION=...
S3_ENDPOINT=...
```

You can also put registry settings in `ankou.json5`:

```json5
{
  skills: {
    form: "^1.0.0",
  },
  registry: {
    accessKeyId: "$env.S3_ACCESS_KEY_ID",
    secretAccessKey: "$env.S3_SECRET_ACCESS_KEY",
    bucket: "$env.S3_BUCKET",
    region: "$env.S3_REGION",
    endpoint: "$env.S3_ENDPOINT",
  },
}
```

Values prefixed with `$env.` are resolved from environment variables.

## Development

Run tests:

```sh
bun test
```

Check types for the CLI package:

```sh
cd app
bun run check-types
```

Format the workspace:

```sh
bun run format
```

## Roadmap

Ankou starts with skill management, but the long-term goal is broader repository setup management:

- Versioned skills.
- Reinstallable agent instructions.
- Repository-level configuration that can be shared across machines.
- A simple way to bootstrap a project with the tools and context it expects.

The core principle should stay the same: configuration that matters to an agent workflow should be explicit, versioned, and easy to restore.
