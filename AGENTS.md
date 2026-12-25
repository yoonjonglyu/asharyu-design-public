# Asharyu Design System Workspace Guide

This repository is a monorepo for the **Asharyu Design System** (음양오행과 수묵·담채화의 미학을 담은 디자인 시스템).
All AI agents and contributors working in this repository must follow the architectural patterns and design tokens defined here.

---

## 1. Monorepo Packages Overview

| Package | Directory | Description |
|---|---|---|
| `asharyu-design-token` | `packages/design-token` | Core design tokens (colors, spacing, radius, typography, stroke, elevation, motion, z-index). Builds `dist/index.css`, `dist/tokens.json` (Figma), and `dist/figma-variables.json`. |
| `asharyu-design-react` | `packages/react-components` | React 18/19 component library built with Vite and shared CSS. |
| `asharyu-design-web` | `packages/web` | Framework-agnostic lightweight Web components (JSX runtime / Vanilla DOM). |
| `asharyu-design-docs` | `packages/docs` | Official documentation site. |

---

## 2. Core Design Principles

1. **Sharpness (0.5px 묵선)**: Always use `--asharyu-stroke-weight-sharp` (0.5px) for clear information boundaries.
2. **Void (한지의 여백)**: Never hardcode pixels for spacing. Use `--asharyu-spacing-void` (24px), `--asharyu-spacing-base` (16px), etc.
3. **Nong-dam (농담의 깊이)**: Never hardcode arbitrary `box-shadow` values. Use `--asharyu-elevation-dam-muk`, `jung-muk`, `nong-muk`.
4. **Wu Xing (오행)**:
   - Action (Primary): Wood (木, 담청색)
   - Danger: Fire (火, 연적색)
   - Surface: Earth (土, 담황색)
   - Border: Metal (金, 은백색)
   - Info/Nav: Water (水, 심묵색)

---

## 3. Agent Rules & Skills

- **Workspace Rule**: `.agents/rules/asharyu-design-system.md`
- **Workspace Skill**: `.agents/skills/asharyu-design-system/SKILL.md`
  - References: `.agents/skills/asharyu-design-system/references/tokens.md`
  - References: `.agents/skills/asharyu-design-system/references/components.md`
- **Web Package Guide**: `packages/web/AGENTS.md` (Universal Component Spec & Web Components)


---

## 4. Key Developer Commands

```bash
# Build design-token (generates dist/index.css, dist/tokens.json, dist/figma-variables.json)
pnpm --filter asharyu-design-token build

# Run token integrity & WCAG 2.1 contrast ratio verification tests
pnpm --filter asharyu-design-token test

# Build all workspace packages
pnpm -r build
```
