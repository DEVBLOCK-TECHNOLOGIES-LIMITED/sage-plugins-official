# sage-plugins-official

Official directory of first-party plugins for **Sage**, structured around the `.sage-plugin/marketplace.json` manifest standard.

> **Security notice**: MCP server definitions can launch local processes with your user permissions. Review a plugin's `.mcp.json`, skills, and source files before installing. The official marketplace manifest has no lifecycle-hook format or dispatcher, so a `hooks/` directory is not executed through this catalog. Sage App separately includes experimental Claude Code and Codex hook bridge packages; those are harness packages, not marketplace plugin contributions.

## Repository Structure

```text
.sage-plugin/
  marketplace.json        # Central plugin index consumed by Sage
schemas/
  marketplace.schema.json # JSON Schema for marketplace.json
  plugin.schema.json      # JSON Schema for .sage-plugin/plugin.json
plugins/
  <plugin-name>/
    .sage-plugin/
      plugin.json         # Plugin metadata (name, description, version, author)
    skills/               # Optional SKILL.md folders
    .mcp.json             # Optional MCP server definitions
    agents/               # Optional subagent definitions
    README.md             # What the plugin does and how to use it
scripts/
  validate.mjs            # Validates marketplace and plugin manifests
```

## Plugin authoring

Each official plugin should have a `README.md` that explains its purpose, included skills or connectors, setup requirements, and any limits users should know before installing. Keep the plugin folder focused on components Sage currently supports. A capability label describes what is present; it does not enable runtime features by itself.

Treat a published plugin `name` as a stable install identifier. If its presentation needs to change, update its description or display copy while keeping the name the same. Renaming a published plugin can disconnect existing installs and references.

Before adding a plugin, check whether it depends on remote services, credentials, local processes, or setup steps the Sage install flow cannot currently handle. Put those requirements in its README and do not present a connector as ready to use when Sage cannot configure its required authentication.

## Validation

Run locally before committing:

```sh
node scripts/validate.mjs
```

## Current capability support

The official entries currently declare `skills` and, for Context7, `connectors`. Capability labels describe the plugin contents; they do not add runtime support. Lifecycle hooks are not supported as marketplace contributions: the marketplace schema has no hook manifest or accepted `hooks` capability. This does not describe Sage App's separate experimental hook bridge packages.

## Third-Party Submissions

This repository hosts **Sage's official first-party plugins** (`/plugins`). Third-party connectors and plugins are submitted, verified, and published through **Sage Marketplace**.
