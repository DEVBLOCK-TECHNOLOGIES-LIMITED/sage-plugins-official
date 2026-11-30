# sage-plugins-official

Official directory of first-party plugins for **Sage**, structured around the `.sage-plugin/marketplace.json` manifest standard.

> **Security notice**: Plugins can include MCP servers, hooks, and scripts that execute locally with your user permissions. Always review a plugin's `.mcp.json`, `hooks/`, and source files before installing.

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
    hooks/                # Optional lifecycle hooks
    agents/               # Optional subagent definitions
scripts/
  validate.mjs            # Validates marketplace and plugin manifests
```

## Validation

Run locally before committing:

```sh
node scripts/validate.mjs
```

## Third-Party Submissions

This repository hosts **Sage's official first-party plugins** (`/plugins`). Third-party connectors and plugins are submitted, verified, and published through **Sage Marketplace**.
