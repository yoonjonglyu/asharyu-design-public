export declare function h(tag: string | Function, props?: any, ...children: any[]): HTMLElement | DocumentFragment;
export declare function Fragment(props?: { children?: any }): DocumentFragment;

declare global {
  // h와 Fragment를 전역에서 참조 가능하도록 설정
  const h: typeof import('./jsx-runtime').h;
  const Fragment: typeof import('./jsx-runtime').Fragment;
}
