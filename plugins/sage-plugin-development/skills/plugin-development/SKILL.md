---
name: plugin-development
description: Create or update a plugin for Sage. Use when building a marketplace plugin, writing a Sage skill bundle, adding a connector, or validating plugin metadata and documentation.
---

# Sage Plugin Development

Build plugins around the capabilities Sage currently loads and exposes. Before creating files, inspect the target marketplace's manifest, schema, validator, examples, and the Sage runtime documentation relevant to the proposed component.

## Workflow

1. Define the user task the plugin improves and the smallest component that can deliver it. Prefer one focused skill or connector over a broad bundle.
2. Check the runtime contract. Confirm how Sage discovers skills and connectors, what transport and authentication the install flow supports, and whether a proposed component is executable in Sage. Treat capability labels as metadata unless runtime code proves otherwise.
3. Choose a stable kebab-case plugin name. Treat it as an install identifier after publication. Check for name collisions and existing plugins that already serve the same task.
4. Add `.sage-plugin/plugin.json`, the supported component files, and a plugin `README.md` that explains purpose, install/use steps, requirements, and limitations. Keep credentials out of checked-in files.
5. Make the skill trigger description specific to real user requests. Give it an operational workflow, concrete output expectations, and clear boundaries. Avoid copying text from another plugin; create guidance for Sage and its users.
6. Add the entry to `.sage-plugin/marketplace.json` with an accurate description, category, source path, author, and capabilities.
7. Run the repository validator and review the full diff. If a remote service needs auth or setup the UI cannot provide, document that gap and do not imply one-click connection works.

## Sage constraints

Do not assume Claude Code hooks, slash commands, agent definitions, plugin settings, or lifecycle events run in Sage. Only advertise components confirmed by the target Sage runtime. If an idea depends on an unsupported component, reshape it as a skill only when that still provides real user value; otherwise document it as a runtime gap.
