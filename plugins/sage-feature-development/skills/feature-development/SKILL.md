---
name: feature-development
description: Plan and implement a feature in an existing codebase. Use when the task spans multiple files, needs architectural choices, or would benefit from a brief plan before editing.
---

# Sage Feature Development

Move from a feature request to a reviewable implementation while preserving the project's existing architecture and the user's intent.

## Workflow

1. **Clarify the outcome.** Restate the user-visible result, identify constraints and acceptance conditions, and ask only about decisions that would materially change the implementation. Continue with independent exploration while a non-blocking preference is unresolved.
2. **Explore the codebase.** Read the nearest project guidance, inspect related implementations and package boundaries, and find the owning module and integration points. Prefer existing patterns and dependencies over introducing a new approach.
3. **Choose a small design.** Map the requested behavior to the files and interfaces involved. Consider relevant failure states, compatibility, and data flow. Explain trade-offs briefly when more than one reasonable approach exists.
4. **Implement in coherent steps.** Make the smallest complete change that satisfies the request. Keep user-authored work intact, avoid unrelated cleanup, and update documentation when behavior or usage changes.
5. **Review the result.** Read the final diff for missed states, inconsistent naming, accidental scope, and compatibility issues. Run checks that the user requested or that project guidance requires. Report what changed and what was actually checked.

## Working rules

- Treat repository instructions and local conventions as part of the feature requirements.
- Ask for a missing product decision when guessing would lead to materially different behavior; otherwise choose a sensible default and state it.
- Keep the user's requested scope visible. Do not add speculative features or broad refactors to make the implementation seem more complete.
- Prefer readable code that fits the owning package over a new abstraction used once.
- Preserve errors and edge cases as explicit behavior. Avoid silently swallowing failures or returning success before work is complete.
- Separate verified facts from assumptions in status updates and the final summary.
- Follow the user's testing preference. Do not create or run tests unless requested; respect mandatory checks documented by the repository.
