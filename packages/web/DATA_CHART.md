# DataChart

Use one ordered series to compare up to 64 categories in the same unit.
Supply immutable points with unique nonblank string keys, nonblank labels
and finite numbers or explicit nulls. Replace the array on updates.
A null keeps the category with a missing label and no bar. Omitted values,
duplicate keys, malformed rows, invalid locale syntax and oversized arrays
reject the series. An empty array shows the empty state.

Load `asharyu-design-token/index.css` then the component package's styles.
This example uses Asharyu spacing tokens in rem.

```tsx
import { DataChart } from 'asharyu-design-react';

const points = [
  { key: 'fine', label: 'Fine', value: 0.5 },
  { key: 'base', label: 'Base', value: 1 },
  { key: 'void', label: 'Void', value: 1.5 },
];
const props = { caption: 'Spacing', unit: 'rem', points };
const chart = <DataChart {...props} />;
```

For vanilla JSX import DataChart from `asharyu-design-web` with the same props.
For the registered element pass structured data through setProps.

```ts
import { DataChartSpec, type DataChartElement } from 'asharyu-design-web';

const element = document.createElement(DataChartSpec.name) as DataChartElement;
element.setProps(props);
document.body.append(element);
element.setProps({ points: [] });
```

The required caption names the chart and native table. Optional unit labels
the axis and value column without converting numbers. Locale uses Intl.NumberFormat
with up to 17 significant digits and scientific notation for nonzero magnitudes
below 0.0001 or at least 1 billion. Supply categoryLabel, valueLabel, missingText,
emptyText and invalidText to translate the English defaults.

Bars start at zero. Mixed signs use symmetric limits. Single-sign data runs
between zero and the observed extreme. All-zero data has one tick. An all-null
series retains the rows without a numeric axis. Very small proportions can fall
below display precision. Read the direct labels or the always-visible native
table for those values. The visual plot is hidden from assistive technology
to avoid repeating rows. This static chart has no selection, events or animation.

Run the model tests from the repository root with
`node --experimental-strip-types --test packages/web/__tests__/data-chart.test.mjs`.
With current token and Web builds and Edge available, the separate fixture is
`node --test packages/web/__tests__/data-chart.browser.test.mjs`.
