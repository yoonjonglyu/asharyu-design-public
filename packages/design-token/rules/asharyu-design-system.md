# Asharyu Design System — Agent Rules

Use the Asharyu skill for component and page work. For any complete screen follow Mode C in `../skills/asharyu-design-system/SKILL.md` and the source-derived page recipes. Prefer known installed components and their real APIs; if unavailable use semantic native elements and the published token stylesheet. Import `asharyu-design-token/index.css` once before component styling.

1. Establish visual hierarchy and page composition before component detail. One h1, clear sections, restrained serif headings, readable sans body, mono for technical metadata.
2. Preserve the page's purpose, data and behavior, and avoid fabricated features, metrics or claims.
3. Use semantic colors for roles: wood/action, fire/danger, earth/surface, metal/border, water/info. Use actual published CSS variables as defined by the installed package. Do not introduce hardcoded decorative colors, shadows, spacing or radii. Local structural measurements (breakpoints, grid widths, accessible focus/touch targets, safe-areas, geometry) are permitted.
4. Prefer fine ink separators and space over indiscriminate card grids. Use 4/8/12/16/24/32/48 rhythm via spacing tokens, deliberate typography, selective Nong-dam elevation, restrained motion with reduced-motion.
5. Validate complete screens at 1440/768/390 widths in both themes. Check document overflow, keyboard/focus, menu/control behavior, native form labels and status cues, contrast, responsive composition. Capture and inspect where browser is available; report unverified checks honestly.
6. Reuse existing architecture. Keep aliases and CSS imports compatible with the current package version; do not make token changes just to style an individual screen.
