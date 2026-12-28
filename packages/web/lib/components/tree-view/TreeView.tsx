import { registerWebComponent } from '../../core/createWebComponent';
import { TreeViewSpec, type TreeViewProps } from './tree-view.spec';

export { TreeViewSpec, type TreeViewProps };
export type { TreeViewNode } from './model';
export const AshTreeView = registerWebComponent(TreeViewSpec);

export interface TreeViewElement extends HTMLElement {
  setProps(props: Partial<TreeViewProps>): void;
}

export const TreeView: JSX.Component<TreeViewProps> = props => {
  const element = document.createElement(TreeViewSpec.name) as TreeViewElement;
  element.setProps(props);
  return element;
};

export default TreeView;
