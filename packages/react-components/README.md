# asharyu-design-react

React 18/19 components adopting Asharyu's Korean ink-wash aesthetic and shared Web component specifications. Components are native React implementations; the Web package supplies shared specifications and styling.

## Install (after public release)

```sh
npm install asharyu-design-react@1.0.1 asharyu-design-token@2.1.3 react react-dom
```

Import both stylesheets once at the application root (e.g. root layout or main entry):

```tsx
import 'asharyu-design-token/index.css';
import 'asharyu-design-react/styles.css';
import { Button, Card } from 'asharyu-design-react';

export function Example() {
  return (
    <Card>
      <Button variant="wood">Continue</Button>
    </Card>
  );
}
```

The CSS bundle matches the Web package. Do not import both component stylesheets in the same application. ESM and CommonJS entries include compatible TypeScript declarations. Components that use hooks, DOM events, or browser effects belong in a client component when used in React Server Components (e.g. a local file with `"use client"`). Server HTML rendering with ReactDOM is supported without relying on browser globals at import time.

The package does not bundle React or ReactDOM. React and ReactDOM 18/19 must be provided by the application. The Web package is a shared dependency and is installed automatically. Token 2.1.3 remains the shared styling contract.

See the [Asharyu docs](https://docs.ryuislabs.com/docs) and source component definitions for props and usage.

Apache-2.0.
