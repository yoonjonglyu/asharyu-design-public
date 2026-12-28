import { registerWebComponent } from '../../core/createWebComponent';
import { CommandPaletteSpec, type CommandPaletteProps } from './command-palette.spec';

export { CommandPaletteSpec, type CommandPaletteProps };
export type { CommandPaletteState } from './command-palette.spec';
export type { CommandOption, CommandFilter } from './commands';

export const AshCommandPalette = registerWebComponent(CommandPaletteSpec);

export interface CommandPaletteElement extends HTMLElement {
  setProps(props: Partial<CommandPaletteProps>): void;
}

export const CommandPalette: JSX.Component<CommandPaletteProps> = props => {
  const element = document.createElement(CommandPaletteSpec.name) as CommandPaletteElement;
  element.setProps(props);
  return element;
};

export default CommandPalette;
