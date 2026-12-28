import React, { forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import { DataHeatmapSpec, type DataHeatmapElement, type DataHeatmapProps as WebDataHeatmapProps } from 'asharyu-design-web';

export { DataHeatmapSpec, type DataHeatmapElement, type WebDataHeatmapProps };
export type { DataHeatmapLabel, DataHeatmapValues } from 'asharyu-design-web';

export interface DataHeatmapProps extends WebDataHeatmapProps {
  id?: string;
  className?: string;
  style?: React.CSSProperties;
}

const useHostEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export const DataHeatmap = forwardRef<DataHeatmapElement, DataHeatmapProps>(({
  id, className, style, caption, rows, columns, values, rowLabel, scaleLabel, missingText, emptyText, invalidText,
}, ref) => {
  const host = useRef<DataHeatmapElement>(null);
  useImperativeHandle(ref, () => host.current!, []);
  useHostEffect(() => {
    host.current!.setProps({ caption, rows, columns, values, rowLabel, scaleLabel, missingText, emptyText, invalidText });
  }, [caption, rows, columns, values, rowLabel, scaleLabel, missingText, emptyText, invalidText]);
  return React.createElement(DataHeatmapSpec.name, { ref: host, id, class: className, style });
});

DataHeatmap.displayName = 'DataHeatmap';
export default DataHeatmap;
