export interface MultiSelectOption {
  value: string;
  label: string;
  group?: string;
  keywords?: readonly string[];
  disabled?: boolean;
}

export type MultiSelectFilter = (option: MultiSelectOption, query: string) => boolean;

const nonblank = (value: unknown) => typeof value === 'string' && !!value.trim();

export function selectionModel(options: readonly MultiSelectOption[], selectedValues: readonly string[]) {
  if (!Array.isArray(options) || !Array.isArray(selectedValues)) return null;
  const byValue = new Map<string, MultiSelectOption>();
  for (const option of options) {
    if (!option || !nonblank(option.value) || !nonblank(option.label) || byValue.has(option.value)
      || (option.group !== undefined && typeof option.group !== 'string')
      || (option.disabled !== undefined && typeof option.disabled !== 'boolean')
      || (option.keywords !== undefined && (!Array.isArray(option.keywords)
        || [...option.keywords].some(word => typeof word !== 'string')))) return null;
    byValue.set(option.value, option);
  }
  const selected = new Set<string>();
  for (const value of selectedValues) {
    if (!nonblank(value) || selected.has(value)) return null;
    selected.add(value);
  }
  function toggle(value: string) {
    const option = byValue.get(value);
    if (option?.disabled) return;
    if (selected.has(value)) return selectedValues.filter(item => item !== value);
    if (option) return [...selectedValues, value];
    return undefined;
  }
  return { byValue, selected, toggle };
}
