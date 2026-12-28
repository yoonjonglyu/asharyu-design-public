# MultiSelect

Use MultiSelect to build an ordered set of choices. Use CommandPalette when a choice runs an action.

## Web and vanilla JSX

```ts
import 'asharyu-design-token/index.css';
import 'asharyu-design-web/styles.css';
import { MultiSelect } from 'asharyu-design-web';

const field = MultiSelect({
  label: 'Studio supplies',
  placeholder: 'Search supplies',
  options: [
    { value: 'brush', label: 'Brush', group: 'Tools', keywords: ['ink'] },
    { value: 'rice', label: 'Rice paper', group: 'Paper' },
    { value: 'stone', label: 'Inkstone', group: 'Tools', disabled: true },
  ],
  selectedValues: ['brush'],
}) as import('asharyu-design-web').MultiSelectElement;

field.addEventListener('selection-change', event => {
  const values = (event as CustomEvent<string[]>).detail;
  field.setProps({ selectedValues: values });
});
document.body.append(field);
```

The factory and vanilla JSX use the registered `<ash-multi-select>` element. For an existing element pass objects and arrays through `setProps`. The spec is exported as `MultiSelectSpec`.

## React

```tsx
import { useState } from 'react';
import 'asharyu-design-token/index.css';
import 'asharyu-design-react/styles.css';
import { MultiSelect } from 'asharyu-design-react';

export function Supplies() {
  const [values, setValues] = useState<string[]>([]);
  return <MultiSelect label="Supplies" selectedValues={values}
    options={[{ value: 'brush', label: 'Brush' }, { value: 'rice', label: 'Rice paper' }]}
    onSelectionChange={setValues} />;
}
```

## Contract

| Web event | React callback | Payload |
| --- | --- | --- |
| `selection-change` | `onSelectionChange` | A fresh `string[]` containing the entire proposed selection in chip order |
| `query-change` | `onQueryChange` | The raw local search string after composition |

Both events bubble and are composed. Accept a proposal by supplying new `selectedValues`. Ignore it to decline. Adding appends one value. Removing preserves the order of the others. Filtering, closing and prop updates never propose a selection. Search text stays in place for repeated picks.

Supply a visible `label`, `options` and `selectedValues`. Values are unique nonblank case-sensitive strings. Labels must be nonblank and may repeat. Labels, groups and chips render as text. An unknown selected value remains visible and removable by its raw value. A disabled option stays visible and locked even when selected. Set `disabled` to lock the entire field. Invalid or duplicate data disables interaction until corrected.

Search trims the query, normalizes Unicode to NFC and compares lowercase literal substrings against labels, groups and keywords. Supply a pure `filter(option, rawQuery) => boolean` to replace matching, including for an empty query. Groups follow first matching occurrence. Supply `placeholder` and any of `labels.remove`, `labels.empty`, `labels.invalid`, `labels.unavailable` for localization.

Focus opens the list with the first enabled match active. ↑ and ↓ wrap through enabled matches. Enter toggles the active value. Escape closes the list. Tab and Shift+Tab follow document order. Use Enter, Space or a tap on a removal button to remove a chip. Selection and active focus are independent.
