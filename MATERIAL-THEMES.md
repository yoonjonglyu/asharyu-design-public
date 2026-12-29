# Material themes (local integration preview)

This first integration reuses the existing private gallery's four signature material profiles (Hanji, Celadon, Najeon, Moonlit Ink), including the three original decorative SVGs below. Only these decorative free-block assets are copied; no paid block or commercial source is included. Dancheong, Plum Blossom and Lotus retain their public palettes for a subsequent full visual pass.

## Consumer contract

Import the base tokens, the selected Web or React stylesheet, then the new optional material layer:

```tsx
import 'asharyu-design-token/index.css';
import 'asharyu-design-react/styles.css';
import 'asharyu-design-token/themes.css';
```

Set `data-appearance="celadon"` (or one of the other six IDs) and `data-theme="light"|"dark"` on the material scope. The existing base token contract is unchanged. The new entry is not deployed or published yet; use the local workspace build for review. The two free registry modules retain their old three-file install contract and fall back without the material layer. The colors, surface geometry and original scene materials are shared with the official documentation; paid gallery integration needs separate parity testing. No purchase or paid content has been enabled.

## SVG provenance

Copied byte-for-byte from the original private gallery decorative assets used by its tile backgrounds, not from a third-party site or protected art reference. The three assets have no external resource dependencies. SHA-256:

- night-crossing.svg: `4b541ef1b72e6f488c750c98f18d63db4a46e8e98b29d63cb51ee48c955f082c`
- porcelain.svg: `d35f5a1b42bce053f0852b3c603eede144d948a0dc178749c269ef2f55773736`
- shellwork.svg: `476a577b0f53acfa5019634ccc2665d04f94a52a427392f88545687005da2b0a`

- najeon-inlay.svg: converted from the original NajeonInlay SVG in the gallery's Appearance.tsx; identical geometry, fixed original motif palette, no third-party artwork. Used in the documentation exhibition header.

Public docs distribution: /themes/materials.css is copied byte-for-byte from the generated token theme stylesheet. It is a standalone download for consumers of the existing npm releases; the new npm export will be published separately after full theme parity verification. The installation registry remains two free blocks, with no Pro source or checkout.
