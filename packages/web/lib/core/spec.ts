/**
 * Asharyu Design System - Universal Component Specification
 * 프레임워크와 플랫폼에 독립적인 컴포넌트 메타 규격 및 라이프사이클 정의입니다.
 */

export interface LifecycleContext<P = any, S = any> {
  /** 타겟 DOM 노드 또는 플랫폼 앵커 (플랫폼 환경에 따라 HTMLElement 또는 null) */
  element?: any;
  /** 현재 컴포넌트의 Props */
  props: P;
  /** 현재 컴포넌트의 상태 (State) */
  state: S;
  /** 상태 갱신 함수 */
  setState: (updater: Partial<S> | ((prevState: S) => Partial<S>), options?: { render?: boolean }) => void;
  /**
   * 통합 이벤트 디스패처
   * Web Component: new CustomEvent(eventName, { detail, bubbles: true })
   * React: props[`on${capitalize(eventName)}`](detail)
   */
  emit: <T = any>(eventName: string, detail?: T) => void;
}

export interface LifecycleHooks<P = any, S = any> {
  /** 마운트 시 실행 (DOM 진입 or 첫 렌더). 정리(cleanup) 함수를 반환할 수 있습니다. */
  onMount?: (ctx: LifecycleContext<P, S>) => void | (() => void);
  /** Props나 State가 변경되었을 때 실행 */
  onUpdate?: (prevProps: P, nextProps: P, ctx: LifecycleContext<P, S>) => void;
  /** 언마운트 시 실행 (DOM 제거 or 리소스 해제) */
  onDestroy?: (ctx: LifecycleContext<P, S>) => void;
}

export interface ComponentSpec<P = any, S = any> {
  /** 컴포넌트의 고유 태그 이름 (예: 'ash-button', 'ash-badge') */
  name: string;
  /** 기본 Props 값 */
  defaultProps?: Partial<P>;
  /** 초기 상태 생성기 */
  initialState?: (props: P) => S;
  /** 컴포넌트와 함께 번들링/주입될 CSS 문자열 (선택) */
  style?: string;
  /** Web Component 렌더링 모드: 'light' (기본값, 글로벌 CSS 상속) | 'shadow' (스타일 격리) */
  mode?: 'light' | 'shadow';
  /** 선언적 라이프사이클 훅 */
  lifecycle?: LifecycleHooks<P, S>;
  /** HTML 어트리뷰트 감시 목록 (Web Component) */
  observedAttributes?: string[];
  /** HTML 어트리뷰트 파서 (Web Component) */
  parseAttribute?: (name: string, value: string | null) => any;
  /** 초기 상태 생성기 (대체 규격) */
  getInitialState?: (props: P) => S;
  /**
   * 컴포넌트 렌더 함수
   * 순수 JSX 또는 VNode 구조체를 반환합니다.
   */
  render: (props: P, state: S, ctx: LifecycleContext<P, S>) => any;
}
