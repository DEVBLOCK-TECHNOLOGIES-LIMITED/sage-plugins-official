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
scripts/
  validate.mjs            # Validates marketplace and plugin manifests
```

## Validation

Run locally before committing:

```sh
node scripts/validate.mjs
```

## Current capability support

The official entries currently declare `skills` and, for Context7, `connectors`. Capability labels describe the plugin contents; they do not add runtime support. Lifecycle hooks are not supported as marketplace contributions: the marketplace schema has no hook manifest or accepted `hooks` capability. This does not describe Sage App's separate experimental hook bridge packages.

## Third-Party Submissions

This repository hosts **Sage's official first-party plugins** (`/plugins`). Third-party connectors and plugins are submitted, verified, and published through **Sage Marketplace**.
