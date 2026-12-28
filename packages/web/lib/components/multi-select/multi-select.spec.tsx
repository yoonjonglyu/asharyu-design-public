import type { ComponentSpec, LifecycleContext } from '../../core/spec';
import { activeCommand as navigate, commandResults as search } from '../command-palette/commands';
import { selectionModel, type MultiSelectFilter, type MultiSelectOption } from './model';
import './multi-select.css';

export interface MultiSelectLabels {
  remove: string;
  empty: string;
  invalid: string;
  unavailable: string;
}

export interface MultiSelectProps {
  label: string;
  options: readonly MultiSelectOption[];
  selectedValues: readonly string[];
  disabled?: boolean;
  placeholder?: string;
  labels?: Partial<MultiSelectLabels>;
  filter?: MultiSelectFilter;
}

export interface MultiSelectEvents {
  'selection-change': string[];
  'query-change': string;
}

interface State {
  view?: ReturnType<typeof createView>;
}

let sequence = 0;

function createView(ctx: LifecycleContext<MultiSelectProps, State>) {
  const id = 'ash-multi-select-' + ++sequence;
  const root = document.createElement('div');
  root.className = 'ash-multi-select';
  const label = document.createElement('label');
  const chips = document.createElement('div');
  chips.className = 'ash-multi-chips';
  const input = document.createElement('input');
  input.id = id;
  label.htmlFor = id;
  label.id = id + '-label';
  input.autocomplete = 'off';
  input.setAttribute('role', 'combobox');
  input.setAttribute('aria-autocomplete', 'list');
  const list = document.createElement('div');
  list.id = id + '-list';
  list.setAttribute('role', 'listbox');
  list.setAttribute('aria-labelledby', label.id);
  list.setAttribute('aria-multiselectable', 'true');
  input.setAttribute('aria-controls', list.id);
  const status = document.createElement('div');
  status.setAttribute('role', 'status');
  root.append(label, chips, input, list, status);

  let query = '';
  let composing = false;
  let open = false;
  let active: string | undefined;
  const rows = new Map<string, HTMLElement>();
  let enabled: MultiSelectOption[] = [];
  let model: ReturnType<typeof selectionModel> = null;

  function propose(value: string) {
    if (ctx.props.disabled || composing) return;
    const next = model?.toggle(value);
    if (next) ctx.emit<MultiSelectEvents['selection-change']>('selection-change', next);
  }

  function markActive(step = 0) {
    list.querySelector('[data-active]')?.removeAttribute('data-active');
    active = open ? navigate(enabled, active, step)?.value : undefined;
    const row = active === undefined ? undefined : rows.get(active);
    if (!row) {
      input.removeAttribute('aria-activedescendant');
      return;
    }
    row.dataset.active = '';
    input.setAttribute('aria-activedescendant', row.id);
    const bounds = list.getBoundingClientRect();
    const rect = row.getBoundingClientRect();
    if (rect.top < bounds.top) list.scrollTop += rect.top - bounds.top;
    else if (rect.bottom > bounds.bottom) list.scrollTop += rect.bottom - bounds.bottom;
  }

  function results() {
    const { options, filter, labels } = ctx.props;
    open = open && !input.disabled;
    input.setAttribute('aria-expanded', String(open));
    list.hidden = !open;
    list.replaceChildren();
    rows.clear();
    enabled = [];
    status.textContent = model ? '' : labels?.invalid ?? 'Invalid selection data';
    if (open) {
      const matches = search(options, query, filter);
      enabled = matches.enabled;
      if (!matches.groups.size) status.textContent = labels?.empty ?? 'No matches';
      let index = 0;
      for (const [group, items] of matches.groups) {
        let parent = list;
        if (group) {
          parent = document.createElement('div');
          parent.setAttribute('role', 'group');
          parent.setAttribute('aria-label', group);
          const heading = document.createElement('strong');
          heading.textContent = group;
          heading.setAttribute('aria-hidden', 'true');
          parent.append(heading);
          list.append(parent);
        }
        for (const option of items) {
          const row = document.createElement('div');
          row.id = id + '-option-' + index++;
          row.setAttribute('role', 'option');
          row.setAttribute('aria-selected', String(model!.selected.has(option.value)));
          row.setAttribute('aria-label', option.label);
          row.textContent = option.label;
          if (option.disabled) {
            row.setAttribute('aria-disabled', 'true');
            row.append(' · ' + (labels?.unavailable ?? 'Unavailable'));
          } else {
            row.onclick = () => {
              active = option.value;
              markActive();
              propose(option.value);
            };
          }
          rows.set(option.value, row);
          parent.append(row);
        }
      }
    }
    markActive();
  }

  function update() {
    const props = ctx.props;
    model = selectionModel(props.options, props.selectedValues);
    label.textContent = typeof props.label === 'string' && props.label.trim() || 'Select options';
    input.placeholder = props.placeholder ?? '';
    input.disabled = !!props.disabled || !model;
    const focused = chips.querySelector<HTMLButtonElement>('button:focus');
    let replacement: HTMLButtonElement | undefined;
    chips.replaceChildren();
    if (model) {
      for (const value of model.selected) {
        const option = model.byValue.get(value);
        const name = option?.label ?? value;
        const button = document.createElement('button');
        button.type = 'button';
        button.value = value;
        if (focused?.value === value) replacement = button;
        button.disabled = input.disabled || !!option?.disabled;
        button.textContent = name + (button.disabled ? '' : ' ×');
        button.setAttribute('aria-label', button.disabled ? name : (props.labels?.remove ?? 'Remove') + ' · ' + name);
        button.onmousedown = event => event.preventDefault();
        button.onclick = () => {
          input.focus({ preventScroll: true });
          propose(value);
        };
        chips.append(button);
      }
    }
    if (focused && !input.disabled) {
      (replacement && !replacement.disabled ? replacement : input).focus({ preventScroll: true });
    }
    results();
  }

  function show() {
    if (!open && !input.disabled) {
      open = true;
      results();
    }
  }

  function syncQuery() {
    if (composing || input.disabled || query === input.value) return;
    query = input.value;
    active = undefined;
    open = input.matches(':focus');
    results();
    ctx.emit<MultiSelectEvents['query-change']>('query-change', query);
  }

  list.onmousedown = event => event.preventDefault();
  input.onfocus = input.onclick = show;
  input.onblur = () => { open = false; results(); };
  input.addEventListener('compositionstart', () => { composing = true; });
  input.addEventListener('compositionend', () => { composing = false; syncQuery(); });
  input.oninput = event => { if (!(event as InputEvent).isComposing) syncQuery(); };
  input.onkeydown = event => {
    if (input.disabled || composing || event.isComposing || event.keyCode === 229
      || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const wasOpen = open;
      show();
      if (wasOpen || event.key === 'ArrowUp') markActive(event.key === 'ArrowUp' ? -1 : 1);
    } else if (open && event.key === 'Enter') {
      event.preventDefault();
      if (active !== undefined && !event.repeat) propose(active);
    } else if (open && event.key === 'Escape') {
      event.preventDefault();
      open = false;
      results();
    }
  };
  return { root, update };
}

export const MultiSelectSpec: ComponentSpec<MultiSelectProps, State> = {
  name: 'ash-multi-select',
  defaultProps: { label: 'Select options', options: [], selectedValues: [], disabled: false, placeholder: '' },
  render(_props, state, ctx) {
    const view = state.view ?? createView(ctx);
    if (!state.view) ctx.setState({ view }, { render: false });
    view.update();
    return view.root;
  },
};
