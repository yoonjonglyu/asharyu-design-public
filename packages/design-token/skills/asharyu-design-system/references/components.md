# Asharyu component API and usage

Inspect the installed package manifest, exports and TypeScript definitions first. The source entry points `packages/web/lib/index.ts` and `packages/react-components/src/index.ts` expose 29 UI components in the same component families. This is an API map for selection, not a promise that every version or framework uses identical props/events. Prefer an existing component to reimplementing styles. Vue can use standard custom elements; do not assume an Asharyu Vue package exists.

## Styles and setup

Import the published token CSS once, before component styles:

```ts
import 'asharyu-design-token/index.css';
// Only when the corresponding package is installed:
import 'asharyu-design-web/styles.css';
```

The current public stylesheet export is styles.css (with the legacy deep path retained); the original Web package emits `dist/asharyu-design-web.css`; choose the documented public CSS export if the installed package exposes one. React and custom elements use the shared styles. No published component package assumed by this guide: when not installed or inaccessible, use native elements with the token CSS, as in [the runnable example](examples/README.md). Do not rely on CSS being injected by importing components.

## Component selection (actual exports)

| Use | Exports | Key guidance |
| --- | --- | --- |
| Foundation | Box, Surface, Layout, Divider, Typography | Use for grouping, page structure, thin separators and type levels. Typography supports variant h1–h6, body1–3, subtitle1–3, button, caption, overline; as selects the semantic tag. |
| Actions | Button | variant primary, secondary, danger, ghost and wood/fire/earth/metal/water; size sm/md/lg; pressure light/heavy/dynamic; kiun gentle/sharp/spread; disabled; avoid unrelated ornamental color. |
| Status | Badge, Tag, Alert, Progress, Loading, Toast, showToast | Badge variant wood/fire/earth/metal/water/nok/primary/secondary/danger/info/success; select status by semantics, not random palette. Use an alert or live status region rather than visual-only feedback. |
| Data | Card, Avatar, Accordion | Card title/subtitle/children/footer/elevation; use real grouping and metadata. Put interactive elements inside a card, rather than making an inaccessible clickable div. |
| Form | Field, Input, Textarea, TextField, Select, Checkbox, Radio, Switch, Slider | Field label/id/helperText/errorMessage; Input id/name/value/defaultValue (React)/placeholder/disabled/readOnly; Select options [{label,value,disabled?}], value/defaultValue; Checkbox checked/defaultChecked/label/onChange. Test control callback payloads for the actual adapter; web emits custom events, React callbacks are framework-specific. |
| Navigation/overlay | Navigation, NavigationItem, Modal, Popover, Tooltip | Modal isOpen/title/onClose/closeOnEsc/closeOnOverlayClick/footer; supply an accessible title, focus containment/restoration, keyboard escape; menus and tooltips should be accessible by keyboard. |

### React example (installed library)
```tsx
import 'asharyu-design-token/index.css';
import 'asharyu-design-react/styles.css';
import { Button, Card, Typography } from 'asharyu-design-react';

export function PracticeSummary({ onStart }: { onStart: () => void }) {
  return (
    <Card title="Next session">
      <Typography variant="body1" as="p">Twenty minutes of quiet practice.</Typography>
      <Button variant="primary" size="md" onClick={onStart}>Start practice</Button>
    </Card>
  );
}
```

### Custom Elements / Vue example (installed web library)

Load the web package in the client application's entry; inspect version-specific registration behavior. This produces a standard custom element, not a React component. For non-primitive props, use the element's documented property or setProps API after mounting; never stringify a list.

```ts
import 'asharyu-design-token/index.css';
import 'asharyu-design-web/styles.css';
import 'asharyu-design-web';
```
```html
<ash-button variant="primary" size="md">Start practice</ash-button>
```
Use framework-specific custom-element configuration if required, ensure events are handled once, and verify SSR support for the installed build. If accessibility or native form behavior is inadequate, use a native control with tokens instead.

## Fallback CSS for semantic HTML

Use these only when a compatible component is not available. The published tokens define CSS variables; no hardcoded brand colors or unverified private token names. Set global shell/page layout separately according to [page recipes](page-recipes.md).

```css
.asharyu-action {
  font: inherit;
  min-height: 44px;
  padding: var(--asharyu-spacing-fine) var(--asharyu-spacing-base);
  border: var(--asharyu-stroke-weight-fine) solid var(--asharyu-color-semantic-action-primary);
  background: var(--asharyu-color-semantic-action-subtle);
  color: var(--asharyu-color-semantic-text);
  border-radius: var(--asharyu-radius-gentle);
  transition: var(--asharyu-interaction-flow-sang-saeng);
}
.asharyu-action:focus-visible {
  outline: 2px solid var(--asharyu-color-semantic-text);
  outline-offset: 3px;
}
.asharyu-panel {
  min-width: 0;
  background: var(--asharyu-color-semantic-scale-soft);
  border: var(--asharyu-stroke-weight-sharp) solid var(--asharyu-color-semantic-border-primary);
  border-radius: var(--asharyu-radius-gentle);
  padding: var(--asharyu-spacing-void);
}
@media (prefers-reduced-motion: reduce) {
  .asharyu-action { transition: none; }
}
```

Use semantic elements and associated visible labels; native `<dialog>` when suitable, tested focus restoration and naming; true buttons for action; anchors for navigation; fieldsets for grouped choices; accessible state announcements. Use local dimensions only for geometry or focus/accessibility, not hardcoded visual token replacements.
