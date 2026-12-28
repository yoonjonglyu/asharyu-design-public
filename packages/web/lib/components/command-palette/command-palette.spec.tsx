import type { ComponentSpec } from '../../core/spec';
import { activeCommand, commandResults, type CommandFilter, type CommandOption } from './commands';
import './command-palette.css';

export interface CommandPaletteProps {
  options: readonly CommandOption[];
  filter?: CommandFilter;
  label?: string;
  placeholder?: string;
  emptyText?: string;
  disabled?: boolean;
}

export interface CommandPaletteState {
  listId: string;
  query: string;
  open: boolean;
  active?: string;
}

let sequence = 0;

export const CommandPaletteSpec: ComponentSpec<CommandPaletteProps, CommandPaletteState> = {
  name: 'ash-command-palette',
  defaultProps: {
    options: [], label: 'Search commands', placeholder: 'Type a command…',
    emptyText: 'No matching commands', disabled: false,
  },
  initialState: () => ({ listId: `ash-commands-${++sequence}`, query: '', open: false }),
  render(props, state, ctx) {
    const { listId } = state;
    const input = (
      <input role="combobox" type="text" autoComplete="off" aria-label={props.label}
        aria-autocomplete="list" aria-controls={listId} placeholder={props.placeholder}
        disabled={props.disabled} value={state.query} />
    ) as HTMLInputElement;
    const list = <div role="listbox" id={listId} aria-label={props.label} /> as HTMLElement;
    const status = <div role="status" /> as HTMLElement;
    const root = <div className="ash-command">{input}{list}{status}</div>;
    let enabled: CommandOption[] = [];
    let selected: HTMLElement | undefined;
    const rows = new Map<CommandOption, HTMLElement>();

    // Keep the real input (including selection and IME session) across local updates.
    const save = (patch: Partial<CommandPaletteState>) => ctx.setState(patch, { render: false });

    function highlight(option?: CommandOption) {
      selected?.setAttribute('aria-selected', 'false');
      selected = option && rows.get(option);
      save({ active: option?.value });
      if (selected) {
        selected.setAttribute('aria-selected', 'true');
        input.setAttribute('aria-activedescendant', selected.id);
        const bounds = list.getBoundingClientRect();
        const row = selected.getBoundingClientRect();
        if (row.top < bounds.top) list.scrollTop += row.top - bounds.top;
        else if (row.bottom > bounds.bottom) list.scrollTop += row.bottom - bounds.bottom;
      } else {
        input.removeAttribute('aria-activedescendant');
      }
    }

    function choose(option?: CommandOption) {
      if (!option || option.disabled || props.disabled || !ctx.state.open) return;
      show(false);
      ctx.emit('command-select', option.value);
    }

    function show(open: boolean, active?: string, step = 0) {
      open = open && !props.disabled;
      save({ open });
      input.setAttribute('aria-expanded', String(open));
      list.hidden = !open;
      list.replaceChildren();
      rows.clear();
      enabled = [];
      status.textContent = '';
      if (open) {
        const results = commandResults(Array.isArray(props.options) ? props.options : [], input.value, props.filter);
        enabled = results.enabled;
        for (const [name, options] of results.groups) {
          const group = name
            ? <div role="group" aria-label={name}><div aria-hidden="true" className="ash-command-heading">{name}</div></div> as HTMLElement
            : list;
          for (const option of options) {
            const row = (
              <div role="option" id={`${listId}-${rows.size}`} aria-selected="false"
                aria-disabled={String(!!option.disabled)}
                onMouseDown={(event: MouseEvent) => event.preventDefault()}
                onClick={() => choose(option)}>{option.label}</div>
            ) as HTMLElement;
            rows.set(option, row);
            group.append(row);
          }
          if (name) list.append(group);
        }
        if (!rows.size) status.textContent = props.emptyText ?? '';
      }
      highlight(activeCommand(enabled, active, step));
    }

    function expand() {
      if (!ctx.state.open) show(true);
    }
    // setProps replaces the light DOM and restores focus synchronously. Preserve
    // a dismissed list and ignore blur from the outgoing input during that swap.
    let restoring = ctx.element?.querySelector('input') === document.activeElement;
    input.addEventListener('focus', () => {
      if (!restoring) expand();
      restoring = false;
      if (ctx.state.open) highlight(activeCommand(enabled, ctx.state.active));
    });
    input.addEventListener('click', expand);
    input.addEventListener('blur', () => queueMicrotask(() => {
      if (input.isConnected && !input.matches(':focus')) show(false);
    }));
    input.addEventListener('input', () => {
      save({ query: input.value });
      show(true);
      ctx.emit('query-change', input.value);
    });
    input.addEventListener('keydown', event => {
      if (event.isComposing || event.keyCode === 229 || event.defaultPrevented ||
          event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || props.disabled) return;
      const { open, active } = ctx.state;
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        const step = event.key === 'ArrowDown' ? 1 : -1;
        if (open) highlight(activeCommand(enabled, active, step));
        else show(true, undefined, step);
      } else if (open && event.key === 'Enter') {
        event.preventDefault();
        choose(activeCommand(enabled, active));
      } else if (open && event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        show(false);
      }
    });
    show(state.open, state.active);
    return root;
  },
};
