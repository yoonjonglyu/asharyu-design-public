import type { ComponentSpec } from '../../core/spec';
import { hasText, heatmapModel, type DataHeatmapLabel, type DataHeatmapValues } from './model';
import './data-heatmap.css';

export interface DataHeatmapProps {
  caption: string;
  rows: readonly DataHeatmapLabel[];
  columns: readonly DataHeatmapLabel[];
  values: DataHeatmapValues;
  rowLabel?: string;
  scaleLabel?: string;
  missingText?: string;
  emptyText?: string;
  invalidText?: string;
}

const defaults = {
  caption: '', rows: [], columns: [], values: [], rowLabel: 'Row',
  scaleLabel: 'Value (x), low to high', missingText: 'Missing',
  emptyText: 'No data', invalidText: 'Invalid heatmap data',
};

export const DataHeatmapSpec: ComponentSpec<DataHeatmapProps> = {
  name: 'ash-data-heatmap',
  defaultProps: defaults,
  render(props) {
    const { caption, rows, columns, values } = props;
    const copy = (key: 'rowLabel' | 'scaleLabel' | 'missingText' | 'emptyText' | 'invalidText') =>
      hasText(props[key]) ? props[key] : defaults[key];
    const model = heatmapModel(rows, columns, values);
    if (!hasText(caption) || model.status !== 'ready') {
      return <div className="ash-data-heatmap" role="status">
        {hasText(caption) && <strong>{caption}</strong>}
        <div>{copy(hasText(caption) && model.status === 'empty' ? 'emptyText' : 'invalidText')}</div>
      </div>;
    }
    return <div className="ash-data-heatmap">
      <div className="heatmap-caption" aria-hidden="true">{caption}</div>
      {model.bands.length > 0 && <div className="heatmap-scale">
        <strong>{copy('scaleLabel')}</strong>
        {model.bands.map(band => <span data-level={String(band.level)} dir="ltr">{band.range}</span>)}
      </div>}
      <div className="heatmap-scroll" role="region" aria-label={caption} tabIndex={0}>
        <table>
          <caption>{caption}</caption>
          <thead><tr>
            <th scope="col">{copy('rowLabel')}</th>
            {columns.map(column => <th scope="col" data-key={column.key}>{column.label}</th>)}
          </tr></thead>
          <tbody>{rows.map((row, i) => <tr data-key={row.key}>
            <th scope="row">{row.label}</th>
            {model.cells[i]!.map((cell, j) => cell === null
              ? <td data-key={columns[j]!.key}><em>{copy('missingText')}</em></td>
              : <td data-key={columns[j]!.key} data-level={String(cell.level)} dir="ltr">{cell.text}</td>)}
          </tr>)}</tbody>
        </table>
      </div>
    </div>;
  },
};
