declare global {
  namespace JSX {
    interface AsharyuBaseAttributes {
      variant?:
        | 'wood'
        | 'fire'
        | 'earth'
        | 'metal'
        | 'water'
        | 'firemetal'
        | 'metalwood'
        | 'woodearth'
        | 'earthwater'
        | 'waterfire';
      pressure?: 'light' | 'heavy' | 'dynamic';
      kiun?: 'gentle' | 'sharp' | 'spread';
      bleed?: boolean;
    }

    // 반환 타입 및 공통 요소
    interface Element {
      type?: any;
      props?: any;
      children?: any;
      [key: string]: any;
    }

    interface IntrinsicElements {
      [elemName: string]: any;
    }

    interface ElementChildrenAttribute {
      children: {};
    }

    type Child = any;
    type Children = any;
    type Component<P = {}> = (props: P) => any;
  }
}

export {};
