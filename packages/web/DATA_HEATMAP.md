# DataHeatmap

Use a read-only matrix to compare one measure across two labeled axes. The host supplies the data and units. The component does no fetching, aggregation or conversion.

Load `asharyu-design-token/index.css` before `asharyu-design-web/styles.css`. The Web entry exports `DataHeatmapSpec`, the registered `AshDataHeatmap` constructor in browsers, the vanilla JSX `DataHeatmap` function, and the element, props, label and values types.

```ts
import { DataHeatmap, type DataHeatmapProps, type DataHeatmapElement } from 'asharyu-design-web';

export function mount(parent: HTMLElement, props: DataHeatmapProps) {
  const element = document.createElement('ash-data-heatmap') as DataHeatmapElement;
  element.setProps(props);
  parent.append(element);
  return element;
}

// Equivalent vanilla JSX factory call
export const createMap = (props: DataHeatmapProps) => DataHeatmap(props);
```

For vanilla JSX use `<DataHeatmap {...props} />`. For React import `DataHeatmap` from `asharyu-design-react` and use the same JSX. The adapter forwards a host ref, accepts id, className and style, and passes data through setProps after mount. Replace changed arrays in React. For direct element updates, pass related changes together in one setProps call. The element merges partial props. Supply arrays as properties through setProps.

## Input

- `caption` is a required nonblank string naming the native table and focusable scroll region. Include the measure and unit.
- `rows` and `columns` are required readonly arrays of `DataHeatmapLabel` objects with nonblank string fields `key` and `label`. Use stable keys. Within each axis keys must be unique after trimming and labels unique after trimming, whitespace folding and Unicode NFC normalization. Comparisons are case sensitive. Each axis allows up to 32 entries.
- `values` is a required readonly array of readonly rows. Each position corresponds to the same row and column index in the labels. Supply one finite JavaScript number or `null` per cell. Reorder the matrix when reordering labels.
- Optional strings `rowLabel` and `scaleLabel` default to “Row” and “Value (x), low to high”. Keep x in the legend title when translating. `missingText`, `emptyText` and `invalidText` default to “Missing”, “No data” and “Invalid heatmap data”. Blank overrides use defaults.
- Empty rows with empty values show the empty status. Nonempty rows require columns. Invalid axes, caption, dimensions or values replace the table with an invalid status. Sparse arrays, numeric strings, NaN and infinities are invalid.

## Reading the scale

The observed minimum and maximum across all measured cells define one linear scale. Negative values are supported. Zero is a measured value. Null cells display the missing label without a band. An entirely missing matrix retains its headers and cells without a numeric legend. A constant matrix uses the middle intensity with a single equality label, including for zero.

Five bands divide the observed span into fifths. Cuts use the round-trip decimal representations of the endpoints and round to JavaScript numbers. The legend shows the actual comparisons used for assignment. Each lower bound is inclusive, and the last band includes the maximum. If precision collapses cuts, fewer distinct ranges appear. Adjacent endpoints get separate levels. Every number uses JavaScript string formatting, including scientific notation when needed. Signed zero displays as 0. There is no fixed domain. Compare values across separate matrices using their numbers and legends.

The native table has scoped column and row headers. Focus the labeled region to scroll a wide matrix using browser controls. The heatmap installs no input handlers. See `/docs/data-heatmap` for a localized illustrative example.
