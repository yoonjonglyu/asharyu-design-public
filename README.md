# Asharyu Design System

<div align="center">

**음양오행(陰陽五行)과 수묵·담채화의 미학을 담은 모던 디자인 시스템**
*A Modern Korean Aesthetics Design System Inspired by Yin-Yang, Wu Xing, and Ink Wash Painting.*

[English](./packages/design-token/README.md) | [한국어](./packages/design-token/README.ko.md) | [繁體中文](./packages/design-token/README.zh-TW.md) | [日本語](./packages/design-token/README.ja.md)


</div>

---

## 🏛️ 모노레포 패키지 구성 (Packages)

본 저장소는 `pnpm` workspace 기반의 모노레포로 구성되어 있습니다:

| 패키지 | 디렉토리 | 설명 | npm 공개 버전 |
|---|---|---|---|
| **Core Design Tokens** | [`packages/design-token`](./packages/design-token) | 오행/오간색, 여백(Void), 농담 그림자, 곡률, 타이포그래피, Figma DTCG 토큰 빌더 | [`asharyu-design-token@2.1.3`](https://www.npmjs.com/package/asharyu-design-token) |
| **React Components** | [`packages/react-components`](./packages/react-components) | React 18/19, Vite 기반 컴포넌트 라이브러리 | [`asharyu-design-react@1.1.0`](https://www.npmjs.com/package/asharyu-design-react) |
| **Lightweight Web Components** | [`packages/web`](./packages/web) | Vite 8, 자체 초경량 DOM JSX 런타임 기반 Web 컴포넌트 | [`asharyu-design-web@1.1.0`](https://www.npmjs.com/package/asharyu-design-web) |
| **Documentation Site** | [`packages/docs`](./packages/docs) | 공식 문서화 사이트 | `asharyu-design-docs` |

---

## 🌸 핵심 미학 및 철학 (Core Philosophy)

1. **예리함 (Sharpness / 묵선)**: 칼로 벤 듯 명확한 0.5px 묵선(`--asharyu-stroke-weight-sharp`)으로 정보의 경계를 짓습니다.
2. **여백 (Void / 한지의 숨구멍)**: 빽빽한 화면 구성을 지양하고, 정보 사이의 숨구멍(`--asharyu-spacing-void`)을 확보합니다.
3. **농담의 깊이 (Nong-dam Elevation)**: 강한 인공 그림자 대신 수묵화의 농담(담묵·중묵·농묵)으로 스며드는 자연스러운 깊이감을 만듭니다.
4. **오행 (Wu Xing)**:
   - **목 (木, Wood)**: Action (실행, 주 버튼, 시작)
   - **화 (火, Fire)**: Danger (경고, 삭제, 긴장감)
   - **토 (土, Earth)**: Surface (카드, 컨테이너, 머무르는 공간)
   - **금 (金, Metal)**: Border (경계선, 보조 버튼, 단단한 결단)
   - **수 (水, Water)**: Info (안내, 네비게이션, 흐름)

---

## 🎨 Figma 디자인 토큰 연동 (Tokens Studio)

`packages/design-token`을 빌드하면 Figma와 완벽히 호환되는 토큰 파일이 자동 생성됩니다:

- **Tokens Studio / W3C DTCG 규격**: `packages/design-token/dist/tokens.json`
  - `global` (Raw colors, spacing, radius, typography, stroke, elevation, z-index)
  - `light` / `dark` 시맨틱 세트 자동 분리
- **Figma Variables REST API 포맷**: `packages/design-token/dist/figma-variables.json`

---

## 🤖 AI 에이전트 연동 (Antigravity & Skills)

본 저장소는 **Antigravity AI Agent** 및 주요 LLM과 원활하게 페어 프로그래밍할 수 있도록 커스텀 스킬과 룰을 내장하고 있습니다:

- **에이전트 룰**: [`.agents/rules/asharyu-design-system.md`](./.agents/rules/asharyu-design-system.md) (하드코딩 금지, 오행 원칙 강제)
- **에이전트 스킬**: [`.agents/skills/asharyu-design-system/`](./.agents/skills/asharyu-design-system/)
  - [`SKILL.md`](./.agents/skills/asharyu-design-system/SKILL.md): 온디맨드 컴포넌트 설계/구현 가이드
  - [`references/tokens.md`](./.agents/skills/asharyu-design-system/references/tokens.md): 전체 CSS 변수 및 Figma 토큰 사전
  - [`references/components.md`](./.agents/skills/asharyu-design-system/references/components.md): Web/React 컴포넌트 API 및 스타일 가이드
  - [`references/page-recipes.md`](./.agents/skills/asharyu-design-system/references/page-recipes.md): Docs, Dashboard, Form, Landing 전체 화면 설계 및 실제 실행 예제
- Skill 배포 복사본 검증: `node packages/design-token/syncSkill.js --check`
- **포터블 배포 패키지**: [`asharyu-design-system.skill`](./asharyu-design-system.skill) (IDE 스킬 임포트용)

---

## Public source

The public source is [yoonjonglyu/asharyu-design-public](https://github.com/yoonjonglyu/asharyu-design-public). Browse the [documentation](https://docs.ryuislabs.com/) and [Storybook](https://docs.ryuislabs.com/storybook/). No remote is required for local development.

Use Node 22 and pnpm 10.34.10. This workspace retired Lerna. Keep versions in package manifests, run filtered pnpm scripts and use pnpm pack for each component package. The root lockfile is authoritative.

Read [local validation and release gates](RELEASE.md) and [source and dependency notices](THIRD_PARTY.md) before distribution.

## FREE AI Command

Two free, copyable React starter blocks are available under the root Apache-2.0 license. They retain their original registry dependency contract (token 2.1.3, Web/React 1.0.1). The current Web/React 1.1.0 adds seven standalone free components. Paid source is not included. Explore the [interactive free starter blocks](https://docs.ryuislabs.com/blocks/) in four languages and seven material previews. The [AI Command PRO introduction](https://docs.ryuislabs.com/ai-command/) is coming soon; no paid source or purchase is provided.

| Free block | Local item | Raw GitHub item |
| --- | --- | --- |
| StillHero | [still-hero.json](packages/docs/public/registry/still-hero.json) | [Raw item](https://raw.githubusercontent.com/yoonjonglyu/asharyu-design-public/main/packages/docs/public/registry/still-hero.json) |
| ClearPricing | [clear-pricing.json](packages/docs/public/registry/clear-pricing.json) | [Raw item](https://raw.githubusercontent.com/yoonjonglyu/asharyu-design-public/main/packages/docs/public/registry/clear-pricing.json) |

The [index](https://raw.githubusercontent.com/yoonjonglyu/asharyu-design-public/main/packages/docs/public/registry/registry.json) and [agent instructions](https://raw.githubusercontent.com/yoonjonglyu/asharyu-design-public/main/packages/docs/public/registry/llms.txt) use the same public branch. These paths are live in the public repository.

From the workspace root, build and test the local packages and registry in isolated React consumers.

```sh
pnpm run build:docs
pnpm run test:docs-samples --local-packages --react=18
pnpm run test:docs-samples --local-packages --react=19
```

In a React 18 or 19 app with matching React DOM, automatic JSX and CSS Modules, install the published packages.

```sh
npm install --strict-peer-deps asharyu-design-token@2.1.3 asharyu-design-web@1.1.0 asharyu-design-react@1.1.0
```


Give your coding agent the local item files or review their raw JSON. For each selected item, save the three `files[].content` strings in `src/components/asharyu/` using only the listed basenames. Each block needs its named TSX and CSS module plus the identical shared `foundation.module.css`. Keep one copy of the shared file. In `src/main.tsx` with a root element named `root`, render both as follows.

```tsx
import 'asharyu-design-token/index.css';
import 'asharyu-design-react/styles.css';
import { createRoot } from 'react-dom/client';
import { StillHero } from './components/asharyu/StillHero';
import { ClearPricing } from './components/asharyu/ClearPricing';

createRoot(document.getElementById('root')!).render(<><StillHero /><ClearPricing /></>);
```

## Published release history

The prior 2026-12-26 free patch release published token 2.1.3 (canonical token manifest, Figma and agent contract parity), Web 1.0.1 and React 1.0.1 (correct documentation links and metadata). The audited [release source](https://github.com/yoonjonglyu/asharyu-design-public/tree/c542a61b67003ba927bc8fa7c8f4a612d6a42554) passed [both React CI jobs](https://github.com/yoonjonglyu/asharyu-design-public/actions/runs/51902244186).

The `asharyu-design-token@2.1.2` patch updates repository metadata and skill recipes while remaining compatible with the 2.1.1 token contract. Web and React 1.0.0 are available on the public npm registry. The [release source](https://github.com/yoonjonglyu/asharyu-design-public/tree/597bb4b41caaf681dffb676b4a756798f3b4f095) passed [both React CI jobs](https://github.com/yoonjonglyu/asharyu-design-public/actions/runs/51733813834), and fresh installs of all three published packages were verified with React 18 and 19.

Load the tokens and **one** component stylesheet at application entry:

```ts
import 'asharyu-design-token/index.css';
import 'asharyu-design-web/styles.css'; // Vanilla DOM/custom elements
// React instead: import 'asharyu-design-react/styles.css';
```

- Web: ESM/CJS runtime, browser UMD bundle and explicit CSS entry. Custom elements register only in the browser; the DOM-producing functions require a browser.
- React: React 18/19 peer dependencies, server-safe module imports; interactive components should be used from client boundaries in frameworks such as Next.js.
- Vue/Svelte: native custom-element consumption, not separately shipped adapters.
- The published token skill includes complete-page recipes, semantic contract references and visual review steps.

## 🛠️ 개발 명령어 (Developer Commands)

```bash
# 전체 워크스페이스 의존성 설치
pnpm install --frozen-lockfile --ignore-scripts

# 디자인 토큰 빌드 (dist/index.css, dist/tokens.json, dist/figma-variables.json 동시 생성)
pnpm --filter asharyu-design-token build

# 토큰 무결성, WCAG AAA 명도 대비, 피그마 토큰 무결성 테스트 (100% Pass)
pnpm --filter asharyu-design-token test

# 전체 패키지 빌드
pnpm run build:docs
```

---

## 📄 라이선스 (License)

The design-token, Web and React packages use [Apache 2.0](./LICENSE). The documentation application retains its original [MIT license](./packages/docs/LICENSE).

### Token source of truth and drift checks

The TypeScript definitions in `packages/design-token/src` are the source of token values. The build produces a versioned, machine-readable `asharyu-design-token/token-manifest.json` with source paths, CSS names, values, theme values, and semantic use/avoid guidance. CSS, Tokens Studio JSON, Figma Variables JSON and the agent's generated [semantic contract](.agents/skills/asharyu-design-system/references/semantic-contract.md) are derived from that manifest. Do not edit generated outputs to change token values.

CI verifies complete active CSS keys and values, both semantic themes, the supported Figma values and rem-to-px conversion (16px), derived elevation layers and colors, and the packaged agent contract. It also compares packaged Web and React shared CSS, and preserves the previous token CSS, JavaScript exports and type declarations. Tokens Studio receives themed elevation styles; its existing global elevation is the light fallback. The Variables export contains raw and semantic colors and spacing/radius; some browser-only values (including motion, interaction, raw typography sizes and CSS elevation `none`) do not have a Figma representation in this export.

This is **not automatic synchronization with a live Figma file**. To compare an independently exported snapshot normalized to the same shape as `figma-variables.json`, run `node packages/design-token/checkFigma.js ./snapshot.json` after building tokens. Missing, extra or changed variables and modes fail the check. Raw Figma API responses require an adapter to normalize colors, units, mode IDs and aliases; this version neither connects to a live Figma account nor accepts edits back into the TypeScript source.
