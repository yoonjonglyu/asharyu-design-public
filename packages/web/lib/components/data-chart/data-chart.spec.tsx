import type { ComponentSpec } from '../../core/spec';
import { chartModel, hasText, type DataChartPoint } from './model';
import './data-chart.css';

export interface DataChartProps {
  caption: string;
  points: readonly DataChartPoint[];
  unit?: string;
  locale?: string;
  categoryLabel?: string;
  valueLabel?: string;
  missingText?: string;
  emptyText?: string;
  invalidText?: string;
}

const defaults = {
  caption: '', points: [], unit: '', categoryLabel: 'Category', valueLabel: 'Value',
  missingText: 'No measurement', emptyText: 'No data', invalidText: 'Invalid chart data',
};

export const DataChartSpec: ComponentSpec<DataChartProps> = {
  name: 'ash-data-chart',
  defaultProps: defaults,
  render(props) {
    const { caption, points, locale, unit = '' } = props;
    const copy = (key: 'categoryLabel' | 'valueLabel' | 'missingText' | 'emptyText' | 'invalidText') =>
      hasText(props[key]) ? props[key] : defaults[key];
    const model = chartModel(points, locale);
    if (!hasText(caption) || typeof unit !== 'string' || model.status !== 'ready') {
      const empty = hasText(caption) && typeof unit === 'string' && model.status === 'empty';
      return <div className="ash-data-chart" role="status">
        {hasText(caption) && <strong>{caption}</strong>}
        <div>{copy(empty ? 'emptyText' : 'invalidText')}</div>
      </div>;
    }

    const heading = unit.trim() ? `${copy('valueLabel')} (${unit.trim()})` : copy('valueLabel');
    return <figure className="ash-data-chart">
      <figcaption>{caption}</figcaption>
      <div aria-hidden="true">
        <div className="chart-heading">{heading}</div>
        {model.ticks.length > 0 && <div className="chart-axis" dir="ltr">
          {model.ticks.map(text => <span>{text}</span>)}
        </div>}
        {model.rows.map(row => <div className="chart-row" data-key={row.key}>
          <div className="chart-label"><span>{row.label}</span><strong>{row.text ?? copy('missingText')}</strong></div>
          {row.text !== null && <div className="chart-track" dir="ltr">
            {row.width > 0 && <span className={row.negative ? 'chart-bar negative' : 'chart-bar'}
              style={{ left: row.start + '%', width: row.width + '%' }} />}
            {model.ticks.length === 3 && <span className="chart-mid" />}
            <span className="chart-zero" style={{ left: model.zero + '%' }} />
          </div>}
        </div>)}
      </div>
      <table>
        <caption>{caption}</caption>
        <thead><tr><th scope="col">{copy('categoryLabel')}</th><th scope="col">{heading}</th></tr></thead>
        <tbody>{model.rows.map(row => <tr data-key={row.key}>
          <th scope="row">{row.label}</th><td>{row.text ?? copy('missingText')}</td>
        </tr>)}</tbody>
      </table>
    </figure>;
  },
};
