import { ComponentSpec, LifecycleContext } from './spec';

/**
 * 프레임워크 제로 의존성을 유지하면서 React 18+ 환경에서
 * ComponentSpec을 고성능 React 컴포넌트로 변환하는 범용 어댑터 팩토리입니다.
 *
 * @param React 외부에서 주입받는 React 네임스페이스
 * @param spec Asharyu 범용 컴포넌트 스펙
 */
export function createReactComponent<P extends Record<string, any>, S extends Record<string, any> = {}>(
  React: any,
  spec: ComponentSpec<P, S>
): any {
  const { useState, useEffect, useRef, createElement } = React;

  return function ReactAsharyuComponent(props: P) {
    const mergedProps = { ...(spec.defaultProps || {}), ...props } as P;
    const [state, setState] = (useState as any)(() =>
      spec.initialState ? spec.initialState(mergedProps) : ({} as S)
    );
    const elementRef = (useRef as any)(null);
    const prevPropsRef = (useRef as any)(mergedProps);

    const emit = (eventName: string, detail?: any) => {
      // 1. React 컨벤션: onVariantChange, onClick 등 탐색 및 실행
      const camelName = eventName.replace(/-([a-z])/g, (_, g) => g.toUpperCase());
      const handlerName = `on${camelName.charAt(0).toUpperCase()}${camelName.slice(1)}`;
      if (typeof (props as any)[handlerName] === 'function') {
        (props as any)[handlerName](detail);
      }

      // 2. DOM CustomEvent 발송 (DOM 앵커가 연결된 경우)
      if (elementRef.current && typeof elementRef.current.dispatchEvent === 'function') {
        elementRef.current.dispatchEvent(
          new CustomEvent(eventName, {
            detail,
            bubbles: true,
            composed: true,
          })
        );
      }
    };

    const ctx: LifecycleContext<P, S> = {
      element: elementRef.current,
      props: mergedProps,
      state,
      setState: (updater) => {
        setState((prev: any) => {
          const next = typeof updater === 'function' ? (updater as any)(prev) : updater;
          return { ...prev, ...next };
        });
      },
      emit,
    };

    // onMount & onDestroy 훅 연결
    useEffect(() => {
      ctx.element = elementRef.current;
      let cleanup: any;
      if (spec.lifecycle?.onMount) {
        cleanup = spec.lifecycle.onMount(ctx);
      }
      return () => {
        if (typeof cleanup === 'function') {
          cleanup();
        }
        if (spec.lifecycle?.onDestroy) {
          spec.lifecycle.onDestroy(ctx);
        }
      };
    }, []);

    // onUpdate 훅 연결
    useEffect(() => {
      if (prevPropsRef.current && prevPropsRef.current !== mergedProps) {
        if (spec.lifecycle?.onUpdate) {
          spec.lifecycle.onUpdate(prevPropsRef.current, mergedProps, ctx);
        }
      }
      prevPropsRef.current = mergedProps;
    }, [mergedProps]);

    // W3C Custom Element 태그로 렌더링하거나 VNode 렌더
    return createElement(
      spec.name,
      {
        ref: elementRef,
        ...mergedProps,
      },
      props.children
    );
  };
}
