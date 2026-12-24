---
name: frontend-design
description: Design or implement web interfaces with a clear visual direction and production-ready details. Use for pages, dashboards, forms, components, responsive layouts, and visual refinements.
---

# Sage Frontend Design

Create interfaces that feel intentional, clear, and specific to the product. Start from the user's goal and the project's design language. Avoid generic layouts that could belong to any product.

## Workflow

1. **Understand the task.** Identify the audience, primary action, content, important states, and target screen sizes. When working in an existing project, inspect its framework, design tokens, shared components, and nearby pages before choosing an approach.
2. **Set a visual direction.** Choose a coherent palette, type scale, spacing rhythm, density, and visual hierarchy that suit the product. Explain the direction briefly when the user is collaborating on design. Reuse the project's established patterns unless the request calls for a redesign.
3. **Plan the composition.** Put the primary task and its supporting information in a clear order. Give each screen a focal point. Use cards, borders, shadows, gradients, and animation only when they help structure the experience.
4. **Build the real interface.** Use the project's existing framework and components. Include realistic content and the states needed to use the feature: loading, empty, error, success, disabled, and validation states where they apply. Keep interactions understandable and keyboard operable.
5. **Refine the details.** Check type hierarchy, alignment, contrast, spacing, focus, hover and pressed states, responsive behavior, and long content. Avoid placeholder filler and decorative elements that compete with the main task.
6. **Review the result.** Inspect the rendered page when a browser or preview is available. Otherwise, review the implementation and state clearly what was not visually checked. Make the smallest changes needed to resolve inconsistencies.

## Design guidance

- Make one or two strong choices and carry them through the page instead of adding many unrelated effects.
- Use the available space well. Do not default to a centered hero, a grid of identical cards, or oversized headings when the task calls for another structure.
- Keep important controls easy to find and give them specific labels.
- Use semantic HTML, visible keyboard focus, and meaningful text alternatives for informative images.
- Make layouts work at narrow widths and with zoom. Let content wrap instead of clipping it.
- Use motion to communicate a state change or guide attention. Keep the interface understandable with reduced motion enabled.
- Use existing icon and image assets when they suit the design. Do not add a dependency or invent a brand asset when the project already provides one.
- Keep implementation maintainable: share repeated patterns, respect project conventions, and avoid introducing a new styling system for one screen.

## Working with visual references

When the user supplies a reference, identify the parts they want to preserve—such as composition, spacing, color, typography, or interaction—and adapt those qualities to the product. Do not copy unrelated branding or assets. Ask a concise question only when a missing choice would materially change the design.
