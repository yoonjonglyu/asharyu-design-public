import React, { forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import {
  CommandPaletteSpec, type CommandPaletteElement, type CommandPaletteProps as WebCommandPaletteProps,
} from 'asharyu-design-web';

export { CommandPaletteSpec, type CommandPaletteElement, type WebCommandPaletteProps };
export type { CommandOption, CommandFilter } from 'asharyu-design-web';

export interface CommandPaletteProps extends WebCommandPaletteProps {
  id?: string;
  className?: string;
  style?: React.CSSProperties;
  onCommandSelect?: (value: string) => void;
  onQueryChange?: (query: string) => void;
}

const useHostEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export const CommandPalette = forwardRef<CommandPaletteElement, CommandPaletteProps>(({
  id, className, style, options, filter, disabled = false, label, placeholder, emptyText,
  onCommandSelect, onQueryChange,
}, ref) => {
  const host = useRef<CommandPaletteElement>(null);
  useImperativeHandle(ref, () => host.current!, []);

  useHostEffect(() => {
    const defaults = CommandPaletteSpec.defaultProps;
    host.current!.setProps({
      options, filter, disabled,
      label: label ?? defaults?.label,
      placeholder: placeholder ?? defaults?.placeholder,
      emptyText: emptyText ?? defaults?.emptyText,
    });
  }, [options, filter, disabled, label, placeholder, emptyText]);

  useHostEffect(() => {
    const element = host.current!;
    const select = (event: Event) => onCommandSelect?.((event as CustomEvent<string>).detail);
    const query = (event: Event) => onQueryChange?.((event as CustomEvent<string>).detail);
    element.addEventListener('command-select', select);
    element.addEventListener('query-change', query);
    return () => {
      element.removeEventListener('command-select', select);
      element.removeEventListener('query-change', query);
    };
  }, [onCommandSelect, onQueryChange]);

  return React.createElement(CommandPaletteSpec.name, { ref: host, id, class: className, style });
});

CommandPalette.displayName = 'CommandPalette';
export default CommandPalette;
