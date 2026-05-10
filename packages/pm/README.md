# `@ankou/pm`

`@ankou/pm` is Ankou's skill package manager.

It contains the implementation behind the `ankou pm` commands: initialize a project, publish skills to the registry, install one skill, and reinstall every skill listed in `ankou.json5`.

## Responsibilities

- Create the project-level `ankou.json5` file.
- Publish a local skill directory as a versioned archive.
- Store archives in an S3-compatible registry.
- Resolve the best available version from a semver range.
- Extract installed skills into `.claude/skills/<skill-name>`.
- Keep `ankou.json5` in sync when adding a new skill.

## Exports

The package exposes one module per package-manager operation:

```ts
import { init } from "@ankou/pm/init";
import { add } from "@ankou/pm/add";
import { install } from "@ankou/pm/install";
import { publish } from "@ankou/pm/publish";
```

## Project Configuration

Ankou reads configuration from `ankou.json5` in the current working directory.

```json5
{
  skills: {
    form: "^1.0.0",
    "ui-review": "^2.1.0",
  },
}
```

The `skills` object maps a skill name to a semver range. During installation, Ankou lists the versions available in the registry and installs the highest version that satisfies the range.

## Registry Configuration

The package uses Bun's `S3Client`, so the registry must be S3-compatible.

By default, registry values are read from environment variables:

```sh
S3_ACCESS_KEY_ID=...
S3_SECRET_ACCESS_KEY=...
S3_BUCKET=...
S3_REGION=...
S3_ENDPOINT=...
```

They can also be set directly in `ankou.json5`:

```json5
{
  skills: {},
  registry: {
    accessKeyId: "...",
    secretAccessKey: "...",
    bucket: "...",
    region: "...",
    endpoint: "...",
  },
}
```

Published archives are stored with this key format:

```txt
skills/<skill-name>/<version>.zip
```

For example:

```txt
skills/form/1.0.0.zip
```

## Skill Format

A publishable skill directory must contain:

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

`SKILL.md` contains the skill instructions. `skill.toml` provides the registry package name and version.

## Operations

### `init()`

Creates `ankou.json5` in the current working directory.

```ts
await init();
```

Generated file:

```json5
{
  skills: {},
}
```

### `add(skillName, version?)`

Installs one skill and records it in `ankou.json5`.

```ts
await add("form");
await add("form", "^1.0.0");
```

The installed skill is extracted into:

```txt
.claude/skills/form
```

After installation, Ankou records the installed version as a caret range:

```json5
{
  skills: {
    form: "^1.0.0",
  },
}
```

### `install()`

Installs every skill listed in `ankou.json5`.

```ts
await install();
```

This is the reinstall workflow for a repository. It reads the configured skills, resolves each version, downloads the archive, and extracts the skill into `.claude/skills`.

If some skills cannot be installed, Ankou prints their names and continues processing the rest.

### `publish(path)`

Publishes a local skill directory to the registry.

```ts
await publish(".claude/skills/form");
```

The publish flow:

1. Reads `skill.toml`.
2. Verifies that `SKILL.md` exists.
3. Builds an archive from the skill directory.
4. Refuses to overwrite an existing version.
5. Uploads the archive to `skills/<name>/<version>.zip`.

## Version Resolution

Version resolution is handled in `src/utils/version.ts`.

```ts
findMatchingVersion(["2.0.0", "1.0.1"], "^1.0.0");
// "1.0.1"
```

If no version is requested, Ankou installs the highest available version.

If no available version satisfies the requested range, installation throws:

```txt
No version available there!
```

## Development

Run package tests from the repository root:

```sh
bun test packages/pm
```

Check package types:

```sh
bun run --cwd packages/pm check-types
```

Run all workspace tests:

```sh
bun test
```
