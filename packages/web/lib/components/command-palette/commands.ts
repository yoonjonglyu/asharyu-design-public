export interface CommandOption {
  /** Stable and unique within this palette. */
  value: string;
  label: string;
  group?: string;
  keywords?: readonly string[];
  disabled?: boolean;
}

export type CommandFilter = (option: CommandOption, query: string) => boolean;

const normalize = (text: string) => text.normalize('NFC').toLowerCase();

export function commandResults(options: readonly CommandOption[], query: string, filter?: CommandFilter) {
  const needle = normalize(query.trim());
  const groups = new Map<string, CommandOption[]>();
  for (const option of options) {
    const matches = filter
      ? filter(option, query)
      : !needle || [option.label, option.group ?? '', ...option.keywords ?? []]
          .some(text => normalize(text).includes(needle));
    if (!matches) continue;
    const name = option.group ?? '';
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name)!.push(option);
  }
  // Keyboard order must follow the rendered groups even for interleaved input.
  const enabled = Array.from(groups.values()).flat().filter(option => !option.disabled);
  return { groups, enabled };
}

export function activeCommand(enabled: CommandOption[], value?: string, step = 0) {
  if (!enabled.length) return undefined;
  const index = enabled.findIndex(option => option.value === value);
  if (index < 0) return step < 0 ? enabled.at(-1) : enabled[0];
  return enabled[(index + step + enabled.length) % enabled.length];
}
