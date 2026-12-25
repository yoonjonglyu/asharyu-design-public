# Semantic Token Contract

Generated from the TypeScript token source; edit the source or role guidance, not this file.

Choose the role first, then an intensity level. Check contrast and provide non-color feedback where needed. CSS variables automatically follow the theme.

| CSS variable | Light | Dark | Use | Avoid |
| --- | --- | --- | --- | --- |
| `--asharyu-color-semantic-scale-subtle` | `#ffffff` | `#000000` | Neutral hierarchy and intensity | Do not encode action or danger by neutrality alone. |
| `--asharyu-color-semantic-scale-soft` | `#fefdfa` | `#060606` | Neutral hierarchy and intensity | Do not encode action or danger by neutrality alone. |
| `--asharyu-color-semantic-scale-primary` | `#fdfaf4` | `#0c0c0c` | Neutral hierarchy and intensity | Do not encode action or danger by neutrality alone. |
| `--asharyu-color-semantic-scale-deep` | `#f7f2e1` | `#1a1a1a` | Neutral hierarchy and intensity | Do not encode action or danger by neutrality alone. |
| `--asharyu-color-semantic-scale-sharp` | `#f1ebd0` | `#333333` | Neutral hierarchy and intensity | Do not encode action or danger by neutrality alone. |
| `--asharyu-color-semantic-background` | `#fdfaf4` | `#0c0c0c` | Main page canvas | Do not use as a state indicator. |
| `--asharyu-color-semantic-text` | `#0c0c0c` | `#fdfaf4` | Default readable text | Do not substitute a raw palette color for body text. |
| `--asharyu-color-semantic-stroke` | `#000000` | `#ffffff` | Expressive ink outlines | Do not substitute for all subtle dividers. |
| `--asharyu-color-semantic-action-subtle` | `#ECF2F6` | `#3E6586` | Primary actions, selected or interactive states | Do not use for destructive actions. |
| `--asharyu-color-semantic-action-soft` | `#AEC6D7` | `#5C83A2` | Primary actions, selected or interactive states | Do not use for destructive actions. |
| `--asharyu-color-semantic-action-primary` | `#7BA2BE` | `#AEC6D7` | Primary actions, selected or interactive states | Do not use for destructive actions. |
| `--asharyu-color-semantic-action-deep` | `#5C83A2` | `#7BA2BE` | Primary actions, selected or interactive states | Do not use for destructive actions. |
| `--asharyu-color-semantic-action-sharp` | `#3E6586` | `#ECF2F6` | Primary actions, selected or interactive states | Do not use for destructive actions. |
| `--asharyu-color-semantic-danger-subtle` | `#F4E7E7` | `#853131` | Errors, destructive actions, urgent warnings | Do not use for ordinary primary actions. |
| `--asharyu-color-semantic-danger-soft` | `#DDA8A8` | `#A74E4E` | Errors, destructive actions, urgent warnings | Do not use for ordinary primary actions. |
| `--asharyu-color-semantic-danger-primary` | `#C96B6B` | `#DDA8A8` | Errors, destructive actions, urgent warnings | Do not use for ordinary primary actions. |
| `--asharyu-color-semantic-danger-deep` | `#A74E4E` | `#C96B6B` | Errors, destructive actions, urgent warnings | Do not use for ordinary primary actions. |
| `--asharyu-color-semantic-danger-sharp` | `#853131` | `#F4E7E7` | Errors, destructive actions, urgent warnings | Do not use for ordinary primary actions. |
| `--asharyu-color-semantic-surface-subtle` | `#F6F1E3` | `#917D47` | Container backgrounds and visual hierarchy | Do not use as the sole state indicator. |
| `--asharyu-color-semantic-surface-soft` | `#E8DDBF` | `#B5A16B` | Container backgrounds and visual hierarchy | Do not use as the sole state indicator. |
| `--asharyu-color-semantic-surface-primary` | `#D9C58F` | `#E8DDBF` | Container backgrounds and visual hierarchy | Do not use as the sole state indicator. |
| `--asharyu-color-semantic-surface-deep` | `#B5A16B` | `#D9C58F` | Container backgrounds and visual hierarchy | Do not use as the sole state indicator. |
| `--asharyu-color-semantic-surface-sharp` | `#917D47` | `#F6F1E3` | Container backgrounds and visual hierarchy | Do not use as the sole state indicator. |
| `--asharyu-color-semantic-border-subtle` | `#FAFAFA` | `#A2A2A2` | Separators and control boundaries | Do not assume every level has sufficient text contrast. |
| `--asharyu-color-semantic-border-soft` | `#F2F2F2` | `#C2C2C2` | Separators and control boundaries | Do not assume every level has sufficient text contrast. |
| `--asharyu-color-semantic-border-primary` | `#E2E2E2` | `#F2F2F2` | Separators and control boundaries | Do not assume every level has sufficient text contrast. |
| `--asharyu-color-semantic-border-deep` | `#C2C2C2` | `#E2E2E2` | Separators and control boundaries | Do not assume every level has sufficient text contrast. |
| `--asharyu-color-semantic-border-sharp` | `#A2A2A2` | `#FAFAFA` | Separators and control boundaries | Do not assume every level has sufficient text contrast. |
| `--asharyu-color-semantic-info-subtle` | `#999999` | `#111111` | Informational feedback | Do not use for errors or destructive actions. |
| `--asharyu-color-semantic-info-soft` | `#555555` | `#222222` | Informational feedback | Do not use for errors or destructive actions. |
| `--asharyu-color-semantic-info-primary` | `#333333` | `#555555` | Informational feedback | Do not use for errors or destructive actions. |
| `--asharyu-color-semantic-info-deep` | `#222222` | `#333333` | Informational feedback | Do not use for errors or destructive actions. |
| `--asharyu-color-semantic-info-sharp` | `#111111` | `#999999` | Informational feedback | Do not use for errors or destructive actions. |
| `--asharyu-color-semantic-status-success-subtle` | `#E7F0E6` | `#698C64` | Successful outcome | Do not use for errors. |
| `--asharyu-color-semantic-status-success-soft` | `#CDDAC9` | `#8AA885` | Successful outcome | Do not use for errors. |
| `--asharyu-color-semantic-status-success-primary` | `#ACC4A6` | `#CDDAC9` | Successful outcome | Do not use for errors. |
| `--asharyu-color-semantic-status-success-deep` | `#8AA885` | `#ACC4A6` | Successful outcome | Do not use for errors. |
| `--asharyu-color-semantic-status-success-sharp` | `#698C64` | `#E7F0E6` | Successful outcome | Do not use for errors. |
| `--asharyu-color-semantic-status-alert-hover-subtle` | `#F2E5E5` | `#915555` | Hover feedback for alert actions | Do not use for unrelated neutral hover states. |
| `--asharyu-color-semantic-status-alert-hover-soft` | `#E5C7C7` | `#B37D7D` | Hover feedback for alert actions | Do not use for unrelated neutral hover states. |
| `--asharyu-color-semantic-status-alert-hover-primary` | `#D6A6A6` | `#E5C7C7` | Hover feedback for alert actions | Do not use for unrelated neutral hover states. |
| `--asharyu-color-semantic-status-alert-hover-deep` | `#B37D7D` | `#D6A6A6` | Hover feedback for alert actions | Do not use for unrelated neutral hover states. |
| `--asharyu-color-semantic-status-alert-hover-sharp` | `#915555` | `#F2E5E5` | Hover feedback for alert actions | Do not use for unrelated neutral hover states. |
| `--asharyu-color-semantic-status-action-focus-subtle` | `#E6EEF4` | `#668194` | Focus feedback for actions | Do not suppress keyboard focus. |
| `--asharyu-color-semantic-status-action-focus-soft` | `#CEDAE3` | `#8AA1B2` | Focus feedback for actions | Do not suppress keyboard focus. |
| `--asharyu-color-semantic-status-action-focus-primary` | `#AFC2D0` | `#CEDAE3` | Focus feedback for actions | Do not suppress keyboard focus. |
| `--asharyu-color-semantic-status-action-focus-deep` | `#8AA1B2` | `#AFC2D0` | Focus feedback for actions | Do not suppress keyboard focus. |
| `--asharyu-color-semantic-status-action-focus-sharp` | `#668194` | `#E6EEF4` | Focus feedback for actions | Do not suppress keyboard focus. |
| `--asharyu-color-semantic-status-sub-surface-subtle` | `#D0CCBE` | `#544D3C` | Secondary or nested surfaces | Do not use as the primary page canvas. |
| `--asharyu-color-semantic-status-sub-surface-soft` | `#AFA895` | `#6D654E` | Secondary or nested surfaces | Do not use as the primary page canvas. |
| `--asharyu-color-semantic-status-sub-surface-primary` | `#867D61` | `#AFA895` | Secondary or nested surfaces | Do not use as the primary page canvas. |
| `--asharyu-color-semantic-status-sub-surface-deep` | `#6D654E` | `#867D61` | Secondary or nested surfaces | Do not use as the primary page canvas. |
| `--asharyu-color-semantic-status-sub-surface-sharp` | `#544D3C` | `#D0CCBE` | Secondary or nested surfaces | Do not use as the primary page canvas. |
| `--asharyu-color-semantic-status-info-active-subtle` | `#D1BFC0` | `#4C2628` | Active informational feedback | Do not use for destructive actions. |
| `--asharyu-color-semantic-status-info-active-soft` | `#A9898B` | `#653A3D` | Active informational feedback | Do not use for destructive actions. |
| `--asharyu-color-semantic-status-info-active-primary` | `#7E4F53` | `#A9898B` | Active informational feedback | Do not use for destructive actions. |
| `--asharyu-color-semantic-status-info-active-deep` | `#653A3D` | `#7E4F53` | Active informational feedback | Do not use for destructive actions. |
| `--asharyu-color-semantic-status-info-active-sharp` | `#4C2628` | `#D1BFC0` | Active informational feedback | Do not use for destructive actions. |
| `--asharyu-color-semantic-bleed-primary` | `rgba(12, 12, 12, 0.08)` | `rgba(253, 250, 244, 0.12)` | Ink shadow and atmospheric effects | Do not use as foreground text or solid control fill. |
| `--asharyu-color-semantic-bleed-soft` | `rgba(217, 197, 143, 0.15)` | `rgba(123, 162, 190, 0.2)` | Ink shadow and atmospheric effects | Do not use as foreground text or solid control fill. |
