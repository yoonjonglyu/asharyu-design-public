# Material themes (local integration preview)

The documentation shell supports seven materials and Original. The two free blocks have a separate picker for Original, Hanji, Celadon, Najeon and Moonlit Ink. Changing this picker leaves the documentation material intact. Choose light or dark independently of the material. The example and copied instructions reflect the current block selection.

## Consumer contract

Import the base tokens, the selected Web or React stylesheet, then the new optional material layer:

```tsx
import 'asharyu-design-token/index.css';
import 'asharyu-design-react/styles.css';
import 'asharyu-design-token/themes.css';
```

The original design is the default: leave data-appearance absent and set only data-theme. For an Original preview inside a host that overrides semantic colors, an explicit data-appearance-reset together with data-theme restores the canonical active light/dark color values; keep data-appearance absent. It does not clear unrelated custom styles inherited from an appearance-decorated ancestor. The documentation picker offers Original / 기본 followed by seven optional materials. When explicitly opting into a material, set both attributes on the same scope. Use the document root when overlays render outside your application container.

```html
<html lang="en" data-appearance="celadon" data-theme="light">
```

| Appearance | Treatment |
| --- | --- |
| hanji | Fine paper lines and the original landscape |
| celadon | Porcelain, arched art and soft panels |
| najeon | Inlaid shell and square lacquer edges |
| moonlit-ink | Moonlight over layered ridges |
| dancheong | Repeating painted bands and crisp controls |
| maehwa | Plum branches and alternating corners |
| lotus | Petal canopy and rounded upper panel corners |

StillHero and ClearPricing retain the three-file registry format and share an identical foundation module. Their optional CSS variables also work without documentation styles. Keep explicit rounded controls and semantic states when adding new material rules.

### Installation with published packages

The registry pins token 2.1.3 and Web/React 1.0.1. In an existing React app with CSS Modules, install those dependencies and copy the files for each free block from the matching registry JSON. Preserve the relative filenames and keep one shared foundation.module.css. For the local preview copy packages/docs/dist/themes/materials.css into the app and replace the final import above with `import './materials.css';`. Use one theme stylesheet. The current online copy may differ from the local build. For repeatable installs keep the registry JSON and CSS from the same build together. The optional themes.css package entry was tested using local tarballs and is not assumed available in the published token package.

### Verification

Run after building the token, Web, React and docs packages. On Windows the material scripts default to Edge. Set ASHARYU_BROWSER_CHANNEL=msedge for verify-free-gallery.mjs.

- `node scripts/verify-material-components.mjs` compares selected computed styles on 36 components across both adapters, seven appearances, two modes and 1280/390 widths. The 2,016 renders include a primary badge and default button contrast check (minimum 6.03:1). Additional checks cover rounded CSS overrides, checkbox Space, focus and reduced motion. The fixture confines modal overlays to their cells.
- `node scripts/verify-material-docs.mjs` captures six representative views across four languages, checks width and exercises the live modal using Enter and Escape.
- `node scripts/verify-material-themes.mjs` checks 32 block renders and artwork decoding. `node scripts/verify-free-gallery.mjs` checks 64 gallery combinations and 16 teaser combinations with purchase and paid download controls absent.
- `node scripts/verify-material-consumer.mjs` bundles the free registry sources against local packages. For an installed build run `node scripts/verify-package-consumer.mjs --offline` with cached dependencies, set ASHARYU_PACKED_CONSUMER to the reported installation directory and rerun the material consumer. It compares packed themes.css against the docs download byte for byte.
- To check published pins, set that variable to a clean directory containing node_modules with React, React DOM and the three pinned registry packages. Run `node scripts/verify-material-consumer.mjs --standalone`. Both installed paths passed 14 material/mode combinations on React 19. Set ASHARYU_FREE_REFERENCE to a local final-parity.json report to compare 40 installed combinations against gallery measurements. The 64 gallery comparisons cover the five free choices and Original fallback under each seasonal host, light and dark, 720 and 390 CSS pixels, and both blocks. They compare text, dimensions and selected computed styles. These checks do not cover every prop or paid block.


## SVG provenance

Copied byte-for-byte from the original private gallery decorative assets used by its tile backgrounds, not from a third-party site or protected art reference. The three assets have no external resource dependencies. SHA-256:

- night-crossing.svg: `4b541ef1b72e6f488c750c98f18d63db4a46e8e98b29d63cb51ee48c955f082c`
- porcelain.svg: `d35f5a1b42bce053f0852b3c603eede144d948a0dc178749c269ef2f55773736`
- shellwork.svg: `476a577b0f53acfa5019634ccc2665d04f94a52a427392f88545687005da2b0a`

- najeon-inlay.svg: converted from the original NajeonInlay SVG in the gallery's Appearance.tsx; identical geometry, fixed original motif palette, no third-party artwork. Used in the documentation exhibition header.

The public docs build copies the generated stylesheet to /themes/materials.css. Dancheong, Maehwa and Lotus use new decorative vectors from packages/design-token/src/material-assets. The private paid gallery remains separate. Only the public/free registry code and optional material stylesheet are shared with the two free gallery previews.
