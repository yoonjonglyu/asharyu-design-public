# asharyu-design-web

Asharyu's browser-native Custom Elements and DOM component library, inspired by the Korean ink-wash aesthetic. The design-token package is the shared source of color, typography, spacing, motion, and elevation.

## Install (after public release)

```sh
npm install asharyu-design-web@1.0.1 asharyu-design-token@2.1.3
```

This package supports ESM and CommonJS entry points, and declarations for both. Import the two stylesheets exactly once at the application root (examples use a bundler such as Vite):

```ts
import 'asharyu-design-token/index.css';
import 'asharyu-design-web/styles.css';
import 'asharyu-design-web';
```

```html
<ash-button variant="wood" pressure="heavy">Continue</ash-button>
<ash-badge variant="metal">Draft</ash-badge>
<ash-input placeholder="Name"></ash-input>
```

The browser ESM bundle also registers the custom elements when loaded as a module. Consumers serving package assets directly must expose the two CSS files and `dist/index.es.js` under their own public URLs; a deployment should not expose the entire `node_modules` directory.

## DOM and SSR

The exported component functions create DOM nodes, e.g.:

```ts
import { Button } from 'asharyu-design-web';
document.body.append(Button({ children: 'Continue', variant: 'wood' }));
```

The package can be imported in a Node SSR environment without constructing browser objects. Rendering DOM components and registering custom elements require a browser; do not invoke the DOM functions during server rendering. For React 18/19 use the dedicated React package instead.

Custom elements register on browser import. Because registration is a side effect, the Web entry point deliberately retains registration and is not a tree-shaking contract for individual elements. Use `setProps()` for object or callback props and use the documented kebab-case attribute names for primitive values.

## Component families

- Foundation: Box, Divider, Surface, Layout, Typography
- Actions & data: Button, Badge, Tag, Card, Avatar, Accordion
- Feedback: Alert, Toast, Progress, Loading
- Forms: Field, Input, Textarea, Select, Checkbox, Radio, Switch, Slider, TextField
- Overlays & navigation: Modal, Popover, Tooltip, Navigation, NavigationItem

See the [Asharyu docs](https://docs.ryuislabs.com/docs) and repository for examples and component prop definitions. All components share the existing Asharyu design-token 2.1.3 contract. For Vue and other frameworks, use the native custom elements; there is not a separate Vue package.

## Development

```sh
pnpm --filter asharyu-design-web type-check
pnpm --filter asharyu-design-web build
pnpm --filter asharyu-design-web storybook
```

Apache-2.0.
