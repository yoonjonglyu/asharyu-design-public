# CommandPalette

An inline command search for a toolbar, settings panel or host-owned dialog. The host supplies commands and decides what each value does. No shortcut, network request or navigation is installed by the component.

## Web

Import the token stylesheet once, then the component stylesheet. This example assumes an existing application with a `#commands` mount point and a `#notes` textarea.

```js
import 'asharyu-design-token/index.css';
import 'asharyu-design-web/styles.css';
import { CommandPalette } from 'asharyu-design-web';

const notes = document.querySelector('#notes');
const commands = CommandPalette({
  label: 'Note commands',
  options: [
    { value: 'edit', label: 'Focus notes', group: 'Editor', keywords: ['write'] },
    { value: 'select', label: 'Select all', group: 'Editor' },
    { value: 'print', label: 'Print page', group: 'Page' },
  ],
});
commands.addEventListener('command-select', ({ detail }) => {
  if (detail === 'edit') notes.focus();
  if (detail === 'select') { notes.focus(); notes.select(); }
  if (detail === 'print') window.print();
});
document.querySelector('#commands').append(commands);
```

The functional Web entry returns a live `<ash-command-palette>`. For declarative HTML, import `asharyu-design-web` and call `element.setProps({ options })` after registration. Pass arrays and functions via `setProps`. String attributes include `label`, `placeholder`, and `empty-text`. Remove `disabled` to re-enable.

## React

```tsx
import 'asharyu-design-token/index.css';
import 'asharyu-design-react/styles.css';
import { CommandPalette, type CommandOption } from 'asharyu-design-react';

const themes: CommandOption[] = [
  { value: 'light', group: 'Appearance', label: 'Light', keywords: ['day'] },
  { value: 'dark', group: 'Appearance', label: 'Dark', keywords: ['night'] },
];

export function ThemeCommands() {
  return (
    <CommandPalette
      label="Choose a theme"
      options={themes}
      emptyText="No matching themes"
      onCommandSelect={theme => { document.documentElement.dataset.theme = theme; }}
    />
  );
}
```

The React ref points to the custom element. Use `ref.current?.querySelector('input')?.focus()` from a host-owned trigger. Keep the token theme on an ancestor. Both runtimes use the same CSS and inherit `data-theme="dark"`.

## Contract

- Each option needs a unique stable string `value` and visible `label`. Optional `group` names are collected in first-match order. Optional `keywords` are strings for search. A disabled option remains visible but cannot run. The palette also accepts `disabled`.
- The input owns its text. Default search trims the query and matches a literal, case-insensitive NFC substring of label, group or keywords. For custom search pass a synchronous `filter(option, query)` predicate. To supply prefiltered results, use a stable `filter={() => true}` function and replace `options` from the host. Handle stale responses in the host.
- Web emits bubbling, composed custom events. `query-change` carries the raw input string in `detail` and `command-select` carries only the chosen value. React delivers those strings to `onQueryChange` and `onCommandSelect`. Query updates can include in-progress IME text.
- Focus opens the list and highlights the first enabled result. Up/Down wrap in display order. Enter or click invokes one enabled command. Escape, selection and blur close the list and retain the query. Click, type or use an arrow to reopen. Tab, modified keys and IME confirmation keep native behavior.
- The host controls the actions. Resolve values against known commands before acting. Labels and groups render as text.

## Checks

From the repository root, run `node --experimental-strip-types --test packages/web/__tests__/command-palette.test.mjs` with Node 22.17. After building Web, the palette fixture runs in `pnpm.cmd --filter asharyu-design-web test:browser`.
