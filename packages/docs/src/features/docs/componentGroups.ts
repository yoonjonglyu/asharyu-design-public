import { SupportedLang, TranslationDictionary } from '../../i18n/translations';
import { dataTableCopy } from './DataTableContents';
import { dataChartCopy } from './DataChartContents';
import { dataHeatmapCopy } from './DataHeatmapContents';
import { treeViewCopy } from './TreeViewContents';
import { notificationListCopy } from './NotificationListContents';
import { multiSelectCopy } from './MultiSelectContents';
import { commandPaletteCopy } from './CommandPaletteContents';
export function getComponentGroups(lang: SupportedLang, t: TranslationDictionary) {return [
{ id: 0, label: ({"en": "Actions & inputs", "ko": "동작과 입력", "ja": "操作と入力", "zh-TW": "操作與輸入"})[lang], items:[{ path: "/docs/button", name: t.nav.button }, { path: "/docs/input", name: t.nav.input }, { path: "/docs/textarea", name: t.nav.textarea }, { path: "/docs/textfield", name: t.nav.textfield }, { path: "/docs/field", name: t.nav.field }, { path: "/docs/select", name: t.nav.select }, { path: "/docs/multi-select", name: multiSelectCopy[lang].title }, { path: "/docs/checkbox", name: t.nav.checkbox }, { path: "/docs/radio", name: t.nav.radio }, { path: "/docs/switch", name: t.nav.switch }, { path: "/docs/slider", name: t.nav.slider }] },
{ id: 1, label: ({"en": "Content & navigation", "ko": "콘텐츠와 탐색", "ja": "コンテンツとナビゲーション", "zh-TW": "內容與導覽"})[lang], items:[{ path: "/docs/card", name: t.nav.card }, { path: "/docs/badge", name: t.nav.badge }, { path: "/docs/tag", name: t.nav.tag }, { path: "/docs/avatar", name: t.nav.avatar }, { path: "/docs/accordion", name: t.nav.accordion }, { path: "/docs/navigation", name: t.nav.navigation }] },
{ id: 2, label: ({"en": "Data & workflow", "ko": "데이터와 작업 흐름", "ja": "データとワークフロー", "zh-TW": "資料與工作流程"})[lang], items:[{ path: "/docs/command-palette", name: commandPaletteCopy[lang].title }, { path: "/docs/data-table", name: dataTableCopy[lang].title }, { path: "/docs/data-chart", name: dataChartCopy[lang].title }, { path: "/docs/data-heatmap", name: dataHeatmapCopy[lang].title }, { path: "/docs/tree-view", name: treeViewCopy[lang].title }] },
{ id: 3, label: ({"en": "Feedback & overlays", "ko": "피드백과 오버레이", "ja": "フィードバックとオーバーレイ", "zh-TW": "回饋與浮層"})[lang], items:[{ path: "/docs/notification-list", name: notificationListCopy[lang].title }, { path: "/docs/alert", name: t.nav.alert }, { path: "/docs/toast", name: t.nav.toast }, { path: "/docs/loading", name: t.nav.loading }, { path: "/docs/progress", name: t.nav.progress }, { path: "/docs/modal", name: t.nav.modal }, { path: "/docs/tooltip", name: t.nav.tooltip }, { path: "/docs/popover", name: t.nav.popover }] }
];}
