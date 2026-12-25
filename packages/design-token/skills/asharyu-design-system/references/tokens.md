# asharyu Design Token Reference

See the generated [Semantic Token Contract](semantic-contract.md) for every semantic role, its exact theme values, and use/avoid guidance.

> 모든 CSS 변수는 `--asharyu-{category}-{path}` 형식을 따르며, JavaScript/TypeScript에서는 `tokens.{category}.{path}`로 접근할 수 있습니다.
> Figma 연동 시 `dist/tokens.json` (Tokens Studio) 및 `dist/figma-variables.json`을 사용합니다.

---

## 1. 색상 토큰 (Color Tokens)

### 원색(原色) — Raw Color Scale
| 기운 | 의미 | 0 (Subtle) | 1 (Soft) | 2 (Primary) | 3 (Deep) | 4 (Sharp) |
|---|---|---|---|---|---|---|
| **양(陽)** | 여백·라이트 배경 | `#ffffff` | `#fefdfa` | `#fdfaf4` | `#f7f2e1` | `#f1ebd0` |
| **음(陰)** | 묵선·다크 배경 | `#333333` | `#1a1a1a` | `#0c0c0c` | `#060606` | `#000000` |
| **목(木)** | Action | `#ECF2F6` | `#AEC6D7` | `#7BA2BE` | `#5C83A2` | `#3E6586` |
| **화(火)** | Danger/Alert | `#F4E7E7` | `#DDA8A8` | `#C96B6B` | `#A74E4E` | `#853131` |
| **토(土)** | Surface/Container | `#F6F1E3` | `#E8DDBF` | `#D9C58F` | `#B5A16B` | `#917D47` |
| **금(金)** | Border/Confirm | `#FAFAFA` | `#F2F2F2` | `#E2E2E2` | `#C2C2C2` | `#A2A2A2` |
| **수(水)** | Navigation/Info | `#999999` | `#555555` | `#333333` | `#222222` | `#111111` |
| **홍(紅)** | Alert-Hover | `#F2E5E5` | `#E5C7C7` | `#D6A6A6` | `#B37D7D` | `#915555` |
| **벽(碧)** | Action-Focus | `#E6EEF4` | `#CEDAE3` | `#AFC2D0` | `#8AA1B2` | `#668194` |
| **녹(綠)** | Success/Safe | `#E7F0E6` | `#CDDAC9` | `#ACC4A6` | `#8AA885` | `#698C64` |
| **유황(硫黃)** | Sub-Surface/Warning | `#D0CCBE` | `#AFA895` | `#867D61` | `#6D654E` | `#544D3C` |
| **자(紫)** | Info-Active/Special | `#D1BFC0` | `#A9898B` | `#7E4F53` | `#653A3D` | `#4C2628` |

### 시맨틱 색상 — CSS 변수
컴포넌트는 언제나 시맨틱 변수를 참조합니다. 라이트/다크(`data-theme="dark"`) 모드 전환 시 CSS 변수가 자동으로 스왑됩니다.

```css
/* 기본 배경/텍스트 */
--asharyu-color-semantic-background
--asharyu-color-semantic-text
--asharyu-color-semantic-stroke

/* 오행 (각 5단계: subtle, soft, primary, deep, sharp) */
--asharyu-color-semantic-action-primary     /* 목(木) */
--asharyu-color-semantic-danger-primary     /* 화(火) */
--asharyu-color-semantic-surface-primary    /* 토(土) */
--asharyu-color-semantic-border-primary     /* 금(金) */
--asharyu-color-semantic-info-primary       /* 수(水) */

/* 오간색 */
--asharyu-color-semantic-status-success-primary     /* 녹(綠) */
--asharyu-color-semantic-status-alert-hover-primary  /* 홍(紅) */
--asharyu-color-semantic-status-action-focus-primary /* 벽(碧) */
--asharyu-color-semantic-status-sub-surface-primary  /* 유황(硫黃) */
--asharyu-color-semantic-status-info-active-primary  /* 자(紫) */
```

---

## 2. 공간과 여백 토큰 (Spacing & Void)

| 키 | CSS 변수 | 값 (rem) | 값 (px) | 용도 및 의미 |
|---|---|---|---|---|
| `compact` | `--asharyu-spacing-compact` | `0.25rem` | 4px | 찰나: 아이콘-텍스트 간격, 뱃지 패딩 |
| `fine` | `--asharyu-spacing-fine` | `0.5rem` | 8px | 세목: 인라인 요소 간격, 좁은 간격 |
| `moderate` | `--asharyu-spacing-moderate` | `0.75rem` | 12px | 근거리: 폼 컨트롤 및 리스트 아이템 |
| `base` | `--asharyu-spacing-base` | `1rem` | 16px | 평상: 카드 기본 패딩 |
| `void` | `--asharyu-spacing-void` | `1.5rem` | 24px | **여백: 한지의 숨구멍 (표준 컴포넌트 여백)** |
| `wide` | `--asharyu-spacing-wide` | `2rem` | 32px | 심원: 섹션 내부 여백 |
| `spacious` | `--asharyu-spacing-spacious` | `3rem` | 48px | 대여백: 대형 카드, 섹션 구분 |
| `vast` | `--asharyu-spacing-vast` | `4rem` | 64px | 광막: 페이지 레벨 여백 |

---

## 3. 곡률 토큰 (Radius)

| 키 | CSS 변수 | 값 | 용도 및 미학 |
|---|---|---|---|
| `sharp` | `--asharyu-radius-sharp` | `0px` | 예리함: 검의 단면처럼 각진 모서리 |
| `delicate` | `--asharyu-radius-delicate` | `0.25rem` (4px) | 정갈함: 태그, 작은 버튼 |
| `gentle` | `--asharyu-radius-gentle` | `0.5rem` (8px) | 온화함: 카드, 입력창, 드롭다운 |
| `smooth` | `--asharyu-radius-smooth` | `0.75rem` (12px) | 유려함: 모달 다이얼로그, 플로팅 패널 |
| `prominent` | `--asharyu-radius-prominent` | `1rem` (16px) | 원만함: 대형 컨테이너 |
| `full` | `--asharyu-radius-full` | `9999px` | 태극: 원형 버튼, 필, 아바타 |

---

## 4. 농담(濃淡) 그림자 토큰 (Elevation)

| 키 | CSS 변수 | 용도 및 의미 |
|---|---|---|
| `none` | `--asharyu-elevation-none` | 높이 없음 |
| `damMuk` | `--asharyu-elevation-dam-muk` | **담묵(淡墨)**: 은은한 먹빛, 카드 호버 표면, 드롭다운 |
| `jungMuk` | `--asharyu-elevation-jung-muk` | **중묵(中墨)**: 중간 먹빛, 팝오버, 플로팅 보드 |
| `nongMuk` | `--asharyu-elevation-nong-muk` | **농묵(濃墨)**: 짙은 먹빛, 모달 다이얼로그 |
| `gukMuk` | `--asharyu-elevation-guk-muk` | **극묵(極墨)**: 최상위 토스트, 플로팅 긴급 알림 |

---

## 5. 층위 토큰 (Z-Index)

- `--asharyu-z-index-base`: `0`
- `--asharyu-z-index-docked`: `10` (바텀 네비게이션)
- `--asharyu-z-index-sticky`: `100` (상단 헤더)
- `--asharyu-z-index-dropdown`: `200` (드롭다운, 셀렉트)
- `--asharyu-z-index-backdrop`: `500` (모달 배경 마스크)
- `--asharyu-z-index-modal`: `600` (모달 본체)
- `--asharyu-z-index-popover`: `700` (팝오버)
- `--asharyu-z-index-toast`: `800` (토스트 알림)
- `--asharyu-z-index-tooltip`: `900` (툴팁)
- `--asharyu-z-index-max`: `9999` (최고위)
