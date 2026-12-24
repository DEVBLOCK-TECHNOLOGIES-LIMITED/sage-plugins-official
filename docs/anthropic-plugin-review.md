# Review of Anthropic's official plugins for Sage

Reviewed the plugin list and component layouts in [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official) to identify useful ideas for Sage. The official repository contains Anthropic's own plugins; Sage implementations in this repo use original Sage-specific instructions and manifests.

## Converted into Sage plugins

| Anthropic plugin | Sage version | Adaptation |
| --- | --- | --- |
| [frontend-design](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/frontend-design) | `sage-frontend-design` | Skill based UI design and implementation guidance. |
| [feature-dev](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/feature-dev) | `sage-feature-development` | Recast the multi-phase command and agent workflow as one Sage skill. |
| [code-review](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/code-review) | `sage-code-review` | Evidence-based code review skill; no automatic PR comment or parallel Claude agents. |
| [claude-md-management](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/claude-md-management) | `sage-project-guidance` | Adapted from CLAUDE.md management to AGENTS.md and repository guidance used across coding tools. |
| [plugin-dev](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/plugin-dev) | `sage-plugin-development` | Sage manifest, runtime, security, and marketplace authoring guidance. |

`sage-accessibility` is a Sage-native plugin created earlier in this work and does not port a particular Anthropic plugin.

## Candidates for later work

- `pr-review-toolkit`: its specialist agents can inform a richer Sage review workflow if Sage exposes those components to installed marketplace plugins.
- `security-guidance`: its automatic edit/commit hooks and model-backed diff review need runtime integration. A manual security-review skill could be useful, but would not provide the plugin's automatic protections.
- `mcp-server-dev`: useful only after rewriting around Sage's MCP contracts and documenting auth/setup the Sage UI can actually complete.
- `commit-commands`, `claude-code-setup`, and `hookify`: rely on Claude Code slash commands or hooks; they need a Sage-native command/event system before a faithful port.
- Language-server plugins: require managed LSP lifecycle and editor integration, so they are runtime projects rather than skill ports.

## Porting rule

A folder layout or capability label from another host does not make a component run in Sage. Confirm Sage runtime support first. Rebuild useful workflows as Sage-specific skills where that keeps the real user benefit, and defer components that depend on unsupported host APIs.
