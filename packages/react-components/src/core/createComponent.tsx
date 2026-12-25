import React, { forwardRef, useEffect, useRef } from 'react';
import 'asharyu-design-web'; // W3C Custom Elements 등록 보장
import { cx } from 'isa-util';

export interface BaseReactComponentProps {
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  id?: string;
  [key: string]: any;
}

/**
 * Asharyu Web Component를 일관된 React forwardRef 컴포넌트로 변환하는 팩토리 함수입니다.
 * React 16.8 ~ 19 전 버전과 호환되며, CSS Modules 및 CustomEvent 처리를 자연스럽게 지원합니다.
 *
 * @param tagName W3C Custom Element 태그명 (예: 'ash-button')
 * @param displayName React 컴포넌트 이름 (예: 'Button')
 * @param defaultModuleClass 기본 CSS Module 클래스 (선택적)
 */
export function createComponent<P extends BaseReactComponentProps>(
  tagName: string,
  displayName: string,
  defaultModuleClass?: string
) {
  const Component = forwardRef<HTMLElement, P>((props, ref) => {
    const { className, style, children, ...restProps } = props;
    const internalRef = useRef<HTMLElement | null>(null);

    const setRef = (node: HTMLElement | null) => {
      internalRef.current = node;
      if (typeof ref === 'function') {
        ref(node);
      } else if (ref && 'current' in ref) {
        (ref as any).current = node;
      }
    };

    // React prop 콜백(onChange, onInput, onClose, onConfirm 등)을 DOM 이벤트와 동기화
    useEffect(() => {
      const element = internalRef.current;
      if (!element) return;

      const cleanups: Array<() => void> = [];

      Object.keys(restProps).forEach((propName) => {
        if (propName.startsWith('on') && typeof restProps[propName] === 'function') {
          // onClick, onChange, onInput, onClose 등
          const eventName = propName.slice(2).toLowerCase();
          const handler = (event: any) => {
            // CustomEvent인 경우 detail 우선 전달
            if (event && event.detail !== undefined) {
              restProps[propName](event.detail);
            } else {
              restProps[propName](event);
            }
          };

          element.addEventListener(eventName, handler);
          cleanups.push(() => {
            element.removeEventListener(eventName, handler);
          });
        }
      });

      return () => {
        cleanups.forEach((cleanup) => cleanup());
      };
    }, [restProps]);

    // DOM 프로퍼티 바인딩 (객체, 함수가 아닌 프리미티브 값 위주)
    const domProps: Record<string, any> = {
      ref: setRef,
      class: cx(defaultModuleClass, className),
      style,
    };

    Object.keys(restProps).forEach((key) => {
      if (!key.startsWith('on')) {
        domProps[key] = restProps[key];
      }
    });

    return React.createElement(tagName, domProps, children);
  });

  Component.displayName = displayName;
  return Component;
}
