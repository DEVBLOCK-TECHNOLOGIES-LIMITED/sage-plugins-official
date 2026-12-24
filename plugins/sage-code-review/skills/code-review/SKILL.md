---
name: code-review
description: Review a diff, pull request, or recent code changes for actionable defects. Use when asked for a code review, PR review, risk review, or second look at an implementation.
---

# Sage Code Review

Review changed code for user-impacting defects and report only findings you can support with evidence. Treat the diff as the starting point: inspect related code when needed to confirm behavior, callers, data flow, or project conventions.

## Review workflow

1. Identify the target diff and the intended behavior. Read nearby project guidance and relevant callers before judging a change.
2. Trace changed paths through normal, boundary, and failure cases. Look for incorrect conditions, missing state updates, data loss, broken compatibility, unsafe inputs, and permission mistakes.
3. Check whether existing tests or checks cover the changed behavior. Do not claim a check passed unless it was run.
4. Report each issue separately with severity, file and line, the triggering condition, concrete impact, and a concise fix direction.
5. Omit style preferences and speculative concerns. If you find no actionable defect, say so and mention any meaningful review limit.

## Finding bar

- **Critical:** likely data exposure, destructive operation, or broad outage.
- **High:** a common path is broken or a serious security boundary is bypassed.
- **Medium:** a meaningful but bounded scenario fails or degrades.
- **Low:** a concrete edge case causes limited impact.

Use only the severity supported by the evidence. Be specific about assumptions and distinguish a confirmed defect from a question that needs runtime reproduction. Do not invent line numbers or imply that a review is exhaustive.
