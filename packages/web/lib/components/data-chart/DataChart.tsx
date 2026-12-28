import { registerWebComponent } from '../../core/createWebComponent';
import { DataChartSpec, type DataChartProps } from './data-chart.spec';

export { DataChartSpec, type DataChartProps };
export type { DataChartPoint } from './model';

export const AshDataChart = registerWebComponent(DataChartSpec);

export interface DataChartElement extends HTMLElement {
  setProps(props: Partial<DataChartProps>): void;
}

export const DataChart: JSX.Component<DataChartProps> = props => {
  const element = document.createElement(DataChartSpec.name) as DataChartElement;
  element.setProps(props);
  return element;
};

export default DataChart;
