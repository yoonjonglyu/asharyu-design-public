# AGENTS.md - asharyu-design-web Guide

이 가이드는 `packages/web` (`asharyu-design-web`) 패키지에서 작업하는 모든 AI 에이전트와 기여자를 위한 필수 아키텍처 규칙 및 지침서입니다.

---

## 1. 패키지 정체성 및 위상 (Role & Positioning)

* **컴포넌트 패키지의 근간(Base Package)**:
  `packages/web`은 향후 React(`packages/components`), Vue, Web Components, 크로스플랫폼 패키지들이 공통으로 바라보는 **단일 진실 원천(Single Source of Truth, SSOT)** 컴포넌트 엔진입니다.
* **Zero External Heavy Dependencies**:
  `react`, `vue` 등 특정 런타임 종속성을 직접 설치하지 않고, 표준 W3C Custom Element와 플랫폼 중립적 메타 규격(`ComponentSpec`)만을 유지합니다.

---

## 2. 컴포넌트 개발 5대 불변 규칙 (Architectural Invariants)

### 규칙 1: 메타 스펙 우선 작성 (`[name].spec.tsx`)
* 모든 신규 컴포넌트는 `packages/web/lib/components/[name]/[name].spec.tsx` 파일에 `ComponentSpec<Props, State>` 인터페이스를 구현하는 스펙 객체(`[Name]Spec`)로 작성해야 합니다.
* **중요**: JSX 문법을 사용하는 모든 스펙 파일은 반드시 `.tsx` 확장자를 가져야 합니다 (`.ts` 사용 시 번들러가 제네릭으로 오인하여 파싱 실패).

```tsx
// 예시: packages/web/lib/components/badge/badge.spec.tsx
import { ComponentSpec } from '../../core/spec';

export const BadgeSpec: ComponentSpec<BadgeProps, BadgeState> = {
  name: 'ash-badge',
  defaultProps: { variant: 'wood', size: 'medium' },
  lifecycle: {
    onMount: (ctx) => { /* 마운트 로직 & cleanup 반환 */ },
    onUpdate: (prev, next, ctx) => { /* 속성 변경 감지 & ctx.emit() */ },
    onDestroy: (ctx) => { /* 리소스 해제 */ },
  },
  render: (props, state, ctx) => {
    return <span className={...}>{props.children}</span>;
  },
};
```

### 규칙 2: 이중 런타임 노출 (`[Name].tsx`)
컴포넌트 엔트리(`[Name].tsx`)는 반드시 아래 3종을 일관되게 export해야 합니다:
1. `export const Ash[Name] = registerWebComponent([Name]Spec);` (W3C Custom Element `<ash-[name]>`)
2. `export const [Name]: JSX.Component<[Name]Props> = ...;` (경량 함수형 JSX)
3. `export { [Name]Spec, type [Name]Props };` (외부 어댑터용 스펙 및 타입)

### 규칙 3: `packages/web/lib/index.ts` 중앙 등록
새로운 컴포넌트를 구현하거나 스펙으로 전환했을 때는 `packages/web/lib/index.ts`에 Spec, Custom Element, Component, Props를 모두 공개하여 외부 패키지가 즉시 소비할 수 있도록 합니다.

```tsx
export { type BadgeProps, BadgeSpec, AshBadge, default as Badge } from './components/badge/Badge';
```

### 규칙 4: 라이프사이클 및 이벤트 컨벤션
* 컴포넌트 내부에서 발생하는 모든 상태/전이 이벤트는 `ctx.emit('kebab-case-event', detail)`로 발송합니다.
* Web Component에서는 `new CustomEvent()`로 디스패치되고, React 어댑터에서는 `onKebabCaseEvent` 형태의 Props 콜백으로 자동 매핑됩니다.
* 마운트 시 타이머/리스너를 등록했다면 `onMount`에서 정리 함수(`cleanup`)를 반드시 반환하세요.

### 규칙 5: Asharyu 철학 토큰 준수
* 묵선: 0.5px 예리한 경계 (`var(--asharyu-stroke-weight-sharp)`)
* 여백: 한지의 비움 (`var(--asharyu-spacing-*)`)
* 농담: 그림자 깊이 (`var(--asharyu-elevation-*)`)
* 오행 변형: `wood` (담청), `fire` (연적), `earth` (담황), `metal` (은백), `water` (심묵)

---

## 3. 파일 및 디렉토리 구조 (Directory Structure)

```
packages/web/
├── jsx-runtime.js            # 경량 Vanilla DOM JSX 팩토리 (h, Fragment)
├── vite.config.ts            # Vite 번들러 설정 (ESM / UMD / CSS)
├── lib/
│   ├── core/                 # 범용 엔진 아키텍처
│   │   ├── spec.ts           # ComponentSpec, LifecycleHooks 규격
│   │   ├── createWebComponent.ts # W3C Custom Element 생성기 & 등록기
│   │   ├── createReactComponent.ts # React 18+ 제로-의존성 어댑터
│   │   └── index.ts
│   ├── components/           # 컴포넌트 목록
│   │   ├── badge/
│   │   │   ├── badge.spec.tsx
│   │   │   ├── Badge.tsx
│   │   │   └── badge.css
│   │   ├── loading/
│   │   │   ├── indicators/           # 5대 수묵 모션 인디케이터 모듈
│   │   │   │   ├── EnsoIndicator.tsx
│   │   │   │   ├── CycleIndicator.tsx
│   │   │   │   ├── RippleIndicator.tsx
│   │   │   │   ├── YinYangIndicator.tsx
│   │   │   │   └── PulseIndicator.tsx
│   │   │   ├── loading.spec.tsx
│   │   │   ├── Loading.tsx
│   │   │   └── loading.css
│   │   └── ...
│   └── index.ts              # 전체 공개 엔트리포인트
├── README.md                 # 사용자 및 개발자 문서
└── AGENTS.md                 # AI 에이전트 작업 지침서 (본 파일)
```

---

## 4. 검증 및 빌드 명령어 (Verification Commands)

> **주의 (Windows OS)**: PowerShell 보안 정책으로 인해 항상 `pnpm.cmd`를 실행해야 합니다.

```bash
# packages/web 빌드 (dist/index.es.js, dist/index.umd.js, dist/asharyu-design-web.css 생성)
pnpm.cmd --filter asharyu-design-web build

# 전체 모노레포 연계 빌드 테스트
pnpm.cmd --filter asharyu-design-docs build
```
