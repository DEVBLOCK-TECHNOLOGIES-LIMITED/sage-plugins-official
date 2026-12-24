---
name: project-guidance
description: Review or update project instruction files such as AGENTS.md, README guidance, and contributor docs. Use when asked to audit repository context, resolve conflicting instructions, or capture durable project knowledge.
---

# Sage Project Guidance

Keep project guidance accurate, easy to find, and scoped to the work it governs. Treat AGENTS.md and similar files as instructions with an owner and scope, not as a place to copy every useful note.

## Workflow

1. Find applicable guidance from the repository root down to the target files. Read the actual files before proposing edits.
2. Compare each relevant instruction with current scripts, package boundaries, and nearby implementations. Verify claims that may have drifted.
3. Identify concrete problems: stale commands, contradictory rules, duplicated guidance, missing setup details, or instructions stored at the wrong scope.
4. Make focused edits that preserve correct material and keep guidance close to the code it describes. Explain the reason for each meaningful change.
5. Check links and command paths where practical. Report which claims were verified and which remain assumptions.

## Durable project knowledge

Capture facts that will help future work: supported commands, ownership boundaries, required workflows, non-obvious constraints, and recurring failure modes. Keep temporary plans, one-off task notes, and details already discoverable from source out of shared guidance.

Preserve the user's intent and repository conventions. Do not remove a project instruction just because it differs from a default; first check whether it is deliberate and whether its scope is clear.
