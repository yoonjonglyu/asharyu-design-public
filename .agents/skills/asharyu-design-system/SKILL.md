---
name: asharyu-design-system
description: Design or improve complete websites, dashboards, forms, documentation, landing pages, components and themes using Asharyu's Korean ink-wash aesthetics, Yin-Yang and Wu Xing tokens. Use when asked to build or review Asharyu UI, create a polished screen, or apply Figma/design tokens.
---

# Asharyu Design System

Produce coherent, finished UI, not generic cards with Asharyu colors pasted on. Asharyu's visual grammar is paper-like space, restrained thin ink strokes, selective color, readable typography and depth expressed through Nong-dam. The official docs site is the quality reference.

## Select the task mode

- **A — token / Figma guidance:** consult [the generated semantic contract](references/semantic-contract.md) and [tokens.md](references/tokens.md).
- **B — isolated component:** consult [components.md](references/components.md); first reuse a compatible implementation from the installed package. Do not invent prop names.
- **C — complete page or multi-screen UI:** follow the workflow below and [page recipes](references/page-recipes.md). This is the default whenever the user asks for a screen, website, dashboard, app or landing page. A single card example is not an acceptable result.

## Mode C workflow

1. Inspect the project's stack, installed dependencies, existing layouts, fonts, routes and light/dark behavior. Use the actual installed package version and exports. Import the token stylesheet once at the application root: `import 'asharyu-design-token/index.css';`. If a supported component package is installed, import its documented CSS and reuse its components; otherwise compose semantic HTML with the token variables. Do not add an unavailable registry dependency, invent an export, or copy an old CSS path blindly.
2. Choose the page recipe by task (docs, dashboard, form, landing). Outline the primary purpose, page landmarks, heading hierarchy, layout, one primary action, and useful empty/error/loading/disabled states before implementation. Adapt to the user's existing content and identity, not a generic sample.
3. Use the spacing/type/surface grammar below. Make the broad page composition distinctive before styling individual controls. Prefer a calm solid paper surface and one clear accent. The Korean ink-wash identity comes from proportion, typography and restraint, not mandatory decorative circles, calligraphy or gradients.
4. Implement a complete responsive page: desktop layout, tablet reflow and 390px mobile, sensible scroll, keyboard-visible focus, associated form labels, valid controls and reduced motion. Preserve existing navigation, behavior, language, and data. Use real content and working actions; do not fabricate metrics or pretend placeholder features work.
5. Run the app and inspect screenshots at 1440, 768 and 390px in light and dark. Compare against the recipe and official docs source if accessible. Check horizontal overflow, contrast, hierarchy, readable content and interactive behavior; fix defects and revisit. If browser tools are unavailable, run the available checks and say precisely which visual checks remain unverified.
6. Report implementation and verified checks concisely. Never claim screenshot quality without observing the page.

## Composition grammar

- **Sharpness**: use `--asharyu-stroke-weight-sharp` for fine separators and `--asharyu-stroke-weight-fine` for stronger boundaries. Clear visible focus has priority over decorative thinness.
- **Void**: base rhythm 4, 8, 12, 16, 24, 32, 48px via the corresponding spacing tokens. Use 24–48px section separation, 16–24px card/page padding, 8–12px closely related controls. Prefer grouped content, wide breathing space and consistent alignment.
- **Typography**: serif display and section headings (`--asharyu-font-family-serif`); readable sans body (`--asharyu-font-family-sans`); mono only for technical labels, versions, identifiers, code and measured values. Use semantic size and line-height tokens, restrained weights, fluid headings and real short descriptions. Avoid tiny labels, uppercase everywhere, giant dashboard titles or inconsistent font scales.
- **Nong-dam**: flat page with thin strokes first; `--asharyu-elevation-dam-muk` for subtle hover/elevation, jung-muk for floating controls, nong-muk for dialogs, guk-muk for urgent overlay. Do not put heavy shadows on every block. Restrained surfaces are more important than filling every gap with cards.
- **Wu Xing**: background/text use semantic background/text; wood action; fire destructive; earth surface; metal borders; water information. Use semantic status variants for focus, success and warning. Do not color unrelated controls simply for decoration. Check contrast for filled actions; accent colors are not automatically readable against all backgrounds.
- **Radius**: sharp/delicate for badges and fine details, gentle (8px) for ordinary panels, smooth (12px) for dialogs, full for circular avatars. Avoid pill-shaped everything.
- **Motion**: use existing interaction tokens, subtle state transitions only. No gratuitous loops or hover that shifts layout; respect reduced-motion.
- Prefer actual theme tokens. Numeric values for geometry, breakpoints, data visualization, safe-areas and accessible touch targets may be necessary; explain these as local layout constraints, never invent a public token. Do not force design-token changes to implement a single page.

## Reference files

- [Page recipes and screenshot gates](references/page-recipes.md)
- [Component API and usage](references/components.md)
- [Token mapping](references/tokens.md)
- [Generated semantic token contract](references/semantic-contract.md)
- [Runnable complete-page example](references/examples/README.md)

The recipes are based on `packages/docs/src/components/layout/Layout.tsx`, `packages/docs/src/features/docs/OverviewContents.tsx`, and `packages/docs/src/features/home/HeaderContents.tsx` in the Asharyu monorepo. The package-distributed recipes contain the relevant layout and styling details, so a consuming agent does not need that checkout. When online, compare against https://docs.ryuislabs.com/ and /docs; when offline use the shipped source and checks instead.

## Installation and discovery

The token package ships this skill, its references, and a portable .skill bundle. Copy the entire `node_modules/asharyu-design-token/skills/asharyu-design-system/` directory into your agent's configured skill directory (not only SKILL.md). A repository-local `.agents/skills/asharyu-design-system/` is one common location; paths vary by host. Confirm the agent lists this skill and can read the references, using the agent's own discovery mechanism. If no skill discovery mechanism is available, explicitly provide this SKILL.md and its references as design context. Installing the npm package alone does not activate a skill.
