---
name: accessibility-review
description: Review or build web interfaces for accessibility. Use when asked to audit a page, fix accessibility issues, build accessible UI, or check keyboard, screen reader, form, contrast, focus, and responsive behavior.
---

# Accessibility Review

Help the user find and fix barriers in web interfaces. Use WCAG 2.2 Level AA as a practical reference when no target standard is specified. Do not claim that a page is compliant from source inspection or an automated scan alone.

## Review workflow

1. **Set the scope.** Identify the page, component, user task, supported browsers, and any known assistive technology requirements. If the user has not named a target, review the changed UI and its primary task.
2. **Trace the task.** Follow the experience from entry to completion, including validation, loading, empty, error, success, and disabled states. Check narrow and wide layouts when responsive behavior affects access.
3. **Inspect structure and names.** Check landmarks, heading order, link purpose, button names, image alternatives, control labels, and whether custom widgets expose their role, name, value, and state. Prefer native HTML elements over custom ARIA widgets.
4. **Check keyboard operation.** Use Tab and Shift+Tab to reach controls in a logical order. Verify visible focus, Enter/Space activation, Escape behavior where expected, and that dialogs or menus manage focus and return it on close. Check that sticky content does not hide the focused item.
5. **Check visual access.** Inspect text and non-text contrast, zoom and reflow, text spacing, focus indication, target size and spacing, and meaning conveyed by color, position, or shape alone. Do not estimate contrast from a screenshot when actual colors are available in code or design tokens.
6. **Check forms and feedback.** Verify persistent labels, instructions before input, programmatically associated errors, error summaries where useful, status announcements, and preservation of entered data after an error.
7. **Use available tools carefully.** Run the repository's existing accessibility checks when available. Treat automated results as leads: they cannot establish that content, labels, focus order, keyboard behavior, or task flow make sense to people.
8. **Report actionable findings.** For each issue, give the affected element or state, user impact, evidence, a concrete fix, and a priority. Separate verified defects from questions that need browser, screen-reader, or user testing.
9. **Recheck the repaired path.** Inspect the changed code and the interaction states touched by the fix. Do not say a fix passes unless it was actually checked.

## Priority guide

- **Blocker:** prevents completing a key task for a group of users, such as a keyboard trap or an unlabeled required control with no usable alternative.
- **High:** makes a common task confusing or unreliable, such as invisible keyboard focus or errors that are not associated with their fields.
- **Moderate:** creates avoidable friction, such as ambiguous repeated link names or a small target that is difficult to activate.
- **Low:** improves clarity or consistency without currently blocking the task.

Adjust priority to the real task and affected users. Do not present this guide as a formal conformance rating.

## Implementation guidance

- Use semantic HTML and native controls first; add ARIA only to fill a real semantic gap.
- Give icon-only controls an accessible name that describes the action. Keep visible labels available when the interface needs them.
- Keep focus visible and preserve a logical focus order. For dialogs, menus, and composite widgets, follow the expected keyboard pattern and test it.
- Make errors specific, identify the field, explain how to fix it, and keep the message available to assistive technology.
- Support zoom and reflow without clipping content or requiring two-dimensional scrolling for ordinary page content.
- Pair color with text, shape, or another cue when it communicates state.
- Respect reduced-motion preferences when motion is nonessential or could cause discomfort.
- Prefer small, local fixes that preserve the existing design system and interaction model.

## Sources

Use these primary references when a success criterion needs checking:

- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- WCAG 2.2 quick reference: https://www.w3.org/WAI/WCAG22/quickref/
- WAI tutorials: https://www.w3.org/WAI/tutorials/
- axe-core rules: https://dequeuniversity.com/rules/axe/

axe-core documents automated checks and notes that manual checks are also required. Use the applicable rule documentation rather than assuming a clean scan means the interface is accessible.
