import { registerWebComponent } from '../../core/createWebComponent';
import { MultiSelectSpec, type MultiSelectProps } from './multi-select.spec';

export { MultiSelectSpec, type MultiSelectProps };
export type { MultiSelectLabels, MultiSelectEvents } from './multi-select.spec';
export type { MultiSelectOption, MultiSelectFilter } from './model';
export const AshMultiSelect = registerWebComponent(MultiSelectSpec);

export interface MultiSelectElement extends HTMLElement {
  setProps(props: Partial<MultiSelectProps>): void;
}

export const MultiSelect: JSX.Component<MultiSelectProps> = props => {
  const element = document.createElement(MultiSelectSpec.name) as MultiSelectElement;
  element.setProps(props);
  return element;
};

export default MultiSelect;
