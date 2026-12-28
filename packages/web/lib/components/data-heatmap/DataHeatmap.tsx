import { registerWebComponent } from '../../core/createWebComponent';
import { DataHeatmapSpec, type DataHeatmapProps } from './data-heatmap.spec';

export { DataHeatmapSpec, type DataHeatmapProps };
export type { DataHeatmapLabel, DataHeatmapValues } from './model';

export const AshDataHeatmap = registerWebComponent(DataHeatmapSpec);

export interface DataHeatmapElement extends HTMLElement {
  setProps(props: Partial<DataHeatmapProps>): void;
}

export const DataHeatmap: JSX.Component<DataHeatmapProps> = props => {
  const host = document.createElement(DataHeatmapSpec.name) as DataHeatmapElement;
  host.setProps(props);
  return host;
};

export default DataHeatmap;
