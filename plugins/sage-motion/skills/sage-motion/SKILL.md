---
name: sage-motion
description: Design and create polished animated vector artwork in Sage Design. Use for animated illustrations, mascots, icons, logos, decorative scenes, and motion refinements.
---

# Sage Motion

Use motion to clarify the subject and guide attention. Keep the artwork itself recognizable when still.

## Workflow

1. Identify the subject, its focal point, and the one or two parts that should move. Keep the silhouette and supporting shapes still.
2. Build original artwork with create_vector_art. Group related visual parts into separate elements so movement stays attached to the intended detail.
3. Use only the supported per-element presets: float for gentle vertical drift, pulse for a restrained focal emphasis, rotate for a small independent detail, sway for a hanging or organic part, and twinkle for small lights. Do not animate every element.
4. Set each motion duration between 700 and 15000 ms. Use different durations or delays to avoid synchronized, mechanical motion. Keep loops calm and avoid rapid flashing or large positional changes.
5. Inspect the rendered artwork at its intended canvas size. If the subject is unclear while still, simplify the shapes before adding more motion.

The canvas motion renderer honors prefers-reduced-motion. Keep the still composition complete and understandable when animation is disabled. Do not claim to create Rive state machines, timeline keyframes, or interactive playback with these SVG presets.
