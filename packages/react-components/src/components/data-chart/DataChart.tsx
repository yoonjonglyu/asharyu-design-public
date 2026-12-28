import React, { forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import { DataChartSpec, type DataChartElement, type DataChartProps as WebDataChartProps } from 'asharyu-design-web';

export { DataChartSpec, type DataChartElement, type WebDataChartProps };
export type { DataChartPoint } from 'asharyu-design-web';

export interface DataChartProps extends WebDataChartProps {
  id?: string;
  className?: string;
  style?: React.CSSProperties;
}

const useHostEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export const DataChart = forwardRef<DataChartElement, DataChartProps>(({
  id, className, style, caption, points, locale, unit, categoryLabel, valueLabel,
  missingText, emptyText, invalidText,
}, ref) => {
  const host = useRef<DataChartElement>(null);
  useImperativeHandle(ref, () => host.current!, []);
  useHostEffect(() => {
    host.current!.setProps({ caption, points, locale, unit, categoryLabel, valueLabel,
      missingText, emptyText, invalidText });
  }, [caption, points, locale, unit, categoryLabel, valueLabel, missingText, emptyText, invalidText]);
  return React.createElement(DataChartSpec.name, { ref: host, id, class: className, style });
});

DataChart.displayName = 'DataChart';
export default DataChart;
