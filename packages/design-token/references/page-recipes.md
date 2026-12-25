# Complete-page compositions

These recipes are a reproducible, source-derived design reference, not a requirement to copy the docs' content. The official layout uses a 290px sticky desktop sidebar, 1240px maximum main area, responsive collapse at 900px, and a paper background with fine ink separators. Overview uses a centered 1040px content area, fluid serif heading, concise sans subtitle, mono eyebrow, a primary and secondary link, shallow cards, and 3-column content grid collapsing below 900px. The home header centers the title in a 760px width, limits the content grid to 1040px, uses a 1fr/340px/1fr diagram layout, and stacks below 960px. Keep the useful proportions, not the literal branding.

## Shared page structure
- Use an application shell with header/nav/main as appropriate; one h1; logical h2/h3. Keep reading flow and nav clearly separated.
- Wide desktop: sidebar 240–290px only when navigation warrants it; main max-width 1240px and content max-width 1040px. Main gutters 32–48px; section spacing 32–48px.
- Tablet ~900px: collapse sidebars to compact navigation or an accessible disclosure. Use one or two columns based on text width; no fixed sidebar squeezing content.
- Mobile ~390px: full-width main with 16px gutters; natural stacked order; 16px surface padding, at least 44px target size where practical; safe-area inset when using fixed bottom navigation. No clipped controls or unwanted horizontal scroll.
- Use a serif heading, sans body, low-key mono eyebrows and code/technical data. Headings should not wrap awkwardly or dwarf content. Strongest contrast for primary content, muted info for secondary copy.
- One prominent action per screen/section, small secondary actions as outline or text links, visible destructive confirmation where needed. Use surface/line tokens rather than arbitrary color fills.
- Favor translucent/paper-like surfaces only when appropriate and readable with both themes. Use one deliberate visual feature (e.g. a diagram, illustration, chart or editorial layout) over a decorative effect on every card.
- Use local CSS properties for structural measurements; do not pretend these are published tokens.

## Documentation
1. Sticky sidebar with restrained brand, version, grouped navigation, current page indicator; collapse on smaller displays.
2. Intro: mono category/version label, serif h1, 1–2 sentence purpose, primary "Get started" and secondary link.
3. Thin divider and section heading; three cards with short title+description, subtle hover and no unnecessary icon.
4. Code/demo section with clearly labeled examples, monospace horizontally scrollable code and working copy button if supplied.
5. Link to API/next step. Keep the reading width manageable. Use a skip link.

## Dashboard
1. Context bar with date/scope, one primary task action and a secondary filter; use actual data and explicit unavailable/empty states.
2. Summary grid of 2–4 metrics (each label, value, explanatory context); 1–2 columns on narrow screens, no decorative gradient or invented analytics.
3. One prominent chart/table or task overview with readable axis/column labels and an alternative text/table.
4. Secondary activity/insight panel; keep most surfaces flat and reserve elevation for focus or overlay.
5. Loading, empty, error and selected states; interactions must work and remain keyboard accessible.
Use dashboard example composition, not dummy metrics as production data.

## Form / settings
1. Narrow content 640–760px with title, context and short sections; use horizontal label/value only when wide enough.
2. Each control has explicit visible label, input id, hint and error association; grouped form controls in fieldsets where needed. Use real validation and avoid onChange events for a whole submitted form.
3. Primary submit near final field; secondary cancel/reset if necessary; disabled/loading/success/error feedback.
4. Avoid excessive nested panels; group using thin lines and 24px spacing. On mobile all labels and inputs stack and action buttons expand where needed.

## Landing
1. Centered 760px hero copy with high-impact fluid serif h1, supporting text, obvious CTA, optional secondary action.
2. A single purposeful focal artwork/demo/diagram capped at 1040px (the docs uses three-column orbit-centered geometry; an unrelated product need not use Yin-Yang imagery).
3. Three coherent value/feature sections, use-case or product preview, final action and simple footer.
4. Don't invent marketing claims, testimonials or fabricated customers. Limit ornamental panels and animation; reduced-motion design must look finished. Stack the central visual above columns on narrow screens.

## Self-review gates

| Viewport | Check |
| --- | --- |
| 1440 light / dark | hierarchy, comfortable width, one obvious CTA, balanced negative space, readable text, no heavy decorative noise, correct sticky/focus behavior |
| 768 light / dark | nav and grids reflow, text wraps, charts/code scroll locally, control order remains logical |
| 390 light / dark | no document-level horizontal overflow, input/label fit, touch targets, safe-area, readable typography, keyboard does not obscure controls |

Additionally validate focus, skip navigation, tab order, labels, error/status announcements, contrast, hover/disabled states, responsive breakpoints and reduced motion. Run typecheck/build and relevant tests. Capture all six settings if a browser is available; inspect and revise. Golden screenshots are project artifacts: save the first approved baseline and use visual regression to compare future changes, rather than asserting a static reference screenshot matches every user's content. Do not report a screenshot pass without screenshots. See examples/README.md for a runnable baseline.
